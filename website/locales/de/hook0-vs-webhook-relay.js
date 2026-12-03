// Per-page strings for hook0-vs-webhook-relay (DE).
// /humanizer pro angewendet. Duzen. Kein Em-Dash, kein Pivot-Doppelpunkt.
// Fakten erfasst am 2026-11-30 (Startseite, Preise und Outbound-Gateway-Seite
// von webhookrelay.com, Companies House; Hook0: Preise, AVV, Quellcode des
// Output-Workers und der CLI).
// Webhook Relay verkauft zwei Produkte: das ursprüngliche eingehende Gateway
// (mit Tunneln) und, in der Erfassung vom Oktober noch nicht enthalten, ein „Outbound Gateway“, das
// die Events eines Produkts an dessen Kunden sendet. Damit ist es auf der
// Senderseite ein direkter Wettbewerber von Hook0: nie wieder als rein
// eingehend beschreiben.
// Ehrlichkeit: die selbst gehostete Option über den Vertrieb gilt für das
// eingehende Produkt; die Outbound-Gateway-Seite schließt Self-Hosting für
// dieses Produkt aus. Webhook Relay zählt Nachrichten pro Monat, Hook0 Events
// pro Tag: verschiedene Einheiten, nie ineinander umgerechnet. Nicht belegte
// Attribute stehen als « Nicht angegeben ».
module.exports = {
  pageTitle: 'Hook0 vs Webhook Relay: Webhook-Versand im Vergleich (2026) | Hook0',
  pageDescription: "Webhook Relay versendet jetzt auch Webhooks. Retries, Signaturen, Verlauf, Self-Hosting und Preise seines Outbound Gateways neben Hook0, dazu seine Tunnel.",
  pageModified: '2026-11-30',
  breadcrumb: 'Hook0 vs. Webhook Relay',
  tldr: {
    h2: 'Hook0 oder Webhook Relay: welches solltest du nehmen?',
    body: 'Beide senden inzwischen Webhooks an deine Kunden. Webhook Relay begann als eingehendes Gateway, das Webhooks von GitHub oder Stripe empfängt und in private Netze weiterleitet, und hat ein Outbound Gateway ergänzt, das deine eigenen Events signiert, wiederholt und protokolliert. Nimm Webhook Relay, wenn du eingehendes Routing und Versand von einem Anbieter willst und dir ein Wiederholungsfenster von 48 Stunden reicht. Nimm Hook0, wenn du Webhooks versendest und ein längeres Wiederholungsfenster willst (standardmäßig bis zu 24 Versuche über 8 Tage), einen europäischen Anbieter oder die Möglichkeit, die Zustell-Engine aus dem Open-Source-Code selbst zu hosten.',
  },
  hero: {
    eyebrow: 'Vergleich',
    titleBefore: 'Hook0 vs Webhook Relay',
    titleAccent: 'Zwei Wege, Webhooks zu senden',
    subtitle: 'Webhook Relay kommt vom Empfang und hat jetzt ein Outbound Gateway für den Versand. Hook0 hat immer nur ausgehende Zustellung gemacht. Diese Seite vergleicht die beiden Versandprodukte Zeile für Zeile und dann die eingehenden Tunnel, die Hook0 nicht ersetzen will.',
    ctaPrimary: 'Kostenlos starten',
    ctaSecondary: 'Playground ausprobieren',
  },
  differentiators: {
    eyebrow: 'Was jedes Tool macht',
    h2: 'Die wichtigsten Unterschiede',
    cards: [
      { title: 'Ein Produkt oder zwei', body: 'Webhook Relay verkauft ein eingehendes Gateway (Webhooks von Dritten empfangen, umformen, hinter eine Firewall weiterleiten) und ein Outbound Gateway (deine Events an deine Kunden senden). Hook0 macht nur die ausgehende Zustellung. Brauchst du beide Richtungen von einem Anbieter, ist das der Fall für Webhook Relay.' },
      { title: 'Wiederholungen: 48 Stunden oder 8 Tage', body: 'Das Outbound Gateway von Webhook Relay macht bis zu 8 Versuche innerhalb von 48 Stunden. Hook0 wiederholt standardmäßig bis zu 24 Mal über 8 Tage, sodass ein Endpoint, der ein langes Wochenende ausfällt, seine Events trotzdem bekommt. Bei selbst gehostetem Hook0 sind beide Grenzen Einstellungen des Output-Workers.' },
      { title: 'Den Sender selbst hosten', body: 'Die Outbound-Gateway-Seite von Webhook Relay schließt Self-Hosting für dieses Produkt aus. Der Hook0-Server ist source-available unter SSPL-1.0, die SDKs stehen unter MIT. Du kannst die ganze Zustell-Engine auf deiner eigenen Infrastruktur betreiben, ohne mit einem Vertrieb zu sprechen.' },
      { title: 'EU-Anbieter, standardmäßig EU-Cloud', body: 'Hook0 wird von einem französischen Unternehmen ohne US-Mutter, -Tochter oder -Niederlassung veröffentlicht, und seine Managed Cloud läuft standardmäßig in der EU. Webhook Relay wird von AppScension Ltd, einem britischen Unternehmen, veröffentlicht und läuft nach eigener Angabe auf Google Cloud; die öffentlichen Seiten nennen keine Datenregion.' },
    ],
  },
  comparison: {
    eyebrow: 'Im direkten Vergleich',
    h2: 'Webhook-Versand, Zeile für Zeile',
    headers: { feature: 'Kriterium', hook0: 'Hook0', relay: 'Webhook Relay' },
    rows: [
      { feature: 'Produkte', hook0Html: 'Ausgehende Webhooks as a Service', relayHtml: 'Eingehendes Gateway mit Tunneln und Outbound Gateway' },
      { feature: 'Wiederholungen (Versand)', hook0Html: 'Bis zu 24 Versuche über 8 Tage (Standardwerte)', relayHtml: 'Bis zu 8 Versuche in 48 Stunden' },
      { feature: 'Signaturen', hook0Html: 'HMAC-SHA256 in <code>X-Hook0-Signature</code>; Standard-Webhooks-Header als Worker-Option (standardmäßig aus)', relayHtml: 'HMAC-SHA256, Standard-Webhooks-Header, ein <code>whsec_</code>-Secret pro Endpoint' },
      { feature: 'Kundenportal', hook0Html: 'Einbettbar', relayHtml: 'Einbettbar, in jedem Tarif' },
      { feature: 'Zustellverlauf', hook0Html: '7 Tage (Developer), 14 Tage (Startup), 30 Tage (Pro)', relayHtml: '35 Tage' },
      { feature: 'Kostenloser Tarif (Versand)', hook0Html: '100 Events pro Tag', relayHtml: '50 Kunden, 50.000 Nachrichten pro Monat' },
      { feature: 'Bezahltarife (Versand)', hook0Html: 'Startup 59 €/Monat, bis 30.000 Events pro Tag; Pro 190 €/Monat, bis 100.000 pro Tag', relayHtml: 'Basic 9,99 $/Monat (100.000 Nachrichten), Business 79,99 $ (1 Mio.), Pro 249,99 $ (5 Mio.); 8,99 $, 71,99 $ und 224,99 $ bei jährlicher Abrechnung' },
      { feature: 'Selbst gehosteter Sender', hook0Html: 'Ja, aus dem Open-Source-Code', relayHtml: 'Für das Outbound Gateway ausgeschlossen' },
      { feature: 'Eingehendes Routing und Transformationen', hook0Html: 'Nicht enthalten', relayHtml: 'JavaScript- und Lua-Funktionen, Filter, Weiterleitung an private Server, Kubernetes und Cloud-Queues' },
      { feature: 'Lokale Entwicklung', hook0Html: '<code>hook0 listen</code>-Tunnel, ohne Konto', relayHtml: 'Tunnel ab dem Basic-Tarif' },
      { feature: 'Anbieter', hook0Html: 'Französisches Unternehmen, keine US-Gesellschaft', relayHtml: 'AppScension Ltd (Vereinigtes Königreich)' },
      { feature: 'Hosting', hook0Html: 'Managed EU-Cloud (Clever Cloud, Frankreich) + Self-Hosting', relayHtml: 'Google Cloud (Region nicht angegeben)' },
      { feature: 'Quellcode', hook0Html: 'Server und Relay SSPL-1.0, SDKs MIT', relayHtml: 'Nicht angegeben' },
    ],
  },
  fit: {
    h2: 'Wann Webhook Relay besser passt',
    body: 'Nimm Webhook Relay, wenn der Empfang zur Aufgabe gehört. Es bringt Webhooks von GitHub, Stripe oder Shopify in einen CI-Server oder einen Kubernetes-Dienst ohne öffentliche IP, formt Payloads vor dem Eintreffen mit einer Funktion um und verteilt einen eingehenden Webhook auf mehrere interne Ziele. Versendest du auch Webhooks und reicht deinen Kunden ein Wiederholungsfenster von 48 Stunden, ist ein Anbieter für beide Richtungen einfacher. Hook0 formt keinen eingehenden Traffic um, und sein Tunnel ist ein Entwicklungswerkzeug.',
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Häufige Fragen',
    items: [
      { q: 'Sendet Webhook Relay Webhooks an Kunden?', a: 'Ja. Sein Outbound Gateway, als allgemein verfügbar angegeben, stellt die Events eines Produkts an die Endpoints seiner Kunden zu, mit HMAC-SHA256-Signaturen im Standard-Webhooks-Format, bis zu 8 Versuchen in 48 Stunden, einem einbettbaren Kundenportal und 35 Tagen Zustellverlauf. Das eingehende Gateway und die Tunnel bleiben ein eigenes Produkt.' },
      { q: 'Ist Hook0 eine Alternative zu Webhook Relay?', a: 'Für den Versand ja: Beide stellen deine Events an die Endpoints deiner Kunden zu, mit Signaturen, Wiederholungen, Logs und Kundenportal. Hook0 wiederholt standardmäßig länger und lässt sich selbst hosten. Für das Empfangen und Weiterleiten von Webhooks Dritter in private Netze nein: Hook0 macht kein eingehendes Routing, und sein Tunnel dient der Entwicklung.' },
      { q: 'Was kostet Webhook Relay im Vergleich zu Hook0?', a: 'Die Versandkontingente von Webhook Relay gelten pro Monat: 50.000 Nachrichten kostenlos, dann Basic für 9,99 $/Monat mit 100.000, Business für 79,99 $ mit 1 Million und Pro für 249,99 $ mit 5 Millionen (bei jährlicher Abrechnung etwa 10 % weniger). Hook0 zählt Events pro Tag: 100 kostenlos, Startup für 59 €/Monat bis 30.000 pro Tag, Pro für 190 €/Monat bis 100.000 pro Tag. Die Einheiten unterscheiden sich, vergleiche sie also mit deinem eigenen Traffic. Veröffentlichte Preise am 30. November 2026.' },
      { q: 'Kann Hook0 Webhooks an localhost weiterleiten?', a: 'Ja, für die Entwicklung. Führe hook0 listen 3000 aus, und die CLI gibt eine öffentliche URL auf play.hook0.com aus. Jede Anfrage an diese URL wird über einen WebSocket-Tunnel an localhost:3000 weitergeleitet. Ein Konto ist nicht nötig, und mit --relay-url kannst du dein eigenes Relay betreiben.' },
      { q: 'Wo werden meine Daten gehostet?', a: 'Hook0 Cloud läuft standardmäßig in der EU, und Hook0 wird von einem französischen Unternehmen ohne US-Gesellschaft veröffentlicht. Webhook Relay läuft nach eigener Angabe auf Google Cloud, und seine öffentlichen Seiten nennen keine Region. Hook0 lässt sich aus dem Open-Source-Code selbst hosten. Webhook Relay nennt für sein eingehendes Produkt eine selbst gehostete Option über den Vertrieb und schließt Self-Hosting für sein Outbound Gateway aus.' },
      { q: 'Ist Hook0 mit Webhook Relay verbunden?', a: 'Nein. Webhook Relay ist eine Marke seines Inhabers. Hook0 ist unabhängig und weder mit Webhook Relay verbunden noch von ihm unterstützt. Diese Seite ist ein sachlicher Vergleich für Teams, die beide prüfen.' },
    ],
  },
  comparisonSources: {
    competitors: ['Webhook Relay'],
    scope: 'Diese Seite vergleicht die Versandprodukte für Webhooks, die eingehenden Funktionen, das Hosting und die öffentlichen Tarife von Hook0 und Webhook Relay. Preise und Kontingente sind die veröffentlichten Angaben des jeweiligen Anbieters. Unternehmensangaben stammen aus dem britischen Register Companies House.',
    sources: [
      { label: 'Webhook Relay Startseite', url: 'https://webhookrelay.com/', consulted: '2026-11-30' },
      { label: 'Webhook Relay Outbound Gateway', url: 'https://webhookrelay.com/outbound-webhooks/', consulted: '2026-11-30' },
      { label: 'Webhook Relay Preise', url: 'https://webhookrelay.com/pricing/', consulted: '2026-11-30' },
      { label: 'AppScension Ltd bei Companies House', url: 'https://find-and-update.company-information.service.gov.uk/company/10705698', consulted: '2026-10-06' },
    ],
    updated: '2026-11-30',
  },
  related: {
    h2: 'Verwandte Seiten',
    links: [
      { enSlug: 'hook0-vs-hookbase', label: 'Hook0 vs Hookbase' },
      { enSlug: 'hook0-vs-ngrok', label: 'Hook0 vs ngrok' },
      { enSlug: 'hook0-vs-requeue', label: 'Hook0 vs Requeue' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'webhook-playground', label: 'Webhook-Tester' },
      { enSlug: 'eu-webhook-infrastructure', label: 'EU-Webhook-Infrastruktur' },
      { enSlug: 'self-hosted-webhooks', label: 'Selbst gehostete Webhooks' },
      { enSlug: 'hook0-alternatives', label: 'Hook0-Alternativen' },
    ],
  },
};
