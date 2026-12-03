// Per-page strings for shopify-webhook-tester (FR).
// Same structure as locales/en/shopify-webhook-tester.js. /humanizer pro appliqué,
// tutoiement, pas d'em-dash. Faits Shopify relus le 2026-11-24 sur shopify.dev
// (verify-deliveries, delivery-structure, shopify-cli app webhook trigger).
// Licence : « code source ouvert (SSPL-1.0) ».
module.exports = {
  slug: 'shopify-webhook-tester',
  track: 'shopify-webhook-tester',
  pageTitle: 'Tester un webhook Shopify : pourquoi le base64 casse ton HMAC | Hook0',
  pageDescription:
    'Teste tes webhooks Shopify gratuitement, sans inscription. Pointe un webhook vers une URL publique et lis le payload, le header X-Shopify-Topic et la signature base64 X-Shopify-Hmac-Sha256 à vérifier.',
  keywords:
    'tester webhook shopify, test webhook shopify, testeur webhook shopify, vérifier webhook shopify, hmac webhook shopify, x-shopify-hmac-sha256',
  faqHeading: 'Questions sur le test des webhooks Shopify',
  ui: {
    step: 'Étape',
    related: 'À lire aussi',
    tool: 'Ouvrir play.hook0.com',
    playground: 'Testeur webhook',
    free: 'Webhook gratuit',
  },
  hero: {
    eyebrow: 'Testeur de webhook Shopify',
    h1Before: 'Teste tes webhooks Shopify',
    h1Accent: 'et inspecte le HMAC brut',
    subtitle:
      'Pointe un webhook Shopify vers une URL publique et lis dans ton navigateur le payload, le header <code>X-Shopify-Topic</code> et la signature base64 <code>X-Shopify-Hmac-Sha256</code>. Sans inscription, rien à installer.',
    ctaPrimary: 'Ouvrir le testeur',
    ctaSecondary: 'Comment marche le testeur',
    trust: 'Gratuit, sans compte. Marche avec les webhooks d\'app et de boutique.',
  },
  steps: {
    eyebrow: 'Comment ça marche',
    h2: 'Tester un webhook Shopify en quatre étapes',
    intro:
      'play.hook0.com reçoit la livraison à ta place. Tu vois le corps exact et la signature base64 avant d\'écrire ta vérification.',
    items: [
      {
        title: 'Récupère une URL publique',
        body: 'Ouvre <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">le testeur</a> pour obtenir une URL qui accepte n\'importe quel POST. Rien à installer, aucun serveur à faire tourner.',
      },
      {
        title: 'Abonne un webhook à cette URL',
        body: 'Mets cette URL comme adresse d\'un topic de webhook, dans la config de ton app ou avec <code>shopify app webhook trigger</code>, puis envoie une livraison de test.',
      },
      {
        title: 'Inspecte la livraison',
        body: 'Lis le corps brut et les headers <code>X-Shopify-Topic</code>, <code>X-Shopify-Shop-Domain</code> et <code>X-Shopify-Hmac-Sha256</code> tels que Shopify les a envoyés.',
      },
      {
        title: 'Fais correspondre le HMAC',
        body: 'Copie le corps brut et la signature dans ton handler et vérifie que ton HMAC base64 correspond avant la mise en ligne.',
      },
    ],
  },
  signature: {
    eyebrow: 'Signature',
    h2: 'Comment Shopify signe un webhook, et le piège du base64',
    intro:
      'Shopify signe chaque webhook avec le secret de ton app pour que tu puisses vérifier qu\'il est authentique. Ce qui fait échouer la plupart des premiers essais, c\'est l\'encodage : le condensat est en base64, pas en hexadécimal.',
    facts: [
      { label: 'Header de signature', value: '<code>X-Shopify-Hmac-Sha256</code>.' },
      { label: 'Algorithme', value: 'HMAC-SHA256 sur le corps brut de la requête, encodé en base64. L\'hexadécimal est l\'erreur classique.' },
      { label: 'Secret de signature', value: 'Le client secret de ton app (API secret key). Il n\'y a pas de secret par webhook.' },
      { label: 'Headers de routage', value: '<code>X-Shopify-Topic</code> donne le topic, <code>X-Shopify-Shop-Domain</code> la boutique, <code>X-Shopify-Webhook-Id</code> sert à dédoublonner.' },
      { label: 'Comparer sans fuite', value: 'Compare en temps constant, comme l\'exemple Node de Shopify avec <code>crypto.timingSafeEqual</code>.' },
      { label: 'Envoyer des events de test', value: '<code>shopify app webhook trigger --address</code> envoie une livraison d\'exemple vers l\'URL HTTPS de ton choix.' },
    ],
    note: 'Le corps exact et la valeur base64 de <code>X-Shopify-Hmac-Sha256</code> lus dans le testeur te montrent précisément quoi reproduire.',
  },
  faq: {
    items: [
      {
        q: 'Comment tester un webhook Shopify ?',
        a: 'Ouvre le testeur pour obtenir une URL publique, abonne-y un topic de webhook dans la config de ton app ou avec <code>shopify app webhook trigger</code>, puis envoie une livraison. Le testeur affiche le corps brut et les headers envoyés par Shopify.',
      },
      {
        q: 'Pourquoi ma vérification HMAC Shopify échoue-t-elle ?',
        a: 'La raison la plus fréquente est l\'encodage : <code>X-Shopify-Hmac-Sha256</code> est en base64, pas en hexadécimal. Calcule le HMAC-SHA256 du corps brut avec le secret de ton app, encode le résultat en base64, puis compare. Signe les octets bruts, jamais un corps re-sérialisé.',
      },
      {
        q: 'Quel secret signe un webhook Shopify ?',
        a: 'Le client secret de ton app, aussi appelé API secret key, signe chaque webhook. Ce n\'est pas un secret par webhook : la même valeur vérifie tous les topics de cette app.',
      },
      {
        q: 'Comment vérifier le header X-Shopify-Hmac-Sha256 ?',
        a: 'Prends le corps brut de la requête, calcule le HMAC-SHA256 avec le secret de ton app, encode le résultat en base64 et compare-le au header en temps constant. Le corps et le header exacts lus dans le testeur te disent quoi donner au HMAC.',
      },
      {
        q: 'Le testeur de webhook est-il gratuit ?',
        a: 'Oui. <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">play.hook0.com</a> est gratuit et sans inscription. Quand tu veux envoyer tes propres webhooks signés, Hook0 Cloud a une offre gratuite, et tu peux auto-héberger le serveur, publié en code source ouvert (SSPL-1.0).',
      },
      {
        q: 'Combien de temps le testeur garde-t-il mes requêtes, et qui peut les voir ?',
        a: 'Chaque URL garde jusqu\'à 1 000 requêtes, les plus anciennes partent en premier, et chaque requête est supprimée au bout de 24 heures. Il n\'y a pas de compte, donc rien ne relie l\'URL à toi, et la page ne charge aucun script d\'analyse d\'audience. Toute personne qui a l\'URL peut lire ce qu\'elle a reçu : ne mets pas de vrais secrets dans tes payloads de test.',
      },
    ],
  },
};
