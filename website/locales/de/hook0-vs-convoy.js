// Per-page strings for hook0-vs-convoy (DE).
// /humanizer pro angewendet. Duzen. Kein Em-Dash, kein Pivot-Doppelpunkt.
// SSPL für Hook0 = « Open Source (SSPL-1.0) ». Convoy = Elastic License v2.0 (nicht OSI),
// also « quellverfügbar », niemals « Open Source » ohne Einschränkung.
// Fakten am 2026-12-24 an der Quelle geprüft: GitHub-API und README (v26.11.1 vom 23.12.2026,
// 2.898 Stars, Elastic License v2.0, reine Postgres-Queue experimentell und lizenzpflichtig) und
// JSON-LD-Angebote von getconvoy.io/pricing (Cloud Pro 99 $, Cloud Premium 499 $, selbst gehostetes
// Premium 999 $, Enterprise auf Anfrage). Das Pro-Limit von 25 Events/s stammt vom 2026-10-15;
// die Seite zeigt es nicht mehr, daher das Datum im Text (wie in webhook-cost-comparison).
// Hook0-Kosten: Tageskontingente auf einen 30-Tage-Monat, Mehrverbrauch zu den Sätzen aus pricing.js.
module.exports = {
  pageTitle: 'Hook0 vs Convoy: Webhook-Plattformen im Vergleich | Hook0',
  pageDescription: 'Hook0 vs Convoy, geprüft am 24. Dezember 2026: Kosten von 100k bis 10M Events pro Monat, ELv2 oder SSPL je nach Einsatz und die Migration Schritt für Schritt.',
  pageModified: '2026-12-24',
  breadcrumb: 'Hook0 vs. Convoy',
  tldr: {
    h2: 'Hook0 oder Convoy: welches solltest du wählen?',
    body: "Wähle Convoy, wenn ein einziges Gateway deine Webhooks empfangen und versenden soll, oder wenn du gleichmäßig eine Million Events pro Monat oder mehr versendest, denn sein Cloud-Pro-Tarif kostet pauschal 99 $ pro Monat. Wähle Hook0, wenn du nur Webhooks versendest und einen kostenlosen Tarif ohne Ablaufdatum willst, einen selbst gehosteten Server mit allen Funktionen und ohne Lizenzschlüssel, PostgreSQL als einzige Abhängigkeit und eine Managed Cloud, die ein französisches Unternehmen in Frankreich betreibt. Beide veröffentlichen ihren vollständigen Quellcode unter Lizenzen ohne OSI-Anerkennung, SSPL-1.0 bei Hook0 und Elastic License v2.0 bei Convoy.",
  },
  whatIs: {
    h2: 'Was ist Convoy?',
    paragraphs: [
      'Convoy ist ein Webhook-Gateway, das Frain Technologies (YC W22) in Go geschrieben hat. Ein Deployment versendet Webhooks an die Endpoints deiner Kunden und empfängt Webhooks von Anbietern wie GitHub, mit Wiederholungen, Ratenlimits pro Endpoint und einem Kundenportal. Es gibt eine kostenlose, selbst gehostete Community-Edition, eine selbst gehostete Premium-Lizenz und eine Managed Cloud.',
      'Der Code liegt auf GitHub unter <a href="https://github.com/frain-dev/convoy" class="underline">frain-dev/convoy</a>, lizenziert unter der Elastic License v2.0. Am 24. Dezember 2026 hatte das Repository rund 2.900 Stars, und das letzte Release, v26.11.1, war am Vortag erschienen. Eine selbst gehostete Installation läuft auf PostgreSQL und Redis; laut README ist eine Zustell-Queue nur auf Postgres experimentell und lizenzierten Installationen vorbehalten.',
    ],
  },
  hero: {
    eyebrow: 'Vergleich',
    titleBefore: 'Hook0 vs Convoy',
    titleAccent: 'Gleiches Problem, andere Kompromisse',
    subtitle: 'Beide veröffentlichen ihren vollständigen Quellcode. Beide auf PostgreSQL gebaut. Die echten Unterschiede liegen woanders, Rust vs Go, SSPL-1.0 vs Elastic License v2.0, und tägliche Event-Kontingente gegenüber Pauschaltarifen nach Durchsatz. Diese Seite zerlegt, was wirklich zählt, wenn du eine für die Produktion auswählst.',
    ctaPrimary: 'Kostenlos starten',
    ctaSecondary: 'Playground ausprobieren',
  },
  differentiators: {
    eyebrow: 'Warum Hook0',
    h2: 'Wichtige Unterschiede',
    cards: [
      { title: 'Event-Kontingente vs Durchsatz-Tarife', body: 'Convoy berechnet seine Cloud nach Durchsatz: Pro kostet pauschal 99 $/Monat für 25 Events pro Sekunde, Premium 499 $/Monat mit individuellen Limits, und nach dem 14-tägigen Test bleibt nichts kostenlos. Selbst gehostet kosten die Premium-Funktionen (JS-Transformationen, RBAC, White-Labeling) 999 $/Monat. Hook0 Cloud rechnet nach Tagesvolumen ab: kostenlos bis 100 Events pro Tag, Startup für 59 €/Monat, Pro für 190 €/Monat bei 100.000 Events pro Tag, und Mehrverbrauch wird pro Event berechnet, statt die Zustellung zu blockieren. Der selbst gehostete Hook0-Server enthält alle Funktionen ohne Lizenzkosten.' },
      { title: 'Eine EU-Region vs ein französischer Betreiber', body: 'Die Managed Cloud von Hook0 fährt ihre Anwendungs-Datenebene in Frankreich bei Clever Cloud (das US-CDN Cloudflare ist in unserem <a href="/de/auftragsverarbeitungsvertrag" class="underline">DPA</a> offengelegt), auf DSGVO-Konformität ausgelegt, und Hook0 wird von einem französischen Unternehmen betrieben. Bei Convoy Cloud wählst du bei der Anmeldung eine US- oder EU-Region, Optionen zur Datenresidenz stehen im Enterprise-Tarif; die Firmenadresse von Convoy liegt in San Francisco. Wo deine Daten liegen und welches Recht für den Anbieter gilt, sind zwei getrennte Fragen.' },
      { title: 'Rust vs Go', body: 'Hook0 ist in Rust geschrieben. Kein Garbage Collector heißt keine GC-Pausen, weniger Speicherverbrauch und vorhersehbarere Latenz unter Last. Convoy ist in Go geschrieben, guter Durchsatz, aber mit Garbage Collection. Bei hohem Volumen zeigt sich der Unterschied in den Tail-Latenzen.' },
      { title: 'SSPL-1.0 vs Elastic License v2.0', body: 'Convoy verwendet die Elastic License v2.0, der gesamte Quellcode ist verfügbar, aber Convoy als Managed Service anzubieten erfordert eine kommerzielle Vereinbarung. Hook0 verwendet SSPL-1.0, der gesamte Quellcode ist verfügbar, aber Cloud-Anbieter können ihn nicht als konkurrierenden Service weiterverkaufen. Beide sind quellverfügbare Lizenzen und keine von beiden ist OSI-anerkannt. Der praktische Unterschied liegt darin, welche Aktivität eingeschränkt wird, nicht darin, wie viel Code du lesen kannst.' },
    ],
  },
  comparison: {
    eyebrow: 'Funktionsvergleich',
    h2: 'Seite an Seite',
    headers: { feature: 'Funktion', hook0: 'Hook0', convoy: 'Convoy' },
    rows: [
      { feature: 'Lizenz', hook0Html: 'SSPL-1.0 (gesamter Quellcode verfügbar, nicht OSI-anerkannt)', convoyHtml: 'Elastic License v2.0 (gesamter Quellcode verfügbar, nicht OSI-anerkannt)' },
      { feature: 'Sprache', hook0Html: 'Rust', convoyHtml: 'Go' },
      { feature: 'Datenbank', hook0Html: 'Nur PostgreSQL', convoyHtml: 'PostgreSQL + Redis (reine Postgres-Queue experimentell und lizenzpflichtig)' },
      { feature: 'Kostenloser Tarif', hook0Html: 'Cloud: 100 Events/Tag, ohne Ablaufdatum', convoyHtml: 'Cloud: 14-tägiger Test mit 100 Events/Tag; selbst gehostetes Community bleibt kostenlos' },
      { feature: 'Webhook-Richtung', hook0Html: 'Ausgehend (Versand)', convoyHtml: 'Ausgehend + eingehend' },
      { feature: 'Managed Cloud', hook0Html: 'Ja (Clever Cloud FR, US-CDN Cloudflare offengelegt)', convoyHtml: 'Ja (US- oder EU-Region, bei der Anmeldung gewählt)' },
      { feature: 'Selbst-Hosting', hook0Html: 'Kostenlos (Docker / K8s)', convoyHtml: 'Kostenlos (Community-Tarif)' },
      { feature: 'Bezahlte Tarife', hook0Html: 'Startup 59 €/Monat, Pro 190 €/Monat', convoyHtml: 'Cloud Pro 99 $/Monat, Cloud Premium 499 $/Monat, selbst gehostetes Premium 999 $/Monat, Enterprise auf Anfrage' },
      { feature: 'SOC 2', hook0Html: 'Geplant', convoyHtml: 'SOC 2 Type 1' },
      { feature: 'Signatur-Header', hook0Html: '<code>X-Hook0-Signature</code> (HMAC-SHA256)', convoyHtml: '<code>X-Convoy-Signature</code> (HMAC)' },
      { feature: 'Wiederholungslogik', hook0Html: 'Konfigurierbar 2-phasig (schnell + langsam, smarte Defaults)', convoyHtml: 'Konfigurierbar' },
      { feature: 'Primäres Repo', hook0Html: '<a href="https://github.com/hook0/hook0" class="underline">GitHub</a> + <a href="https://gitlab.com/hook0/hook0" class="underline">GitLab</a>', convoyHtml: '<a href="https://github.com/frain-dev/convoy" class="underline">GitHub</a> (~2,9k Stars)' },
      { feature: 'Finanzierung', hook0Html: '100% bootstrappt', convoyHtml: 'VC-finanziert (YC W22, Frain Technologies)' },
    ],
  },
  cost: {
    h2: 'Was jeder beim gleichen Monatsvolumen kostet',
    intro: 'Hook0 rechnet ein tägliches Event-Kontingent ab, Convoy eine Durchsatzstufe, deshalb lassen sich die beiden Preislisten nicht direkt vergleichen. Diese Tabelle rechnet beide für denselben Traffic in eine Monatsrechnung um, zu Listenpreisen vom 24. Dezember 2026, ohne MwSt.',
    caption: 'Monatskosten von Hook0 Cloud und Convoy Cloud bei gleichem Event-Volumen',
    headers: { volume: 'Events pro Monat', hook0: 'Hook0', convoy: 'Convoy' },
    rows: [
      { volume: 'Bis 3.000 (100 pro Tag)', hook0: '0 € im Developer-Tarif, ohne Ablaufdatum', convoy: '0 $ im 14-tägigen Test, danach 99 $ in Cloud Pro' },
      { volume: '100.000 (rund 3.300 pro Tag)', hook0: '59 € in Startup', convoy: '99 $ in Cloud Pro' },
      { volume: '1 Million (rund 33.000 pro Tag)', hook0: '190 € in Pro', convoy: '99 $ in Cloud Pro' },
      { volume: '5 Millionen (rund 167.000 pro Tag)', hook0: 'Rund 390 € in Pro (190 € plus 2 Mio. Events Mehrverbrauch zu 0,0001 €)', convoy: '99 $ in Cloud Pro' },
      { volume: '10 Millionen (rund 333.000 pro Tag)', hook0: 'Rund 890 € in Pro (190 € plus 7 Mio. Events Mehrverbrauch zu 0,0001 €)', convoy: '99 $ in Cloud Pro, solange die Spitzen unter dem Durchsatzlimit bleiben, sonst 499 $ in Premium' },
      { volume: 'Selbst gehostet, alle Funktionen', hook0: '0 € Lizenz, Infrastruktur nicht enthalten', convoy: '999 $ pro Monat für die Premium-Lizenz, Infrastruktur nicht enthalten' },
    ],
    notes: [
      'Die Kontingente von Hook0 gelten pro Tag. Startup deckt 30.000 Events pro Tag ab, danach 0,003 € pro Event; Pro deckt 100.000 pro Tag ab, danach 0,0001 € pro Event. Die Zahlen gehen von gleichmäßig über einen 30-Tage-Monat verteiltem Traffic aus. Mehrverbrauch wird in bezahlten Tarifen berechnet und nie blockiert.',
      'Convoy Cloud rechnet nicht pro Event ab. Als wir die Limits am 15. Oktober 2026 gelesen haben, erlaubte Pro 25 Events pro Sekunde und Premium individuelle Limits; die Preisseite zeigt inzwischen nur noch die Preise von 99 $ und 499 $. Zehn Millionen gleichmäßig verteilte Events pro Monat sind rund 3,9 Events pro Sekunde, daher zählt deine Spitzenrate mehr als die Monatssumme.',
      'Im selbst gehosteten Convoy schaltet die Premium-Lizenz Portal Links, JavaScript-Transformationen, rollenbasierte Zugriffskontrolle, Circuit Breaking pro Endpoint und White-Labeling frei. Der Hook0-Server hat keinen bezahlten Tarif, und der Code, den du selbst hostest, ist der Code, auf dem Hook0 Cloud läuft.',
    ],
    verdict: 'Ab rund einer Million Events pro Monat ist Convoy Cloud zum Listenpreis günstiger, solange dein Traffic unter dem Durchsatzlimit bleibt. Darunter, wenn du einen kostenlosen Tarif ohne Ablaufdatum brauchst, oder wenn du selbst hostest und alle Funktionen ohne Lizenzgebühr willst, ist Hook0 günstiger.',
  },
  license: {
    h2: 'SSPL-1.0 oder Elastic License v2.0: was jede erlaubt',
    intro: 'Keine der beiden Lizenzen ist OSI-anerkannt, und beide erlauben dir, den gesamten Code zu lesen, zu ändern und selbst zu hosten. Sie schränken verschiedene Dinge ein, und genau danach fragt eine Rechtsprüfung.',
    caption: 'Was die Lizenzen von Hook0 und Convoy erlauben, nach Einsatzfall',
    headers: { useCase: 'Was du vorhast', hook0: 'Hook0 (SSPL-1.0)', convoy: 'Convoy (Elastic License v2.0)' },
    rows: [
      { useCase: 'Selbst hosten, um Webhooks aus deinem eigenen Produkt zu versenden', hook0: 'Erlaubt, alle Funktionen enthalten', convoy: 'Erlaubt; Premium-Funktionen brauchen einen bezahlten Lizenzschlüssel' },
      { useCase: 'Code lesen, forken und ändern', hook0: 'Erlaubt', convoy: 'Erlaubt' },
      { useCase: 'Code ändern, um bezahlte Funktionen freizuschalten', hook0: 'Kein Lizenzschlüssel, nichts freizuschalten', convoy: 'Verboten; die Lizenz untersagt, den Lizenzschlüssel zu verschieben, zu ändern oder zu umgehen' },
      { useCase: 'Die Software selbst als gehosteten Webhook-Dienst verkaufen', hook0: 'Nur erlaubt, wenn du den Code deines gesamten Service-Stacks unter SSPL veröffentlichst', convoy: 'Ohne kommerzielle Vereinbarung mit Convoy verboten' },
      { useCase: 'Eine Einkaufsregel erfüllen, die eine OSI-Lizenz verlangt', hook0: 'Nein', convoy: 'Nein' },
    ],
    note: 'Das ist eine einfache Lektüre der Lizenztexte (Abschnitt 13 der SSPL-1.0, „Limitations“ der Elastic License 2.0) und keine Rechtsberatung. Die Client-SDKs von Hook0 stehen unter MIT.',
  },
  migration: {
    h2: 'Von Convoy zu Hook0 wechseln, Schritt für Schritt',
    intro: 'Die beiden Datenmodelle entsprechen sich fast eins zu eins. Die meiste Arbeit steckt im Umstieg, den du Kunde für Kunde machen kannst.',
    steps: [
      'Liste auf, was Convoy heute für dich erledigt. Ausgehende Projekte ziehen zu Hook0 um. Eingehende Projekte, in denen Convoy Webhooks von Anbietern empfängt, bleiben auf Convoy oder gehen an ein Inbound-Gateway, denn Hook0 versendet nur Webhooks.',
      'Bilde die Objekte ab. Ein Convoy-Projekt wird zu einer Hook0-Application, jeder Convoy-Endpoint mit seiner Subscription wird zu einer Hook0-Subscription (eine Ziel-URL plus die Event-Typen, die sie empfängt), und Convoy-Event-Typen werden zu Hook0-Event-Typen.',
      'Lege Application, Event-Typen und Subscriptions über die API oder das Dashboard von Hook0 an, in Hook0 Cloud oder auf deinem eigenen Server.',
      'Stelle den Producer um. Wo dein Code ein Event an Convoy veröffentlicht, schickt er denselben Payload an die Event-API von Hook0.',
      'Passe die Signaturprüfung an. Empfänger prüfen <code>X-Hook0-Signature</code> (HMAC-SHA256 über den Rohbody) statt <code>X-Convoy-Signature</code>. Bitte jeden Kunden, bis zum Ende seines Umstiegs beide Header zu akzeptieren.',
      'Stelle einen Kunden nach dem anderen um. Lege seine Hook0-Subscriptions an, leite seine Events an Hook0 und deaktiviere seine Convoy-Endpoints im selben Deployment, damit kein Empfänger ein Event doppelt bekommt. Fehlt eine Zustellung, spiele sie mit <code>POST /events/{event_id}/replay</code> erneut ab.',
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Häufige Fragen',
    items: [
      { q: 'Ist Convoy Open Source?', a: 'Convoy veröffentlicht seinen vollständigen Quellcode unter der Elastic License v2.0, die keine OSI-anerkannte Open-Source-Lizenz ist, sie verbietet es, Convoy ohne kommerzielle Vereinbarung als Managed Service anzubieten. Hook0 gehört zur selben Familie, vollständiger Quellcode unter SSPL-1.0, ebenfalls nicht OSI-anerkannt, mit einer Einschränkung gegen Cloud-Anbieter, die ihn weiterverkaufen würden. Wenn deine Einkaufsrichtlinie strikt eine OSI-Lizenz verlangt, qualifiziert sich keiner von beiden.' },
      { q: 'Hat Convoy eine Managed Cloud?', a: 'Ja. Convoy Cloud hat einen 14-tägigen Test (1 Projekt, 100 Events pro Tag), danach Pro für pauschal 99 $/Monat und Premium für 499 $/Monat, ohne Abrechnung pro Event (am 15. Oktober 2026 war Pro auf 25 Events pro Sekunde begrenzt). Die US- oder EU-Region wählst du bei der Anmeldung. Die Managed Cloud von Hook0 ist ab dem kostenlosen Tarif EU-gehostet, mit bezahlten Tarifen für 59 € und 190 € pro Monat.' },
      { q: 'Wie vergleichen sich Hook0 und Convoy beim Preis?', a: 'Selbst gehostet sind beide Server kostenlos, aber Convoys Premium-Funktionen kosten 999 $/Monat, während der Hook0-Server alle Funktionen enthält. In der Cloud berechnet Convoy einen Pauschalpreis pro Durchsatzstufe, 99 $/Monat in Pro und 499 $/Monat in Premium. Hook0 Cloud ist bis 100 Events pro Tag kostenlos, dann 59 €/Monat für 30.000 Events pro Tag und 190 €/Monat für 100.000, mit Mehrverbrauch pro Event. Bei 100.000 Events pro Monat kostet Hook0 59 € gegenüber 99 $. Bei 1 Million kostet es 190 € gegenüber 99 $, und bei 10 Millionen rund 890 € gegenüber 99 $, wenn deine Spitzen in Convoy Pro passen. Die Kostentabelle oben zeigt jede Stufe.' },
      { q: 'Wie schlagen sich Hook0 und Convoy bei der Performance?', a: 'Hook0 ist in Rust geschrieben, also keine Garbage-Collection-Pausen. Das bedeutet vorhersehbarere Latenz und weniger Speicherverbrauch unter Last. Convoy ist in Go geschrieben, das gut performt, aber GC-Overhead hat. Infrastrukturseitig brauchen beide PostgreSQL, Convoy benötigt zusätzlich Redis.' },
      { q: 'Was macht Convoy besser als Hook0?', a: 'Convoy verarbeitet eingehende und ausgehende Webhooks in einem Produkt, während Hook0 sich auf die ausgehende Zustellung konzentriert. Convoy hat außerdem eine SOC-2-Type-1-Attestierung, mehr GitHub-Stars (rund 2.900), öffentlich genannte Fintech-Referenzkunden sowie pauschale Cloud-Tarife nach Durchsatz ab 99 $/Monat, die manche Teams wegen der planbaren Abrechnung bevorzugen.' },
      { q: 'Wird Convoy noch gepflegt?', a: 'Ja, gemessen am öffentlichen Repository. Convoy hat zwischen dem 28. September und dem 23. Dezember 2026 10 Releases veröffentlicht (zuletzt v26.11.1), und zwischen dem 24. November und dem 23. Dezember kamen 19 Commits von 3 Autoren hinzu, 13 davon von einem Maintainer. Einige Seiten von Wettbewerbern schreiben, die Firma hinter Convoy habe ihre Arbeit weitgehend eingestellt. Die Personalstärke eines Anbieters können wir nicht prüfen, also lies die Release-Historie selbst, bevor du entscheidest.' },
      { q: 'Wie wechsle ich von Convoy zu Hook0?', a: 'Bilde ein Modell auf das andere ab. Ein Convoy-Projekt wird zu einer Hook0-Application, jeder Convoy-Endpoint mit seiner Subscription wird zu einer Hook0-Subscription (eine Ziel-URL plus die Event-Typen, die sie empfängt), und Convoy-Event-Typen werden zu Hook0-Event-Typen. Danach schickt dein Producer seine Events an die Event-API von Hook0 statt an die von Convoy. Auch die Signatur ändert sich: Hook0 signiert jede Zustellung mit HMAC-SHA256 im Header X-Hook0-Signature, also passt jeder Empfänger beim Umstieg seinen Prüfcode an. Stelle einen Kunden nach dem anderen um, damit niemand ein Event doppelt bekommt. Hook0 versendet nur Webhooks; wenn Convoy für dich auch eingehende Webhooks empfängt, lass diesen Teil auf einem anderen Tool.' },
      { q: 'Ist Convoy günstiger als Hook0?', a: 'Das hängt vom Volumen ab. Bei 100.000 Events pro Monat kostet Hook0 Startup 59 € und Convoy Cloud Pro 99 $. Ab rund einer Million Events pro Monat ist der Pauschalpreis von 99 $ für Convoy Pro günstiger als Hook0 Pro (190 € bei 1 Million, rund 890 € bei 10 Millionen), solange deine Spitzenrate unter das Durchsatzlimit passt. Selbst gehostet mit allen Funktionen hat Hook0 keine Lizenzgebühr, während Convoy Premium 999 $ pro Monat kostet. Preise vom 24. Dezember 2026, ohne MwSt.' },
      { q: 'Convoy oder Hookdeck: was passt?', a: 'Convoy ist ein einziges Gateway, das Webhooks empfängt und versendet, und die Community-Edition kannst du kostenlos selbst hosten. Hookdeck teilt die Arbeit auf zwei Produkte auf. Das Event Gateway empfängt Webhooks von Anbietern wie Stripe oder GitHub; es ist ein Managed Service mit geschlossenem Code für 0 bis 499 $/Monat. Outpost versendet Webhooks an deine Kunden; es steht unter Apache-2.0 und läuft selbst gehostet oder gemanagt für 10 $ pro Million Events. Wenn du nur Events an die Endpoints deiner Nutzer senden willst, vergleiche die ausgehende Seite von Convoy, Outpost und Hook0. Hook0 deckt nur diese Richtung ab, lässt sich mit PostgreSQL als einziger Abhängigkeit selbst hosten und betreibt seine Cloud in Frankreich.' },
    ],
  },
  comparisonSources: {
    competitors: ["Convoy"],
    scope: "Diese Seite vergleicht die öffentlichen Tarife, die Kosten bei gleichem Volumen, die Lizenzbedingungen und den Wartungsstand von Hook0 und Convoy, die Angaben zu Hookdeck stammen von unserer Seite Hook0 vs Hookdeck. Die Preise sind die veröffentlichten Angaben der Anbieter, und der Wartungsstand stammt aus Convoys öffentlicher GitHub-Aktivität.",
    sources: [
      { label: "Convoy Releases auf GitHub", url: "https://github.com/frain-dev/convoy/releases", consulted: "2026-12-24" },
      { label: "Convoy Commit-Historie auf GitHub", url: "https://github.com/frain-dev/convoy/commits/main", consulted: "2026-12-24" },
      { label: "Convoy README auf GitHub", url: "https://github.com/frain-dev/convoy/blob/main/README.md", consulted: "2026-12-24" },
      { label: "Convoy Preise", url: "https://www.getconvoy.io/pricing", consulted: "2026-12-24", archive: "https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing" },
      { label: "Convoy Lizenz auf GitHub", url: "https://github.com/frain-dev/convoy/blob/main/LICENSE", consulted: "2026-12-24" },
      { label: "Hook0 Preise", url: "https://www.hook0.com/de/preise", consulted: "2026-12-24" },
    ],
    updated: "2026-12-24",
  },
  related: {
    h2: 'Verwandte Themen',
    links: [
      { enSlug: 'hook0-vs-hookbase', label: 'Hook0 vs Hookbase' },
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-alternatives', label: 'Hook0-Alternativen' },
      { enSlug: 'self-hosted-webhooks', label: 'Selbst-gehostete Webhooks' },
      { enSlug: 'webhook-cost-comparison', label: 'Webhook-Kostenvergleich' },
      { enSlug: 'eu-webhook-infrastructure', label: 'EU-Webhook-Infrastruktur (auf Englisch)' },
      { enSlug: 'sovereign-webhooks', label: 'Souveräne Webhooks' },
    ],
  },
};
