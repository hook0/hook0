import { test, expect, type Page } from "@playwright/test";
import {
  getPasswordResetTokenFromMailpit,
  getVerificationTokenFromMailpit,
  API_BASE_URL,
} from "../fixtures/email-verification";
import { fromItsOwnAddress, BACKEND_ROUNDTRIP_TIMEOUT } from "../fixtures/test-setup";

/**
 * Auto-login-after-email-verification E2E guard.
 *
 * The headline UX of the auto-login feature: a freshly registered (unverified)
 * user opens the verification link, gives the password they signed up with, and
 * lands authenticated on the onboarding wizard / dashboard WITHOUT ever touching
 * the login form. This exercises the real browser path VerifyEmail.vue ->
 * authStore.setSession -> navigateAfterAuth.
 *
 * The verification token is pulled straight from the email in Mailpit (the same
 * mechanism the shared fixtures use, available both locally and in CI) and is
 * consumed by the BROWSER — no API-side shortcut, no mocks — so the assertion
 * proves the end-to-end auto-login redirect.
 */

/** Open a verification link and submit the password form it leads to. */
async function openVerificationLink(page: Page, token: string, password: string): Promise<void> {
  await page.goto(`/verify-email?token=${encodeURIComponent(token)}`);
  await page.locator('[data-test="verify-email-password-input"]').fill(password);
  await page.locator('[data-test="verify-email-submit-button"]').click();
}

