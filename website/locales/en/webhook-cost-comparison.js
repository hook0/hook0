// Per-page strings for webhook-cost-comparison (EN base).
// Hook0 figures verified against locales/en/pricing.js + src/includes/_pricing.ejs.
// Competitor figures sourced from their public pricing pages, checked 2026-12-24
// (Convoy Cloud tier limits: 2026-10-15; its page now shows only the $99 Pro entry price).
// A price that cannot be read on a public page stays out of the table: the cell
// says so instead of carrying an estimate.
// The faq.items[].a text MUST match the visible card body byte-for-byte;
// the FAQPage JSON-LD is auto-generated from this same array.
module.exports = {
  pageTitle: 'Webhook Pricing Comparison 2026: Svix, Hookdeck, Hook0, Convoy',
  pageDescription: 'Monthly cost of Svix, Hookdeck, Hook0, Convoy, Hookbase, Webhook Relay and QStash at 1M, 5M and 10M events, free tiers and hidden costs. Read 24 Dec 2026.',
  pageModified: '2026-12-24',
  breadcrumb: 'Webhook Cost Comparison',
  track: 'webhook-cost-comparison',
  tldr: {
    h2: 'What does a webhook service cost at 1, 5 or 10 million events a month?',
    body: "On public prices read on 24 December 2026, at 1M, 5M and 10M events a month: Hook0 Pro costs €190, about €390 and about €890; Svix Basic about $115, $515 and $1,015; Hookdeck Outpost $9.50, $49.50 and $99.50 on its US-only Starter tier; Upstash QStash $10, $50 and $100 pay-as-you-go; Webhook Relay $53.99, $151.99 and $251.99 on annual billing; Convoy Cloud Pro a flat $99 while traffic stays under 25 events per second; Hookbase $79 and $229, with no public price at 10M because its spending cap stops at $237. Outpost and QStash are the cheapest per event. Hook0 is the option with EU data residency on every plan and an open-source (SSPL-1.0) server you can self-host for free. Retention, seats, throughput caps and what happens past the limit move the real total; the hidden-costs table below shows where.",
  },
  hero: {
    titleBefore: 'Webhook Cost Comparison:',
    titleAccent: 'What You Actually Pay in 2026',
    subtitle: 'Seven webhook services, seven billing models. We put the public prices of Hook0, Svix, Hookdeck (Outpost and Event Gateway), Convoy, Hookbase, Webhook Relay and Upstash QStash on the same volumes, from 100,000 to 10 million events per month, with the asterisks pricing pages tend to leave out.',
    ctaPrimary: 'Start Free',
    ctaSecondary: 'See Hook0 Pricing',
    microcopy: '100 events/day free. No credit card. Open-source (SSPL-1.0).',
  },
  socialProof: true,
  costTable: {
    h2: 'Monthly price by event volume',
    subtitle: 'Managed cloud plans only, public prices read on 24 December 2026. Hookdeck Event Gateway receives webhooks rather than sending them, and QStash is a hosted message queue; both are listed because teams compare them on price. Self-hosting is covered further down.',
    caption: 'Monthly price of each managed webhook service at 100k, 1M, 5M and 10M events per month, with its EU data residency option.',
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
        eu: "EU region picked at signup on Pro and Premium. Convoy's company address is in San Francisco.",
      },
      {
        provider: 'Hookbase⁷',
        highlight: false,
        cells: ['$29 (Pro)', '$79 (Pro or Business)', '$229 (Business)', 'No public price (over the $237 cap)'],
        eu: 'No region listed on the pricing page.',
      },
      {
        provider: 'Webhook Relay (outbound)⁹',
        highlight: false,
        cells: ['$8.99 (Basic)', '$53.99 (Basic + 9 packs)', '$151.99 (Business + 4 packs)', '$251.99 (Business + 9 packs)'],
        eu: 'No region listed on the pricing page.',
      },
      {
        provider: 'Upstash QStash¹⁰',
        highlight: false,
        cells: ['$1', '$10', '$50', '$100'],
        eu: 'No region listed on the pricing page.',
      },
    ],
    footnotes: [
      '¹ Hook0 quotas are daily; figures assume events spread evenly over a 30-day month. Startup (€59/mo) covers up to 30,000 events/day, then €0.003/event. Pro (€190/mo, or €1,824/yr with the 20% annual discount) covers up to 100,000 events/day, then €0.0001/event. Subscriptions and retries are free, and overage never blocks delivery.',
      '² Svix Free stops at 50,000 messages a month, with no paid overage and a 50 msg/s rate limit, so it is not priced here. Basic starts at $20/month with 50,000 messages included, then $0.0001 per message, with a 200 msg/s rate limit and up to 30 days of payload retention. Retries and messages Svix filters out are free; each 64 KiB chunk of payload counts as one message.',
      '³ Svix Professional starts at $490/month with 50,000 messages included, then $0.0001/message, with 800 msg/s and up to 90 days of retention. SOC 2 Type II and the EEA DPA start on this plan. Volume discounts are available on request, so the 5M and 10M figures are upper bounds.',
      '⁴ Hookdeck Outpost managed, Starter tier: the first 50,000 events each month are free, then $10 per million, with no base fee and 7-day retention. Retries are not billed; an event counts once per destination it is delivered to. SSO, RBAC and the EU region start on Growth, at $499/month plus the same $10 per million.',
      '⁵ Hookdeck Event Gateway is the inbound product, which receives, queues and forwards webhooks from third parties. Developer is free up to 10,000 events a month, with 3-day retention; past that the dashboard locks until the next billing period. Team starts at $39/month with 10,000 events included, then $3.00 per 100k events up to 5M and $2.00 per 100k from 5M to 10M. Growth uses the same meter from $499/month. Retries are included, 5 events/s per destination is included (more costs from $3.00 per extra event/s per month), and discarded requests past 100,000 cost $2.50 per million.',
      '⁶ Convoy Cloud is flat-priced by throughput, with no per-event metering. Pro is $99/month (pricing page, 24 December 2026). As read on 15 October 2026, Pro covers up to 25 events per second with 7-day retention, and Premium is $499/month with custom rate limits; the current page no longer shows those limits. 25 events per second covers 10M events a month only when traffic is spread evenly; bursty traffic may need Premium. Nothing stays free after the 14-day cloud trial (1 project, 100 events/day). Self-hosted: Community is free, the Premium feature set is licensed at $999/month flat, infrastructure not included.',
      '⁷ Hookbase handles inbound and outbound webhooks. Each cell shows its cheapest plan at that volume: Pro is $29/month with 500,000 events, then $0.10 per 1,000; Business is $79/month with 2M events, then $0.05 per 1,000. Starter is $7/month for 25,000 events, then $0.50 per 1,000. Each paid plan has a spending cap of 3 times its base price ($237 on Business); at the cap, new events are rejected until the monthly reset, and Business customers contact Hookbase to go further. 10M events would cost $479 at the list overage rate, above that cap. The free plan rejects new webhooks past 1,000 events.',
      '⁸ The Hook0 data plane (API and database) runs on Clever Cloud in France, operated by a French company. Cloudflare (US) serves as CDN and is listed in our DPA.',
      '⁹ Webhook Relay outbound webhooks, monthly prices on annual billing as shown on its pricing page (Basic $107.88/year). A message is one accepted publish, and neither fan-out to several endpoints nor retries count again. Basic ($8.99) includes 100k messages, Business ($71.99) 1M, Pro ($224.99) 5M. Extra message packs cost $5 per 100k on Basic, $20 per 1M on Business and $50 per 5M on Pro. Each cell shows the cheapest combination. Without a pack, publishing past the quota is refused with HTTP 429 until the next billing period.',
      '¹⁰ Upstash QStash is a hosted HTTP message queue with retries and a dead-letter queue. Pay as You Go costs $1 per 100,000 messages, with 7 days of logs. The free plan covers 1,000 messages a day. Fixed plans cost $180/month for 1M messages a day and $420/month for 10M a day, which only pays off above about 18M messages a month.',
    ],
    pricesChecked: 'Prices read from public pricing pages on 24 December 2026, except the Convoy Cloud tier limits, read on 15 October 2026. Requeue and HostedHooks publish no price we could read that day, so they are left out. Spotted an outdated figure? Tell us and we will fix it.',
  },
  hiddenCosts: {
    h2: 'Hidden costs: retention, seats, throughput and what happens past the limit',
    subtitle: 'The headline price covers events. These lines decide the rest of the bill. Read on 24 December 2026 from each pricing page; "not listed" means the page does not say.',
    caption: 'Retention, team seats, behaviour past the included volume, throughput limits and payload or egress fees for each webhook service.',
    headers: {
      provider: 'Service',
      retention: 'Retention',
      seats: 'Team seats',
      overLimit: 'Past the included volume',
      throughput: 'Throughput',
      extras: 'Payload size, egress and add-ons',
    },
    rows: [
      {
        provider: 'Hook0 Cloud',
        highlight: true,
        cells: [
          '7 days (Developer), 14 days (Startup), 30 days (Pro); longer retention on request',
          '1 (Developer), 25 (Startup), unlimited (Pro)',
          'Free plan returns HTTP 429; paid plans bill overage per event and never block delivery',
          'No rate limit on the pricing page',
          'No egress or payload-size fee; static source IPs on demand (Pro)',
        ],
      },
      {
        provider: 'Svix',
        highlight: false,
        cells: [
          '7 days (Free), 30 days (Basic), 90 days (Professional)',
          'Unlimited on every plan',
          'Free has no paid overage; paid plans bill $0.0001 per message',
          '50 msg/s (Free), 200 msg/s (Basic), 800 msg/s (Professional)',
          'Each 64 KiB of payload counts as one message; SOC 2 report and EEA DPA from $490/mo',
        ],
      },
      {
        provider: 'Hookdeck Outpost',
        highlight: false,
        cells: [
          '7 days (Starter), 30 days (Growth)',
          'Unlimited',
          'Billed at $10 per million events',
          'Not listed',
          'SSO, RBAC and EU or Asia regions need Growth ($499/mo)',
        ],
      },
      {
        provider: 'Hookdeck Event Gateway',
        highlight: false,
        cells: [
          '3 days (Developer), 7 days (Team), 30 days (Growth)',
          '1 (Developer), unlimited (paid)',
          'Developer locks the dashboard past 10,000 events; paid plans bill per 100k',
          '5 events/s per destination, more from $3.00 per event/s per month',
          'Discarded requests past 100,000: $2.50 per million; SSO from $499/mo',
        ],
      },
      {
        provider: 'Convoy Cloud',
        highlight: false,
        cells: [
          '7 days on Pro (read 15 October 2026)',
          'Not listed',
          'Flat price; no per-event overage',
          '25 events/s on Pro (read 15 October 2026); Premium for more',
          'Not listed',
        ],
      },
      {
        provider: 'Hookbase',
        highlight: false,
        cells: [
          '3 days (Free), 7 days (Starter), 30 days (Pro), 90 days (Business)',
          'Not listed',
          'Overage billed up to a cap of 3 times the base price, then new events are rejected',
          'Not listed',
          'Field encryption in the feature table; SSO on Business',
        ],
      },
      {
        provider: 'Webhook Relay',
        highlight: false,
        cells: [
          'Days not listed ("long log retention" on Business)',
          '0 (Free, Basic), 5 (Business), 10 (Pro)',
          'HTTP 429 past the message quota unless you buy a pack',
          'Not listed',
          'Prices shown on annual billing; tunnels included on paid plans',
        ],
      },
      {
        provider: 'Upstash QStash',
        highlight: false,
        cells: [
          'Logs: 3 days (Free), 7 days (Pay as You Go), 14 days (Fixed)',
          'Not listed',
          'Pay as You Go bills every message; Free stops at 1,000 a day',
          'Not listed',
          'Max message size 1 MB to 50 MB by plan; encryption at rest is part of a $200/mo Prod Pack',
        ],
      },
    ],
  },
  freeTiers: {
    h2: 'Which webhook services have a free tier?',
    intro: 'Short answers, read on 24 December 2026.',
    items: [
      { name: 'Hook0', answer: 'Yes. Developer is free forever: 100 events a day, 1 developer, 7-day retention, no credit card. Events past the daily quota get HTTP 429.' },
      { name: 'Svix', answer: 'Yes. Free covers 50,000 messages a month at 50 msg/s with 7-day retention, and has no paid overage.' },
      { name: 'Hookdeck Event Gateway', answer: 'Yes. Developer is $0 for 10,000 events a month, 3-day retention and 1 user. Past 10,000 events the dashboard locks until the next billing period.' },
      { name: 'Hookdeck Outpost', answer: 'In effect, yes. The first 50,000 events each month are free on Starter, then $10 per million, US region only.' },
      { name: 'Convoy', answer: 'No free cloud plan: Cloud starts with a 14-day trial (1 project, 100 events a day). The self-hosted Community edition is free.' },
      { name: 'Hookbase', answer: 'Yes. Free covers 1,000 events a month with 3-day retention. Past that, new webhooks are rejected.' },
      { name: 'Webhook Relay', answer: 'Yes. Free includes 50,000 outbound messages a month for up to 50 customers, plus 150 inbound webhooks. Past the quota, publishing returns HTTP 429.' },
      { name: 'Upstash QStash', answer: 'Yes. Free covers 1,000 messages a day with 3 days of logs.' },
    ],
  },
  methodology: {
    h2: 'How to read this table',
    items: [
      'Managed cloud plans only. Self-hosting (licences plus infrastructure) is compared in the next section.',
      'Currencies as published: euros for Hook0, dollars for the rest. No conversion applied.',
      'Hook0 bills per event rather than per delivery, so one event fanning out to several subscriptions, retries included, counts once. Svix bills per message, Hookdeck Outpost per event and per destination, Hookdeck Event Gateway per event in graduated tiers, Convoy Cloud a flat price per throughput tier, Hookbase a monthly plan plus overage per 1,000 events, Webhook Relay a plan plus message packs, QStash per message.',
      'Each cell is the cheapest published combination at that volume. A price we could not read on a public page stays out of the table.',
      'The sticker price is not the TCO, because retention, throughput, EU data residency, support and compliance differ widely between plans. The hidden-costs table and the footnotes carry the caveats.',
    ],
  },
  selfHost: {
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
        body: 'Outpost is Apache 2.0 with no private fork, so the self-hosted codebase matches the managed one. Licence cost $0. The managed service adds serverless scaling, SOC 2, SSO, RBAC and support.',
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
    h2: 'Webhook cost questions',
    items: [
      {
        q: 'How much does Hook0 cost?',
        a: 'Hook0 Cloud has a free Developer tier: 100 events/day, no credit card. Startup is €59/month for up to 30,000 events/day, then €0.003/event. Pro is €190/month for up to 100,000 events/day, then €0.0001/event, or €1,824/year with the 20% annual discount. Enterprise is custom. Self-hosting the open-source (SSPL-1.0) code is free.',
      },
      {
        q: 'What does a webhook service cost at 1 million events per month?',
        a: "At 1M events/month on public prices read on 24 December 2026: Hook0 Pro is €190, Svix Basic is about $115 (Professional about $585), Hookdeck Outpost managed is $9.50, Hookdeck's inbound Event Gateway is $68.70 on Team, Convoy Cloud Pro is $99 flat, Hookbase is $79, Webhook Relay is $53.99 on annual billing and Upstash QStash is $10. Self-hosted, Convoy Community is free and its Premium licence is $999/month. The per-event sticker is only part of the bill: retention, throughput, EU data residency, support and compliance differ widely between those plans.",
      },
      {
        q: 'What does a webhook service cost at 5 or 10 million events per month?',
        a: "On public prices read on 24 December 2026, at 5M events a month: Hook0 Pro is about €390, Svix Basic about $515 (Professional about $985), Hookdeck Outpost $49.50, Hookdeck Event Gateway Team $188.70, Convoy Cloud Pro $99, Hookbase Business $229, Webhook Relay $151.99 and QStash $50. At 10M: Hook0 about €890, Svix Basic about $1,015 (Professional about $1,485), Outpost $99.50, Event Gateway $288.70, Convoy $99, Webhook Relay $251.99 and QStash $100. Hookbase publishes no price at 10M: its Business spending cap stops at $237. Convoy's flat price holds only under 25 events per second; 10M events a month spread evenly is about 3.9 per second, so bursts matter more than the monthly total. The Outpost figure is its US-only Starter tier; its EU region starts at $499/month on Growth.",
      },
      {
        q: 'What does a webhook service cost past 10 million events a month?',
        a: 'At 2 million events a day (about 60M a month) on list prices read on 24 December 2026: Hook0 Pro is about €5,890, Svix Basic about $6,015, Hookdeck Outpost $599.50, Hookdeck Event Gateway Team $688.70 plus paid throughput above 5 events/s per destination, Webhook Relay $774.99 on annual billing and Upstash QStash $420 on its Fixed 10M-a-day plan. At 10,000 events a minute (about 432M a month): Hook0 Pro about €43,090, Svix Basic about $43,215, Outpost $4,319.50, Event Gateway $2,898.70 plus throughput, Webhook Relay $4,524.99 and QStash about $4,320 pay-as-you-go. Hookbase and Convoy publish no price at these volumes. At this scale every vendor, Hook0 included, sells an Enterprise plan with volume pricing, so treat these figures as upper bounds and ask for a quote.',
      },
      {
        q: 'What hidden costs should I budget for with a webhook service?',
        a: 'Six line items rarely show in the headline price. Overage: past the included volume you pay per event, and some plans refuse extra events instead of billing them (the Hook0 Developer plan returns HTTP 429, Webhook Relay returns HTTP 429 without a message pack, Hookbase rejects events at a spending cap of 3 times the base price; Hook0 paid plans bill overage and never block delivery). Retention: log history grows with the plan, from 3 days on some free tiers to 30 or 90 days on paid ones. Seats: Hook0 Startup includes 25 developers and Webhook Relay Business 5 team members, while Svix and Hookdeck list unlimited members. Throughput caps: Svix Free is limited to 50 messages per second, and Hookdeck Event Gateway includes 5 events per second per destination. Payload size: Svix counts each 64 KiB of payload as one message. Team features: SSO and RBAC often sit on a higher tier, as on Hookdeck Outpost, where they start with the $499/month Growth tier. If you self-host, the licence may be free, but compute, PostgreSQL, monitoring, upgrades and on-call time are not.',
      },
      {
        q: 'Does Hookdeck have a free tier?',
        a: 'Yes, on its inbound Event Gateway: the Developer plan is $0/month for up to 10,000 events, with 3-day retention and 1 user (Hookdeck pricing page, checked 24 December 2026). Past 10,000 events the dashboard locks until the next billing period. Outpost, its outbound product, is free for the first 50,000 events each month, then $10 per million events with no monthly minimum, as shown in the table above. Hook0 has a free tier for sending webhooks: 100 events per day, no credit card, EU-hosted.',
      },
      {
        q: 'Is Hookdeck expensive for a small team?',
        a: 'For outbound webhooks, Hookdeck Outpost Starter has no base fee: $10 per million events after the first 50,000 each month, so 1M events cost $9.50. The catch for a team is elsewhere: SSO, the read-only role and the EU region start on Growth at $499 a month. The inbound Event Gateway starts at $39 a month on Team, then $3.00 per 100k events. Hook0 Startup is €59 a month with 25 developers and EU hosting included.',
      },
      {
        q: 'Does Svix have a free tier?',
        a: 'Yes. Svix Free covers 50,000 messages a month at up to 50 messages per second, with 7 days of payload retention and no credit card (Svix pricing page, checked 24 December 2026). It has no paid overage, so a busier month means moving to Basic, from $20 a month plus $0.0001 per message past 50,000.',
      },
      {
        q: 'Why is Hookdeck Outpost so much cheaper per event?',
        a: '$10 per million events is a genuinely low delivery price and we will not pretend otherwise. Outpost managed is metered outbound delivery infrastructure, hosted in the US on that Starter tier. Hook0 sells flat plans that include the dashboard, per-subscription filtering on business attributes, 7 to 30 days of retention depending on the plan, an EU data plane and an on-premise option. Depending on which of those you need, either can be the cheaper total.',
      },
      {
        q: 'Which hosted webhook services encrypt stored payloads, and does it cost extra?',
        a: 'Few pricing pages say it. On 24 December 2026, Upstash QStash listed encryption at rest as part of a Prod Pack that costs $200 a month on top of the plan, and Hookbase listed field encryption in its feature table. The Svix and Hookdeck pricing pages do not mention encryption at rest. Hook0 delivers every payload over TLS with an HMAC signature, and the storage-side security measures are listed in Appendix 2 of our DPA. For any vendor, the DPA is where to check how stored payloads are protected.',
      },
      {
        q: 'Which webhook services include local tunneling, and what does it cost?',
        a: 'Webhook Relay bundles bidirectional tunnels in its paid plans: 8 on Basic ($8.99 a month on annual billing), 20 on Business and 50 on Pro. Hookbase includes 1 tunnel on Free, 5 on Starter ($7) and unlimited tunnels on Pro ($29). A standalone tunnel such as ngrok has a free plan with 20,000 requests and 1 GB of data out, then Hobbyist at $10 a month or pay-as-you-go from $20 a month plus $1 per 100,000 requests and $0.10 per GB out. Hook0 does not bundle a tunnel: it sends webhooks to the endpoints your customers register.',
      },
      {
        q: 'Is self-hosting a webhook service really free?',
        a: 'The licence usually is: Hook0 (SSPL-1.0), the Svix core (MIT) and Hookdeck Outpost (Apache 2.0) cost nothing to run yourself, while Convoy is free in Community and $999/month for Premium features. The infrastructure and operations are never free: compute, PostgreSQL, monitoring, upgrades and on-call time are the real self-hosted TCO, and they are the same whichever product you deploy.',
      },
      {
        q: 'Which webhook service includes EU data residency?',
        a: 'Hook0 includes it on every plan, free tier included: the data plane runs on Clever Cloud in France, and Cloudflare (a US company) serves as CDN, as disclosed in our DPA. Hookdeck Outpost managed offers EU and Asia regions from its Growth tier ($499/month plus $10 per million events); its Starter tier is US-only. Svix lists isolated data residency regions on every plan and includes an EEA DPA from Professional ($490/month). Convoy Cloud lets you pick an EU region at signup. Hookbase, Webhook Relay and QStash list no region on their pricing pages. Where the data sits and which law binds the vendor are two different questions: Hook0 is operated by a French company, Svix is US-incorporated, Hookdeck Canadian, and Convoy gives a San Francisco company address.',
      },
    ],
  },
  comparisonSources: {
    competitors: ['Svix', 'Hookdeck', 'Convoy', 'Hookbase', 'Webhook Relay', 'Upstash', 'ngrok'],
    scope: "These costs use each vendor's public prices for managed plans. Currencies are as published, with no conversion applied.",
    sources: [
      { label: 'Svix pricing', url: 'https://www.svix.com/pricing/', consulted: '2026-12-24' },
      { label: 'Hookdeck pricing', url: 'https://hookdeck.com/pricing', consulted: '2026-12-24', archive: 'https://web.archive.org/web/20260914151910/https://hookdeck.com/pricing' },
      { label: 'Hookdeck Outpost pricing', url: 'https://hookdeck.com/outpost/pricing', consulted: '2026-12-24' },
      { label: 'Convoy pricing', url: 'https://www.getconvoy.io/pricing', consulted: '2026-12-24', archive: 'https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing' },
      { label: 'Hookbase pricing', url: 'https://www.hookbase.app/pricing', consulted: '2026-12-24' },
      { label: 'Webhook Relay pricing', url: 'https://webhookrelay.com/pricing', consulted: '2026-12-24' },
      { label: 'Upstash QStash pricing', url: 'https://upstash.com/pricing/qstash', consulted: '2026-12-24' },
      { label: 'ngrok pricing', url: 'https://ngrok.com/pricing', consulted: '2026-12-24' },
    ],
    updated: '2026-12-24',
  },
  related: {
    h2: 'Related',
    links: [
      { enSlug: 'pricing', label: 'Hook0 Pricing' },
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-vs-convoy', label: 'Hook0 vs Convoy' },
      { enSlug: 'hook0-vs-hookbase', label: 'Hook0 vs Hookbase' },
      { enSlug: 'hook0-vs-webhook-relay', label: 'Hook0 vs Webhook Relay' },
      { enSlug: 'build-vs-buy-webhooks', label: 'Build vs Buy Webhooks' },
      { enSlug: 'self-hosted-webhooks', label: 'Self-Hosted Webhooks' },
    ],
  },
};
