# Audit SEO hebdomadaire — Pradel Élagage

**Date :** 29/11/2026 · **Slug :** pradel · **Périmètre :** 8 pages indexables (accueil, élagage, bois, travaux TP, contact, mentions légales, politique de confidentialité, 404) + 1 page `noindex` (actualités)

## a) Score global : 80/100

Socle technique toujours sain : métas complètes sur toutes les pages, canonical cohérent (`www`), JSON-LD LocalBusiness, robots conforme, un seul H1 par page, `alt` renseignés ou vidés à juste titre. **Alerte de la semaine : le build était cassé** — `MenuIcon.astro`, importé par le header (menu mobile), n'existait plus dans le dépôt : impossible de générer le site. Composant recréé dans ce lot (voir bas de page). Progressions constatées : liens sociaux placeholder retirés du footer, formulaire de contact désormais fonctionnel (envoi vers l'API). Points de perte inchangés : contenu d'accueil mince, maillage interne faible, pages `noindex` dans le sitemap, chemins d'assets absolus.

## b) Constats par page

### Accueil `/`
- **Title :** « Élagage, abattage & bois de chauffage à Thiers (63) | Pradel Élagage » — conforme au schéma « mot-clé | marque ».
- **Meta description :** présente, ~130 car., efficace (services + zone + ancienneté + devis).
- **Hn :** 1 seul H1 (masqué visuellement, descriptif) ; H2 sur les slides et cartes services. Correct.
- **Alt images :** tous renseignés et descriptifs (slider + icônes services animées en `role="img"`).
- **Liens internes :** renvoie vers élagage, bois, TP, contact — aucun lien contextuel dans du texte rédactionnel.
- **Épaisseur du contenu :** **faible** (~200 mots) — quasi uniquement cartes et slider. Principal point faible du site.

### Élagage `/elagage-thiers-forez/`
- **Title / meta :** optimisés, mots-clés locaux présents.
- **Hn :** 1 H1 + hiérarchie H2/H3 propre.
- **Alt :** 11 images, toutes décrites avec mots-clés naturels. Très bien.
- **Liens internes :** uniquement vers contact — aucun renvoi vers bois ou TP dans le corps de page.
- **Contenu :** bon (~500 mots, zones desservies et prestations détaillées).

### Bois `/bois-de-chauffage-thiers/`
- **Title / meta :** optimisés (essences, dimensions, seuil de livraison — différenciant).
- **Hn :** 1 H1 + H2/H3 cohérents.
- **Alt :** tous renseignés ; les rondins décoratifs des cartes formats sont dans un conteneur `aria-hidden`. Conforme.
- **Liens internes :** contact uniquement.
- **Contenu :** correct (~450 mots), communes de livraison citées.

### Travaux TP `/travaux-tp/`
- **Title / meta :** optimisés (terrassement, défrichage, mini-pelle).
- **Hn :** 1 H1 + H2/H3 propres.
- **Alt :** tous renseignés ; l'image décorative de la section « zone » porte bien `alt=""` + `aria-hidden`. Conforme.
- **Liens internes :** contact uniquement.
- **Contenu :** correct (~450 mots).

### Contact `/contact/`
- **Title / meta :** corrects.
- **Hn :** 1 H1 ; plusieurs H2 (dont « Votre projet » dans le formulaire) — acceptable.
- **Alt :** toutes renseignées.
- **Liens internes :** lien vers politique de confidentialité ; aucun renvoi vers les pages services.
- **Remarque :** le formulaire envoie désormais réellement vers `/api/public/messages` — friction conversion levée.

### Actualités `/actualites/` (noindex, hors sitemap)
- Page JS alimentée par `/api/public/articles`. Title/meta présents, `noindex` assumé, exclue du sitemap — cohérent.
- **Alt :** les images d'articles étaient vides — **corrigé** : elles reprennent désormais le titre de l'article.

### Mentions légales `/mentions-legales/` · Politique `/politique-confidentialite/`
- **noindex :** oui (correct). Title/meta présents. Rien à signaler hors sitemap (voir ci-dessous).

