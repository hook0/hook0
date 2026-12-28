// Per-page strings for webhook-platform (DE).
// /humanizer pro + legal-reviewer applied. DSGVO claims as process; SSPL = « Open Source (SSPL-1.0) », nie « Open Source » allein.
module.exports = {
  "tldr": {
    "h2": "Kurz gesagt",
    "body": "Hook0 ist eine quelloffene Webhook-Plattform, die deine Events mit HMAC-SHA256-Signaturen an deine Abonnenten sendet, mit zweistufigen Wiederholungen, die sich über Tage strecken, und fehlgeschlagenen Versuchen, die samt Antwort gespeichert bleiben, wenn ein Endpunkt ausfällt. Jede Zustellung wird mit Anfrage, Antwort, Statuscode und Latenz protokolliert, und du kannst jedes Event über das Dashboard erneut abspielen. Ein einsatzfertiges Abonnenten-Portal lässt deine Nutzer ihre eigenen Endpunkte, Secrets und Event-Filter verwalten, sodass der Support keine Tickets zur Secret-Rotation mehr bearbeitet. Betreibe es selbst-gehostet auf Docker oder Kubernetes oder in der Cloud, kostenlos für 100 Events pro Tag ohne Kreditkarte. Derselbe SSPL-1.0-Code in beiden Fällen, ohne Enterprise-Stufe, die die nützlichen Teile versteckt."
  },
  "senders": {
    "id": "dienste-mit-webhooks",
    "h2": "Welche Plattformen unterstützen Webhooks?",
    "intro": "Stripe, PayPal, GitHub, GitLab, Shopify, Slack, Twilio und HubSpot verschicken alle Webhooks. Bei jedem Event, etwa einer eingegangenen Zahlung oder einer neuen Bestellung, sendet der Dienst einen HTTP-POST an die URL, die du hinterlegt hast. Über einen Signatur-Header prüfst du, dass die Anfrage wirklich von diesem Dienst kommt, bevor du den Payload verarbeitest.",
    "caption": "Dienste, die Webhooks verschicken, mit Beispiel-Events und dem zu prüfenden Signatur-Header",
    "head": ["Dienst", "Bereich", "Beispiel-Events", "Zu prüfende Signatur", "Zustellung testen"],
    "rows": [
      { "service": "Stripe", "domain": "Zahlungen", "events": ["payment_intent.succeeded", "invoice.paid"], "header": "Stripe-Signature", "scheme": "HMAC-SHA256 mit Zeitstempel", "tester": { "label": "Stripe-Webhook-Tester", "href": "/de/stripe-webhook-tester" } },
      { "service": "PayPal", "domain": "Zahlungen", "events": ["PAYMENT.CAPTURE.COMPLETED"], "header": "PAYPAL-TRANSMISSION-SIG", "scheme": "RSA-Signatur, geprüft mit dem Zertifikat von PayPal", "tester": { "label": "Webhook-Tester", "href": "/de/webhook-tester" } },
      { "service": "GitHub", "domain": "Code", "events": ["push", "pull_request"], "header": "X-Hub-Signature-256", "scheme": "HMAC-SHA256", "tester": { "label": "GitHub-Webhook-Tester", "href": "/de/github-webhook-tester" } },
      { "service": "GitLab", "domain": "Code", "events": ["Push Hook", "Merge Request Hook"], "header": "webhook-signature", "scheme": "HMAC-SHA256 mit einem Signatur-Token", "tester": { "label": "Webhook-Tester", "href": "/de/webhook-tester" } },
      { "service": "Shopify", "domain": "E-Commerce", "events": ["orders/create", "app/uninstalled"], "header": "X-Shopify-Hmac-Sha256", "scheme": "HMAC-SHA256, base64-kodiert", "tester": { "label": "Shopify-Webhook-Tester (auf Englisch)", "href": "/shopify-webhook-tester" } },
      { "service": "Slack", "domain": "Messaging", "events": ["app_mention", "message.channels"], "header": "X-Slack-Signature", "scheme": "HMAC-SHA256 mit Zeitstempel", "tester": { "label": "Webhook-Tester", "href": "/de/webhook-tester" } },
      { "service": "Twilio", "domain": "SMS und Telefonie", "eventsText": "Eingehende SMS, Statusänderung einer Nachricht oder eines Anrufs", "header": "X-Twilio-Signature", "scheme": "HMAC-SHA1 über URL und Parameter", "tester": { "label": "Webhook-Tester", "href": "/de/webhook-tester" } },
      { "service": "HubSpot", "domain": "CRM", "events": ["contact.creation", "deal.propertyChange"], "header": "X-HubSpot-Signature-v3", "scheme": "HMAC-SHA256 mit Zeitstempel", "tester": { "label": "Webhook-Tester", "href": "/de/webhook-tester" } }
    ],
    "note": "Header- und Event-Namen stammen aus der öffentlichen Dokumentation des jeweiligen Dienstes, Stand Dezember 2026. GitLab signiert mit HMAC-SHA256, wenn ein Signatur-Token gesetzt ist. Der ältere Header X-Gitlab-Token überträgt das Secret im Klartext.",
    "hook0": "Jeder dieser Dienste hat seine eigene Versandschicht gebaut, mit Signatur, Wiederholungen und Zustellprotokoll. Hook0 liefert diese Schicht für deine API. Du rufst Hook0 bei jedem Event auf, und Hook0 signiert den Payload mit HMAC-SHA256, stellt ihn jedem Abonnenten zu, wiederholt fehlgeschlagene Versuche und bewahrt jeden Versuch für das Replay auf.",
    "link": { "label": "Tutorial auf Englisch: signierte Webhooks wie bei Stripe mit Hook0 versenden", "href": "https://documentation.hook0.com/tutorials/build-stripe-like-webhooks" }
  },
  pageTitle: 'Webhook-Plattform in Europa, DSGVO-konform betrieben',
  pageDescription: 'Open-Source-Webhook-Plattform (SSPL-1.0): HMAC, Retries, Event-Replay, Subscriber-Portal. Daten in Frankreich (Clever Cloud).',
  "pageModified": "2026-12-24",
  "track": "de-webhook-plattform",
  "hero": {
    "eyebrow": "Webhook-Plattform",
    "titleLine1": "Webhooks, die ankommen",
    "titleLine2": "zuverlässig, prüfbar, in Europa",
    "subtitle": "Automatische Wiederholungsversuche, HMAC-Signaturen und vollständige Logs. Die Anwendungsdaten werden in Frankreich verarbeitet (Clever Cloud). Open Source, selbst hostbar. Herausgeber ohne US-Mutterkonzern.",
    "ctaPrimary": "Kostenlos starten",
    "ctaSecondary": "Playground testen",
    "microcopy": "100 Events/Tag kostenlos. Keine Kreditkarte. Open Source."
  },
  "socialProof": false,
  "capabilities": {
    "eyebrow": "Funktionen",
    "h2": "Kein verlorenes Webhook",
    "subtitle": "Produktionsreife Webhook-Zustellung bedeutet rund drei Sprints Infrastruktur. Die sparst du dir.",
    "cards": [
      {
        "title": "HMAC-Signaturen",
        "body": "Alle Payloads werden signiert, damit deine Empfänger prüfen können, dass eine Anfrage wirklich von dir stammt. Zeitstempel schützen vor Replay-Angriffen."
      },
      {
        "title": "Zwei-Phasen-Retries",
        "body": "Schnelle Wiederholungen für kurzzeitige Aussetzer, langsame über Tage bei echten Ausfällen. Scheitert der letzte, bleibt der Versuch mit seiner Antwort protokolliert und du spielst das Event erneut ab."
      },
      {
        "title": "Zustellprotokolle",
        "body": "Anfrage, Antwort, Statuscode, Latenz. Jedes Event lässt sich aus dem Dashboard erneut zustellen. Dein Support rät nicht mehr.",
        "link": {
          "href": "https://documentation.hook0.com/how-to-guides/monitor-webhook-performance",
          "label": "Anleitung zum Webhook-Monitoring: Metriken und Alerts"
        }
      },
      {
        "title": "Subscriber-Portal",
        "body": "Eine fertige Oberfläche, in der deine Nutzer ihre Endpoints, Secrets und Event-Filter selbst verwalten. Keine Tickets mehr, um einen Schlüssel zu rotieren."
      },
      {
        "title": "SSPL, kein Open-Core",
        "body": "Derselbe Code in Cloud und Self-Hosting. Docker Compose oder Kubernetes. Keine Enterprise-Stufe, die nützliche Funktionen versteckt."
      },
      {
        "title": "In Europa gehostet",
        "body": "Anwendungsdaten in Frankreich bei Clever Cloud, auf DSGVO-Konformität ausgelegt. CDN Cloudflare USA im <a href=\"/de/auftragsverarbeitungsvertrag\">DPA</a> offengelegt. Wichtig, wenn deine Kunden Wert darauf legen, wo ihre Events landen."
      }
    ]
  },
  "howItWorks": {
    "eyebrow": "Code",
    "h2": "Ein Aufruf der Webhook API, um ein Event zuzustellen",
    "code": "// Löse ein Event aus, von überall in deinem Backend.\nawait hook0.message.create(\"&lt;application_id&gt;\", {\n  event_type: \"invoice.paid\",\n  event_id:   \"evt_Wqb1k73rXprtTm7Qdlr38G\",\n  payload: {\n    invoice_id: \"in_8X9aBcDeFgHiJk\",\n    status:     \"paid\",\n    amount_eur: 4990\n  }\n});\n\n// Was Hook0 nach diesem Aufruf tut:\n// signiert den Payload per HMAC, verteilt an jeden passenden\n// Subscriber, wiederholt fehlgeschlagene Zustellungen nach einem\n// Zwei-Phasen-Plan und speichert Anfrage und Antwort für den erneuten Versand.\n",
    "docsLabel": "Zum Schnellstart-Guide (auf Englisch) →",
    "docsHref": "https://documentation.hook0.com/tutorials/getting-started",
    "docsTrack": "de-webhook-plattform-docs"
  },
  "dataResidency": {
    "eyebrow": "Datenresidenz & DSGVO",
    "h2": "Deine Daten bleiben in der EU, ehrlich erklärt",
    "paras": [
      {
        "html": "Die Anwendungsdaten von Hook0 Cloud werden ausschließlich in der EU verarbeitet, in Frankreich bei <a href=\"https://www.clever-cloud.com\" target=\"_blank\" rel=\"noopener\" class=\"text-indigo-400 hover:text-indigo-300 underline\">Clever Cloud</a>. Herausgeber ist die FGRibreau SARL, eine französische Gesellschaft ohne US-Muttergesellschaft."
      },
      {
        "html": "Als CDN setzen wir Cloudflare ein, einen US-Konzern, der grundsätzlich dem US&nbsp;CLOUD&nbsp;Act unterliegt. Welche Daten über das CDN laufen und auf welcher Rechtsgrundlage, steht in unserem Auftragsverarbeitungsvertrag (DPA). Wir behaupten nicht „100&nbsp;% souverän&#8220;. Wir legen offen, wo deine Daten liegen und wer sie verarbeitet. Ein DPA mit vollständiger Liste der Unterauftragsverarbeiter ist auf Anfrage verfügbar."
      },
      {
        "html": "<strong>Für regulierte Umgebungen:</strong> Eine in der EU betriebene Webhook-Zustellung mit klarer Unterauftragsverarbeiter-Kette unterstützt dich bei deinen Pflichten zum Lieferkettenrisiko (NIS2) und zu IKT-Drittparteien (DORA). Hook0 ist kein zertifizierter Anbieter dieser Rahmenwerke, aber ein dokumentierbarer, in der EU ansässiger Baustein. Self-Hosting gibt dir zusätzlich maximale Kontrolle.",
        "emphasis": true
      }
    ]
  },
  "openSource": {
    "eyebrow": "Open Source",
    "h2": "Du behältst die Kontrolle",
    "html": "Hook0 ist Open Source unter der <a href=\"https://spdx.org/licenses/SSPL-1.0.html\" target=\"_blank\" rel=\"noopener\" class=\"text-indigo-400 hover:text-indigo-300 underline\">SSPL-1.0</a> (Server Side Public License). Du kannst dieselbe Plattform jederzeit auf deiner eigenen Infrastruktur in der EU betreiben. Das ist deine garantierte Ausstiegsoption. Der Quellcode ist jederzeit auf <a href=\"{{GITHUB}}\" target=\"_blank\" rel=\"noopener\" class=\"text-indigo-400 hover:text-indigo-300 underline\">GitHub</a> einsehbar."
  },
  "buildVsBuy": {
    "eyebrow": "Selbst bauen vs. Hook0",
    "h2": "Was ein selbst gebauter Webhook Service wirklich kostet",
    "head": [
      "Aspekt",
      "Selbst bauen",
      "Hook0"
    ],
    "rows": [
      [
        "Zeit bis zum ersten Webhook",
        "3+ Sprints",
        "30 Minuten"
      ],
      [
        "Retry-Logik",
        "Backoff und DLQ selbst entwerfen",
        "Zwei-Phasen, konfigurierbar"
      ],
      [
        "HMAC-Signaturen",
        "selbst implementieren und dokumentieren",
        "enthalten, dokumentiert"
      ],
      [
        "Subscriber-Oberfläche",
        "ein weiterer Sprint",
        "fertiges Portal"
      ],
      [
        "Replay und Debugging",
        "eigene Dashboards",
        "integrierte Logs und Replay"
      ],
      [
        "Laufende Wartung",
        "für immer, dein Team",
        "unsere"
      ],
      [
        "Lock-in-Risiko",
        "keins, aber alles auf dir",
        "Keins. Voller Quellcode, selbst hostbar."
      ]
    ],
    "footHtml": "Transparente Preise findest du in unserer <a href=\"/pricing\" class=\"text-indigo-400 hover:text-indigo-300 underline\">Preisübersicht</a> (auf Englisch)."
  },
  "faq": {
    "eyebrow": "FAQ",
    "h2": "Häufige Fragen zur Webhook-Plattform",
    "items": [
      {
        "q": "Was ist eine Webhook-Plattform?",
        "a": "Eine Webhook-Plattform ist die produktionsreife Infrastruktur zwischen deiner Anwendung und den Endpoints deiner Kunden. Sie signiert Payloads per HMAC, wiederholt fehlgeschlagene Zustellungen mit konfigurierbarem Backoff, speichert Zustellprotokolle und stellt ein Subscriber-Portal bereit, in dem deine Nutzer ihre Endpoints selbst verwalten. Hook0 liefert all das als Managed Service oder als selbst gehosteten Docker-Stack."
      },
      {
        "q": "Welche Plattformen unterstützen Webhooks?",
        "a": "Die meisten SaaS-APIs, die Entwickler anbinden, verschicken Webhooks: Stripe und PayPal für Zahlungen, GitHub und GitLab für Repository-Events, Shopify für Bestellungen, Slack für Aktivitäten im Workspace, Twilio für SMS und Anrufe, HubSpot für Änderungen im CRM. Die meisten signieren ihre Payloads, wiederholen fehlgeschlagene Zustellungen und lassen Kunden eigene Endpoints registrieren. Eine Webhook-Plattform wie Hook0 gibt deinem Produkt genau diese Schicht, damit du deiner API Webhooks hinzufügst, ohne die Zustellung selbst zu bauen."
      },
      {
        "q": "Warum eine Webhook-Plattform nutzen, statt selbst zu bauen?",
        "a": "Ein produktionsreifes Webhook-System bedeutet mehr als drei Entwicklungs-Sprints für Retries, Dead-Letter-Queues, HMAC-Signaturen, Monitoring und eine Subscriber-Oberfläche, dazu die laufende Wartung. Mit einer Webhook-Plattform wie Hook0 bist du in 30 Minuten startklar und gewinnst diese Entwicklungszeit für dein Produkt zurück."
      },
      {
        "q": "Wo werden meine Daten gehostet? Ist Hook0 auf DSGVO-Konformität ausgelegt?",
        "a": "Die Anwendungsdaten von Hook0 Cloud werden in Frankreich bei Clever Cloud verarbeitet. Herausgeber ist eine französische SARL ohne US-Mutterkonzern. Als CDN nutzen wir Cloudflare; das ist samt Rechtsgrundlage der Übermittlung in unserem Auftragsverarbeitungsvertrag (DPA) aufgeführt. Hook0 ist auf DSGVO-Konformität ausgelegt; ein DPA mit vollständiger Liste der Unterauftragsverarbeiter ist auf Anfrage verfügbar. Wer maximale Kontrolle braucht, hostet Hook0 selbst in der EU."
      },
      {
        "q": "Ist Hook0 kostenlos?",
        "a": "Ja. Hook0 hat eine dauerhaft kostenlose Stufe, ohne Kreditkarte. Du kannst denselben Code zusätzlich kostenlos auf deiner eigenen Infrastruktur selbst hosten, unter der SSPL-1.0. Bezahlte Pläne schalten nur höheres Volumen und dedizierten Support frei; es werden keine Funktionen zurückgehalten."
      },
      {
        "q": "Kann ich Hook0 selbst hosten?",
        "a": "Ja. Die gesamte Webhook-Plattform ist Open Source unter der SSPL-1.0 und kommt mit Docker Compose und Kubernetes-Manifesten. Self-Hosting ist kostenlos, ohne Enterprise-Stufe, und die selbst gehostete Edition hat denselben Funktionsumfang wie die Cloud."
      },
      {
        "q": "Bietet Hook0 eine vollständige Webhook API?",
        "a": "Ja. Alles, was das Dashboard kann, läuft über eine Webhook API (REST): Events erzeugen, Applikationen und Subscriptions verwalten, Zustellprotokolle abfragen und Replays auslösen. Die API ist mit einer OpenAPI-Spezifikation dokumentiert, sodass du Clients generieren oder sie in dein bestehendes Tooling einbinden kannst."
      },
      {
        "q": "Ist Hook0 ein Managed Webhook Service?",
        "a": "Ja. Hook0 Cloud ist ein Managed Webhook Service: Wir betreiben Zustell-Infrastruktur, Retries, HMAC-Signaturen und Monitoring für dich, mit Anwendungsdaten in Frankreich (Clever Cloud). Wenn du lieber selbst betreibst: Derselbe Code ist Open Source (SSPL-1.0) und selbst hostbar."
      }
    ]
  },
  "related": {
    "h2": "Weiterführend (auf Englisch)",
    "links": [
      {
        "label": "Webhook Platform",
        "href": "/webhook-platform"
      },
      {
        "label": "Open-Source Webhooks",
        "href": "/open-source-webhooks"
      },
      {
        "label": "Self-Hosted Webhooks",
        "href": "/self-hosted-webhooks"
      },
      {
        "label": "Security & Compliance",
        "href": "/security"
      },
      {
        "label": "Preise",
        "href": "/pricing"
      },
      {
        "label": "How Webhooks Work",
        "href": "/how-webhooks-work"
      }
    ]
  },
  "cta": {
    "h2": "Du hast Wichtigeres zu bauen",
    "subtitle": "Hör auf, Webhook-Infrastruktur zu bauen. Liefere Features. In wenigen Minuten bist du startklar, und du kannst jederzeit zum Self-Hosting migrieren.",
    "ctaPrimary": "Kostenlos starten",
    "ctaSecondary": "Schnellstart-Guide",
    "ctaSecondaryHref": "https://documentation.hook0.com/tutorials/getting-started",
    "track": "de-webhook-plattform-cta-register",
    "badges": [
      "Keine Kreditkarte nötig",
      "In 5 Minuten startklar",
      "Open Source, jederzeit migrierbar"
    ]
  }
};
