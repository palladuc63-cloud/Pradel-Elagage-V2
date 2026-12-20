# Rapport de veille sécurité — dépendances npm

**Date :** 20 décembre 2026
**Périmètre :** `npm audit` sur `package-lock.json` (prod + dev)
**Environnement :** Node v22.22.1, npm 9.2.0 (build vérifié sous Node v24.12.0)

## Synthèse

| État | Critique | Haute | Modérée | Basse | Total |
|---|---|---|---|---|---|
| Avant | 0 | 0 | 4 | 0 | 4 |
| Après | 0 | 0 | 4 | 0 | 4 |

Nouveauté par rapport à la veille du 29 novembre (0 vulnérabilité) :
trois avis `css-what` publiés entre-temps affectent la chaîne
`astro → svgo → css-select → css-what`.

## Vulnérabilités trouvées

Quatre entrées `moderate`, toutes issues des mêmes avis sur
`css-what@7.0.0` (installé), vulnérable `>=2.0.0 <8.1.0` :

| Paquet | Chemin | Avis |
|---|---|---|
| `css-what` | direct de `svgo` et via `css-select` | GHSA-4x64-245j-54h4 (délimiteurs CSS structurels réémis tels quels — injection CSS chez les consommateurs), GHSA-2xp8-p559-r942 (sélecteurs profondément imbriqués — débordement de pile du parseur), GHSA-9j36-46c5-8qff (sérialisation d'AST imbriqués — épuisement de pile) |
| `css-select` | `svgo → css-select` | dépend de `css-what` vulnérable |
| `svgo` | `astro → svgo` | dépend de `css-select`/`css-what` vulnérables |
| `astro` | racine | dépend de `svgo` vulnérable |

Correctif disponible uniquement dans `css-what >= 8.1.0`
(embarqué par `css-select@7.0.0`).

## Corrections appliquées

`npm audit fix` (sans `--force`) :

- `astro` 7.4.13 → **7.5.2** (mineur, dans la plage `^7.4.1`) ;
- rafraîchissement général du lockfile (`@astrojs/compiler-binding`
  0.5.3 → 0.6.0, déduplication — 371 paquets audités après,
  contre 291 avant).

Aucune mise à jour majeure, aucun `--force`. `package.json` inchangé,
seul `package-lock.json` est modifié.

**Vérification :** `npm run build` **passe** (9 pages générées,
sitemap OK) sous Node v24.12.0 (binaire en `/tmp`, hors repo). Il
échoue toujours sous le Node v22.22.1 de l'environnement par défaut —
`astro` 7.x exige `node >=22.23.4`. Échec préexistant, purement
environnemental, déjà signalé les 15, 22 et 29 novembre.

## Vulnérabilités restantes

Les **4 vulnérabilités modérées** demeurent. Raison : blocage en amont.

- `svgo@4.1.0` (dernière version publiée) épingle `css-what@^7.0.0` et
  `css-select@^6.0.0` : impossible d'atteindre `css-what@8.1.0` dans
  les plages semver autorisées.
- La seule résolution proposée par `npm audit` est un **downgrade
  majeur** d'`astro` vers 4.5.18 — exclu par la politique de veille
  (jamais de version majeure, jamais `--force`) et de toute façon
  régressif.
- Aucune version patch de `css-what` 7.x n'existe : le correctif
  n'atterrit qu'en 8.1.0.

**Risque réel :** modéré à faible en pratique — `svgo` n'est utilisé
qu'à la compilation (optimisation SVG) sur des assets locaux du repo ;
l'exploitation suppose de traiter des sélecteurs CSS malveillants à
la build.

## Actions manuelles suggérées

1. **Surveiller une release de `svgo`** (ou d'`astro`) adoptant
   `css-select@7` / `css-what@^8.1.0`, puis relancer `npm audit fix`.
2. À défaut, évaluer un `overrides` npm `"css-what": "^8.1.0"` dans
   `package.json` — volontairement **non appliqué** ici : forçage de
   version majeure d'une dépendance transitive, hors périmètre « patch/
   mineur uniquement » de cette veille, et à valider contre la
   compatibilité API de `svgo`.
3. **Mettre à jour Node.js ≥ 22.23.4** (ou 24 LTS) sur l'environnement
   de build/CI — recommandation répétée depuis le 15 novembre,
   toujours bloquante : `npm run build` ne passe pas sous Node 22.22.1.
4. Aligner le champ `engines` de `package.json` (`>=20.0.0` aujourd'hui)
   sur l'exigence réelle `>=22.23.4`, et envisager `npm >=10.8.2`
   (avertissement EBADENGINE de `sitemap@10`).
