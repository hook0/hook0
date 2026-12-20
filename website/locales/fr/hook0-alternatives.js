// Per-page strings for hook0-alternatives (FR).
// /humanizer pro appliqué. Tutoiement. Pas d'em-dash, pas de pivot colon, pas de --.
// Hook0 = « open source (SSPL-1.0) ». Convoy = Elastic License 2.0, non approuvée OSI, donc « source ouverte » sans « open source ».
// Hookdeck : Outpost (envoi) est en Apache-2.0 et auto-hébergeable ; seul l'Event Gateway (ingestion) reste fermé. Société canadienne.
module.exports = {
  pageTitle: 'Alternatives à Hook0 2026 : comparaison honnête | Hook0',
  pageDescription: 'Compare Hook0, Svix, Hookdeck et Convoy côte à côte : licences, auto-hébergement, tarification et fonctionnalités.',
  pageModified: '2026-12-05',
  breadcrumb: 'Alternatives à Hook0',
  tldr: {
    h2: 'En bref',
    body: "Les principales alternatives à Hook0 sont Svix, Hookdeck et Convoy, et chacune résout une part différente du problème des webhooks. Svix est open core avec des fonctions entreprise fermées et 17 M$ de VC ; Hookdeck associe une passerelle inbound fermée à son moteur de livraison Outpost sous Apache-2.0 ; Convoy est source-available sous Elastic License v2.0. Hook0 est open source sous SSPL-1.0, bootstrappée et gratuite à auto-héberger sur chaque offre, avec le même code qui tourne dans le cloud managé en UE et sur tes propres serveurs. Le tableau ci-dessous met les quatre côte à côte.",
  },
  hero: {
    eyebrow: 'Comparaison',
    titleBefore: 'Alternatives à Hook0',
    titleAccent: 'Une comparaison honnête',
    subtitle: 'Tu cherches une plateforme webhook ? Quelqu\'un a publié une page « Alternatives à Hook0 », alors voici notre version de l\'histoire. Pas de spin, juste les faits, côte à côte.',
    ctaPrimary: 'Démarrer gratuitement',
    ctaSecondary: 'Essayer le Playground',
  },
  comparison: {
    eyebrow: 'Comparaison de fonctionnalités',
    h2: 'Hook0 vs les alternatives',
    sub: 'Quatre plateformes webhook, un tableau. Juge par toi-même.',
    headers: { criteria: 'Critère', hook0: 'Hook0', svix: 'Svix', hookdeck: 'Hookdeck', convoy: 'Convoy' },
    rows: [
      { criteria: 'Code source', hook0Html: 'Oui (SSPL-1.0, source intégrale)', svixHtml: 'Partiel (open core, entreprise fermé)', hookdeckHtml: 'Partiel (Outpost en Apache-2.0 ; Event Gateway fermé)', convoyHtml: 'Source ouverte (Elastic License 2.0)' },
      { criteria: 'Auto-hébergement', hook0Html: 'Gratuit (Docker / K8s)', svixHtml: 'Serveur MIT, autogéré ; on-prem supporté en Enterprise', hookdeckHtml: 'Outpost oui ; Event Gateway cloud uniquement', convoyHtml: 'Oui (auto-géré)' },
      { criteria: 'Tier gratuit', hook0Html: 'Oui, sans carte bancaire (<a href="/fr/webhook-gratuit" class="underline hover:text-green-300">webhooks gratuits</a>)', svixHtml: 'Oui (50 000 messages/mois)', hookdeckHtml: 'Event Gateway 10 000 events/mois ; Outpost 50 000 premiers events', convoyHtml: 'Édition communauté uniquement' },
      { criteria: 'Modèle tarifaire', hook0Html: 'À l\'event, transparent', svixHtml: 'À l\'event + tarifs entreprise', hookdeckHtml: 'À l\'event en managé ; Outpost auto-hébergé gratuit', convoyHtml: 'Forfaits cloud au débit (dès 99 $/mois) ; Premium auto-hébergé 999 $/mois' },
      { criteria: 'Signatures HMAC', hook0Html: 'Incluses (tous les plans)', svixHtml: 'Incluses', hookdeckHtml: 'Vérification seulement', convoyHtml: 'Incluses' },
      { criteria: 'Logique de relances', hook0Html: 'Configurable par abonnement (phases rapide + lente)', svixHtml: 'Relances automatiques', hookdeckHtml: 'Relances automatiques', convoyHtml: 'Relances automatiques' },
      { criteria: 'Financement', hook0Html: '100% bootstrappé', svixHtml: '17 M$ levés en VC', hookdeckHtml: '3,5 M$ levés en VC', convoyHtml: 'Financé en VC' },
      { criteria: 'Hébergement des données', hook0Html: 'Europe (Clever Cloud FR, CDN Cloudflare US) ou auto-hébergement', svixHtml: 'Régions UE et US, ou auto-hébergement', hookdeckHtml: 'Au Canada, région UE disponible', convoyHtml: 'Cloud ou auto-hébergement' },
      { criteria: 'Type', hook0Html: 'Plateforme webhook complète', svixHtml: 'Plateforme webhook (open core)', hookdeckHtml: 'Passerelle webhook + moteur d\'envoi Outpost', convoyHtml: 'Plateforme webhook' },
    ],
  },
  whatTheyLeftOut: {
    eyebrow: 'Le tableau complet',
    h2: 'Ce que leur page de comparaison ne te dit pas',
    sub: 'Hookdeck et Svix ont chacun publié une page « Alternatives à Hook0 ». On apprécie l\'attention. Voici ce qu\'ils ont laissé de côté.',
    cards: [
      { title: '« Hook0 est HTTPS uniquement »', body: 'Oui, et c\'est une feature, pas une limitation. Envoyer des payloads webhook en HTTP clair, ça fait transiter les données de tes clients en clair. Tout système sérieux en prod utilise HTTPS. On l\'impose parce que la sécurité n\'est pas optionnelle.', color: 'green' },
      { title: '« Pas de SLA publié »', body: 'Hook0 Cloud Enterprise inclut un SLA personnalisé avec support dédié. Si les garanties de disponibilité comptent, c\'est la voie la plus rapide, sans infrastructure à gérer ni équipe ops nécessaire. Hook0 est aussi open source (SSPL-1.0), donc tu as toujours l\'option de l\'auto-héberger si la compliance l\'exige.', color: 'indigo' },
      { title: '« La tarification est floue »', body: 'Notre tarification est publique et à l\'event, à partir de 59 €/mois sur le Cloud, sans appel commercial ni mur « contactez-nous ». À titre de repère, Svix est gratuit jusqu\'à 50 000 messages par mois, puis Basic démarre à 20 $/mois et Professional à 490 $/mois, l\'offre Enterprise restant sur devis (svix.com/pricing, consulté le 2026-11-24).', color: 'green' },
      { title: '« SDK TypeScript et Rust seulement »', body: 'Hook0 publie des SDK officiels pour 11 langages : JavaScript/TypeScript, Python, Go, Ruby, PHP, C#, Java, Kotlin, Rust, Lua et Zig, tous sous licence MIT. Chacun a son guide d\'installation et ses exemples dans la <a href="https://documentation.hook0.com/reference/sdk/" class="underline hover:text-green-300">documentation des SDK</a>.', color: 'indigo' },
      { title: '« Des plafonds d\'events par jour »', body: 'Chaque plan inclut un volume d\'events par jour, mais sur les plans payants les events en plus ne sont jamais bloqués : ils sont facturés à l\'event (0,003 € sur Startup, 0,0001 € sur Pro), donc un pic de trafic n\'arrête jamais la livraison. Seul le plan gratuit Developer s\'arrête à sa limite. Les plans démarrent à 59 €/mois, sans appel commercial ; voir la <a href="/fr/tarifs" class="underline hover:text-green-300">page des tarifs</a>.', color: 'green' },
      { title: 'Modèle de financement', body: 'Hookdeck a levé 3,5 M$ en VC, Svix 17 M$, et Convoy est financé en VC ; Hook0 est 100% bootstrappé et ne prend aucun financement externe. Un éditeur bootstrappé et un éditeur financé en VC répondent à des incitations différentes, le revenu client face au retour sur investissement, ce qui mérite d\'être pesé quand tu choisis un fournisseur sur la durée.', color: 'indigo' },
    ],
  },
  difference: {
    eyebrow: 'Pourquoi Hook0',
    h2: 'La différence Hook0',
    cards: [
      { title: 'Une plateforme, une seule base de code', body: 'Hookdeck coupe le sujet en deux : l\'Event Gateway d\'ingestion reste fermé et cloud uniquement, tandis qu\'Outpost gère l\'envoi sortant en Apache-2.0. Hook0 livre l\'envoi, les relances, les signatures et le portail abonnés dans une seule plateforme, et le code que tu auto-héberges est celui qu\'on fait tourner.' },
      { title: 'Pas de paywall entreprise', body: 'Chaque fonction de Hook0 est livrée dans chaque plan, et auto-héberger le serveur complet ne demande aucun appel commercial. Le serveur MIT de Svix s\'auto-héberge aussi, mais le déploiement on-prem supporté fait partie du plan Enterprise.' },
      { title: 'Européen, conçu pour la conformité RGPD', body: 'Plan de données hébergé en UE chez Clever Cloud (France). CDN via Cloudflare (USA), divulgué dans notre <a href="/fr/accord-traitement-donnees">DPA</a> et nos <a href="/fr/sous-traitants-rgpd">sous-traitants RGPD</a>. Bootstrappé, pas de board de VC américains qui décident de ta politique de données.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Questions fréquentes',
    items: [
      { q: 'Quelles sont les meilleures alternatives à Hook0 ?', a: 'Les principales alternatives à Hook0 sont Svix (open core, cœur en MIT et fonctions entreprise fermées, financé en VC), Hookdeck (société canadienne : l\'Event Gateway d\'ingestion reste fermé et cloud uniquement, tandis qu\'Outpost, son moteur d\'envoi, est en Apache-2.0 et auto-hébergeable) et Convoy (source ouverte sous Elastic License 2.0, comme la SSPL-1.0 de Hook0, activement maintenue par la société frain-dev, financée en VC). Chacune résout une partie différente du problème webhook. Hook0 est open source (SSPL-1.0), bootstrappée et auto-hébergeable gratuitement.' },
      { q: 'Hookdeck est-il meilleur que Hook0 ?', a: 'Hookdeck a deux produits : l\'Event Gateway, une passerelle cloud fermée pour les webhooks que tu reçois, et Outpost, un moteur sous Apache-2.0 pour les webhooks que tu envoies. Hook0 est une seule plateforme d\'envoi de webhooks, avec relances, signatures, portail abonnés et journaux de livraison, et le même code tourne dans le cloud managé en UE et sur tes propres serveurs. Si tu dois ajouter des webhooks sortants à ton produit, compare Hook0 avec Outpost ; si tu reçois surtout des webhooks de tiers, l\'Event Gateway est le plus proche de ton besoin.' },
      { q: 'Devrais-je utiliser Svix ou Hook0 ?', a: 'Les deux sont des plateformes webhook, mais elles diffèrent sur la licence et le financement. Svix est en open core (les features entreprise sont fermées) et a levé 17 M$ en VC. Hook0 publie le code source intégral de son serveur sous SSPL-1.0, bootstrappée, et propose l\'auto-hébergement gratuit. Si l\'indépendance vis-à-vis du fournisseur et la stabilité des prix sur le long terme comptent, Hook0 est le pari plus sûr.' },
      { q: 'Combien coûte Hook0 ?', a: 'Hook0 a un tier gratuit sans carte bancaire requise. Hook0 est aussi open source et auto-hébergeable pour les besoins de compliance. Hook0 Cloud ajoute une infrastructure managée, l\'hébergement UE, les mises à jour automatiques et le support prioritaire. Les plans payants démarrent à 59 €/mois avec une tarification à l\'event.' },
      { q: 'Hook0 tient-il la charge ?', a: 'Oui. L\'architecture de Hook0 supporte PostgreSQL seul pour la simplicité ou Pulsar + S3 pour le très haut débit. Les clients Cloud traitent des millions d\'events par jour. La même architecture tourne à l\'identique en auto-hébergé.' },
    ],
  },
  comparisonSources: {
    competitors: ["Svix", "Hookdeck", "Convoy"],
    scope: "Cette page compare des plateformes d'envoi de webhooks sur leurs offres publiques, leurs licences et leur hébergement. Les prix sont ceux publiés par chaque éditeur, et les fonctionnalités reflètent leur documentation publique.",
    sources: [
      { label: "Tarifs Svix", url: "https://www.svix.com/pricing/", consulted: "2026-11-24" },
      { label: "Code source et licence de Svix sur GitHub", url: "https://github.com/svix/svix-webhooks", consulted: "2026-10-08" },
      { label: "Tarifs Hookdeck", url: "https://hookdeck.com/pricing", consulted: "2026-11-24", archive: "https://web.archive.org/web/20260914151910/https://hookdeck.com/pricing" },
      { label: "Code source et licence de Hookdeck Outpost sur GitHub", url: "https://github.com/hookdeck/outpost", consulted: "2026-09-29" },
      { label: "Releases de Convoy sur GitHub", url: "https://github.com/frain-dev/convoy/releases", consulted: "2026-09-29" },
      { label: "Tarifs Convoy", url: "https://www.getconvoy.io/pricing", consulted: "2026-10-15", archive: "https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing" },
    ],
    updated: "2026-12-05",
  },
  related: {
    h2: 'Sur le même sujet',
    links: [
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-vs-convoy', label: 'Hook0 vs Convoy' },
      { enSlug: 'svix-alternatives', label: 'Alternatives à Svix' },
      { enSlug: 'hookdeck-alternatives', label: 'Alternatives à Hookdeck' },
      { enSlug: 'build-vs-buy-webhooks', label: 'Build vs Buy webhooks' },
      { enSlug: 'self-hosted-webhooks', label: 'Webhooks auto-hébergés' },
      { enSlug: 'open-source-webhooks', label: 'Meilleur serveur webhook open source' },
    ],
  },
};
