// Per-page strings for stripe-webhook-tester (FR).
// Same structure as locales/en/stripe-webhook-tester.js. /humanizer pro appliqué,
// tutoiement, pas d'em-dash. Faits Stripe relus le 2026-11-24 sur
// docs.stripe.com (webhooks, signatures, cli/listen, stripe-cli/triggers).
// Licence : « code source ouvert (SSPL-1.0) », jamais « open source » seul.
module.exports = {
  slug: 'stripe-webhook-tester',
  track: 'stripe-webhook-tester',
  pageTitle: 'Tester un webhook Stripe : la signature, header par header | Hook0',
  pageDescription:
    'Teste tes webhooks Stripe gratuitement, sans inscription. Pointe un endpoint Stripe vers une URL publique et lis le corps brut et le header Stripe-Signature pour que ta vérification whsec_ passe.',
  keywords:
    'tester webhook stripe, test webhook stripe, testeur webhook stripe, vérifier signature webhook stripe, stripe-signature, stripe listen',
  faqHeading: 'Questions sur le test des webhooks Stripe',
  ui: {
    step: 'Étape',
    related: 'À lire aussi',
    tool: 'Ouvrir play.hook0.com',
    playground: 'Testeur webhook',
    free: 'Webhook gratuit',
  },
  hero: {
    eyebrow: 'Testeur de webhook Stripe',
    h1Before: 'Teste tes webhooks Stripe',
    h1Accent: 'et lis chaque octet envoyé',
    subtitle:
      'Pointe un endpoint Stripe vers une URL publique, puis lis dans ton navigateur le corps brut et le header <code>Stripe-Signature</code>. Sans inscription, rien à installer. Le moyen le plus rapide de voir pourquoi une vérification de signature passe ou échoue.',
    ctaPrimary: 'Ouvrir le testeur',
    ctaSecondary: 'Comment marche le testeur',
    trust: 'Gratuit, sans compte. Marche avec les events en mode test comme en production.',
  },
  steps: {
    eyebrow: 'Comment ça marche',
    h2: 'Tester un webhook Stripe en quatre étapes',
    intro:
      'play.hook0.com reçoit l\'event à ta place. Tu vois ce que Stripe a vraiment envoyé avant d\'écrire la moindre ligne de vérification.',
    items: [
      {
        title: 'Récupère une URL publique',
        body: 'Ouvre <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">le testeur</a> : il te donne une URL qui accepte n\'importe quel POST HTTP. Rien à installer.',
      },
      {
        title: 'Pointe Stripe dessus',
        body: 'Ajoute l\'URL comme endpoint dans le Dashboard Stripe, ou redirige vers elle avec <code>stripe listen --forward-to</code>. Puis déclenche un event avec <code>stripe trigger payment_intent.succeeded</code>.',
      },
      {
        title: 'Lis la livraison brute',
        body: 'Tu vois le corps exact posté par Stripe et tous les headers, dont <code>Stripe-Signature</code> avec son timestamp <code>t=</code> et sa signature <code>v1=</code>.',
      },
      {
        title: 'Corrige ta vérification',
        body: 'Copie le corps brut et la signature dans ton handler et vérifie que le HMAC correspond avant de passer en production.',
      },
    ],
  },
  signature: {
    eyebrow: 'Signature',
    h2: 'Ce que contient vraiment le header Stripe-Signature',
    intro:
      'Stripe signe chaque event pour que tu puisses prouver qu\'il vient de Stripe et qu\'il n\'a pas été rejoué. Une chaîne signée mal reconstruite est la cause habituelle d\'un échec. Voici exactement ce qu\'il faut reproduire.',
    facts: [
      { label: 'Header de signature', value: '<code>Stripe-Signature</code>, avec un timestamp <code>t=</code> et une signature <code>v1=</code>.' },
      { label: 'Algorithme', value: 'HMAC avec SHA-256.' },
      { label: 'Ce qui est signé', value: 'Le timestamp, un point, puis le corps brut de la requête : <code>t + "." + payload</code>. Signe les octets bruts, jamais un objet re-sérialisé.' },
      { label: 'Secret de signature', value: 'Le secret de ton endpoint, préfixé <code>whsec_</code>. Un endpoint qui reçoit des events de test et de production a un secret différent pour chacun.' },
      { label: 'Fenêtre anti-rejeu', value: 'Par défaut, les bibliothèques Stripe refusent un timestamp de plus de cinq minutes. Garde ce contrôle actif.' },
      { label: 'Envoyer des events de test', value: '<code>stripe trigger</code>, <code>stripe listen --forward-to</code>, ou la création d\'un objet dans le Dashboard.' },
    ],
    note: 'Le testeur affiche côte à côte le corps brut et la valeur de <code>Stripe-Signature</code>. C\'est tout ce qu\'il te faut pour recalculer le HMAC en local.',
  },
  faq: {
    items: [
      {
        q: 'Comment tester un webhook Stripe ?',
        a: 'Ouvre le testeur pour obtenir une URL publique, ajoute-la comme endpoint dans le Dashboard Stripe ou redirige vers elle avec <code>stripe listen</code>, puis envoie un event avec <code>stripe trigger</code>. Le testeur affiche le corps brut et les headers postés par Stripe.',
      },
      {
        q: 'Où trouver le secret de signature de mon webhook Stripe ?',
        a: 'Dans le Dashboard Stripe, ouvre l\'endpoint dans Workbench et clique pour révéler son secret de signature. Il commence par <code>whsec_</code>. Quand tu lances <code>stripe listen</code>, la CLI affiche un secret distinct pour la redirection locale.',
      },
      {
        q: 'Pourquoi la vérification de signature Stripe échoue-t-elle ?',
        a: 'Presque toujours parce que la chaîne signée ne correspond pas octet pour octet. Stripe signe <code>timestamp + "." + corps brut</code> : vérifie donc les octets bruts de la requête, jamais un objet parsé puis re-sérialisé. Le corps exact et le header <code>Stripe-Signature</code> lus dans le testeur te disent quoi reproduire.',
      },
      {
        q: 'Peut-on tester des webhooks Stripe sans son propre serveur ?',
        a: 'Oui, au moins pour inspecter les livraisons. Le testeur te donne une URL publique qui reçoit les events dans le navigateur, sans exposer ton localhost. Il te faut quand même un compte Stripe pour envoyer des events, et le mode test est gratuit.',
      },
      {
        q: 'Le testeur de webhook est-il gratuit ?',
        a: 'Oui. <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">play.hook0.com</a> est gratuit et sans inscription. Quand tu veux envoyer tes propres webhooks signés en production, Hook0 Cloud a une offre gratuite, et tu peux auto-héberger le serveur, publié en code source ouvert (SSPL-1.0).',
      },
      {
        q: 'Combien de temps le testeur garde-t-il mes requêtes, et qui peut les voir ?',
        a: 'Chaque URL garde jusqu\'à 1 000 requêtes, les plus anciennes partent en premier, et chaque requête est supprimée au bout de 24 heures. Il n\'y a pas de compte, donc rien ne relie l\'URL à toi, et la page ne charge aucun script d\'analyse d\'audience. Toute personne qui a l\'URL peut lire ce qu\'elle a reçu : ne mets pas de vrais secrets dans tes payloads de test.',
      },
    ],
  },
};
