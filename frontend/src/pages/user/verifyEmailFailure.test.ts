import { verifyEmailFailure } from './verifyEmailFailure';

const WRONG_PASSWORD = 'That is not the password chosen at sign-up.';

const problem = (id: string, status: number) => ({
  id,
  status,
  title: `title of ${id}`,
  detail: `detail of ${id}`,
});

const malformed = (...fields: string[]) => ({
  ...problem('Validation', 422),
  validation: Object.fromEntries(
    fields.map((field) => [field, [{ code: 'secret', message: `${field} is malformed` }]])
  ),
});

describe('verifyEmailFailure', () => {
  // The link is not used up by a wrong password, so taking the form away would
  // send someone who mistyped it to ask for a mail they do not need.
  it('keeps the form for a wrong password, with the wording of the page', () => {
    expect(verifyEmailFailure(problem('AuthFailedLogin', 401), WRONG_PASSWORD)).toEqual({
      kind: 'password',
      message: WRONG_PASSWORD,
    });
  });

  it('keeps the form for a malformed password, with the reason the API gives', () => {
    expect(verifyEmailFailure(malformed('password'), WRONG_PASSWORD)).toEqual({
      kind: 'password',
      message: 'password is malformed',
    });
  });

  it.each(['AuthEmailExpired', 'AuthEmailAlreadyVerified'])('gives the link up for %s', (id) => {
    expect(verifyEmailFailure(problem(id, 401), WRONG_PASSWORD)).toEqual({ kind: 'dead-link' });
  });

  it('gives the link up for a malformed token, whatever the password is', () => {
    expect(verifyEmailFailure(malformed('token'), WRONG_PASSWORD)).toEqual({ kind: 'dead-link' });
    expect(verifyEmailFailure(malformed('password', 'token'), WRONG_PASSWORD)).toEqual({
      kind: 'dead-link',
    });
  });

  it.each([
    ['a busy server', problem('ServiceUnavailable', 503)],
    ['a rate limit', problem('TooManyRequests', 429)],
    ['a request that got no answer', new Error('Network Error')],
    ['nothing at all', undefined],
  ])('lets the user try again after %s', (_, error) => {
    expect(verifyEmailFailure(error, WRONG_PASSWORD)).toEqual({ kind: 'retry' });
  });

  it('reads the problem out of a raw Axios error too', () => {
    expect(
      verifyEmailFailure({ response: { data: problem('AuthFailedLogin', 401) } }, WRONG_PASSWORD)
    ).toEqual({ kind: 'password', message: WRONG_PASSWORD });
  });
});
