// Per-page strings for hook0-vs-webhook-relay (EN base).
//
// Facts captured 2026-11-30 from webhookrelay.com (home page, pricing, the
// Outbound Gateway page) and the UK Companies House register; Hook0 from its
// pricing, DPA, the output worker source and the CLI.
//
// Webhook Relay sells two products. The original one is an INBOUND gateway with
// tunnels: it receives third-party webhooks and forwards them to localhost,
// private servers, Kubernetes or cloud queues. Absent from the October capture, it
// also sells an OUTBOUND "Outbound Gateway" (generally available) that sends a
// product's events to its customers, which makes it a direct alternative to
// Hook0 on the sending side. The page compares both products against Hook0 and
// must never again describe Webhook Relay as inbound-only.
//
// Honesty gate (content-seo doctrine #4):
//   - Webhook Relay's inbound product lists a self-hosted option through sales;
//     its outbound page says self-hosting is not offered. Keep the two apart.
//   - Webhook Relay counts outbound "messages per month", Hook0 counts events
//     per day: different units, never converted into one another.
//   - Webhook Relay's pricing page and outbound page show different monthly
//     prices for the same plan; quote the outbound page (monthly / yearly).
//   - Any attribute we cannot source is "Not stated".
module.exports = {
  pageTitle: 'Hook0 vs Webhook Relay: Outbound Webhooks Compared (2026)',
  pageDescription: "Webhook Relay now sends webhooks too. Retries, signatures, retention, self-hosting and prices of its Outbound Gateway next to Hook0, plus its inbound tunnels.",
  pageModified: '2026-11-30',
  breadcrumb: 'Hook0 vs Webhook Relay',
  tldr: {
    h2: 'Hook0 or Webhook Relay: which one should you use?',
    body: "Both now send webhooks to your customers. Webhook Relay started as an inbound gateway that receives webhooks from GitHub or Stripe and forwards them into private networks, and it added an Outbound Gateway that signs, retries and logs your own events. Pick Webhook Relay if you need inbound routing and outbound delivery from one vendor and a 48-hour retry window is enough. Pick Hook0 if you send webhooks and want a longer retry window (up to 24 attempts over 8 days by default), an EU publisher, or the option to self-host the delivery engine from open-source code.",
  },
  hero: {
    eyebrow: 'Comparison',
    titleBefore: 'Hook0 vs Webhook Relay',
    titleAccent: 'Two Ways to Send Webhooks',
    subtitle: "Webhook Relay began on the receiving side and now has an Outbound Gateway for sending. Hook0 has only ever done outbound delivery. This page compares the two outbound products line by line, then covers the inbound tunnels Hook0 does not try to replace.",
    ctaPrimary: 'Start Free',
    ctaSecondary: 'Try the Playground',
  },
  differentiators: {
    eyebrow: 'What Each One Does',
    h2: 'Key Differences',
    cards: [
      { title: 'One Product or Two', body: "Webhook Relay sells an inbound gateway (receive third-party webhooks, transform them, forward them behind a firewall) and an Outbound Gateway (send your events to your customers). Hook0 does outbound delivery only. If you need both directions from one vendor, that is Webhook Relay's case." },
      { title: 'Retry Window: 48 Hours or 8 Days', body: "Webhook Relay's Outbound Gateway makes up to 8 attempts within 48 hours. Hook0 retries up to 24 times over 8 days by default, so an endpoint that stays down for a long weekend still gets its events. On a self-hosted Hook0 both limits are settings of the output worker." },
      { title: 'Self-Hosting the Sender', body: "Webhook Relay's outbound page states that self-hosting is not offered for the Outbound Gateway. Hook0's server is source-available under SSPL-1.0 and its SDKs are MIT, so you can run the whole delivery engine on your own infrastructure without talking to anyone." },
      { title: 'EU Publisher, EU Cloud by Default', body: "Hook0 is published by a French company with no US parent, subsidiary or establishment, and its managed cloud runs in the EU by default. Webhook Relay is published by AppScension Ltd, a UK company, and says it runs on Google Cloud; its public pages do not state a data region." },
    ],
  },
  comparison: {
    eyebrow: 'Side by Side',
    h2: 'Outbound Webhooks, Line by Line',
    headers: { feature: 'Feature', hook0: 'Hook0', relay: 'Webhook Relay' },
    rows: [
      { feature: 'Products', hook0Html: 'Outbound webhooks-as-a-service', relayHtml: 'Inbound gateway with tunnels, and an Outbound Gateway' },
      { feature: 'Outbound retries', hook0Html: 'Up to 24 attempts over 8 days (defaults)', relayHtml: 'Up to 8 attempts within 48 hours' },
      { feature: 'Signatures', hook0Html: 'HMAC-SHA256 in <code>X-Hook0-Signature</code>; Standard Webhooks headers as a worker option (off by default)', relayHtml: 'HMAC-SHA256, Standard Webhooks headers, one <code>whsec_</code> secret per endpoint' },
      { feature: 'Customer portal', hook0Html: 'Embeddable', relayHtml: 'Embeddable, on every plan' },
      { feature: 'Delivery history', hook0Html: '7 days (Developer), 14 days (Startup), 30 days (Pro)', relayHtml: '35 days' },
      { feature: 'Free plan (outbound)', hook0Html: '100 events per day', relayHtml: '50 customers, 50,000 messages per month' },
      { feature: 'Paid plans (outbound)', hook0Html: 'Startup €59/month, up to 30,000 events a day; Pro €190/month, up to 100,000 events a day', relayHtml: 'Basic $9.99/month (100,000 messages), Business $79.99 (1M), Pro $249.99 (5M); $8.99, $71.99 and $224.99 billed yearly' },
      { feature: 'Self-hosted sender', hook0Html: 'Yes, from the open-source code', relayHtml: 'Not offered for the Outbound Gateway' },
      { feature: 'Inbound routing and transformations', hook0Html: 'Not offered', relayHtml: 'JavaScript and Lua functions, filters, forwarding to private servers, Kubernetes and cloud queues' },
      { feature: 'Local development', hook0Html: '<code>hook0 listen</code> tunnel, no account', relayHtml: 'Tunnels from the Basic plan' },
      { feature: 'Publisher', hook0Html: 'French company, no US entity', relayHtml: 'AppScension Ltd (UK)' },
      { feature: 'Hosting', hook0Html: 'Managed EU cloud (Clever Cloud FR) + self-host', relayHtml: 'Google Cloud (region not stated)' },
      { feature: 'Source', hook0Html: 'Server and relay SSPL-1.0, SDKs MIT', relayHtml: 'Not stated' },
    ],
  },
  fit: {
    h2: 'Where Webhook Relay Fits Better',
    body: "Pick Webhook Relay when the receiving side is part of the job. It gets GitHub, Stripe or Shopify webhooks into a CI server or a Kubernetes service with no public IP, reshapes payloads with a function before they land, and fans one inbound webhook out to several internal targets. If you also send webhooks and a 48-hour retry window suits your customers, one vendor for both directions is simpler. Hook0 does not transform inbound traffic, and its tunnel is a development tool.",
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Common Questions',
    items: [
      { q: 'Does Webhook Relay send webhooks to customers?', a: "Yes. Its Outbound Gateway, listed as generally available, delivers a product's events to its customers' endpoints with HMAC-SHA256 signatures in the Standard Webhooks format, up to 8 attempts within 48 hours, an embeddable customer portal and 35 days of delivery history. Its inbound gateway and tunnels remain a separate product." },
      { q: 'Is Hook0 an alternative to Webhook Relay?', a: "For sending webhooks, yes: both deliver your events to your customers' endpoints with signatures, retries, logs and a customer portal. Hook0 retries longer by default and can be self-hosted. For receiving and routing third-party webhooks into private networks, no: Hook0 does not do inbound routing, and its tunnel is meant for development." },
      { q: 'How much does Webhook Relay cost compared with Hook0?', a: "Webhook Relay's outbound quotas are per month: 50,000 messages free, then Basic at $9.99/month for 100,000, Business at $79.99 for 1 million and Pro at $249.99 for 5 million (about 10% less billed yearly). Hook0 counts events per day: 100 free, Startup at €59/month for up to 30,000 a day, Pro at €190/month for up to 100,000 a day. The two units differ, so compare them on your own traffic. Prices as published on 30 November 2026." },
      { q: 'Can Hook0 forward webhooks to localhost?', a: 'Yes, for development. Run hook0 listen 3000 and the CLI prints a public URL on play.hook0.com. Every request sent to it is forwarded to localhost:3000 through a WebSocket tunnel. No account is needed, and you can run your own relay with --relay-url.' },
      { q: 'Where is my data hosted?', a: "Hook0 Cloud runs in the EU by default, and Hook0 is published by a French company with no US entity. Webhook Relay states that it runs on Google Cloud, and its public pages do not name a region. Hook0 can be self-hosted from its open-source code. Webhook Relay lists a self-hosted option for its inbound product through its sales team, and states that its Outbound Gateway cannot be self-hosted." },
      { q: 'Is Hook0 affiliated with Webhook Relay?', a: 'No. Webhook Relay is a trademark of its owner. Hook0 is independent and is not affiliated with or endorsed by Webhook Relay. This page is a factual comparison for teams evaluating both.' },
    ],
  },
  comparisonSources: {
    competitors: ['Webhook Relay'],
    scope: 'This page compares the outbound webhook products, the inbound features, hosting and public plans of Hook0 and Webhook Relay. Prices and quotas are each vendor\'s published figures. Company details come from the UK Companies House register.',
    sources: [
      { label: 'Webhook Relay home page', url: 'https://webhookrelay.com/', consulted: '2026-11-30' },
      { label: 'Webhook Relay Outbound Gateway', url: 'https://webhookrelay.com/outbound-webhooks/', consulted: '2026-11-30' },
      { label: 'Webhook Relay pricing', url: 'https://webhookrelay.com/pricing/', consulted: '2026-11-30' },
      { label: 'AppScension Ltd on Companies House', url: 'https://find-and-update.company-information.service.gov.uk/company/10705698', consulted: '2026-10-06' },
    ],
    updated: '2026-11-30',
  },
  related: {
    h2: 'Related',
    links: [
      { enSlug: 'hook0-vs-hookbase', label: 'Hook0 vs Hookbase' },
      { enSlug: 'hook0-vs-ngrok', label: 'Hook0 vs ngrok' },
      { enSlug: 'hook0-vs-requeue', label: 'Hook0 vs Requeue' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'webhook-playground', label: 'Webhook Tester' },
      { enSlug: 'eu-webhook-infrastructure', label: 'EU Webhook Infrastructure' },
      { enSlug: 'self-hosted-webhooks', label: 'Self-Hosted Webhooks' },
      { enSlug: 'hook0-alternatives', label: 'Hook0 Alternatives' },
    ],
  },
};
