// Per-page strings for github-webhook-tester (DE).
// Same structure as locales/en/github-webhook-tester.js. /humanizer pro angewendet,
// Duzen, kein Em-Dash. GitHub-Fakten am 2026-11-24 auf docs.github.com geprüft
// (validating-webhook-deliveries, webhook-events-and-payloads, creating-webhooks,
// redelivering-webhooks). Lizenz: « Quellcode unter SSPL-1.0 ».
module.exports = {
  slug: 'github-webhook-tester',
  track: 'github-webhook-tester',
  pageTitle: 'GitHub-Webhook-Tester: jede Zustellung, jede Signatur | Hook0',
  pageDescription:
    'Teste GitHub-Webhooks kostenlos und ohne Anmeldung. Richte einen Repository-Webhook auf eine öffentliche URL und lies Payload, X-GitHub-Event-Header und die X-Hub-Signature-256, die du prüfen musst.',
  keywords:
    'github webhook tester, github webhook testen, github webhook lokal testen, github webhook signatur prüfen, x-hub-signature-256, github webhook debuggen',
  faqHeading: 'Fragen zum Testen von GitHub-Webhooks',
  ui: {
    step: 'Schritt',
    related: 'Verwandte Seiten',
    tool: 'play.hook0.com öffnen',
    playground: 'Webhook-Tester',
    free: 'Webhook kostenlos',
  },
  hero: {
    eyebrow: 'GitHub-Webhook-Tester',
    h1Before: 'Teste GitHub-Webhooks',
    h1Accent: 'und prüfe jede Zustellung',
    subtitle:
      'Richte einen Repository- oder Organisations-Webhook auf eine öffentliche URL und lies im Browser den Payload, den Event-Typ <code>X-GitHub-Event</code> und den Header <code>X-Hub-Signature-256</code>. Ohne Anmeldung, ohne Installation.',
    ctaPrimary: 'Tester öffnen',
    ctaSecondary: 'So funktioniert der Tester',
    trust: 'Kostenlos, ohne Account. Funktioniert mit Repository- und Organisations-Webhooks.',
  },
  steps: {
    eyebrow: 'So funktioniert es',
    h2: 'Einen GitHub-Webhook in vier Schritten testen',
    intro:
      'play.hook0.com fängt die Zustellung für dich ab. Du liest den genauen Payload und die Header, lange bevor dein Handler fertig ist.',
    items: [
      {
        title: 'Hol dir eine öffentliche URL',
        body: 'Öffne <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">den Tester</a> für eine URL, die jeden POST annimmt. Keine Installation, kein eigener Server.',
      },
      {
        title: 'Trag sie im Repository ein',
        body: 'Öffne in deinem Repository Settings, Webhooks, Add webhook und füge die URL als Payload URL ein. Wähl die Events, die dich interessieren, und speichere.',
      },
      {
        title: 'Auslösen und prüfen',
        body: 'Führ die Aktion aus, etwa einen Push oder einen neuen Pull Request, und lies dann Raw Body sowie die Header <code>X-GitHub-Event</code>, <code>X-GitHub-Delivery</code> und <code>X-Hub-Signature-256</code>.',
      },
      {
        title: 'Beim Debuggen erneut zustellen',
        body: 'GitHub führt am Webhook eine Liste Recent Deliveries mit einem Redeliver-Button. So schickst du denselben Payload, höchstens 3 Tage alt, erneut, während du deinen Handler korrigierst.',
      },
    ],
  },
  signature: {
    eyebrow: 'Signatur',
    h2: 'Wie GitHub eine Webhook-Zustellung signiert',
    intro:
      'GitHub signiert die Zustellung mit einem Secret, das du am Webhook festlegst. So bestätigst du, dass die Anfrage wirklich von GitHub kommt. Bau den Header exakt nach, dann passt es.',
    facts: [
      { label: 'Signatur-Header', value: '<code>X-Hub-Signature-256</code>, ein Wert, der mit <code>sha256=</code> beginnt.' },
      { label: 'Algorithmus', value: 'HMAC-SHA256, hex-kodiert, berechnet über den Raw Body der Anfrage.' },
      { label: 'Alter Header', value: '<code>X-Hub-Signature</code> trägt eine ältere SHA-1-Signatur, nur noch zur Kompatibilität. Nimm die 256er-Variante.' },
      { label: 'Gemeinsames Secret', value: 'Das Secret, das du in den Webhook-Einstellungen eingetragen hast. Speichere es beim Anlegen. Wenn du es verlierst, setz in denselben Einstellungen ein neues.' },
      { label: 'Event und Zustellung', value: '<code>X-GitHub-Event</code> nennt das Event, <code>X-GitHub-Delivery</code> ist eine eindeutige GUID für dieses Event.' },
      { label: 'Zustellung wiederholen', value: 'Recent Deliveries, dann Redeliver, sendet einen Payload der letzten 3 Tage erneut.' },
    ],
    note: 'Lies Raw Body und den Wert von <code>X-Hub-Signature-256</code> im Tester und rechne den HMAC dann in deinem Code nach, um zu prüfen, dass beide übereinstimmen.',
    sample: {
      h3: 'Prüf deinen Code mit den Testwerten von GitHub',
      intro: 'Eine Node.js-Prüfung mit Vergleich in konstanter Zeit. Teste sie mit den Testwerten, die GitHub veröffentlicht, bevor du einen echten Webhook darauf zeigst.',
      code: "const crypto = require('node:crypto');\n\nfunction verifyGitHub(rawBody, signatureHeader, secret) {\n  const expected = 'sha256=' + crypto.createHmac('sha256', secret).update(rawBody).digest('hex');\n  const a = Buffer.from(expected);\n  const b = Buffer.from(signatureHeader || '');\n  return a.length === b.length && crypto.timingSafeEqual(a, b);\n}",
      test: 'Mit dem Secret <code>It\'s a Secret to Everybody</code> und dem Payload <code>Hello, World!</code> erwartet GitHub <code>sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17</code>. Gibt deine Funktion bei diesen Werten false zurück, liegt der Fehler in deinem Code, nicht in der Zustellung.',
    },
  },
  faq: {
    items: [
      {
        q: 'Wie teste ich einen GitHub-Webhook?',
        a: 'Öffne den Tester für eine öffentliche URL, trag sie unter Settings, Webhooks deines Repositorys als Payload URL ein und lös ein Event aus. Der Tester zeigt Body und Header genau so, wie GitHub sie gesendet hat, und GitHub führt eine Liste Recent Deliveries, aus der du 3 Tage lang erneut zustellen kannst.',
      },
      {
        q: 'Wie teste ich einen GitHub-Webhook lokal?',
        a: 'Installier die Hook0-CLI und starte <code>hook0 listen 3000</code>. Sie öffnet eine öffentliche URL auf play.hook0.com und leitet jede Anfrage an deinen lokalen Server auf Port 3000 weiter, ohne dass du einen Port auf deinem Rechner öffnest. Nimm diese URL als Payload URL.',
      },
      {
        q: 'Welcher Header enthält die Signatur eines GitHub-Webhooks?',
        a: '<code>X-Hub-Signature-256</code>, ein hex-kodierter HMAC-SHA256 des Raw Body mit dem Präfix <code>sha256=</code>. Der ältere Header <code>X-Hub-Signature</code> trägt einen SHA-1-Wert, den du ignorieren kannst.',
      },
      {
        q: 'Warum schlägt meine GitHub-Signaturprüfung fehl?',
        a: 'Meist, weil der Body vor dem Hashen geparst und neu kodiert wurde. GitHub signiert die rohen Bytes, also berechne den HMAC über genau den Payload, den du empfangen hast. Header und Body im Tester nebeneinander zeigen dir, was du signieren musst.',
      },
      {
        q: 'Ist der Webhook-Tester kostenlos?',
        a: 'Ja. <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">play.hook0.com</a> ist kostenlos und ohne Anmeldung. Wenn du eigene signierte Webhooks an deine Nutzer senden willst, hat Hook0 Cloud einen kostenlosen Tarif, und du kannst den Server selbst hosten, sein Quellcode steht unter SSPL-1.0.',
      },
      {
        q: 'Wie lange speichert der Tester meine Anfragen, und wer kann sie sehen?',
        a: 'Jede URL behält bis zu 1.000 Anfragen, die ältesten fliegen zuerst raus, und jede Anfrage wird nach 24 Stunden gelöscht. Es gibt keinen Account, also verbindet nichts die URL mit dir, und die Seite lädt kein Analyse-Skript. Wer die URL kennt, kann lesen, was sie empfangen hat. Pack deshalb keine echten Secrets in Test-Payloads.',
      },
    ],
  },
};
