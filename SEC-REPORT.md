# Rapport de veille sécurité — dépendances npm

**Date :** 27 décembre 2026
**Périmètre :** `npm audit` sur `package-lock.json` (prod + dev)
**Environnement :** Node v22.22.1, npm 9.2.0 (build vérifié sous Node v24.12.0)

## Synthèse

| État | Critique | Haute | Modérée | Basse | Total |
|---|---|---|---|---|---|
| Avant | 0 | 2 | 3 | 0 | 5 |
| Après | 0 | 2 | 3 | 0 | 5 |

Nouveauté par rapport à la veille du 20 décembre (4 vulnérabilités
modérées) : six avis `domutils` publiés entre-temps — dont deux
classés **high** — affectent la chaîne
`astro → svgo → css-select → domutils`.

## Vulnérabilités trouvées

Cinq entrées `npm audit`, toutes issues des mêmes avis transitifs :

| Paquet | Chemin | Avis |
|---|---|---|
| `domutils@3.2.2` | `svgo → css-select → domutils` | **high** GHSA-42h4-gpjh-8xhf (CPU excessif dans `removeSubsets()` sur documents larges/profonds), **high** GHSA-67qx-9g9r-35qr (multiplication des objets média dans `getFeed()` sur flux imbriqués), moderate GHSA-qx47-vpjg-465w (`find`/`findAll` quadratiques), GHSA-f3vc-4w2g-4762 (débordement de pile à l'extraction de texte), GHSA-5pwf-qwq7-cwxj (débordement de pile dans `findOne`/`existsOne`/`getElementById`), GHSA-pvqx-4ghw-x6gp (comparaison de positions quadratique) — vulnérable `<=4.0.2`, corrigé en `4.1.0` |
| `css-what@7.0.0` | direct de `svgo` et via `css-select` | moderate GHSA-4x64-245j-54h4 (délimiteurs CSS structurels réémis tels quels — injection CSS chez les consommateurs), GHSA-2xp8-p559-r942 (sélecteurs profondément imbriqués — débordement de pile du parseur), GHSA-9j36-46c5-8qff (sérialisation d'AST imbriqués — épuisement de pile) — vulnérable `<8.1.0` |
| `css-select` | `svgo → css-select` | dépend de `css-what` et `domutils` vulnérables |
| `svgo` | `astro → svgo` | dépend de `css-select`/`css-what` vulnérables |
| `astro` | racine | dépend de `svgo` vulnérable |

## Corrections appliquées

`npm audit fix` (sans `--force`) :

- `astro` 7.5.2 → **7.5.3** (patch, dans la plage `^7.4.1`) ;
- rafraîchissement/déduplication du lockfile (355 paquets audités).

Aucune mise à jour majeure, aucun `--force`. `package.json` inchangé,
seul `package-lock.json` est modifié. La mise à jour ne corrige aucune
vulnérabilité : le blocage est en amont (voir ci-dessous).

**Vérification :** `npm run build` **passe** (8 pages générées,
sitemap OK) sous Node v24.12.0 (binaire en `/tmp`, hors repo). Il
échoue toujours sous le Node v22.22.1 de l'environnement par défaut —
`astro` 7.5.x exige `node >=22.23.4`. Échec préexistant, purement
environnemental, déjà signalé les 15, 22, 29 novembre et 20 décembre.

## Vulnérabilités restantes

Les **5 vulnérabilités** (2 high, 3 moderate) demeurent.
Raison : blocage en amont, aucune version corrigée n'est atteignable
dans les plages semver autorisées.

- `svgo@4.1.0` (dernière version publiée) épingle `css-select@^6.0.0`
  et `css-what@^7.0.0` : impossible d'atteindre `css-what@8.1.0`.
- `css-select@6.0.0` (dernière 6.x) épingle `domutils@^3.2.x` :
  impossible d'atteindre `domutils@4.1.0` — les versions corrigées
  (`css-select@7`, `domutils@4.1.x`) sont des **majeures hors plage**.
- La seule résolution proposée par `npm audit` est un **downgrade
  majeur** d'`astro` vers 4.5.18 — exclu par la politique de veille
  (jamais de version majeure, jamais `--force`) et de toute façon
  régressif.
- Aucun backport patch n'existe : ni `css-what` 7.x ni `domutils` 3.x
  n'ont reçu de release corrective.

**Risque réel :** modéré à faible en pratique — `svgo` n'est utilisé
qu'à la compilation (optimisation SVG) sur des assets locaux du repo ;
l'exploitation des avis `domutils`/`css-what` suppose de traiter à la
build des documents ou sélecteurs malveillants (DoS par CPU/pile).
Aucun vecteur côté visiteur : le site est statique.

## Actions manuelles suggérées

1. **Surveiller une release de `svgo`** (ou d'`astro`) adoptant
   `css-select@7`, `css-what@^8.1.0` et `domutils@^4.1.0`, puis
   relancer `npm audit fix`.
2. À défaut, évaluer un `overrides` npm (`"css-what": "^8.1.0"`,
   `"domutils": "^4.1.2"`, éventuellement `"css-select": "^7.0.0"`)
   dans `package.json` — volontairement **non appliqué** ici : forçage
   de versions majeures de dépendances transitives, hors périmètre
   « patch/mineur uniquement » de cette veille, et à valider contre la
   compatibilité API de `svgo`.
3. **Mettre à jour Node.js ≥ 22.23.4** (ou 24 LTS) sur l'environnement
   de build/CI — recommandation répétée depuis le 15 novembre,
   toujours bloquante : `npm run build` ne passe pas sous Node 22.22.1.
4. Aligner le champ `engines` de `package.json` (`>=20.0.0` aujourd'hui)
   sur l'exigence réelle `>=22.23.4`, et envisager `npm >=10.8.2`
   (avertissement EBADENGINE).
