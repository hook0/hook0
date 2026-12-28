// Per-page strings for hook0-vs-convoy (FR).
// /humanizer pro appliqué. Tutoiement. Pas d'em-dash, pas de pivot colon.
// SSPL pour Hook0 = « open source (SSPL-1.0) ». Convoy = Elastic License v2.0 (non OSI),
// donc « code source disponible », jamais « open source » nu.
// Faits revérifiés à la source le 2026-12-24 : API GitHub et README (v26.11.1 du 23/12/2026,
// 2 898 stars, Elastic License v2.0, file d'attente Postgres seule expérimentale et sous licence)
// et offres JSON-LD de getconvoy.io/pricing (Cloud Pro 99 $, Cloud Premium 499 $, Premium
// auto-hébergé 999 $, Enterprise sur devis). Le plafond Pro de 25 events/s a été lu le 2026-10-15 ;
// la page ne l'affiche plus, d'où la date dans le texte (comme webhook-cost-comparison).
// Coûts Hook0 : quotas journaliers sur un mois de 30 jours, dépassement aux tarifs de pricing.js.
module.exports = {
  pageTitle: 'Hook0 vs Convoy : plateformes webhook comparées | Hook0',
  pageDescription: 'Hook0 vs Convoy, vérifié le 24 décembre 2026 : coût de 100k à 10M events par mois, ELv2 ou SSPL selon l\'usage, et la migration pas à pas.',
  pageModified: '2026-12-24',
  breadcrumb: 'Hook0 vs Convoy',
  tldr: {
    h2: 'Hook0 ou Convoy : lequel choisir ?',
    body: "Choisis Convoy si une seule passerelle doit recevoir et envoyer tes webhooks, ou si tu envoies un million d'events par mois ou plus à rythme régulier, car son offre cloud Pro est un forfait de 99 $ par mois. Choisis Hook0 si tu envoies seulement des webhooks et veux un tier gratuit sans date de fin, un serveur auto-hébergé avec toutes ses fonctions et sans clé de licence, PostgreSQL pour seule dépendance et un cloud managé exploité en France par une société française. Les deux publient leur code source intégral sous des licences non approuvées par l'OSI, SSPL-1.0 pour Hook0 et Elastic License v2.0 pour Convoy.",
  },
  whatIs: {
    h2: "Qu'est-ce que Convoy ?",
    paragraphs: [
      "Convoy est une passerelle webhook écrite en Go par Frain Technologies (YC W22). Un même déploiement envoie des webhooks vers les endpoints de tes clients et reçoit ceux de fournisseurs comme GitHub, avec relances, limites de débit par endpoint et portail client. Il existe en édition Community auto-hébergée gratuite, en licence Premium auto-hébergée et en cloud managé.",
      "Le code est sur GitHub, dans <a href=\"https://github.com/frain-dev/convoy\" class=\"underline\">frain-dev/convoy</a>, sous Elastic License v2.0. Le 24 décembre 2026, le dépôt comptait environ 2 900 étoiles et sa dernière release, la v26.11.1, datait de la veille. Une installation auto-hébergée tourne sur PostgreSQL et Redis ; le README présente une file de livraison sur Postgres seul comme expérimentale et réservée aux installations sous licence.",
    ],
  },
  hero: {
    eyebrow: 'Comparaison',
    titleBefore: 'Hook0 vs Convoy',
    titleAccent: 'Même problème, compromis différents',
    subtitle: 'Tous deux publient leur code source intégral. Tous deux sur PostgreSQL. Les vraies différences sont ailleurs, Rust vs Go, SSPL-1.0 vs Elastic License v2.0, et des quotas d\'events par jour face à des forfaits au débit. Cette page décortique ce qui compte vraiment quand tu choisis pour la prod.',
    ctaPrimary: 'Démarrer gratuitement',
    ctaSecondary: 'Essayer le Playground',
  },
  differentiators: {
    eyebrow: 'Pourquoi Hook0',
    h2: 'Différences clés',
    cards: [
      { title: 'Quotas d\'events vs forfaits au débit', body: 'Convoy facture son cloud au débit : Pro coûte 99 $/mois forfaitaires pour 25 events par seconde, Premium 499 $/mois avec des limites sur mesure, et rien ne reste gratuit après l\'essai de 14 jours. En auto-hébergé, ses fonctions Premium (transformations JS, RBAC, white-label) coûtent 999 $/mois. Hook0 Cloud facture au volume quotidien : gratuit jusqu\'à 100 events par jour, Startup à 59 €/mois, Pro à 190 €/mois pour 100 000 events par jour, et le dépassement est facturé à l\'event au lieu de bloquer la livraison. Le serveur Hook0 auto-hébergé inclut toutes les fonctions sans coût de licence.' },
      { title: 'Une région UE vs un opérateur français', body: 'Le cloud managé de Hook0 fait tourner son plan de données applicatif en France chez Clever Cloud (CDN Cloudflare US divulgué dans notre <a href="/fr/accord-traitement-donnees" class="underline">DPA</a>), conçu pour la conformité RGPD, et Hook0 est exploité par une société française. Convoy Cloud te laisse choisir une région US ou UE à l\'inscription et liste des options de résidence des données sur son offre Enterprise ; l\'adresse de la société Convoy est à San Francisco. Où sont tes données et quel droit s\'applique au fournisseur sont deux questions distinctes.' },
      { title: 'Rust vs Go', body: 'Hook0 est écrit en Rust. Pas de garbage collector, donc pas de pauses GC, moins de mémoire utilisée et une latence plus prévisible sous charge. Convoy est écrit en Go, débit correct mais avec garbage collection. À haut volume, l\'écart se voit sur les latences en queue.' },
      { title: 'SSPL-1.0 vs Elastic License v2.0', body: 'Convoy utilise la licence Elastic v2.0, code source intégral disponible, mais proposer Convoy en service managé exige un accord commercial. Hook0 utilise SSPL-1.0, code source intégral disponible, mais les fournisseurs cloud ne peuvent pas le revendre comme service concurrent. Les deux sont des licences à code source disponible et aucune n\'est approuvée par l\'OSI. La différence pratique porte sur l\'activité restreinte, pas sur la quantité de code que tu peux lire.' },
    ],
  },
  comparison: {
    eyebrow: 'Comparaison de fonctionnalités',
    h2: 'Côte à côte',
    headers: { feature: 'Fonctionnalité', hook0: 'Hook0', convoy: 'Convoy' },
    rows: [
      { feature: 'Licence', hook0Html: 'SSPL-1.0 (source intégrale disponible, non approuvée OSI)', convoyHtml: 'Elastic License v2.0 (source intégrale disponible, non approuvée OSI)' },
      { feature: 'Langage', hook0Html: 'Rust', convoyHtml: 'Go' },
      { feature: 'Base de données', hook0Html: 'PostgreSQL seulement', convoyHtml: 'PostgreSQL + Redis (file sur Postgres seul expérimentale et sous licence)' },
      { feature: 'Offre gratuite', hook0Html: 'Cloud : 100 events/jour, sans date de fin', convoyHtml: 'Cloud : essai de 14 jours à 100 events/jour ; Community auto-hébergé reste gratuit' },
      { feature: 'Sens des webhooks', hook0Html: 'Sortants (envoi)', convoyHtml: 'Sortants + entrants' },
      { feature: 'Cloud managé', hook0Html: 'Oui (Clever Cloud FR, CDN Cloudflare US divulgué)', convoyHtml: 'Oui (région US ou UE, choisie à l\'inscription)' },
      { feature: 'Auto-hébergement', hook0Html: 'Gratuit (Docker / K8s)', convoyHtml: 'Gratuit (tier Community)' },
      { feature: 'Plans payants', hook0Html: 'Startup 59 €/mois, Pro 190 €/mois', convoyHtml: 'Cloud Pro 99 $/mois, Cloud Premium 499 $/mois, Premium auto-hébergé 999 $/mois, Enterprise sur devis' },
      { feature: 'SOC 2', hook0Html: 'Prévu', convoyHtml: 'SOC 2 Type 1' },
      { feature: 'En-tête de signature', hook0Html: '<code>X-Hook0-Signature</code> (HMAC-SHA256)', convoyHtml: '<code>X-Convoy-Signature</code> (HMAC)' },
      { feature: 'Logique de relances', hook0Html: 'Configurable 2-phases (rapide + lent, defaults intelligents)', convoyHtml: 'Configurable' },
      { feature: 'Dépôt principal', hook0Html: '<a href="https://github.com/hook0/hook0" class="underline">GitHub</a> + <a href="https://gitlab.com/hook0/hook0" class="underline">GitLab</a>', convoyHtml: '<a href="https://github.com/frain-dev/convoy" class="underline">GitHub</a> (~2,9k stars)' },
      { feature: 'Financement', hook0Html: '100% bootstrappé', convoyHtml: 'VC-backed (YC W22, Frain Technologies)' },
    ],
  },
  cost: {
    h2: 'Combien coûte chacun au même volume mensuel',
    intro: "Hook0 facture un quota d'events par jour et Convoy un palier de débit, donc les deux grilles ne se comparent pas telles quelles. Ce tableau les ramène à une facture mensuelle pour le même trafic, aux prix publics relus le 24 décembre 2026, hors TVA.",
    caption: 'Coût mensuel de Hook0 Cloud et de Convoy Cloud à volume égal',
    headers: { volume: 'Events par mois', hook0: 'Hook0', convoy: 'Convoy' },
    rows: [
      { volume: "Jusqu'à 3 000 (100 par jour)", hook0: '0 € sur Developer, sans date de fin', convoy: "0 $ pendant l'essai de 14 jours, puis 99 $ sur Cloud Pro" },
      { volume: '100 000 (environ 3 300 par jour)', hook0: '59 € sur Startup', convoy: '99 $ sur Cloud Pro' },
      { volume: '1 million (environ 33 000 par jour)', hook0: '190 € sur Pro', convoy: '99 $ sur Cloud Pro' },
      { volume: '5 millions (environ 167 000 par jour)', hook0: 'Environ 390 € sur Pro (190 € plus 2M events en dépassement à 0,0001 €)', convoy: '99 $ sur Cloud Pro' },
      { volume: '10 millions (environ 333 000 par jour)', hook0: 'Environ 890 € sur Pro (190 € plus 7M events en dépassement à 0,0001 €)', convoy: '99 $ sur Cloud Pro si les pics restent sous son plafond de débit, sinon 499 $ sur Premium' },
      { volume: 'Auto-hébergé, toutes les fonctions', hook0: '0 € de licence, infrastructure non comprise', convoy: '999 $ par mois pour la licence Premium, infrastructure non comprise' },
    ],
    notes: [
      "Les quotas Hook0 sont journaliers. Startup couvre 30 000 events par jour, puis 0,003 € par event ; Pro couvre 100 000 par jour, puis 0,0001 € par event. Les chiffres supposent un trafic réparti sur un mois de 30 jours. Sur les offres payantes, le dépassement est facturé, jamais bloqué.",
      "Convoy Cloud ne facture pas à l'event. Quand nous avons relu ses limites le 15 octobre 2026, Pro autorisait 25 events par seconde et Premium des limites sur mesure ; la page de tarifs n'affiche plus que les prix de 99 $ et 499 $. Dix millions d'events par mois répartis régulièrement font environ 3,9 events par seconde, donc ton débit de pointe compte plus que ton total mensuel.",
      "En auto-hébergé, la licence Premium de Convoy débloque les portal links, les transformations JavaScript, le contrôle d'accès par rôles, le circuit breaking par endpoint et le white-labelling. Le serveur Hook0 n'a pas de palier payant, et le code que tu auto-héberges est celui qui fait tourner Hook0 Cloud.",
    ],
    verdict: "À partir d'environ un million d'events par mois, Convoy Cloud coûte moins cher au prix catalogue, tant que ton trafic reste sous son plafond de débit. En dessous, quand tu veux une offre gratuite qui n'expire pas, ou quand tu auto-héberges et veux toutes les fonctions sans frais de licence, Hook0 coûte moins cher.",
  },
  license: {
    h2: 'SSPL-1.0 ou Elastic License v2.0 : ce que chacune te permet',
    intro: "Aucune des deux licences n'est approuvée par l'OSI, et les deux te laissent lire, modifier et auto-héberger tout le code. Elles restreignent des usages différents, et ce sont eux qu'une revue juridique examinera.",
    caption: 'Ce que permettent les licences de Hook0 et de Convoy, par usage',
    headers: { useCase: 'Ce que tu veux faire', hook0: 'Hook0 (SSPL-1.0)', convoy: 'Convoy (Elastic License v2.0)' },
    rows: [
      { useCase: 'Auto-héberger pour envoyer les webhooks de ton propre produit', hook0: 'Autorisé, toutes les fonctions incluses', convoy: 'Autorisé ; les fonctions Premium exigent une clé de licence payante' },
      { useCase: 'Lire, forker et modifier le code', hook0: 'Autorisé', convoy: 'Autorisé' },
      { useCase: 'Modifier le code pour activer des fonctions payantes', hook0: "Pas de clé de licence, rien à activer", convoy: 'Interdit ; la licence défend de déplacer, modifier ou contourner la clé de licence' },
      { useCase: 'Vendre le logiciel lui-même comme service webhook hébergé', hook0: 'Autorisé seulement si tu publies sous SSPL le code de toute ta pile de service', convoy: 'Interdit sans accord commercial avec Convoy' },
      { useCase: "Passer une règle d'achat qui exige une licence OSI", hook0: 'Non', convoy: 'Non' },
    ],
    note: "Lecture simple des textes de licence (section 13 de la SSPL-1.0, « Limitations » de l'Elastic License 2.0), sans valeur de conseil juridique. Les SDK clients de Hook0 sont sous MIT.",
  },
  migration: {
    h2: 'Passer de Convoy à Hook0, étape par étape',
    intro: "Les deux modèles de données se correspondent presque terme à terme. L'essentiel du travail tient dans la bascule, que tu peux mener client par client.",
    steps: [
      "Liste ce que Convoy fait pour toi aujourd'hui. Les projets sortants passent sur Hook0. Les projets entrants, où Convoy reçoit les webhooks de fournisseurs, restent sur Convoy ou vont vers une passerelle entrante, car Hook0 envoie seulement des webhooks.",
      "Fais correspondre les objets. Un projet Convoy devient une application Hook0, chaque endpoint Convoy et sa souscription deviennent une souscription Hook0 (une URL cible et les types d'events qu'elle reçoit), et les types d'events Convoy deviennent des types d'events Hook0.",
      "Crée l'application, les types d'events et les souscriptions par l'API ou le tableau de bord de Hook0, sur Hook0 Cloud ou sur ton propre serveur.",
      "Change le producteur. Là où ton code publie un event vers Convoy, il envoie le même payload à l'API d'events de Hook0.",
      "Mets à jour la vérification des signatures. Les récepteurs vérifient <code>X-Hook0-Signature</code> (HMAC-SHA256 sur le corps brut) au lieu de <code>X-Convoy-Signature</code>. Demande à chaque client d'accepter les deux en-têtes jusqu'à la fin de sa bascule.",
      "Bascule un client à la fois. Crée ses souscriptions Hook0, envoie ses events vers Hook0 et désactive ses endpoints Convoy dans le même déploiement, pour qu'aucun récepteur ne reçoive deux fois le même event. Si une livraison manque, rejoue-la avec <code>POST /events/{event_id}/replay</code>.",
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Questions fréquentes',
    items: [
      { q: 'Convoy est-il open source ?', a: 'Convoy publie son code source intégral sous licence Elastic v2.0, qui n\'est pas une licence open source approuvée par l\'OSI, elle interdit de proposer Convoy en service managé sans accord commercial. Hook0 est dans la même famille, code source intégral sous SSPL-1.0, non approuvée par l\'OSI elle aussi, avec une restriction visant les fournisseurs cloud qui le revendraient. Si ta politique d\'achat exige strictement une licence OSI, aucun des deux ne qualifie.' },
      { q: 'Convoy propose-t-il un cloud managé ?', a: 'Oui. Convoy Cloud propose un essai de 14 jours (1 projet, 100 événements par jour), puis Pro à 99 $/mois forfaitaires et Premium à 499 $/mois, sans facturation à l\'event (le 15 octobre 2026, Pro était plafonné à 25 events par seconde). Tu choisis une région US ou UE à l\'inscription. Le cloud managé de Hook0 est hébergé en UE dès le tier gratuit, avec des plans payants à 59 € et 190 € par mois.' },
      { q: 'Comment Hook0 et Convoy se comparent-ils sur les prix ?', a: 'En auto-hébergement, les deux serveurs sont gratuits, mais les fonctions Premium de Convoy coûtent 999 $/mois alors que le serveur Hook0 les inclut toutes. Dans le cloud, Convoy facture un forfait par palier de débit, 99 $/mois sur Pro et 499 $/mois sur Premium. Hook0 Cloud est gratuit jusqu\'à 100 events par jour, puis 59 €/mois pour 30 000 events par jour et 190 €/mois pour 100 000, avec un dépassement facturé à l\'event. À 100 000 events par mois, Hook0 coûte 59 € contre 99 $. À 1 million, il coûte 190 € contre 99 $, et à 10 millions environ 890 € contre 99 $ si tes pics tiennent dans Convoy Pro. Le tableau des coûts plus haut détaille chaque palier.' },
      { q: 'Comment Hook0 et Convoy se comparent-ils en performances ?', a: 'Hook0 est écrit en Rust, donc pas de pauses garbage collection. Latence plus prévisible et moins de mémoire sous charge. Convoy est écrit en Go, qui tourne bien mais a un overhead GC. Côté infra, tous deux ont besoin de PostgreSQL, mais Convoy demande aussi Redis.' },
      { q: 'Que fait Convoy mieux que Hook0 ?', a: 'Convoy gère les webhooks entrants et sortants dans un seul produit, alors que Hook0 se concentre sur la livraison sortante. Convoy a aussi une attestation SOC 2 Type 1, plus d\'étoiles GitHub (environ 2 900), des clients fintech de référence cités publiquement, et des forfaits cloud au débit dès 99 $/mois que certaines équipes préfèrent pour la prévisibilité de facturation.' },
      { q: 'Convoy est-il toujours maintenu ?', a: 'Oui, à en juger par son dépôt public. Convoy a publié 10 releases entre le 28 septembre et le 23 décembre 2026 (la dernière est la v26.11.1), et 19 commits de 3 auteurs sont arrivés entre le 24 novembre et le 23 décembre, dont 13 d\'un seul mainteneur. Certaines pages concurrentes disent que la société derrière Convoy a réduit son activité. Nous ne pouvons pas vérifier l\'effectif d\'un éditeur : lis toi-même l\'historique des releases avant de décider.' },
      { q: 'Comment passer de Convoy à Hook0 ?', a: 'Fais correspondre les deux modèles. Un projet Convoy devient une application Hook0, chaque endpoint Convoy et sa souscription deviennent une souscription Hook0 (une URL cible et les types d\'events qu\'elle reçoit), et les types d\'events Convoy deviennent des types d\'events Hook0. Pointe ensuite ton producteur vers l\'API d\'events de Hook0 au lieu de celle de Convoy. La signature change aussi : Hook0 signe chaque livraison en HMAC-SHA256 dans un en-tête X-Hook0-Signature, donc chaque récepteur met à jour son code de vérification au moment de la bascule. Bascule un client à la fois pour que personne ne reçoive deux fois le même event. Hook0 envoie seulement des webhooks, donc si Convoy reçoit aussi des webhooks entrants pour toi, garde cette partie sur un autre outil.' },
      { q: 'Convoy est-il moins cher que Hook0 ?', a: "Ça dépend du volume. À 100 000 events par mois, Hook0 Startup coûte 59 € et Convoy Cloud Pro 99 $. À partir d'environ un million d'events par mois, le forfait de 99 $ de Convoy Pro coûte moins cher que Hook0 Pro (190 € à 1 million, environ 890 € à 10 millions), tant que ton débit de pointe tient dans son plafond. En auto-hébergé avec toutes les fonctions, Hook0 n'a aucun frais de licence alors que Convoy Premium coûte 999 $ par mois. Prix relus le 24 décembre 2026, hors TVA." },
      { q: 'Convoy ou Hookdeck : lequel choisir ?', a: 'Convoy est une seule passerelle qui reçoit et envoie des webhooks, et tu peux auto-héberger gratuitement son édition Community. Hookdeck répartit le travail en deux produits. L\'Event Gateway reçoit les webhooks de fournisseurs comme Stripe ou GitHub ; c\'est un service managé au code fermé, de 0 à 499 $/mois. Outpost envoie les webhooks à tes clients ; il est sous licence Apache-2.0 et tourne en auto-hébergé ou en managé à 10 $ par million d\'events. Si tu as seulement besoin d\'envoyer des events vers les endpoints de tes utilisateurs, compare le côté sortant de Convoy, Outpost et Hook0. Hook0 couvre ce seul sens, s\'auto-héberge avec PostgreSQL pour seule dépendance et fait tourner son cloud en France.' },
    ],
  },
  comparisonSources: {
    competitors: ["Convoy"],
    scope: "Cette page compare les offres publiques, le coût à volume égal, les termes de licence et l'état de maintenance de Hook0 et de Convoy, avec les faits sur Hookdeck repris de notre page Hook0 vs Hookdeck. Les prix sont ceux publiés par chaque éditeur, et la maintenance est tirée de l'activité publique de Convoy sur GitHub.",
    sources: [
      { label: "Releases de Convoy sur GitHub", url: "https://github.com/frain-dev/convoy/releases", consulted: "2026-12-24" },
      { label: "Historique des commits de Convoy sur GitHub", url: "https://github.com/frain-dev/convoy/commits/main", consulted: "2026-12-24" },
      { label: "README de Convoy sur GitHub", url: "https://github.com/frain-dev/convoy/blob/main/README.md", consulted: "2026-12-24" },
      { label: "Tarifs Convoy", url: "https://www.getconvoy.io/pricing", consulted: "2026-12-24", archive: "https://web.archive.org/web/20260604143101/https://www.getconvoy.io/pricing" },
      { label: "Licence de Convoy sur GitHub", url: "https://github.com/frain-dev/convoy/blob/main/LICENSE", consulted: "2026-12-24" },
      { label: "Tarifs Hook0", url: "https://www.hook0.com/fr/tarifs", consulted: "2026-12-24" },
    ],
    updated: "2026-12-24",
  },
  related: {
    h2: 'Sur le même sujet',
    links: [
      { enSlug: 'hook0-vs-hookbase', label: 'Hook0 vs Hookbase' },
      { enSlug: 'hook0-vs-svix', label: 'Hook0 vs Svix' },
      { enSlug: 'hook0-vs-hookdeck', label: 'Hook0 vs Hookdeck' },
      { enSlug: 'hook0-alternatives', label: 'Alternatives à Hook0' },
      { enSlug: 'self-hosted-webhooks', label: 'Webhooks auto-hébergés' },
      { enSlug: 'webhook-cost-comparison', label: 'Comparatif de coût webhook' },
      { enSlug: 'eu-webhook-infrastructure', label: 'Infrastructure webhook européenne' },
      { enSlug: 'sovereign-webhooks', label: 'Webhooks souverains' },
    ],
  },
};
