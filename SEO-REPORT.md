# Audit SEO hebdomadaire — Pradel Élagage

**Date :** 20 décembre 2026 · **Slug :** pradel · **Périmètre :** site Astro statique (9 pages sources)

## a) Score global : 82/100

Socle technique solide (canonical, Open Graph, JSON-LD LocalBusiness, sitemap, robots, attributs alt quasi complets, hiérarchie Hn propre). Points perdus surtout sur l'épaisseur éditoriale : accueil très pauvre en texte, aucune page de contenu informationnel indexable, actualités vides et orphelines, et une ressource préchargée en 404 sur toutes les pages.

| Critère | Note | Commentaire |
|---|---|---|
| Balises title / meta | 9/10 | Présentes et localisées partout |
| Structure Hn | 9/10 | H1 unique par page, H2/H3 logiques |
| Attributs alt | 8/10 | Alts descriptifs ; logos en `alt=""` corrigés |
| Maillage interne | 6/10 | Pages services non reliées entre elles |
| Épaisseur du contenu | 6/10 | Accueil ~120 mots ; pas de contenu éditorial indexé |
| Technique (sitemap, robots, perf) | 8/10 | Fonte préchargée inexistante → 404 systématique |

## b) Constats par page

### `/` — Accueil
- **Title :** « Élagage, abattage & bois de chauffage à Thiers (63) | Pradel Élagage » — bon, localisé.
- **Meta description :** présente, ~150 car., avec CTA « Devis gratuit ».
- **Hn :** H1 en `sr-only` dans le slider (correct) ; titres de slides et cards en H2 — hiérarchie cohérente.
- **Alt images :** descriptifs sur les 3 slides et les icônes de services (`role="img"` + `aria-label` pour les icônes animées).
- **Liens internes :** cards vers `/elagage-thiers-forez/`, `/bois-de-chauffage-thiers/`, `/travaux-tp/` + CTA `/contact/` — correct.
- **Épaisseur :** **faible (~120 mots visibles)** — le contenu tient dans les cards et le slider ; aucun paragraphe de présentation de l'entreprise ni de la zone d'intervention.
- **À noter :** la section « Abattage » est filtrée des cards alors que c'est un service clé mis en avant dans le title.

### `/elagage-thiers-forez/` — Élagage
- **Title :** « Élagage & abattage à Thiers | Pradel Élagage » — bon.
- **Meta description :** présente, ~140 car., mention « devis gratuit (63) ».
- **Hn :** H1 « Élagage & abattage », 4 H2 de sections, H3 par prestation — exemplaire.
- **Alt images :** tous descriptifs et localisés (6 services + 4 galerie + hero).
- **Liens internes :** 2 CTA vers `/contact/` ; aucun lien contextuel vers les autres services.
- **Épaisseur :** la page la plus riche (~450 mots), liste les communes couvertes — bon levier SEO local.

### `/bois-de-chauffage-thiers/` — Bois de chauffage
- **Title :** « Bois de chauffage à Thiers | Pradel Élagage » — bon.
- **Meta description :** présente, factuelle (essences, dimensions, seuil de livraison).
- **Hn :** H1 unique, H2 par section, H3 pour les formats — propre.
- **Alt images :** descriptifs ; les 3 bûches décoratives des cards « formats » en `alt=""` — acceptable (décoratif).
- **Liens internes :** 3 CTA vers `/contact/` + `tel:` ; pas de lien vers élagage/travaux TP.
- **Épaisseur :** correcte (~350 mots), informations concrètes (essences, 4 dimensions, communes livrées).

### `/travaux-tp/` — Travaux TP
- **Title :** « Travaux TP & terrassement à Thiers | Pradel Élagage » — bon.
- **Meta description :** présente, liste les prestations.
- **Hn :** H1 « Travaux TP » — peu explicite seul, mais le title compense ; H2/H3 corrects.
- **Alt images :** descriptifs ; icônes textuelles (`↧`, `⌁`…) sans alternative textuelle — mineur, ce sont des glyphes décoratifs.
- **Liens internes :** CTA `/contact/` + `tel:` uniquement.
- **Épaisseur :** moyenne (~300 mots) ; la liste des communes est un bon signal local.