test.describe("Email verification auto-login", () => {
  test("verifies email in the browser and lands authenticated without a manual login", async ({
    page,
    request,
  }) => {
    // Register a brand-new, unverified user via API.
    const timestamp = Date.now();
    const email = `test-verify-autologin-${timestamp}@hook0.local`;
    const password = `TestPassword123!${timestamp}`;

    const registerResponse = await request.post(`${API_BASE_URL}/register`, {
      headers: fromItsOwnAddress(),
      data: { email, first_name: "Test", last_name: "User", password },
    });
    expect(registerResponse.status()).toBeLessThan(400);

    // Pull the verification token from the email (Mailpit) WITHOUT consuming it,
    // so the BROWSER is the one that verifies + auto-logs-in. Reading the token
    // out of the mailbox rather than through the CI database shortcut means this
    // waits on real SMTP -> Mailpit delivery, so give it the same
    // single-worker-CI headroom the redirects use: a slow delivery is then
    // waited out, not scored as a flaky "no verification email".
    const token = await getVerificationTokenFromMailpit(request, email, BACKEND_ROUNDTRIP_TIMEOUT);
    expect(token.length).toBeGreaterThan(0);

    // Open the verification link in the browser — the real user path. We never
    // visit /login and never fill a login form.
    await openVerificationLink(page, token, password);

    // Auto-login lands the user straight on the wizard/dashboard, NOT the login
    // form and NOT the verify-email "Back to login" error card.
    await expect(page).toHaveURL(/\/tutorial|\/organizations|\/dashboard/, {
      timeout: BACKEND_ROUNDTRIP_TIMEOUT,
    });
    await expect(page.locator('[data-test="verify-email-error"]')).toHaveCount(0);
    await expect(page.locator('[data-test="login-form"]')).toHaveCount(0);

    // Prove the session actually authenticates protected navigation: reloading
    // the protected landing stays put instead of bouncing to /login.
    await page.reload();
    await expect(page).not.toHaveURL(/\/login/, { timeout: BACKEND_ROUNDTRIP_TIMEOUT });
  });

  test("drops the token from the address bar so it is never observed as a URL", async ({
    page,
    request,
  }) => {
    // The token in this URL now mints a session, and anything that watches URLs
    // watches it too: the analytics plugin tracks the full path of every
    // navigation and reports the previous one as the referrer of the next.
    // Whoever can read those URLs could replay the link, so it must not survive
    // in the address bar past the moment the page reads it.
    const timestamp = Date.now();
    const email = `test-verify-nourl-${timestamp}@hook0.local`;
    const password = `TestPassword123!${timestamp}`;

    const registerResponse = await request.post(`${API_BASE_URL}/register`, {
      headers: fromItsOwnAddress(),
      data: { email, first_name: "Test", last_name: "User", password },
    });
    expect(registerResponse.status()).toBeLessThan(400);

    const token = await getVerificationTokenFromMailpit(request, email, BACKEND_ROUNDTRIP_TIMEOUT);
    await openVerificationLink(page, token, password);
    await expect(page).toHaveURL(/\/tutorial|\/organizations|\/dashboard/, {
      timeout: BACKEND_ROUNDTRIP_TIMEOUT,
    });

    // Neither the page the user landed on nor any entry left behind in session
    // history may still carry it.
    expect(page.url(), "the landing URL must not carry the token").not.toContain(token);
    await page.goBack();
    expect(page.url(), "no history entry may keep the token in its URL").not.toContain(token);
  });

  test("a verification link that was already used never opens a second session", async ({
    page,
    request,
  }) => {
    // The link mints a session once: replaying one that has already been
    // consumed — a forwarded email, a shared inbox — must not hand anybody an
    // account, not even with the right password. The token is still well within its lifetime here, so
    // what is under test is the single unverified→verified transition, not
    // expiry.
    const timestamp = Date.now();
    const email = `test-verify-replay-${timestamp}@hook0.local`;
    const password = `TestPassword123!${timestamp}`;

    const registerResponse = await request.post(`${API_BASE_URL}/register`, {
      headers: fromItsOwnAddress(),
      data: { email, first_name: "Test", last_name: "User", password },
    });
    expect(registerResponse.status()).toBeLessThan(400);

    const token = await getVerificationTokenFromMailpit(request, email, BACKEND_ROUNDTRIP_TIMEOUT);

    // First use consumes the link and signs the user in.
    await openVerificationLink(page, token, password);
    await expect(page).toHaveURL(/\/tutorial|\/organizations|\/dashboard/, {
      timeout: BACKEND_ROUNDTRIP_TIMEOUT,
    });

    // Before dropping the session, prove the page is even reachable while
    // signed in: a guard that bounces an authenticated visitor Home would leave
    // the link unconsumed and show them nothing at all.
    await openVerificationLink(page, token, password);
    await expect(page.locator('[data-test="verify-email-error"]')).toBeVisible({
      timeout: BACKEND_ROUNDTRIP_TIMEOUT,
    });

    // Drop the session so the replay is judged on the link alone, exactly as it
    // would be for someone else opening a forwarded email.
    await page.context().clearCookies();
    await page.evaluate(() => {
      window.localStorage.clear();
      window.sessionStorage.clear();
    });

    // Replay the very same link: the page must refuse it and must not land on
    // an authenticated area.
    await openVerificationLink(page, token, password);
    await expect(page.locator('[data-test="verify-email-error"]')).toBeVisible({
      timeout: BACKEND_ROUNDTRIP_TIMEOUT,
    });
    await expect(page).not.toHaveURL(/\/tutorial|\/organizations|\/dashboard/);

    // And the API itself refuses to mint a second session for that token, which
    // is the guarantee the UI is relying on.
    const replay = await request.post(`${API_BASE_URL}/auth/verify-email`, {
      data: { token, password },
      failOnStatusCode: false,
    });
    expect(replay.status(), "a consumed verification token must never return a session").not.toBe(
      201
    );
    expect(
      (await replay.json()).id,
      "the account is verified by then, so the user must be told to sign in rather than start over"
    ).toBe("AuthEmailAlreadyVerified");
  });

  test("whoever owns the mailbox takes the account back from whoever registered it", async ({
    page,
    request,
  }) => {
    // Somebody registers an address that is not theirs. Its owner gets the
    // verification mail, does not know the password, and sets their own: the
    // one typed at sign-up must never open the account.
    const timestamp = Date.now();
    const email = `test-verify-owner-${timestamp}@hook0.local`;
    const signUpPassword = `TestPassword123!${timestamp}`;
    const ownerPassword = `MailboxOwner456!${timestamp}`;

    const registerResponse = await request.post(`${API_BASE_URL}/register`, {
      headers: fromItsOwnAddress(),
      data: { email, first_name: "Test", last_name: "User", password: signUpPassword },
    });
    expect(registerResponse.status()).toBeLessThan(400);

    const token = await getVerificationTokenFromMailpit(request, email, BACKEND_ROUNDTRIP_TIMEOUT);

    // A password that is not the account's is refused under its field, and the
    // form stays: the link still works.
    await openVerificationLink(page, token, ownerPassword);
    await expect(page.getByText("That is not the password chosen at sign-up")).toBeVisible({
      timeout: BACKEND_ROUNDTRIP_TIMEOUT,
    });
    await expect(page.locator('[data-test="verify-email-form"]')).toBeVisible();

    const loginWith = (password: string) =>
      request.post(`${API_BASE_URL}/auth/login`, {
        headers: fromItsOwnAddress(),
        data: { email, password },
        failOnStatusCode: false,
      });
    expect(
      (await (await loginWith(signUpPassword)).json()).id,
      "opening the link must not have activated the account"
    ).toBe("AuthEmailNotVerified");

    // The way in is on that same page.
    await page.locator('[data-test="verify-email-reset-link"]').click();
    await expect(page).toHaveURL(/\/begin-reset-password/);
    const resetRequest = await request.post(`${API_BASE_URL}/auth/begin-reset-password`, {
      headers: fromItsOwnAddress(),
      data: { email },
    });
    expect(resetRequest.status()).toBeLessThan(400);
    const resetToken = await getPasswordResetTokenFromMailpit(
      request,
      email,
      BACKEND_ROUNDTRIP_TIMEOUT
    );
    await page.goto(`/reset-password?token=${encodeURIComponent(resetToken)}`);
    await page.locator('[data-test="reset-password-new-password-input"]').fill(ownerPassword);
    await page.locator('[data-test="reset-password-confirm-password-input"]').fill(ownerPassword);
    await page.locator('[data-test="reset-password-submit-button"]').click();
    await expect(page).toHaveURL(/\/login/, { timeout: BACKEND_ROUNDTRIP_TIMEOUT });

    expect(
      (await (await loginWith(signUpPassword)).json()).id,
      "the password typed at sign-up is gone"
    ).toBe("AuthFailedLogin");
    expect((await loginWith(ownerPassword)).status()).toBe(201);
  });
});
