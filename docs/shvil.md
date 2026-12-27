# 🥾 שביל ישראל — 5 מלווים לדרך (`public/shvil.html`)

Page pour une personne qui marche le Shvil Israël d'Eilat à l'Hermon. Hébreu d'abord (dictionnaire français prêt, autres langues plus tard).

**Sans IA** (choix de Lionel, 27/12/2026). Toutes les réponses sont écrites à l'avance dans `public/shvil/shvil.json`, avec leurs sources, et toute la page marche sans réseau une fois ouverte.

## Les 5 compagnons
| Compagnon | Onglet 1 (écrit à l'avance) | Onglet 2 (outil dans le téléphone) |
| --- | --- | --- |
| 🎒 תיק וציוד | 📖 questions-réponses (matériel, ampoules, bâtons, vêtements) | checklist expliquée, cochée et gardée |
| 🧭 מפה ומקטעים | 📖 balisage, navigation sans réseau, balisage perdu, longueur, vérifications du jour | lien `map.html?f=trails,camp` (calque sentiers + 🧭 ניווט בשבילים, OSM non vérifié) |
| 💧 מים, חום ובריאות | 📖 eau, coup de chaleur, ampoule, eau de source, grosse chaleur | calcul d'eau (minimum 5 L sud / 3 L nord, source à vérifier) + signes de danger + 📞 101 |
| 📚 ידע ומשחק | 📖 **apprendre par lieu** : fiches tirées des questions du cours (`campus/lessons.json`) qui citent le lieu, avec la bonne réponse et la source | quiz sourcé (géologie + lieux du שביל) |
| 📓 יומן ותמונות | 📖 que noter le soir, légende de photo, sauvegarde, confidentialité | carnet (IndexedDB) avec photo réduite, position sur demande, sauvegarde HTML |

## Règles du contenu
- Une réponse qui reprend un fait de `facts` cite au moins une de ses sources (vérifié par `tests/shvil.test.mjs`). Les faits incertains portent « לבדוק לפני היציאה ».
- Les conseils sans source (matériel, balisage perdu) sont marqués « עצה כללית שלנו, לא מסמך רשמי ». Santé : « בבעיה רפואית — רופא או 101 ».
- « Apprendre par lieu » : liste `places` de `shvil.json`, recherche par **mot entier** avec les préfixes hébreux (ו ה ב ל מ ש כ), pour que « רמון » ne trouve pas « ארמון ». Les lieux sans question n'apparaissent pas.

## Réglages « super prof » (accueil et quiz, gardés dans le téléphone)
- **Niveau** 🌱 מתחילה / 🌿 בינונית / 🌳 מתקדמת : le quiz pioche dans les questions du niveau. Après 5 bonnes réponses d'affilée, il **propose** de monter d'un niveau.
- **Points** : 🙂 sans points (seulement « X bonnes réponses sur Y ») ou 🎯 avec points (10 × niveau, +5 par série, record par niveau).
- **ניקוד** : il était ajouté par Claude, donc il est **masqué** (`NIKUD_ON = false` dans `shvil-app.js`). Le code reste en place. ⏳ Décision de Lionel attendue : retirer, ou vocaliser à la main avec relecture.

## Fonction `shvil-agent` (en réserve)
Gardée à la demande de Lionel : code dans `supabase/functions/shvil-agent/`, version 3 déployée sur Supabase, **plus appelée par la page** (le test navigateur vérifie zéro appel). Sans la clé `ANTHROPIC_API_KEY`, elle répond `not_configured` et ne coûte rien. Prompt hébreu pour Claude/ChatGPT : `docs/shvil-prompt-he.md`.

## Tests
`npm run test:shvil` · `CHROME=/opt/pw-browsers/chromium npm run e2e:shvil` (S24 + ordinateur : questions-réponses, apprendre par lieu, coupure réseau, outils, carnet avec photo, aucun appel à la fonction).
