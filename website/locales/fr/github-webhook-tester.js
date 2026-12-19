// Per-page strings for github-webhook-tester (FR).
// Same structure as locales/en/github-webhook-tester.js. /humanizer pro appliqué,
// tutoiement, pas d'em-dash. Faits GitHub relus le 2026-11-24 sur docs.github.com
// (validating-webhook-deliveries, webhook-events-and-payloads, creating-webhooks,
// redelivering-webhooks). Licence : « code source ouvert (SSPL-1.0) ».
module.exports = {
  slug: 'github-webhook-tester',
  track: 'github-webhook-tester',
  pageTitle: 'Tester un webhook GitHub : chaque livraison, chaque signature | Hook0',
  pageDescription:
    'Teste tes webhooks GitHub gratuitement, sans inscription. Pointe un webhook de dépôt vers une URL publique et lis le payload, le header X-GitHub-Event et la signature X-Hub-Signature-256 à vérifier.',
  keywords:
    'tester webhook github, test webhook github, testeur webhook github, tester webhook github en local, vérifier signature webhook github, x-hub-signature-256',
  faqHeading: 'Questions sur le test des webhooks GitHub',
  ui: {
    step: 'Étape',
    related: 'À lire aussi',
    tool: 'Ouvrir play.hook0.com',
    playground: 'Testeur webhook',
    free: 'Webhook gratuit',
  },
  hero: {
    eyebrow: 'Testeur de webhook GitHub',
    h1Before: 'Teste tes webhooks GitHub',
    h1Accent: 'et inspecte chaque livraison',
    subtitle:
      'Pointe un webhook de dépôt ou d\'organisation vers une URL publique et lis dans ton navigateur le payload, le type d\'event <code>X-GitHub-Event</code> et le header <code>X-Hub-Signature-256</code>. Sans inscription, rien à installer.',
    ctaPrimary: 'Ouvrir le testeur',
    ctaSecondary: 'Comment marche le testeur',
    trust: 'Gratuit, sans compte. Marche avec les webhooks de dépôt et d\'organisation.',
  },
  steps: {
    eyebrow: 'Comment ça marche',
    h2: 'Tester un webhook GitHub en quatre étapes',
    intro:
      'play.hook0.com capte la livraison à ta place. Tu lis le payload et les headers exacts bien avant que ton handler soit prêt.',
    items: [
      {
        title: 'Récupère une URL publique',
        body: 'Ouvre <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">le testeur</a> pour obtenir une URL qui accepte n\'importe quel POST. Rien à installer, pas de serveur à toi.',
      },
      {
        title: 'Ajoute-la à ton dépôt',
        body: 'Dans ton dépôt, ouvre Settings, Webhooks, Add webhook et colle l\'URL dans le champ Payload URL. Choisis les events qui t\'intéressent et enregistre.',
      },
      {
        title: 'Déclenche et inspecte',
        body: 'Fais l\'action, par exemple un push ou une nouvelle pull request, puis lis le corps brut et les headers <code>X-GitHub-Event</code>, <code>X-GitHub-Delivery</code> et <code>X-Hub-Signature-256</code>.',
      },
      {
        title: 'Renvoie pendant que tu débogues',
        body: 'GitHub garde une liste Recent Deliveries sur le webhook, avec un bouton Redeliver : tu renvoies le même payload, vieux de 3 jours au plus, pendant que tu corriges ton handler.',
      },
    ],
  },
  signature: {
    eyebrow: 'Signature',
    h2: 'Comment GitHub signe une livraison de webhook',
    intro:
      'GitHub signe la livraison avec un secret que tu définis sur le webhook. Tu confirmes ainsi que la requête vient bien de GitHub. Reproduis le header à l\'identique et c\'est réglé.',
    facts: [
      { label: 'Header de signature', value: '<code>X-Hub-Signature-256</code>, une valeur qui commence par <code>sha256=</code>.' },
      { label: 'Algorithme', value: 'HMAC-SHA256 en hexadécimal, calculé sur le corps brut de la requête.' },
      { label: 'Ancien header', value: '<code>X-Hub-Signature</code> porte une ancienne signature SHA-1, gardée pour la compatibilité. Utilise la version 256.' },
      { label: 'Secret partagé', value: 'Le secret saisi dans les réglages du webhook. Garde-le à la création du hook. Si tu le perds, définis-en un nouveau dans les mêmes réglages.' },
      { label: 'Event et livraison', value: '<code>X-GitHub-Event</code> donne le nom de l\'event, <code>X-GitHub-Delivery</code> est un GUID unique pour cet event.' },
      { label: 'Renvoyer une livraison', value: 'Recent Deliveries, puis Redeliver, renvoie un payload des 3 derniers jours.' },
    ],
    note: 'Lis le corps brut et la valeur de <code>X-Hub-Signature-256</code> dans le testeur, puis recalcule le HMAC dans ton code pour vérifier qu\'ils correspondent.',
    sample: {
      h3: 'Vérifie ton code avec les valeurs de test de GitHub',
      intro: 'Une vérification Node.js qui compare en temps constant. Passe-lui les valeurs de test publiées par GitHub avant de la brancher sur un vrai webhook.',
      code: "const crypto = require('node:crypto');\n\nfunction verifyGitHub(rawBody, signatureHeader, secret) {\n  const expected = 'sha256=' + crypto.createHmac('sha256', secret).update(rawBody).digest('hex');\n  const a = Buffer.from(expected);\n  const b = Buffer.from(signatureHeader || '');\n  return a.length === b.length && crypto.timingSafeEqual(a, b);\n}",
      test: 'Avec le secret <code>It\'s a Secret to Everybody</code> et le payload <code>Hello, World!</code>, GitHub attend <code>sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17</code>. Si ta fonction renvoie false sur ces valeurs, le problème est dans ton code, pas dans la livraison.',
    },
  },
  faq: {
    items: [
      {
        q: 'Comment tester un webhook GitHub ?',
        a: 'Ouvre le testeur pour obtenir une URL publique, ajoute-la comme Payload URL dans Settings, Webhooks de ton dépôt, puis déclenche un event. Le testeur affiche le corps et les headers exacts envoyés par GitHub, et GitHub garde une liste Recent Deliveries depuis laquelle tu peux renvoyer une livraison pendant 3 jours.',
      },
      {
        q: 'Comment tester un webhook GitHub en local ?',
        a: 'Installe la CLI Hook0 et lance <code>hook0 listen 3000</code>. Elle ouvre une URL publique sur play.hook0.com et relaie chaque requête reçue vers ton serveur local sur le port 3000, sans ouvrir de port sur ta machine. Mets cette URL comme Payload URL.',
      },
      {
        q: 'Quel header contient la signature d\'un webhook GitHub ?',
        a: '<code>X-Hub-Signature-256</code> : un HMAC-SHA256 hexadécimal du corps brut, préfixé par <code>sha256=</code>. L\'ancien header <code>X-Hub-Signature</code> porte une valeur SHA-1 que tu peux ignorer.',
      },
      {
        q: 'Pourquoi ma vérification de signature GitHub échoue-t-elle ?',
        a: 'En général parce que le corps a été parsé puis ré-encodé avant le calcul. GitHub signe les octets bruts : calcule le HMAC sur le payload exact que tu as reçu. Le header et le corps comparés dans le testeur te montrent quoi signer.',
      },
      {
        q: 'Le testeur de webhook est-il gratuit ?',
        a: 'Oui. <a href="https://play.hook0.com" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300 underline">play.hook0.com</a> est gratuit et sans inscription. Quand tu veux envoyer tes propres webhooks signés à tes utilisateurs, Hook0 Cloud a une offre gratuite, et tu peux auto-héberger le serveur, publié en code source ouvert (SSPL-1.0).',
      },
      {
        q: 'Combien de temps le testeur garde-t-il mes requêtes, et qui peut les voir ?',
        a: 'Chaque URL garde jusqu\'à 1 000 requêtes, les plus anciennes partent en premier, et chaque requête est supprimée au bout de 24 heures. Il n\'y a pas de compte, donc rien ne relie l\'URL à toi, et la page ne charge aucun script d\'analyse d\'audience. Toute personne qui a l\'URL peut lire ce qu\'elle a reçu : ne mets pas de vrais secrets dans tes payloads de test.',
      },
    ],
  },
};
