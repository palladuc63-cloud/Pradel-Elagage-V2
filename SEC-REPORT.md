# Rapport de veille sécurité — dépendances npm

**Date :** 29 novembre 2026
**Périmètre :** `npm audit` sur `package-lock.json` (prod + dev)
**Environnement :** Node v22.22.1, npm 9.2.0 (build vérifié sous Node v24.22.3)

## Synthèse

| État | Critique | Haute | Modérée | Basse | Total |
|---|---|---|---|---|---|
| Avant | 0 | 0 | 0 | 0 | 0 |
| Après | 0 | 0 | 0 | 0 | 0 |

`npm audit --json` : 0 vulnérabilité sur 291 paquets audités.

## Vulnérabilités trouvées

Aucune. Situation identique à la veille du 22 novembre : l'arbre de
dépendances est sain, `npm install` n'a modifié ni `package.json` ni
`package-lock.json` (arbre git propre après installation).

## Corrections appliquées

Aucune nécessaire : `npm audit fix` est un no-op (« up to date »,
0 vulnérabilité). Aucune mise à jour majeure, aucun `--force` utilisé.

**Vérification :** `npm run build` **passe** (9 pages générées, sitemap OK)
sous Node v24.22.3 (binaire temporaire en `/tmp`, hors repo). Il **échoue**
toujours sous le Node v22.22.1 de l'environnement par défaut — `astro` 7.4.x
exige `node >=22.23.4` et refuse de démarrer. Échec préexistant, purement
environnemental, déjà signalé les 15 et 22 novembre : aucun fichier du repo
n'a été modifié par cette veille hors ce rapport.

## Vulnérabilités restantes

Aucune.

## Actions manuelles suggérées

1. **Mettre à jour Node.js ≥ 22.23.4** (ou 24 LTS) sur l'environnement de
   build/CI — recommandation formulée le 15 novembre, **toujours bloquante**
   et désormais répétée trois semaines de suite : `npm run build` ne passe
   pas sous Node 22.22.1.
2. **Aligner le champ `engines`** de `package.json` (`>=20.0.0` aujourd'hui)
   sur l'exigence réelle `>=22.23.4`, et envisager `npm >=10.8.2`
   (avertissement EBADENGINE de `sitemap@10`).
3. Rejouer `npm run validate` (`astro check` + build + audit prod) après la
   mise à jour de Node.
