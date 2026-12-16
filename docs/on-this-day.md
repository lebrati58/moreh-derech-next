# Moreh Derech · היום בהיסטוריה

Version locale du 16 décembre 2026. Travail effectué sur les fichiers de la carte récupérés au commit `9ffb0a7eb0bae60585c8895523a8ea4c8d15fa92`. Le dépôt distant reste inchangé.

## Essai

Dans la carte, ouvrir **מורשת** puis **היום בהיסטוריה**. L’adresse locale `/map.html?f=today` sélectionne ce calque seul. Le menu de langue du panneau agit sur le module. La langue initiale suit le choix de l’accueil. Les articles, les questions, les réponses et la lecture vocale sont en hébreu. Les notices dans leur langue de publication et les notes françaises restent accessibles. Les transcriptions des noms sont provisoires.

- Pour le 6 Kislev 5787, choisir le 16 novembre 2026. Ouvrir David Ben Gourion pour voir les deux adresses documentées à Tel-Aviv et Haïfa, puis le site funéraire du Néguev.
- Pour le 10 Tévet 5787, choisir le 20 décembre 2026. Trois personnes sont liées à une même grotte traditionnelle au mont des Oliviers. Le monument du Cédron a sa propre fiche au 10 Tichri.
- Choisir « Toutes les dates » pour inclure les figures sans date. « Options » permet d’afficher les six dates incertaines. Aucun rappel fictif au 1er Tichri.
- Le sélecteur de ville porte sur les noms de rues candidats. Les points du calque des sépultures apparaissent en consultation nationale. Une recherche de voie ne valide aucune attribution.
- Le parcours est conservé sur le navigateur, sous la clé `mdl_on_this_day_itinerary_v1`. Les étapes sont uniques et suivent l’ordre d’ajout. Les directions externes et les distances à vol d’oiseau ne garantissent ni accès ni praticabilité. La position n’est demandée qu’après appui sur le bouton de distance. Aucune notification système ou campagne de messages.
- La lecture audio dépend des voix de synthèse installées. Les photographies renvoient aux notices et aux crédits, sans copie des images.

## Couverture mesurée

| Élément | Résultat |
| --- | --- |
| Identités | 118 uniques après rapprochement des quatre tableaux |
| Notices de guide | 118 biographies brèves et développées en hébreu, avec période, question et réponse |
| Compléments | 91 anecdotes séparées et 6 liens iconographiques documentés dans le guide. Sept sites du dépôt ont également un renvoi vers Commons |
| Base d’origine | 86 entrées strictes sur 16 figures du premier tableau et 78 du registre, avec 8 en commun |
| Nouvelles entrées documentées | אליעזר קפלן, 20 Tamouz, et משה הס, 1 Nissan. Justifications détaillées dans guide.json |
| Calendrier enrichi | 88 personnes datées sur 71 combinaisons jour et mois. 30 sans rappel |
| Contrôle documentaire | 79 correspondances étayées, dont 30 HIGH et 49 MEDIUM. Dans le cas des traditions, la source atteste un usage |
| Confiance limitée | 6 LOW masquées au départ. Trois dates importées restent visibles avec la mention « À vérifier » |
| Références | 243 URL distinctes consultées pour les notices et dates par les quatre agents et l’intégrateur, y compris des extraits indexés. Les 25 renvois bibliques parallèles de Sefaria ne sont pas comptés. L’import conserve 160 URL d’origine qui peuvent recouper les précédentes |
| Registre extrait | 15 450 lignes dans 714 localités, 409 groupes comptant chacun au moins 20 codes distincts. L’étude des 63 563 entrées initiales n’a pas été rejouée |
| Rues | 3 090 correspondances candidates pour 106 personnes dans 175 localités. 137 libellés candidats signalés par prudence sur le patronyme. 12 360 lignes sans personne, soit 303 groupes |
| Carte | 5 adresses documentées sur 5 voies pour 4 personnes dans 3 villes. 33 sites provenant de la couche existante. 38 points distincts au total, liés à 36 personnes. Aucun tracé de voie validé |

