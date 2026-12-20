// Per-page strings for hook0-alternatives (DE).
// /humanizer pro angewendet. Duzen. Kein Em-Dash, kein Pivot-Doppelpunkt, kein --.
// Hook0 = « Open Source (SSPL-1.0) ». Convoy = Elastic License 2.0, nicht OSI-anerkannt, also « quelloffen verfügbar » statt « Open Source ».
// Hookdeck: Outpost (Zustellung) ist Apache-2.0 und selbst hostbar; nur das Event Gateway (Ingestion) bleibt geschlossen. Kanadisches Unternehmen.
module.exports = {
  pageTitle: 'Hook0-Alternativen (2026), ehrlicher Vergleich | Hook0',
  pageDescription: 'Du suchst Hook0-Alternativen? Vergleich Hook0, Svix, Hookdeck und Convoy Seite an Seite zu Lizenzierung, Selbst-Hosting, Preis und Funktionen.',
  pageModified: '2026-12-05',
  breadcrumb: 'Hook0-Alternativen',
  tldr: {
    h2: 'Kurz gesagt',
    body: "Die wichtigsten Alternativen zu Hook0 sind Svix, Hookdeck und Convoy, und jede löst einen anderen Teil des Webhook-Problems. Svix ist Open-Core mit geschlossenen Enterprise-Funktionen und 17 Mio. $ VC; Hookdeck kombiniert ein geschlossenes Inbound-Gateway mit seiner Apache-2.0-Outpost-Delivery-Engine; Convoy ist source-available unter der Elastic License v2.0. Hook0 ist Open Source unter SSPL-1.0, bootstrappt und auf jedem Tarif gratis selbst hostbar, mit demselben Code in der managed EU-Cloud und auf deinen eigenen Servern. Die Tabelle unten stellt alle vier nebeneinander.",
  },
  hero: {
    eyebrow: 'Vergleich',
    titleBefore: 'Hook0-Alternativen',
    titleAccent: 'Ein ehrlicher Vergleich',
    subtitle: 'Du suchst eine Webhook-Plattform? Jemand hat eine Seite « Hook0-Alternativen » publiziert, also hier unsere Sicht der Geschichte. Kein Marketing-Spin, nur Fakten Seite an Seite.',
    ctaPrimary: 'Kostenlos starten',
    ctaSecondary: 'Playground ausprobieren',
  },
  comparison: {
    eyebrow: 'Funktionsvergleich',
    h2: 'Hook0 vs die Alternativen',
    sub: 'Vier Webhook-Plattformen, eine Tabelle. Urteile selbst.',
    headers: { criteria: 'Kriterium', hook0: 'Hook0', svix: 'Svix', hookdeck: 'Hookdeck', convoy: 'Convoy' },
    rows: [
      { criteria: 'Quellcode', hook0Html: 'Ja (SSPL-1.0, gesamter Quellcode)', svixHtml: 'Teilweise (Open Core, Enterprise geschlossen)', hookdeckHtml: 'Teilweise (Outpost Apache-2.0; Event Gateway geschlossen)', convoyHtml: 'Quelloffen verfügbar (Elastic License 2.0)' },
      { criteria: 'Selbst-Hosting', hook0Html: 'Kostenlos (Docker / K8s)', svixHtml: 'MIT-Server, selbst betrieben; On-Prem-Support in Enterprise', hookdeckHtml: 'Outpost ja; Event Gateway nur Cloud', convoyHtml: 'Ja (selbst-verwaltet)' },
      { criteria: 'Kostenloser Tarif', hook0Html: 'Ja, ohne Kreditkarte (<a href="/de/webhook-kostenlos" class="underline hover:text-green-300">kostenlose Webhooks</a>)', svixHtml: 'Ja (50.000 Nachrichten/Monat)', hookdeckHtml: 'Event Gateway 10.000 Events/Monat; Outpost erste 50.000 Events', convoyHtml: 'Nur Community-Edition' },
      { criteria: 'Preismodell', hook0Html: 'Event-basiert, transparent', svixHtml: 'Event-basiert + Enterprise-Stufen', hookdeckHtml: 'Event-basiert im Managed-Betrieb; Outpost selbst gehostet kostenlos', convoyHtml: 'Cloud-Pauschaltarife nach Durchsatz (ab 99 $/Monat); selbst gehostetes Premium 999 $/Monat' },
      { criteria: 'HMAC-Signaturen', hook0Html: 'Enthalten (alle Tarife)', svixHtml: 'Enthalten', hookdeckHtml: 'Nur Verifizierung', convoyHtml: 'Enthalten' },
      { criteria: 'Wiederholungslogik', hook0Html: 'Konfigurierbar pro Abonnement (schnelle + langsame Phasen)', svixHtml: 'Automatische Wiederholungen', hookdeckHtml: 'Automatische Wiederholungen', convoyHtml: 'Automatische Wiederholungen' },
      { criteria: 'Finanzierung', hook0Html: '100% bootstrappt', svixHtml: '17 Mio. $ VC-finanziert', hookdeckHtml: '3,5 Mio. $ VC-finanziert', convoyHtml: 'VC-finanziert' },
      { criteria: 'Datenhosting', hook0Html: 'Europa (Clever Cloud FR, CDN Cloudflare USA) oder Selbst-Hosting', svixHtml: 'EU- und US-Regionen oder Selbst-Hosting', hookdeckHtml: 'In Kanada, EU-Region verfügbar', convoyHtml: 'Cloud oder Selbst-Hosting' },
      { criteria: 'Typ', hook0Html: 'Vollständige Webhook-Plattform', svixHtml: 'Webhook-Plattform (Open Core)', hookdeckHtml: 'Webhook-Gateway + Zustell-Engine Outpost', convoyHtml: 'Webhook-Plattform' },
    ],
  },
  whatTheyLeftOut: {
    eyebrow: 'Das ganze Bild',
    h2: 'Was ihre Vergleichsseite dir nicht sagt',
    sub: 'Hookdeck und Svix haben jeweils eine Seite « Hook0-Alternativen » publiziert. Wir freuen uns über die Aufmerksamkeit. Hier ist, was sie weggelassen haben.',
    cards: [
      { title: '« Hook0 ist nur HTTPS »', body: 'Ja, und das ist ein Feature, keine Einschränkung. Webhook-Payloads über reines HTTP zu senden bedeutet, dass die Daten deiner Kunden im Klartext durchs Netz wandern. Jedes ernsthafte Produktivsystem nutzt HTTPS. Wir erzwingen es, weil Sicherheit nicht optional ist.', color: 'green' },
      { title: '« Kein veröffentlichtes SLA »', body: 'Hook0 Cloud Enterprise enthält ein massgeschneidertes SLA mit dediziertem Support. Wenn Verfügbarkeitsgarantien wichtig sind, ist das der schnellste Weg, ohne eigene Infrastruktur, ohne Ops-Team. Hook0 ist auch Open Source (SSPL-1.0), also hast du immer die Option, selbst zu hosten, wenn deine Compliance-Anforderungen es verlangen.', color: 'indigo' },
      { title: '« Preise sind unklar »', body: 'Unsere Preise sind öffentlich und Event-basiert, ab 59 €/Monat in der Cloud, ohne Verkaufsgespräch und ohne « Kontakt »-Mauer. Zur Einordnung: Svix ist bis 50.000 Nachrichten pro Monat kostenlos, danach startet Basic bei 20 $/Monat und Professional bei 490 $/Monat, Enterprise auf Anfrage (svix.com/pricing, abgerufen am 2026-11-24).', color: 'green' },
      { title: '« Nur SDKs für TypeScript und Rust »', body: 'Hook0 veröffentlicht offizielle SDKs für 11 Sprachen: JavaScript/TypeScript, Python, Go, Ruby, PHP, C#, Java, Kotlin, Rust, Lua und Zig, alle unter MIT-Lizenz. Jedes hat seine Installationsanleitung und Beispiele in der <a href="https://documentation.hook0.com/reference/sdk/" class="underline hover:text-green-300">SDK-Dokumentation</a>.', color: 'indigo' },
      { title: '« Tägliche Event-Obergrenzen »', body: 'Jeder Tarif enthält ein tägliches Event-Volumen, aber in den Bezahltarifen werden zusätzliche Events nie blockiert: Sie werden pro Event abgerechnet (0,003 € bei Startup, 0,0001 € bei Pro), sodass eine Lastspitze die Zustellung nie stoppt. Nur der kostenlose Developer-Tarif hält an seinem Limit an. Die Tarife beginnen bei 59 €/Monat, ohne Verkaufsgespräch; siehe die <a href="/de/preise" class="underline hover:text-green-300">Preisseite</a>.', color: 'green' },
      { title: 'Finanzierungsmodell', body: 'Hookdeck hat 3,5 Mio. $ in VC eingesammelt, Svix 17 Mio. $, und Convoy ist VC-finanziert; Hook0 ist zu 100% bootstrappt und nimmt kein externes Kapital. Bootstrappte und VC-finanzierte Anbieter folgen unterschiedlichen Anreizen, Kundenumsatz gegenüber Investorenrendite, was bei der Wahl eines langfristigen Anbieters zu bedenken ist.', color: 'indigo' },
    ],
  },
  difference: {
    eyebrow: 'Warum Hook0',
    h2: 'Der Hook0-Unterschied',
    cards: [
      { title: 'Eine Plattform, eine Codebasis', body: 'Hookdeck teilt die Aufgabe auf: Das Event Gateway für die Ingestion bleibt geschlossen und nur in der Cloud, während Outpost die ausgehende Zustellung unter Apache-2.0 übernimmt. Hook0 liefert Versand, Wiederholungen, Signaturen und das Abonnenten-Portal als eine Plattform, und der Code, den du selbst hostest, ist der Code, den wir betreiben.' },
      { title: 'Keine Enterprise-Paywall', body: 'Jede Hook0-Funktion steckt in jedem Tarif, und den kompletten Server selbst zu hosten braucht kein Verkaufsgespräch. Der MIT-Server von Svix lässt sich ebenfalls selbst hosten, unterstütztes On-Prem-Deployment gehört aber zum Enterprise-Tarif.' },
      { title: 'Europäisch, auf DSGVO ausgelegt', body: 'Datenebene in der EU bei Clever Cloud (Frankreich) gehostet. CDN über Cloudflare (USA), im <a href="/de/auftragsverarbeitungsvertrag">DPA</a> und in den <a href="/de/dsgvo-unterauftragsverarbeiter">Unterauftragsverarbeitern</a> offengelegt. Bootstrapped, kein US-VC-Board, das über deine Datenpolitik entscheidet.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Häufige Fragen',
    items: [
      { q: 'Was sind die besten Hook0-Alternativen?', a: 'Die Haupt-Alternativen zu Hook0 sind Svix (Open Core, MIT-Kern mit geschlossenen Enterprise-Funktionen, VC-finanziert), Hookdeck (kanadisches Unternehmen: das Event Gateway für die Ingestion bleibt geschlossen und nur in der Cloud, während Outpost, seine Zustell-Engine, Apache-2.0 und selbst hostbar ist) und Convoy (quelloffen verfügbar unter der Elastic License 2.0, wie Hook0s SSPL-1.0, aktiv gepflegt vom Unternehmen frain-dev, VC-finanziert). Jede löst einen anderen Teil des Webhook-Problems. Hook0 ist Open Source (SSPL-1.0), bootstrappt und kostenlos selbst-hostbar.' },
      { q: 'Ist Hookdeck besser als Hook0?', a: 'Hookdeck hat zwei Produkte: das Event Gateway, ein geschlossenes Cloud-Gateway für Webhooks, die du empfängst, und Outpost, eine Engine unter Apache-2.0 für Webhooks, die du sendest. Hook0 ist eine einzige Plattform für den Webhook-Versand, mit Wiederholungen, Signaturen, Abonnenten-Portal und Zustellprotokollen, und derselbe Code läuft in der verwalteten EU-Cloud und auf deinen eigenen Servern. Wenn du ausgehende Webhooks in dein Produkt einbauen musst, vergleiche Hook0 mit Outpost; wenn du vor allem Webhooks von Dritten empfängst, passt das Event Gateway besser.' },
      { q: 'Soll ich Svix oder Hook0 nutzen?', a: 'Beide sind Webhook-Plattformen, aber sie unterscheiden sich in Lizenzierung und Finanzierung. Svix ist Open Core (Enterprise-Features sind geschlossen) und hat 17 Mio. $ VC eingesammelt. Hook0 ist Open Source unter SSPL, bootstrappt, und bietet kostenloses Selbst-Hosting. Wenn dir Anbieter-Unabhängigkeit und langfristige Preisstabilität wichtig sind, ist Hook0 die sicherere Wahl.' },
      { q: 'Was kostet Hook0?', a: 'Hook0 hat einen kostenlosen Tarif ohne Kreditkarte. Hook0 ist auch Open Source und selbst-hostbar für Compliance-Anforderungen. Hook0 Cloud ergänzt um verwaltete Infrastruktur, EU-Hosting, automatische Updates und Priority-Support. Bezahlte Tarife starten bei 59 €/Monat mit Event-basierter Abrechnung.' },
      { q: 'Skaliert Hook0?', a: 'Ja. Die Architektur von Hook0 unterstützt nur PostgreSQL für Einfachheit oder Pulsar + S3 für hohen Durchsatz. Cloud-Kunden verarbeiten Millionen Events pro Tag. Dieselbe Architektur läuft identisch im Selbst-Hosting.' },
    ],
  },
  comparisonSources: {
    competitors: ["Svix", "Hookdeck", "Convoy"],
    scope: "Diese Seite vergleicht Plattformen für den Webhook-Versand anhand ihrer öffentlichen Tarife, Lizenzen und ihres Hostings. Die Preise sind die veröffentlichten Angaben der Anbieter, und die Funktionen entsprechen ihrer öffentlichen Dokumentation.",
    sources: [
      { label: "Svix Preise", url: "https://www.svix.com/pricing/", consulted: "2026-11-24" },
      { label: "Svix Quellcode und Lizenz auf GitHub", url: "https://github.com/svix/svix-webhooks", consulted: "2026-10-08" },
      { label: "Hookdeck Preise", url: "https://hookdeck.com/pricing", consulted: "2026-11-24", archive: "https://web.archive.org/web/20260914151910/https://hookdeck.com/pricing" },
      { label: "Hookdeck Outpost Quellcode und Lizenz auf GitHub", url: "https://github.com/hookdeck/outpost", consulted: "2026-09-29" },
      { label: "Convoy Releases auf GitHub", url: "https://github.com/frain-dev/convoy/releases", consulted: "2026-09-29" },
      { label: "Convoy Preise", url: "https://www.getconvoy.io/pricing", consulted: "2026-10-15", archive: "https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing" },
    ],
    updated: "2026-12-05",
  },
  related: {
    h2: 'Verwandte Themen',
    links: [
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-vs-convoy', label: 'Hook0 vs Convoy' },
      { enSlug: 'svix-alternatives', label: 'Svix-Alternativen' },
      { enSlug: 'hookdeck-alternatives', label: 'Hookdeck-Alternativen' },
      { enSlug: 'build-vs-buy-webhooks', label: 'Build vs Buy Webhooks' },
      { enSlug: 'self-hosted-webhooks', label: 'Selbst-gehostete Webhooks' },
      { enSlug: 'open-source-webhooks', label: 'Bester Open-Source-Webhook-Server' },
    ],
  },
};
