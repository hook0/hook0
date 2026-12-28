// URL slug map: English slug (source) -> translated slugs per locale.
//
// EN is the base language: every page renders at the site root with its English
// slug. A page is rendered for FR/DE ONLY if it has an entry here for that
// locale. Add a key when a page's data-driven template + localized strings are
// ready (see locales/<lang>.js). No hardcoded page list lives anywhere else:
// the build discovers templates from src/*.ejs and consults this map per locale.
module.exports = {
  // Homepage. Special-cased by getPath (lang root → `/`, `/fr/`, `/de/`) and
  // by the orchestrator's URL/hreflang builders (stem === 'index'). The slug
  // value stays 'index' for FR/DE so the orchestrator keeps the file name as
  // `index.ejs` and Parcel emits `dist/<lang>/index.html`.
  'index': { fr: 'index', de: 'index' },
  'webhook-platform': { fr: 'plateforme-webhook', de: 'webhook-plattform' },
  'pricing': { fr: 'tarifs', de: 'preise' },
  'webhook-api': { fr: 'api-webhook', de: 'webhook-api' },
  // Localized once it earned impressions (test-and-scale): the EN page now draws
  // organic impressions from the "webhook service" cluster, so FR/DE render too.
  // DE ships organic; a native German proofread is still owed before any paid DE
  // campaign (same DE gate as webhooks-for-ai-agents).
  'webhook-service': { fr: 'service-webhook', de: 'webhook-service' },
  'oss-friends': { fr: 'amis-open-source', de: 'open-source-freunde' },
  'security': { fr: 'securite', de: 'sicherheit' },
  'webhook-playground': { fr: 'testeur-webhook', de: 'webhook-tester' },
  // Landing of the "free webhook" cluster. FR/DE slugs follow how each market
  // types the query ("webhook gratuit", "webhook kostenlos").
  'webhook-free': { fr: 'webhook-gratuit', de: 'webhook-kostenlos' },
  'built-to-last': { fr: 'construit-pour-durer', de: 'gebaut-um-zu-bleiben' },
  'migrate-from-webhook-site': { fr: 'migrer-depuis-webhook-site', de: 'von-webhook-site-migrieren' },
  'open-source-webhooks': { fr: 'webhooks-open-source', de: 'quelloffene-webhooks' },
  'hook0-vs-convoy': { fr: 'hook0-vs-convoy', de: 'hook0-vs-convoy' },
  'hook0-vs-requeue': { fr: 'hook0-vs-requeue', de: 'hook0-vs-requeue' },
  'hook0-vs-hookbase': { fr: 'hook0-vs-hookbase', de: 'hook0-vs-hookbase' },
  'hook0-vs-ngrok': { fr: 'hook0-vs-ngrok', de: 'hook0-vs-ngrok' },
  'hook0-vs-webhook-relay': { fr: 'hook0-vs-webhook-relay', de: 'hook0-vs-webhook-relay' },
  'self-hosted-webhooks': { fr: 'webhooks-auto-heberges', de: 'selbst-gehostete-webhooks' },
  'build-vs-buy-webhooks': { fr: 'build-vs-buy-webhooks', de: 'build-vs-buy-webhooks' },
  // EN-only educational/GEO explainer (HOO-106): "how webhooks work", rebuilt
  // from GitLab's. Informational cluster the site does not yet serve; strong
  // answer-engine citation potential. Localize if it earns impressions.
  'how-webhooks-work': {},
  'hook0-vs-svix': { fr: 'hook0-vs-svix', de: 'hook0-vs-svix' },
  'svix-alternatives': { fr: 'alternatives-a-svix', de: 'svix-alternativen' },
  'hook0-vs-hookdeck': { fr: 'hook0-vs-hookdeck', de: 'hook0-vs-hookdeck' },
  // Per-provider "<Provider> Webhook Tester" pages. FR leads with the French noun
  // ("testeur webhook stripe"); DE searches the English compound as is.
  // New localized pages ship at most two per day, so a provider whose FR/DE
  // file already exists in locales/ may still have no entry here: no entry, no page.
  'stripe-webhook-tester': { fr: 'testeur-webhook-stripe', de: 'stripe-webhook-tester' },
  'github-webhook-tester': { fr: 'testeur-webhook-github', de: 'github-webhook-tester' },
  // FR/DE ready in locales/: fr 'testeur-webhook-shopify', de 'shopify-webhook-tester'.
  'shopify-webhook-tester': {},
  // Localized on measured vocabulary rather than on a literal translation: FR
  // types "serveur mcp" (Suggest completes it with "c'est quoi", "claude",
  // "open source", "gratuit") while "webhook ia" completes to nothing, so the
  // French slug is built on "serveur mcp". DE keeps the English nouns and
  // searches "mcp server webhook", hence "mcp-server-fuer-webhooks". A native
  // German proofread is still owed before this page carries a paid DE campaign
  // (the DE gate in website/CLAUDE.local.md).
  'webhooks-for-ai-agents': { fr: 'serveur-mcp-webhook', de: 'mcp-server-fuer-webhooks' },
  // DE added once the DE comparison pages (hook0-vs-*) linked here with an
  // "(auf Englisch)" label: the DE readers they send now land on a DE page.
  'webhook-cost-comparison': { fr: 'comparatif-cout-webhook', de: 'webhook-kostenvergleich' },
  'eu-webhook-infrastructure': { fr: 'infrastructure-webhook-europeenne', de: 'eu-webhook-infrastruktur' },
  // Digital-sovereignty angle: jurisdiction/control/CLOUD-Act, distinct intent
  // from the residency-focused eu-webhook-infrastructure page it cross-links.
  'sovereign-webhooks': { fr: 'webhooks-souverains', de: 'souveraene-webhooks' },
  'hookdeck-alternatives': { fr: 'alternatives-a-hookdeck', de: 'hookdeck-alternativen' },
  'hook0-alternatives': { fr: 'alternatives-a-hook0', de: 'hook0-alternativen' },
  'mediakit': { fr: 'kit-presse', de: 'pressekit' },
  'mentions-legales': { fr: 'mentions-legales', de: 'impressum' },
  'terms': { fr: 'conditions-utilisation', de: 'nutzungsbedingungen' },
  'gdpr-subprocessors': { fr: 'sous-traitants-rgpd', de: 'dsgvo-unterauftragsverarbeiter' },
  'terms-of-sale': { fr: 'conditions-vente', de: 'verkaufsbedingungen' },
  'data-processing-addendum': { fr: 'accord-traitement-donnees', de: 'auftragsverarbeitungsvertrag' },
  'privacy-policy': { fr: 'politique-confidentialite', de: 'datenschutzerklaerung' },
};
