// Per-page strings for webhook-platform (EN base).
// VERBATIM extraction from the legacy inline template — do not humanize.
module.exports = {
  "tldr": {
    "h2": "The Short Answer",
    "body": "Hook0 is an open-source webhook platform that sends events to your subscribers with HMAC-SHA256 signatures, two-phase retries that back off over days, and failed attempts kept with their response when an endpoint stays down. Every delivery is logged with request, response, status code and latency, and you can replay any event from the dashboard. A drop-in subscriber portal lets your users manage their own endpoints, secrets and event filters, so support stops fielding secret-rotation tickets. Run it self-hosted on Docker or Kubernetes, or on the cloud, free for 100 events a day with no credit card. Same SSPL-1.0 code both ways, with no enterprise tier hiding the useful parts."
  },
  "senders": {
    "id": "services-that-send-webhooks",
    "h2": "Which platforms support webhooks?",
    "intro": "Stripe, PayPal, GitHub, GitLab, Shopify, Slack, Twilio and HubSpot all send webhooks. On each event, a received payment or a new order for example, the service POSTs a request to the URL you registered. A signature header lets you check that the request really came from that service before you process the payload.",
    "caption": "Services that send webhooks, with sample events and the signature header to verify",
    "head": ["Service", "Domain", "Sample events", "Signature to verify", "Test a delivery"],
    "rows": [
      { "service": "Stripe", "domain": "Payments", "events": ["payment_intent.succeeded", "invoice.paid"], "header": "Stripe-Signature", "scheme": "HMAC-SHA256 with timestamp", "tester": { "label": "Stripe webhook tester", "href": "/stripe-webhook-tester" } },
      { "service": "PayPal", "domain": "Payments", "events": ["PAYMENT.CAPTURE.COMPLETED"], "header": "PAYPAL-TRANSMISSION-SIG", "scheme": "RSA signature checked against PayPal's certificate", "tester": { "label": "Webhook tester", "href": "/webhook-playground" } },
      { "service": "GitHub", "domain": "Code", "events": ["push", "pull_request"], "header": "X-Hub-Signature-256", "scheme": "HMAC-SHA256", "tester": { "label": "GitHub webhook tester", "href": "/github-webhook-tester" } },
      { "service": "GitLab", "domain": "Code", "events": ["Push Hook", "Merge Request Hook"], "header": "webhook-signature", "scheme": "HMAC-SHA256 with a signing token", "tester": { "label": "Webhook tester", "href": "/webhook-playground" } },
      { "service": "Shopify", "domain": "E-commerce", "events": ["orders/create", "app/uninstalled"], "header": "X-Shopify-Hmac-Sha256", "scheme": "base64-encoded HMAC-SHA256", "tester": { "label": "Shopify webhook tester", "href": "/shopify-webhook-tester" } },
      { "service": "Slack", "domain": "Messaging", "events": ["app_mention", "message.channels"], "header": "X-Slack-Signature", "scheme": "HMAC-SHA256 with timestamp", "tester": { "label": "Webhook tester", "href": "/webhook-playground" } },
      { "service": "Twilio", "domain": "SMS and voice", "eventsText": "Incoming SMS, message or call status change", "header": "X-Twilio-Signature", "scheme": "HMAC-SHA1 over the URL and parameters", "tester": { "label": "Webhook tester", "href": "/webhook-playground" } },
      { "service": "HubSpot", "domain": "CRM", "events": ["contact.creation", "deal.propertyChange"], "header": "X-HubSpot-Signature-v3", "scheme": "HMAC-SHA256 with timestamp", "tester": { "label": "Webhook tester", "href": "/webhook-playground" } }
    ],
    "note": "Header and event names come from each service's public documentation, as of December 2026. GitLab signs with HMAC-SHA256 when a signing token is set. Its older X-Gitlab-Token header sends the secret in plain text.",
    "hook0": "Each of these services built its own sending layer, with signing, retries and a delivery log. Hook0 gives your API that layer. You call Hook0 on each event, and Hook0 signs the payload with HMAC-SHA256, delivers it to every subscriber, retries on failure and keeps each attempt for replay.",
    "link": { "label": "Tutorial: send signed Stripe-like webhooks with Hook0", "href": "https://documentation.hook0.com/tutorials/build-stripe-like-webhooks" }
  },
  "pageTitle": "Webhook Platform: Send, Sign, Retry, Monitor | Hook0",
  "pageDescription": "Open-source webhook platform delivering events with HMAC signatures, retries, event replay and a subscriber portal. Free forever, no credit card.",
  "track": "webhook-platform",
  "hero": {
    "eyebrow": "Webhook Platform",
    "titleLine1": "The Open-Source Webhook Platform",
    "titleLine2": "Built for Production",
    "subtitle": "Hook0 handles the parts you keep putting off. HMAC-SHA256 signing on every payload. Retries that actually back off properly. Logged failures and one-call replay when a customer's endpoint has been 502'ing for six hours. And a subscriber portal so your users stop opening tickets to rotate a secret. Self-host it or use the cloud. No vendor lock-in either way.",
    "ctaPrimary": "Start Free",
    "ctaSecondary": "Try the Playground",
    "microcopy": "100 events/day free. No credit card. Open-source."
  },
  "socialProof": true,
  "capabilities": {
    "eyebrow": "Capabilities",
    "h2": "A webhook platform you don't have to write yourself",
    "subtitle": "A production webhook system is roughly 3 sprints of plumbing. Skip that.",
    "cards": [
      {
        "title": "HMAC signing",
        "body": "Payloads are signed so subscribers can verify the request came from you. Timestamps cover replay attacks."
      },
      {
        "title": "Two-phase retries",
        "body": "Fast retries for flaky endpoints, slow retries over days for real outages. When the last one fails, the attempt stays logged with its response and you replay the event."
      },
      {
        "title": "Delivery logs",
        "body": "Request, response, status code, latency. Replay any event from the dashboard. Support stops guessing.",
        "link": {
          "href": "https://documentation.hook0.com/how-to-guides/monitor-webhook-performance",
          "label": "Webhook monitoring guide: metrics and alerts"
        }
      },
      {
        "title": "Subscriber portal",
        "body": "A drop-in UI where your users manage their endpoints, secrets and event filters. No more support tickets to rotate a key."
      },
      {
        "title": "SSPL, no open-core",
        "body": "Same code in cloud and self-hosted. Docker Compose or Kubernetes. No enterprise tier hiding the useful features."
      },
      {
        "title": "Hosted in Europe",
        "body": "EU data residency, GDPR by default. Matters when your customers care where their events land."
      }
    ]
  },
  "howItWorks": {
    "eyebrow": "Code",
    "h2": "One webhook API call to deliver an event",
    "code": "// Trigger an event from anywhere in your backend.\nawait hook0.message.create(\"&lt;application_id&gt;\", {\n  event_type: \"invoice.paid\",\n  event_id:   \"evt_Wqb1k73rXprtTm7Qdlr38G\",\n  payload: {\n    invoice_id: \"in_8X9aBcDeFgHiJk\",\n    status:     \"paid\",\n    amount_eur: 4990\n  }\n});\n\n// What Hook0 does after this call:\n// signs the payload with HMAC, fans out to every matching\n// subscriber, retries failed deliveries on a two-phase schedule,\n// and stores the request/response for replay.\n",
    "docsLabel": "Read the getting-started guide →",
    "docsHref": "https://documentation.hook0.com/tutorials/getting-started",
    "docsTrack": "webhook-platform-docs"
  },
  "buildVsBuy": {
    "eyebrow": "Build vs Buy",
    "h2": "What rolling your own webhook service actually costs",
    "head": [
      "Concern",
      "Build it yourself",
      "Hook0 webhook platform"
    ],
    "rows": [
      [
        "Time to first webhook",
        "3+ sprints",
        "30 minutes"
      ],
      [
        "Retry logic",
        "You design backoff and DLQ",
        "Two-phase, configurable"
      ],
      [
        "HMAC signing and verification",
        "You implement and document",
        "Included, documented"
      ],
      [
        "Subscriber UI",
        "Another sprint",
        "Drop-in portal"
      ],
      [
        "Replay and debugging",
        "Custom dashboards",
        "Built-in logs and replay"
      ],
      [
        "Ongoing maintenance",
        "Forever, your team",
        "Ours"
      ],
      [
        "Lock-in risk",
        "N/A (your code)",
        "None. Full source, self-hostable."
      ]
    ],
    "footLabel": "Read the full build vs buy breakdown →",
    "footHref": "./build-vs-buy-webhooks"
  },
  "faq": {
    "eyebrow": "FAQ",
    "h2": "Webhook platform questions",
    "items": [
      {
        "q": "What is a webhook platform?",
        "a": "A webhook platform is the production infrastructure that sits between your application and your customers' endpoints. It signs payloads with HMAC, retries on failures with configurable backoff, stores delivery logs, and exposes a subscriber portal so your users can manage their own endpoints. Hook0 ships all of this as a managed service or a self-hosted Docker stack."
      },
      {
        "q": "Which platforms support webhooks?",
        "a": "Most SaaS APIs that developers integrate with send webhooks: Stripe and PayPal for payments, GitHub and GitLab for repository events, Shopify for orders, Slack for workspace events, Twilio for SMS and calls, HubSpot for CRM changes. Most of them sign their payloads, retry failed deliveries and let customers register their own endpoints. A webhook platform like Hook0 gives your product that same layer, so you can add webhooks to your API without building the delivery side yourself."
      },
      {
        "q": "Why use a webhook platform instead of building your own?",
        "a": "Building a production-grade webhook system means 3+ engineering sprints for retries, dead letter queues, HMAC signatures, monitoring, and a subscriber UI, plus ongoing maintenance forever. A webhook platform like Hook0 lets you ship in 30 minutes and reclaim that engineering time for product work."
      },
      {
        "q": "Is Hook0's webhook platform free?",
        "a": "Yes. Hook0 has a free forever tier with no credit card required. You also get the option to self-host the same codebase on your own infrastructure for free under SSPL-1.0. Paid plans only unlock higher volume and dedicated support; no feature gating."
      },
      {
        "q": "Can I self-host the Hook0 webhook platform?",
        "a": "Yes. The entire Hook0 webhook platform is open-source under SSPL-1.0 and ships with Docker Compose and Kubernetes manifests. Self-hosting is free, with no enterprise tier required, and the self-hosted edition has the same features as the cloud."
      },
      {
        "q": "How does Hook0 compare to Svix, Hookdeck or Convoy?",
        "a": "Hook0 is open-source under SSPL-1.0 with no open-core tier, 100% bootstrapped (no VC pressure on pricing), and self-hostable on any plan. The code we run in the cloud is the code you self-host, published by a French company. Svix is open-core: an MIT core with closed enterprise features. Hookdeck is Canadian and splits its product in two, the inbound Event Gateway staying closed and cloud-only, while Outpost, its outbound delivery engine, is Apache-2.0 and self-hostable. Convoy sits under the Elastic License 2.0, which the OSI does not approve, and is maintained by frain-dev. See the side-by-side comparisons for the details."
      },
      {
        "q": "Does Hook0 come with a full webhook API?",
        "a": "Yes. Everything the dashboard does is available through a REST webhook API: create events, manage applications and subscriptions, query delivery logs and trigger replays. The API is documented with an OpenAPI specification, so you can generate clients or plug it into your existing tooling."
      },
      {
        "q": "Is Hook0 a managed webhook service?",
        "a": "Yes. Hook0 Cloud is a managed webhook service: we run the delivery infrastructure, retries, HMAC signing and monitoring for you, with application data hosted in Europe. If you would rather operate it yourself, the same codebase is open-source (SSPL-1.0) and self-hostable."
      }
    ]
  },
  "related": {
    "h2": "Related",
    "links": [
      {
        "label": "How Webhooks Work",
        "href": "./how-webhooks-work"
      },
      {
        "label": "Webhook API",
        "href": "./webhook-api"
      },
      {
        "label": "Webhook Service",
        "href": "./webhook-service"
      },
      {
        "label": "Webhook MCP Server",
        "href": "./webhooks-for-ai-agents"
      },
      {
        "label": "Hook0 vs Svix",
        "href": "./hook0-vs-svix"
      },
      {
        "label": "Hook0 vs Hookdeck",
        "href": "./hook0-vs-hookdeck"
      },
      {
        "label": "Hook0 vs Convoy",
        "href": "./hook0-vs-convoy"
      },
      {
        "label": "Build vs Buy Webhooks",
        "href": "./build-vs-buy-webhooks"
      },
      {
        "label": "Self-Hosted Webhooks",
        "href": "./self-hosted-webhooks"
      },
      {
        "label": "Open-Source Webhooks",
        "href": "./open-source-webhooks"
      }
    ]
  }
};
