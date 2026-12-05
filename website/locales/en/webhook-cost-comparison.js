// Per-page strings for webhook-cost-comparison (EN base).
// Hook0 figures verified against locales/en/pricing.js + src/includes/_pricing.ejs.
// Competitor figures sourced from their public pricing pages, checked 2026-12-05
// (Convoy Cloud tier limits: 2026-10-15, its Cloud tab did not render on 2026-12-05).
// The faq.items[].a text MUST match the visible card body byte-for-byte;
// the FAQPage JSON-LD is auto-generated from this same array.
module.exports = {
  pageTitle: 'Hookdeck, Svix, Hook0, Convoy Pricing: Webhook Costs in 2026',
  pageDescription: 'Hook0 from €59, Svix Basic from $20, Hookdeck Outpost $10/M events, Convoy Cloud from $99, Hookbase from $7. Public prices from 100k to 10M events a month.',
  pageModified: '2026-12-05',
  breadcrumb: 'Webhook Cost Comparison',
  track: 'webhook-cost-comparison',
  tldr: {
    h2: 'What does a webhook service cost at 1, 5 or 10 million events a month?',
    body: "On public prices read on 5 December 2026, at 1M, 5M and 10M events a month: Hook0 Pro costs €190, about €390 and about €890; Svix Basic about $115, $515 and $1,015; Hookdeck Outpost $9.50, $49.50 and $99.50 on its US-only Starter tier; Convoy Cloud Pro a flat $99 while traffic stays under 25 events per second; Hookbase $79, $229 and $479. Outpost is the cheapest per event. Hook0 is the option with EU data residency on every plan and an open-source (SSPL-1.0) server you can self-host for free. Retention, throughput caps and support move the real total; the table and its footnotes show where.",
  },
  hero: {
    eyebrow: 'Cost Comparison',
    titleBefore: 'Webhook Cost Comparison:',
    titleAccent: 'What You Actually Pay in 2026',
    subtitle: 'Five webhook services, five billing models. We put the public prices of Hook0, Svix, Hookdeck (Outpost and Event Gateway), Convoy and Hookbase on the same volumes, from 100,000 to 10 million events per month, with the asterisks pricing pages tend to leave out.',
    ctaPrimary: 'Start Free',
    ctaSecondary: 'See Hook0 Pricing',
    microcopy: '100 events/day free. No credit card. Open-source (SSPL-1.0).',
  },
  socialProof: true,
  costTable: {
    eyebrow: 'Cloud vs Cloud',
    h2: 'Monthly price by event volume',
    subtitle: 'Managed cloud plans only, public prices read on 5 December 2026. Hookdeck Event Gateway receives webhooks rather than sending them; it is listed because teams compare it on price. Self-hosting is covered further down.',
    headers: {
      provider: 'Service',
      volumes: ['100k events/mo', '1M events/mo', '5M events/mo', '10M events/mo'],
      eu: 'EU data residency (entry price)',
    },
    rows: [
      {
        provider: 'Hook0 Cloud¹',
        highlight: true,
        cells: ['€59 (Startup)', '€190 (Pro)', '≈ €390 (Pro + overage)', '≈ €890 (Pro + overage)'],
        eu: 'Included on every plan, free tier included. Data plane hosted in France (Clever Cloud).⁸',
      },
      {
        provider: 'Svix Basic²',
        highlight: false,
        cells: ['≈ $25', '≈ $115', '≈ $515', '≈ $1,015'],
        eu: 'Isolated data residency regions (US, EU) listed on every plan; the EEA DPA starts on Professional. Svix is a US-incorporated company.',
      },
      {
        provider: 'Svix Professional³',
        highlight: false,
        cells: ['≈ $495', '≈ $585', '≈ $985', '≈ $1,485'],
        eu: 'From $490/mo: EEA DPA included, EU among the documented regions.',
      },
      {
        provider: 'Hookdeck Outpost (managed)⁴',
        highlight: false,
        cells: ['$0.50', '$9.50', '$49.50', '$99.50'],
        eu: 'Starter is US-only. EU and Asia regions start on Growth: $499/mo plus $10 per million events.',
      },
      {
        provider: 'Hookdeck Event Gateway (inbound, Team)⁵',
        highlight: false,
        cells: ['$41.70', '$68.70', '$188.70', '$288.70'],
        eu: 'No region listed on the pricing page. Hookdeck is a Canadian company.',
      },
      {
        provider: 'Convoy Cloud⁶',
        highlight: false,
        cells: ['$99 (Pro)', '$99 (Pro)', '$99 (Pro)', '$99 (Pro)'],
        eu: 'EU region picked at signup on Pro and Premium. Convoy\'s company address is in San Francisco.',
      },
      {
        provider: 'Hookbase⁷',
        highlight: false,
        cells: ['$29 (Pro)', '$79 (Pro or Business)', '$229 (Business)', '$479 (Business)'],
        eu: 'No region listed on the pricing page.',
      },
    ],
    footnotes: [
      '¹ Hook0 quotas are daily; figures assume events spread evenly over a 30-day month. Startup (€59/mo) covers up to 30,000 events/day, then €0.003/event. Pro (€190/mo, or €1,824/yr with the 20% annual discount) covers up to 100,000 events/day, then €0.0001/event. Subscriptions and retries are free, and overage never blocks delivery.',
      '² Svix Free stops at 50,000 messages a month, with no paid overage and a 50 msg/s rate limit, so it is not priced here. Basic starts at $20/month with 50,000 messages included, then $0.0001 per message, with a 200 msg/s rate limit and up to 30 days of payload retention. Retries and messages Svix filters out are free; each 64 KiB chunk of payload counts as one message.',
      '³ Svix Professional starts at $490/month with 50,000 messages included, then $0.0001/message, with 800 msg/s and up to 90 days of retention. SOC 2 Type II, an unbranded app portal and static IPs start on this plan. Volume discounts are available on request, so the 5M and 10M figures are upper bounds.',
      '⁴ Hookdeck Outpost managed, Starter tier: the first 50,000 events each month are free, then $10 per million, prorated in 10,000-event chunks, with no base fee and 7-day retention. Retries are not billed; an event counts once per destination it is delivered to. SSO, RBAC and the EU region start on Growth, at $499/month plus the same $10 per million.',
      '⁵ Hookdeck Event Gateway is the inbound product, which receives, queues and forwards webhooks from third parties. Developer is free up to 10,000 events a month, with 3-day retention; past that the dashboard locks until the next billing period. Team starts at $39/month with 10,000 events included, then $3.00 per 100k events up to 5M and $2.00 per 100k from 5M to 10M. Growth uses the same meter from $499/month. Retries are included, 5 events/s per destination is included (more is a paid add-on), and discarded requests past 100,000 cost $2.50 per million.',
      '⁶ Convoy Cloud is flat-priced by throughput, with no per-event metering. Cloud plans start at $99/month (pricing page, 5 December 2026). As read on 15 October 2026, Pro covers up to 25 events per second with 7-day retention, and Premium is $499/month with custom rate limits. 25 events per second covers 10M events a month only when traffic is spread evenly; bursty traffic may need Premium. Nothing stays free after the 14-day cloud trial (1 project, 100 events/day). Self-hosted: Community is free, the Premium feature set is licensed at $999/month flat, infrastructure not included.',
      '⁷ Hookbase handles inbound and outbound webhooks. Each cell shows its cheapest plan at that volume: Pro is $29/month with 500,000 events, then $0.10 per 1,000; Business is $79/month with 2M events, then $0.05 per 1,000. Starter is $7/month for 25,000 events, then $0.50 per 1,000. The free plan rejects new webhooks past 1,000 events. Retention runs from 7 days (Starter) to 90 days (Business).',
      '⁸ The Hook0 data plane (API and database) runs on Clever Cloud in France, operated by a French company. Cloudflare (US) serves as CDN and is listed in our DPA.',
    ],
    pricesChecked: 'Prices read from public pricing pages on 5 December 2026, except the Convoy Cloud tier limits, read on 15 October 2026. Spotted an outdated figure? Tell us and we will fix it.',
  },
  methodology: {
    eyebrow: 'Methodology',
    h2: 'How to read this table',
    items: [
      'Managed cloud plans only. Self-hosting (licences plus infrastructure) is compared in the next section.',
      'Currencies as published: euros for Hook0, dollars for the rest. No conversion applied.',
      'Hook0 bills per event, not per delivery: one event fanning out to several subscriptions, retries included, counts once. Svix bills per message, Hookdeck Outpost per event and per destination, Hookdeck Event Gateway per event in graduated tiers, Convoy Cloud a flat price per throughput tier, Hookbase a monthly plan plus overage per 1,000 events.',
      'The sticker price is not the TCO: retention, throughput, EU data residency, support and compliance differ widely between plans. The footnotes carry the caveats.',
    ],
  },
  selfHost: {
    eyebrow: 'Self-Hosting',
    h2: 'Self-hosted webhook TCO: the licence is free, the ops are not',
    intro: 'Hook0, Svix, Hookdeck Outpost and Convoy can all run on your own infrastructure. The licence line is where they differ; everything else costs the same.',
    cards: [
      {
        title: 'Hook0 (SSPL-1.0)',
        body: 'Open-source (SSPL-1.0): the full server is published, nothing held back for an enterprise tier. Licence cost €0. Runs on Docker Compose or Kubernetes with PostgreSQL.',
      },
      {
        title: 'Svix (MIT, open-core)',
        body: 'The core server is MIT, but several enterprise features stay closed-source, and supported on-prem deployment is an Enterprise-plan feature. Licence cost $0 for the core.',
      },
      {
        title: 'Hookdeck Outpost (Apache 2.0)',
        body: 'Outpost is Apache 2.0 with no private fork: the self-hosted codebase matches the managed one. Licence cost $0. The managed service adds serverless scaling, SOC 2, SSO, RBAC and support.',
      },
      {
        title: 'Convoy (Elastic License v2)',
        body: 'Source-available: the licence forbids offering Convoy as a managed service. Community is free; the Premium feature set (JS transformations, RBAC, white-label portal) is licensed at $999/month.',
      },
    ],
    opsCard: {
      title: 'The bill nobody puts on their pricing page',
      body: 'Whichever licence you pick, self-hosting costs roughly the same: compute for the API and workers, a production PostgreSQL (plus queues or Redis depending on the product), monitoring, backups, security patching, version upgrades and an on-call rotation. Those line items do not care whose logo is on the repository. Compare licences and feature sets, then price the ops honestly: they quickly outgrow a €59 or $490 subscription.',
      close: 'That is also why we publish both: Hook0 Cloud when you want the ops included, self-hosting when you have the platform team for it.',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Webhook cost questions',
    items: [
      {
        q: 'How much does Hook0 cost?',
        a: 'Hook0 Cloud has a free Developer tier: 100 events/day, no credit card. Startup is €59/month for up to 30,000 events/day, then €0.003/event. Pro is €190/month for up to 100,000 events/day, then €0.0001/event, or €1,824/year with the 20% annual discount. Enterprise is custom. Self-hosting the open-source (SSPL-1.0) code is free.',
      },
      {
        q: 'What does a webhook service cost at 1 million events per month?',
        a: 'At 1M events/month on public prices read on 5 December 2026: Hook0 Pro is €190, Svix Basic is about $115 (Professional about $585), Hookdeck Outpost managed is $9.50, Hookdeck\'s inbound Event Gateway is $68.70 on Team, Convoy Cloud Pro is $99 flat and Hookbase is $79. Self-hosted, Convoy Community is free and its Premium licence is $999/month. The per-event sticker is only part of the bill: retention, throughput, EU data residency, support and compliance differ widely between those plans.',
      },
      {
        q: 'What does a webhook service cost at 5 or 10 million events per month?',
        a: 'On public prices read on 5 December 2026, at 5M events a month: Hook0 Pro is about €390, Svix Basic about $515 (Professional about $985), Hookdeck Outpost $49.50, Hookdeck Event Gateway Team $188.70, Convoy Cloud Pro $99 and Hookbase Business $229. At 10M: Hook0 about €890, Svix Basic about $1,015 (Professional about $1,485), Outpost $99.50, Event Gateway $288.70, Convoy $99 and Hookbase $479. Convoy\'s flat price holds only under 25 events per second; 10M events a month spread evenly is about 3.9 per second, so bursts matter more than the monthly total. The Outpost figure is its US-only Starter tier; its EU region starts at $499/month on Growth.',
      },
      {
        q: 'What hidden costs should I budget for with a webhook service?',
        a: 'Five line items rarely show in the headline price. Overage: past the included volume you pay per event, and some free tiers refuse extra events instead of billing them (the Hook0 Developer plan returns HTTP 429; Hook0 paid plans bill overage and never block delivery). Retention: log history grows with the plan, from a few days on free tiers to 30 or 90 days on paid ones. Throughput caps: Svix Free is limited to 50 messages per second, and Hookdeck Event Gateway includes 5 events per second per destination. Team features: SSO and RBAC often sit on a higher tier, as on Hookdeck Outpost, where they start with the $499/month Growth tier. Requests you never deliver: Hookdeck bills $2.50 per million discarded requests on its Event Gateway. If you self-host, the licence may be free, but compute, PostgreSQL, monitoring, upgrades and on-call time are not.',
      },
      {
        q: 'Does Hookdeck have a free tier?',
        a: 'Yes, on its inbound Event Gateway: the Developer plan is $0/month for up to 10,000 events, with 3-day retention and 1 user (Hookdeck pricing page, checked 5 December 2026). Outpost, its outbound product, is free for the first 50,000 events each month, then $10 per million events with no monthly minimum, as shown in the table above. Hook0 has a free tier for sending webhooks: 100 events per day, no credit card, EU-hosted.',
      },
      {
        q: 'Why is Hookdeck Outpost so much cheaper per event?',
        a: '$10 per million events is a genuinely low delivery price and we will not pretend otherwise. Outpost managed is metered outbound delivery infrastructure, hosted in the US on that Starter tier. Hook0 sells flat plans that include the dashboard, per-subscription filtering on business attributes, 7 to 30 days of retention depending on the plan, an EU data plane and an on-premise option. Depending on which of those you need, either can be the cheaper total.',
      },
      {
        q: 'Is self-hosting a webhook service really free?',
        a: 'The licence usually is: Hook0 (SSPL-1.0), the Svix core (MIT) and Hookdeck Outpost (Apache 2.0) cost nothing to run yourself, while Convoy is free in Community and $999/month for Premium features. The infrastructure and operations are never free: compute, PostgreSQL, monitoring, upgrades and on-call time are the real self-hosted TCO, and they are the same whichever product you deploy.',
      },
      {
        q: 'Which webhook service includes EU data residency?',
        a: 'Hook0 includes it on every plan, free tier included: the data plane runs on Clever Cloud in France, and Cloudflare (a US company) serves as CDN, as disclosed in our DPA. Hookdeck Outpost managed offers EU and Asia regions from its Growth tier ($499/month plus $10 per million events); its Starter tier is US-only. Svix lists isolated data residency regions on every plan and includes an EEA DPA from Professional ($490/month). Convoy Cloud lets you pick an EU region at signup. Hookbase lists no region on its pricing page. Note that where the data sits and which law binds the vendor are two different questions: Hook0 is operated by a French company, Svix is US-incorporated, Hookdeck Canadian, and Convoy gives a San Francisco company address.',
      },
    ],
  },
  comparisonSources: {
    competitors: ['Svix', 'Hookdeck', 'Convoy', 'Hookbase'],
    scope: 'These costs use each vendor\'s public prices for managed plans. Currencies are as published, with no conversion applied.',
    sources: [
      { label: 'Svix pricing', url: 'https://www.svix.com/pricing/', consulted: '2026-12-05' },
      { label: 'Hookdeck pricing', url: 'https://hookdeck.com/pricing', consulted: '2026-12-05', archive: 'https://web.archive.org/web/20260914151910/https://hookdeck.com/pricing' },
      { label: 'Hookdeck Outpost pricing', url: 'https://hookdeck.com/outpost/pricing', consulted: '2026-12-05' },
      { label: 'Convoy pricing', url: 'https://www.getconvoy.io/pricing', consulted: '2026-12-05', archive: 'https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing' },
      { label: 'Hookbase pricing', url: 'https://www.hookbase.app/pricing', consulted: '2026-12-05' },
    ],
    updated: '2026-12-05',
  },
  related: {
    h2: 'Related',
    links: [
      { enSlug: 'pricing', label: 'Hook0 Pricing' },
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-vs-convoy', label: 'Hook0 vs Convoy' },
      { enSlug: 'build-vs-buy-webhooks', label: 'Build vs Buy Webhooks' },
      { enSlug: 'self-hosted-webhooks', label: 'Self-Hosted Webhooks' },
    ],
  },
};
