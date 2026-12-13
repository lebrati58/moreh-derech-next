# 🔭 פנורמה חיה — réalité augmentée des monuments (prototype)

Page : `public/panorama.html` · code : `public/panorama/` · données : `public/panorama/panorama.json` (robot `tools/build-panorama.mjs`)
Tests : `npm run test:panorama` (calculs) · `CHROME=… npm run e2e:panorama` (navigateur, fausse caméra, capteurs simulés)

> **État (13 décembre 2026)** : étapes 1 à 3 faites et testées **en navigateur avec des capteurs simulés**. L'étape 4 (essai réel depuis le point de vue) n'a **pas** été faite. Rien n'a été vérifié sur un vrai téléphone.

## 1. Ce que fait le module

1. L'élève choisit un point de vue (2 points de démonstration à Jérusalem, ou son GPS) et la source : caméra en direct, ou une photo qu'il a prise (mode « bédika », sans capteurs).
2. Le téléphone donne son orientation (gyroscope + boussole, `DeviceOrientation`). Pour chaque monument, on calcule sa direction depuis le point de vue (azimut, hauteur angulaire, courbure de la Terre), puis sa place sur l'image de la caméra.
3. Les noms s'affichent en haut, avec un trait et une flèche vers le monument. Les étiquettes ne se chevauchent pas ; leur nombre est limité (3 à 12).
4. **Calibration obligatoire** : 🎯 → choisir un monument reconnu → « הקפאה » (l'image se fige) → toucher le monument. Un 2ᵉ monument corrige aussi l'angle de l'objectif (gardé dans le téléphone). « 🧪 בדיקת דיוק » mesure l'écart sur un 3ᵉ monument, en degrés.
5. Ensuite, seul le gyroscope suit les mouvements. Le module affiche « הכיוון אבד » et efface les étiquettes si le capteur se tait, si l'écran a tourné, ou si l'élève s'est déplacé de plus de 25 m. Il prévient si l'élève est à plus de 150 m du point de vue choisi, après 10 minutes, ou si la boussole et la calibration divergent de plus de 25°.
6. Toucher une étiquette ouvre une fiche : nom, catégorie, année de construction (infobox Wikipédia, quand elle existe), distance et direction, texte Wikipédia **avec sa source**, ce que l'on sait et ne sait pas sur le point visé, boutons « ✔ je le vois ici » / « ✖ pas visible d'ici », lecture à voix haute, lien vers la fiche de la carte.
7. ☰ : filtres par catégorie et par période, nombre d'étiquettes, **mode guide** (choisir les monuments à montrer au groupe). ⏸ pause, 📸 capture annotée (fichier PNG sur le téléphone), 📊 mesures.

### Trois niveaux de confiance, jamais confondus
| Étiquette | Sens | Signe (pas seulement la couleur) |
| --- | --- | --- |
| `≈` pointillés blancs | **dans la direction** : boussole seule, ou calibré mais hauteur du monument inconnue | « ≈ » devant le nom |
| trait bleu continu | **recalé** par la calibration de l'utilisateur | trait plein |
| trait jaune + ✔ | **confirmé** par l'utilisateur (« je le vois ici ») | « ✔ » devant le nom |
| pointillés orange + ⛰️? | le relief cache la base du monument (modèle de terrain) | « ⛰️? … ייתכן שמוסתר » |

Couleurs Okabe-Ito (lisibles par les daltoniens), texte blanc sur fond noir à 72 %, bord épais, pour l'extérieur. Interface **entièrement en hébreu** (une seule langue par écran) ; les noms français sont prévus dans les données (`name.fr`, vides pour l'instant).

## 2. Étude technique (vérifiée dans les documentations officielles, décembre 2026)

