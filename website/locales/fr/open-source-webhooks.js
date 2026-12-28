// Per-page strings for open-source-webhooks (FR).
// /humanizer pro + legal-reviewer applied.
// Hook0 lui-même = « open source (SSPL-1.0) », la parenthèse est obligatoire,
// JAMAIS « open source » seul (SSPL non approuvée par l'OSI, risque L121-1
// C. conso). Le titre/slug
// « open-source-webhooks » reste un terme CATÉGORIE/SEO qui couvre l'écosystème
// (Svix open-core, Convoy Elastic License 2.0, Hook0 SSPL), la règle s'applique aux claims
// sur Hook0 lui-même dans le corps.
// Souveraineté : CDN Cloudflare (USA) divulgué, data plane Clever Cloud (France).
// JAMAIS « 100 % souverain / no data sharing / CLOUD Act free ».
module.exports = {
  "tldr": {
    "h2": "Quel serveur de webhooks open source choisir ?",
    "body": "Prends Hook0 si tu veux que le code que tu auto-héberges soit celui qui tourne dans le cloud managé. Son serveur est open source (SSPL-1.0, une licence que l'OSI n'a pas approuvée), tourne sur Docker ou Kubernetes avec toutes ses fonctions, et Hook0 Cloud est hébergé dans l'UE à partir de 59 €/mois. Les autres projets se distinguent surtout par la licence et par l'endroit où vit le portail client. Svix a un cœur MIT, et son App Portal est documenté pour le service hébergé. Convoy est sous Elastic License 2.0 et range les Portal Links dans une offre auto-hébergée payante. Hookdeck Outpost (Apache-2.0) inclut un portail par tenant, mais demande PostgreSQL, Redis et une file de messages. WebhookX (Apache-2.0) réserve le multi-tenant à une licence commerciale et ne documente aucun cloud managé."
  },
  pageTitle: 'Webhooks open source (SSPL-1.0) : Hook0',
  pageDescription: 'Serveurs de webhooks open source à auto-héberger : Hook0 (SSPL-1.0), Svix, Convoy, Hookdeck Outpost, WebhookX. Licence, dépendances, portail, démarrage en 3 commandes.',
  "pageModified": "2026-12-24",
  "track": "fr-oss-webhooks",
  "hero": {
    "titleLine1": "Les meilleurs serveurs de webhooks",
    "titleLine2": "open source à auto-héberger en 2026",
    "subtitle": "Un serveur de webhooks open source met tes événements en file, signe chaque payload, relance les livraisons en échec et journalise chaque tentative, sur des serveurs que tu gères. Cette page compare les cinq conçus pour envoyer des webhooks à tes clients (Hook0, Svix, Convoy, Hookdeck Outpost et WebhookX) sur la licence, les dépendances et ce que le code gratuit laisse de côté. Hook0 est notre projet. Il est open source (SSPL-1.0) et tourne en auto-hébergement sur Docker ou Kubernetes, ou sur Hook0 Cloud, avec l'hébergement applicatif en France (CDN Cloudflare US divulgué).",
    "ctaPrimary": "Démarrer gratuitement sur le Cloud",
    "ctaPrimaryTrack": "fr-oss-webhooks-hero-cloud-signup",
    "ctaSecondary": "Tester le Playground",
    "ctaSecondaryHref": "https://play.hook0.com",
    "ctaSecondaryTrack": "fr-oss-webhooks-hero-playground",
    "trustIndicators": [
      "Open source SSPL-1.0",
      "Auto-hébergement dispo (Docker / K8s)",
      "Bootstrappé, sans VC"
    ]
  },
  "socialProof": true,
  "whyOss": {
    "h2": "Pourquoi ton serveur webhook devrait être open source",
    "cards": [
      {
        "icon": "audit",
        "title": "Auditer chaque ligne de code",
        "body": "Les webhooks transportent des payloads sensibles. Avec du open source, ton équipe sécurité audite précisément comment la donnée est manipulée, signée et livrée. Pas de boîte noire."
      },
      {
        "icon": "lock",
        "title": "Pas de verrou éditeur",
        "body": "Si l'éditeur disparaît, monte ses prix ou pivote, tu gardes le code. Forke, maintiens, ou migre à ton rythme. Ton infrastructure webhook t'appartient."
      },
      {
        "icon": "selfhost",
        "title": "Auto-hébergement partout",
        "body": "Déploie sur tes serveurs, ton propre cloud, ou des réseaux air-gapped. Le code ouvert, c'est toi qui choisis où vivent les données, pas l'éditeur."
      },
      {
        "icon": "community",
        "title": "Communauté et contributions",
        "body": "Signale des bugs, envoie des PR, demande des fonctionnalités. Les projets à code ouvert alignent les intérêts, le produit s'améliore parce que les utilisateurs le façonnent directement."
      }
    ]
  },
  "jobs": {
    "h2": "De quel type de serveur de webhooks as-tu besoin ?",
    "intro": "Les recherches « serveur de webhooks open source » mélangent quatre besoins différents. Trouve la ligne qui correspond au tien. La suite de la page traite le premier.",
    "columns": {
      "job": "Ton besoin",
      "tools": "Outils open source à regarder",
      "note": "Ce qu'il faut savoir"
    },
    "rows": [
      {
        "job": "Envoyer des webhooks à tes clients",
        "tools": "Hook0, Svix, Convoy, Hookdeck Outpost, WebhookX",
        "note": "Une file, des abonnements par client, des payloads signés, des relances et un journal de chaque livraison. Comparés dans les tableaux ci-dessous."
      },
      {
        "job": "Lancer un script à la réception d'un webhook",
        "tools": "adnanh/webhook (MIT, Go), webhookd (MIT, Go)",
        "note": "Un petit écouteur HTTP qui lance une commande shell, par exemple un redéploiement à chaque git push. Ni file sortante, ni relance vers des tiers."
      },
      {
        "job": "Inspecter ou tester des webhooks pendant le développement",
        "tools": "webhook.site (MIT, auto-hébergeable), smee.io (MIT), la CLI Hook0 (hook0 listen)",
        "note": "Capturer, lire et renvoyer les requêtes vers localhost. Le README de smee.io le réserve au développement, pas à la production."
      },
      {
        "job": "Signer et vérifier des payloads dans ton propre code",
        "tools": "Bibliothèques Standard Webhooks, SDK Hook0 (MIT)",
        "note": "Une bibliothèque dans ton appli, sans serveur à faire tourner. La file et les relances restent à ta charge."
      }
    ]
  },
  "projects": {
    "h2": "Cinq serveurs de webhooks open source côte à côte",
    "intro": "Chaque ligne vient du dépôt public, de la documentation ou de la page de prix du projet, consultés entre le 24 novembre et le 5 décembre 2026. Les sources sont listées en bas de page.",
    "columns": {
      "project": "Projet",
      "license": "Licence",
      "osi": "Approuvée par l'OSI",
      "stack": "Stack",
      "selfHost": "Auto-hébergement",
      "portal": "Portail client",
      "managed": "Cloud managé"
    },
    "rows": [
      {
        "project": "Hook0",
        "license": "SSPL-1.0 pour le serveur, MIT pour les SDK",
        "osi": "Serveur : non. SDK : oui",
        "stack": "Rust, PostgreSQL 18+ (Pulsar + S3 en option)",
        "selfHost": "Docker Compose, Kubernetes",
        "portal": "API et tableau de bord des abonnements",
        "managed": "Hook0 Cloud, hébergé dans l'UE, offre gratuite puis à partir de 59 €/mois"
      },
      {
        "project": "Svix",
        "license": "MIT ; certaines fonctions du service hébergé ne sont pas dans le dépôt",
        "osi": "Oui",
        "stack": "Rust, PostgreSQL, Redis en option",
        "selfHost": "Docker Compose ou un seul conteneur",
        "portal": "App Portal, documenté pour le service hébergé",
        "managed": "Svix Cloud, gratuit jusqu'à 50 000 messages/mois"
      },
      {
        "project": "Convoy",
        "license": "Elastic License 2.0 ; édition Community gratuite limitée à un utilisateur, une organisation et deux projets",
        "osi": "Non (source disponible)",
        "stack": "Go, PostgreSQL, Redis",
        "selfHost": "Docker Compose, Helm",
        "portal": "Portal Links, dans l'offre auto-hébergée Premium payante",
        "managed": "Convoy Cloud"
      },
      {
        "project": "Hookdeck Outpost",
        "license": "Apache-2.0",
        "osi": "Oui",
        "stack": "Go, PostgreSQL, Redis, RabbitMQ ou SQS",
        "selfHost": "Docker Compose, Helm, Railway",
        "portal": "Portail par tenant inclus",
        "managed": "Hookdeck, 10 $ par million d'événements, les 50 000 premiers offerts"
      },
      {
        "project": "WebhookX",
        "license": "Apache-2.0 ; multi-tenant, gestion des secrets et connect-auth sous licence commerciale",
        "osi": "Oui, pour le code Apache-2.0",
        "stack": "Go, PostgreSQL 13+, Redis 6.2+",
        "selfHost": "Docker Compose ou binaire",
        "portal": "Aucun documenté",
        "managed": "Aucun documenté"
      }
    ]
  },
  "licenseUse": {
    "h2": "Ce que chaque licence te permet de faire avec un serveur de webhooks",
    "intro": "Le nom d'une licence ne dit pas à une équipe ce qu'elle a le droit de faire d'un serveur. Ce tableau répond à cette question pour les licences des cinq projets ci-dessus.",
    "columns": {
      "use": "Ce que tu veux faire",
      "sspl": "SSPL-1.0 (serveur Hook0)",
      "elv2": "Elastic License 2.0 (Convoy)",
      "permissive": "MIT ou Apache-2.0 (Svix, Hookdeck Outpost, WebhookX)"
    },
    "rows": [
      {
        "use": "Le faire tourner gratuitement sur tes serveurs",
        "sspl": "Oui, avec toutes les fonctions",
        "elv2": "Oui. L'édition Community gratuite de Convoy est limitée à un utilisateur, une organisation et deux projets",
        "permissive": "Oui. WebhookX garde le multi-tenant et la gestion des secrets sous licence commerciale"
      },
      {
        "use": "Envoyer les webhooks de ton propre produit à tes clients",
        "sspl": "Oui. La condition de la SSPL ne s'applique que si tu proposes Hook0 lui-même à des tiers comme service",
        "elv2": "Oui",
        "permissive": "Oui"
      },
      {
        "use": "Modifier le code et garder tes changements privés",
        "sspl": "Oui, sauf si tu proposes le Hook0 modifié à des tiers comme service. Le README de Hook0 demande aussi de ne pas contourner la fonction de clé de licence",
        "elv2": "Oui, mais tu ne peux ni retirer ni contourner les contrôles de clé de licence",
        "permissive": "Oui"
      },
      {
        "use": "Vendre le serveur de webhooks lui-même comme service hébergé",
        "sspl": "Seulement si tu publies le code source de toute la pile qui fait tourner le service",
        "elv2": "Non",
        "permissive": "Oui"
      },
      {
        "use": "Passer une politique qui n'accepte que les licences approuvées par l'OSI",
        "sspl": "Non pour le serveur. Les SDK Hook0 sont sous MIT",
        "elv2": "Non",
        "permissive": "Oui"
      }
    ],
    "note": "Une lecture en langage courant de chaque texte de licence, vérifiée le 24 décembre 2026. Ce n'est pas un avis juridique. Pour un cas limite, lis la licence elle-même ou demande à ton conseil."
  },
  "quickstart": {
    "h2": "Lance Hook0 sur ta machine en trois commandes",
    "intro": "Ces étapes viennent du guide Docker Compose de la documentation Hook0 (en anglais). La pile démarre PostgreSQL, l'API, l'output worker, le tableau de bord et Mailpit pour recevoir les e-mails de test. Le premier build compile le code Rust et prend quelques minutes.",
    "steps": [
      {
        "label": "Clone le dépôt",
        "code": "git clone https://gitlab.com/hook0/hook0.git\ncd hook0"
      },
      {
        "label": "Démarre la pile",
        "code": "docker compose -f docker-compose.yaml up --build --detach"
      },
      {
        "label": "Crée ton compte",
        "code": "curl http://localhost:8081/api/v1/register \\\n  -X POST \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"email\": \"you@example.com\", \"first_name\": \"Ada\", \"last_name\": \"Lovelace\", \"password\": \"a-long-passphrase\"}'"
      }
    ],
    "noteHtml": "Confirme ton adresse dans Mailpit sur http://localhost:8025, puis ouvre le tableau de bord sur http://localhost:8001. Le fichier Compose, les manifestes Kubernetes et le chart Helm du dépôt sont des configurations de développement. Ils coupent le contrôle des adresses cibles (<code>DISABLE_TARGET_IP_CHECK</code>) pour qu'une pile locale puisse livrer vers localhost. En production, suis le <a href=\"https://documentation.hook0.com/self-hosting\" class=\"text-indigo-400 hover:text-indigo-300 underline\">guide d'auto-hébergement</a> (en anglais) avec PostgreSQL 18 ou plus récent, et laisse ce réglage à <code>false</code>."
  },
  "comparison": {
    "h2": "Modèles de licence webhook comparés",
    "columns": {
      "criteria": "Critère",
      "sspl": "SSPL (Hook0)",
      "openCore": "Open-core (Svix)",
      "mit": "MIT (permissif)",
      "proprietary": "Propriétaire (SaaS fermé)"
    },
    "rows": [
      {
        "criteria": "Code source disponible",
        "sspl": "Oui, toute la base de code sur GitHub et GitLab",
        "openCore": "Partiel (cœur uniquement)",
        "mit": "Oui, sur GitHub",
        "proprietary": "Non"
      },
      {
        "criteria": "Audit du code",
        "sspl": "Chaque ligne, y compris l'infra",
        "openCore": "Cœur seulement, l'enterprise reste fermé",
        "mit": "Oui",
        "proprietary": "Non"
      },
      {
        "criteria": "Auto-hébergement possible",
        "sspl": "Oui, gratuit (Docker / K8s)",
        "openCore": "Oui, serveur cœur MIT ; on-prem supporté en Enterprise",
        "mit": "Oui, gratuit",
        "proprietary": "Non"
      },
      {
        "criteria": "Parité fonctionnelle (cloud = auto-hébergé)",
        "sspl": "Même base de code, toutes les fonctions",
        "openCore": "Éditions distinctes, fonctions cloisonnées",
        "mit": "Le cloud est un produit séparé",
        "proprietary": "Sans objet (cloud uniquement)"
      },
      {
        "criteria": "Risque de verrou éditeur",
        "sspl": "Faible, fork à tout moment, PostgreSQL standard",
        "openCore": "Moyen, les fonctions enterprise se perdent si tu pars",
        "mit": "Faible, MIT autorise le fork",
        "proprietary": "Élevé, pas de source, pas d'auto-hébergement"
      },
      {
        "criteria": "Souveraineté des données",
        "sspl": "Contrôle total (auto-hébergé ou Cloud UE)",
        "openCore": "Cloud US ou UE, ou auto-hébergement du cœur",
        "mit": "Auto-hébergement uniquement",
        "proprietary": "Cloud US, pas d'option d'auto-hébergement"
      },
      {
        "criteria": "Contributions communautaires",
        "sspl": "PR ouvertes sur toute la base de code",
        "openCore": "PR sur le cœur uniquement",
        "mit": "PR ouvertes",
        "proprietary": "Pas d'accès communauté"
      },
      {
        "criteria": "Restrictions de licence",
        "sspl": "Interdit de revendre en service managé",
        "openCore": "Les fonctions enterprise demandent une licence payante",
        "mit": "Aucune (permissif)",
        "proprietary": "Usage soumis aux conditions de l'éditeur"
      },
      {
        "criteria": "Licence approuvée par l'OSI",
        "sspl": "Non, la SSPL-1.0 n'est pas sur la liste de l'OSI",
        "openCore": "Cœur : oui (MIT) ; parties fermées : non",
        "mit": "Oui",
        "proprietary": "Non"
      }
    ]
  },
  "differentiators": {
    "h2": "Ce qui distingue Hook0",
    "cards": [
      {
        "icon": "audit",
        "title": "Auditer chaque ligne",
        "body": "Les webhooks transportent des payloads sensibles. Tes équipes sécurité et conformité relisent toute la base de code, API, worker, schéma de base, avant la mise en production. Pas de boîte noire propriétaire."
      },
      {
        "icon": "lock",
        "title": "Pas de verrou éditeur",
        "body": "Migre quand tu veux. Pas d'API propriétaire, pas de format de données propriétaire. Hook0 stocke tout dans du PostgreSQL standard. Si tu pars, tes données et la connaissance de ton infra partent avec toi."
      },
      {
        "icon": "cloud",
        "title": "Le Cloud quand tu veux",
        "body": "Démarre sur Hook0 Cloud pour la mise en production la plus rapide. Bascule en auto-hébergé plus tard pour la conformité ou la souveraineté des données, ou l'inverse. Même base de code, aucun effort de migration."
      }
    ]
  },
  "faq": {
    "h2": "Questions courantes",
    "items": [
      {
        "q": "Qu'est-ce qu'un serveur de webhooks open source ?",
        "a": "C'est le service qui envoie des appels HTTP vers les endpoints de tes clients quand un événement se produit dans ton produit, avec un code que tu peux lire et faire tourner sur ta propre infrastructure. Il stocke chaque événement, signe le payload, relance les livraisons en échec avec un délai croissant et journalise chaque tentative. Hook0, Svix, Convoy, Hookdeck Outpost et WebhookX font tous cela. Leurs licences diffèrent, comme le montre le tableau des licences plus haut, tout comme leurs dépendances et les fonctions incluses dans leur code gratuit."
      },
      {
        "q": "Quel est le meilleur outil open source de gestion des webhooks ?",
        "a": "Ça dépend du besoin et de ta politique de licences. Pour envoyer des webhooks à tes clients avec toutes les fonctions dans le code gratuit et un cloud hébergé dans l'UE à côté, Hook0 (open source, SSPL-1.0) convient. Si ton entreprise n'accepte que des licences approuvées par l'OSI, regarde le serveur Svix (MIT) ou Hookdeck Outpost (Apache-2.0) ; Outpost peut aussi livrer vers des files comme SQS et Kafka. Pour lancer un script à la réception d'un webhook, adnanh/webhook est plus simple que tous ceux-là. Pour inspecter les requêtes pendant le développement, prends webhook.site ou la CLI Hook0."
      },
      {
        "q": "Hook0 est-il open source ?",
        "a": "Oui. Hook0 est open source sous la licence SSPL-1.0. Chaque ligne de code est sur GitHub et GitLab. Il n'y a pas d'édition enterprise propriétaire. L'Open Source Initiative n'a pas approuvé la SSPL-1.0, comme l'explique une réponse plus bas."
      },
      {
        "q": "Quelle licence Hook0 utilise-t-il ?",
        "a": "SSPL-1.0 (Server Side Public License). Tu peux auto-héberger, modifier et auditer le code librement. La seule restriction, c'est de proposer Hook0 en service managé à des tiers sans ouvrir le code de ta stack."
      },
      {
        "q": "La SSPL est-elle une licence open source ?",
        "a": "Pas au sens de l'Open Source Initiative. La SSPL-1.0 ne figure pas sur la liste des licences approuvées par l'OSI (vérifié le 5 décembre 2026). On dit quand même Hook0 open source (SSPL-1.0) parce que tout le code du serveur est public, et tu peux le lire, le faire tourner, le modifier et l'auto-héberger sans payer. La SSPL ajoute une condition que l'OSI refuse. Si tu proposes Hook0 lui-même à des tiers en service managé, tu dois publier le code source de la stack qui le fait tourner. Les SDK de Hook0 sont sous MIT, une licence approuvée par l'OSI. Si ta politique n'accepte que des licences approuvées par l'OSI, Hookdeck Outpost et WebhookX (Apache-2.0) ou le serveur Svix (MIT) la respectent ; l'Elastic License 2.0 de Convoy, non."
      },
      {
        "q": "Qu'est-ce que l'auto-hébergement de Hook0 demande ?",
        "a": "Auto-héberger Hook0 demande Docker Compose ou Kubernetes et une base de données PostgreSQL. Tu gères ton infra, le scaling, les sauvegardes, les mises à jour et la supervision. Le binaire auto-hébergé est compilé depuis la même base de code que Hook0 Cloud, aucune fonction n'est retirée. Hook0 Cloud s'occupe de tout ça pour toi si tu préfères la voie managée."
      },
      {
        "q": "Quels sont les risques des outils webhook open-core ?",
        "a": "Les outils webhook open-core découpent leur base de code en une édition communautaire gratuite et une édition enterprise payante. Le risque : les fonctions sur lesquelles tu t'appuies aujourd'hui (SSO, supervision avancée, support de l'auto-hébergement) peuvent passer derrière le paywall à n'importe quel moment. Tu ne peux pas auditer les parties à code fermé pour la sécurité. Et si tu auto-héberges, tu fais tourner une version amputée. Hook0 évite ça, toute la base de code est disponible sous SSPL, sans édition enterprise."
      },
      {
        "q": "Hook0 est-il vraiment gratuit en auto-hébergement ?",
        "a": "Oui. Hook0 est open source et auto-hébergeable sans coût de licence. Hook0 Cloud ajoute l'infra managée, les mises à jour automatiques, l'hébergement UE, le support prioritaire et un SLA, pour que tu te concentres sur ton produit plutôt que sur l'exploitation d'une infra webhook. Démarre sur le tier gratuit du Cloud (100 events/jour, sans carte bancaire)."
      },
      {
        "q": "Existe-t-il une plateforme de webhooks open source qui soit aussi hébergée dans l'UE ?",
        "a": "Oui. Hook0 est open source (SSPL-1.0), et Hook0 Cloud fait tourner son plan de données sur Clever Cloud en France (dans l'UE) sur chaque offre. Beaucoup de services de webhooks hébergés dans l'UE sont fermés et cloud-only, donc vous ne pouvez ni lire le code ni le faire tourner vous-même. Avec Hook0, vous pouvez auditer le code, l'auto-héberger ou utiliser le cloud UE ; le CDN en frontal du cloud est Cloudflare (US), divulgué dans notre liste publique de sous-traitants."
      },
      {
        "q": "WebhookX est-il une bonne alternative open source pour envoyer des webhooks ?",
        "a": "WebhookX est une passerelle de webhooks en Go, sous Apache-2.0, qui reçoit, valide, transforme et livre des événements. Elle demande PostgreSQL 13+ et Redis 6.2+, et sa dernière version au 25 novembre 2026 est la v1.2.0. Le multi-tenant, la gestion des secrets et le plugin connect-auth demandent une licence commerciale, et son README ne documente ni cloud managé ni portail client. Si tu envoies des webhooks à beaucoup de clients et que tu veux isoler chaque tenant sans licence à part, Hook0 l'inclut dans le code SSPL-1.0."
      },
      {
        "q": "Qu'est-ce que Hookdeck Outpost, et que vaut-il face à Hook0 ?",
        "a": "Outpost est le moteur d'envoi de Hookdeck : Go, Apache-2.0, multi-tenant, avec un portail par tenant. Auto-hébergé, il tourne sur PostgreSQL, Redis et une file RabbitMQ ou SQS ; en version managée, Hookdeck facture 10 $ par million d'événements après les 50 000 premiers. Hook0 tourne sur PostgreSQL seul dans la plupart des cas, avec Pulsar et S3 seulement pour les gros débits, et son cloud managé est hébergé dans l'UE."
      },
      {
        "q": "Puis-je utiliser Hook0 sous SSPL pour envoyer les webhooks de mon propre SaaS ?",
        "a": "Oui. Auto-héberger Hook0 pour livrer les webhooks de ton produit à tes clients est gratuit et n'ajoute aucune obligation. La condition de la SSPL s'applique quand tu proposes Hook0 lui-même à des tiers comme service managé. Dans ce cas, tu dois publier le code source de la pile qui le fait tourner."
      },
      {
        "q": "Hook0 gère-t-il les signatures Standard Webhooks ?",
        "a": "Oui, en option sur les instances auto-hébergées. Mets STANDARD_WEBHOOKS_SIGNATURE_ENABLED=true sur l'output worker et chaque livraison porte les en-têtes webhook-id, webhook-timestamp et webhook-signature, à côté de l'en-tête X-Hook0-Signature propre à Hook0. L'option est désactivée par défaut."
      },
      {
        "q": "Vers quelles destinations Hook0 livre-t-il ?",
        "a": "Des endpoints HTTP et HTTPS. Hook0 n'écrit ni dans des files de messages, ni dans du stockage objet, ni dans des bus d'événements. Si tu as besoin de SQS, Kafka, S3 ou EventBridge comme destinations, Hookdeck Outpost les propose."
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
    "scope": "Cette page compare des serveurs de webhooks open source ou à source disponible sur la licence, la stack, l'auto-hébergement, le portail client et l'offre managée. Les faits viennent du dépôt public, de la documentation et de la page de prix de chaque projet.",
    "sources": [
      {
        "label": "Open Source Initiative : liste des licences approuvées",
        "url": "https://opensource.org/licenses",
        "consulted": "2026-12-05"
      },
      {
        "label": "Code source, licence et dépendances de Svix sur GitHub",
        "url": "https://github.com/svix/svix-webhooks",
        "consulted": "2026-12-05"
      },
      {
        "label": "Documentation de l'App Portal de Svix",
        "url": "https://docs.svix.com/app-portal",
        "consulted": "2026-11-25"
      },
      {
        "label": "Tarifs de Svix",
        "url": "https://www.svix.com/pricing/",
        "consulted": "2026-11-24"
      },
      {
        "label": "Code source et licence de Convoy sur GitHub",
        "url": "https://github.com/frain-dev/convoy",
        "consulted": "2026-12-05"
      },
      {
        "label": "Guide d'installation Kubernetes de Convoy",
        "url": "https://getconvoy.io/docs/deployment/install-convoy/kubernetes",
        "consulted": "2026-11-25"
      },
      {
        "label": "Tarifs de Convoy",
        "url": "https://www.getconvoy.io/pricing",
        "consulted": "2026-11-25"
      },
      {
        "label": "Code source et licence de Hookdeck Outpost sur GitHub",
        "url": "https://github.com/hookdeck/outpost",
        "consulted": "2026-12-24"
      },
      {
        "label": "Tarifs de Hookdeck Outpost",
        "url": "https://hookdeck.com/outpost/pricing",
        "consulted": "2026-11-25"
      },
      {
        "label": "Code source et licence de WebhookX sur GitHub",
        "url": "https://github.com/webhookx-io/webhookx",
        "consulted": "2026-12-05"
      },
      {
        "label": "Notes de version WebhookX v1.2.0",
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
    "h2": "Pour aller plus loin (en anglais)",
    "links": [
      { "label": "Self-Hosted Webhooks", "href": "/self-hosted-webhooks" },
      { "label": "Hook0 vs Svix", "href": "/hook0-vs-svix" },
      { "label": "Hook0 vs Hookdeck", "href": "/hook0-vs-hookdeck" },
      { "label": "Hook0 vs Convoy", "href": "/hook0-vs-convoy" },
      { "label": "Build vs Buy Webhooks", "href": "/build-vs-buy-webhooks" },
      { "label": "Hook0 Alternatives", "href": "/hook0-alternatives" },
      { "label": "Tarifs de Hook0 Cloud", "href": "/fr/tarifs" }
    ]
  }
};
