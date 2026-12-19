// Per-page strings for github-webhook-tester (EN base, pilot page).
// Provider facts verified against docs.github.com validating-webhook-deliveries,
// re-checked 2026-11-24.
module.exports = {
  slug: 'github-webhook-tester',
  track: 'github-webhook-tester',
  pageTitle: 'GitHub Webhook Tester: Inspect Every Delivery and Signature | Hook0',
  pageDescription:
    'Test GitHub webhooks free, no signup. Point a repository webhook at a public URL and inspect the payload, the X-GitHub-Event header and the X-Hub-Signature-256 you have to verify.',
  keywords:
    'github webhook tester, test github webhook, github webhook test, test github webhook locally, verify github webhook signature, github webhook debug',
  faqHeading: 'GitHub webhook testing questions',
  hero: {
    eyebrow: 'GitHub Webhook Tester',
    h1Before: 'Test GitHub webhooks',
    h1Accent: 'and inspect every delivery',
    subtitle:
      'Point a repository or organization webhook at a public URL and read the payload, the <code>X-GitHub-Event</code> type and the <code>X-Hub-Signature-256</code> header in your browser. No signup, nothing to install.',
    ctaPrimary: 'Open the tester',
    ctaSecondary: 'How the playground works',
    trust: 'Free, no account. Works with repository and organization webhooks.',
  },
  steps: {
    eyebrow: 'How it works',
    h2: 'Test a GitHub webhook in four steps',
    intro:
      'play.hook0.com catches the delivery for you, so you can read the exact payload and headers before your handler is anywhere near ready.',
    items: [
      {
        title: 'Get a public URL',
        body: 'Open <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">the tester</a> for a URL that accepts any POST. No install, no server of your own.',
      },
      {
        title: 'Add it to your repo',
        body: 'In your repository, open Settings, Webhooks, Add webhook and paste the URL as the Payload URL. Choose the events you care about and save.',
      },
      {
        title: 'Trigger and inspect',
        body: 'Do the action, such as a push or a new pull request, then read the raw body plus the <code>X-GitHub-Event</code>, <code>X-GitHub-Delivery</code> and <code>X-Hub-Signature-256</code> headers.',
      },
      {
        title: 'Redeliver while you debug',
        body: 'GitHub keeps a Recent Deliveries list on the webhook with a Redeliver button, so you can resend the same payload, up to 3 days old, as you fix your handler.',
      },
    ],
  },
  signature: {
    eyebrow: 'Signature',
    h2: 'How GitHub signs a webhook delivery',
    intro:
      'GitHub signs the delivery with a secret you set on the webhook, so you can confirm the request really came from GitHub. Match the header exactly and you are done.',
    facts: [
      { label: 'Signature header', value: '<code>X-Hub-Signature-256</code>, a value that starts with <code>sha256=</code>.' },
      { label: 'Algorithm', value: 'HMAC-SHA256, hex encoded, computed over the raw request body.' },
      { label: 'Legacy header', value: '<code>X-Hub-Signature</code> carries an older SHA-1 signature. Prefer the 256 version and ignore SHA-1.' },
      { label: 'Shared secret', value: 'The secret you typed into the webhook settings. Store it when you create the hook. If you lose it, set a new one in the same settings.' },
      { label: 'Event and delivery', value: '<code>X-GitHub-Event</code> names the event, <code>X-GitHub-Delivery</code> is a unique GUID for the event.' },
      { label: 'Replay a delivery', value: 'Recent Deliveries, then Redeliver, resends a payload from the past 3 days.' },
    ],
    note: 'Read the raw body and the <code>X-Hub-Signature-256</code> value in the tester, then reproduce the HMAC in your own code to confirm it matches.',
    sample: {
      h3: 'Check your verifier against GitHub\'s test values',
      intro: 'A Node.js check that compares in constant time. Run it on the test values GitHub publishes before you point a live webhook at it.',
      code: "const crypto = require('node:crypto');\n\nfunction verifyGitHub(rawBody, signatureHeader, secret) {\n  const expected = 'sha256=' + crypto.createHmac('sha256', secret).update(rawBody).digest('hex');\n  const a = Buffer.from(expected);\n  const b = Buffer.from(signatureHeader || '');\n  return a.length === b.length && crypto.timingSafeEqual(a, b);\n}",
      test: 'With the secret <code>It\'s a Secret to Everybody</code> and the payload <code>Hello, World!</code>, GitHub expects <code>sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17</code>. If your function returns false on these values, the bug is in your code, not in the delivery.',
    },
  },
  faq: {
    items: [
      {
        q: 'How do I test a GitHub webhook?',
        a: 'Open the tester to get a public URL, add it as the Payload URL under your repository Settings, Webhooks, then trigger an event. The tester shows the exact body and headers GitHub sent, and GitHub keeps a Recent Deliveries list you can redeliver from for 3 days.',
      },
      {
        q: 'How do I test a GitHub webhook locally?',
        a: 'Install the Hook0 CLI and run <code>hook0 listen 3000</code>. It opens a public play.hook0.com URL and relays every request it receives to your local server on port 3000, so you never open a port on your machine. Use that URL as the Payload URL.',
      },
      {
        q: 'Which header holds the GitHub webhook signature?',
        a: '<code>X-Hub-Signature-256</code>, a hex HMAC-SHA256 of the raw body prefixed with <code>sha256=</code>. An older <code>X-Hub-Signature</code> header carries a SHA-1 value that you can ignore.',
      },
      {
        q: 'Why is my GitHub signature check failing?',
        a: 'Usually because the body was parsed and re-encoded before hashing. GitHub signs the raw bytes, so compute the HMAC over the exact payload you received. Comparing the header and body in the tester shows you what to sign.',
      },
      {
        q: 'Is the webhook tester free?',
        a: 'Yes. <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">play.hook0.com</a> is free with no signup. When you want to send your own signed webhooks to your users, Hook0 Cloud has a free tier and you can self-host the server, whose source code is published under SSPL-1.0.',
      },
      {
        q: 'How long does the tester keep my requests, and who can see them?',
        a: 'Each URL keeps up to 1,000 requests, oldest dropped first, and every request is deleted after 24 hours. There is no account, so nothing ties the URL to you, and the page loads no analytics script. Anyone who has the URL can read what it received, so keep live secrets out of test payloads.',
      },
    ],
  },
};