### 404 `/404.html`
- **noindex :** oui, exclue du sitemap, texte clair + lien retour accueil. Correct.

### Éléments transverses
- **Build :** **était cassé** — `src/components/MenuIcon.astro` importé par `Header.astro` (icônes du menu mobile) était absent du dépôt → `astro build` en échec, déploiement impossible. Recréé dans ce lot.
- **robots.txt :** conforme (URL sitemap avec `www`, cohérent avec les canonicals).
- **Sitemap :** 404 et actualités bien exclues — **mais les 2 pages `noindex` (mentions légales, politique) y figurent toujours** : incohérence mineure, à filtrer dans `astro.config.mjs`.
- **Canonical :** présent sur toutes les pages, domaine `www` cohérent.
- **JSON-LD :** LocalBusiness avec adresse, geo, téléphone, `priceRange` — à enrichir (horaires, `sameAs`, `areaServed` détaillé).
- **Liens sans texte :** aucun (icônes dans des liens `aria-label` ou accompagnés d'un libellé).
- **Images cassées :** 3 icônes de navigation pointaient vers des `.webp` inexistants (`IconeAccueil`, `IconeElagage`, `IconeContact` — seuls les `.png` existent) → 404 au survol. **Corrigé** dans ce lot.
- **Réseaux sociaux :** liens placeholder **retirés** du footer (le champ `site.social` reste dans `src/data/site.js`, inutilisé).
- **Assets :** plusieurs `url('/img/…')` / `src="/…"` et le marqueur carte (`/favicon.ico`) en absolu — risque si déploiement sous sous-chemin (inchangé).
- **Composant `InfoCards` :** inutilisé, emploie des `<h1>` par carte — à corriger ou supprimer si réutilisation prévue.

## c) Top 5 actions prioritaires

1. **Épaissir la page d'accueil** : ajouter un bloc éditorial (~300-400 mots) — présentation de l'entreprise, zone d'intervention, garanties. Page la plus importante et la plus pauvre en texte.
2. **Renforcer le maillage interne** : liens contextuels entre les 3 pages services (ex. bois ↔ élagage) et depuis le corps des pages vers les prestations connexes.
3. **Exclure les pages `noindex` du sitemap** (filter `astro.config.mjs`) pour aligner sitemap et directives robots.
4. **Harmoniser les chemins d'assets** (CSS `url('/…')`, `src="/…"` en dur, marqueur `/favicon.ico` de `MapSection`) avec `import.meta.env.BASE_URL` pour sécuriser le déploiement sous sous-chemin.
5. **Enrichir le JSON-LD LocalBusiness** : `openingHours`, `areaServed` détaillé (communes déjà listées dans les pages), `sameAs` dès qu'une page sociale réelle existe — et activer la page Actualités (retirer le `noindex` + la publier dans le sitemap) dès que les articles seront servis.

## d) 3 propositions de contenus

1. **« Chêne, hêtre ou frêne : quel bois de chauffage choisir pour son poêle ? »** — cible les recherches saisonnières d'approvisionnement, nourrit la page bois et met en avant les essences et formats proposés.
2. **« Un arbre trop proche d'une ligne électrique : qui peut intervenir et comment ? »** — requête à forte intention près de la spécialité de l'entreprise (démontage, proximité des réseaux), faible concurrence locale.
3. **« Quand élaguer ses arbres dans le Puy-de-Dôme : le calendrier des tailles par saison »** — contenu informationnel récurrent qui capte du trafic toute l'année et renvoie naturellement vers la page élagage.

---

*Correctifs appliqués dans ce lot : recréation de `MenuIcon.astro` (build cassé, bloquant tout déploiement) ; remplacement des 3 icônes de navigation inexistantes `.webp` → `.png` (images 404) ; `alt` des images d'articles sur `/actualites/` renseignés avec le titre de l'article. Aucun changement de structure, design ou fonctionnalité.*
