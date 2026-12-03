// Per-page strings for hook0-vs-webhook-relay (FR).
// /humanizer pro appliqué. Tutoiement. Pas d'em-dash, pas de pivot colon.
// Faits capturés le 2026-11-30 (accueil, tarifs et page Outbound Gateway de
// webhookrelay.com, registre Companies House ; Hook0 : tarifs, DPA, code du
// worker de sortie et du CLI).
// Webhook Relay vend deux produits : la passerelle entrante d'origine (avec
// tunnels) et, absent de la capture d'octobre, un « Outbound Gateway » qui envoie
// les événements d'un produit à ses clients. C'est donc un concurrent direct de
// Hook0 côté envoi : ne plus jamais le présenter comme uniquement entrant.
// Honnêteté : l'option auto-hébergée via les commerciaux concerne le produit
// entrant ; la page Outbound Gateway exclut l'auto-hébergement de ce produit.
// Webhook Relay compte des messages par mois, Hook0 des événements par jour :
// unités différentes, jamais converties. Tout attribut non sourcé est écrit
// « Non précisé ».
module.exports = {
  pageTitle: 'Hook0 vs Webhook Relay : envoi de webhooks comparé (2026) | Hook0',
  pageDescription: "Webhook Relay envoie aussi des webhooks. Relances, signatures, historique, auto-hébergement et prix de son Outbound Gateway face à Hook0, et ses tunnels.",
  pageModified: '2026-11-30',
  breadcrumb: 'Hook0 vs Webhook Relay',
  tldr: {
    h2: 'Hook0 ou Webhook Relay : lequel choisir ?',
    body: "Les deux envoient désormais des webhooks à tes clients. Webhook Relay a commencé comme passerelle entrante, qui reçoit les webhooks de GitHub ou de Stripe et les fait entrer dans des réseaux privés, puis a ajouté un Outbound Gateway qui signe, relance et journalise tes propres événements. Prends Webhook Relay si tu veux le routage entrant et l'envoi chez un seul fournisseur, et qu'une fenêtre de relance de 48 heures te suffit. Prends Hook0 si tu envoies des webhooks et veux une fenêtre de relance plus longue (jusqu'à 24 tentatives sur 8 jours par défaut), un éditeur européen, ou la possibilité d'auto-héberger le moteur de livraison à partir du code open source.",
  },
  hero: {
    eyebrow: 'Comparaison',
    titleBefore: 'Hook0 vs Webhook Relay',
    titleAccent: 'Deux façons d’envoyer des webhooks',
    subtitle: "Webhook Relay est parti de la réception et propose maintenant un Outbound Gateway pour l'envoi. Hook0 n'a jamais fait que de la livraison sortante. Cette page compare les deux produits d'envoi ligne par ligne, puis les tunnels entrants que Hook0 ne cherche pas à remplacer.",
    ctaPrimary: 'Démarrer gratuitement',
    ctaSecondary: 'Essayer le Playground',
  },
  differentiators: {
    eyebrow: 'Ce que fait chacun',
    h2: 'Différences clés',
    cards: [
      { title: 'Un produit ou deux', body: "Webhook Relay vend une passerelle entrante (recevoir les webhooks de tiers, les transformer, les acheminer derrière un pare-feu) et un Outbound Gateway (envoyer tes événements à tes clients). Hook0 ne fait que la livraison sortante. Si tu as besoin des deux sens chez un seul fournisseur, c'est le cas de Webhook Relay." },
      { title: 'Relances : 48 heures ou 8 jours', body: "L'Outbound Gateway de Webhook Relay fait jusqu'à 8 tentatives en 48 heures. Hook0 relance jusqu'à 24 fois sur 8 jours par défaut, si bien qu'un endpoint en panne pendant un long week-end reçoit quand même ses événements. Sur un Hook0 auto-hébergé, ces deux limites sont des réglages du worker de sortie." },
      { title: 'Auto-héberger l’émetteur', body: "La page Outbound Gateway de Webhook Relay exclut l'auto-hébergement pour ce produit. Le serveur Hook0 est source-available sous SSPL-1.0 et ses SDK sont sous MIT. Tu peux faire tourner tout le moteur de livraison sur ta propre infrastructure sans passer par un commercial." },
      { title: 'Éditeur européen, cloud en UE par défaut', body: "Hook0 est édité par une société française, sans maison mère, filiale ni établissement aux États-Unis, et son cloud managé tourne en UE par défaut. Webhook Relay est édité par AppScension Ltd, une société britannique, et indique tourner sur Google Cloud ; ses pages publiques ne précisent pas la région des données." },
    ],
  },
  comparison: {
    eyebrow: 'Côte à côte',
    h2: 'L’envoi de webhooks, ligne par ligne',
    headers: { feature: 'Critère', hook0: 'Hook0', relay: 'Webhook Relay' },
    rows: [
      { feature: 'Produits', hook0Html: 'Webhooks sortants en tant que service', relayHtml: 'Passerelle entrante avec tunnels, et Outbound Gateway' },
      { feature: 'Relances (envoi)', hook0Html: "Jusqu'à 24 tentatives sur 8 jours (valeurs par défaut)", relayHtml: "Jusqu'à 8 tentatives en 48 heures" },
      { feature: 'Signatures', hook0Html: 'HMAC-SHA256 dans <code>X-Hook0-Signature</code> ; en-têtes Standard Webhooks en option du worker (désactivée par défaut)', relayHtml: 'HMAC-SHA256, en-têtes Standard Webhooks, un secret <code>whsec_</code> par endpoint' },
      { feature: 'Portail client', hook0Html: 'Intégrable', relayHtml: 'Intégrable, sur toutes les offres' },
      { feature: 'Historique des livraisons', hook0Html: '7 jours (Developer), 14 jours (Startup), 30 jours (Pro)', relayHtml: '35 jours' },
      { feature: 'Offre gratuite (envoi)', hook0Html: '100 événements par jour', relayHtml: '50 clients, 50 000 messages par mois' },
      { feature: 'Offres payantes (envoi)', hook0Html: "Startup 59 €/mois, jusqu'à 30 000 événements par jour ; Pro 190 €/mois, jusqu'à 100 000 par jour", relayHtml: 'Basic 9,99 $/mois (100 000 messages), Business 79,99 $ (1 M), Pro 249,99 $ (5 M) ; 8,99 $, 71,99 $ et 224,99 $ en facturation annuelle' },
      { feature: 'Émetteur auto-hébergé', hook0Html: 'Oui, à partir du code open source', relayHtml: "Exclu pour l'Outbound Gateway" },
      { feature: 'Routage et transformations en entrée', hook0Html: 'Absent', relayHtml: 'Fonctions JavaScript et Lua, filtres, acheminement vers serveurs privés, Kubernetes et files cloud' },
      { feature: 'Développement local', hook0Html: 'Tunnel <code>hook0 listen</code>, sans compte', relayHtml: "Tunnels à partir de l'offre Basic" },
      { feature: 'Éditeur', hook0Html: 'Société française, sans entité aux États-Unis', relayHtml: 'AppScension Ltd (Royaume-Uni)' },
      { feature: 'Hébergement', hook0Html: 'Cloud managé en UE (Clever Cloud, France) + auto-hébergement', relayHtml: 'Google Cloud (région non précisée)' },
      { feature: 'Code source', hook0Html: 'Serveur et relais SSPL-1.0, SDK MIT', relayHtml: 'Non précisé' },
    ],
  },
  fit: {
    h2: 'Quand Webhook Relay convient mieux',
    body: "Choisis Webhook Relay quand la réception fait partie du travail. Il fait entrer les webhooks de GitHub, Stripe ou Shopify dans un serveur de CI ou un service Kubernetes sans IP publique, remodèle les payloads avec une fonction avant leur arrivée, et répartit un webhook entrant vers plusieurs cibles internes. Si tu envoies aussi des webhooks et qu'une fenêtre de relance de 48 heures convient à tes clients, un seul fournisseur pour les deux sens est plus simple. Hook0 ne transforme pas le trafic entrant, et son tunnel est un outil de développement.",
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Questions fréquentes',
    items: [
      { q: 'Webhook Relay envoie-t-il des webhooks aux clients ?', a: "Oui. Son Outbound Gateway, annoncé en disponibilité générale, livre les événements d'un produit aux endpoints de ses clients avec des signatures HMAC-SHA256 au format Standard Webhooks, jusqu'à 8 tentatives en 48 heures, un portail client intégrable et 35 jours d'historique. La passerelle entrante et les tunnels restent un produit séparé." },
      { q: 'Hook0 est-il une alternative à Webhook Relay ?', a: "Pour l'envoi, oui : les deux livrent tes événements aux endpoints de tes clients avec signatures, relances, journaux et portail client. Hook0 relance plus longtemps par défaut et s'auto-héberge. Pour recevoir et acheminer les webhooks de tiers dans des réseaux privés, non : Hook0 ne fait pas de routage entrant, et son tunnel sert au développement." },
      { q: 'Combien coûte Webhook Relay par rapport à Hook0 ?', a: "Les quotas d'envoi de Webhook Relay sont mensuels : 50 000 messages gratuits, puis Basic à 9,99 $/mois pour 100 000, Business à 79,99 $ pour 1 million et Pro à 249,99 $ pour 5 millions (environ 10 % de moins en facturation annuelle). Hook0 compte des événements par jour : 100 gratuits, Startup à 59 €/mois jusqu'à 30 000 par jour, Pro à 190 €/mois jusqu'à 100 000 par jour. Les deux unités diffèrent, alors compare-les sur ton propre trafic. Prix publiés au 30 novembre 2026." },
      { q: 'Hook0 peut-il transférer des webhooks vers localhost ?', a: "Oui, pour le développement. Lance hook0 listen 3000 et le CLI affiche une URL publique sur play.hook0.com. Chaque requête envoyée à cette URL est transférée vers localhost:3000 par un tunnel WebSocket. Aucun compte n'est nécessaire, et tu peux faire tourner ton propre relais avec --relay-url." },
      { q: 'Où sont hébergées mes données ?', a: "Hook0 Cloud tourne en UE par défaut, et Hook0 est édité par une société française sans entité aux États-Unis. Webhook Relay indique tourner sur Google Cloud, et ses pages publiques ne nomment pas de région. Hook0 s'auto-héberge à partir de son code open source. Webhook Relay affiche une option auto-hébergée pour son produit entrant via son équipe commerciale, et exclut l'auto-hébergement de son Outbound Gateway." },
      { q: 'Hook0 est-il affilié à Webhook Relay ?', a: "Non. Webhook Relay est une marque de son propriétaire. Hook0 est indépendant et n'est ni affilié à Webhook Relay ni soutenu par lui. Cette page est une comparaison factuelle pour les équipes qui évaluent les deux." },
    ],
  },
  comparisonSources: {
    competitors: ['Webhook Relay'],
    scope: "Cette page compare les produits d'envoi de webhooks, les fonctions entrantes, l'hébergement et les offres publiques de Hook0 et de Webhook Relay. Les prix et quotas sont ceux publiés par chaque éditeur. Les informations sur la société viennent du registre britannique Companies House.",
    sources: [
      { label: 'Accueil Webhook Relay', url: 'https://webhookrelay.com/', consulted: '2026-11-30' },
      { label: 'Outbound Gateway de Webhook Relay', url: 'https://webhookrelay.com/outbound-webhooks/', consulted: '2026-11-30' },
      { label: 'Tarifs Webhook Relay', url: 'https://webhookrelay.com/pricing/', consulted: '2026-11-30' },
      { label: 'AppScension Ltd sur Companies House', url: 'https://find-and-update.company-information.service.gov.uk/company/10705698', consulted: '2026-10-06' },
    ],
    updated: '2026-11-30',
  },
  related: {
    h2: 'Sur le même sujet',
    links: [
      { enSlug: 'hook0-vs-hookbase', label: 'Hook0 vs Hookbase' },
      { enSlug: 'hook0-vs-ngrok', label: 'Hook0 vs ngrok' },
      { enSlug: 'hook0-vs-requeue', label: 'Hook0 vs Requeue' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'webhook-playground', label: 'Testeur de webhooks' },
      { enSlug: 'eu-webhook-infrastructure', label: 'Infrastructure webhook européenne' },
      { enSlug: 'self-hosted-webhooks', label: 'Webhooks auto-hébergés' },
      { enSlug: 'hook0-alternatives', label: 'Alternatives à Hook0' },
    ],
  },
};
