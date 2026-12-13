# Reprise Claude — תצפיות / Street View

## Coordination demandée par Lionel

ChatGPT travaille actuellement sur ce chantier. Claude ne doit pour l'instant ni modifier les fichiers ni créer de PR concurrente. La disponibilité ou le crédit de ChatGPT n'est pas détectable automatiquement : attendre un signal explicite de Lionel pour reprendre.

À la reprise autorisée, passer `workflowOwner` à `claude` dans `public/streetview/progress.json`, puis continuer depuis le dernier main. La tâche quotidienne ChatGPT est instruite de vérifier ce champ et de ne plus modifier le dépôt quand le propriétaire est Claude. Ne pas réactiver ChatGPT en parallèle sans accord de Lionel.

## But produit

Le filtre EXISTANT תצפיות de Moreh Derech doit proposer des visites Street View déjà annotées, utilisables de chez soi. Ni caméra, ni GPS, ni présence sur place, ni calibration demandée au visiteur. Interface, noms et explications en hébreu RTL. Les outils d'édition restent secondaires. Ne pas recréer un filtre ou un site séparé.

## État vérifié

Dépôt : `lebrati58/moreh-derech-next`, branche `main`.
Site : https://lebrati58.github.io/moreh-derech-next/map.html?f=views
Visite directe prête : https://lebrati58.github.io/moreh-derech-next/map.html?f=views&sv=rehavam

Une visite prête : מצפור רחבעם, id source n2696108582, tour rehavam, photo Google de décembre 2011. Quatre bâtiments identifiés visuellement et marqués dans cette photo : כיפת הסלע, מסגד אל אקצא, כנסיית מריה מגדלנה, כנסיית הדורמציון. Les ancres sont partagées dans le dépôt ; ne pas compter une simple sauvegarde localStorage comme un livrable. Le chargement réel de la visite prête et des quatre noms a été contrôlé dans le navigateur après publication de la PR #190. Ce n'est pas une reconnaissance automatique ni un relevé géodésique.

## Fichiers canoniques

- `AGENTS.md` : lire avant toute intervention.
- `public/views/views.json` : catalogue de 783 תצפיות au lancement.
- `public/streetview/tours.json` : visites réellement prêtes, panoId exact, imageDate, coordonnées et angles de chaque bâtiment.
- `public/streetview/progress.json` : registre complet, propriétaire du chantier, statuts et lots prévus.
- `public/streetview/app.js`, `core.js`, `style.css` : visite distante, projection, étiquettes et interface.
- `public/panorama/panorama.json` : premier catalogue de cibles (14 sites à Jérusalem), à étendre avec des données sourcées pour les autres régions.
- `public/map.html` : accès depuis les fiches תצפיות et menu des visites prêtes.
- `public/gmaps-key.js` : vide dans le dépôt ; le déploiement injecte le secret GitHub `GOOGLE_MAPS_API_KEY`. La clé fonctionne sur le domaine GitHub Pages. Ne pas publier une clé dans le dépôt ni changer les restrictions.
- `public/sw.js` : version et ressources hors ligne à suivre.
- `docs/STREETVIEW_ROLLOUT.md` : méthode et critères de validation.

## Objectif de cadence et limites

Lionel demande au moins 5 à 10 nouveaux lieux prêts par jour et souhaite tout couvrir en quinze jours. Le filtre contient 783 lieux : les 782 restants exigent environ 53 visites prêtes par jour pour viser le 28 décembre 2026. Ne pas promettre cette cadence ou la couverture de lieux sans panorama exploitable. Une tâche ChatGPT est programmée chaque matin du 14 au 28 décembre inclus ; elle ne doit plus écrire si workflowOwner vaut claude.

Les dates plannedDate et plannedDay ne sont PAS des travaux réalisés. ready signifie repères effectivement placés, vérifiés, intégrés et publiés. Distinguer pending, no_panorama, unsuitable_view, needs_review et blocked. Donner le nombre réellement prêt, celui seulement examiné, les liens livrés et le retard éventuel.

## Méthode de production

1. Récupérer le dernier main, lire le registre, sélectionner le lot non terminé et regrouper géographiquement.
2. Vérifier une vraie image correspondant au point de vue. Une photo de rue proche n'est pas nécessairement la תצפית demandée.
3. Identifier visuellement les bâtiments, placer les ancres sur la photo et enregistrer panoId, date, coordonnées et angles. Ne pas recycler des angles sur une autre image et ne pas inventer d'identification.
4. Ajouter les cibles et sources hébraïques nécessaires, puis les visites dans tours.json. Les nouveaux identifiants de visite doivent s'ouvrir via `map.html?f=views&sv=ID` et apparaître dans le menu dynamique.
5. Vérifier le rendu en tournant et zoomant, le RTL et l'usage mobile. Ne pas sauvegarder de copie des photos Google dans le dépôt.
6. Lancer `node --test tests/streetview.test.mjs tests/gmaps.test.mjs tests/map.test.mjs tests/panorama.test.mjs`, contrôler le diff, créer une PR limitée, fusionner et vérifier les tests complets puis GitHub Pages. Le déploiement contient une étape OSM qui peut prendre plusieurs minutes.
7. Mettre à jour les statuts avec preuves et dates, sans confondre planning et livraison.

Si un accès, un outil visuel ou une donnée manque, consigner précisément le blocage au lieu de déclarer un lieu prêt. Les limites de temps ou de crédit ne justifient pas une fausse validation.
