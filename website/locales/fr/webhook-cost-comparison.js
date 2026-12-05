// Per-page strings for webhook-cost-comparison (FR).
// /humanizer pro appliqué. Tutoiement. Pas d'em-dash, pas de middle-dot.
// Hook0 = « open source (SSPL-1.0) », JAMAIS « open source » nu (SSPL hors OSI, risque L121-1).
// Chiffres Hook0 vérifiés dans locales/en/pricing.js + src/includes/_pricing.ejs.
// Chiffres concurrents relevés sur leurs pages tarifs publiques le 2026-12-05
// (limites des paliers Convoy Cloud : 2026-10-15, l'onglet Cloud ne s'affichait pas le 2026-12-05).
module.exports = {
  pageTitle: 'Tarifs Hookdeck, Svix, Hook0, Convoy : coût d\'un webhook en 2026',
  pageDescription: 'Hook0 dès 59 €, Svix Basic dès 20 $, Hookdeck Outpost 10 $/M events, Convoy Cloud dès 99 $, Hookbase dès 7 $. Prix publics, de 100k à 10M events/mois.',
  pageModified: '2026-12-05',
  breadcrumb: 'Comparatif de coût webhook',
  track: 'fr-comparatif-cout-webhook',
  tldr: {
    h2: 'Combien coûte un service webhook à 1, 5 ou 10 millions d\'events par mois ?',
    body: "Sur les prix publics relevés le 5 décembre 2026, à 1M, 5M et 10M d'events par mois : Hook0 Pro coûte 190 €, environ 390 € et environ 890 € ; Svix Basic environ 115 $, 515 $ et 1 015 $ ; Hookdeck Outpost 9,50 $, 49,50 $ et 99,50 $ sur son palier Starter, hébergé aux États-Unis uniquement ; Convoy Cloud Pro un forfait de 99 $ tant que le trafic reste sous 25 events par seconde ; Hookbase 79 $, 229 $ et 479 $. Outpost est le moins cher à l'event. Hook0 est l'option qui inclut la résidence des données en UE sur chaque plan, avec un serveur open source (SSPL-1.0) que tu peux auto-héberger gratuitement. Rétention, plafonds de débit et support déplacent le vrai total ; le tableau et ses notes montrent où.",
  },
  hero: {
    eyebrow: 'Comparatif de coût',
    titleBefore: 'Comparatif du coût des webhooks :',
    titleAccent: 'ce que tu paies vraiment en 2026',
    subtitle: 'Cinq services webhook, cinq modèles de facturation. On a posé les prix publics de Hook0, Svix, Hookdeck (Outpost et Event Gateway), Convoy et Hookbase sur les mêmes volumes, de 100 000 à 10 millions d\'events par mois, avec les astérisques que les pages tarifs ont tendance à oublier.',
    ctaPrimary: 'Démarrer gratuitement',
    ctaSecondary: 'Voir les tarifs Hook0',
    microcopy: '100 events/jour gratuits. Sans carte bancaire. Open source (SSPL-1.0).',
  },
  socialProof: true,
  costTable: {
    eyebrow: 'Cloud vs cloud',
    h2: 'Prix mensuel par volume d\'events',
    subtitle: 'Plans cloud managés uniquement, prix publics relevés le 5 décembre 2026. Hookdeck Event Gateway reçoit des webhooks au lieu d\'en envoyer ; elle figure ici parce que les équipes la comparent sur le prix. L\'auto-hébergement est traité plus bas.',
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
        cells: ['29 $ (Pro)', '79 $ (Pro ou Business)', '229 $ (Business)', '479 $ (Business)'],
        eu: 'Aucune région indiquée sur la page tarifs.',
      },
    ],
    footnotes: [
      '¹ Les quotas Hook0 sont journaliers ; les chiffres supposent des events répartis uniformément sur un mois de 30 jours. Startup (59 €/mois) couvre jusqu\'à 30 000 events/jour, puis 0,003 €/event. Pro (190 €/mois, ou 1 824 €/an avec la remise annuelle de 20%) couvre jusqu\'à 100 000 events/jour, puis 0,0001 €/event. Les souscriptions et les relances sont gratuites, et le dépassement ne bloque jamais la livraison.',
      '² Svix Free s\'arrête à 50 000 messages par mois, sans dépassement payant et avec une limite de 50 msg/s ; il n\'est donc pas chiffré ici. Basic démarre à 20 $/mois avec 50 000 messages inclus, puis 0,0001 $ le message, avec une limite de 200 msg/s et jusqu\'à 30 jours de rétention des payloads. Les relances et les messages filtrés par Svix sont gratuits ; chaque tranche de 64 Kio de payload compte pour un message.',
      '³ Svix Professional démarre à 490 $/mois avec 50 000 messages inclus, puis 0,0001 $/message, avec 800 msg/s et jusqu\'à 90 jours de rétention. SOC 2 Type II, un portail applicatif sans branding et des IP statiques démarrent sur ce plan. Des remises de volume sont possibles sur demande, les chiffres à 5M et 10M sont donc des bornes hautes.',
      '⁴ Hookdeck Outpost managé, palier Starter : les 50 000 premiers events du mois sont gratuits, puis 10 $ par million, au prorata par tranches de 10 000 events, sans abonnement de base et avec 7 jours de rétention. Les relances ne sont pas facturées ; un event compte une fois par destination livrée. SSO, RBAC et la région UE démarrent sur Growth, à 499 $/mois plus les mêmes 10 $ par million.',
      '⁵ Hookdeck Event Gateway est le produit entrant, qui reçoit, met en file et relaie les webhooks de services tiers. Developer est gratuit jusqu\'à 10 000 events par mois, avec 3 jours de rétention ; au-delà, le dashboard se verrouille jusqu\'à la période suivante. Team démarre à 39 $/mois avec 10 000 events inclus, puis 3,00 $ les 100k events jusqu\'à 5M et 2,00 $ les 100k de 5M à 10M. Growth applique le même compteur à partir de 499 $/mois. Les relances sont incluses, 5 events/s par destination aussi (au-delà, option payante), et les requêtes écartées au-delà de 100 000 coûtent 2,50 $ le million.',
      '⁶ Convoy Cloud est un forfait au débit, sans facturation à l\'event. Les plans cloud démarrent à 99 $/mois (page tarifs, 5 décembre 2026). Relevé le 15 octobre 2026 : Pro couvre jusqu\'à 25 events par seconde avec 7 jours de rétention, Premium coûte 499 $/mois avec des limites sur mesure. 25 events par seconde couvrent 10M d\'events par mois seulement si le trafic est régulier ; un trafic en rafales peut demander Premium. Rien ne reste gratuit après l\'essai cloud de 14 jours (1 projet, 100 events/jour). En auto-hébergé : Community est gratuit, le palier Premium est licencié à 999 $/mois forfaitaires, infrastructure non comprise.',
      '⁷ Hookbase gère les webhooks entrants et sortants. Chaque case donne son plan le moins cher à ce volume : Pro coûte 29 $/mois avec 500 000 events, puis 0,10 $ les 1 000 ; Business 79 $/mois avec 2M d\'events, puis 0,05 $ les 1 000. Starter coûte 7 $/mois pour 25 000 events, puis 0,50 $ les 1 000. Le plan gratuit refuse les nouveaux webhooks au-delà de 1 000 events. La rétention va de 7 jours (Starter) à 90 jours (Business).',
      '⁸ Le plan de données Hook0 (API et base de données) tourne chez Clever Cloud en France, opéré par une société française. Cloudflare (USA) sert de CDN et figure dans notre DPA.',
    ],
    pricesChecked: 'Prix relevés sur les pages tarifs publiques le 5 décembre 2026, sauf les limites des paliers Convoy Cloud, relevées le 15 octobre 2026. Un chiffre périmé ? Dis-le nous, on corrige.',
  },
  methodology: {
    eyebrow: 'Méthode',
    h2: 'Comment lire ce tableau',
    items: [
      'Plans cloud managés uniquement. L\'auto-hébergement (licences plus infrastructure) est comparé dans la section suivante.',
      'Devises telles que publiées : euros pour Hook0, dollars pour les autres. Aucune conversion appliquée.',
      'Hook0 facture par event, pas par livraison : un event qui part vers plusieurs souscriptions, relances comprises, compte une seule fois. Svix facture par message, Hookdeck Outpost par event et par destination, Hookdeck Event Gateway par event en paliers dégressifs, Convoy Cloud un forfait par palier de débit, Hookbase un plan mensuel plus un dépassement aux 1 000 events.',
      'Le prix affiché n\'est pas le TCO : rétention, débit, résidence des données en UE, support et conformité varient fortement d\'un plan à l\'autre. Les notes portent les réserves.',
    ],
  },
  selfHost: {
    eyebrow: 'Auto-hébergement',
    h2: 'TCO auto-hébergé : la licence est gratuite, pas les ops',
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
        body: 'Outpost est en Apache 2.0 sans fork privé : le code auto-hébergé est le même que le managé. Licence à 0 $. Le service managé ajoute le scaling serverless, SOC 2, SSO, RBAC et le support.',
      },
      {
        title: 'Convoy (Elastic License v2)',
        body: 'Source disponible : la licence interdit de proposer Convoy en service managé. Community est gratuit ; le palier Premium (transformations JS, RBAC, portail en marque blanche) est licencié à 999 $/mois.',
      },
    ],
    opsCard: {
      title: 'La facture que personne ne met sur sa page tarifs',
      body: 'Quelle que soit la licence, l\'auto-hébergement coûte à peu près pareil : du compute pour l\'API et les workers, un PostgreSQL de production (plus des files ou Redis selon le produit), le monitoring, les sauvegardes, les patchs de sécurité, les montées de version et une astreinte. Ces lignes se moquent du logo sur le dépôt. Compare les licences et les fonctions, puis chiffre les ops honnêtement : elles dépassent vite un abonnement à 59 € ou 490 $.',
      close: 'C\'est aussi pour ça qu\'on publie les deux : Hook0 Cloud quand tu veux les ops incluses, l\'auto-hébergement quand tu as l\'équipe plateforme pour.',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Questions sur le coût des webhooks',
    items: [
      {
        q: 'Combien coûte Hook0 ?',
        a: 'Hook0 Cloud a un tier Developer gratuit : 100 events/jour, sans carte bancaire. Startup coûte 59 €/mois pour jusqu\'à 30 000 events/jour, puis 0,003 €/event. Pro coûte 190 €/mois pour jusqu\'à 100 000 events/jour, puis 0,0001 €/event, ou 1 824 €/an avec la remise annuelle de 20%. Enterprise est sur devis. Auto-héberger le open source (SSPL-1.0) est gratuit.',
      },
      {
        q: 'Combien coûte un service webhook à 1 million d\'events par mois ?',
        a: 'À 1M events/mois sur les prix publics relevés le 5 décembre 2026 : Hook0 Pro coûte 190 €, Svix Basic environ 115 $ (Professional environ 585 $), Hookdeck Outpost managé 9,50 $, l\'Event Gateway entrante de Hookdeck 68,70 $ sur Team, Convoy Cloud Pro 99 $ forfaitaires et Hookbase 79 $. En auto-hébergé, Convoy Community est gratuit et sa licence Premium coûte 999 $/mois. Le prix à l\'event n\'est qu\'une partie de la facture : rétention, débit, résidence des données en UE, support et conformité varient fortement entre ces plans.',
      },
      {
        q: 'Combien coûte un service webhook à 5 ou 10 millions d\'events par mois ?',
        a: 'Sur les prix publics relevés le 5 décembre 2026, à 5M d\'events par mois : Hook0 Pro coûte environ 390 €, Svix Basic environ 515 $ (Professional environ 985 $), Hookdeck Outpost 49,50 $, Hookdeck Event Gateway Team 188,70 $, Convoy Cloud Pro 99 $ et Hookbase Business 229 $. À 10M : Hook0 environ 890 €, Svix Basic environ 1 015 $ (Professional environ 1 485 $), Outpost 99,50 $, Event Gateway 288,70 $, Convoy 99 $ et Hookbase 479 $. Le forfait de Convoy ne tient que sous 25 events par seconde ; 10M d\'events par mois répartis uniformément font environ 3,9 par seconde, donc les rafales comptent plus que le total mensuel. Le chiffre d\'Outpost est celui de son palier Starter, hébergé aux États-Unis uniquement ; sa région UE démarre à 499 $/mois sur Growth.',
      },
      {
        q: 'Quels coûts cachés prévoir dans le budget d\'un service webhook ?',
        a: 'Cinq postes apparaissent rarement dans le prix affiché. Le dépassement : au-delà du volume inclus, tu paies à l\'event, et certains tiers gratuits refusent les events en trop au lieu de les facturer (le plan Developer de Hook0 répond HTTP 429 ; les plans payants Hook0 facturent le dépassement sans jamais bloquer la livraison). La rétention : l\'historique des logs grandit avec le plan, de quelques jours sur les tiers gratuits à 30 ou 90 jours sur les plans payants. Les plafonds de débit : Svix Free est limité à 50 messages par seconde, et Hookdeck Event Gateway inclut 5 events par seconde par destination. Les fonctions d\'équipe : SSO et RBAC arrivent souvent sur un tier supérieur, comme chez Hookdeck Outpost, où ils commencent avec le tier Growth à 499 $/mois. Les requêtes jamais livrées : Hookdeck facture 2,50 $ par million de requêtes écartées sur son Event Gateway. En auto-hébergement, la licence peut être gratuite, mais le calcul, PostgreSQL, la supervision, les montées de version et l\'astreinte ne le sont pas.',
      },
      {
        q: 'Hookdeck a-t-il un tier gratuit ?',
        a: 'Oui, sur son Event Gateway entrante : le plan Developer est à 0 $/mois jusqu\'à 10 000 events, avec 3 jours de rétention et 1 utilisateur (page tarifs Hookdeck, relevée le 5 décembre 2026). Outpost, son produit sortant, est gratuit pour les 50 000 premiers events du mois, puis facturé 10 $ par million d\'events sans minimum mensuel, comme le montre le tableau ci-dessus. Hook0 a un tier gratuit pour envoyer des webhooks : 100 events par jour, sans carte bancaire, hébergé en UE.',
      },
      {
        q: 'Pourquoi Hookdeck Outpost est-il tellement moins cher à l\'event ?',
        a: '10 $ par million d\'events est un prix de livraison réellement bas et on ne va pas prétendre le contraire. Outpost managé est une infrastructure de livraison sortante facturée à l\'usage, hébergée aux États-Unis sur ce palier Starter. Hook0 vend des plans forfaitaires qui incluent le dashboard, le filtrage par souscription sur des attributs métier, 7 à 30 jours de rétention selon le plan, un plan de données en UE et une option on-premise. Selon ce dont tu as besoin, l\'un ou l\'autre peut être le total le moins cher.',
      },
      {
        q: 'Auto-héberger un service webhook est-il vraiment gratuit ?',
        a: 'La licence l\'est en général : Hook0 (SSPL-1.0), le cœur de Svix (MIT) et Hookdeck Outpost (Apache 2.0) ne coûtent rien à faire tourner toi-même, tandis que Convoy est gratuit en Community et à 999 $/mois pour les fonctions Premium. L\'infrastructure et l\'exploitation ne sont jamais gratuites : compute, PostgreSQL, monitoring, montées de version et temps d\'astreinte forment le vrai TCO auto-hébergé, et il est identique quel que soit le produit déployé.',
      },
      {
        q: 'Quel service webhook inclut la résidence des données en UE ?',
        a: 'Hook0 l\'inclut sur tous les plans, tier gratuit compris : le plan de données tourne chez Clever Cloud en France, et Cloudflare (société américaine) sert de CDN, comme divulgué dans notre DPA. Hookdeck Outpost managé propose des régions UE et Asie à partir de son palier Growth (499 $/mois plus 10 $ par million d\'events) ; son palier Starter est hébergé aux États-Unis uniquement. Svix liste des régions isolées de résidence des données sur tous les plans et inclut un DPA EEE dès Professional (490 $/mois). Convoy Cloud te laisse choisir une région UE à l\'inscription. Hookbase n\'indique aucune région sur sa page tarifs. À noter : où résident les données et quel droit s\'impose à l\'éditeur sont deux questions distinctes. Hook0 est exploité par une société française, Svix est de droit américain, Hookdeck de droit canadien, et Convoy donne une adresse de société à San Francisco.',
      },
    ],
  },
  comparisonSources: {
    competitors: ["Svix", "Hookdeck", "Convoy", "Hookbase"],
    scope: "Ces coûts s'appuient sur les prix publics des offres managées de chaque éditeur. Les devises sont celles publiées, sans conversion.",
    sources: [
      { label: "Tarifs Svix", url: "https://www.svix.com/pricing/", consulted: "2026-12-05" },
      { label: "Tarifs Hookdeck", url: "https://hookdeck.com/pricing", consulted: "2026-12-05", archive: "https://web.archive.org/web/20260914151910/https://hookdeck.com/pricing" },
      { label: "Tarifs Hookdeck Outpost", url: "https://hookdeck.com/outpost/pricing", consulted: "2026-12-05" },
      { label: "Tarifs Convoy", url: "https://www.getconvoy.io/pricing", consulted: "2026-12-05", archive: "https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing" },
      { label: "Tarifs Hookbase", url: "https://www.hookbase.app/pricing", consulted: "2026-12-05" },
    ],
    updated: "2026-12-05",
  },
  related: {
    h2: 'Sur le même sujet',
    links: [
      { enSlug: 'pricing', label: 'Tarifs Hook0' },
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-vs-convoy', label: 'Hook0 vs Convoy' },
      { enSlug: 'build-vs-buy-webhooks', label: 'Construire vs acheter ses webhooks' },
      { enSlug: 'self-hosted-webhooks', label: 'Webhooks auto-hébergés' },
    ],
  },
};