Les décomptes de sources ne mesurent pas le nombre de publications indépendantes. Les pages n’ont pas toutes été relues intégralement ni contrôlées par requête HTTP. Les sources se trouvent dans les fiches et dans les JSON. Les coordonnées des 33 sites existants ont été sélectionnées par identifiant et nom dans le catalogue du projet, sans contrôle de terrain. Un site traditionnel ne certifie pas une sépulture. Les points suspects concernant notamment Herzog, Dayan et Ovadia Yossef sont exclus. Aucune tombe précise pour Moïse. Voir aussi [le relevé des adresses](on-this-day-places.md).

### Dates à revoir

Le registre fourni marquait déjà יחזקאל הנביא, יצחק שדה, נחום סוקולוב, יוסף שפרינצק et נחמיה בן חכליה en confiance faible. Le module y ajoute מקס נורדאו par prudence, en raison des divergences entre le 22 et le 23 janvier 1923 et les jours hébraïques proposés. Le fichier principal reste intact. Les trois dates restant à vérifier individuellement sont celles de שלום שבזי, יגאל אלון et לאה גולדברג. La rubrique Sources des fiches sépare les documents consultés des références importées.

### Choix de calcul

- Le jour en cours suit Asia/Jerusalem et avance à la tombée du soleil estimée par calcul astronomique sur horizon dégagé, sans relief. La référence est Jérusalem par défaut, ou l’une des cinq villes disposant d’un repère solaire, ou la position autorisée. Une ville sans repère utilise la référence affichée. Ces repères ne sont jamais des points de voie.
- Le calendrier de visite utilise la journée civile indiquée sans appliquer une deuxième fois le décalage au coucher. Les fenêtres de 7 et 30 jours incluent le jour courant. Le calendrier hébraïque utilise le moteur ICU du navigateur. Les variantes explicites d’Adar sont prioritaires. Pour les usages non précisés, le choix initial Adar I est modifiable. En année simple les deux mois se ramènent à Adar.
- Les rappels restent attachés à leur date hébraïque. La date légale de commémoration de Rabin est calculée séparément sur sa fiche, y compris l’avancement au jeudi lorsque le 12 Hechvan tombe le vendredi ou le samedi. Le module ne tient pas un agenda des cérémonies.
- Les filtres portent sur les personnes uniques. Le chargement des données se fait à la première activation du calque. L’index des rues reste local, les repères dans l’emprise de la carte sont regroupés par Leaflet. Les limites et crédits des sources cartographiques figurent dans les fiches.

## Structure et vérification

Le module est dans `public/on-this-day/`. Le code de la carte utilise les commandes et l’état des calques existants. Les textes dynamiques par langue sont regroupés dans `strings.js` avec le choix de langue du projet et l’attribut `data-i18n-skip` pour protéger le contenu des fiches. Les JSON sont séparés entre données importées et enrichissements manuels. Aucune migration ni API supplémentaire à configurer.

Pour reconstruire uniquement les trois JSON bruts à partir des pièces jointes, utiliser Python 3 et Beautiful Soup 4. La commande `python3 tools/on-this-day/build.py DOSSIER_ENTREES public/on-this-day` contrôle les 409 groupes. Elle préserve les enrichissements éditoriaux de `guide.json` et les adresses de `points.json`. Les noms originaux du CSV restent disponibles même lorsqu’ils sont ambigus.

Tests exécutés localement sur une copie partielle du dépôt.

```sh
node --test tests/map.test.mjs tests/graves.test.mjs tests/on-this-day/*.test.mjs
python3 -m http.server 8787 --bind 127.0.0.1 --directory public
# Dans un autre terminal avec playwright-core disponible
CHROME=/chemin/vers/chromium node tests/on-this-day/browser.mjs
```

41 tests réussis dont 11 du dépôt et 30 du module. Quatre parcours Chromium en 360 × 740, 390 × 844, 1280 × 800 et 412 × 915. Langues HE, FR, EN, RU, cinq villes, calendrier, doublons, filtres, recherche, itinéraire, position refusée et simulée, marqueurs et retour aux autres calques. Essai séparé de l’aperçu en 390 × 844 et 1280 × 800. Aucune requête au serveur de production pour les essais. Tuiles distantes, services tiers, certaines ressources annexes du dépôt, voix installées, appareil physique et suite intégrale PostgreSQL non testés. Cette version reste à relire avant publication.
