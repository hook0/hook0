import { isFieldRefused, problemCarriedBy } from '@/utils/problem';
import { validationRejection } from '@/utils/passwordProblem';

/**
 * What a refused email verification leaves the user able to do:
 *
 * - `password`: the link is fine and the password is not. The form stays, with
 *   the message under its field;
 * - `dead-link`: this link will never work again, whatever is typed. The form
 *   goes away, since keeping it invites an effort that cannot succeed;
 * - `retry`: a busy server, a rate limit, a dropped connection. It says nothing
 *   about the link nor the password, so the form stays under the error.
 */
export type VerifyEmailFailure =
  | { readonly kind: 'password'; readonly message: string }
  | { readonly kind: 'dead-link' }
  | { readonly kind: 'retry' };

/** Raised by `verify_email` in api/src/handlers/auth.rs. */
const WRONG_PASSWORD_PROBLEM_ID = 'AuthFailedLogin';
const DEAD_LINK_PROBLEM_IDS: ReadonlySet<string> = new Set([
  'AuthEmailExpired',
  'AuthEmailAlreadyVerified',
]);

/**
 * `wrongPasswordMessage` comes from the caller: the API's own wording is about
 * signing in with an email address, which this page never asks for.
 */
export function verifyEmailFailure(
  error: unknown,
  wrongPasswordMessage: string
): VerifyEmailFailure {
  // A malformed token is a dead link too, and outranks whatever else the same
  // answer says about the password: no password can fix it.
  if (isFieldRefused(error, 'token')) {
    return { kind: 'dead-link' };
  }

  const malformedPassword = validationRejection(error, 'password');
  if (malformedPassword.refused) {
    return { kind: 'password', message: malformedPassword.reason };
  }

  const carrier = problemCarriedBy(error);
  if (!carrier.carries) {
    return { kind: 'retry' };
  }
  if (carrier.problem.id === WRONG_PASSWORD_PROBLEM_ID) {
    return { kind: 'password', message: wrongPasswordMessage };
  }
  return DEAD_LINK_PROBLEM_IDS.has(carrier.problem.id) ? { kind: 'dead-link' } : { kind: 'retry' };
}
