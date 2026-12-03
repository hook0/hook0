// Per-page strings for stripe-webhook-tester (DE).
// Same structure as locales/en/stripe-webhook-tester.js. /humanizer pro angewendet,
// Duzen, kein Em-Dash. Stripe-Fakten am 2026-11-24 auf docs.stripe.com geprüft
// (webhooks, signatures, cli/listen, stripe-cli/triggers).
// Lizenz: « Quellcode unter SSPL-1.0 », nie « Open Source » allein.
module.exports = {
  slug: 'stripe-webhook-tester',
  track: 'stripe-webhook-tester',
  pageTitle: 'Stripe-Webhook-Tester: die Signatur, Header für Header | Hook0',
  pageDescription:
    'Teste Stripe-Webhooks kostenlos und ohne Anmeldung. Richte einen Stripe-Endpoint auf eine öffentliche URL und lies den Raw Body und den Stripe-Signature-Header, damit deine whsec_-Prüfung stimmt.',
  keywords:
    'stripe webhook tester, stripe webhook testen, stripe webhook test, stripe webhook signatur prüfen, stripe-signature, stripe listen',
  faqHeading: 'Fragen zum Testen von Stripe-Webhooks',
  ui: {
    step: 'Schritt',
    related: 'Verwandte Seiten',
    tool: 'play.hook0.com öffnen',
    playground: 'Webhook-Tester',
    free: 'Webhook kostenlos',
  },
  hero: {
    eyebrow: 'Stripe-Webhook-Tester',
    h1Before: 'Teste Stripe-Webhooks',
    h1Accent: 'und lies jedes Byte, das Stripe sendet',
    subtitle:
      'Richte einen Stripe-Endpoint auf eine öffentliche URL und prüfe den Raw Body und den <code>Stripe-Signature</code>-Header im Browser. Ohne Anmeldung, ohne Installation. Der schnellste Weg zu sehen, warum eine Signaturprüfung klappt oder scheitert.',
    ctaPrimary: 'Tester öffnen',
    ctaSecondary: 'So funktioniert der Tester',
    trust: 'Kostenlos, ohne Account. Funktioniert mit Events im Testmodus und im Livemodus.',
  },
  steps: {
    eyebrow: 'So funktioniert es',
    h2: 'Einen Stripe-Webhook in vier Schritten testen',
    intro:
      'play.hook0.com nimmt das Event für dich an. Du siehst, was Stripe wirklich gesendet hat, bevor du eine Zeile Prüfcode schreibst.',
    items: [
      {
        title: 'Hol dir eine öffentliche URL',
        body: 'Öffne <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">den Tester</a>. Er gibt dir eine URL, die jeden HTTP-POST annimmt. Nichts zu installieren.',
      },
      {
        title: 'Richte Stripe darauf aus',
        body: 'Trag die URL im Stripe-Dashboard als Endpoint ein oder leite mit <code>stripe listen --forward-to</code> dorthin weiter. Dann löst du ein Event aus, mit <code>stripe trigger payment_intent.succeeded</code>.',
      },
      {
        title: 'Lies die rohe Zustellung',
        body: 'Du siehst den genauen Body, den Stripe gepostet hat, und alle Header, darunter <code>Stripe-Signature</code> mit dem Timestamp <code>t=</code> und der Signatur <code>v1=</code>.',
      },
      {
        title: 'Korrigiere deine Prüfung',
        body: 'Kopiere Raw Body und Signatur in deinen Handler und prüfe, dass der HMAC übereinstimmt, bevor du in Produktion gehst.',
      },
    ],
  },
  signature: {
    eyebrow: 'Signatur',
    h2: 'Was der Stripe-Signature-Header wirklich enthält',
    intro:
      'Stripe signiert jedes Event, damit du beweisen kannst, dass es von Stripe kommt und nicht wiederholt wurde. Ein falsch zusammengesetzter signierter String ist der übliche Grund für eine fehlgeschlagene Prüfung. Das hier musst du genau nachbauen.',
    facts: [
      { label: 'Signatur-Header', value: '<code>Stripe-Signature</code>, mit einem Timestamp <code>t=</code> und einer Signatur <code>v1=</code>.' },
      { label: 'Algorithmus', value: 'HMAC mit SHA-256.' },
      { label: 'Was signiert wird', value: 'Der Timestamp, ein Punkt, dann der Raw Body der Anfrage: <code>t + "." + payload</code>. Signiere die rohen Bytes, nie ein neu serialisiertes Objekt.' },
      { label: 'Signing Secret', value: 'Das Secret deines Endpoints, mit dem Präfix <code>whsec_</code>. Ein Endpoint, der Test- und Live-Events empfängt, hat für beide ein eigenes Secret.' },
      { label: 'Replay-Fenster', value: 'Die Stripe-Bibliotheken lehnen standardmäßig einen Timestamp ab, der älter als fünf Minuten ist. Lass diese Prüfung an.' },
      { label: 'Test-Events senden', value: '<code>stripe trigger</code>, <code>stripe listen --forward-to</code> oder ein neues Objekt im Dashboard.' },
    ],
    note: 'Der Tester zeigt Raw Body und <code>Stripe-Signature</code>-Wert nebeneinander. Mehr brauchst du nicht, um den HMAC lokal nachzurechnen.',
  },
  faq: {
    items: [
      {
        q: 'Wie teste ich einen Stripe-Webhook?',
        a: 'Öffne den Tester für eine öffentliche URL, trag sie im Stripe-Dashboard als Endpoint ein oder leite mit <code>stripe listen</code> dorthin weiter, dann sende ein Event mit <code>stripe trigger</code>. Der Tester zeigt Raw Body und Header, die Stripe gepostet hat.',
      },
      {
        q: 'Wo finde ich das Signing Secret meines Stripe-Webhooks?',
        a: 'Öffne im Stripe-Dashboard den Endpoint in Workbench und klick, um sein Signing Secret anzuzeigen. Es beginnt mit <code>whsec_</code>. Wenn du <code>stripe listen</code> startest, gibt die CLI ein eigenes Secret für die lokale Weiterleitung aus.',
      },
      {
        q: 'Warum schlägt meine Stripe-Signaturprüfung fehl?',
        a: 'Fast immer, weil der signierte Payload nicht Byte für Byte übereinstimmt. Stripe signiert <code>timestamp + "." + Raw Body</code>. Prüf also die rohen Bytes der Anfrage, nie ein geparstes und neu serialisiertes Objekt. Der genaue Body und der <code>Stripe-Signature</code>-Header im Tester zeigen dir, was du nachbauen musst.',
      },
      {
        q: 'Kann ich Stripe-Webhooks ohne eigenen Server testen?',
        a: 'Ja, zumindest um Zustellungen anzusehen. Der Tester gibt dir eine öffentliche URL, die Events im Browser empfängt, ohne dass du localhost freigeben musst. Zum Senden von Events brauchst du trotzdem einen Stripe-Account, und der Testmodus ist kostenlos.',
      },
      {
        q: 'Ist der Webhook-Tester kostenlos?',
        a: 'Ja. <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">play.hook0.com</a> ist kostenlos und ohne Anmeldung. Wenn du eigene signierte Webhooks in Produktion senden willst, hat Hook0 Cloud einen kostenlosen Tarif, und du kannst den Server selbst hosten, sein Quellcode steht unter SSPL-1.0.',
      },
      {
        q: 'Wie lange speichert der Tester meine Anfragen, und wer kann sie sehen?',
        a: 'Jede URL behält bis zu 1.000 Anfragen, die ältesten fliegen zuerst raus, und jede Anfrage wird nach 24 Stunden gelöscht. Es gibt keinen Account, also verbindet nichts die URL mit dir, und die Seite lädt kein Analyse-Skript. Wer die URL kennt, kann lesen, was sie empfangen hat. Pack deshalb keine echten Secrets in Test-Payloads.',
      },
    ],
  },
};
