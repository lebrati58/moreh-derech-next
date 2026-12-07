# Contrôle des calques de la carte

Calques concernés : 🪦 קברים, 🖼️ מוזיאונים, 🏊 רחצה, ☕ עגלות קפה (`public/map.html`).

## Zone couverte

Israël, **Judée-Samarie** et Golan. Hors zone : Gaza, Jordanie, Liban.
La zone est définie une seule fois, dans `tools/geo-zone.mjs`, et tous les robots l'utilisent :

- la zone « Israël » d'OpenStreetMap, plus deux cadres de coordonnées (Judée-Samarie, Golan) ;
- ce qui tombe en Jordanie ou au Liban est retiré par OpenStreetMap lui-même (et compté dans le journal) ;
- Gaza est retirée par un tracé approché.

> Jusqu'au 2026-12-02, les robots demandaient la zone OSM « PS », qui ne renvoyait rien : la Judée-Samarie était presque vide (15 tombes, 6 lieux de baignade). Le contrôle « couverture par région » ci-dessous existe pour que cela ne puisse plus passer inaperçu.

## Les robots

| Robot | Fichier | Quand | Rôle |
|---|---|---|---|
| Données קברים | `.github/workflows/graves.yml` | dimanche + quand ses outils changent | construit `public/graves/graves.json` |
| Données מוזיאונים | `museums.yml` | idem | `public/museums/museums.json` (+ horaires lus sur les sites) |
| Données רחצה | `swim.yml` | idem | `public/swim/swim.json` |
| Données עגלות קפה | `coffee.yml` | idem | `public/coffee/coffee.json` |
| Données אנדרטאות | `memorials.yml` | idem | `public/memorials/memorials.json` |
| Données עתיקות | `antiq.yml` | idem | `public/antiq/antiq.json` |
| **🔎 Contrôle** | `map-audit.yml` | dimanche (après les données), à chaque changement des données, de la carte ou des règles | relit tout, ouvre une *issue* GitHub en cas de défaut |

Un robot de données **ne publie jamais sans contrôle** : il lance ses tests puis `tools/audit-map.mjs` contre la version en place. En cas de défaut, les anciennes données restent, le robot finit en rouge, et son résumé contient le rapport.

## Ce que vérifie le contrôle (`tools/audit-map.mjs`)

1. **Forme** : ids uniques, coordonnées dans la zone, pas à Gaza, adresses web et téléphones bien formés.
2. **Une seule langue** : chaque lieu a un nom en hébreu, sans lettres arabes ; les champs affichés sont en hébreu.
3. **Doublons** : même nom à quelques centaines de mètres ; deux orthographes du même nom au même endroit.
4. **Couverture** : nombre de lieux par région (Golan, Nord, Centre, Jérusalem, Judée-Samarie, Sud) contre des planchers.
5. **Sentinelles** : des lieux connus qui doivent toujours être là (מערת המכפלה, קבר רחל, קבר יוסף, מוזיאון ישראל, עין קלט…).
6. **Régression** : rien ne disparaît en masse par rapport à la version précédente ; les ajouts et retraits sont listés.
7. **Cohérence** : toute hiloula saisie à la main est sur la carte avec la bonne date ; les dates hébraïques calculées sont recalculées ; horaires des musées plausibles ; plages de mer au bord de la mer…

Les planchers et les sentinelles sont dans `tools/audit-rules.json`. Erreur = bloquant ; « à relire » = signalé sans bloquer.

Contrôle **à l'écran** (`tests/map-layers-browser.mjs`) : la vraie carte dans un navigateur ; chaque calque s'allume, le compteur égale le nombre de lieux du fichier, les filtres retirent le bon nombre, des fiches s'ouvrent (dont une en Judée-Samarie), aucun mot latin ou arabe dans les fiches, aucune erreur JavaScript.

Contrôle **du site en ligne** (dimanche) : les fichiers publiés sont identiques à ceux du dépôt.

Contrôle **du contrôle** (`tests/map-audit.test.mjs`) : on présente au robot une vingtaine de défauts fabriqués (nom arabe, lieu à Gaza, doublon, Judée-Samarie vidée, sentinelle retirée, hiloula perdue, horaires impossibles…) et on vérifie qu'il les détecte tous.

## Commandes

```bash
node tools/audit-map.mjs                      # rapport complet
node tools/audit-map.mjs --layer=graves --base=origin/main   # un calque, comparé à main
node --test tests/map-audit.test.mjs          # zone + données + contrôle du contrôle
node tests/map-layers-browser.mjs captures/   # contrôle à l'écran (CHROME=… si besoin)
```

## Tables faites à la main (קברים)

| Fichier | Contenu |
|---|---|
| `tools/graves-hiloula.json` | dates de hiloula (jamais perdues : le robot s'arrête si une tombe disparaît) |
| `tools/graves-religion.json` | religion vérifiée quand OSM et Wikidata ne la donnent pas |
| `tools/graves-names.json` | nom hébreu des tombes qui n'en ont pas dans les sources |
| `tools/graves-bio-alias.json` | article Wikipédia pour la fiche « מי היה » |
| `tools/graves-stops.json` | arrêts de bus acceptés comme emplacement approché d'une tombe absente des sources |

Les clés sont des ids ; une tombe est aussi retrouvée par son élément Wikidata ou par l'id d'un doublon fusionné (`alt`).

## Fiches de guide

Chaque lieu porte, quand les sources l'ont : `f` (faits OpenStreetMap, `tools/osm-facts.mjs`), `wk` (article Wikipédia hébreu, photo libre, faits Wikidata rédigés en hébreu, `tools/fiche-wiki.mjs`), `note` (notes saisies à la main avec leur source, `tools/fiche-notes.json`). La carte y ajoute la météo en direct (Open-Meteo) et les lieux voisins des autres calques. Rien n'est déduit ni inventé : une information absente des sources n'apparaît pas.

## Ce qui est écarté, et pourquoi

- lieux **sans nom en hébreu** (la carte est en hébreu) : comptés et listés dans le journal du robot ;
- rues, villages, commerces, arrêts de bus dont le nom commence par « קבר / נבי / מקאם » : ce ne sont pas des tombes ;
- cimetières, mémoriaux, archives et cinémathèques.