| | A. Web mobile (choisi) | B. App native AR | C. Hybride |
| --- | --- | --- | --- |
| Android | caméra (`getUserMedia`), orientation, GPS ; pas de suivi visuel | **ARCore Geospatial API** : GPS + VPS de Google (Street View) ; quand le VPS localise, précision souvent sous le mètre et sous le degré. Clé ou projet Google Cloud ; couverture VPS à vérifier sur place (`checkVpsAvailability`) | page web + app native (ou Capacitor/Unity) pour le recalage |
| iPhone | caméra, orientation (permission à demander dans un geste ; cap boussole `webkitCompassHeading`, non standard) ; **pas de WebXR `immersive-ar` dans Safari iOS** | ARKit `ARGeoTrackingConfiguration` (ancres géographiques) : disponible seulement dans certaines villes, à tester avec `checkAvailability` — Israël non garanti. ARCore Geospatial existe aussi pour iOS | idem |
| Suivi des mouvements | rotation seulement (3 degrés de liberté), gyroscope | 6 degrés de liberté (suivi visuel) | 6 DoF |
| Reconnaissance visuelle | non (la calibration par l'utilisateur la remplace) | possible (VPS, ou images de référence) | possible |
| Hors ligne | oui après le 1er chargement (fichiers statiques) | ARKit/ARCore local oui ; VPS non (réseau) | partiel |
| Coût | 0 (GitHub Pages, aucune API) | Google Cloud (quotas ARCore API à vérifier), comptes développeurs Apple/Google | les deux |
| Intégration au dépôt | directe (site 100 % statique) | nouveau projet, publication sur les stores | lourde |

**Choix pour le prototype : A (web).** C'est la seule voie qui marche aujourd'hui sur Android **et** iPhone, sans store ni coût, et qui s'intègre au site statique. Elle convient bien à un **panorama vu de loin** : l'élève reste sur place et tourne le téléphone, et pour des monuments à des centaines de mètres, quelques mètres de pas ne déplacent presque rien (voir §3).
**Limites de A** : pas de suivi visuel (si le gyroscope dérive, l'étiquette glisse ; il faut recalibrer), pas de vraie détection d'occlusion par les bâtiments, boussole peu fiable (d'où la calibration obligatoire), angle de l'objectif inconnu du navigateur (d'où la calibration à 2 points).
**Étape suivante possible (B, Android d'abord)** : tester ARCore Geospatial sur la place du point de vue, pour savoir si le VPS y localise. Si oui, il remplacerait la calibration manuelle sur Android.

### Blender
Blender **ne fait pas** la reconnaissance ni le suivi en direct. Il peut servir à préparer : des maquettes simplifiées (hauteurs des bâtiments) pour viser le haut des coupoles et clochers au lieu de leur base, un « décor » d'occlusion vu depuis chaque point de vue, et des rendus de panorama de référence pour vérifier les données avant d'aller sur le terrain.

## 3. Précision attendue (calcul, pas mesure)

- **Erreur de position** de l'élève (GPS ±5–10 m, ou écart avec le point de vue choisi) → erreur d'angle ≈ atan(erreur / distance) : 5 m à 100 m = 2,9° · à 500 m = 0,6° · à 2 km = 0,14°. **Les monuments proches (< 200 m) seront mal visés ; ceux du mont des Oliviers (0,9–1,6 km) bien.** La calibration absorbe une partie de cette erreur pour les monuments dans la même direction.
- **Point visé** : souvent le centre du contour OpenStreetMap, pas la partie visible. Exemple : el-Aqsa, dont le centre du bâtiment n'est pas la coupole → à 430 m, quelques dizaines de mètres font plusieurs degrés. À corriger monument par monument (champ `anchor`).
- **Hauteur des bâtiments inconnue** : la flèche vise la base. Pour une tour à 1,3 km, l'écart vertical peut atteindre 2–3°.
- **Angle de l'objectif** : valeur par défaut 65° ; avec 1 seul point de calibration et une erreur de 4°, les monuments au bord de l'image sont décalés de moins de 1,5° (test). Avec 2 points, l'angle est retrouvé à 0,2° près (test).
- **Repère** : à 360 px de large, 1° ≈ 14 px à l'écran.
- La dérive du gyroscope et l'erreur réelle de la boussole **doivent être mesurées** sur nos téléphones (panneau 📊, bouton « 📋 העתקת המדדים »).

## 4. Données (`panorama.json`)

Aucune coordonnée saisie à la main : le robot reprend chaque point par son identifiant dans les calques de la carte (`views`, `worship`, `antiq` ; OpenStreetMap, Wikidata, Wikipédia) et le test vérifie qu'il est identique à la source.
Champs : `id`, `name.he` / `name.fr` (vide), `lat`, `lon`, `ele` + `eleSrc` (relief SRTM de Jérusalem 3D, ou null), `anchor` (ce que représente le point), `anchorH` (hauteur au-dessus du sol : **null**, pas de source), `year`/`period` (infobox Wikipédia), `text` + `textSrc`, `wd`, `wp`. Points de vue : `targets` (sélection de démonstration, **pas une preuve de visibilité**) et `terrain` (relief seulement : `clear` / `blocked` / `unknown`).
`demo: true` : données de démonstration. Ni la visibilité ni les points visés n'ont été vérifiés sur place.
Manques : 4 monuments du mont des Oliviers sont hors du relief de Jérusalem 3D (altitude null → « גובה לא ידוע ») ; le robot `.github/workflows/panorama.yml` les complète avec `--online` (OpenTopoData, sinon Open-Meteo). El-Aqsa, Gethsémani et Yad Avshalom sont marqués « base cachée par le relief » depuis les toits de Galicie : leur sommet peut rester visible.

Points de vue : **גגות גליציה** (toits de la vieille ville, regard vers l'est : mont du Temple et mont des Oliviers — la direction de la photo de référence) et **מצפור רחבעם** (mont des Oliviers, regard vers l'ouest). L'endroit exact de la photo de référence n'est pas connu ; il n'a pas été deviné.

## 5. Confidentialité
Tout le traitement est dans le téléphone. Aucune image n'est envoyée ni gardée. 📸 crée un fichier sur le téléphone seulement à la demande. Le module ne garde (localStorage) que : l'angle de l'objectif, les filtres, la sélection du mode guide, les « je le vois / pas visible ».

## 6. Procédure de test sur téléphone (étape 4, à faire)
1. Ouvrir `panorama.html` en HTTPS (GitHub Pages) sur Android (Chrome) **et** iPhone (Safari), aller sur גגות גליציה ou מצפור רחבעם.
2. Accepter caméra, mouvement et localisation. Noter le message du bandeau (distance au point de vue).
3. Avant calibration : noter l'écart de la kippa (étiquette « ≈ ») en degrés estimés → erreur de la boussole.
4. Calibrer sur 2 monuments éloignés l'un de l'autre (ex. כיפת הסלע puis מגדל הכנסייה הרוסית).
5. « 🧪 בדיקת דיוק » sur 3 autres monuments, proches et lointains → écarts en degrés.
6. Tourner lentement à gauche et à droite pendant 2 minutes, revenir sur la kippa : noter le glissement (dérive).
7. Poser le téléphone immobile 10 s, lire « רעד » dans 📊.
8. « 📋 העתקת המדדים » et coller le résultat dans `SUIVI.md`, avec le modèle du téléphone.
9. Pour chaque monument, appuyer « ✔ » ou « ✖ » : c'est la seule vérification réelle de la visibilité.

## 7. Mesures du test navigateur (simulation, ordinateur de test, pas un téléphone)
Capteurs parfaits simulés à 60 Hz, fausse caméra de Chrome : après calibration à 1 point, toutes les flèches à 0,8 px de la position vraie ; après un mouvement, 0,8 px ; mode photo à 2 points : angle de l'objectif retrouvé (58°), autres monuments à 0,8 px ; affichage à 56–60 images/s. Ces chiffres valident les calculs et le code, **pas** la précision sur le terrain.

## 8. Intégration
Module séparé : page et dossier à part, aucun changement dans les autres modules, sauf un lien « 🔭 פנורמה חיה » dans la fiche des 2 points de vue sur la carte (`map.html`). Le cache hors ligne (`sw.js`) contient les fichiers du module.
