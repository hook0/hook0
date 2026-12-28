// Per-page strings for hook0-vs-convoy (EN base).
// Facts rechecked 2026-12-24 at the source: GitHub API and README (v26.11.1 on
// 2026-12-23, 2,898 stars, Elastic License v2.0, Postgres-only queue experimental
// and licensed) and the getconvoy.io/pricing JSON-LD offers (Cloud Pro $99,
// Cloud Premium $499, self-hosted Premium $999, Enterprise custom). The 25 events/s
// Pro cap was read on 2026-10-15; the pricing page no longer prints it, so the copy
// dates it, as webhook-cost-comparison does.
// Hook0 cost rows: daily quotas spread over a 30-day month, overage at the
// per-event rates of locales/en/pricing.js.
module.exports = {
  pageTitle: 'Hook0 vs Convoy: Webhook Platforms Compared (2026)',
  pageDescription: 'Hook0 vs Convoy, checked 24 December 2026: what each costs from 100k to 10M events a month, ELv2 vs SSPL by use case, and how to migrate.',
  pageModified: '2026-12-24',
  breadcrumb: 'Hook0 vs Convoy',
  tldr: {
    h2: 'Hook0 or Convoy: which one should you pick?',
    body: "Pick Convoy if one gateway should both receive and send your webhooks, or if you send a million events a month or more at a steady rate, since its cloud Pro plan is a flat $99 a month. Pick Hook0 if you only send webhooks and want a free tier with no end date, a self-hosted server with every feature and no licence key, PostgreSQL as the only dependency, and a managed cloud run in France by a French company. Both publish their full source under licences that are not OSI-approved: SSPL-1.0 for Hook0, Elastic License v2.0 for Convoy.",
  },
  whatIs: {
    h2: 'What is Convoy?',
    paragraphs: [
      'Convoy is a webhooks gateway written in Go by Frain Technologies (YC W22). One deployment sends webhooks to your customers\' endpoints and receives webhooks from providers such as GitHub, with retries, per-endpoint rate limits and a customer portal. It comes as a free self-hosted Community edition, a self-hosted Premium licence and a managed cloud.',
      'The code lives on GitHub at <a href="https://github.com/frain-dev/convoy" class="underline">frain-dev/convoy</a> under the Elastic License v2.0. On 24 December 2026 the repository had about 2,900 stars, and its latest release was v26.11.1, published the day before. A self-hosted install runs on PostgreSQL and Redis; the README describes a Postgres-only delivery queue as experimental and reserved for licensed installs.',
    ],
  },
  hero: {
    eyebrow: 'Comparison',
    titleBefore: 'Hook0 vs Convoy',
    titleAccent: 'Same Problem, Different Trade-offs',
    subtitle: "Both publish their full source code. Both are built on PostgreSQL. The real differences sit elsewhere: Rust vs Go, SSPL-1.0 vs Elastic License v2.0, and daily event quotas vs flat throughput tiers. This page breaks down what actually matters when you're picking one for production.",
    ctaPrimary: 'Start Free',
    ctaSecondary: 'Try the Playground',
  },
  differentiators: {
    eyebrow: 'Why Hook0',
    h2: 'Key Differences',
    cards: [
      { title: 'Event Quotas vs Throughput Tiers', body: "Convoy prices its cloud by throughput: Pro is $99/month flat for 25 events per second, Premium is $499/month with custom rate limits, and nothing stays free after the 14-day trial. Self-hosted, its Premium features (JS transformations, RBAC, white-labelling) cost $999/month. Hook0 Cloud prices by daily volume: free up to 100 events a day, Startup at €59/month, Pro at €190/month for 100,000 events a day, and overage is billed per event instead of blocking delivery. The self-hosted Hook0 server includes every feature at no licence cost." },
      { title: 'An EU Region vs a French Operator', body: 'Hook0\'s managed cloud runs its application data plane in France at Clever Cloud (the US Cloudflare CDN is disclosed in our <a href="/data-processing-addendum" class="underline">DPA</a>), designed for GDPR compliance, and Hook0 is operated by a French company. Convoy Cloud lets you pick a US or an EU region at signup and lists data residency options on its Enterprise plan; Convoy\'s company address is in San Francisco. Where your data sits and which law binds the vendor are two separate questions.' },
      { title: 'Rust vs Go', body: 'Hook0 is written in Rust. No garbage collector means no GC pauses, lower memory usage, and more predictable latency under load. Convoy is written in Go, which has good throughput but does use garbage collection. At high volume, the difference shows up in tail latencies.' },
      { title: 'SSPL-1.0 vs Elastic License v2.0', body: 'Convoy uses the Elastic License v2.0: full source available, but offering Convoy as a managed service requires a commercial agreement. Hook0 uses SSPL-1.0: full source available, but cloud providers cannot resell it as a competing service. Both are source-available licenses and neither is OSI-approved. The practical difference is which activity is restricted, not how much code you can read.' },
    ],
  },
  comparison: {
    eyebrow: 'Feature Comparison',
    h2: 'Side by Side',
    headers: { feature: 'Feature', hook0: 'Hook0', convoy: 'Convoy' },
    rows: [
      { feature: 'License', hook0Html: 'SSPL-1.0 (full source available, not OSI-approved)', convoyHtml: 'Elastic License v2.0 (full source available, not OSI-approved)' },
      { feature: 'Language', hook0Html: 'Rust', convoyHtml: 'Go' },
      { feature: 'Database', hook0Html: 'PostgreSQL only', convoyHtml: 'PostgreSQL + Redis (a Postgres-only queue is experimental and needs a licence)' },
      { feature: 'Free Plan', hook0Html: 'Cloud: 100 events/day, no end date', convoyHtml: 'Cloud: 14-day trial at 100 events/day; self-hosted Community stays free' },
      { feature: 'Webhook Direction', hook0Html: 'Outbound (sending)', convoyHtml: 'Outbound + inbound' },
      { feature: 'Managed Cloud', hook0Html: 'Yes (Clever Cloud FR, US Cloudflare CDN disclosed)', convoyHtml: 'Yes (US or EU region, picked at signup)' },
      { feature: 'Self-Hosting', hook0Html: 'Free (Docker / K8s)', convoyHtml: 'Free (Community tier)' },
      { feature: 'Paid Plans', hook0Html: 'Startup €59/month, Pro €190/month', convoyHtml: 'Cloud Pro $99/month, Cloud Premium $499/month, self-hosted Premium $999/month, Enterprise on quote' },
      { feature: 'SOC 2', hook0Html: 'Planned', convoyHtml: 'SOC 2 Type 1' },
      { feature: 'Signature Header', hook0Html: '<code>X-Hook0-Signature</code> (HMAC-SHA256)', convoyHtml: '<code>X-Convoy-Signature</code> (HMAC)' },
      { feature: 'Retry Logic', hook0Html: 'Configurable 2-phase (fast + slow, smart defaults)', convoyHtml: 'Configurable' },
      { feature: 'Primary Repo', hook0Html: '<a href="https://github.com/hook0/hook0" class="underline">GitHub</a> + <a href="https://gitlab.com/hook0/hook0" class="underline">GitLab</a>', convoyHtml: '<a href="https://github.com/frain-dev/convoy" class="underline">GitHub</a> (~2.9k stars)' },
      { feature: 'Funding', hook0Html: '100% Bootstrapped', convoyHtml: 'VC-backed (YC W22, Frain Technologies)' },
    ],
  },
  cost: {
    h2: 'What each costs at the same monthly volume',
    intro: 'Hook0 bills a daily event quota and Convoy bills a throughput tier, so the two price lists never line up on their own. This table turns both into a monthly bill for the same traffic, on list prices read on 24 December 2026, excluding VAT.',
    caption: 'Monthly cost of Hook0 Cloud and Convoy Cloud at equal event volumes',
    headers: { volume: 'Events per month', hook0: 'Hook0', convoy: 'Convoy' },
    rows: [
      { volume: 'Up to 3,000 (100 a day)', hook0: '€0 on Developer, with no end date', convoy: '$0 for the 14-day trial, then $99 on Cloud Pro' },
      { volume: '100,000 (about 3,300 a day)', hook0: '€59 on Startup', convoy: '$99 on Cloud Pro' },
      { volume: '1 million (about 33,000 a day)', hook0: '€190 on Pro', convoy: '$99 on Cloud Pro' },
      { volume: '5 million (about 167,000 a day)', hook0: 'About €390 on Pro (€190 plus 2M overage events at €0.0001)', convoy: '$99 on Cloud Pro' },
      { volume: '10 million (about 333,000 a day)', hook0: 'About €890 on Pro (€190 plus 7M overage events at €0.0001)', convoy: '$99 on Cloud Pro if peaks stay under its throughput cap, otherwise $499 on Premium' },
      { volume: 'Self-hosted, every feature', hook0: '€0 licence, infrastructure not included', convoy: '$999 a month for the Premium licence, infrastructure not included' },
    ],
    notes: [
      'Hook0 quotas are daily. Startup covers 30,000 events a day, then €0.003 per event; Pro covers 100,000 a day, then €0.0001 per event. The figures assume traffic spread evenly over a 30-day month. Overage on paid plans is billed, never blocked.',
      'Convoy Cloud has no per-event metering. When we read its plan limits on 15 October 2026, Pro allowed 25 events per second and Premium had custom limits; the pricing page now shows only the $99 and $499 prices. Ten million events a month spread evenly is about 3.9 events per second, so your peak rate matters more than your monthly total.',
      'On self-hosted Convoy, the Premium licence unlocks portal links, JavaScript transformations, role-based access control, endpoint circuit breaking and white-labelling. The Hook0 server has no paid tier, and the code you self-host is the code that runs Hook0 Cloud.',
    ],
    verdict: 'From about a million events a month, Convoy Cloud costs less on list price, as long as your traffic stays under its throughput cap. Below that volume, when you need a free plan that does not expire, or when you self-host and want every feature without a licence fee, Hook0 costs less.',
  },
  license: {
    h2: 'SSPL-1.0 vs Elastic License v2.0: what each lets you do',
    intro: 'Neither licence is OSI-approved, and both let you read, change and self-host the full source. They restrict different things, and those are what a legal review will ask about.',
    caption: 'What the Hook0 and Convoy licences allow, by use case',
    headers: { useCase: 'What you want to do', hook0: 'Hook0 (SSPL-1.0)', convoy: 'Convoy (Elastic License v2.0)' },
    rows: [
      { useCase: 'Self-host it to send webhooks from your own product', hook0: 'Allowed, every feature included', convoy: 'Allowed; Premium features need a paid licence key' },
      { useCase: 'Read, fork and modify the source', hook0: 'Allowed', convoy: 'Allowed' },
      { useCase: 'Edit the code to switch on paid features', hook0: 'There is no licence key and nothing to switch on', convoy: 'Forbidden; the licence bars moving, changing or circumventing the licence key' },
      { useCase: 'Sell the software itself as a hosted webhook service', hook0: 'Allowed only if you publish the source of your whole service stack under SSPL', convoy: 'Forbidden without a commercial agreement with Convoy' },
      { useCase: 'Pass a procurement rule that requires an OSI licence', hook0: 'No', convoy: 'No' },
    ],
    note: 'This is a plain reading of the licence texts (SSPL-1.0 section 13, the "Limitations" of the Elastic License 2.0) and not legal advice. Hook0 client SDKs are MIT.',
  },
  migration: {
    h2: 'How to move from Convoy to Hook0, step by step',
    intro: 'The two data models map almost one to one. Most of the work is in the cutover, which you can run one customer at a time.',
    steps: [
      'List what Convoy does for you today. Outgoing projects move to Hook0. Incoming projects, where Convoy receives webhooks from providers, stay on Convoy or go to an inbound gateway, because Hook0 only sends webhooks.',
      'Map the objects. A Convoy project becomes a Hook0 application, each Convoy endpoint with its subscription becomes a Hook0 subscription (a target URL plus the event types it receives), and Convoy event types become Hook0 event types.',
      'Create the application, event types and subscriptions through the Hook0 API or dashboard, in Hook0 Cloud or on your own server.',
      'Change the producer. Where your code publishes an event to Convoy, it sends the same payload to the Hook0 event API.',
      'Update signature checks. Receivers verify <code>X-Hook0-Signature</code> (HMAC-SHA256 over the raw body) instead of <code>X-Convoy-Signature</code>. Ask each customer to accept both headers until their cutover is done.',
      'Cut over one customer at a time. Create their Hook0 subscriptions, route their events to Hook0 and disable their Convoy endpoints in the same deploy, so no receiver gets an event twice. If a delivery is missed, replay it with <code>POST /events/{event_id}/replay</code>.',
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Common Questions',
    items: [
      { q: 'Is Convoy open-source?', a: 'Convoy publishes its full source code under the Elastic License v2.0, which is not an OSI-approved open-source license: it forbids offering Convoy as a managed service without a commercial agreement. Hook0 is in the same family: full source code under SSPL-1.0, also not OSI-approved, with a restriction aimed at cloud providers reselling it. If your procurement policy strictly requires an OSI license, neither qualifies.' },
      { q: 'Does Convoy have a managed cloud?', a: "Yes. Convoy Cloud has a 14-day trial (1 project, 100 events per day), then Pro at $99/month flat and Premium at $499/month, with no per-event metering (on 15 October 2026, Pro was capped at 25 events per second). You pick a US or an EU region at signup. Hook0's managed cloud is EU-hosted from the free tier onward, with paid plans at €59 and €190 per month." },
      { q: 'How do Hook0 and Convoy compare on pricing?', a: "Self-hosted, both servers are free, but Convoy's Premium features cost $999/month while the Hook0 server ships every feature. In the cloud, Convoy charges a flat price per throughput tier, $99/month on Pro and $499/month on Premium. Hook0 Cloud is free up to 100 events a day, then €59/month for 30,000 events a day and €190/month for 100,000, with overage billed per event. At 100,000 events a month Hook0 costs €59 against $99. At 1 million it costs €190 against $99, and at 10 million about €890 against $99 if your peaks fit Convoy Pro. The cost table above has every step." },
      { q: 'How do Hook0 and Convoy compare on performance?', a: 'Hook0 is written in Rust, so there are no garbage collection pauses. That means more predictable latency and lower memory usage under load. Convoy is written in Go, which performs well but does have GC overhead. Infrastructure-wise, both need PostgreSQL, but Convoy also requires Redis.' },
      { q: 'What does Convoy do better than Hook0?', a: 'Convoy handles both inbound and outbound webhooks in one product, while Hook0 focuses on outbound delivery. Convoy also has a SOC 2 Type 1 attestation, more GitHub stars (about 2,900), publicly referenced fintech customers, and flat throughput-based cloud plans from $99/month that some teams prefer for billing predictability.' },
      { q: 'Is Convoy still maintained?', a: "Yes, judging by its public repository. Convoy published 10 releases between 28 September and 23 December 2026 (the latest is v26.11.1), and 19 commits from 3 authors landed between 24 November and 23 December, 13 of them from one maintainer. Some competitor pages say the company behind Convoy has wound down. We cannot check a vendor's staffing, so read the release history yourself before you decide." },
      { q: 'How do I move from Convoy to Hook0?', a: "Map one model onto the other. A Convoy project becomes a Hook0 application, each Convoy endpoint and its subscription becomes a Hook0 subscription (a target URL plus the event types it receives), and Convoy event types become Hook0 event types. Then point your producer at Hook0's event API instead of Convoy's. The signature scheme changes too: Hook0 signs each delivery with HMAC-SHA256 in an X-Hook0-Signature header, so every receiver updates its verification code at cutover. Move one customer at a time so nobody receives an event twice. Hook0 only sends webhooks, so if Convoy also receives incoming webhooks for you, keep that part on a separate tool." },
      { q: 'Is Convoy cheaper than Hook0?', a: "It depends on volume. At 100,000 events a month Hook0 Startup costs €59 and Convoy Cloud Pro $99. From about a million events a month, Convoy Pro's flat $99 costs less than Hook0 Pro (€190 at 1 million, about €890 at 10 million), as long as your peak rate fits its throughput cap. Self-hosted with every feature, Hook0 has no licence fee while Convoy Premium costs $999 a month. Prices read on 24 December 2026, excluding VAT." },
      { q: 'Convoy or Hookdeck: which one fits?', a: "Convoy is one gateway that receives and sends webhooks, and you can self-host its Community edition for free. Hookdeck splits the job in two products: the Event Gateway receives webhooks from providers such as Stripe or GitHub and is a closed-source managed service from $0 to $499/month, while Outpost sends webhooks to your customers, is Apache-2.0 and runs self-hosted or managed at $10 per million events. If you only need to send events to your users' endpoints, compare Convoy's outgoing side, Outpost and Hook0. Hook0 covers that direction only, self-hosts with PostgreSQL alone and runs its cloud in France." },
    ],
  },
  comparisonSources: {
    competitors: ['Convoy'],
    scope: 'This page compares the public plans, cost at equal volume, licence terms and maintenance status of Hook0 and Convoy, with Hookdeck facts taken from our Hook0 vs Hookdeck page. Prices are each vendor\'s published figures; maintenance is taken from Convoy\'s public GitHub activity.',
    sources: [
      { label: 'Convoy releases on GitHub', url: 'https://github.com/frain-dev/convoy/releases', consulted: '2026-12-24' },
      { label: 'Convoy commit history on GitHub', url: 'https://github.com/frain-dev/convoy/commits/main', consulted: '2026-12-24' },
      { label: 'Convoy README on GitHub', url: 'https://github.com/frain-dev/convoy/blob/main/README.md', consulted: '2026-12-24' },
      { label: 'Convoy pricing', url: 'https://www.getconvoy.io/pricing', consulted: '2026-12-24', archive: 'https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing' },
      { label: 'Convoy license on GitHub', url: 'https://github.com/frain-dev/convoy/blob/main/LICENSE', consulted: '2026-12-24' },
      { label: 'Hook0 pricing', url: 'https://www.hook0.com/pricing', consulted: '2026-12-24' },
    ],
    updated: '2026-12-24',
  },
  related: {
    h2: 'Related',
    links: [
      { enSlug: 'hook0-vs-hookbase', label: 'Hook0 vs Hookbase' },
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-alternatives', label: 'Hook0 Alternatives' },
      { enSlug: 'self-hosted-webhooks', label: 'Self-Hosted Webhooks' },
      { enSlug: 'webhook-cost-comparison', label: 'Webhook Cost Comparison' },
      { enSlug: 'eu-webhook-infrastructure', label: 'EU Webhook Infrastructure' },
      { enSlug: 'sovereign-webhooks', label: 'Sovereign Webhooks' },
      { enSlug: 'webhooks-for-ai-agents', label: 'Webhook MCP Server' },
    ],
  },
};
