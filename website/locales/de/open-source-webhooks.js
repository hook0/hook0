// Per-page strings for open-source-webhooks (DE).
// /humanizer pro + legal-reviewer applied.
// Hook0 selbst = « Open Source (SSPL-1.0) », Klammerzusatz obligatorisch, NIE
// « Open Source » allein (SSPL nicht von der OSI anerkannt, UWG §5
// DACH-Risiko). Der Titel/Slug «open-source-webhooks»
// bleibt als KATEGORIE/SEO-Begriff für das Ökosystem (Svix open-core, Convoy
// Elastic License 2.0, Hook0 SSPL) erhalten, die Regel gilt für Claims über Hook0 selbst.
// Souveränität: CDN Cloudflare (USA) offen genannt, Anwendungsdaten bei
// Clever Cloud (Frankreich). NIE «kein US-Konzern im Stack /
// keine Daten verlassen die EU / 100 % souverän / CLOUD Act free».
// DSGVO als Prozess-Claim («auf DSGVO-Konformität ausgelegt»),
// keine absoluten Zertifizierungsaussagen.
module.exports = {
  "tldr": {
    "h2": "Welchen Open-Source-Webhook-Server solltest du wählen?",
    "body": "Nimm Hook0, wenn der Code, den du selbst hostest, derselbe sein soll wie in der gemanagten Cloud. Der Hook0-Server ist Open Source unter SSPL-1.0 (keine von der OSI anerkannte Lizenz), läuft auf Docker oder Kubernetes mit allen Funktionen, und Hook0 Cloud wird ab 59 €/Monat in der EU gehostet. Die anderen Projekte unterscheiden sich vor allem bei der Lizenz und darin, wo das Kundenportal liegt. Svix hat einen MIT-Kern, sein App Portal ist für den gehosteten Dienst dokumentiert. Convoy steht unter der Elastic License 2.0 und packt Portal Links in einen kostenpflichtigen Self-Hosting-Tarif. Hookdeck Outpost (Apache-2.0) bringt ein Portal pro Tenant mit, braucht aber PostgreSQL, Redis und eine Message Queue. WebhookX (Apache-2.0) hält Multi-Tenancy hinter einer kommerziellen Lizenz und dokumentiert keine gemanagte Cloud."
  },
  "pageTitle": "Bester Open-Source-Webhook-Server (2026) | Hook0",
  "pageDescription": "Open-Source-Webhook-Server zum Selbsthosten im Vergleich: Hook0 (SSPL-1.0), Svix, Convoy, Hookdeck Outpost, WebhookX. Lizenz, Abhängigkeiten, Portal, Schnellstart.",
  "pageModified": "2026-12-24",
  "track": "de-oss-webhooks",
  "hero": {
    "titleLine1": "Die besten Open-Source-Webhook-Server",
    "titleLine2": "zum Selbsthosten 2026",
    "subtitle": "Ein Open-Source-Webhook-Server stellt deine Events in eine Queue, signiert jeden Payload, wiederholt fehlgeschlagene Zustellungen und protokolliert jeden Versuch, auf Servern, die du betreibst. Diese Seite vergleicht die fünf, die für den Versand von Webhooks an deine Kunden gebaut sind (Hook0, Svix, Convoy, Hookdeck Outpost und WebhookX), nach Lizenz, Abhängigkeiten und dem, was im kostenlosen Code fehlt. Hook0 ist unser Projekt. Es ist Open Source (SSPL-1.0) und läuft selbst gehostet auf Docker oder Kubernetes oder auf Hook0 Cloud, mit Anwendungs-Hosting in Frankreich (CDN Cloudflare in den USA offen genannt).",
    "ctaPrimary": "Kostenlos in der Cloud starten",
    "ctaPrimaryTrack": "de-oss-webhooks-hero-cloud-signup",
    "ctaSecondary": "Playground testen",
    "ctaSecondaryHref": "https://play.hook0.com",
    "ctaSecondaryTrack": "de-oss-webhooks-hero-playground",
    "trustIndicators": [
      "Open Source SSPL-1.0",
      "Selbst hosten möglich (Docker / K8s)",
      "Bootstrapped, ohne VC"
    ]
  },
  "socialProof": true,
  "whyOss": {
    "h2": "Warum dein Webhook-Server Open Source sein sollte",
    "cards": [
      {
        "icon": "audit",
        "title": "Jede Codezeile prüfen",
        "body": "Webhooks transportieren sensible Payloads. Mit offenem Quellcode prüft dein Security-Team genau, wie Daten verarbeitet, signiert und zugestellt werden. Keine Black Boxes."
      },
      {
        "icon": "lock",
        "title": "Kein Anbieter-Lock-in",
        "body": "Wenn der Anbieter verschwindet, die Preise anhebt oder pivotiert, hast du den Code weiterhin. Forke ihn, pflege ihn, oder migriere in deinem Tempo. Deine Webhook-Infrastruktur gehört dir."
      },
      {
        "icon": "selfhost",
        "title": "Überall selbst hosten",
        "body": "Deploye auf deinen Servern, in deiner Cloud oder in Air-gapped-Netzen. Open Source heißt, du entscheidest, wo deine Daten leben, nicht der Anbieter."
      },
      {
        "icon": "community",
        "title": "Community und Beiträge",
        "body": "Melde Bugs, schicke PRs, schlage Funktionen vor. Open-Source-Projekte richten die Interessen aus, das Produkt wird besser, weil die Nutzer es direkt formen."
      }
    ]
  },
  "jobs": {
    "h2": "Welche Art von Webhook-Server brauchst du?",
    "intro": "Suchen nach einem Open-Source-Webhook-Server mischen vier verschiedene Aufgaben. Finde die Zeile, die zu deiner passt. Der Rest dieser Seite behandelt die erste.",
    "columns": {
      "job": "Deine Aufgabe",
      "tools": "Open-Source-Tools zum Ansehen",
      "note": "Was du wissen solltest"
    },
    "rows": [
      {
        "job": "Webhooks an deine Kunden senden",
        "tools": "Hook0, Svix, Convoy, Hookdeck Outpost, WebhookX",
        "note": "Eine Queue, Abonnements pro Kunde, signierte Payloads, Wiederholungen und ein Protokoll jeder Zustellung. Verglichen in den Tabellen unten."
      },
      {
        "job": "Ein Skript starten, wenn ein Webhook eintrifft",
        "tools": "adnanh/webhook (MIT, Go), webhookd (MIT, Go)",
        "note": "Ein kleiner HTTP-Listener, der einen Shell-Befehl ausführt, etwa ein Redeploy bei git push. Keine ausgehende Queue und keine Wiederholungen an Dritte."
      },
      {
        "job": "Webhooks während der Entwicklung prüfen oder testen",
        "tools": "webhook.site (MIT, selbst hostbar), smee.io (MIT), die Hook0 CLI (hook0 listen)",
        "note": "Requests mitschneiden, lesen und an localhost weiterleiten. Laut README ist smee.io für die Entwicklung gedacht, nicht für die Produktion."
      },
      {
        "job": "Payloads im eigenen Code signieren und prüfen",
        "tools": "Standard-Webhooks-Bibliotheken, Hook0 SDKs (MIT)",
        "note": "Eine Bibliothek in deiner App, ohne Server. Queue und Wiederholungen bleiben deine Aufgabe."
      }
    ]
  },
  "projects": {
    "h2": "Fünf Open-Source-Webhook-Server im Vergleich",
    "intro": "Jede Zeile stammt aus dem öffentlichen Repository, der Dokumentation oder der Preisseite des Projekts, geprüft zwischen dem 24. November und dem 5. Dezember 2026. Die Quellen stehen am Ende dieser Seite.",
    "columns": {
      "project": "Projekt",
      "license": "Lizenz",
      "osi": "OSI-anerkannt",
      "stack": "Stack",
      "selfHost": "Self-Hosting",
      "portal": "Kundenportal",
      "managed": "Gemanagte Cloud"
    },
    "rows": [
      {
        "project": "Hook0",
        "license": "SSPL-1.0 für den Server, MIT für die SDKs",
        "osi": "Server: nein. SDKs: ja",
        "stack": "Rust, PostgreSQL 18+ (Pulsar + S3 optional)",
        "selfHost": "Docker Compose, Kubernetes",
        "portal": "Abonnement-API und Dashboard",
        "managed": "Hook0 Cloud, in der EU gehostet, kostenloser Tarif, dann ab 59 €/Monat"
      },
      {
        "project": "Svix",
        "license": "MIT; einige Funktionen des gehosteten Dienstes fehlen im Repository",
        "osi": "Ja",
        "stack": "Rust, PostgreSQL, Redis optional",
        "selfHost": "Docker Compose oder ein einzelner Container",
        "portal": "App Portal, für den gehosteten Dienst dokumentiert",
        "managed": "Svix Cloud, kostenlos bis 50.000 Nachrichten/Monat"
      },
      {
        "project": "Convoy",
        "license": "Elastic License 2.0; kostenlose Community-Edition begrenzt auf einen Nutzer, eine Organisation und zwei Projekte",
        "osi": "Nein (Source-Available)",
        "stack": "Go, PostgreSQL, Redis",
        "selfHost": "Docker Compose, Helm",
        "portal": "Portal Links, im kostenpflichtigen Self-Hosting-Tarif Premium",
        "managed": "Convoy Cloud"
      },
      {
        "project": "Hookdeck Outpost",
        "license": "Apache-2.0",
        "osi": "Ja",
        "stack": "Go, PostgreSQL, Redis, RabbitMQ oder SQS",
        "selfHost": "Docker Compose, Helm, Railway",
        "portal": "Portal pro Tenant enthalten",
        "managed": "Hookdeck, 10 $ pro Million Events, die ersten 50.000 kostenlos"
      },
      {
        "project": "WebhookX",
        "license": "Apache-2.0; Multi-Tenancy, Secret-Management und connect-auth brauchen eine kommerzielle Lizenz",
        "osi": "Ja, für den Apache-2.0-Code",
        "stack": "Go, PostgreSQL 13+, Redis 6.2+",
        "selfHost": "Docker Compose oder Binary",
        "portal": "Keines dokumentiert",
        "managed": "Keine dokumentiert"
      }
    ]
  },
  "licenseUse": {
    "h2": "Was dir jede Lizenz mit einem Webhook-Server erlaubt",
    "intro": "Der Name einer Lizenz sagt einem Team nicht, was es mit einem Server tun darf. Diese Tabelle beantwortet das für die Lizenzen der fünf Projekte oben.",
    "columns": {
      "use": "Was du tun willst",
      "sspl": "SSPL-1.0 (Hook0-Server)",
      "elv2": "Elastic License 2.0 (Convoy)",
      "permissive": "MIT oder Apache-2.0 (Svix, Hookdeck Outpost, WebhookX)"
    },
    "rows": [
      {
        "use": "Kostenlos auf eigenen Servern betreiben",
        "sspl": "Ja, mit allen Funktionen",
        "elv2": "Ja. Die kostenlose Community-Edition von Convoy ist auf einen Nutzer, eine Organisation und zwei Projekte begrenzt",
        "permissive": "Ja. WebhookX hält Multi-Tenancy und Secret-Management unter einer kommerziellen Lizenz"
      },
      {
        "use": "Die Webhooks deines eigenen Produkts an deine Kunden senden",
        "sspl": "Ja. Die SSPL-Bedingung greift nur, wenn du Hook0 selbst Dritten als Dienst anbietest",
        "elv2": "Ja",
        "permissive": "Ja"
      },
      {
        "use": "Den Code ändern und die Änderungen privat halten",
        "sspl": "Ja, außer du bietest das geänderte Hook0 Dritten als Dienst an. Das Hook0-README bittet außerdem, die Lizenzschlüssel-Funktion nicht zu umgehen",
        "elv2": "Ja, aber Lizenzschlüssel-Prüfungen darfst du weder entfernen noch umgehen",
        "permissive": "Ja"
      },
      {
        "use": "Den Webhook-Server selbst als gehosteten Dienst verkaufen",
        "sspl": "Nur wenn du den Quellcode des gesamten Stacks veröffentlichst, der den Dienst betreibt",
        "elv2": "Nein",
        "permissive": "Ja"
      },
      {
        "use": "Eine Richtlinie erfüllen, die nur OSI-anerkannte Lizenzen zulässt",
        "sspl": "Nein für den Server. Die Hook0 SDKs stehen unter MIT",
        "elv2": "Nein",
        "permissive": "Ja"
      }
    ],
    "note": "Eine Lesart jedes Lizenztexts in Alltagssprache, geprüft am 24. Dezember 2026. Keine Rechtsberatung. Lies bei Grenzfällen die Lizenz selbst oder frag deine Rechtsberatung."
  },
  "quickstart": {
    "h2": "Hook0 in drei Befehlen auf deinem Rechner starten",
    "intro": "Diese Schritte stammen aus dem Docker-Compose-Leitfaden der Hook0-Dokumentation (auf Englisch). Der Stack startet PostgreSQL, die API, den Output Worker, das Dashboard und Mailpit für Test-E-Mails. Der erste Build kompiliert den Rust-Code und braucht ein paar Minuten.",
    "steps": [
      {
        "label": "Repository klonen",
        "code": "git clone https://gitlab.com/hook0/hook0.git\ncd hook0"
      },
      {
        "label": "Stack starten",
        "code": "docker compose -f docker-compose.yaml up --build --detach"
      },
      {
        "label": "Konto anlegen",
        "code": "curl http://localhost:8081/api/v1/register \\\n  -X POST \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"email\": \"you@example.com\", \"first_name\": \"Ada\", \"last_name\": \"Lovelace\", \"password\": \"a-long-passphrase\"}'"
      }
    ],
    "noteHtml": "Bestätige deine Adresse in Mailpit unter http://localhost:8025 und öffne dann das Dashboard unter http://localhost:8001. Die Compose-Datei, die Kubernetes-Manifeste und das Helm-Chart im Repository sind Entwicklungs-Setups. Sie schalten die Prüfung der Zieladressen ab (<code>DISABLE_TARGET_IP_CHECK</code>), damit ein lokaler Stack an localhost zustellen kann. Für die Produktion folge dem <a href=\"https://documentation.hook0.com/self-hosting\" class=\"text-indigo-400 hover:text-indigo-300 underline\">Self-Hosting-Leitfaden</a> (auf Englisch) mit PostgreSQL 18 oder neuer und lass diese Einstellung auf <code>false</code>."
  },
  "comparison": {
    "h2": "Webhook-Lizenzmodelle im Vergleich",
    "columns": {
      "criteria": "Kriterium",
      "sspl": "SSPL (Hook0)",
      "openCore": "Open Core (Svix)",
      "mit": "MIT (permissiv)",
      "proprietary": "Proprietär (geschlossenes SaaS)"
    },
    "rows": [
      {
        "criteria": "Quellcode verfügbar",
        "sspl": "Ja, die gesamte Codebasis auf GitHub und GitLab",
        "openCore": "Teilweise (nur Kern)",
        "mit": "Ja, auf GitHub",
        "proprietary": "Nein"
      },
      {
        "criteria": "Code prüfbar",
        "sspl": "Jede Zeile, inklusive Infrastruktur",
        "openCore": "Nur Kern, Enterprise geschlossen",
        "mit": "Ja",
        "proprietary": "Nein"
      },
      {
        "criteria": "Selbst hosten möglich",
        "sspl": "Ja, kostenlos (Docker / K8s)",
        "openCore": "Ja, MIT-Kernserver; On-Prem-Support in Enterprise",
        "mit": "Ja, kostenlos",
        "proprietary": "Nein"
      },
      {
        "criteria": "Funktionsparität (Cloud = Self-Host)",
        "sspl": "Gleiche Codebasis, alle Funktionen",
        "openCore": "Verschiedene Editionen, Funktionen abgeschottet",
        "mit": "Cloud ist ein eigenes Produkt",
        "proprietary": "Entfällt (nur Cloud)"
      },
      {
        "criteria": "Risiko von Anbieter-Lock-in",
        "sspl": "Gering, jederzeit forkbar, Standard-PostgreSQL",
        "openCore": "Mittel, Enterprise-Funktionen entfallen beim Wechsel",
        "mit": "Gering, MIT erlaubt Forks",
        "proprietary": "Hoch, kein Quellcode, kein Self-Host"
      },
      {
        "criteria": "Datensouveränität",
        "sspl": "Volle Kontrolle (Self-Host oder EU-Cloud)",
        "openCore": "US- oder EU-Cloud oder Self-Hosting des Kerns",
        "mit": "Nur Self-Host",
        "proprietary": "US-Cloud, keine Self-Host-Option"
      },
      {
        "criteria": "Community-Beiträge",
        "sspl": "PRs auf die gesamte Codebasis willkommen",
        "openCore": "PRs nur auf den Kern",
        "mit": "PRs willkommen",
        "proprietary": "Kein Community-Zugang"
      },
      {
        "criteria": "Lizenzbeschränkungen",
        "sspl": "Darf nicht als gemanagter Dienst weiterverkauft werden",
        "openCore": "Enterprise-Funktionen erfordern eine kostenpflichtige Lizenz",
        "mit": "Keine (permissiv)",
        "proprietary": "Jede Nutzung unterliegt den Anbieterbedingungen"
      },
      {
        "criteria": "OSI-anerkannte Lizenz",
        "sspl": "Nein, SSPL-1.0 steht nicht auf der OSI-Liste",
        "openCore": "Kern: ja (MIT); geschlossene Teile: nein",
        "mit": "Ja",
        "proprietary": "Nein"
      }
    ]
  },
  "differentiators": {
    "h2": "Was Hook0 abhebt",
    "cards": [
      {
        "icon": "audit",
        "title": "Jede Zeile prüfen",
        "body": "Webhooks transportieren sensible Payloads. Deine Security- und Compliance-Teams prüfen die gesamte Codebasis, API, Worker, Datenbankschema, vor dem Produktiveinsatz. Keine geschlossenen Black Boxes."
      },
      {
        "icon": "lock",
        "title": "Kein Anbieter-Lock-in",
        "body": "Migriere jederzeit. Keine proprietären APIs, keine proprietären Datenformate. Hook0 speichert alles in Standard-PostgreSQL. Wenn du wechselst, gehen deine Daten und das Wissen über deine Infrastruktur mit dir."
      },
      {
        "icon": "cloud",
        "title": "Cloud, wenn du sie willst",
        "body": "Starte mit Hook0 Cloud für den schnellsten Weg in die Produktion. Wechsle später auf Self-Host für Compliance oder Datensouveränität, oder umgekehrt. Gleiche Codebasis, kein Migrationsaufwand."
      }
    ]
  },
  "faq": {
    "h2": "Häufige Fragen",
    "items": [
      {
        "q": "Was ist ein Open-Source-Webhook-Server?",
        "a": "Der Dienst, der HTTP-Callbacks an die Endpoints deiner Kunden sendet, wenn in deinem Produkt etwas passiert, mit Code, den du lesen und auf eigener Infrastruktur betreiben kannst. Er speichert jedes Event, signiert den Payload, wiederholt fehlgeschlagene Zustellungen mit wachsendem Abstand und protokolliert jeden Versuch. Hook0, Svix, Convoy, Hookdeck Outpost und WebhookX machen das alle. Ihre Lizenzen unterscheiden sich, wie die Lizenztabelle oben zeigt, ebenso ihre Abhängigkeiten und die Funktionen im kostenlosen Code."
      },
      {
        "q": "Was ist das beste Open-Source-Tool für Webhook-Management?",
        "a": "Das hängt von der Aufgabe und deiner Lizenzrichtlinie ab. Um Webhooks an Kunden zu senden, mit allen Funktionen im kostenlosen Code und einer EU-gehosteten Cloud daneben, passt Hook0 (Open Source, SSPL-1.0). Wenn dein Unternehmen nur OSI-anerkannte Lizenzen akzeptiert, sieh dir den Svix-Server (MIT) oder Hookdeck Outpost (Apache-2.0) an; Outpost kann auch an Queues wie SQS und Kafka zustellen. Um ein Skript beim Eintreffen eines Webhooks zu starten, ist adnanh/webhook einfacher als alle anderen. Um Requests während der Entwicklung zu prüfen, nimm webhook.site oder die Hook0 CLI."
      },
      {
        "q": "Ist Hook0 Open Source?",
        "a": "Ja. Hook0 ist Open Source unter der SSPL-1.0-Lizenz. Jede Codezeile liegt auf GitHub und GitLab. Es gibt keine proprietäre Enterprise-Edition. Die Open Source Initiative hat die SSPL-1.0 nicht anerkannt, wie eine Antwort weiter unten erklärt."
      },
      {
        "q": "Welche Lizenz nutzt Hook0?",
        "a": "SSPL-1.0 (Server Side Public License). Du kannst den Code frei selbst hosten, anpassen und prüfen. Die einzige Einschränkung ist, Hook0 als gemanagten Dienst an Dritte anzubieten, ohne deine eigene Stack Open Source zu machen."
      },
      {
        "q": "Ist die SSPL eine Open-Source-Lizenz?",
        "a": "Nicht nach der Definition der Open Source Initiative. SSPL-1.0 steht nicht auf der OSI-Liste anerkannter Lizenzen (geprüft am 5. Dezember 2026). Wir nennen Hook0 trotzdem Open Source (SSPL-1.0), weil der gesamte Server-Code öffentlich ist. Du kannst ihn lesen, betreiben, ändern und kostenlos selbst hosten. Die SSPL fügt eine Bedingung hinzu, die die OSI nicht akzeptiert. Wer Hook0 selbst als gemanagten Dienst an Dritte anbietet, muss den Quellcode des Stacks veröffentlichen, der ihn betreibt. Die SDKs von Hook0 stehen unter MIT, einer OSI-anerkannten Lizenz. Wenn deine Richtlinie nur OSI-anerkannte Lizenzen erlaubt, erfüllen Hookdeck Outpost und WebhookX (Apache-2.0) oder der Svix-Server (MIT) sie; die Elastic License 2.0 von Convoy nicht."
      },
      {
        "q": "Was braucht das Selbst-Hosten von Hook0?",
        "a": "Das Selbst-Hosten von Hook0 verlangt Docker Compose oder Kubernetes und eine PostgreSQL-Datenbank. Du verantwortest deine Infrastruktur, Skalierung, Backups, Updates und Monitoring. Das selbst gehostete Binary stammt aus derselben Codebasis wie Hook0 Cloud, keine Funktionen werden entfernt. Hook0 Cloud erledigt all das für dich, wenn du den gemanagten Weg bevorzugst."
      },
      {
        "q": "Welche Risiken haben Open-Core-Webhook-Tools?",
        "a": "Open-Core-Webhook-Tools spalten ihre Codebasis in eine kostenlose Community-Edition und eine kostenpflichtige Enterprise-Edition. Das Risiko: Funktionen, auf die du dich heute verlässt (SSO, erweitertes Monitoring, Self-Host-Support), können jederzeit hinter die Paywall verschoben werden. Die geschlossenen Teile lassen sich nicht auf Sicherheit prüfen. Und wenn du selbst hostest, läuft eine abgespeckte Version. Hook0 vermeidet das, die gesamte Codebasis ist unter SSPL verfügbar, ohne Enterprise-Edition."
      },
      {
        "q": "Ist Hook0 wirklich kostenlos selbst hostbar?",
        "a": "Ja. Hook0 ist Open Source und ohne Lizenzkosten selbst hostbar. Hook0 Cloud ergänzt gemanagte Infrastruktur, automatische Updates, EU-Hosting, vorrangigen Support und ein SLA, damit du dich auf dein Produkt konzentrierst statt auf den Betrieb einer Webhook-Infrastruktur. Starte im kostenlosen Cloud-Tarif (100 Events/Tag, keine Kreditkarte)."
      },
      { "q": "Gibt es eine Open-Source-Webhook-Plattform, die auch in der EU gehostet wird?", "a": "Ja. Hook0 ist Open Source (SSPL-1.0), und Hook0 Cloud betreibt seine Datenebene in jedem Tarif auf Clever Cloud in Frankreich (innerhalb der EU). Viele in der EU gehostete Webhook-Dienste sind proprietär und rein cloudbasiert, sodass Sie den Code weder lesen noch selbst betreiben können. Mit Hook0 können Sie den Code prüfen, ihn selbst hosten oder die EU-Cloud nutzen; das vorgelagerte CDN der Cloud ist Cloudflare (US), offengelegt in unserer öffentlichen Unterauftragsverarbeiter-Liste." },
      {
        "q": "Ist WebhookX eine gute Open-Source-Alternative zum Versenden von Webhooks?",
        "a": "WebhookX ist ein Webhook-Gateway in Go unter Apache-2.0, das Events empfängt, validiert, transformiert und zustellt. Es braucht PostgreSQL 13+ und Redis 6.2+, die neueste Version am 25. November 2026 ist v1.2.0. Multi-Tenancy, Secret-Management und das connect-auth-Plugin erfordern eine kommerzielle Lizenz, und die README dokumentiert weder eine gemanagte Cloud noch ein Kundenportal. Wenn du Webhooks an viele Kunden sendest und Tenants ohne Zusatzlizenz trennen willst, ist das bei Hook0 im SSPL-1.0-Code enthalten."
      },
      {
        "q": "Was ist Hookdeck Outpost, und wie schlägt es sich gegen Hook0?",
        "a": "Outpost ist die Zustell-Engine von Hookdeck für ausgehende Events: Go, Apache-2.0, mandantenfähig, mit einem Portal pro Tenant. Selbst gehostet läuft es auf PostgreSQL, Redis und einer RabbitMQ- oder SQS-Queue; gemanagt berechnet Hookdeck 10 $ pro Million Events nach den ersten 50.000. Hook0 läuft in den meisten Setups allein auf PostgreSQL, Pulsar und S3 kommen nur für hohen Durchsatz dazu, und die gemanagte Cloud wird in der EU gehostet."
      },
      {
        "q": "Darf ich Hook0 unter der SSPL nutzen, um Webhooks aus meinem eigenen SaaS zu senden?",
        "a": "Ja. Hook0 selbst zu hosten, um die Webhooks deines Produkts an deine Kunden zuzustellen, ist kostenlos und bringt keine zusätzliche Pflicht. Die SSPL-Bedingung greift, wenn du Hook0 selbst Dritten als Managed Service anbietest. Dann musst du den Quellcode des Stacks veröffentlichen, der ihn betreibt."
      },
      {
        "q": "Unterstützt Hook0 Signaturen nach Standard Webhooks?",
        "a": "Ja, als Option auf selbst gehosteten Instanzen. Setz STANDARD_WEBHOOKS_SIGNATURE_ENABLED=true am Output Worker, dann trägt jede Zustellung die Header webhook-id, webhook-timestamp und webhook-signature neben dem Hook0-eigenen Header X-Hook0-Signature. Standardmäßig ist die Option aus."
      },
      {
        "q": "An welche Ziele stellt Hook0 zu?",
        "a": "An HTTP- und HTTPS-Endpoints. Hook0 schreibt nicht in Message Queues, Object Storage oder Event-Busse. Wenn du SQS, Kafka, S3 oder EventBridge als Ziel brauchst, bietet Hookdeck Outpost sie an."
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
    "scope": "Diese Seite vergleicht Open-Source- und Source-Available-Webhook-Server nach Lizenz, Stack, Self-Hosting, Kundenportal und gemanagtem Angebot. Die Fakten stammen aus dem öffentlichen Repository, der Dokumentation und der Preisseite jedes Projekts.",
    "sources": [
      {
        "label": "Open Source Initiative: Liste anerkannter Lizenzen",
        "url": "https://opensource.org/licenses",
        "consulted": "2026-12-05"
      },
      {
        "label": "Svix: Quellcode, Lizenz und Laufzeitabhängigkeiten auf GitHub",
        "url": "https://github.com/svix/svix-webhooks",
        "consulted": "2026-12-05"
      },
      {
        "label": "Svix: Dokumentation des App Portal",
        "url": "https://docs.svix.com/app-portal",
        "consulted": "2026-11-25"
      },
      {
        "label": "Svix: Preise",
        "url": "https://www.svix.com/pricing/",
        "consulted": "2026-11-24"
      },
      {
        "label": "Convoy: Quellcode und Lizenz auf GitHub",
        "url": "https://github.com/frain-dev/convoy",
        "consulted": "2026-12-05"
      },
      {
        "label": "Convoy: Kubernetes-Installationsanleitung",
        "url": "https://getconvoy.io/docs/deployment/install-convoy/kubernetes",
        "consulted": "2026-11-25"
      },
      {
        "label": "Convoy: Preise",
        "url": "https://www.getconvoy.io/pricing",
        "consulted": "2026-11-25"
      },
      {
        "label": "Hookdeck Outpost: Quellcode und Lizenz auf GitHub",
        "url": "https://github.com/hookdeck/outpost",
        "consulted": "2026-12-24"
      },
      {
        "label": "Hookdeck Outpost: Preise",
        "url": "https://hookdeck.com/outpost/pricing",
        "consulted": "2026-11-25"
      },
      {
        "label": "WebhookX: Quellcode und Lizenz auf GitHub",
        "url": "https://github.com/webhookx-io/webhookx",
        "consulted": "2026-12-05"
      },
      {
        "label": "WebhookX: Release Notes v1.2.0",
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
    "h2": "Weiterführend (auf Englisch)",
    "links": [
      { "label": "Self-Hosted Webhooks", "href": "/self-hosted-webhooks" },
      { "label": "Hook0 vs Svix", "href": "/hook0-vs-svix" },
      { "label": "Hook0 vs Hookdeck", "href": "/hook0-vs-hookdeck" },
      { "label": "Hook0 vs Convoy", "href": "/hook0-vs-convoy" },
      { "label": "Build vs Buy Webhooks", "href": "/build-vs-buy-webhooks" },
      { "label": "Hook0 Alternatives", "href": "/hook0-alternatives" },
      { "label": "Hook0 Cloud Preise", "href": "/de/preise" }
    ]
  }
};
