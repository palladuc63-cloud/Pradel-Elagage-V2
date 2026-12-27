# Audit SEO hebdomadaire — Pradel Élagage

**Date :** 27 décembre 2026 · **Slug :** pradel · **Périmètre :** site Astro statique (8 pages sources dans ce dépôt) + vérification du site en production (19 URLs au sitemap)

## a) Score global : 86/100 (+4 vs 20/12)

Net progrès : FAQ visibles + JSON-LD `FAQPage` sur les trois pages services, `BreadcrumbList`, maillage interne « Découvrez aussi », image OG en JPEG, fonte préchargée en 404 supprimée. Points perdus : signal contradictoire sitemap/noindex, accueil toujours pauvre en texte, écart entre ce dépôt et la production, fonte de corps chargée via Google Fonts.

| Critère | Note | Commentaire |
|---|---|---|
| Balises title / meta | 9/10 | Présentes et localisées partout, en prod comme dans le dépôt |
| Structure Hn | 9/10 | H1 unique par page, H2/H3 logiques |
| Attributs alt | 9/10 | Alts descriptifs ; reste un risque d'`alt=""` sur slides venant du BO |
| Maillage interne | 8/10 | `SeeAlso` ajouté sur les 3 pages services — action n°4 de la semaine dernière faite |
| Épaisseur du contenu | 7/10 | ~+400 mots/page service grâce aux FAQ ; accueil toujours ~150 mots |
| Technique (sitemap, robots, perf) | 7/10 | Pages `noindex` présentes dans le sitemap ; `@import` Google Fonts render-blocking |

## b) Constats par page

### `/` — Accueil
- **Title :** « Élagage, abattage & bois de chauffage à Thiers (63) | Pradel Élagage » — bon, localisé.
- **Meta description :** présente, ~150 car., CTA « Devis gratuit ».
- **Hn :** H1 en `sr-only` dans le slider (correct) ; titres de slides et cards en H2.
- **Alt images :** descriptifs sur les 3 slides ; icônes animées en `role="img"` + `aria-label`.
- **Liens internes :** cards + CTA vers les 3 services et `/contact/` — correct.
- **Épaisseur :** **toujours faible (~150 mots)** — point noir principal, inchangé depuis la semaine dernière.
- **À noter :** la card « Abattage » reste filtrée de la grille alors que l'abattage est dans le title ; `mapSlides()` peut produire des `alt=""` si le BO ne fournit ni alt ni titre.

### `/elagage-thiers-forez/` — Élagage
- **Title/description :** bons (~140 car., mention devis gratuit 63).
- **Hn :** H1 « Élagage & abattage », H2 de sections, H3 par prestation — exemplaire.
- **Alt images :** tous descriptifs et localisés (10 prestations, galerie, hero).
- **Liens internes :** **nouveau** — `SeeAlso` vers `/zones/`, `/realisations/`, les 2 autres services et `/contact/` ; + 2 CTA devis/téléphone et fil d'Ariane.
- **Épaisseur :** **la plus riche du site (~1 200 mots)** — 10 prestations détaillées, FAQ de 6 questions (marquée TODO « à faire relire »), communes couvertes.
- **JSON-LD :** `FAQPage` + `BreadcrumbList` ajoutés — éligible aux résultats enrichis.
- **Vigilance :** 2 photos en CC BY-SA avec crédits affichés — à remplacer par des photos réelles (TODO existant).

### `/bois-de-chauffage-thiers/` — Bois de chauffage
- **Title/description :** bons, factuels (essences, dimensions, seuil de livraison).
- **Hn :** H1 unique, H2 par section, H3 pour les formats — propre.
- **Alt images :** descriptifs ; bûches décoratives des cards formats en `alt=""` sous `aria-hidden` — correct.
- **Liens internes :** `SeeAlso` ajouté ; CTA téléphone + contact.
- **Épaisseur :** bonne (~650 mots) + FAQ de 4 questions avec `FAQPage` JSON-LD.

### `/travaux-tp/` — Travaux TP
- **Title/description :** bons (mini-pelle 3 t, prestations listées).
- **Hn :** H1 « Travaux TP » seul reste peu explicite, compensé par le title ; H2/H3 corrects.
- **Alt images :** descriptifs ; mini-pelle décorative en `alt=""` + `aria-hidden` — correct.
- **Liens internes :** `SeeAlso` ajouté ; CTA devis/téléphone.
- **Épaisseur :** correcte (~550 mots) + FAQ de 5 questions ; communes listées = bon signal local.

### `/contact/` — Contact
- **Title/description :** bons.
- **Hn :** H1 « Contact & devis », H2 par section — propre.
- **Alt images :** hero + aside descriptifs.
- **Liens internes :** lien contextuel vers `/politique-confidentialite/` — bien.
- **Épaisseur :** suffisante pour une page fonctionnelle (~300 mots).

### `/404`
- `noindex` + exclue du sitemap + `Disallow: /404` — correct. Titre avec accent corrigé la semaine dernière.

### Pages légales (`/mentions-legales/`, `/politique-confidentialite/`)
- Titles et descriptions propres, contenu de qualité.
- **Problème confirmé en prod :** `noindex, nofollow` **et** présentes dans `sitemap-0.xml` — signal contradictoire envoyé à Google.

