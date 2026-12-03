// Per-page strings for shopify-webhook-tester (DE).
// Same structure as locales/en/shopify-webhook-tester.js. /humanizer pro angewendet,
// Duzen, kein Em-Dash. Shopify-Fakten am 2026-11-24 auf shopify.dev geprüft
// (verify-deliveries, delivery-structure, shopify-cli app webhook trigger).
// Lizenz: « Quellcode unter SSPL-1.0 ».
module.exports = {
  slug: 'shopify-webhook-tester',
  track: 'shopify-webhook-tester',
  pageTitle: 'Shopify-Webhook-Tester: warum Base64 deine HMAC-Prüfung bricht | Hook0',
  pageDescription:
    'Teste Shopify-Webhooks kostenlos und ohne Anmeldung. Richte einen Webhook auf eine öffentliche URL und lies Payload, X-Shopify-Topic-Header und die Base64-Signatur X-Shopify-Hmac-Sha256.',
  keywords:
    'shopify webhook tester, shopify webhook testen, shopify webhook test, shopify webhook prüfen, shopify webhook hmac, x-shopify-hmac-sha256',
  faqHeading: 'Fragen zum Testen von Shopify-Webhooks',
  ui: {
    step: 'Schritt',
    related: 'Verwandte Seiten',
    tool: 'play.hook0.com öffnen',
    playground: 'Webhook-Tester',
    free: 'Webhook kostenlos',
  },
  hero: {
    eyebrow: 'Shopify-Webhook-Tester',
    h1Before: 'Teste Shopify-Webhooks',
    h1Accent: 'und prüfe den rohen HMAC',
    subtitle:
      'Richte einen Shopify-Webhook auf eine öffentliche URL und lies im Browser den Payload, den Header <code>X-Shopify-Topic</code> und die Base64-Signatur <code>X-Shopify-Hmac-Sha256</code>. Ohne Anmeldung, ohne Installation.',
    ctaPrimary: 'Tester öffnen',
    ctaSecondary: 'So funktioniert der Tester',
    trust: 'Kostenlos, ohne Account. Funktioniert mit App- und Shop-Webhooks.',
  },
  steps: {
    eyebrow: 'So funktioniert es',
    h2: 'Einen Shopify-Webhook in vier Schritten testen',
    intro:
      'play.hook0.com nimmt die Zustellung für dich an. Du siehst den genauen Body und die Base64-Signatur, bevor du deine Prüfung schreibst.',
    items: [
      {
        title: 'Hol dir eine öffentliche URL',
        body: 'Öffne <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">den Tester</a> für eine URL, die jeden POST annimmt. Keine Installation, kein Server, den du betreiben musst.',
      },
      {
        title: 'Abonnier einen Webhook darauf',
        body: 'Setz die URL als Adresse eines Webhook-Topics, in der App-Konfiguration oder mit <code>shopify app webhook trigger</code>, und schick eine Testzustellung.',
      },
      {
        title: 'Prüf die Zustellung',
        body: 'Lies Raw Body und die Header <code>X-Shopify-Topic</code>, <code>X-Shopify-Shop-Domain</code> und <code>X-Shopify-Hmac-Sha256</code> genau so, wie Shopify sie gesendet hat.',
      },
      {
        title: 'Gleich den HMAC ab',
        body: 'Kopiere Raw Body und Signatur in deinen Handler und prüfe, dass dein Base64-HMAC übereinstimmt, bevor du live gehst.',
      },
    ],
  },
  signature: {
    eyebrow: 'Signatur',
    h2: 'Wie Shopify einen Webhook signiert, und die Base64-Falle',
    intro:
      'Shopify signiert jeden Webhook mit dem Secret deiner App, damit du prüfen kannst, dass er echt ist. Die meisten ersten Versuche scheitern an der Kodierung: Der Digest ist Base64, nicht Hex.',
    facts: [
      { label: 'Signatur-Header', value: '<code>X-Shopify-Hmac-Sha256</code>.' },
      { label: 'Algorithmus', value: 'HMAC-SHA256 über den Raw Body der Anfrage, Base64-kodiert. Hex ist der übliche Fehler.' },
      { label: 'Signing Secret', value: 'Das Client Secret deiner App (API Secret Key). Es gibt kein Secret pro Webhook.' },
      { label: 'Routing-Header', value: '<code>X-Shopify-Topic</code> nennt das Topic, <code>X-Shopify-Shop-Domain</code> den Shop, <code>X-Shopify-Webhook-Id</code> dient zum Deduplizieren.' },
      { label: 'Sicher vergleichen', value: 'Vergleiche in konstanter Zeit, wie Shopifys Node-Beispiel mit <code>crypto.timingSafeEqual</code>.' },
      { label: 'Test-Events senden', value: '<code>shopify app webhook trigger --address</code> schickt eine Beispielzustellung an eine HTTPS-URL deiner Wahl.' },
    ],
    note: 'Der genaue Body und der Base64-Wert von <code>X-Shopify-Hmac-Sha256</code> im Tester zeigen dir genau, was du nachbauen musst.',
  },
  faq: {
    items: [
      {
        q: 'Wie teste ich einen Shopify-Webhook?',
        a: 'Öffne den Tester für eine öffentliche URL, abonnier darauf ein Webhook-Topic in deiner App-Konfiguration oder mit <code>shopify app webhook trigger</code> und schick eine Zustellung. Der Tester zeigt Raw Body und Header, die Shopify gesendet hat.',
      },
      {
        q: 'Warum schlägt meine Shopify-HMAC-Prüfung fehl?',
        a: 'Der häufigste Grund ist die Kodierung: <code>X-Shopify-Hmac-Sha256</code> ist Base64, nicht Hex. Berechne den HMAC-SHA256 des Raw Body mit dem Secret deiner App, kodiere das Ergebnis in Base64 und vergleiche dann. Signiere die rohen Bytes, nie einen neu serialisierten Body.',
      },
      {
        q: 'Welches Secret signiert einen Shopify-Webhook?',
        a: 'Das Client Secret deiner App, auch API Secret Key genannt, signiert jeden Webhook. Es gibt kein Secret pro Webhook: Derselbe Wert prüft alle Topics dieser App.',
      },
      {
        q: 'Wie prüfe ich den Header X-Shopify-Hmac-Sha256?',
        a: 'Nimm den Raw Body der Anfrage, berechne den HMAC-SHA256 mit dem Secret deiner App, kodiere das Ergebnis in Base64 und vergleiche es in konstanter Zeit mit dem Header. Body und Header im Tester zeigen dir, was in den HMAC gehört.',
      },
      {
        q: 'Ist der Webhook-Tester kostenlos?',
        a: 'Ja. <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">play.hook0.com</a> ist kostenlos und ohne Anmeldung. Wenn du eigene signierte Webhooks senden willst, hat Hook0 Cloud einen kostenlosen Tarif, und du kannst den Server selbst hosten, sein Quellcode steht unter SSPL-1.0.',
      },
      {
        q: 'Wie lange speichert der Tester meine Anfragen, und wer kann sie sehen?',
        a: 'Jede URL behält bis zu 1.000 Anfragen, die ältesten fliegen zuerst raus, und jede Anfrage wird nach 24 Stunden gelöscht. Es gibt keinen Account, also verbindet nichts die URL mit dir, und die Seite lädt kein Analyse-Skript. Wer die URL kennt, kann lesen, was sie empfangen hat. Pack deshalb keine echten Secrets in Test-Payloads.',
      },
    ],
  },
};