### `/contact/` — Contact
- **Title :** « Contact et devis — Pradel Élagage à Thiers » — bon.
- **Meta description :** présente.
- **Hn :** H1 « Contact & devis », H2 par section — propre.
- **Alt images :** hero + aside descriptifs.
- **Liens internes :** lien vers `/politique-confidentialite/` dans le texte RGPD — bien.
- **Épaisseur :** page fonctionnelle, épaisseur suffisante pour son rôle.

### `/actualites/` — Actualités
- **Title/description :** présents mais page marquée `noindex` et **exclue du sitemap** — cohérent tant qu'elle est vide.
- **Contenu :** rendu 100 % côté client via `/api/public/articles` → invisible pour les robots même sans noindex. Page **orpheline** : absente de la navigation.
- **Constat :** tant qu'aucun article n'est publié, cette page n'apporte rien ; dès que des articles existent, la rendre statique (SSG) et indexable devient un vrai levier.

### Pages légales (`/mentions-legales/`, `/politique-confidentialite/`)
- `noindex` volontaire — choix défendable ; leur contenu est de qualité, elles pourraient être indexables sans risque.
- Titles et descriptions propres.

### `/404`
- `noindex` + exclue du sitemap + `Disallow: /404` dans robots.txt — correct.
- Title utilisait « Pradel Elagage » sans accent → **corrigé** en « Pradel Élagage ».

### Sitemap & robots
- `robots.txt` : `Allow: /`, `Disallow: /404`, URL du sitemap valide (`sitemap-index.xml`) — bon.
- `@astrojs/sitemap` filtre 404 et actualites — cohérent avec les `noindex`.
- **Problème :** `MainLayout.astro` précharge `/fonts/open-sans-latin.woff2` qui **n'existe pas** dans `public/fonts/` → 404 sur chaque page + `--font-body: 'Open Sans'` sans `@font-face` associé → fallback système. Gaspillage de bande passante et signal négatif.
- **OG image :** logo WebP par défaut — format WebP mal supporté en og:image et visuel peu engageant.
- **Données mortes :** `site.social` contient des URL génériques (`facebook.com/`, `linkedin.com/`) non utilisées — placeholder à nettoyer.

## c) Top 5 actions prioritaires

1. **Corriger la fonte préchargée en 404** — ajouter `open-sans-latin.woff2` dans `public/fonts/` + son `@font-face`, ou supprimer la ligne `preload` dans `MainLayout.astro` (404 systématique sur tout le site).
2. **Étoffer la page d'accueil** — passer de ~120 à 400+ mots : paragraphe de présentation de l'entreprise, zone d'intervention (communes), argumentaire confiance. La home est la page la plus importante et la plus pauvre.
3. **Alimenter et indexer les actualités** — publier de vrais articles et les générer en statique (SSG) plutôt que via fetch client, retirer le `noindex`, ajouter la page au sitemap et à la navigation. Sinon, masquer la page.
4. **Créer un maillage interne contextuel** — liens « Voir aussi » entre les 3 pages services (élagueur → bois issu de l'abattage ; TP → défrichage avant élagage…) et lien accueil → contact renforcé.
5. **Corriger les données mortes** — remplacer les URL sociales génériques par les vrais profils (ou retirer `site.social`), et définir une vraie image OG 1200×630 (photo chantier, JPEG).

## d) 3 propositions de contenus pour gagner en référencement

1. **« Quand élaguer vos arbres en Auvergne : le calendrier de taille par essence »** — guide saisonnier ciblant les requêtes « quand tailler un arbre », « période élagage » ; positionne l'expertise et génère du trafic informationnel convertible en devis.
2. **« Abattage et élagage près des lignes électriques : qui intervient, quelles règles ? »** — répond à une inquiétude fréquente en montagne Thiernoise, valorise la spécialité « proximité des réseaux » déjà présente sur la page élagage, excellent pour les requêtes longue traîne locales.
3. **« Quelle dimension de bûches choisir pour votre poêle ou votre cheminée ? »** — guide pratique (25/33/40/50 cm, stère, essences feuillues) qui cible « prix stère de bois Thiers », « bois de chauffage 33 cm » — requêtes à forte intention d'achat directement liées à l'offre.

## Correctifs appliqués (20/12/2026)

- `src/pages/404.astro` : titre « Pradel Elagage » → « Pradel Élagage » (cohérence de marque).
- `src/components/Header.astro` : attributs `alt` des deux logos (mobile + desktop) remplis avec « Pradel Élagage » au lieu de `alt=""`.