### Pages présentes en production, absentes de ce dépôt
Le sitemap en ligne (19 URLs) inclut des pages que `src/pages/` ne contient pas :
- `/zones/` — title/description propres, indexée.
- `/realisations/` + `/realisations/abattage-arbres/` — indexées, descriptions propres.
- `/actualites/` + 1 article publié (« Quand et pourquoi élaguer ses arbres ? » — la proposition n°1 de la semaine dernière, indexée avec une bonne description).
- 7 landing pages villes (`/elagage-abattage/{courpiere,saint-remy-sur-durolle,puy-guillaume,celles-sur-durolle,chabreloche,la-monnerie-le-montel}/`, `/bois-de-chauffage/peschadoire/`) — titles localisés au format « service à Commune (code postal) — Devis gratuit », cohérents.
- **Défaut :** la meta description de `/bois-de-chauffage/peschadoire/` reprend la formulation « travaux de bois de chauffage » (calque du template élagage) — à corriger en « vente et livraison de bois de chauffage ».
- **Risque majeur :** ces pages sont hors du dépôt audité. Un déploiement depuis ce snapshot amputerait le site de 11 pages indexées et rendrait les liens `SeeAlso` (`/zones/`, `/realisations/`) morts en 404.

### Sitemap & robots
- `robots.txt` : `Allow: /`, `Disallow: /404`, URL du sitemap valide — bon.
- `sitemap-0.xml` local : 7 URLs, 404 exclue — mais les 2 pages légales `noindex` sont incluses (incohérence, idem en prod).
- Filtre `/actualites` encore présent dans `astro.config.mjs` alors que la page a quitté le dépôt — config morte, sans effet.
- **Fontes :** le `preload` vers une fonte inexistante est supprimé (action n°1 faite) ; mais Open Sans est désormais chargé par `@import` Google Fonts dans `global.css` — render-blocking, requête tierce, en contradiction avec le positionnement « aucun cookie / IP non transmise » de la politique de confidentialité.
- **OG image :** `og-default.jpg` en JPEG — corrigé (action n°5 faite).
- **Données mortes :** `site.social` supprimé — nettoyé (action n°5 faite).
- **Base path :** liens internes en `/` absolu — OK sur le domaine racine de prod, à surveiller pour les prévisualisations servies sous un sous-chemin.

## c) Top 5 actions prioritaires

1. **Aligner sitemap et noindex** — exclure `/mentions-legales/` et `/politique-confidentialite/` du sitemap (filtre `@astrojs/sitemap`) ou lever leur `noindex`. Aujourd'hui Google reçoit « indexe-moi » et « ne m'indexe pas » simultanément.
2. **Résorber l'écart dépôt ↔ production** — rapatrier dans le repo les pages `/zones/`, `/realisations/`, `/actualites/` et les 7 landing villes déployées, avant qu'un déploiement depuis ce snapshot ne fasse disparaître 11 pages indexées et ne casse les liens `SeeAlso`.
3. **Étoffer la page d'accueil** — passer de ~150 à 400+ mots : présentation de l'entreprise, zone d'intervention (communes), réassurance. Priorité inchangée depuis la semaine dernière.
4. **Héberger Open Sans en local** — remplacer l'`@import` Google Fonts par des fichiers `woff2` dans `public/fonts/` + `@font-face` : perf (render-blocking), vie privée, cohérence RGPD. En profiter pour corriger la description de `/bois-de-chauffage/peschadoire/` (« travaux de bois de chauffage » → « vente et livraison de bois de chauffage »).
5. **Fiabiliser les contenus du BO** — ajouter un repli d'`alt` dans `mapSlides()` pour éviter les `alt=""`, faire relire les FAQ marquées TODO « à valider par le client », remplacer les 2 photos CC BY-SA par des photos réelles.

## d) 3 propositions de contenus pour gagner en référencement

1. **« Étêtage d'un arbre : pourquoi c'est une fausse bonne idée (et les alternatives) »** — la FAQ élagage mentionne déjà l'étêtage ; requête informationnelle fréquente (« étêter un arbre », « étarquer ») qui positionne l'expertise et convertit vers la taille raisonnée ou l'abattage.
2. **« Débroussailler son terrain en Auvergne : obligations et bonnes pratiques »** — cible « débroussaillage obligatoire » / « débroussailler terrain Puy-de-Dôme », valorise les prestations défrichage et gyrobroyage, fort potentiel saisonnier (printemps-été).
3. **Compléter la série de landing pages villes** — la série `/elagage-abattage/<commune>/` fonctionne déjà : l'étendre aux communes citées mais absentes du sitemap (Noirétable, Vollore-Ville, Viscomtat) et décliner `/bois-de-chauffage/<commune>/` sur les communes de livraison. Plus sûr et moins cher en effort que de nouveaux articles.

## Correctifs appliqués (27/12/2026)

- `src/components/Header.astro` : `aria-label` des deux liens logo (mobile + desktop) « Accueil — Pradel Elagage » → « Accueil — Pradel Élagage » (cohérence de marque, lecture d'écran).
- Aucun autre correctif requis : titles, meta descriptions, alts de contenu et textes de liens sont conformes.

*Édition précédente : 20/12/2026 (score 82).*
