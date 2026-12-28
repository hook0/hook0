// Per-page strings for open-source-webhooks (EN base).
// VERBATIM extraction from the legacy inline template; do not humanize.
// The faq.items[].a text MUST match the visible card body byte-for-byte;
// the FAQPage JSON-LD is auto-generated from this same array.
module.exports = {
  "tldr": {
    "h2": "Which open-source webhook server should you pick?",
    "body": "Pick Hook0 if you want the code you self-host to be the code that runs in the managed cloud. Its server is open-source under SSPL-1.0 (not an OSI-approved license), runs on Docker or Kubernetes with every feature included, and Hook0 Cloud is EU-hosted from €59/month. The other projects differ mostly on license and on where the customer portal lives. Svix has an MIT core, and its App Portal is documented for the hosted service. Convoy uses the Elastic License 2.0 and puts Portal Links in a paid self-hosted plan. Hookdeck Outpost (Apache-2.0) includes a per-tenant portal but needs PostgreSQL, Redis and a message queue. WebhookX (Apache-2.0) keeps multi-tenancy behind a commercial license and documents no managed cloud."
  },
  "pageTitle": "Best Open-Source Webhook Server (2026) | Hook0",
  "pageDescription": "Open-source webhook servers to self-host, compared: Hook0, Svix, Convoy, Hookdeck Outpost, WebhookX. License, dependencies, portal, and a 3-command quickstart.",
  "pageModified": "2026-12-24",
  "track": "oss-webhooks",
  "hero": {
    "titleLine1": "Best Open-Source Webhook Servers",
    "titleLine2": "to Self-Host in 2026",
    "subtitle": "An open-source webhook server queues your events, signs each payload, retries failed deliveries and logs every attempt, on servers you run. This page compares the five built to send webhooks to your customers (Hook0, Svix, Convoy, Hookdeck Outpost and WebhookX) on license, dependencies and what the free code leaves out. Hook0 is our project. It is open-source under SSPL-1.0 and runs self-hosted on Docker or Kubernetes, or on Hook0 Cloud in the EU.",
    "ctaPrimary": "Start Free on Cloud",
    "ctaPrimaryTrack": "oss-webhooks-hero-cloud-signup",
    "ctaSecondary": "Try the Playground",
    "ctaSecondaryHref": "https://play.hook0.com",
    "ctaSecondaryTrack": "oss-webhooks-hero-playground",
    "trustIndicators": [
      "Open-source under SSPL-1.0",
      "Self-host available (Docker / K8s)",
      "Bootstrapped, no VC"
    ]
  },
  "socialProof": true,
  "whyOss": {
    "h2": "Why Your Webhook Server Should Be Open-Source",
    "cards": [
      {
        "icon": "audit",
        "title": "Audit Every Line of Code",
        "body": "Webhooks carry sensitive payloads. With open-source, your security team can audit exactly how data is handled, signed, and delivered. No black boxes."
      },
      {
        "icon": "lock",
        "title": "No Vendor Lock-in",
        "body": "If the vendor disappears, raises prices, or pivots, you still have the code. Fork it, maintain it, or migrate at your own pace. Your webhook infrastructure is yours."
      },
      {
        "icon": "selfhost",
        "title": "Self-Host Anywhere",
        "body": "Deploy on your own servers, your own cloud, or air-gapped networks. Open-source means you choose where your data lives, not the vendor."
      },
      {
        "icon": "community",
        "title": "Community & Contributions",
        "body": "Report bugs, send PRs, request features. Open-source projects align incentives: the product gets better because users can shape it directly."
      }
    ]
  },
  "jobs": {
    "h2": "Which kind of webhook server do you need?",
    "intro": "Searches for an open-source webhook server mix four different jobs. Find the row that matches yours. The rest of this page covers the first one.",
    "columns": {
      "job": "Your job",
      "tools": "Open-source tools to look at",
      "note": "What to know"
    },
    "rows": [
      {
        "job": "Send webhooks to your customers",
        "tools": "Hook0, Svix, Convoy, Hookdeck Outpost, WebhookX",
        "note": "A queue, per-customer subscriptions, signed payloads, retries and a log of every delivery. Compared in the tables below."
      },
      {
        "job": "Run a script when a webhook arrives",
        "tools": "adnanh/webhook (MIT, Go), webhookd (MIT, Go)",
        "note": "A small HTTP listener that runs a shell command, for example a redeploy on git push. No outbound queue and no retries toward third parties."
      },
      {
        "job": "Inspect or test webhooks while you develop",
        "tools": "webhook.site (MIT, self-hostable), smee.io (MIT), the Hook0 CLI (hook0 listen)",
        "note": "Capture, read and forward requests to localhost. The smee.io README says it is meant for development, not production."
      },
      {
        "job": "Sign and verify payloads in your own code",
        "tools": "Standard Webhooks libraries, Hook0 SDKs (MIT)",
        "note": "A library inside your app, with no server to run. Queueing and retries stay your job."
      }
    ]
  },
  "projects": {
    "h2": "Five open-source webhook servers side by side",
    "intro": "Each line comes from the project's public repository, documentation or pricing page, checked between 24 November and 5 December 2026. The sources are listed at the bottom of this page.",
    "columns": {
      "project": "Project",
      "license": "License",
      "osi": "OSI-approved",
      "stack": "Stack",
      "selfHost": "Self-host",
      "portal": "Customer portal",
      "managed": "Managed cloud"
    },
    "rows": [
      {
        "project": "Hook0",
        "license": "SSPL-1.0 for the server, MIT for the SDKs",
        "osi": "Server: no. SDKs: yes",
        "stack": "Rust, PostgreSQL 18+ (Pulsar + S3 optional)",
        "selfHost": "Docker Compose, Kubernetes",
        "portal": "Subscriptions API and dashboard",
        "managed": "Hook0 Cloud, EU-hosted, free tier then from €59/month"
      },
      {
        "project": "Svix",
        "license": "MIT; some hosted-service features are not in the repository",
        "osi": "Yes",
        "stack": "Rust, PostgreSQL, Redis optional",
        "selfHost": "Docker Compose or a single container",
        "portal": "App Portal, documented for the hosted service",
        "managed": "Svix Cloud, free up to 50,000 messages/month"
      },
      {
        "project": "Convoy",
        "license": "Elastic License 2.0; free Community edition limited to one user, one organisation and two projects",
        "osi": "No (source-available)",
        "stack": "Go, PostgreSQL, Redis",
        "selfHost": "Docker Compose, Helm",
        "portal": "Portal Links, in the paid Premium self-hosted plan",
        "managed": "Convoy Cloud"
      },
      {
        "project": "Hookdeck Outpost",
        "license": "Apache-2.0",
        "osi": "Yes",
        "stack": "Go, PostgreSQL, Redis, RabbitMQ or SQS",
        "selfHost": "Docker Compose, Helm, Railway",
        "portal": "Per-tenant portal included",
        "managed": "Hookdeck, $10 per million events, first 50,000 free"
      },
      {
        "project": "WebhookX",
        "license": "Apache-2.0; multi-tenancy, secret management and connect-auth need a commercial license",
        "osi": "Yes, for the Apache-2.0 code",
        "stack": "Go, PostgreSQL 13+, Redis 6.2+",
        "selfHost": "Docker Compose or binary",
        "portal": "None documented",
        "managed": "None documented"
      }
    ]
  },
  "licenseUse": {
    "h2": "What each license lets you do with a webhook server",
    "intro": "A license name does not tell a team what it may do with a server. This table answers that question for the licenses used by the five projects above.",
    "columns": {
      "use": "What you want to do",
      "sspl": "SSPL-1.0 (Hook0 server)",
      "elv2": "Elastic License 2.0 (Convoy)",
      "permissive": "MIT or Apache-2.0 (Svix, Hookdeck Outpost, WebhookX)"
    },
    "rows": [
      {
        "use": "Run it on your own servers for free",
        "sspl": "Yes, with every feature",
        "elv2": "Yes. Convoy's free Community edition is limited to one user, one organisation and two projects",
        "permissive": "Yes. WebhookX keeps multi-tenancy and secret management under a commercial license"
      },
      {
        "use": "Send your own product's webhooks to your customers",
        "sspl": "Yes. The SSPL condition applies only when you offer Hook0 itself to others as a service",
        "elv2": "Yes",
        "permissive": "Yes"
      },
      {
        "use": "Change the code and keep your changes private",
        "sspl": "Yes, unless you offer the modified Hook0 to third parties as a service. The Hook0 README also asks you not to work around license-key functionality",
        "elv2": "Yes, but you may not remove or work around license-key checks",
        "permissive": "Yes"
      },
      {
        "use": "Sell the webhook server itself as a hosted service",
        "sspl": "Only if you publish the source code of the whole stack that runs the service",
        "elv2": "No",
        "permissive": "Yes"
      },
      {
        "use": "Pass a policy that accepts only OSI-approved licenses",
        "sspl": "No for the server. The Hook0 SDKs are MIT",
        "elv2": "No",
        "permissive": "Yes"
      }
    ],
    "note": "A plain-language reading of each license text, checked on 24 December 2026. It is not legal advice. For an edge case, read the license itself or ask your counsel."
  },
  "quickstart": {
    "h2": "Run Hook0 on your machine in three commands",
    "intro": "These steps come from the Docker Compose guide in the Hook0 documentation. The stack starts PostgreSQL, the API, the output worker, the dashboard and Mailpit to catch test emails. The first build compiles the Rust code, so give it a few minutes.",
    "steps": [
      {
        "label": "Clone the repository",
        "code": "git clone https://gitlab.com/hook0/hook0.git\ncd hook0"
      },
      {
        "label": "Start the stack",
        "code": "docker compose -f docker-compose.yaml up --build --detach"
      },
      {
        "label": "Create your account",
        "code": "curl http://localhost:8081/api/v1/register \\\n  -X POST \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"email\": \"you@example.com\", \"first_name\": \"Ada\", \"last_name\": \"Lovelace\", \"password\": \"a-long-passphrase\"}'"
      }
    ],
    "noteHtml": "Confirm your address in Mailpit at http://localhost:8025, then open the dashboard at http://localhost:8001. The Compose file, the Kubernetes manifests and the Helm chart in the repository are development setups. They turn off the target address check (<code>DISABLE_TARGET_IP_CHECK</code>) so a local stack can deliver to localhost. For production, follow the <a href=\"https://documentation.hook0.com/self-hosting\" class=\"text-indigo-400 hover:text-indigo-300 underline\">self-hosting guide</a> with PostgreSQL 18 or later, and leave that flag at <code>false</code>."
  },
  "comparison": {
    "h2": "Webhook Licensing Models Compared",
    "columns": {
      "criteria": "Criteria",
      "sspl": "SSPL (Hook0)",
      "openCore": "Open-Core (Svix)",
      "mit": "MIT (permissive)",
      "proprietary": "Proprietary (closed SaaS)"
    },
    "rows": [
      {
        "criteria": "Source code available",
        "sspl": "Yes, the whole codebase on GitHub & GitLab",
        "openCore": "Partial (core only)",
        "mit": "Yes, on GitHub",
        "proprietary": "No"
      },
      {
        "criteria": "Can audit code",
        "sspl": "Every line, including infra",
        "openCore": "Core only, enterprise is closed",
        "mit": "Yes",
        "proprietary": "No"
      },
      {
        "criteria": "Can self-host",
        "sspl": "Yes, free (Docker / K8s)",
        "openCore": "Yes, MIT core server; supported on-prem on Enterprise",
        "mit": "Yes, free",
        "proprietary": "No"
      },
      {
        "criteria": "Feature parity (cloud = self-host)",
        "sspl": "Same codebase, all features",
        "openCore": "Different editions, features gated",
        "mit": "Cloud is a separate product",
        "proprietary": "N/A (cloud-only)"
      },
      {
        "criteria": "Vendor lock-in risk",
        "sspl": "Low; fork anytime, standard PostgreSQL",
        "openCore": "Medium; enterprise features lost if you leave",
        "mit": "Low; MIT allows forking",
        "proprietary": "High; no source, no self-host"
      },
      {
        "criteria": "Data sovereignty",
        "sspl": "Full control (self-host or EU Cloud)",
        "openCore": "US or EU cloud, or self-host the core",
        "mit": "Self-host only",
        "proprietary": "US cloud, no self-host option"
      },
      {
        "criteria": "Community contributions",
        "sspl": "PRs welcome on full codebase",
        "openCore": "PRs on core only",
        "mit": "PRs welcome",
        "proprietary": "No community access"
      },
      {
        "criteria": "License restrictions",
        "sspl": "Cannot resell as managed service",
        "openCore": "Enterprise features require paid license",
        "mit": "None (permissive)",
        "proprietary": "All usage subject to vendor terms"
      },
      {
        "criteria": "OSI-approved license",
        "sspl": "No; SSPL-1.0 is not on the OSI list",
        "openCore": "Core: yes (MIT); closed parts: no",
        "mit": "Yes",
        "proprietary": "No"
      }
    ]
  },
  "differentiators": {
    "h2": "What Sets Hook0 Apart",
    "cards": [
      {
        "icon": "audit",
        "title": "Audit Every Line",
        "body": "Webhooks carry sensitive payloads. Your security and compliance teams can review the entire codebase; API, worker, database schema; before deploying to production. No closed-source black boxes."
      },
      {
        "icon": "lock",
        "title": "No Vendor Lock-in",
        "body": "Migrate anytime. No proprietary APIs, no proprietary data formats. Hook0 stores everything in standard PostgreSQL. If you leave, your data and infrastructure knowledge come with you."
      },
      {
        "icon": "cloud",
        "title": "Cloud When You Want It",
        "body": "Start with Hook0 Cloud for the fastest path to production. Switch to self-host later for compliance or data sovereignty; or the other way around. Same codebase, zero migration effort."
      }
    ]
  },
  "faq": {
    "h2": "Common Questions",
    "items": [
      {
        "q": "What is an open-source webhook server?",
        "a": "It is the service that sends HTTP callbacks to your customers' endpoints when something happens in your product, with code you can read and run on your own infrastructure. It stores each event, signs the payload, retries failed deliveries with backoff and logs every attempt. Hook0, Svix, Convoy, Hookdeck Outpost and WebhookX all do this. Their licenses differ, as the table above shows, and so do their dependencies and the features their free code includes."
      },
      {
        "q": "What is the best open-source webhook management tool?",
        "a": "It depends on the job and on your license policy. To send webhooks to customers with every feature in the free code and an EU-hosted cloud next to it, Hook0 fits. If your company accepts only OSI-approved licenses, look at the Svix server (MIT) or Hookdeck Outpost (Apache-2.0); Outpost can also deliver to queues such as SQS and Kafka. To run a script when a webhook arrives, adnanh/webhook is simpler than any of them. To inspect requests while you develop, use webhook.site or the Hook0 CLI."
      },
      {
        "q": "Is Hook0 open-source?",
        "a": "Yes. Hook0 is open-source under the SSPL-1.0 license. Every line of code is on GitHub and GitLab. There is no proprietary enterprise edition. The Open Source Initiative has not approved SSPL-1.0, as explained below."
      },
      {
        "q": "What license does Hook0 use?",
        "a": "SSPL-1.0 (Server Side Public License). You can freely self-host, modify, and audit the code. The only restriction is offering Hook0 as a managed service to third parties without open-sourcing your stack."
      },
      {
        "q": "Is the SSPL an open-source license?",
        "a": "Not by the Open Source Initiative's definition. SSPL-1.0 is not on the OSI list of approved licenses (checked 5 December 2026). We still call Hook0 open-source because all of its server code is public, so you can read it, run it, change it and self-host it at no cost. The SSPL adds one condition the OSI does not accept. If you offer Hook0 itself to third parties as a managed service, you must publish the source code of the stack that runs it. Hook0's SDKs are MIT, which the OSI approves. If your policy only allows OSI-approved licenses, Hookdeck Outpost and WebhookX (Apache-2.0) or the Svix server (MIT) meet it; Convoy's Elastic License 2.0 does not."
      },
      {
        "q": "What does self-hosting Hook0 require?",
        "a": "Self-hosting Hook0 requires Docker Compose or Kubernetes and a PostgreSQL database. You manage your own infrastructure, scaling, backups, updates, and monitoring. The self-hosted binary is built from the same codebase as Hook0 Cloud; no features are stripped out. Hook0 Cloud handles all of that for you if you prefer a managed path."
      },
      {
        "q": "What are the risks of open-core webhook tools?",
        "a": "Open-core webhook tools split their codebase into a free community edition and a paid enterprise edition. The risk: features you rely on today (SSO, advanced monitoring, self-hosting support) can be moved behind the paywall at any time. You cannot audit the closed-source parts for security. And if you self-host, you run a stripped-down version. Hook0 avoids this; the full codebase is available under SSPL, with no enterprise edition."
      },
      {
        "q": "Is Hook0 really free to self-host?",
        "a": "Yes. Hook0 is open-source and self-hostable at no license cost. Hook0 Cloud adds managed infrastructure, automatic updates, EU hosting, priority support, and SLA; so you can focus on your product instead of operating webhook infrastructure. Start with the free cloud tier (100 events/day, no credit card)."
      },
      {
        "q": "Is there an open-source webhook platform that is also EU-hosted?",
        "a": "Yes. Hook0 is open-source under SSPL-1.0, and Hook0 Cloud runs its data plane on Clever Cloud in France (inside the EU) on every plan. Many EU-hosted webhook services are closed-source and cloud-only, so you cannot read the code or run it yourself. With Hook0 you can audit the code, self-host it, or use the EU cloud; the CDN in front of the cloud is Cloudflare (US), disclosed in our public sub-processor list."
      },
      {
        "q": "Is WebhookX a good open-source alternative for sending webhooks?",
        "a": "WebhookX is an Apache-2.0 webhook gateway written in Go that receives, validates, transforms and delivers events. It needs PostgreSQL 13+ and Redis 6.2+, and its latest release on 25 November 2026 was v1.2.0. Multi-tenancy, secret management and the connect-auth plugin require a commercial license, and its README documents no managed cloud or customer portal. If you send webhooks to many customers and want tenant isolation without a separate license, Hook0 includes it in the SSPL-1.0 code."
      },
      {
        "q": "What is Hookdeck Outpost, and how does it compare with Hook0?",
        "a": "Outpost is the outbound delivery engine from Hookdeck: Go, Apache-2.0, multi-tenant, with a portal per tenant. Self-hosted, it runs on PostgreSQL, Redis and a RabbitMQ or SQS queue; managed, Hookdeck charges $10 per million events after the first 50,000. Hook0 runs on PostgreSQL alone for most setups, adding Pulsar and S3 only for high throughput, and its managed cloud is hosted in the EU."
      },
      {
        "q": "Can I use Hook0 under the SSPL to send webhooks from my own SaaS?",
        "a": "Yes. Self-hosting Hook0 to deliver your product's webhooks to your customers is free and adds no obligation. The SSPL condition applies when you offer Hook0 itself to third parties as a managed service. In that case you must publish the source code of the stack that runs it."
      },
      {
        "q": "Does Hook0 support Standard Webhooks signatures?",
        "a": "Yes, as an option on self-hosted instances. Set STANDARD_WEBHOOKS_SIGNATURE_ENABLED=true on the output worker and each delivery carries the webhook-id, webhook-timestamp and webhook-signature headers next to Hook0's own X-Hook0-Signature header. The option is off by default."
      },
      {
        "q": "Which destinations can Hook0 deliver to?",
        "a": "HTTP and HTTPS endpoints. Hook0 does not write to message queues, object storage or event buses. If you need SQS, Kafka, S3 or EventBridge as destinations, Hookdeck Outpost lists them."
      }
    ]
  },
  "comparisonSources": {
    "competitors": [
      "Svix",
      "Convoy",
      "Hookdeck Outpost",
      "WebhookX"
    ],
    "scope": "This page compares open-source and source-available webhook servers on license, stack, self-hosting, customer portal and managed offer. Facts come from each project's public repository, documentation and pricing page.",
    "sources": [
      {
        "label": "Open Source Initiative list of approved licenses",
        "url": "https://opensource.org/licenses",
        "consulted": "2026-12-05"
      },
      {
        "label": "Svix source, license and runtime dependencies on GitHub",
        "url": "https://github.com/svix/svix-webhooks",
        "consulted": "2026-12-05"
      },
      {
        "label": "Svix App Portal documentation",
        "url": "https://docs.svix.com/app-portal",
        "consulted": "2026-11-25"
      },
      {
        "label": "Svix pricing",
        "url": "https://www.svix.com/pricing/",
        "consulted": "2026-11-24"
      },
      {
        "label": "Convoy source and license on GitHub",
        "url": "https://github.com/frain-dev/convoy",
        "consulted": "2026-12-05"
      },
      {
        "label": "Convoy Kubernetes installation guide",
        "url": "https://getconvoy.io/docs/deployment/install-convoy/kubernetes",
        "consulted": "2026-11-25"
      },
      {
        "label": "Convoy pricing",
        "url": "https://www.getconvoy.io/pricing",
        "consulted": "2026-11-25"
      },
      {
        "label": "Hookdeck Outpost source and license on GitHub",
        "url": "https://github.com/hookdeck/outpost",
        "consulted": "2026-12-24"
      },
      {
        "label": "Hookdeck Outpost pricing",
        "url": "https://hookdeck.com/outpost/pricing",
        "consulted": "2026-11-25"
      },
      {
        "label": "WebhookX source and license on GitHub",
        "url": "https://github.com/webhookx-io/webhookx",
        "consulted": "2026-12-05"
      },
      {
        "label": "WebhookX v1.2.0 release notes",
        "url": "https://github.com/webhookx-io/webhookx/releases/tag/v1.2.0",
        "consulted": "2026-11-25"
      },
      {
        "label": "SSPL-1.0 license text in the Hook0 repository",
        "url": "https://github.com/hook0/hook0/blob/master/LICENSE.txt",
        "consulted": "2026-12-24"
      },
      {
        "label": "Elastic License 2.0 text",
        "url": "https://www.elastic.co/licensing/elastic-license",
        "consulted": "2026-12-24"
      },
      {
        "label": "adnanh/webhook source and license on GitHub",
        "url": "https://github.com/adnanh/webhook",
        "consulted": "2026-12-24"
      },
      {
        "label": "webhookd source and license on GitHub",
        "url": "https://github.com/ncarlier/webhookd",
        "consulted": "2026-12-24"
      },
      {
        "label": "webhook.site source and self-hosting notes on GitHub",
        "url": "https://github.com/webhooksite/webhook.site",
        "consulted": "2026-12-24"
      },
      {
        "label": "smee.io source and README on GitHub",
        "url": "https://github.com/probot/smee.io",
        "consulted": "2026-12-24"
      },
      {
        "label": "Standard Webhooks specification and libraries",
        "url": "https://www.standardwebhooks.com/",
        "consulted": "2026-12-24"
      }
    ],
    "updated": "2026-12-24"
  },
  "related": {
    "h2": "Related",
    "links": [
      { "label": "Self-Hosted Webhooks", "href": "./self-hosted-webhooks" },
      { "label": "Hook0 vs Svix", "href": "./hook0-vs-svix" },
      { "label": "Hook0 vs Hookdeck", "href": "./hook0-vs-hookdeck" },
      { "label": "Hook0 vs Convoy", "href": "./hook0-vs-convoy" },
      { "label": "Build vs Buy Webhooks", "href": "./build-vs-buy-webhooks" },
      { "label": "Hook0 Alternatives", "href": "./hook0-alternatives" },
      { "label": "Hook0 Cloud Pricing", "href": "./pricing" }
    ]
  }
};
