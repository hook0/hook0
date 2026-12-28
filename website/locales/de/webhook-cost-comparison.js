// Per-page strings for webhook-cost-comparison (DE).
// /humanizer pro angewendet. Duzen. Kein Em-Dash, kein Middle-Dot.
// Hook0 = « Open Source (SSPL-1.0) », nie « Open Source » allein.
// Hook0-Zahlen geprüft gegen locales/en/pricing.js + src/includes/_pricing.ejs.
// Zahlen der Wettbewerber am 2026-12-24 auf ihren öffentlichen Preisseiten abgerufen
// (Convoy-Cloud-Limits: 2026-10-15; die Seite zeigt nur noch den Einstiegspreis Pro mit 99 $).
// Ein Preis, der auf keiner öffentlichen Seite steht, bleibt aus der Tabelle: die Zelle sagt es.
module.exports = {
  pageTitle: 'Webhook-Preisvergleich 2026: Svix, Hookdeck, Hook0, Convoy',
  pageDescription: 'Monatskosten von Svix, Hookdeck, Hook0, Convoy, Hookbase, Webhook Relay und QStash bei 1M, 5M und 10M Events, Gratis-Tarife, versteckte Kosten. Stand Dez. 2026.',
  pageModified: '2026-12-24',
  breadcrumb: 'Webhook-Kostenvergleich',
  track: 'de-webhook-kostenvergleich',
  tldr: {
    h2: 'Was kostet ein Webhook-Service bei 1, 5 oder 10 Millionen Events pro Monat?',
    body: "Nach den öffentlichen Preisen vom 24. Dezember 2026, bei 1M, 5M und 10M Events pro Monat: Hook0 Pro kostet 190 €, rund 390 € und rund 890 €; Svix Basic rund 115 $, 515 $ und 1.015 $; Hookdeck Outpost 9,50 $, 49,50 $ und 99,50 $ im Starter-Tarif, der nur in den USA gehostet wird; Upstash QStash 10 $, 50 $ und 100 $ nach Verbrauch; Webhook Relay 53,99 $, 151,99 $ und 251,99 $ bei jährlicher Abrechnung; Convoy Cloud Pro pauschal 99 $, solange der Traffic unter 25 Events pro Sekunde bleibt; Hookbase 79 $ und 229 $, ohne öffentlichen Preis bei 10M, weil sein Ausgabenlimit bei 237 $ endet. Outpost und QStash sind pro Event am günstigsten. Hook0 ist die Option mit EU-Datenresidenz in jedem Tarif und einem Open-Source-Server (SSPL-1.0), den du kostenlos selbst hosten kannst. Aufbewahrung, Plätze, Durchsatzgrenzen und das Verhalten über dem Kontingent verschieben die echte Summe; die Tabelle der versteckten Kosten unten zeigt, wo.",
  },
  hero: {
    titleBefore: 'Webhook-Kostenvergleich:',
    titleAccent: 'was du 2026 wirklich zahlst',
    subtitle: 'Sieben Webhook-Services, sieben Abrechnungsmodelle. Hier stehen die öffentlichen Preise von Hook0, Svix, Hookdeck (Outpost und Event Gateway), Convoy, Hookbase, Webhook Relay und Upstash QStash auf denselben Volumen, von 100.000 bis 10 Millionen Events pro Monat, mit den Sternchen, die Preisseiten gern weglassen.',
    ctaPrimary: 'Kostenlos starten',
    ctaSecondary: 'Hook0-Preise ansehen',
    microcopy: '100 Events/Tag kostenlos. Ohne Kreditkarte. Open Source (SSPL-1.0).',
  },
  socialProof: true,
  costTable: {
    h2: 'Monatspreis nach Event-Volumen',
    subtitle: 'Nur verwaltete Cloud-Tarife, öffentliche Preise vom 24. Dezember 2026. Hookdeck Event Gateway empfängt Webhooks, statt sie zu senden, und QStash ist eine gehostete Message Queue; beide stehen hier, weil Teams sie beim Preis vergleichen. Self-Hosting folgt weiter unten.',
    caption: 'Monatspreis jedes verwalteten Webhook-Services bei 100k, 1M, 5M und 10M Events pro Monat, mit seiner Option für EU-Datenresidenz.',
    headers: {
      provider: 'Service',
      volumes: ['100k Events/Monat', '1M Events/Monat', '5M Events/Monat', '10M Events/Monat'],
      eu: 'EU-Datenresidenz (Einstiegspreis)',
    },
    rows: [
      {
        provider: 'Hook0 Cloud¹',
        highlight: true,
        cells: ['59 € (Startup)', '190 € (Pro)', '≈ 390 € (Pro + Mehrverbrauch)', '≈ 890 € (Pro + Mehrverbrauch)'],
        eu: 'In jedem Tarif enthalten, auch im kostenlosen. Datenebene in Frankreich gehostet (Clever Cloud).⁸',
      },
      {
        provider: 'Svix Basic²',
        highlight: false,
        cells: ['≈ 25 $', '≈ 115 $', '≈ 515 $', '≈ 1.015 $'],
        eu: 'Isolierte Regionen für Datenresidenz (US, EU) in jedem Tarif gelistet; der EWR-DPA beginnt bei Professional. Svix ist ein in den USA eingetragenes Unternehmen.',
      },
      {
        provider: 'Svix Professional³',
        highlight: false,
        cells: ['≈ 495 $', '≈ 585 $', '≈ 985 $', '≈ 1.485 $'],
        eu: 'Ab 490 $/Monat: EWR-DPA enthalten, EU unter den dokumentierten Regionen.',
      },
      {
        provider: 'Hookdeck Outpost (verwaltet)⁴',
        highlight: false,
        cells: ['0,50 $', '9,50 $', '49,50 $', '99,50 $'],
        eu: 'Starter läuft nur in den USA. EU- und Asien-Regionen beginnen bei Growth: 499 $/Monat plus 10 $ pro Million Events.',
      },
      {
        provider: 'Hookdeck Event Gateway (eingehend, Team)⁵',
        highlight: false,
        cells: ['41,70 $', '68,70 $', '188,70 $', '288,70 $'],
        eu: 'Keine Region auf der Preisseite angegeben. Hookdeck ist ein kanadisches Unternehmen.',
      },
      {
        provider: 'Convoy Cloud⁶',
        highlight: false,
        cells: ['99 $ (Pro)', '99 $ (Pro)', '99 $ (Pro)', '99 $ (Pro)'],
        eu: 'EU-Region bei der Anmeldung wählbar, bei Pro und Premium. Die Firmenadresse von Convoy liegt in San Francisco.',
      },
      {
        provider: 'Hookbase⁷',
        highlight: false,
        cells: ['29 $ (Pro)', '79 $ (Pro oder Business)', '229 $ (Business)', 'Kein öffentlicher Preis (über dem Limit von 237 $)'],
        eu: 'Keine Region auf der Preisseite angegeben.',
      },
      {
        provider: 'Webhook Relay (ausgehend)⁹',
        highlight: false,
        cells: ['8,99 $ (Basic)', '53,99 $ (Basic + 9 Pakete)', '151,99 $ (Business + 4 Pakete)', '251,99 $ (Business + 9 Pakete)'],
        eu: 'Keine Region auf der Preisseite angegeben.',
      },
      {
        provider: 'Upstash QStash¹⁰',
        highlight: false,
        cells: ['1 $', '10 $', '50 $', '100 $'],
        eu: 'Keine Region auf der Preisseite angegeben.',
      },
    ],
    footnotes: [
      '¹ Die Hook0-Kontingente gelten pro Tag; die Zahlen setzen gleichmäßig über einen 30-Tage-Monat verteilte Events voraus. Startup (59 €/Monat) deckt bis zu 30.000 Events/Tag ab, danach 0,003 €/Event. Pro (190 €/Monat, oder 1.824 €/Jahr mit 20 % Jahresrabatt) deckt bis zu 100.000 Events/Tag ab, danach 0,0001 €/Event. Subscriptions und Wiederholungsversuche sind kostenlos, und Mehrverbrauch blockiert die Zustellung nie.',
      '² Svix Free endet bei 50.000 Nachrichten pro Monat, ohne bezahlten Mehrverbrauch und mit einem Limit von 50 Nachrichten/s; deshalb steht er hier ohne Preis. Basic startet bei 20 $/Monat mit 50.000 enthaltenen Nachrichten, danach 0,0001 $ pro Nachricht, mit einem Limit von 200 Nachrichten/s und bis zu 30 Tagen Payload-Aufbewahrung. Wiederholungen und von Svix gefilterte Nachrichten sind kostenlos; jeder 64-KiB-Block Payload zählt als eine Nachricht.',
      '³ Svix Professional startet bei 490 $/Monat mit 50.000 enthaltenen Nachrichten, danach 0,0001 $/Nachricht, mit 800 Nachrichten/s und bis zu 90 Tagen Aufbewahrung. SOC 2 Type II und der EWR-DPA beginnen mit diesem Tarif. Mengenrabatte gibt es auf Anfrage, die Zahlen bei 5M und 10M sind also Obergrenzen.',
      '⁴ Hookdeck Outpost verwaltet, Starter-Tarif: die ersten 50.000 Events jedes Monats sind kostenlos, danach 10 $ pro Million, ohne Grundgebühr und mit 7 Tagen Aufbewahrung. Wiederholungen werden nicht berechnet; ein Event zählt einmal pro Ziel, an das es zugestellt wird. SSO, RBAC und die EU-Region beginnen bei Growth, für 499 $/Monat plus dieselben 10 $ pro Million.',
      '⁵ Hookdeck Event Gateway ist das eingehende Produkt, das Webhooks von Drittanbietern empfängt, puffert und weiterleitet. Developer ist bis 10.000 Events pro Monat kostenlos, mit 3 Tagen Aufbewahrung; darüber wird das Dashboard bis zum nächsten Abrechnungszeitraum gesperrt. Team startet bei 39 $/Monat mit 10.000 enthaltenen Events, danach 3,00 $ pro 100k Events bis 5M und 2,00 $ pro 100k von 5M bis 10M. Growth nutzt denselben Zähler ab 499 $/Monat. Wiederholungen sind enthalten, ebenso 5 Events/s pro Ziel (mehr ab 3,00 $ pro zusätzlichem Event/s und Monat), und verworfene Anfragen über 100.000 kosten 2,50 $ pro Million.',
      '⁶ Convoy Cloud ist ein Pauschalpreis nach Durchsatz, ohne Abrechnung pro Event. Pro kostet 99 $/Monat (Preisseite, 24. Dezember 2026). Stand 15. Oktober 2026 deckt Pro bis zu 25 Events pro Sekunde mit 7 Tagen Aufbewahrung ab, und Premium kostet 499 $/Monat mit individuellen Limits; die aktuelle Seite zeigt diese Limits nicht mehr. 25 Events pro Sekunde reichen für 10M Events pro Monat nur bei gleichmäßigem Traffic; stoßweiser Traffic kann Premium erfordern. Nach der 14-tägigen Cloud-Testphase (1 Projekt, 100 Events/Tag) bleibt nichts kostenlos. Selbst gehostet: Community ist kostenlos, der Premium-Funktionsumfang kostet pauschal 999 $/Monat als Lizenz, Infrastruktur nicht inbegriffen.',
      '⁷ Hookbase verarbeitet eingehende und ausgehende Webhooks. Jede Zelle zeigt den günstigsten Tarif für dieses Volumen: Pro kostet 29 $/Monat mit 500.000 Events, danach 0,10 $ pro 1.000; Business 79 $/Monat mit 2M Events, danach 0,05 $ pro 1.000. Starter kostet 7 $/Monat für 25.000 Events, danach 0,50 $ pro 1.000. Jeder bezahlte Tarif hat ein Ausgabenlimit vom 3-Fachen des Grundpreises (237 $ bei Business); am Limit werden neue Events bis zum monatlichen Reset abgelehnt, und Business-Kunden wenden sich an Hookbase, um weiterzugehen. 10M Events würden zum angegebenen Mehrverbrauchspreis 479 $ kosten, also über diesem Limit. Der kostenlose Tarif lehnt neue Webhooks über 1.000 Events ab.',
      '⁸ Die Hook0-Datenebene (API und Datenbank) läuft bei Clever Cloud in Frankreich, betrieben von einem französischen Unternehmen. Cloudflare (USA) dient als CDN und ist in unserem DPA aufgeführt.',
      '⁹ Ausgehende Webhooks von Webhook Relay, Monatspreise bei jährlicher Abrechnung, wie auf seiner Preisseite angezeigt (Basic 107,88 $/Jahr). Eine Nachricht ist eine angenommene Veröffentlichung, und weder das Verteilen an mehrere Endpoints noch Wiederholungen zählen erneut. Basic (8,99 $) enthält 100k Nachrichten, Business (71,99 $) 1M, Pro (224,99 $) 5M. Zusätzliche Nachrichtenpakete kosten 5 $ pro 100k bei Basic, 20 $ pro 1M bei Business und 50 $ pro 5M bei Pro. Jede Zelle zeigt die günstigste Kombination. Ohne Paket wird das Veröffentlichen über dem Kontingent bis zum nächsten Abrechnungszeitraum mit HTTP 429 abgelehnt.',
      '¹⁰ Upstash QStash ist eine gehostete HTTP-Message-Queue mit Wiederholungen und Dead Letter Queue. Pay as You Go kostet 1 $ pro 100.000 Nachrichten, mit 7 Tagen Logs. Der kostenlose Tarif deckt 1.000 Nachrichten pro Tag ab. Die Fixed-Tarife kosten 180 $/Monat für 1M Nachrichten pro Tag und 420 $/Monat für 10M pro Tag und lohnen sich erst ab etwa 18M Nachrichten pro Monat.',
    ],
    pricesChecked: 'Preise am 24. Dezember 2026 auf den öffentlichen Preisseiten abgerufen, außer den Convoy-Cloud-Limits, abgerufen am 15. Oktober 2026. Requeue und HostedHooks veröffentlichten an diesem Tag keinen lesbaren Preis und fehlen deshalb. Eine Zahl ist veraltet? Sag es uns, wir korrigieren sie.',
  },
  hiddenCosts: {
    h2: 'Versteckte Kosten: Aufbewahrung, Plätze, Durchsatz und was über dem Kontingent passiert',
    subtitle: 'Der angezeigte Preis deckt die Events ab. Diese Zeilen entscheiden über den Rest der Rechnung. Stand 24. Dezember 2026, von jeder Preisseite; « nicht angegeben » heißt, dass die Seite es nicht sagt.',
    caption: 'Aufbewahrung, Team-Plätze, Verhalten über dem enthaltenen Volumen, Durchsatzgrenzen sowie Payload- oder Egress-Gebühren für jeden Webhook-Service.',
    headers: {
      provider: 'Service',
      retention: 'Aufbewahrung',
      seats: 'Team-Plätze',
      overLimit: 'Über dem enthaltenen Volumen',
      throughput: 'Durchsatz',
      extras: 'Payload-Größe, Egress und Zusatzoptionen',
    },
    rows: [
      {
        provider: 'Hook0 Cloud',
        highlight: true,
        cells: [
          '7 Tage (Developer), 14 Tage (Startup), 30 Tage (Pro); längere Aufbewahrung auf Anfrage',
          '1 (Developer), 25 (Startup), unbegrenzt (Pro)',
          'Der kostenlose Tarif antwortet mit HTTP 429; bezahlte Tarife rechnen Mehrverbrauch pro Event ab und blockieren die Zustellung nie',
          'Kein Ratenlimit auf der Preisseite',
          'Keine Egress- oder Payload-Gebühr; statische Quell-IPs auf Anfrage (Pro)',
        ],
      },
      {
        provider: 'Svix',
        highlight: false,
        cells: [
          '7 Tage (Free), 30 Tage (Basic), 90 Tage (Professional)',
          'Unbegrenzt in jedem Tarif',
          'Free hat keinen bezahlten Mehrverbrauch; bezahlte Tarife berechnen 0,0001 $ pro Nachricht',
          '50 Nachrichten/s (Free), 200 Nachrichten/s (Basic), 800 Nachrichten/s (Professional)',
          'Jeder 64-KiB-Block Payload zählt als eine Nachricht; SOC-2-Bericht und EWR-DPA ab 490 $/Monat',
        ],
      },
      {
        provider: 'Hookdeck Outpost',
        highlight: false,
        cells: [
          '7 Tage (Starter), 30 Tage (Growth)',
          'Unbegrenzt',
          'Abgerechnet mit 10 $ pro Million Events',
          'Nicht angegeben',
          'SSO, RBAC und EU- oder Asien-Regionen brauchen Growth (499 $/Monat)',
        ],
      },
      {
        provider: 'Hookdeck Event Gateway',
        highlight: false,
        cells: [
          '3 Tage (Developer), 7 Tage (Team), 30 Tage (Growth)',
          '1 (Developer), unbegrenzt (bezahlt)',
          'Developer sperrt das Dashboard über 10.000 Events; bezahlte Tarife rechnen pro 100k ab',
          '5 Events/s pro Ziel, mehr ab 3,00 $ pro Event/s und Monat',
          'Verworfene Anfragen über 100.000: 2,50 $ pro Million; SSO ab 499 $/Monat',
        ],
      },
      {
        provider: 'Convoy Cloud',
        highlight: false,
        cells: [
          '7 Tage bei Pro (Stand 15. Oktober 2026)',
          'Nicht angegeben',
          'Pauschalpreis; kein Mehrverbrauch pro Event',
          '25 Events/s bei Pro (Stand 15. Oktober 2026); Premium für mehr',
          'Nicht angegeben',
        ],
      },
      {
        provider: 'Hookbase',
        highlight: false,
        cells: [
          '3 Tage (Free), 7 Tage (Starter), 30 Tage (Pro), 90 Tage (Business)',
          'Nicht angegeben',
          'Mehrverbrauch wird bis zu einem Limit vom 3-Fachen des Grundpreises berechnet, danach werden neue Events abgelehnt',
          'Nicht angegeben',
          'Feldverschlüsselung in der Funktionstabelle; SSO bei Business',
        ],
      },
      {
        provider: 'Webhook Relay',
        highlight: false,
        cells: [
          'Dauer nicht angegeben (« long log retention » bei Business)',
          '0 (Free, Basic), 5 (Business), 10 (Pro)',
          'HTTP 429 über dem Nachrichtenkontingent, außer du kaufst ein Paket',
          'Nicht angegeben',
          'Preise bei jährlicher Abrechnung angezeigt; Tunnel in bezahlten Tarifen enthalten',
        ],
      },
      {
        provider: 'Upstash QStash',
        highlight: false,
        cells: [
          'Logs: 3 Tage (Free), 7 Tage (Pay as You Go), 14 Tage (Fixed)',
          'Nicht angegeben',
          'Pay as You Go berechnet jede Nachricht; Free endet bei 1.000 pro Tag',
          'Nicht angegeben',
          'Maximale Nachrichtengröße 1 MB bis 50 MB je nach Tarif; Verschlüsselung im Ruhezustand ist Teil eines Prod Pack für 200 $/Monat',
        ],
      },
    ],
  },
  freeTiers: {
    h2: 'Welche Webhook-Services haben einen kostenlosen Tarif?',
    intro: 'Kurze Antworten, Stand 24. Dezember 2026.',
    items: [
      { name: 'Hook0', answer: 'Ja. Developer ist dauerhaft kostenlos: 100 Events pro Tag, 1 Entwickler, 7 Tage Aufbewahrung, ohne Kreditkarte. Events über dem Tageskontingent erhalten HTTP 429.' },
      { name: 'Svix', answer: 'Ja. Free deckt 50.000 Nachrichten pro Monat bei 50 Nachrichten/s mit 7 Tagen Aufbewahrung ab, ohne bezahlten Mehrverbrauch.' },
      { name: 'Hookdeck Event Gateway', answer: 'Ja. Developer kostet 0 $ für 10.000 Events pro Monat, 3 Tage Aufbewahrung und 1 Nutzer. Über 10.000 Events wird das Dashboard bis zum nächsten Abrechnungszeitraum gesperrt.' },
      { name: 'Hookdeck Outpost', answer: 'Faktisch ja. Die ersten 50.000 Events jedes Monats sind bei Starter kostenlos, danach 10 $ pro Million, nur in der US-Region.' },
      { name: 'Convoy', answer: 'Kein kostenloser Cloud-Tarif: Cloud beginnt mit einer 14-tägigen Testphase (1 Projekt, 100 Events pro Tag). Die selbst gehostete Community Edition ist kostenlos.' },
      { name: 'Hookbase', answer: 'Ja. Free deckt 1.000 Events pro Monat mit 3 Tagen Aufbewahrung ab. Darüber werden neue Webhooks abgelehnt.' },
      { name: 'Webhook Relay', answer: 'Ja. Free enthält 50.000 ausgehende Nachrichten pro Monat für bis zu 50 Kunden, plus 150 eingehende Webhooks. Über dem Kontingent antwortet das Veröffentlichen mit HTTP 429.' },
      { name: 'Upstash QStash', answer: 'Ja. Free deckt 1.000 Nachrichten pro Tag mit 3 Tagen Logs ab.' },
    ],
  },
  methodology: {
    h2: 'So liest du diese Tabelle',
    items: [
      'Nur verwaltete Cloud-Tarife. Self-Hosting (Lizenzen plus Infrastruktur) vergleicht der nächste Abschnitt.',
      'Währungen wie veröffentlicht: Euro für Hook0, Dollar für die anderen. Keine Umrechnung.',
      'Hook0 rechnet pro Event statt pro Zustellung ab, ein Event an mehrere Subscriptions zählt also einmal, Wiederholungen inklusive. Svix rechnet pro Nachricht ab, Hookdeck Outpost pro Event und Ziel, Hookdeck Event Gateway pro Event in Staffelstufen, Convoy Cloud pauschal pro Durchsatzstufe, Hookbase einen Monatstarif plus Mehrverbrauch pro 1.000 Events, Webhook Relay einen Tarif plus Nachrichtenpakete, QStash pro Nachricht.',
      'Jede Zelle zeigt die günstigste veröffentlichte Kombination für dieses Volumen. Ein Preis, der auf keiner öffentlichen Seite steht, bleibt aus der Tabelle.',
      'Der angezeigte Preis ist nicht die TCO, denn Aufbewahrung, Durchsatz, EU-Datenresidenz, Support und Compliance unterscheiden sich stark zwischen den Tarifen. Die Tabelle der versteckten Kosten und die Fußnoten nennen die Einschränkungen.',
    ],
  },
  selfHost: {
    h2: 'TCO beim Self-Hosting: die Lizenz ist kostenlos, der Betrieb nicht',
    intro: 'Hook0, Svix, Hookdeck Outpost und Convoy laufen alle auf deiner eigenen Infrastruktur. Der Unterschied liegt in der Lizenzzeile; alles andere kostet gleich viel.',
    cards: [
      {
        title: 'Hook0 (SSPL-1.0)',
        body: 'Open Source (SSPL-1.0): der vollständige Server ist veröffentlicht, nichts wird für eine Enterprise-Stufe zurückgehalten. Lizenzkosten 0 €. Läuft auf Docker Compose oder Kubernetes mit PostgreSQL.',
      },
      {
        title: 'Svix (MIT, Open Core)',
        body: 'Der Kern-Server steht unter MIT, mehrere Enterprise-Funktionen bleiben aber Closed Source, und unterstütztes On-Prem-Deployment gehört zum Enterprise-Tarif. Lizenzkosten 0 $ für den Kern.',
      },
      {
        title: 'Hookdeck Outpost (Apache 2.0)',
        body: 'Outpost steht unter Apache 2.0 ohne privaten Fork, der selbst gehostete Code entspricht also dem verwalteten. Lizenzkosten 0 $. Der verwaltete Dienst ergänzt Serverless-Skalierung, SOC 2, SSO, RBAC und Support.',
      },
      {
        title: 'Convoy (Elastic License v2)',
        body: 'Source-available: die Lizenz verbietet, Convoy als verwalteten Dienst anzubieten. Community ist kostenlos; der Premium-Funktionsumfang (JS-Transformationen, RBAC, White-Label-Portal) kostet 999 $/Monat als Lizenz.',
      },
    ],
    opsCard: {
      title: 'Die Rechnung, die niemand auf seine Preisseite schreibt',
      body: 'Egal welche Lizenz, Self-Hosting kostet ungefähr gleich viel: Compute für API und Worker, ein produktives PostgreSQL (plus Queues oder Redis je nach Produkt), Monitoring, Backups, Sicherheitspatches, Versions-Upgrades und eine Rufbereitschaft. Diesen Posten ist egal, welches Logo auf dem Repository steht. Vergleiche Lizenzen und Funktionen, dann rechne den Betrieb ehrlich: er übersteigt schnell ein Abo für 59 € oder 490 $.',
      close: 'Deshalb veröffentlicht Hook0 beides: Hook0 Cloud, wenn du den Betrieb inklusive willst, Self-Hosting, wenn du das Plattform-Team dafür hast.',
    },
  },
  faq: {
    h2: 'Fragen zu Webhook-Kosten',
    items: [
      {
        q: 'Was kostet Hook0?',
        a: 'Hook0 Cloud hat einen kostenlosen Developer-Tarif: 100 Events/Tag, ohne Kreditkarte. Startup kostet 59 €/Monat für bis zu 30.000 Events/Tag, danach 0,003 €/Event. Pro kostet 190 €/Monat für bis zu 100.000 Events/Tag, danach 0,0001 €/Event, oder 1.824 €/Jahr mit 20 % Jahresrabatt. Enterprise ist individuell. Den Open-Source-Code (SSPL-1.0) selbst zu hosten ist kostenlos.',
      },
      {
        q: 'Was kostet ein Webhook-Service bei 1 Million Events pro Monat?',
        a: 'Bei 1M Events/Monat nach den öffentlichen Preisen vom 24. Dezember 2026: Hook0 Pro kostet 190 €, Svix Basic rund 115 $ (Professional rund 585 $), Hookdeck Outpost verwaltet 9,50 $, das eingehende Event Gateway von Hookdeck 68,70 $ bei Team, Convoy Cloud Pro pauschal 99 $, Hookbase 79 $, Webhook Relay 53,99 $ bei jährlicher Abrechnung und Upstash QStash 10 $. Selbst gehostet ist Convoy Community kostenlos, und seine Premium-Lizenz kostet 999 $/Monat. Der Preis pro Event ist nur ein Teil der Rechnung: Aufbewahrung, Durchsatz, EU-Datenresidenz, Support und Compliance unterscheiden sich stark zwischen diesen Tarifen.',
      },
      {
        q: 'Was kostet ein Webhook-Service bei 5 oder 10 Millionen Events pro Monat?',
        a: 'Nach den öffentlichen Preisen vom 24. Dezember 2026, bei 5M Events pro Monat: Hook0 Pro kostet rund 390 €, Svix Basic rund 515 $ (Professional rund 985 $), Hookdeck Outpost 49,50 $, Hookdeck Event Gateway Team 188,70 $, Convoy Cloud Pro 99 $, Hookbase Business 229 $, Webhook Relay 151,99 $ und QStash 50 $. Bei 10M: Hook0 rund 890 €, Svix Basic rund 1.015 $ (Professional rund 1.485 $), Outpost 99,50 $, Event Gateway 288,70 $, Convoy 99 $, Webhook Relay 251,99 $ und QStash 100 $. Hookbase veröffentlicht keinen Preis bei 10M: sein Business-Ausgabenlimit endet bei 237 $. Der Pauschalpreis von Convoy gilt nur unter 25 Events pro Sekunde; 10M Events pro Monat, gleichmäßig verteilt, sind etwa 3,9 pro Sekunde, also zählen Lastspitzen mehr als die Monatssumme. Die Outpost-Zahl gilt für den Starter-Tarif, der nur in den USA läuft; seine EU-Region beginnt bei 499 $/Monat mit Growth.',
      },
      {
        q: 'Was kostet ein Webhook-Service über 10 Millionen Events pro Monat?',
        a: 'Bei 2 Millionen Events pro Tag (etwa 60M pro Monat), nach Listenpreisen vom 24. Dezember 2026: Hook0 Pro kostet rund 5.890 €, Svix Basic rund 6.015 $, Hookdeck Outpost 599,50 $, Hookdeck Event Gateway Team 688,70 $ plus bezahlten Durchsatz über 5 Events/s pro Ziel, Webhook Relay 774,99 $ bei jährlicher Abrechnung und Upstash QStash 420 $ im Fixed-Tarif für 10M pro Tag. Bei 10.000 Events pro Minute (etwa 432M pro Monat): Hook0 Pro rund 43.090 €, Svix Basic rund 43.215 $, Outpost 4.319,50 $, Event Gateway 2.898,70 $ plus Durchsatz, Webhook Relay 4.524,99 $ und QStash rund 4.320 $ nach Verbrauch. Hookbase und Convoy veröffentlichen keine Preise für diese Volumen. In dieser Größenordnung verkauft jeder Anbieter, Hook0 eingeschlossen, einen Enterprise-Tarif mit Mengenpreis: diese Zahlen sind Obergrenzen, frag nach einem Angebot.',
      },
      {
        q: 'Mit welchen versteckten Kosten sollte ich bei einem Webhook-Service rechnen?',
        a: 'Sechs Posten tauchen im angezeigten Preis selten auf. Mehrverbrauch: über dem enthaltenen Volumen zahlst du pro Event, und manche Tarife lehnen zusätzliche Events ab, statt sie zu berechnen (der Developer-Tarif von Hook0 antwortet mit HTTP 429, Webhook Relay ohne Nachrichtenpaket ebenfalls mit HTTP 429, Hookbase lehnt Events bei einem Ausgabenlimit vom 3-Fachen des Grundpreises ab; die bezahlten Hook0-Tarife rechnen Mehrverbrauch ab und blockieren die Zustellung nie). Aufbewahrung: die Log-Historie wächst mit dem Tarif, von 3 Tagen bei manchen kostenlosen Tarifen bis zu 30 oder 90 Tagen bei bezahlten. Plätze: Hook0 Startup enthält 25 Entwickler und Webhook Relay Business 5 Team-Mitglieder, während Svix und Hookdeck unbegrenzte Mitglieder angeben. Durchsatzgrenzen: Svix Free ist auf 50 Nachrichten pro Sekunde begrenzt, und Hookdeck Event Gateway enthält 5 Events pro Sekunde pro Ziel. Payload-Größe: Svix zählt jeden 64-KiB-Block Payload als eine Nachricht. Team-Funktionen: SSO und RBAC liegen oft in einem höheren Tarif, etwa bei Hookdeck Outpost, wo sie mit Growth für 499 $/Monat beginnen. Beim Self-Hosting ist die Lizenz vielleicht kostenlos, Compute, PostgreSQL, Monitoring, Upgrades und Rufbereitschaft sind es nicht.',
      },
      {
        q: 'Hat Hookdeck einen kostenlosen Tarif?',
        a: 'Ja, beim eingehenden Event Gateway: der Developer-Tarif kostet 0 $/Monat für bis zu 10.000 Events, mit 3 Tagen Aufbewahrung und 1 Nutzer (Hookdeck-Preisseite, abgerufen am 24. Dezember 2026). Über 10.000 Events wird das Dashboard bis zum nächsten Abrechnungszeitraum gesperrt. Outpost, das ausgehende Produkt, ist für die ersten 50.000 Events jedes Monats kostenlos, danach 10 $ pro Million Events ohne monatliches Minimum, wie die Tabelle oben zeigt. Hook0 hat einen kostenlosen Tarif zum Senden von Webhooks: 100 Events pro Tag, ohne Kreditkarte, in der EU gehostet.',
      },
      {
        q: 'Ist Hookdeck für ein kleines Team teuer?',
        a: 'Für ausgehende Webhooks hat Hookdeck Outpost Starter keine Grundgebühr: 10 $ pro Million Events nach den ersten 50.000 im Monat, also 9,50 $ für 1M Events. Für ein Team liegen die Kosten woanders: SSO, die Nur-Lese-Rolle und die EU-Region beginnen bei Growth für 499 $ pro Monat. Das eingehende Event Gateway startet bei 39 $ pro Monat mit Team, danach 3,00 $ pro 100k Events. Hook0 Startup kostet 59 € pro Monat, mit 25 Entwicklern und Hosting in der EU.',
      },
      {
        q: 'Hat Svix einen kostenlosen Tarif?',
        a: 'Ja. Svix Free deckt 50.000 Nachrichten pro Monat bei bis zu 50 Nachrichten pro Sekunde ab, mit 7 Tagen Payload-Aufbewahrung und ohne Kreditkarte (Svix-Preisseite, abgerufen am 24. Dezember 2026). Da es keinen bezahlten Mehrverbrauch gibt, erfordert ein stärkerer Monat den Wechsel zu Basic, ab 20 $ pro Monat plus 0,0001 $ pro Nachricht über 50.000.',
      },
      {
        q: 'Warum ist Hookdeck Outpost pro Event so viel günstiger?',
        a: '10 $ pro Million Events ist ein wirklich niedriger Zustellpreis, und Hook0 behauptet nichts anderes. Outpost verwaltet ist eine nach Verbrauch abgerechnete Infrastruktur für ausgehende Zustellung, im Starter-Tarif in den USA gehostet. Hook0 verkauft Pauschaltarife mit Dashboard, Filterung pro Subscription nach fachlichen Attributen, 7 bis 30 Tagen Aufbewahrung je nach Tarif, einer EU-Datenebene und einer On-Premise-Option. Je nachdem, was du davon brauchst, kann das eine oder das andere die günstigere Summe sein.',
      },
      {
        q: 'Welche gehosteten Webhook-Services verschlüsseln gespeicherte Payloads, und kostet das extra?',
        a: 'Wenige Preisseiten sagen es. Am 24. Dezember 2026 führte Upstash QStash die Verschlüsselung im Ruhezustand als Teil eines Prod Pack, das 200 $ pro Monat zusätzlich zum Tarif kostet, und Hookbase listete Feldverschlüsselung in seiner Funktionstabelle. Die Preisseiten von Svix und Hookdeck erwähnen keine Verschlüsselung im Ruhezustand. Hook0 stellt jeden Payload über TLS mit HMAC-Signatur zu, und die Sicherheitsmaßnahmen auf der Speicherseite stehen in Anhang 2 unseres DPA. Bei jedem Anbieter ist der DPA die Stelle, an der du prüfst, wie gespeicherte Payloads geschützt sind.',
      },
      {
        q: 'Welche Webhook-Services enthalten lokales Tunneling, und was kostet es?',
        a: 'Webhook Relay enthält bidirektionale Tunnel in seinen bezahlten Tarifen: 8 bei Basic (8,99 $ pro Monat bei jährlicher Abrechnung), 20 bei Business und 50 bei Pro. Hookbase enthält 1 Tunnel bei Free, 5 bei Starter (7 $) und unbegrenzte Tunnel bei Pro (29 $). Ein eigenständiger Tunnel wie ngrok hat einen kostenlosen Tarif mit 20.000 Anfragen und 1 GB ausgehenden Daten, danach Hobbyist für 10 $ pro Monat oder Pay-as-you-go ab 20 $ pro Monat plus 1 $ pro 100.000 Anfragen und 0,10 $ pro GB ausgehend. Hook0 enthält keinen Tunnel: es sendet Webhooks an die Endpoints, die deine Kunden registrieren.',
      },
      {
        q: 'Ist Self-Hosting eines Webhook-Services wirklich kostenlos?',
        a: 'Die Lizenz meistens schon: Hook0 (SSPL-1.0), der Svix-Kern (MIT) und Hookdeck Outpost (Apache 2.0) kosten nichts, wenn du sie selbst betreibst, während Convoy in Community kostenlos ist und 999 $/Monat für Premium-Funktionen kostet. Infrastruktur und Betrieb sind nie kostenlos: Compute, PostgreSQL, Monitoring, Upgrades und Rufbereitschaft sind die echte TCO beim Self-Hosting, und sie sind gleich, egal welches Produkt du einsetzt.',
      },
      {
        q: 'Welcher Webhook-Service bietet EU-Datenresidenz?',
        a: 'Hook0 bietet sie in jedem Tarif, auch im kostenlosen: die Datenebene läuft bei Clever Cloud in Frankreich, und Cloudflare (ein US-Unternehmen) dient als CDN, wie in unserem DPA offengelegt. Hookdeck Outpost verwaltet bietet EU- und Asien-Regionen ab dem Growth-Tarif (499 $/Monat plus 10 $ pro Million Events); sein Starter-Tarif läuft nur in den USA. Svix listet isolierte Regionen für Datenresidenz in jedem Tarif und enthält ab Professional (490 $/Monat) einen EWR-DPA. Bei Convoy Cloud wählst du bei der Anmeldung eine EU-Region. Hookbase, Webhook Relay und QStash geben auf ihren Preisseiten keine Region an. Wo die Daten liegen und welches Recht für den Anbieter gilt, sind zwei verschiedene Fragen: Hook0 wird von einem französischen Unternehmen betrieben, Svix ist in den USA eingetragen, Hookdeck kanadisch, und Convoy nennt eine Firmenadresse in San Francisco.',
      },
    ],
  },
  comparisonSources: {
    competitors: ['Svix', 'Hookdeck', 'Convoy', 'Hookbase', 'Webhook Relay', 'Upstash', 'ngrok'],
    scope: 'Diese Kosten beruhen auf den öffentlichen Preisen der verwalteten Tarife jedes Anbieters. Währungen wie veröffentlicht, ohne Umrechnung.',
    sources: [
      { label: 'Svix-Preise', url: 'https://www.svix.com/pricing/', consulted: '2026-12-24' },
      { label: 'Hookdeck-Preise', url: 'https://hookdeck.com/pricing', consulted: '2026-12-24', archive: 'https://web.archive.org/web/20260914151910/https://hookdeck.com/pricing' },
      { label: 'Hookdeck-Outpost-Preise', url: 'https://hookdeck.com/outpost/pricing', consulted: '2026-12-24' },
      { label: 'Convoy-Preise', url: 'https://www.getconvoy.io/pricing', consulted: '2026-12-24', archive: 'https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing' },
      { label: 'Hookbase-Preise', url: 'https://www.hookbase.app/pricing', consulted: '2026-12-24' },
      { label: 'Webhook-Relay-Preise', url: 'https://webhookrelay.com/pricing', consulted: '2026-12-24' },
      { label: 'Upstash-QStash-Preise', url: 'https://upstash.com/pricing/qstash', consulted: '2026-12-24' },
      { label: 'ngrok-Preise', url: 'https://ngrok.com/pricing', consulted: '2026-12-24' },
    ],
    updated: '2026-12-24',
  },
  related: {
    h2: 'Verwandte Seiten',
    links: [
      { enSlug: 'pricing', label: 'Hook0-Preise' },
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-vs-convoy', label: 'Hook0 vs Convoy' },
      { enSlug: 'hook0-vs-hookbase', label: 'Hook0 vs Hookbase' },
      { enSlug: 'hook0-vs-webhook-relay', label: 'Hook0 vs Webhook Relay' },
      { enSlug: 'build-vs-buy-webhooks', label: 'Build vs Buy: Webhooks' },
      { enSlug: 'self-hosted-webhooks', label: 'Selbst gehostete Webhooks' },
    ],
  },
};
