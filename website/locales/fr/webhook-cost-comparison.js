// Per-page strings for webhook-cost-comparison (FR).
// /humanizer pro appliqué. Tutoiement. Pas d'em-dash, pas de middle-dot.
// Hook0 = « open source (SSPL-1.0) », JAMAIS « open source » nu (SSPL hors OSI, risque L121-1).
// Chiffres Hook0 vérifiés dans locales/en/pricing.js + src/includes/_pricing.ejs.
// Chiffres concurrents relevés sur leurs pages tarifs publiques le 2026-12-24
// (limites des paliers Convoy Cloud : 2026-10-15 ; la page n'affiche plus que le prix d'entrée Pro à 99 $).
// Un prix illisible sur une page publique reste hors du tableau : la case le dit.
module.exports = {
  pageTitle: 'Comparatif tarifs webhook 2026 : Svix, Hookdeck, Hook0, Convoy',
  pageDescription: 'Coût mensuel de Svix, Hookdeck, Hook0, Convoy, Hookbase, Webhook Relay et QStash à 1M, 5M et 10M d\'events, offres gratuites, coûts cachés. Prix du 24/12/2026.',
  pageModified: '2026-12-24',
  breadcrumb: 'Comparatif de coût webhook',
  track: 'fr-comparatif-cout-webhook',
  tldr: {
    h2: 'Combien coûte un service webhook à 1, 5 ou 10 millions d\'events par mois ?',
    body: "Sur les prix publics relevés le 24 décembre 2026, à 1M, 5M et 10M d'events par mois : Hook0 Pro coûte 190 €, environ 390 € et environ 890 € ; Svix Basic environ 115 $, 515 $ et 1 015 $ ; Hookdeck Outpost 9,50 $, 49,50 $ et 99,50 $ sur son palier Starter, hébergé aux États-Unis uniquement ; Upstash QStash 10 $, 50 $ et 100 $ à l'usage ; Webhook Relay 53,99 $, 151,99 $ et 251,99 $ en facturation annuelle ; Convoy Cloud Pro un forfait de 99 $ tant que le trafic reste sous 25 events par seconde ; Hookbase 79 $ et 229 $, sans prix public à 10M parce que son plafond de dépense s'arrête à 237 $. Outpost et QStash sont les moins chers à l'event. Hook0 est l'option qui inclut la résidence des données en UE sur chaque plan, avec un serveur open source (SSPL-1.0) que tu peux auto-héberger gratuitement. Rétention, sièges, plafonds de débit et comportement au-delà du quota déplacent le vrai total ; le tableau des coûts cachés ci-dessous montre où.",
  },
  hero: {
    titleBefore: 'Comparatif du coût des webhooks :',
    titleAccent: 'ce que tu paies vraiment en 2026',
    subtitle: 'Sept services webhook, sept modèles de facturation. Les prix publics de Hook0, Svix, Hookdeck (Outpost et Event Gateway), Convoy, Hookbase, Webhook Relay et Upstash QStash sont posés ici sur les mêmes volumes, de 100 000 à 10 millions d\'events par mois, avec les astérisques que les pages tarifs ont tendance à oublier.',
    ctaPrimary: 'Démarrer gratuitement',
    ctaSecondary: 'Voir les tarifs Hook0',
    microcopy: '100 events/jour gratuits. Sans carte bancaire. Open source (SSPL-1.0).',
  },
  socialProof: true,
  costTable: {
    h2: 'Prix mensuel par volume d\'events',
    subtitle: 'Plans cloud managés uniquement, prix publics relevés le 24 décembre 2026. Hookdeck Event Gateway reçoit des webhooks au lieu d\'en envoyer, et QStash est une file de messages hébergée ; ils figurent ici parce que les équipes les comparent sur le prix. L\'auto-hébergement est traité plus bas.',
    caption: 'Prix mensuel de chaque service webhook managé à 100k, 1M, 5M et 10M d\'events par mois, avec son option de résidence des données en UE.',
    headers: {
      provider: 'Service',
      volumes: ['100k events/mois', '1M events/mois', '5M events/mois', '10M events/mois'],
      eu: 'Résidence des données en UE (prix d\'entrée)',
    },
    rows: [
      {
        provider: 'Hook0 Cloud¹',
        highlight: true,
        cells: ['59 € (Startup)', '190 € (Pro)', '≈ 390 € (Pro + dépassement)', '≈ 890 € (Pro + dépassement)'],
        eu: 'Incluse sur tous les plans, tier gratuit compris. Plan de données hébergé en France (Clever Cloud).⁸',
      },
      {
        provider: 'Svix Basic²',
        highlight: false,
        cells: ['≈ 25 $', '≈ 115 $', '≈ 515 $', '≈ 1 015 $'],
        eu: 'Régions isolées de résidence des données (US, UE) listées sur tous les plans ; le DPA EEE démarre sur Professional. Svix est une société de droit américain.',
      },
      {
        provider: 'Svix Professional³',
        highlight: false,
        cells: ['≈ 495 $', '≈ 585 $', '≈ 985 $', '≈ 1 485 $'],
        eu: 'Dès 490 $/mois : DPA EEE inclus, UE parmi les régions documentées.',
      },
      {
        provider: 'Hookdeck Outpost (managé)⁴',
        highlight: false,
        cells: ['0,50 $', '9,50 $', '49,50 $', '99,50 $'],
        eu: 'Starter est hébergé aux États-Unis uniquement. Les régions UE et Asie démarrent sur Growth : 499 $/mois plus 10 $ par million d\'events.',
      },
      {
        provider: 'Hookdeck Event Gateway (entrante, Team)⁵',
        highlight: false,
        cells: ['41,70 $', '68,70 $', '188,70 $', '288,70 $'],
        eu: 'Aucune région indiquée sur la page tarifs. Hookdeck est une société canadienne.',
      },
      {
        provider: 'Convoy Cloud⁶',
        highlight: false,
        cells: ['99 $ (Pro)', '99 $ (Pro)', '99 $ (Pro)', '99 $ (Pro)'],
        eu: 'Région UE choisie à l\'inscription sur Pro et Premium. L\'adresse de la société Convoy est à San Francisco.',
      },
      {
        provider: 'Hookbase⁷',
        highlight: false,
        cells: ['29 $ (Pro)', '79 $ (Pro ou Business)', '229 $ (Business)', 'Pas de prix public (au-delà du plafond de 237 $)'],
        eu: 'Aucune région indiquée sur la page tarifs.',
      },
      {
        provider: 'Webhook Relay (sortant)⁹',
        highlight: false,
        cells: ['8,99 $ (Basic)', '53,99 $ (Basic + 9 packs)', '151,99 $ (Business + 4 packs)', '251,99 $ (Business + 9 packs)'],
        eu: 'Aucune région indiquée sur la page tarifs.',
      },
      {
        provider: 'Upstash QStash¹⁰',
        highlight: false,
        cells: ['1 $', '10 $', '50 $', '100 $'],
        eu: 'Aucune région indiquée sur la page tarifs.',
      },
    ],
    footnotes: [
      '¹ Les quotas Hook0 sont journaliers ; les chiffres supposent des events répartis uniformément sur un mois de 30 jours. Startup (59 €/mois) couvre jusqu\'à 30 000 events/jour, puis 0,003 €/event. Pro (190 €/mois, ou 1 824 €/an avec la remise annuelle de 20 %) couvre jusqu\'à 100 000 events/jour, puis 0,0001 €/event. Les souscriptions et les relances sont gratuites, et le dépassement ne bloque jamais la livraison.',
      '² Svix Free s\'arrête à 50 000 messages par mois, sans dépassement payant et avec une limite de 50 msg/s ; il n\'est donc pas chiffré ici. Basic démarre à 20 $/mois avec 50 000 messages inclus, puis 0,0001 $ le message, avec une limite de 200 msg/s et jusqu\'à 30 jours de rétention des payloads. Les relances et les messages filtrés par Svix sont gratuits ; chaque tranche de 64 Kio de payload compte pour un message.',
      '³ Svix Professional démarre à 490 $/mois avec 50 000 messages inclus, puis 0,0001 $/message, avec 800 msg/s et jusqu\'à 90 jours de rétention. SOC 2 Type II et le DPA EEE démarrent sur ce plan. Des remises de volume sont possibles sur demande, les chiffres à 5M et 10M sont donc des bornes hautes.',
      '⁴ Hookdeck Outpost managé, palier Starter : les 50 000 premiers events du mois sont gratuits, puis 10 $ par million, sans abonnement de base et avec 7 jours de rétention. Les relances ne sont pas facturées ; un event compte une fois par destination livrée. SSO, RBAC et la région UE démarrent sur Growth, à 499 $/mois plus les mêmes 10 $ par million.',
      '⁵ Hookdeck Event Gateway est le produit entrant, qui reçoit, met en file et relaie les webhooks de services tiers. Developer est gratuit jusqu\'à 10 000 events par mois, avec 3 jours de rétention ; au-delà, le dashboard se verrouille jusqu\'à la période suivante. Team démarre à 39 $/mois avec 10 000 events inclus, puis 3,00 $ les 100k events jusqu\'à 5M et 2,00 $ les 100k de 5M à 10M. Growth applique le même compteur à partir de 499 $/mois. Les relances sont incluses, 5 events/s par destination aussi (au-delà, à partir de 3,00 $ par event/s supplémentaire et par mois), et les requêtes écartées au-delà de 100 000 coûtent 2,50 $ le million.',
      '⁶ Convoy Cloud est un forfait au débit, sans facturation à l\'event. Pro coûte 99 $/mois (page tarifs, 24 décembre 2026). Relevé le 15 octobre 2026 : Pro couvre jusqu\'à 25 events par seconde avec 7 jours de rétention, Premium coûte 499 $/mois avec des limites sur mesure ; la page actuelle n\'affiche plus ces limites. 25 events par seconde couvrent 10M d\'events par mois seulement si le trafic est régulier ; un trafic en rafales peut demander Premium. Rien ne reste gratuit après l\'essai cloud de 14 jours (1 projet, 100 events/jour). En auto-hébergé : Community est gratuit, le palier Premium est licencié à 999 $/mois forfaitaires, infrastructure non comprise.',
      '⁷ Hookbase gère les webhooks entrants et sortants. Chaque case donne son plan le moins cher à ce volume : Pro coûte 29 $/mois avec 500 000 events, puis 0,10 $ les 1 000 ; Business 79 $/mois avec 2M d\'events, puis 0,05 $ les 1 000. Starter coûte 7 $/mois pour 25 000 events, puis 0,50 $ les 1 000. Chaque plan payant a un plafond de dépense égal à 3 fois son prix de base (237 $ sur Business) ; au plafond, les nouveaux events sont refusés jusqu\'à la remise à zéro mensuelle, et les clients Business contactent Hookbase pour aller plus loin. 10M d\'events coûteraient 479 $ au tarif de dépassement affiché, au-dessus de ce plafond. Le plan gratuit refuse les nouveaux webhooks au-delà de 1 000 events.',
      '⁸ Le plan de données Hook0 (API et base de données) tourne chez Clever Cloud en France, opéré par une société française. Cloudflare (USA) sert de CDN et figure dans notre DPA.',
      '⁹ Webhooks sortants de Webhook Relay, prix mensuels en facturation annuelle tels qu\'affichés sur sa page tarifs (Basic à 107,88 $/an). Un message correspond à une publication acceptée, et ni l\'envoi vers plusieurs endpoints ni les relances ne comptent en plus. Basic (8,99 $) inclut 100k messages, Business (71,99 $) 1M, Pro (224,99 $) 5M. Les packs de messages supplémentaires coûtent 5 $ les 100k sur Basic, 20 $ le million sur Business et 50 $ les 5M sur Pro. Chaque case donne la combinaison la moins chère. Sans pack, une publication au-delà du quota est refusée avec un HTTP 429 jusqu\'à la période suivante.',
      '¹⁰ Upstash QStash est une file de messages HTTP hébergée, avec relances et file de lettres mortes. Pay as You Go coûte 1 $ les 100 000 messages, avec 7 jours de logs. Le plan gratuit couvre 1 000 messages par jour. Les plans Fixed coûtent 180 $/mois pour 1M de messages par jour et 420 $/mois pour 10M par jour, rentables seulement au-delà d\'environ 18M de messages par mois.',
    ],
    pricesChecked: 'Prix relevés sur les pages tarifs publiques le 24 décembre 2026, sauf les limites des paliers Convoy Cloud, relevées le 15 octobre 2026. Requeue et HostedHooks ne publiaient ce jour-là aucun prix lisible ; ils restent hors du tableau. Un chiffre périmé ? Signale-le, il sera corrigé.',
  },
  hiddenCosts: {
    h2: 'Coûts cachés : rétention, sièges, débit et comportement au-delà du quota',
    subtitle: 'Le prix affiché couvre les events. Ces lignes font le reste de la facture. Relevé le 24 décembre 2026 sur chaque page tarifs ; « non indiqué » veut dire que la page ne le dit pas.',
    caption: 'Rétention, sièges d\'équipe, comportement au-delà du volume inclus, limites de débit et frais liés au payload ou à l\'egress pour chaque service webhook.',
    headers: {
      provider: 'Service',
      retention: 'Rétention',
      seats: 'Sièges d\'équipe',
      overLimit: 'Au-delà du volume inclus',
      throughput: 'Débit',
      extras: 'Taille du payload, egress et options',
    },
    rows: [
      {
        provider: 'Hook0 Cloud',
        highlight: true,
        cells: [
          '7 jours (Developer), 14 jours (Startup), 30 jours (Pro) ; rétention plus longue sur demande',
          '1 (Developer), 25 (Startup), illimités (Pro)',
          'Le plan gratuit répond HTTP 429 ; les plans payants facturent le dépassement à l\'event sans jamais bloquer la livraison',
          'Aucune limite de débit sur la page tarifs',
          'Aucun frais d\'egress ni de taille de payload ; IP sources statiques sur demande (Pro)',
        ],
      },
      {
        provider: 'Svix',
        highlight: false,
        cells: [
          '7 jours (Free), 30 jours (Basic), 90 jours (Professional)',
          'Illimités sur tous les plans',
          'Free n\'a pas de dépassement payant ; les plans payants facturent 0,0001 $ le message',
          '50 msg/s (Free), 200 msg/s (Basic), 800 msg/s (Professional)',
          'Chaque tranche de 64 Kio de payload compte pour un message ; rapport SOC 2 et DPA EEE dès 490 $/mois',
        ],
      },
      {
        provider: 'Hookdeck Outpost',
        highlight: false,
        cells: [
          '7 jours (Starter), 30 jours (Growth)',
          'Illimités',
          'Facturé 10 $ par million d\'events',
          'Non indiqué',
          'SSO, RBAC et régions UE ou Asie demandent Growth (499 $/mois)',
        ],
      },
      {
        provider: 'Hookdeck Event Gateway',
        highlight: false,
        cells: [
          '3 jours (Developer), 7 jours (Team), 30 jours (Growth)',
          '1 (Developer), illimités (payants)',
          'Developer verrouille le dashboard au-delà de 10 000 events ; les plans payants facturent aux 100k',
          '5 events/s par destination, au-delà à partir de 3,00 $ par event/s et par mois',
          'Requêtes écartées au-delà de 100 000 : 2,50 $ le million ; SSO dès 499 $/mois',
        ],
      },
      {
        provider: 'Convoy Cloud',
        highlight: false,
        cells: [
          '7 jours sur Pro (relevé le 15 octobre 2026)',
          'Non indiqué',
          'Forfait ; aucun dépassement à l\'event',
          '25 events/s sur Pro (relevé le 15 octobre 2026) ; Premium au-delà',
          'Non indiqué',
        ],
      },
      {
        provider: 'Hookbase',
        highlight: false,
        cells: [
          '3 jours (Free), 7 jours (Starter), 30 jours (Pro), 90 jours (Business)',
          'Non indiqué',
          'Dépassement facturé jusqu\'à un plafond de 3 fois le prix de base, puis nouveaux events refusés',
          'Non indiqué',
          'Chiffrement de champs dans le tableau des fonctions ; SSO sur Business',
        ],
      },
      {
        provider: 'Webhook Relay',
        highlight: false,
        cells: [
          'Durée non indiquée (« long log retention » sur Business)',
          '0 (Free, Basic), 5 (Business), 10 (Pro)',
          'HTTP 429 au-delà du quota de messages, sauf achat d\'un pack',
          'Non indiqué',
          'Prix affichés en facturation annuelle ; tunnels inclus sur les plans payants',
        ],
      },
      {
        provider: 'Upstash QStash',
        highlight: false,
        cells: [
          'Logs : 3 jours (Free), 7 jours (Pay as You Go), 14 jours (Fixed)',
          'Non indiqué',
          'Pay as You Go facture chaque message ; Free s\'arrête à 1 000 par jour',
          'Non indiqué',
          'Taille de message de 1 Mo à 50 Mo selon le plan ; le chiffrement au repos fait partie d\'un Prod Pack à 200 $/mois',
        ],
      },
    ],
  },
  freeTiers: {
    h2: 'Quels services webhook ont une offre gratuite ?',
    intro: 'Réponses courtes, relevées le 24 décembre 2026.',
    items: [
      { name: 'Hook0', answer: 'Oui. Developer est gratuit sans limite de durée : 100 events par jour, 1 développeur, 7 jours de rétention, sans carte bancaire. Les events au-delà du quota du jour reçoivent un HTTP 429.' },
      { name: 'Svix', answer: 'Oui. Free couvre 50 000 messages par mois à 50 msg/s avec 7 jours de rétention, sans dépassement payant.' },
      { name: 'Hookdeck Event Gateway', answer: 'Oui. Developer coûte 0 $ pour 10 000 events par mois, 3 jours de rétention et 1 utilisateur. Au-delà de 10 000 events, le dashboard se verrouille jusqu\'à la période suivante.' },
      { name: 'Hookdeck Outpost', answer: 'Dans les faits, oui. Les 50 000 premiers events du mois sont gratuits sur Starter, puis 10 $ par million, en région US uniquement.' },
      { name: 'Convoy', answer: 'Pas d\'offre cloud gratuite : Cloud commence par un essai de 14 jours (1 projet, 100 events par jour). L\'édition Community auto-hébergée est gratuite.' },
      { name: 'Hookbase', answer: 'Oui. Free couvre 1 000 events par mois avec 3 jours de rétention. Au-delà, les nouveaux webhooks sont refusés.' },
      { name: 'Webhook Relay', answer: 'Oui. Free inclut 50 000 messages sortants par mois pour 50 clients au plus, plus 150 webhooks entrants. Au-delà du quota, la publication répond HTTP 429.' },
      { name: 'Upstash QStash', answer: 'Oui. Free couvre 1 000 messages par jour avec 3 jours de logs.' },
    ],
  },
  methodology: {
    h2: 'Comment lire ce tableau',
    items: [
      'Plans cloud managés uniquement. L\'auto-hébergement (licences plus infrastructure) est comparé dans la section suivante.',
      'Devises telles que publiées : euros pour Hook0, dollars pour les autres. Aucune conversion appliquée.',
      'Hook0 facture par event plutôt que par livraison, si bien qu\'un event qui part vers plusieurs souscriptions, relances comprises, compte une seule fois. Svix facture par message, Hookdeck Outpost par event et par destination, Hookdeck Event Gateway par event en paliers dégressifs, Convoy Cloud un forfait par palier de débit, Hookbase un plan mensuel plus un dépassement aux 1 000 events, Webhook Relay un plan plus des packs de messages, QStash au message.',
      'Chaque case donne la combinaison publiée la moins chère à ce volume. Un prix illisible sur une page publique reste hors du tableau.',
      'Le prix affiché n\'est pas le TCO, car rétention, débit, résidence des données en UE, support et conformité varient fortement d\'un plan à l\'autre. Le tableau des coûts cachés et les notes portent les réserves.',
    ],
  },
  selfHost: {
    h2: 'TCO auto-hébergé : la licence est gratuite, les ops ne le sont pas',
    intro: 'Hook0, Svix, Hookdeck Outpost et Convoy tournent tous sur ta propre infrastructure. La ligne licence est ce qui les distingue ; tout le reste coûte pareil.',
    cards: [
      {
        title: 'Hook0 (SSPL-1.0)',
        body: 'Open source (SSPL-1.0) : le serveur complet est publié, rien n\'est retenu pour un palier enterprise. Licence à 0 €. Tourne sur Docker Compose ou Kubernetes avec PostgreSQL.',
      },
      {
        title: 'Svix (MIT, open-core)',
        body: 'Le cœur du serveur est en MIT, mais plusieurs fonctions enterprise restent fermées, et le déploiement on-prem supporté fait partie du plan Enterprise. Licence à 0 $ pour le cœur.',
      },
      {
        title: 'Hookdeck Outpost (Apache 2.0)',
        body: 'Outpost est en Apache 2.0 sans fork privé, si bien que le code auto-hébergé est le même que le managé. Licence à 0 $. Le service managé ajoute le scaling serverless, SOC 2, SSO, RBAC et le support.',
      },
      {
        title: 'Convoy (Elastic License v2)',
        body: 'Source disponible : la licence interdit de proposer Convoy en service managé. Community est gratuit ; le palier Premium (transformations JS, RBAC, portail en marque blanche) est licencié à 999 $/mois.',
      },
    ],
    opsCard: {
      title: 'La facture que personne ne met sur sa page tarifs',
      body: 'Quelle que soit la licence, l\'auto-hébergement coûte à peu près pareil : du compute pour l\'API et les workers, un PostgreSQL de production (plus des files ou Redis selon le produit), le monitoring, les sauvegardes, les patchs de sécurité, les montées de version et une astreinte. Ces lignes se moquent du logo sur le dépôt. Compare les licences et les fonctions, puis chiffre les ops honnêtement : elles dépassent vite un abonnement à 59 € ou 490 $.',
      close: 'C\'est aussi la raison pour laquelle Hook0 publie les deux : Hook0 Cloud quand tu veux les ops incluses, l\'auto-hébergement quand tu as l\'équipe plateforme pour.',
    },
  },
  faq: {
    h2: 'Questions sur le coût des webhooks',
    items: [
      {
        q: 'Combien coûte Hook0 ?',
        a: 'Hook0 Cloud a un tier Developer gratuit : 100 events/jour, sans carte bancaire. Startup coûte 59 €/mois pour jusqu\'à 30 000 events/jour, puis 0,003 €/event. Pro coûte 190 €/mois pour jusqu\'à 100 000 events/jour, puis 0,0001 €/event, ou 1 824 €/an avec la remise annuelle de 20 %. Enterprise est sur devis. Auto-héberger le code open source (SSPL-1.0) est gratuit.',
      },
      {
        q: 'Combien coûte un service webhook à 1 million d\'events par mois ?',
        a: 'À 1M events/mois sur les prix publics relevés le 24 décembre 2026 : Hook0 Pro coûte 190 €, Svix Basic environ 115 $ (Professional environ 585 $), Hookdeck Outpost managé 9,50 $, l\'Event Gateway entrante de Hookdeck 68,70 $ sur Team, Convoy Cloud Pro 99 $ forfaitaires, Hookbase 79 $, Webhook Relay 53,99 $ en facturation annuelle et Upstash QStash 10 $. En auto-hébergé, Convoy Community est gratuit et sa licence Premium coûte 999 $/mois. Le prix à l\'event n\'est qu\'une partie de la facture : rétention, débit, résidence des données en UE, support et conformité varient fortement entre ces plans.',
      },
      {
        q: 'Combien coûte un service webhook à 5 ou 10 millions d\'events par mois ?',
        a: 'Sur les prix publics relevés le 24 décembre 2026, à 5M d\'events par mois : Hook0 Pro coûte environ 390 €, Svix Basic environ 515 $ (Professional environ 985 $), Hookdeck Outpost 49,50 $, Hookdeck Event Gateway Team 188,70 $, Convoy Cloud Pro 99 $, Hookbase Business 229 $, Webhook Relay 151,99 $ et QStash 50 $. À 10M : Hook0 environ 890 €, Svix Basic environ 1 015 $ (Professional environ 1 485 $), Outpost 99,50 $, Event Gateway 288,70 $, Convoy 99 $, Webhook Relay 251,99 $ et QStash 100 $. Hookbase ne publie aucun prix à 10M : son plafond de dépense Business s\'arrête à 237 $. Le forfait de Convoy ne tient que sous 25 events par seconde ; 10M d\'events par mois répartis uniformément font environ 3,9 par seconde, donc les rafales comptent plus que le total mensuel. Le chiffre d\'Outpost est celui de son palier Starter, hébergé aux États-Unis uniquement ; sa région UE démarre à 499 $/mois sur Growth.',
      },
      {
        q: 'Combien coûte un service webhook au-delà de 10 millions d\'events par mois ?',
        a: 'À 2 millions d\'events par jour (environ 60M par mois), sur les prix catalogue relevés le 24 décembre 2026 : Hook0 Pro coûte environ 5 890 €, Svix Basic environ 6 015 $, Hookdeck Outpost 599,50 $, Hookdeck Event Gateway Team 688,70 $ plus le débit payant au-delà de 5 events/s par destination, Webhook Relay 774,99 $ en facturation annuelle et Upstash QStash 420 $ sur son plan Fixed à 10M par jour. À 10 000 events par minute (environ 432M par mois) : Hook0 Pro environ 43 090 €, Svix Basic environ 43 215 $, Outpost 4 319,50 $, Event Gateway 2 898,70 $ plus le débit, Webhook Relay 4 524,99 $ et QStash environ 4 320 $ à l\'usage. Hookbase et Convoy ne publient aucun prix à ces volumes. À cette échelle, chaque éditeur, Hook0 compris, vend un plan Enterprise avec un tarif de volume : ces chiffres sont des bornes hautes, et un devis s\'impose.',
      },
      {
        q: 'Quels coûts cachés prévoir dans le budget d\'un service webhook ?',
        a: 'Six postes apparaissent rarement dans le prix affiché. Le dépassement : au-delà du volume inclus, tu paies à l\'event, et certains plans refusent les events en trop au lieu de les facturer (le plan Developer de Hook0 répond HTTP 429, Webhook Relay répond HTTP 429 sans pack de messages, Hookbase refuse les events à un plafond de dépense de 3 fois le prix de base ; les plans payants Hook0 facturent le dépassement sans jamais bloquer la livraison). La rétention : l\'historique des logs grandit avec le plan, de 3 jours sur certains tiers gratuits à 30 ou 90 jours sur les plans payants. Les sièges : Hook0 Startup inclut 25 développeurs et Webhook Relay Business 5 membres, tandis que Svix et Hookdeck indiquent des membres illimités. Les plafonds de débit : Svix Free est limité à 50 messages par seconde, et Hookdeck Event Gateway inclut 5 events par seconde par destination. La taille du payload : Svix compte chaque tranche de 64 Kio comme un message. Les fonctions d\'équipe : SSO et RBAC arrivent souvent sur un tier supérieur, comme chez Hookdeck Outpost, où ils commencent avec le tier Growth à 499 $/mois. En auto-hébergement, la licence peut être gratuite, mais le calcul, PostgreSQL, la supervision, les montées de version et l\'astreinte ne le sont pas.',
      },
      {
        q: 'Hookdeck a-t-il un tier gratuit ?',
        a: 'Oui, sur son Event Gateway entrante : le plan Developer est à 0 $/mois jusqu\'à 10 000 events, avec 3 jours de rétention et 1 utilisateur (page tarifs Hookdeck, relevée le 24 décembre 2026). Au-delà de 10 000 events, le dashboard se verrouille jusqu\'à la période suivante. Outpost, son produit sortant, est gratuit pour les 50 000 premiers events du mois, puis facturé 10 $ par million d\'events sans minimum mensuel, comme le montre le tableau ci-dessus. Hook0 a un tier gratuit pour envoyer des webhooks : 100 events par jour, sans carte bancaire, hébergé en UE.',
      },
      {
        q: 'Hookdeck est-il cher pour une petite équipe ?',
        a: 'Pour les webhooks sortants, Hookdeck Outpost Starter n\'a pas d\'abonnement de base : 10 $ par million d\'events après les 50 000 premiers du mois, soit 9,50 $ pour 1M d\'events. Pour une équipe, le coût se situe ailleurs : SSO, le rôle en lecture seule et la région UE démarrent sur Growth à 499 $ par mois. L\'Event Gateway entrante démarre à 39 $ par mois sur Team, puis 3,00 $ les 100k events. Hook0 Startup coûte 59 € par mois avec 25 développeurs et l\'hébergement en UE inclus.',
      },
      {
        q: 'Svix a-t-il une offre gratuite ?',
        a: 'Oui. Svix Free couvre 50 000 messages par mois jusqu\'à 50 messages par seconde, avec 7 jours de rétention des payloads et sans carte bancaire (page tarifs Svix, relevée le 24 décembre 2026). Faute de dépassement payant, un mois plus chargé impose de passer sur Basic, à partir de 20 $ par mois plus 0,0001 $ par message au-delà de 50 000.',
      },
      {
        q: 'Pourquoi Hookdeck Outpost est-il tellement moins cher à l\'event ?',
        a: '10 $ par million d\'events est un prix de livraison réellement bas, et Hook0 ne prétend pas le contraire. Outpost managé est une infrastructure de livraison sortante facturée à l\'usage, hébergée aux États-Unis sur ce palier Starter. Hook0 vend des plans forfaitaires qui incluent le dashboard, le filtrage par souscription sur des attributs métier, 7 à 30 jours de rétention selon le plan, un plan de données en UE et une option on-premise. Selon ce dont tu as besoin, l\'un ou l\'autre peut être le total le moins cher.',
      },
      {
        q: 'Quels services webhook hébergés chiffrent les payloads stockés, et est-ce payant ?',
        a: 'Peu de pages tarifs le disent. Le 24 décembre 2026, Upstash QStash classait le chiffrement au repos dans un Prod Pack facturé 200 $ par mois en plus du plan, et Hookbase listait le chiffrement de champs dans son tableau des fonctions. Les pages tarifs de Svix et Hookdeck ne mentionnent pas le chiffrement au repos. Hook0 livre chaque payload en TLS avec une signature HMAC, et les mesures de sécurité côté stockage figurent à l\'annexe 2 de notre DPA. Pour tout éditeur, c\'est dans le DPA que se vérifie la protection des payloads stockés.',
      },
      {
        q: 'Quels services webhook incluent un tunnel local, et à quel prix ?',
        a: 'Webhook Relay inclut des tunnels bidirectionnels dans ses plans payants : 8 sur Basic (8,99 $ par mois en facturation annuelle), 20 sur Business et 50 sur Pro. Hookbase inclut 1 tunnel sur Free, 5 sur Starter (7 $) et des tunnels illimités sur Pro (29 $). Un tunnel autonome comme ngrok a un plan gratuit avec 20 000 requêtes et 1 Go de données sortantes, puis Hobbyist à 10 $ par mois ou le paiement à l\'usage à partir de 20 $ par mois plus 1 $ les 100 000 requêtes et 0,10 $ le Go sortant. Hook0 n\'inclut pas de tunnel : il envoie les webhooks vers les endpoints que tes clients enregistrent.',
      },
      {
        q: 'Auto-héberger un service webhook est-il vraiment gratuit ?',
        a: 'La licence l\'est en général : Hook0 (SSPL-1.0), le cœur de Svix (MIT) et Hookdeck Outpost (Apache 2.0) ne coûtent rien à faire tourner toi-même, tandis que Convoy est gratuit en Community et à 999 $/mois pour les fonctions Premium. L\'infrastructure et l\'exploitation ne sont jamais gratuites : compute, PostgreSQL, monitoring, montées de version et temps d\'astreinte forment le vrai TCO auto-hébergé, et il est identique quel que soit le produit déployé.',
      },
      {
        q: 'Quel service webhook inclut la résidence des données en UE ?',
        a: 'Hook0 l\'inclut sur tous les plans, tier gratuit compris : le plan de données tourne chez Clever Cloud en France, et Cloudflare (société américaine) sert de CDN, comme divulgué dans notre DPA. Hookdeck Outpost managé propose des régions UE et Asie à partir de son palier Growth (499 $/mois plus 10 $ par million d\'events) ; son palier Starter est hébergé aux États-Unis uniquement. Svix liste des régions isolées de résidence des données sur tous les plans et inclut un DPA EEE dès Professional (490 $/mois). Convoy Cloud te laisse choisir une région UE à l\'inscription. Hookbase, Webhook Relay et QStash n\'indiquent aucune région sur leur page tarifs. Où résident les données et quel droit s\'impose à l\'éditeur sont deux questions distinctes : Hook0 est exploité par une société française, Svix est de droit américain, Hookdeck de droit canadien, et Convoy donne une adresse de société à San Francisco.',
      },
    ],
  },
  comparisonSources: {
    competitors: ["Svix", "Hookdeck", "Convoy", "Hookbase", "Webhook Relay", "Upstash", "ngrok"],
    scope: "Ces coûts s'appuient sur les prix publics des offres managées de chaque éditeur. Les devises sont celles publiées, sans conversion.",
    sources: [
      { label: "Tarifs Svix", url: "https://www.svix.com/pricing/", consulted: "2026-12-24" },
      { label: "Tarifs Hookdeck", url: "https://hookdeck.com/pricing", consulted: "2026-12-24", archive: "https://web.archive.org/web/20260914151910/https://hookdeck.com/pricing" },
      { label: "Tarifs Hookdeck Outpost", url: "https://hookdeck.com/outpost/pricing", consulted: "2026-12-24" },
      { label: "Tarifs Convoy", url: "https://www.getconvoy.io/pricing", consulted: "2026-12-24", archive: "https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing" },
      { label: "Tarifs Hookbase", url: "https://www.hookbase.app/pricing", consulted: "2026-12-24" },
      { label: "Tarifs Webhook Relay", url: "https://webhookrelay.com/pricing", consulted: "2026-12-24" },
      { label: "Tarifs Upstash QStash", url: "https://upstash.com/pricing/qstash", consulted: "2026-12-24" },
      { label: "Tarifs ngrok", url: "https://ngrok.com/pricing", consulted: "2026-12-24" },
    ],
    updated: "2026-12-24",
  },
  related: {
    h2: 'Sur le même sujet',
    links: [
      { enSlug: 'pricing', label: 'Tarifs Hook0' },
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-vs-convoy', label: 'Hook0 vs Convoy' },
      { enSlug: 'hook0-vs-hookbase', label: 'Hook0 vs Hookbase' },
      { enSlug: 'hook0-vs-webhook-relay', label: 'Hook0 vs Webhook Relay' },
      { enSlug: 'build-vs-buy-webhooks', label: 'Construire vs acheter ses webhooks' },
      { enSlug: 'self-hosted-webhooks', label: 'Webhooks auto-hébergés' },
    ],
  },
};
