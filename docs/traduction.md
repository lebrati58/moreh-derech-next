# Traduction de l'interface

Langue choisie à l'accueil (menu 🇮🇱 en haut) → `localStorage.mdl_mode_lang`. `public/i18n.js` (premier script de chaque page) traduit ensuite la page.
Aujourd'hui : **français** (`fr`). En hébreu, `i18n.js` ne fait rien. `en` et `ru` : pas encore de dictionnaire.

## Ajouter ou compléter des traductions

```bash
node tools/i18n-extract.mjs fr --write      # fabrique tmp/i18n-todo/<page>.json (ce qui manque, d'après les fichiers)
node tests/i18n-browser.mjs fr <page> --todo # idem mais d'après l'écran réel (nombres → {0}, {1}…) : plus fidèle
node tools/i18n-show.mjs <page> 0 150        # affiche les textes numérotés
node tools/i18n-apply.mjs fr <page> lot.txt  # lot.txt : lignes « numéro|traduction »
node tools/i18n-add.mjs fr <page> < paires.tsv   # ou paires « hébreu<TAB>traduction »
npm run build:i18n && npm run test:i18n
```

- `content/i18n/fr/common.json` : textes partagés (menus, barre du bas, noms de circuits et d'étapes). `<page>.json` : textes d'une seule page.
- Clé = texte hébreu exact (espaces normalisés). Les nombres s'écrivent `{0}`, `{1}`… : `{0} שאלות` couvre « 12 שאלות ».
- Une liste « a · b · c » (ou avec `, ` `— ` `: `) est traduite morceau par morceau : il suffit de traduire chaque morceau.
- `content/i18n/fr/_rules.json` : `{"rules": [["regex", "remplacement $1"]]}` pour les phrases qu'on ne peut pas mettre en clé.
- Les flèches ← → sont retournées automatiquement (le site est dessiné pour l'hébreu) : garder dans la traduction la flèche de la source.
- **Cache mobile** : après un changement de dictionnaire, monter `VER` dans `public/i18n.js` et `i18n.js?v=` dans les pages (et dans `sw.js`).
- Un élément à ne jamais traduire : attribut `data-i18n-skip`.

## Ce qui n'est pas du texte d'interface
Questions, fiches de guide, résumés Wikipédia, événements de la frise, noms de lieux sur la carte : contenu, à traiter à part (les noms de lieux demandent Wikidata, inaccessible depuis l'environnement de travail → robot GitHub).
