# 📋 SUIVI DU PROJET — Moreh Derech NEXT

Journal de bord : où en est le jeu, ce qui a été fait à chaque session, ce qui reste à faire.
**À lire en premier au début de chaque session**, et à mettre à jour à la fin.
Légende : ✅ fait et testé · 🟡 fait, pas encore vérifié en conditions réelles · ⏳ à faire · ⛔ bloqué (action humaine requise)

---

## 16 décembre 2026 · היום בהיסטוריה · version locale

Calque sous מורשת. 118 fiches, 88 dates dont 6 masquées par défaut, 5 adresses et 33 sites issus de la carte. Aucun tracé de rue validé. Tests ciblés et parcours Chromium réussis. Aucun déploiement. [Méthode et limites](docs/on-this-day.md).

## 1. État actuel du jeu (24 octobre 2026)

| Domaine | État | Détail |
| --- | --- | --- |
| Banque des 22 סיורים | ✅ | 1 343 questions (au moins 20 par niveau dans chacun des 22 סיורים, + 15 pour la route 67), sources Drive liées à chaque question |
| Jeu סיור מודרך / תרגול / סיפורים | ✅ | `guided-tour.html` |
| Carte d'Israël | ✅ | `map.html`, 79 étapes sur 93 placées (Wikipédia/Wikidata) |
| Progression ⭐ / 👑 (« Zelda ») | 🟡 | `progress.js`, sur le téléphone |
| Concours de la classe | ⛔ | `class.html` — exécuter `supabase/class_contest.sql` une fois |
| **Suivi personnel « המסע שלי »** | ✅ test navigateur mobile | `journey.html` (nouveau, voir §2) |
| **Défi du jour ☀️** | ✅ test navigateur mobile | `guided-tour.html?mode=daily` |
| **Révision des erreurs 🔁** | ✅ test navigateur mobile | `guided-tour.html?mode=review` |
| Guide LIVE (micro + bus) | 🟡 | `admin.html` ; seul le parcours 67 est branché sur Supabase |
| Idées / signalements élèves | ⛔ | exécuter `supabase/feedback.sql` une fois |
| Bibliothèque communautaire | ⛔ | exécuter `supabase/community_quizzes.sql` et `community_documents.sql` |
| **Jérusalem 3D (העיר העתיקה)** | ✅ test navigateur mobile | `jerusalem3d.html` — 11 périodes, 58 fiches, monuments modélisés en détail, mode cinéma + vidéo, plan 2D, quiz 3D éteints (phase 2) |
| **Frise + quiz d'histoire « ציר הזמן והחידון »** | ✅ test navigateur S24 + ordinateur | `history.html` — 48 événements, 7 périodes, quiz chronométré (voir §2, 27 octobre) |
| **Architecture classique 3D « אדריכלות קלאסית »** | ✅ test navigateur S24 + ordinateur | `architecture.html` — 14 maquettes, 162 termes, jeu de zihouï, 83 questions ouvertes |
| **Atelier d’écriture « ✍️ סדנת 180 · 400 »** | ✅ test navigateur S24 + ordinateur | `sadna.html` — méthode, phrases clés, 18 fiches de sites, entraînement chronométré avec compteur du cahier (voir §2, 6 novembre) |
| **Jeu de campus « 🏆 אלוף הקורס »** | 🟡 tests navigateur OK, à essayer en vrai | `campus.html` — Kahoot du cours, code + QR, podium (voir §2, 3 novembre) |
| **Accueil en 4 modes (Amateur / Explorateur / Doctorant / Guide)** | ✅ test navigateur S24 + ordinateur | PR #78 corrigée et reprise dans la PR « modes + Confort » (voir §2, 8 novembre) |
| **Mode Confort ♿** | ✅ test navigateur S24 + ordinateur · 🟡 voix réelle à écouter sur téléphone | `comfort.js` sur 11 pages (voir §2, 8 novembre) |
| Langues | 🟡 | accueil en 4 langues ; **français : interface de 19 pages traduite** (carte, frise, circuit guidé, jeux, mon parcours…), le reste des pages et le contenu (questions, fiches, noms de lieux) en hébreu ; en et ru à venir. Voir `docs/traduction.md` |

## 2. Journal des sessions

### 2026-12-14 — 🏺 Calque עתיקות : liste des objets trouvés sur le site (Claude) — branche `claude/antiq-objets`
- **Demande de Lionel** : vérifier si la liste des objets trouvés est dans le filtre des fouilles ; sinon la mettre pour ce qui existe, même partiellement. Constat : elle n'y était pas (nom, type, période, explication, liens vers les rapports seulement).
- **Fait** : `tools/antiq-finds.mjs` + étape dans `tools/build-antiq.mjs` : objets Wikidata dont le **lieu de découverte (P189)** est le site, avec nom **en hébreu seulement**, nature, date approximative, musée. Max 12 par site, champ `fd` dans `antiq.json`. Fiche : rubrique « 🏺 ממצאים מהאתר » (liste, ou message « pas encore de liste » ; mention que la liste est partielle).
- **Garde-fous** : si Wikidata ne répond pas, les listes de la version précédente sont gardées ; `audit-map.mjs` refuse une liste vide, trop longue ou pas en hébreu ; test `tests/antiq.test.mjs`.
- ⛔ **Les données n'y sont pas encore** : cet environnement n'a pas accès à Wikidata. Le robot `antiq.yml` les remplit (il se lance quand `tools/build-antiq.mjs` change, ou à la main). Tant qu'il n'a pas tourné, les fiches affichent « pas encore de liste ». À vérifier après son passage : combien de sites ont une liste.
- Limites : Wikidata ne connaît les objets que pour une minorité de sites (Qumrân, Tel Dan, Lakhish…) ; rien n'est inventé. Les rapports complets restent chez רשות העתיקות (liens sur la fiche).
- Testé en navigateur (390×800) avec des données de test injectées, 0 erreur JS ; 🟡 pas sur un vrai téléphone. Cache `sw.js` v189.
### 2026-12-14 — 💡 Recherche « בכל התנ״ך » : « התכוונתם ל…? » (Claude) — branche `claude/tanakh-suggestion`
- **Demande de Lionel** : il a tapé « פראן » (au lieu de פארן) et rien ne sortait.
- Quand aucun verset n'est trouvé, la carte propose le mot du תנ״ך le plus proche (une lettre inversée, en trop, en moins ou changée ; deux erreurs dès 6 lettres ; à égalité, le mot le plus fréquent). Toucher la suggestion relance la recherche. פראן → פארן (11 versets).
- Traduction française, `i18n.js` v9, SW v191. Tests : `test:tanakh` vert, navigateur en téléphone simulé (hébreu et français), pas un vrai téléphone.

### 2026-12-14 — 📜 Carte : recherche « בכל התנ״ך » dans le texte complet (Claude) — branche `claude/tanakh-texte-complet`
- **Demande de Lionel** : en cherchant « פארן », rien ne sortait (le lieu n'est pas parmi les 50 du calque). Il a choisi de chercher dans **tout le texte** du תנ״ך.
- **Données** : `tools/build-tanakh-text.mjs` + robot `.github/workflows/tanakh-text.yml` → `public/tanakh/text.json` : 39 livres, 929 chapitres, 23 206 versets, Sefaria « Miqra according to the Masorah » (CC BY-SA), la même version que les versets du calque. ניקוד et מקף gardés, טעמים enlevés. 4,8 Mo (≈ 1 Mo compressé), chargé seulement à la première recherche, pas mis dans le cache hors ligne du SW.
- **Écran** : sous les résultats « 📍 במפה », une section « 📜 בכל התנ״ך » : nombre de versets, référence en hébreu (« במדבר י, יב »), extrait avec le mot surligné ; toucher un verset le déplie en entier avec un lien vers ספריא. 100 versets affichés, bouton « ⬇️ עוד פסוקים ». Respecte le filtre de livre. כתיב מלא/חסר : dès 3 lettres sans י/ו, ירושלים trouve aussi ירושלם (625 versets), les résultats exacts d'abord.
- Exemples vérifiés en navigateur avec le vrai texte : פארן 11 versets, מדבר צין 8, חברון 71.
- Traductions françaises ajoutées, `i18n.js` v8, SW v190.
- Tests : `test:tanakh` (+1 test : 39 livres, 929 chapitres, ~23 200 versets, פארן et ירושלם présents) ; `e2e:map` vert ; `npm test` : 53 échecs, les mêmes que sur `main` (Postgres). Téléphone simulé en hébreu et en français, **pas un vrai téléphone**.

### 2026-12-14 — 🔎 Audit de toutes les questions : lieu/période dans la phrase + 2 clés de réponse corrigées (Claude) — branche `claude/questions-audit`
- **Demande de Lionel** : les questions comptent souvent sur le titre affiché au-dessus (lieu, période), donc la phrase seule laisse un doute. Quiz de classe mercredi 16/12 → tout vérifier.
- **Méthode** : banque du jeu de classe chargée comme `MDCampus.buildBank` (2 803 questions : 1 363 סיורים, 950 cours, 235 frise, 255 architecture). Relecture une par une des 711 questions de סיורים qui ne citent pas leur lieu, des 125 du cours « סיור 12.11 » (sans nom de lieu : חדר הסעודה, גת שמנים…), du Moyen Âge (133) et des cas signalés dans les autres cours.
- **Corrigé (≈ 115 phrases)** : on ajoute seulement le **lieu ou la période déjà donnés par le titre de l'étape / la source** (ex. « מה פגע בעיר ב-749 ? » → « …בעיר בית שאן בשנת 749 לספירה ? »). Aucun fait nouveau. Fichiers sources : `content/drive-questions/tourXX.json` (N…), `public/guided-quiz.json` (S/TOUR/D/PN), `content/site-questions/pater-noster.json`, `content/campus/{har_hazeitim,medieval}.json` → `node tools/build-campus-lessons.mjs`, `public/return-bus/2026-11-12.json`.
- **2 vraies erreurs de clé** dans le cours 12.11 (jeu de campus) : « מי בנה את חדר הסעודה האחרונה ? » avait pour bonne réponse *les Byzantins* alors que l'explication dit *Croisés* ; « באיזו שנה הוצב השלט העות׳מאני ? » avait *1187* alors que l'explication dit *1524*. Corrigé (le quiz du bus avait déjà la bonne clé).
- **Pas touché** : frise (« מה קרה בשנת … ? » : la réponse est unique parmi les 4 options, leurres ≥ 5 ans), architecture (la définition est dans la phrase), les questions « לפי הסיכום » (renvoient au document du cours, pas ambiguës sur le lieu). Les banques `exam`, `parta`/`rishui`, `ezer` (hors jeu de classe) ne sont pas dans cet audit.
- **Test** : `tests/question-clarity.test.mjs` (lieu dans la phrase pour des cas types, 2 clés, aucune question qui finit par « באתר ? / במקום ? »). `npm test` : mêmes 53 échecs qu'avant (ceux qui exigent Postgres, absent ici), rien de nouveau. Cache `mdl-next-v189-questions-claires`.
- **À vérifier par Lionel** : relire quelques phrases reformulées sur téléphone ; si une reformulation lui semble trop lourde, on la raccourcit.

### 2026-12-14 — 🔎 Carte : recherche d'un mot ou d'un lieu dans le תנ״ך + grande barre de recherche repliée (Claude) — branche `claude/tanakh-recherche`
- **Demande de Lionel** : quand le calque תנ״ך est allumé, pouvoir chercher un mot ou un endroit ; et enlever la grande barre de recherche du haut.
- **Recherche dans les textes** (`map.html`, même mécanique pour תנ״ך, ברית חדשה et קוראן) : bouton « 🔎 חיפוש » en tête de la barre des livres → champ « חיפוש מילה או מקום בתנ״ך… ». Cherche dans le nom du lieu, son identification Wikipédia, la référence (« בראשית יב »), le résumé et **le texte du פסוק**, sans tenir compte du ניקוד ni des טעמים ; le מקף sépare les mots, et le כתיב חסר est accepté (ירושלים trouve ירושלם). Respecte le filtre de livre. Liste des résultats (60 max) avec le mot surligné ; la carte ne garde que les lieux trouvés. Toucher un résultat ouvre la fiche du lieu sur le bon פסוק, encadré, mot surligné, verset déplié.
- **Limite** : on ne cherche que dans les פסוקים déjà rattachés aux lieux de la carte (103 pour le תנ״ך, 50 lieux), pas dans tout le תנ״ך.
- **Grande barre de recherche** : plus affichée par défaut. Elle s'ouvre avec le bouton 🔎, premier bouton de la barre des calques (point jaune si une recherche est active ; ouverte d'office si le lien contient `q=`). Rien n'a été supprimé : la recherche par mots-clés et OpenStreetMap marche comme avant.
- Traduction française des nouveaux textes (`content/i18n/fr/map.json`), `i18n.js` v7 sur toutes les pages, SW v189.
- Tests : `test:tanakh` (+2 contrôles), `e2e:map` adapté (barre repliée, ouverture par 🔎) vert, `map-layers-browser` et `map-rain-browser` verts ; `npm test` : 53 échecs, les mêmes que sur `main` (Postgres). Navigateur en téléphone simulé, en hébreu et en français ; **pas un vrai téléphone**.

### 2026-12-14 — 🏰 Campus : banque « ימי הביניים » complétée, 53 → 133 questions (Claude) — branche `claude/campus-moyen-age`
- **Demande de Lionel** : cette semaine le jeu campus porte sur la période צלבנים / איובים / ממלוכים. On complète d'abord le Moyen Âge.
- **Sources lues (Drive)** : שיעור 32, שיעור 33, סיכום שיעור 2, סיכום שיעור 3 (nouvelles sources s4–s7 dans `content/campus/medieval.json`). Les PDF de diapositives et « טבלאות שינון » ne sont pas lus.
- **80 questions** : ordres militaires, société et communes, côté musulman (Zengi → Saladin), 3ᵉ croisade, Ayyoubides, croisades 4–9, Mamelouks et Baybars. Aucun doublon avec `medieval-001..053`.
- **Points écartés (documents qui se contredisent)** : date de fin des Ayyoubides (1250/1260), traité Jaffa/Ramla, étendue de la bande côtière, siècle de fondation de l'ordre Teutonique, cause de l'échec devant Jérusalem.
- **Vérifié** : validation SPEC (0 erreur), `npm run test:campus` vert, `lessons.json` reconstruit. 🟡 Pas de test navigateur ni sur vrai téléphone.
- Cache `sw.js` v188.

### 2026-12-13 — 🇫🇷 Traduction de l'interface en français, première tranche (Claude) — branche `claude/traduction-francais`
- **Demande de Lionel** : quand il choisit une langue (menu en haut de l'accueil), qu'aucune autre langue ne s'affiche, sur toutes les pages. On commence par le français.
- **Mécanisme** (`public/i18n.js`, premier script de chacune des 42 pages) : lit la langue choisie à l'accueil (`mdl_mode_lang`). En hébreu : ne fait rien. En français : charge `i18n/fr/common.js` + `i18n/fr/<page>.js`, passe la page en `lang="fr" dir="ltr"`, traduit le texte visible, les `placeholder`/`title`/`aria-label`/`alt` et les `alert`/`confirm`/`prompt`, et surveille la page pour traduire ce que les scripts ajoutent plus tard. Gère les textes avec nombres (`{0} שאלות` ↔ « 12 שאלות »), les listes « a · b · c » et retourne les flèches ← → pour la lecture de gauche à droite. Un texte sans traduction reste en hébreu (jamais de blanc).
- **Dictionnaires** : `content/i18n/fr/<page>.json` (source) → `npm run build:i18n` → `public/i18n/fr/*.js`. **Quand un dictionnaire change, monter `VER` dans `public/i18n.js` ET `i18n.js?v=` dans les pages** (cache mobile), sinon les téléphones gardent l'ancien.
- **Traduit** : partie commune (menus, barre du bas, mode confort, formulaire d'idées, noms des 22 circuits, de leurs étapes, régions et thèmes) + carte (≈ 840 textes : filtres, fiches de lieux, météo, sentiers, pluie) + frise/quiz, circuit guidé, jeu LIVE, modes, mon parcours, concours de la classe, installation, récits de route, guide, quiz du bus, catalogue des circuits, bibliothèque communautaire, fiches de révision, examen de Beni, modération, document communautaire.
- **Pas encore traduit** (reste en hébreu en français) : pages exam, sadna, admin, jerusalem3d, campus, tiyul, hadracha, community, rtg, rtg-sites, parcours, mamilla, sepulchre3d, world3d, architecture, solo, contribute, inbox, parta, create, site3d (≈ 2 500 textes, `npm run i18n:todo`). Et le **contenu** : questions (1 363), fiches de guide, événements de la frise (126), résumés Wikipédia, noms de lieux sur la carte (pays, villes, libellés de la carte de fond). Les noms de lieux demandent Wikidata, bloqué dans l'environnement de travail : prévoir un robot GitHub comme pour `places.yml`.
- **Outils** : `tools/i18n-extract.mjs` (liste ce qui manque), `i18n-show.mjs` / `i18n-apply.mjs` / `i18n-add.mjs` (traduire par lots), `tests/i18n-browser.mjs fr [pages] [--todo]` (ouvre chaque page en français et liste ce qui reste en hébreu à l'écran), `npm run test:i18n`.
- Tests : `test:i18n` vert ; `npm test` : 53 échecs, les mêmes que sur `main` (Postgres). Navigateur en téléphone simulé (carte, frise, circuit guidé, mon parcours), **pas un vrai téléphone**. SW v176.
- ⏳ Reste : tranches suivantes (voir ci-dessus), puis en / ru.

### 2026-12-13 — 🔭 « פנורמה חיה » : réalité augmentée des monuments, prototype (Claude) — branche `claude/panorama-live`
- **Demande de Lionel** : viser un paysage avec le téléphone et voir les noms des monuments, avec des flèches (comme sa photo annotée du mont des Oliviers), qui restent sur les bâtiments quand on bouge. Module séparé, intégrable plus tard.
- **Ce que voit l'élève** : `panorama.html` — choix du point de vue (גגות גליציה, מצפור רחבעם, ou son GPS) et de la source (caméra, ou une photo à lui pour tester sans capteurs). Calibration 🎯 obligatoire sur un monument reconnu (image figée, on touche le monument ; 2ᵉ monument = angle de l'objectif). Étiquettes « ≈ » (direction seulement), bleues (recalées), ✔ (confirmées par l'élève), ⛰️? (base cachée par le relief). Fiche avec texte Wikipédia sourcé, ✔/✖, lecture à voix haute, lien vers la carte. Filtres catégorie/période, mode guide, pause, capture annotée, panneau de mesures. « הכיוון אבד » quand le capteur se tait, que l'écran tourne ou qu'on bouge de 25 m. Interface en hébreu seulement.
- **Choix technique** : application web (pas de WebXR AR sur iPhone ; ARKit géo limité à certaines villes ; ARCore Geospatial possible plus tard sur Android, à tester sur place). Étude et précision attendue : `docs/panorama-live.md`.
- **Données** (`tools/build-panorama.mjs` → `public/panorama/panorama.json`, `demo: true`) : 2 points de vue et 14 monuments repris par identifiant des calques תצפיות / בתי תפילה / עתיקות ; altitude du relief SRTM de Jérusalem 3D. **Manques** : altitude de 4 monuments du mont des Oliviers (hors relief) → robot `panorama.yml` avec `--online` ; hauteur des bâtiments inconnue (flèche sur la base) ; point visé = centre du contour OSM (el-Aqsa : pas la coupole) ; noms français vides ; aucune visibilité vérifiée sur place. L'endroit exact de la photo de référence n'est pas connu.
- **Lien** : bouton « 🔭 פנורמה חיה » dans la fiche des 2 points de vue sur la carte. SW v176.
- Tests : `npm run test:panorama` (12 tests de calcul) ; `npm run e2e:panorama` (fausse caméra, capteurs simulés) vert : flèches à 0,8 px du vrai point après calibration et après mouvement, angle de l'objectif retrouvé en mode photo. **Simulation en navigateur, pas un vrai téléphone.**
- ✅ **Fusionné dans `main`** sur le « yallah » de Lionel (PR #184, puis #185 : bouton d'écoute `comfort.js` oublié, repéré par le test de régression qui avait bloqué le 1er déploiement). Déployé sur GitHub Pages. Le robot `panorama.yml` a complété les 4 altitudes du mont des Oliviers (SRTM via OpenTopoData).
- ⏳ **Étape 4 à faire par Lionel ou un élève** : essai sur place avec Android et iPhone (procédure §6 de la doc), puis coller les mesures (📊 → « 📋 העתקת המדדים ») ici.

### 2026-12-11 — 🔗 Carte : partager la carte avec ses filtres dans le lien (Claude) — branche `claude/lien-filtres`
- **Demande de Lionel** : « que chacun puisse partager avec ses propres filtres intégrés dans l'URL ».
- **Ce que voit l'élève** : l'adresse de `map.html` suit ce qu'il fait (calques, sous-filtres, région, thème, recherche, position et zoom ; la fiche ouverte reste dans `#p=` / `#t=`). Nouveau bouton **🔗 שיתוף המפה עם הסינונים שלי** dans le menu ⋯ : partage du téléphone, sinon copie du lien + message.
- **Paramètres** : `f` calques · `s` sous-filtres (`swim.sea` = type éteint, `swim._hot!` = option cochée ; קברים, מוזיאונים et calques OSM) · `r` région · `th` thème · `q` recherche · `v` lat,lon,zoom. Un lien avec `f` montre exactement la vue partagée **sans modifier les réglages mémorisés** de celui qui l'ouvre. L'ancien `?layers=` (ajout de calques) marche toujours.
- **Pas dans le lien** : les filtres des calques תנ״ך / ברית חדשה / קוראן (livres, voyages) et le fond de carte choisi.
- Tests : essai navigateur (téléphone simulé) : lien créé chez A, ouvert chez B avec d'autres réglages → mêmes calques, même type éteint, même recherche, même position, réglages de B intacts ; `map-layers-browser` 189 contrôles, `e2e:map`, `test:map` verts. **Pas vérifié sur un vrai téléphone.** SW v175.

### 2026-12-09 (soir) — 🕍 Calque « בתי תפילה » — lot 3 de « la carte la plus complète » (Claude) — branche `claude/calque-batei-tfila`
Lot 2 (PR #180, תצפיות) fusionné dans `main` sur le « Ok » de Lionel, déployé (SW v172 vérifié en ligne).
- **Ce que voit l'élève** : dans le groupe 🏺 מורשת, nouveau calque 🕍 **בתי תפילה** — **297 lieux** : בתי כנסת 129, כנסיות 87, מסגדים 34, מנזרים 23, אתרים דרוזיים 12, אתרים בהאיים 4, אתרים שומרוניים 1, אחר 7. Un bouton par sorte. Fiche de guide : texte Wikipédia pour 226 lieux, photo pour 31, et **✝️ זרם** (courant chrétien) pour 82.
- **Règle de choix** (la même pour les trois grandes religions, testée) : un lieu de culte n'entre que si OpenStreetMap le relie à Wikidata / Wikipédia ou le dit historique, patrimonial ou touristique — sinon on aurait des milliers de synagogues et de mosquées de quartier. Tous les monastères ; tous les lieux druzes, bahaïs, samaritains. Nom hébreu obligatoire, jamais d'arabe.
- **Limites à connaître** : (1) seulement **18 lieux en Judée-Samarie et 5 dans le Sud** — peu de lieux y ont un nom hébreu et un lien Wikidata dans OSM ; (2) beaucoup de « בתי כנסת » sont en fait des tombes de justes où l'on prie (קבר…), donc en double avec le calque קברים ; (3) la sorte « אחר » contient des lieux sans religion indiquée dans OSM (קבר רחל, קבר יוסף…) et un centre de scientologie ; (4) pas de calque à part pour les Circassiens (leurs mosquées sont dans מסגדים si OSM les dit notables). Le courant n'est affiché que s'il figure dans une table de traduction fixe (`DEN`), sinon rien.
- **Robot** `worship.yml` + `tools/build-worship.mjs` (le 7 du mois) puis `fiche-wiki.mjs` ; branché sur `audit-map.mjs` (planchers : 220 au total, par région ≈ 75 %) : 0 défaut bloquant, 4 doublons à relire (le même monastère en point et en contour).
- Tests : `npm run test:worship`, `map-layers-browser` (189 contrôles, vraies données), `e2e:map` verts ; `npm test` : 53 échecs, les mêmes que sur `main` (Postgres). **Navigateur en téléphone simulé, pas un vrai téléphone.** SW v173.
- ⏳ Reste : lots 4 à 8 (voir l'entrée du lot 1). Les lots 4, 8 et les floraisons du lot 5 demandent des sources vérifiées.

### 2026-12-09 (soir) — 🔭 Calque « תצפיות » — lot 2 de « la carte la plus complète » (Claude) — branche `claude/calque-tatzpiot`
Lionel : « Ok continue ». Lot 1 (PR #178, שירותים ומים) fusionné dans `main` ; le premier déploiement Pages a échoué sur une erreur passagère de GitHub (« Fetching artifact metadata failed »), relancé.
- **Ce que voit l'élève** : dans le groupe 🚌 שטח, nouveau calque 🔭 **תצפיות** — **783 points de vue** avec un nom hébreu (Judée-Samarie 165, Golan 53). Fiche de guide comme les autres calques : texte Wikipédia quand il existe (104), photo (11), altitude (83), description OSM (394), et **🧭 כיוון המבט** quand OpenStreetMap donne la direction du regard (45 seulement).
- **Robot** `views.yml` + `tools/build-views.mjs` (le 5 du mois) : OpenStreetMap `tourism=viewpoint`, nom hébreu obligatoire (994 points sans nom hébreu écartés ; un « name:he » sans lettre hébraïque, comme « 384 », aussi), puis `fiche-wiki.mjs`. Branché sur le robot de contrôle `audit-map.mjs` (planchers : 580 au total, par région ≈ 75 % du constaté) : 0 défaut bloquant, 4 à relire (2 doublons, 2 points près de la frontière).
- `tools/fiche-wiki.mjs` accepte maintenant tout calque `public/<nom>/<nom>.json` sans qu'on l'ajoute à sa liste. ⚠️ Comme ce fichier a changé, **les 6 autres robots de calques se sont relancés sur la branche** (c'est leur réglage) : la PR peut contenir leurs données rafraîchies, déjà contrôlées par leurs propres gardes.
- Tests : `npm run test:views`, `map-layers-browser` (161 contrôles, vraies données), `e2e:map` verts ; `npm test` : 53 échecs, les mêmes que sur `main` (Postgres). **Navigateur en téléphone simulé, pas un vrai téléphone.** SW v172.
- ⏳ Reste : lots 3 à 8 (voir l'entrée du lot 1 ci-dessous).

### 2026-12-09 — 🚻 Calque « שירותים ומים » + plan « la carte la plus complète » (Claude) — branche `claude/calque-shetach`
Lionel a demandé ce qu'il faudrait ajouter pour avoir la carte la plus complète d'Israël, puis : « Tout ». Travail découpé en lots, **une branche et une PR par lot**. Ceci est le lot 1.
- **Ce que voit l'élève** (`map.html`, nouveau bouton de groupe 🚌 **שטח** → calque 🚻 **שירותים ומים**) : 🚻 שירותים, 🚰 מי שתייה, 🚌 חניית אוטובוסים, 🧺 חניוני פיקניק, ⛱️ סככות צל. Un bouton par sorte, plus **♿ רק נגיש** (seulement les points notés accessibles en fauteuil). Un point sans nom porte le nom de sa sorte. La fiche dit « מידע מהקהילה – לא מידע בדוק » (peut être fermé, verrouillé, non entretenu), donne horaires / prix / accessibilité quand OSM les connaît, et la navigation.
- **Robot** `field.yml` + `tools/build-field.mjs` (le 3 du mois, quand ses outils changent, ou à la main). Source : OpenStreetMap (ODbL), même zone que les autres calques (Judée-Samarie et Golan compris, sans Gaza). Toilettes privées ou réservées aux clients, abribus et parkings ordinaires écartés ; noms en arabe jamais affichés. Contrôle avant publication (`auditField`) : `verified:false` obligatoire, ≥ 300 toilettes, ≥ 300 points d'eau, Judée-Samarie et Golan non vides, pas de chute de plus de 10 %.
- **Données construites (robot, 2026-12-09)** : **4 697 points** — מי שתייה 2 682, שירותים 971, חניוני פיקניק 917, סככות צל 120, **חניית אוטובוסים 7 seulement** (OSM connaît très peu les parkings d'autocars en Israël : ce type est presque vide, à compléter un jour par une autre source) ; 247 points notés accessibles ; Judée-Samarie 223, Golan 128. Fichier 322 Ko, 70 Ko compressé, chargé seulement quand on allume le calque.
- Ce calque n'est **pas** branché sur `tools/audit-map.mjs` (fait pour des lieux nommés) ni sur les fiches Wikipédia : il a son propre contrôle. Il n'apparaît pas dans « בסביבה ».
- Tests : `npm run test:field` (4), `map-layers-browser` (147 contrôles, dont 6 nouveaux avec les **vraies données** ; 4 697 points affichés en ≈ 0,15 s dans le navigateur de test), `e2e:map`, `e2e:rain`, `e2e:trails` verts ; `npm test` : 53 échecs, les mêmes que sur `main` (Postgres). **Testé dans un navigateur (téléphone simulé), pas sur un vrai téléphone** — à regarder surtout : la fluidité avec 4 697 points. SW v174.
- ⏳ **Lots suivants, dans l'ordre** (chacun sa PR) : 2. 🔭 תצפיות · 3. lieux de culte et communautés (בתי כנסת עתיקים, כנסיות, מסגדים, מנזרים, דרוזים, בהאים, שומרונים, צ׳רקסים) · 4. מורשת : champs de bataille et מורשת קרב, châteaux croisés, UNESCO, חומה ומגדל, mandat britannique · 5. טבע : sources et גבים, grottes, oiseaux, arbres remarquables, floraisons par saison · 6. פנאי : יקבים, שווקים, חניוני לילה, plages surveillées · 7. filtre par période sur tous les calques · 8. vivant : fermetures de réserves, alertes שיטפונות. Les lots 4, 5 (floraisons) et 8 demandent des sources vérifiées (Drive du cours, רט״ג, שירות המטאורולוגי) : plus longs que les lots OpenStreetMap.

### 2026-12-09 — 🗂️ Carte allégée : boutons dépliants pour les calques (Claude) — branche `claude/calques-depliants`
Lionel : « je veux que la map soit plus allégée, fais des boutons dépliant d'autres boutons ».
- `map.html` : la barre des 16 calques devient **5 boutons de groupe** ; un appui déplie les calques du groupe sur une ligne en dessous, un second appui la referme, ouvrir un groupe referme l'autre. 🎓 **לימוד** (חידונים, מבחן, 3D) · 📖 **כתבי קודש** (תנ״ך, ברית חדשה, קוראן) · 🏺 **מורשת** (קברים, אנדרטאות, עתיקות, מוזיאונים) · 🌿 **טבע** (רט״ג, גיאולוגיה, שבילים, לאן זורם הגשם) · ☕ **פנאי** (רחצה, עגלות קפה).
- Chaque bouton de groupe porte un petit compteur des calques allumés dedans, pour savoir ce qui est affiché sans déplier. Le groupe ouvert est mémorisé (`mdl_map_groups`). **Aucun calque retiré**, les calques cochés restent mémorisés comme avant. SW v174.
- Non touché : les barres de sous-filtres (ספרים, דתות, סוגים…) qui apparaissent sous un calque allumé, et les boutons ronds en bas à droite.
- ⚠️ Les PR ouvertes #142 (colonne de commandes sur ordinateur) et #174 (ניווט בשבילים) modifient aussi `map.html` : conflit possible à la fusion de celles-ci.
- Tests : `e2e:map` (7 nouveaux contrôles sur les groupes ; le contrôle « 14 calques », déjà rouge sur `main`, est remis à 16), `map-layers-browser` (141), `e2e:rain` (63), `e2e:trails` verts, `test:map` vert. **Testé dans un navigateur (téléphone simulé 390 px), pas sur un vrai téléphone ni sur ordinateur.**

### 2026-12-08 — « נחלות השבטים » : comparaison avec une vidéo et sources du Tanakh (branche `claude/tribus-sources`)
- Lionel a envoyé une vidéo (היסטוריה בקטנה, « 12 שבטים, ארץ אחת », d'après יהושע יג–יט). Notre étape `tribes` de « מסע בני ישראל » a le même partage : 2,5 tribus à l'est, Juda avec Siméon dedans, Benjamin, Éphraïm, Manassé, Issacar, Zabulon, Asher, Nephtali, Dan sur la côte puis à Laïsh, Lévi sans territoire.
- Sources de l'étape : 22 liens Sefaria, un par tribu (יהושע יג–יט), plus במדבר כו / לב / לד, יהושע כא (villes des Lévites) et שופטים יח.
- Petit trou comblé entre Zabulon, Manassé et Issacar (un sommet ajouté à Zabulon). SW v169.
- Testé : `kingdoms.test.mjs` (6) et `e2e:kingdoms` en navigateur. Pas vérifié sur un vrai téléphone.

### 2026-12-08 — 🧭 « ניווט בשבילים » : navigation par les sentiers balisés (Claude) — branche `ccr-56fc554e-cvo6zm`
Lionel : « yallah et go nav » (le plan ci-dessous, étapes 1 à 3).
- **Robot** (`trails.yml` → `tools/trails-graph.mjs`) : en plus de `trails/trails.json`, il fabrique `trails/graph.json`, le réseau des sentiers gardés par le calque 🥾 (mêmes règles de zone, de rôles et d'exclusion). Un carrefour = un nœud OSM partagé par deux chemins, ou le bout d'un chemin ; un tronçon = le sentier entre deux carrefours, avec sa longueur et ses sentiers. Un bout de sentier isolé à moins de 25 m d'un autre carrefour y est relié (« jonction », montrée comme un trait gris pointillé « קטע קצר בלי שביל מסומן »).
- **Contrôle du réseau** (`auditGraph`) : verified:false, nombre de tronçons, aucun carrefour hors zone, sentiers connus, le plus grand morceau du réseau ≥ 25 % des km, et un **trajet témoin** de ≈ 30 km sur שביל ישראל qui doit exister et faire moins de 1,5 fois la distance le long du sentier. Réseau refusé = anciennes données gardées.
- **Calcul** (`public/trails-nav.js`, sans réseau, sans serveur) : accrochage au point de sentier le plus proche (≤ 3 km), plus court chemin (Dijkstra), étapes « סימון X · nom · distance » (on garde le même sentier le plus longtemps ; à longueur égale on annonce שביל ישראל), temps de marche à 4 km/h sur le plat, suivi de la marche.
- **Carte** : calque 🥾 allumé → bouton « 🧭 ניווט בשבילים » dans la légende. Départ = ma position GPS (sinon je touche le départ, ou j'allume le GPS), puis je touche la destination (même sur un sentier). Itinéraire dessiné à la couleur de chaque marquage, 🏁 à l'arrivée, fiche avec les étapes et « ⚠️ לא מידע בדוק ». « 🚶 יוצאים לדרך » : la carte me suit, « נותרו … » dans l'en-tête ; à plus de 50 m de l'itinéraire sur deux positions de suite (précision < 60 m) → « יצאתם מהשביל » et nouveau calcul depuis ma position (au plus toutes les 20 s) ; à moins de 30 m de la destination → « הגעתם! 🏁 ». ✕ arrête le ניווט. Destination à plus de 3 km d'un sentier, ou sentiers non reliés : message en hébreu, on touche un autre point. La position n'est envoyée nulle part. SW v174.
- Tests : `tests/trails-nav.test.mjs` (7, dans `npm test` et `map-audit.yml`) ; `npm run e2e:nav` (22 contrôles, **réseau d'essai et GPS simulé** dans le navigateur, téléphone 390 px) ; `e2e:me`, `e2e:trails`, `e2e:base-pick` toujours verts ; `npm test` : 263 verts, les 53 échecs Postgres habituels (comme sur main).
- 🟡 **À essayer dehors sur un vrai téléphone** : précision du GPS sous les arbres et dans les canyons, fréquence des fausses alertes « יצאתם מהשביל », batterie. Pas de voix, pas de dénivelé, pas hors ligne.

### 2026-12-08 — 📍 « המיקום שלי » sur la carte + plan de navigation par les שבילים (Claude) — branche `ccr-56fc554e-cvo6zm`
Lionel : « un point GPS qui capte là où je suis, et comme Waze, passer par les שבילים ».
- **Fait** (`map.html`, bouton 📍 à côté du 🛰️) : point bleu à ma position, cercle de précision, flèche de direction quand on marche. La carte me suit ; si je la fais glisser (ou si j'ouvre une fiche, ou « כל הארץ »), elle ne suit plus et le bouton est entouré de bleu ; nouvel appui : retour sur moi ; appui quand elle suit : GPS arrêté. Sans autorisation : message en hébreu (« אין הרשאה למיקום… »). **La position reste sur le téléphone** : rien n'est envoyé ni enregistré. SW v169.
- Tests : `npm run e2e:me` (11 contrôles, **GPS simulé** dans le navigateur, téléphone 390 px) ; calques, Google, שבילים, choix du fond, pluie toujours verts. **À essayer dehors sur un vrai téléphone** (précision, batterie).
- ✅ **Navigation « comme Waze » par les שבילים** : fait le même jour, voir l'entrée « 🧭 ניווט בשבילים » au-dessus. Plan d'origine :
  1. Robot `trails.yml` : garder aussi les **carrefours** des sentiers (nœuds OSM partagés entre chemins) → réseau `trails/graph.json` (≈ 300–500 Ko compressé, chargé seulement pour naviguer).
  2. Dans la carte : « 🧭 ניווט בשבילים » → je touche une destination (ou un lieu, un סיור) → itinéraire le plus court **par les sentiers balisés** depuis ma position (calcul sur le téléphone, sans serveur, sans coût), tracé sur la carte avec la couleur à suivre à chaque carrefour, distance et temps de marche estimé.
  3. En marchant : la carte me suit, distance restante, alerte si je sors du sentier (> 50 m) et nouveau calcul.
  - Limites à dire à l'élève : données OSM non vérifiées (sentier fermé, balisage changé), pas de voix au début, pas de dénivelé, pas hors ligne (sauf plus tard), le bout entre moi et le premier sentier est en ligne droite.
  - Coût : 0 € (OSM + GPS du téléphone) ; travail ≈ 2 à 3 sessions ; risque principal = sécurité en randonnée → avertissement clair, jamais « suivez l'appli ».

### 2026-12-08 — 🥾 Calque « שבילים מסומנים » (Claude) — branche `ccr-56fc554e-cvo6zm`
Lionel : « j'aurais adoré la map de שבילים » → « go שבילים ».
- **Pas la carte officielle** « סימון שבילים » de la החברה להגנת הטבע (payante, non réutilisable) ni Israel Hiking Map (licence non commerciale, plus de tuiles image) : un calque **à nous**, calculé depuis **OpenStreetMap** (ODbL) — itinéraires `route=hiking` / `route=foot` avec la couleur de leur marquage (bande de `osmc:symbol`, sinon `colour`).
- **Ce que voit l'élève** (`map.html`, bouton 🥾 « שבילים » avant 💧) : les sentiers dessinés à leur couleur (אדום, כחול, ירוק, שחור, כתום, סגול, צהוב ; שביל ישראל en orange et bleu, par-dessus), **sans aucun texte sur la carte**, avec une légende. On touche un sentier : il est surligné en jaune et une fiche donne son nom (hébreu seulement, sinon « אין לשביל שם בעברית »), la couleur du marquage, la longueur, et l'avertissement « מידע מהקהילה – לא מידע בדוק » (vérifier le balisage sur le terrain et une carte de סימון שבילים à jour). Lien direct : `map.html#p=trail:<id OSM>`.
- **Robot** `trails.yml` + `tools/build-trails.mjs` (le 5 du mois, quand ses outils changent, ou à la main). Calcul sans réseau dans `tools/trails-model.mjs` : chaînage des chemins, variantes écartées (`alternative`, `excursion`…), simplification ≈ 8 m, découpe à la zone du projet (`tools/geo-zone.mjs` : pas Gaza, pas l'autre rive du Jourdain), tracé compact. Contrôle `auditTrails` avant publication : ≥ 200 sentiers, שביל ישראל ≥ 700 km, ≥ 20 sentiers pour chacune des 4 couleurs principales, noms en hébreu seulement, aucun point hors zone, ≤ 1,2 Mo compressé.
- Premier essai du robot : 1 920 itinéraires trouvés, mais la requête avec toute la géométrie d'un coup a été refusée par les 4 serveurs Overpass (502 / 504) → robot en deux temps (itinéraires, puis chemins par paquets de 2 500).
- **Données construites (robot, 2026-12-08)** : 1 920 itinéraires, 15 704 chemins → **1 815 sentiers** (323 avec un nom hébreu) : אדום 391 (2 174 km), כחול 456 (2 254 km), ירוק 444 (1 795 km), שחור 459 (1 950 km), כתום 6, סגול 5, צהוב 6, סימון אחר 47, **שביל ישראל 1 068 km** ; fichier 0,85 Mo, **305 Ko compressé**, chargé seulement quand on allume le calque.
- **Erreur d'OSM écartée** : « שביל גולני » (≈ 70 km en Galilée) y fait 1 129 km, d'Eilat à Metula. Règle ajoutée : un sentier de plus de 400 km (hors שביל ישראל) est retiré et noté dans le fichier (`excluded`) ; le contrôle refuse tout fichier qui en contiendrait un.
- Tests : `npm run test:trails` (8 tests, dont le vrai fichier), `npm run e2e:trails` (14 contrôles, téléphone simulé 390 px, **vraies données**, et aussi avec `TRAILS_FIXTURE=1`) ; `map-layers-browser`, `map-rain-browser`, `gmaps-browser` toujours verts. **Pas vérifié sur un vrai téléphone ; le fond de carte n'est pas visible d'ici.**
- ✅ Décision de Lionel (2026-12-08) : les sentiers restent visibles à tous les niveaux de zoom, même quand on voit tout le pays.
- ✅ Fusionné (PR #171) et en ligne : contrôlé sur le site publié (1 815 sentiers, lien direct vers שביל ישראל), dans un navigateur ; pas encore sur un vrai téléphone.

### 2026-12-08 — ⛰️ Plus de fonds au choix : תבליט, גוגל לוויין, גוגל תבליט (Claude) — branche `ccr-56fc554e-cvo6zm`
Lionel : « s'il y a d'autres maps aussi ça serait top ; j'aurais adoré la map de שבילים ».
- Le choix « סוג מפה » a maintenant **6 fonds**, en deux colonnes : sans clé 🛰️ לוויין · 🗺️ מפה פשוטה · ⛰️ **תבליט** (Esri « World Terrain Base » : relief et couleurs du terrain, sans aucun nom, niveau natif 13) ; avec la clé Google 🌍 מפת גוגל · **גוגל לוויין** · **גוגל תבליט** (types `satellite` et `terrain`, tous les textes de Google masqués). Même choix sur toutes les cartes.
- La grande carte utilise désormais le même module `map-base-pick.js` (`?v=2`) que les petites : une seule logique. `he-labels.js?v=6`, `gmaps-base.js?v=4` (types Google, `mdl_map_google` = `1` / `satellite` / `terrain`). SW v168.
- **שבילים — recherche, pas encore fait** : « סימון שבילים » de la החברה להגנת הטבע est une carte payante (vendue notamment dans עמוד ענן) : impossible à intégrer. Israel Hiking Map n'offre plus de tuiles image (passé en tuiles vectorielles Mapeak), licence CC BY-NC-SA, et rien ne garantit l'absence de noms en arabe. **Proposition** : un calque « 🥾 שבילים מסומנים » à nous, calculé par un robot depuis OpenStreetMap (itinéraires `route=hiking`, couleur du marquage `osmc:symbol` : אדום, כחול, ירוק, שחור, שביל ישראל…), dessiné en lignes de couleur, sans texte, comme le calque 💧. À faire sur sa propre branche après accord de Lionel.
- Tests : `e2e:base-pick` (58 contrôles : 4 petites cartes + grande carte), `e2e:gmaps` (32), `tours-browser`, `hadracha-browser`, `map-layers-browser` (141), `map-rain-browser` (63) verts ; `npm test` : 53 échecs, les mêmes que sur `main` (Postgres). **Pas vérifié sur un vrai téléphone ; vraies tuiles (Esri, Google) non visibles d'ici.**

### 2026-12-08 — 🌍 Choix du fond (et Google Maps) sur les autres cartes (Claude) — branche `ccr-56fc554e-cvo6zm`
Demande de Lionel : « rajoute Google Maps », précisée : « sur les autres cartes ».
- Nouveau `public/map-base-pick.js` : bouton 🛰️ « סוג מפה » dans le coin haut droit des petites cartes de **מסלולים** (`parcours.html`), **הדרכה**, **רט״ג** (`rtg-sites.html`) et **ממילא**. Trois choix comme sur la grande carte : לוויין, מפה פשוטה, מפת גוגל (Google seulement si la clé est posée). Le choix est partagé avec la grande carte (`mdl_map_base`, `mdl_map_google`) : un élève qui choisit Google le retrouve partout.
- `he-labels.js` (`?v=5`) : `MDHeMap.base()` prend le fond mémorisé et pose le bouton si la page charge `map-base-pick.js` (`picker:false` sur la grande carte, qui a déjà le sien). `gmaps-base.js` (`?v=3`) : se détache proprement quand la page refait sa carte. Non touchés : `rtg-sites-before.html` (ancienne présentation pour la comparaison), Jérusalem 3D.
- ⚠️ Coût : chaque carte affichée avec Google = un chargement de carte facturé par Google. Le plafond de quota conseillé dans Google Cloud protège.
- Tests : `npm run e2e:base-pick` (38 contrôles, les 4 pages, téléphone simulé 390 px, Google en doublure), `e2e:gmaps`, `tours-browser`, `hadracha-browser`, `map-layers-browser` verts ; `rtg-browser` : 2 échecs sur un lien externe parks.org.il, identiques sur `main`. **Pas vérifié sur un vrai téléphone ; vraies tuiles non visibles d'ici.** SW v167.

### 2026-12-08 — 🛰️ Carte : bouton « סוג מפה » pour choisir le fond (Claude) — branche `ccr-56fc554e-cvo6zm`
Demande de Lionel : « les cartes en dessous, je veux des boutons pour choisir laquelle ».
- `map.html` : le bouton 🌍 est remplacé par un bouton **« סוג מפה »** (à côté du ☀️). Son icône montre le fond actif. Un appui ouvre trois choix : 🛰️ **לוויין** (par défaut), 🗺️ **מפה פשוטה** (fond gris Esri), 🌍 **מפת גוגל** (seulement si la clé a été posée au déploiement). Choix mémorisé (`mdl_map_base`, et `mdl_map_google` pour Google). Le choix se referme après un appui, en touchant la carte ou avec Échap ; le 🔊 du mode Confort se cache pendant qu'il est ouvert (il recouvrait « מפת גוגל »).
- Rien n'est retiré : Google marche comme avant (aucun appel tant qu'on ne le choisit pas, textes masqués, retour automatique au fond choisi si la clé est refusée), il est juste rangé dans le choix.
- `he-labels.js` (`?v=4`) : `MDHeMap.tiles({kind:'sat'|'gray'})` ; les autres pages gardent le satellite. `gmaps-base.js` (`?v=2`) : bouton facultatif, `getBase()` et `onChange()`. SW v166.
- Tests : `npm run test:gmaps`, `npm run e2e:gmaps` (32 contrôles, téléphone simulé 390 px, Google remplacé par des doublures), `tests/map-layers-browser.mjs` (141) verts. `npm test` : 53 échecs, les mêmes sur `main` sans ce changement (tests qui demandent Postgres). **Pas vérifié sur un vrai téléphone, et les vraies tuiles ne sont pas visibles d'ici.**

### 2026-12-08 — 🛰️ Fond de carte : essai en vue satellite (Claude) — branche `claude/fond-satellite`
Lionel n'aime pas le fond gris Esri posé en réparation (PR #164) et demande d'essayer le satellite ; il pense avoir un compte Google Cloud (piste Google Maps à instruire ensuite : clé limitée au site, plafond de quota, vérifier noms et frontières sur de vraies tuiles).
- `public/he-labels.js` (`?v=3`) : fond **Esri « World Imagery »** (photo satellite, sans clé, sans aucun nom), niveau natif maximal 17. La classe `md-sat` empêche l'inversion des couleurs du mode nuit (les pages inversent le fond) : photo seulement un peu assombrie la nuit, intacte en mode jour. Les noms en hébreu ne changent pas. La carte drapée de Jérusalem 3D reste sur le fond gris.
- Même réserve que pour le fond gris : Esri ne garantit pas par écrit l'accès sans clé.
- Tests : `tests/labels.test.mjs`, `tests/map-layers-browser.mjs` (141 contrôles) verts ; filtre contrôlé dans le navigateur (`brightness`, pas `invert`). **Tuiles réelles non vues d'ici : à regarder sur un vrai téléphone.**
### 2026-12-08 — 🌍 Fond Google Maps au choix sur la carte (Claude) — branche `claude/google-maps`
Demande de Lionel : « mettre Google Maps dans la carte ». Il garde la clé pour lui : elle est dans le secret GitHub `GOOGLE_MAPS_API_KEY`, jamais dans le dépôt.
- `public/gmaps-base.js` + bouton 🌍 « מפת גוגל » dans `map.html`, à côté du ☀️ : remplace le fond Esri par Google Maps (plan), et un second appui revient au fond habituel. Choix mémorisé (`mdl_map_google`). Éteint par défaut : aucun appel à Google, donc aucun coût, tant que l'élève n'allume pas le bouton.
- **Aucun texte de Google n'est affiché** (style `labels: off`) : la règle « aucun mot en arabe sur la carte » reste tenue, les noms sont toujours ceux de `he-labels.js`.
- Clé : `public/gmaps-key.js` est vide dans le dépôt ; `tools/write-gmaps-key.mjs` l'écrit au déploiement (`pages.yml`, job `deploy`). Sans secret, le bouton reste caché et rien ne change.
- Clé refusée ou Google injoignable : retour automatique au fond habituel.
- Bibliothèque copiée en local : `public/vendor/googlemutant/` (Leaflet.GoogleMutant 0.16.0). Le script de Google lui-même vient forcément de `maps.googleapis.com`.
- Tests : `npm run test:gmaps` (5) et `npm run e2e:gmaps` (20 contrôles, téléphone simulé) verts. 🟡 **Le vrai rendu Google n'a pas été vu** : Google est injoignable depuis l'environnement de travail et je n'ai pas la clé ; les tests navigateur utilisent des doublures. À regarder sur un vrai téléphone (mode nuit et mode clair, zone de חברון).
- ⛔ Côté Google Cloud (Lionel) : restriction « Websites » `https://lebrati58.github.io/moreh-derech-next/*`, API limitée à Maps JavaScript API, plafond de quota conseillé. Seule la carte `map.html` a le bouton ; les autres cartes (parcours, רט״ג, hadracha) gardent le fond habituel.
- Ne touche pas à `he-labels.js` (la PR #166 « fond satellite » le modifie). Service worker : v164.

### 2026-12-07 — 🈯 Fiches 3D en hébreu : plus de nom en français sous le titre (Claude) — branche `claude/fiche-3d-une-langue`
Décision de Lionel (« oui enlève ») : règle « une seule langue par écran ».
- `public/sites3d/app.js` et `public/jerusalem3d/app.js` : en hébreu, la ligne `altname` (nom français sous le titre) n'est plus affichée. Dans les trois autres langues, le nom hébreu reste sous le titre (non demandé, non retiré).
- Non touché, à trancher si besoin : dans Jérusalem 3D, les fiches des lieux OpenStreetMap affichent encore leurs autres noms (anglais, arabe) sous le titre.
- Tests : `tests/sites3d-browser.mjs` (מצדה) et `tests/jerusalem3d-browser.mjs` verts, avec un contrôle « pas de nom dans une autre langue ». **Testé dans un navigateur (téléphone simulé), pas sur un vrai téléphone.**
- Le même jour : calque 💧 « לאן זורם הגשם » fusionné (PR #161) et en ligne.
### 2026-12-07 — 🗺️ Fond de carte : CARTO affiche « API KEY REQUIRED » → fond Esri sans clé, en attendant mieux (Claude) — branche `claude/fond-sans-cle`
**Panne vue par Lionel sur son téléphone** : depuis la fusion de `claude/carte-hebreu` (PR #157, autre session), la carte est blanche avec « API KEY REQUIRED » sur chaque tuile. Cause : CARTO n'envoie plus ses fonds sans clé depuis le 25/09/2026 (voir https://docs.carto.com/faqs/carto-basemaps). La session précédente n'avait pas pu voir les vraies tuiles.
- **Correctif provisoire** (signalé : c'est une modification du travail de l'autre session, limitée à l'adresse des tuiles) : `public/he-labels.js` et la carte drapée de `public/jerusalem3d/app.js` prennent le fond **Esri « World Light Gray Base »** (sans noms, sans clé, niveau natif maximal 16, ordre `z/y/x`). Les noms en hébreu de `he-labels.js` ne changent pas. `he-labels.js?v=2`.
- **Limites, dites à Lionel** : Esri ne garantit pas par écrit l'accès sans clé (même risque qu'avec CARTO) ; le fond est gris ; il dessine ses propres frontières. **Le vrai fond n'a pas pu être vu d'ici (pas d'accès réseau aux tuiles) : à regarder sur un vrai téléphone.**
- **Recherche demandée par Lionel (« une meilleure carte qui répond à mes critères »)** — critères : hébreu seulement, aucun mot en arabe, Judée-Samarie comme le reste du pays, gratuit, durable. Options comparées : (A) Esri sans clé = ce correctif ; (B) CARTO avec clé gratuite (enseignement, 5 M de requêtes/mois, clé à demander par e-mail par Lionel) ; (C) Israel Hiking Map (hébreu, sentiers, CC BY-NC-SA, mais ancien service image plus maintenu) ; **(D) fond hébergé par nous** : extrait Protomaps (PMTiles) de la région, dessiné par la page, style à nous (pas de ligne de frontière, noms hébreux seulement), aucune clé ni service tiers. **Recommandation : D**, à faire sur sa propre branche après accord (audit de poids du fichier et de la vitesse sur téléphone à faire d'abord).
- Tests : `tests/labels.test.mjs` (plus aucune adresse CARTO), `tests/map-layers-browser.mjs` (141 contrôles) verts. **Testé dans un navigateur (téléphone simulé, tuiles bloquées), pas sur un vrai téléphone.**

### 2026-12-07 — 💧 Carte : calque « לאן זורם הגשם » (Claude) — branche `claude/calque-pluie`
Lionel a envoyé https://yonatanback.com/streams/ (« לאן הולך הגשם שלכם? ») : « J'aimerais avoir ce filtre aussi sur la map ».
- **Rien n'est copié de cette page** (aucune licence n'y est indiquée) : ni données, ni fichiers, ni textes. Seule l'idée est reprise ; le calcul est refait ici avec des sources ouvertes.
- **Ce que voit l'élève** (`public/map.html`, bouton 💧 entre גיאולוגיה et 3D, tout en hébreu) : le pays coloré selon la mer où va l'eau de pluie (הים התיכון, ים המלח, ים סוף, « יוצא מגבולות המפה ») et la ligne de partage des eaux (קו פרשת המים). On touche un point : le trajet de la goutte se dessine jusqu'à l'arrivée (petite animation, coupée si le téléphone demande moins de mouvement) et une fiche dit où va l'eau, par quels נחלים nommés, et la longueur approximative. Lien direct : `map.html#p=rain:<lat>,<lon>`.
- **C'est un modèle calculé, et la fiche le dit** (« מודל מחושב – לא מידע בדוק ») : il montre *où* l'eau s'écoule d'après le relief, pas *combien* (la plupart des נחלים sont à sec presque toute l'année) ; cases d'environ 280 m ; ni barrages, ni réservoirs, ni canaux, ni infiltration ; la longueur ne compte pas les méandres. Le fichier porte `model: "computed"`, `verified: false`, et le contrôle refuse un fichier qui dirait autre chose.
- **Sources et licences** :
  - relief : **Terrain Tiles** (Mapzen / Tilezen, Registry of Open Data on AWS — https://registry.opendata.aws/terrain-tiles/), tuiles Terrarium zoom 11, sans clé ni compte. Adresse, encodage `(R × 256 + V + B / 256) − 32768` et attribution vérifiés dans la documentation (github.com/tilezen/joerd, `docs/use-service.md` et `docs/attribution.md`). Sur cette région : SRTM (U.S. Geological Survey, domaine public, crédit demandé) et bathymétrie ETOPO1 (NOAA). Les lignes d'attribution exigées sont dans `rain.json` (`attribution`) et dans le pied de la fiche ; le crédit s'affiche aussi sur la carte quand le calque est allumé.
  - cours d'eau (`waterway` = river, stream, wadi), noms (`name:he`, sinon `name` s'il est en hébreu) et limites pour la zone : **OpenStreetMap**, ODbL.
- **Calcul** (`tools/rain-model.mjs`, sans réseau) : relief ramené à une grille de 1680 × 784 cases (minimum par case, pour garder le fond des vallées) ; mers = cases à 0 m ou moins reliées au large ; ים המלח = cases sous −400 m ; cours d'eau OSM « gravés » (10 m, 20 m pour un fleuve : sans effet en montagne, décisif en plaine) ; comblement des cuvettes (priority-flood) ; directions D8. Le cadre calculé (29,3–33,5° N ; 33,7–36,05° E) est plus large que la zone : on suit l'eau jusqu'à אל-עריש, au Liban, au Yarmouk. Un trajet qui touche le bord du cadre est « יוצא מגבולות המפה » : on ne devine jamais la mer.
- **Zone couverte** : la règle du projet (`tools/geo-zone.mjs`, non modifié) — zone « Israël » d'OSM + cadres Judée-Samarie et Golan, moins Jordanie, Liban et Gaza.
- **Robot** `rain.yml` + `tools/build-rain.mjs` (le 3 du mois, quand ses outils changent, ou à la main) : 435 tuiles de relief, cours d'eau par Overpass, calcul, tests, contrôle, puis commit de `public/rain/rain.json`. Il s'arrête sans rien publier si un des 8 repères de relief est faux (ים המלח, הכנרת, ירושלים, הר מירון…) ou si une sentinelle échoue.
- **Contrôle** : `auditRain` dans `tools/audit-map.mjs` (`--layer=rain`), règles dans `tools/audit-rules.json` → `rain` : 17 gouttes sentinelles (תל אביב, חיפה, עין כרם, באר שבע, אריאל → הים התיכון ; הר הבית, מעלה אדומים, יריחו, עין גדי, מצדה, קצרין, צפת, בית שאן, עין יהב → ים המלח ; טבריה et קריית שמונה → ים המלח par le ירדן ; אילת → ים סוף), points dans / hors zone (עזה, צור, אירביד, עקבה, אל-עריש dehors), parts par mer, noms en hébreu seulement, poids, régression. Détail : `docs/controle-carte.md`.
- **Premier calcul (robot, 2026-12-07)** : 24 785 tracés OSM dont 3 853 nommés en hébreu → 905 נחלים nommés ; zone 28 337 km² : הים התיכון 48,7 %, ים המלח 48,3 %, ים סוף 2,5 %, sortie du cadre 0,4 % (nord-est du Hermon, vers la Syrie) ; ligne de partage 641 km ; **fichier 1,47 Mo, 190 Ko compressé** (plafond du contrôle : 700 Ko). Relus à la main sur une soixantaine de points : ניצנה → נחל ניצנה → הים התיכון (par le Sinaï), מצפה רמון → נחל רמון ← נחל נקרות ← נחל הערבה, קצרין → נחל משושים ← הירדן, חברון → נחל חברון ← נחל באר שבע ← נחל הבשור, שכם → נחל אלכסנדר, מג׳דל שמס → נחל סער… cohérents avec la carte.
- **Tests** : `tests/rain.test.mjs` (12 tests : pente, cuvette, crête entre deux mers, trois mers, sortie du cadre, plaine gravée, lac qui se déverse par un fleuve, lecture PNG, zone, contrôle du contrôle, vrai fichier) ; `tests/map-rain-browser.mjs` (63 contrôles avec les vraies données : le calque s'allume, un toucher dessine le trajet et ouvre la fiche, bonnes mers, lien direct, hors zone, hébreu seulement, pas de débordement à 390 px), ajouté au robot « Contrôle des calques ». `tests/map-layers-browser.mjs` (141 contrôles des autres calques) inchangé et vert. **Testé dans un navigateur (téléphone simulé 390 px, et ordinateur), pas sur un vrai téléphone.** Dans l'environnement de travail le fond de carte OpenStreetMap n'est pas joignable : les couleurs n'ont pas été vues par-dessus le vrai fond de carte.
- SW v156. `npm run test:rain`, `build:rain`, `e2e:rain`.
- ⚠️ **Limites connues** : le bord est du Golan est le cadre du projet (35,92° E), pas la ligne de cessez-le-feu — c'est la règle de zone actuelle, visible ici parce que c'est une surface et non des points ; 3 853 tracés seulement ont un nom hébreu, les autres ne sont pas nommés dans la fiche (jamais de nom arabe ou anglais dans la carte) ; un même fleuve peut apparaître sous deux noms OSM (« נהר הירדן ההיסטורי ← נהר הירדן ») ; près de la ligne de partage et en ville, une case de 280 m peut tomber du mauvais côté.
- ⏳ **À décider par Lionel** : le nom du bouton (« לאן זורם הגשם ») ; les couleurs ; faut-il dessiner aussi tous les נחלים en bleu quand on zoome (les tracés sont déjà dans le fichier) ; faut-il nommer les lacs traversés (הכנרת) dans la fiche.
- **Relancer le robot** : https://github.com/lebrati58/moreh-derech-next/actions/workflows/rain.yml → « Run workflow » (choisir la branche). Ou pousser un changement de `tools/build-rain.mjs`, `tools/rain-model.mjs` ou `public/rain/rain-core.js`.
- À savoir pour la fusion : la PR #142 (`claude/carte-ordinateur`) touche aussi `public/map.html`.
### 2026-12-07 — ✏️ בית שאן et מגידו : 7 textes de fiche corrigés d'après les sources (Claude) — branche `claude/fiches-corrections`
Les deux agents des déroulés avaient signalé 7 textes déjà en fiche que les sources contredisent. Lionel a dit de les corriger.
- `bs_temple` : c'est **Dionysos qui enterre sa nourrice Nysa** (Pline 5.74, dépliant RTG, notice du ministère des Affaires étrangères), et non l'inverse.
- `bs_sigma` : l'odéon est **à l'ouest** de la Sigma (dépliant RTG), pas « dessous ».
- `bs_amphitheater` : le texte ne garde que ce qui est commun aux sources ; gladiateurs ou non, et date de la fin de l'usage (IVe / Ve s.), passent dans un champ `debate` qui cite les trois sources.
- `bs_bridge` : c'est la **rue de la Vallée** (רחוב הגיא) qui mène au pont (dépliant RTG), pas la rue Palladius.
- `mg_stables_n` : nouveau texte (12 écuries, partie sud retirée par la mission de Chicago) ; le champ `dims` qui répétait le chiffre des écuries **sud** est retiré ; le sceau « לשמע עבד ירבעם » passe en débat (Schumacher près du palais sud selon RTG / mission de Chicago près de la porte nord selon le cours).
- `mg_israelite_gate` : le débat cite aussi la datation Jéroboam II du dépliant RTG.
- ⚠️ Piège rencontré : `python3 tools/site3d-data/megiddo.py` **réécrit `site.json` en entier** (via `common.py`) et écrase `periods`, `otherSites`, `vegetation`. Ces clés ont été rétablies ; ne lancer cet outil que vers une copie, puis ne recopier que les fiches.
- Tests : `node --test tests/sites3d.test.mjs` vert ; navigateur `SITES=beitshean,megiddo` vert. **Testé dans un navigateur (téléphone simulé), pas sur un vrai téléphone.**
- Les deux agents ont été arrêtés par la limite d'usage à 20 h (נצרת à peine commencé ; calque 💧 : PR #161 ouverte, **pas encore relue**).

### 2026-12-07 — 🎒 מגידו : les 12 fiches ont leur déroulé « להדרכה במקום » (Claude) — branche `claude/guide-megiddo`
Suite du chantier « tous les sites 3D » (מצדה, puis בית שאן dans la PR #158). Aucun changement du moteur 3D.
- **Fait** : déroulé de guidage en hébreu et en français (4 à 6 étapes minutées, 5 à 12 min) pour les **12 fiches sur 12** : ארמגדון ומגידו בהיסטוריה (introduction, 12 min), המזבח העגול ואזור המקדשים, השער הכנעני, הארמון הכנעני, השער הישראלי, האורוות הדרומיות, האורוות הצפוניות, הארמון הצפוני, הממגורה, מפעל המים (12 min), חומת העיר, הרובע האשורי. Lien direct : `site3d.html?site=megiddo&open=mg_water`.
- **Données** : bloc `GUIDES` à la fin de `tools/site3d-data/megiddo.py`. Dans `public/sites3d/megiddo/site.json`, seules les clés `guide` et `sources` changent (contrôlé : le reste est identique ; le fichier n'a pas été régénéré en entier).
- **Sources lues pendant la session** : trois documents du Drive du cours — le résumé du cours (déjà en fiche), le résumé de la visite guidée (« תל מגידו ») et le **dépliant de רשות הטבע והגנים** (rédigé avec D. Ussishkin et I. Finkelstein). Aucune source web : madainproject.com (déjà citée dans les fiches) n'est pas accessible depuis l'environnement de travail ; rien n'a été écrit d'après elle, sauf ce qui était déjà en fiche.
- **Présenté comme débat (les versions sont citées dans le déroulé)** : date de la porte à six chambres (Salomon selon Yadin / Omrides, IXe s. / Jéroboam II, début du VIIIe s. selon le dépliant RTG) ; écuries ou entrepôts (traces de morsures et trous d'attache selon RTG / objections entendues pendant la visite du cours) ; palais nord (Salomon / Achab) ; « galerie » (Salomon / Achab) ; nombre de couches (plus de vingt villes selon RTG / 40 couches selon le cours) ; qui a trouvé le sceau « לשמע עבד ירבעם » et où (Schumacher, près du palais sud, selon RTG / mission de Chicago, près de la porte nord, selon le cours) ; mode d'emploi du puits du système d'eau.
- **Écartés car les sources se contredisent** : nombre de lettres d'El-Amarna venues de Megiddo (5 / 6 / 7) ; nombre exact de marches du système d'eau (183+80 / 180+80 / 187+77 → « environ 180 et environ 80 ») ; diamètre de l'autel rond (8 m RTG / 8,5 m en fiche → « environ 8 m ») ; prénom d'un directeur de la mission de Chicago et nom de la société allemande de Schumacher ; raison de l'arrêt des fouilles de Chicago ; titre exact d'Allenby (« vicomte » / « lord ») ; « שלמה בנה את חומת מגידו » (formule du cours, non reprise) ; nom de la source du système d'eau donné par le résumé de la visite (manifestement erroné).
- ⚠️ **À trancher par Lionel — textes déjà en fiche (non modifiés)** : (1) `mg_stables_n` attribue la découverte du sceau à la mission de Chicago, près de la porte nord ; le dépliant RTG dit Schumacher, près du palais sud. (2) `mg_stables_n` répète dans `dims` le chiffre des écuries **sud** (« הדרומיות: עד כ-150 סוסים »). (3) `mg_israelite_gate` ne cite que Salomon et les Omrides ; le dépliant RTG donne Jéroboam II.
- **Aucun lieu laissé sans déroulé.** Les lieux du dépliant qui n'ont pas de fiche (הארמון הכנעני הקטן, חדר הקבורה, המבנה המנהלי, בית המגורים, הארמון הדרומי, מאגר המים) n'ont pas été ajoutés : ce serait de nouvelles fiches, à décider avec Lionel. Pas de liste « stations de la classe » (`tour`).
- **Tests** : `node --test tests/sites3d.test.mjs` vert (48/48) ; `tests/sites3d-browser.mjs` avec `SITES=megiddo` vert — nouveau contrôle : les 12 fiches s'ouvrent, bloc `.box.guide` de 4 étapes ou plus, sans mot latin, sans débordement ; déroulé du système d'eau en français ; lien direct `?open=mg_canaanite_gate`. **Testé dans un navigateur (téléphone simulé), pas sur un vrai téléphone.** Cache : `mdl-next-v158-megiddo-guide`.
- **À savoir pour la fusion** : cette PR et la PR #158 (בית שאן) modifient toutes deux la ligne `CACHE` de `public/sw.js` et le haut de ce journal : la seconde fusionnée aura un petit conflit à résoudre (garder les deux entrées, un seul nom de cache).
- **Reste** : déroulés en anglais et en russe ; נצרת, puis les autres sites.

### 2026-12-07 — 🎒 בית שאן : les 21 fiches ont leur déroulé « להדרכה במקום » (Claude) — branche `claude/guide-beitshean`
Suite du chantier « tous les sites 3D » (après מצדה). Aucun changement du moteur 3D.
- **Fait** : déroulé de guidage en hébreu et en français (4 à 6 étapes minutées, 5 à 15 min) pour les **21 fiches sur 21** : התל, בית המושל המצרי, חומת בית שאן ומות שאול, המקדש על ראש התל, תל אצטבא, התיאטרון (15 min), רחוב פלדיוס, רחוב סילבנוס, המקדש הרומי, הנימפאון, האמפיתיאטרון, הגשר, נחל חרוד, בית המרחץ המערבי, החומה הביזנטית, רעש 749, הלטרינה, הסיגמה, בית המרחץ המזרחי, האגורה, המתחם הפולחני. Lien direct : `site3d.html?site=beitshean&open=bs_theater`.
- **Données** : `tools/site3d-data/beitshean_guides.py` (nouveau ; importé par `beitshean.py` et `beitshean_more.py`, car les 21 fiches sont réparties entre ces deux outils). Dans `public/sites3d/beitshean/site.json`, seules les clés `guide` et `sources` changent (contrôlé : le reste est identique). `beitshean_more.py` accepte maintenant un fichier en argument et n'ajoute plus trois fois la même source au temple (doublon retiré de la fiche).
- **Sources lues pendant la session** : les trois documents du Drive du cours (résumé de la sortie, guide « מבית שאן אל סקיטופוליס », dépliant de רשות הטבע והגנים) ; A. Mazar, *Tel Beth-Shean: An Introduction* (Université hébraïque) ; texte du ministère des Affaires étrangères repris par la Jewish Virtual Library ; Pline l'Ancien, *Histoire naturelle* 5.74 ; page du projet de fouilles germano-israélien de Tel Iztabba (Münster / Tel-Aviv). Les pages web ont été lues par l'outil de lecture, qui en rend un résumé : les chiffres utilisés ont été redemandés une seconde fois, mot pour mot.
- **Sources inaccessibles depuis l'environnement de travail** (refus du proxy ou de l'outil) : parks.org.il (la page du gan ; le même dépliant a été lu sur le Drive et sur static.parks.org.il), madainproject.com, followinghadrianphotography.com, embassies.gov.il, he.wikisource.org. Rien n'a été écrit d'après elles ; les faits déjà en fiche qui en viennent n'ont pas été revérifiés.
- **Présenté comme débat (les deux versions sont citées dans le déroulé)** : nombre de places du théâtre (≈ 7 000 ; 6 000 à 7 500 ailleurs) ; places de l'amphithéâtre (≈ 6 000 ; 5 000 à 7 000 ; estimation bien plus haute) ; gladiateurs ou non à l'amphithéâtre (cours / RTG) ; fin de l'amphithéâtre (Ve s. selon RTG, spectacles interdits dès le IVe selon le MAE) ; date du temple du sommet du tell (romain selon RTG, IIIe s. av. J.-C. selon la source déjà en fiche) ; origine du nom « Scythopolis » (3 explications) ; sens de « שביעית » dans « רעש שביעית ».
- **Écartés car les sources se contredisent** : population à l'apogée (30 000–40 000 RTG, ≈ 40 000 MAE, ≈ 50 000 guide du cours) ; année du massacre des Juifs de la ville (66 RTG / 67 guide du cours) ; dimensions de la résidence du gouverneur égyptien (23 × 22 m MAE et fiche / 20 m de côté Mazar) ; nombre d'arches du pont (3 voûtes RTG / 2 arches sur 3 piles MAE) ; hauteur du podium du temple (20 m MAE, contre ≈ 15 m de hauteur totale RTG) ; ce qui reste du temple (fondations RTG / façade MAE) ; liste des villes détruites en 749 (סוסיא ou סוסיתא) ; étendue des couches du tell (jusqu'à l'époque perse / jusqu'au Moyen Âge) ; noms des portes de l'inscription de Rehov autres que « פילי דה קמפון » ; jour de la semaine du séisme.
- ⚠️ **À trancher par Lionel — textes déjà en fiche que les sources contredisent (non modifiés)** : (1) `bs_temple` dit que la nourrice Nysa « a enterré ou élevé » Dionysos (guide du cours) ; Pline, le dépliant RTG et le MAE disent l'inverse : **Dionysos y a enterré sa nourrice Nysa**. Le déroulé donne la version de Pline et signale l'écart. (2) `bs_sigma` dit « מתחת לסיגמה שרידי אודאון » ; le dépliant RTG écrit « ממערב לסיגמה ». (3) `bs_amphitheater` dit « converti pour les gladiateurs, abandonné dans la seconde moitié du IVe s. » ; le dépliant RTG dit « converti dans la seconde moitié du IVe s., plus de gladiateurs à cette époque, abandonné au Ve s. ». (4) `bs_bridge` fait arriver la rue Palladius au pont ; le dépliant RTG parle de la rue de la Vallée (רחוב הגיא).
- **Aucun lieu laissé sans déroulé.** Les fiches minces (הגשר, האגורה, בית המרחץ המזרחי, המתחם הפולחני) ont un déroulé court (5 min, 4 étapes), limité à ce que disent les sources. Pas de liste « stations de la classe » (`tour`) : il n'y a pas de tableau du cours pour בית שאן.
- **Tests** : `node --test tests/sites3d.test.mjs` vert (48/48) ; `tests/sites3d-browser.mjs` avec `SITES=beitshean` vert — nouveau contrôle : les 21 fiches s'ouvrent, bloc `.box.guide` de 4 étapes ou plus, sans mot latin, sans débordement ; déroulé du théâtre en français ; lien direct `?open=bs_sigma`. **Testé dans un navigateur (téléphone simulé), pas sur un vrai téléphone.** Cache : `mdl-next-v157-beitshean-guide`.
- **Reste** : déroulés en anglais et en russe ; מגידו (branche `claude/guide-megiddo`), puis les autres sites.
### 2026-12-07 — 🗺️ Carte : aucun mot en arabe, tous les noms en hébreu (Claude) — branche `claude/carte-hebreu`
Demande de Lionel : « il est interdit qu'il y ait de l'arabe sur la carte, même pour les villes palestiniennes » — « en hébreu c'est mieux ».
- **Cause** : les tuiles OpenStreetMap standard écrivent chaque nom dans la langue locale (arabe à חברון, יטא, דורא…). On ne peut pas changer la langue d'une image.
- **Solution** : `public/he-labels.js` = fond **sans aucun nom** (CARTO « voyager_nolabels », données OpenStreetMap, gratuit, sans clé) + noms de lieux **en hébreu seulement**, écrits par la page. Branché sur `map.html`, `parcours`, `hadracha`, `mamilla`, `rtg-sites` (+ `-before`) ; ירושלים 3D prend le même fond sans noms pour sa carte drapée.
- **Données** : robot `labels.yml` → `tools/build-labels.mjs` → `public/labels/labels.json` (4 090 noms : `name:he` d'OpenStreetMap 3 974, libellé hébreu de Wikidata 117). **Aucune translittération par le robot** : un lieu sans nom hébreu connu n'est pas écrit (820 petits lieux, dont 19 villes, toutes en Jordanie ou au Liban). Pour en ajouter un à la main, avec sa source : `tools/labels-names.json`.
- **Affichage** : pays (zoom 5–7), grandes villes dès 7, villes 8, petites villes 10, villages 12, quartiers 14 ; un nom qui en recouvrirait un autre est laissé de côté ; les pins restent au-dessus des noms.
- ⚠️ **Perdu, à savoir** : les **noms de rues** (zoom fort) ne sont plus écrits, ni les noms de parcs, wadis, sommets : le fond n'a plus aucun texte. Les remettre en hébreu = passer à une carte vectorielle (chantier à part, à décider).
- ⚠️ **Reste** : la carte 3D de `exam` (MapLibre + OpenFreeMap « liberty ») écrit encore les noms locaux ; non touchée ici (il faut le module d'écriture de droite à gauche pour l'hébreu, à tester avec le réseau).
- **Tests** : `tests/labels.test.mjs` (plus de tuile OSM standard, hébreu seulement dans labels.json, grandes villes présentes) ; navigateur (téléphone simulé) : noms hébreux affichés sur les 5 pages, 0 nom hors hébreu, `e2e:map` vert. **Le vrai fond CARTO n'a pas pu être vu ici (pas d'accès réseau aux tuiles) : aspect jour / nuit à regarder sur un vrai téléphone.**

### 2026-12-07 — 🎒 מצדה : les 14 stations de la classe ont leur déroulé (Claude) — branche `claude/masada-stations`
Suite de la PR #154 (fusionnée, en ligne). Demande élargie par Lionel le même jour : **« la même chose pour tous les sites 3D de la carte, sauf Jérusalem et Césarée »**.
- **מצדה** : déroulé « להדרכה במקום » (hébreu + français, étapes minutées = durée du tableau du cours) pour הסוללה, מערכת המים, הכנסייה הביזנטית, הארמון המערבי, הקולומבריום, החומה, המקוואות, המחסנים, בית המרחץ, הארמון הצפוני, הדייק ומחנות המצור. Deux fiches de contexte nouvelles, sans objet dans la scène : `masada_history` (רקע היסטורי) et `masada_geology` (רקע גיאולוגי) — champ `context: true`, la fiche n'affiche alors ni période ni niveau de certitude.
- **Sources** : livret BAS du Drive du cours (Netzer, Gill, Magness, Ben-Yehuda), Josèphe, WiBiLex, Jewish Virtual Library (texte du ministère des Affaires étrangères), BYU Studies (מקוואות), résumé de l'étude sur l'« אוצר ». Ce qui est une hypothèse d'auteur est dit comme tel. **Écartés car les sources se contredisent** : longueur de la muraille (1 300 / 1 400 m → on garde le chiffre déjà en fiche, sans en ajouter), nombre de magasins (12 / 18).
- **Reste « בהכנה »** : הבור הדרומי — aucune source sûre trouvée ; ne rien écrire tant qu'il n'y en a pas.
- **Tests** : total des minutes de chaque déroulé = durée de la station ; hébreu sans mot d'une autre langue ; chaque station ouvre sa fiche (navigateur). **Testé dans un navigateur (téléphone simulé), pas sur un vrai téléphone.**
- **Lien direct vers une fiche** : `site3d.html?site=<site>&open=<id>` ouvre la fiche et se place à une époque où le lieu existe (Lionel ne trouvait pas la synagogue : la page était restée sur l'époque d'Hérode). Exemple : `?site=masada&open=masada_synagogue`.
- ⚠️ **À trancher par Lionel** : sous le titre d'une fiche en hébreu, le moteur 3D affiche depuis toujours le nom en français (`altname`), sur les 23 sites. C'est contraire à « une seule langue par écran » ; non retiré sans son accord.
- **Chantier « tous les sites 3D »** : 21 sites restants (≈ 164 fiches), un site par PR. Ordre prévu : בית שאן, מגידו, נצרת, puis les autres.

### 2026-12-07 — 🎒 מצדה : guide de la classe, étape 1 = בית הכנסת (Claude) — branche `claude/masada-guide`
Demande de Lionel : toute la classe guide à מצדה le 31.12.2026 (lui : בית הכנסת, 15 min) ; « refais chaque endroit en ultra précis, sois guide ».
- **Moteur** (`public/sites3d/app.js`, `models.js`) : nouvelle forme `synagogue` (salle à ciel ouvert, 4 gradins de bancs enduits, 2 rangées de colonnes, pièce du fond — nombre de colonnes et taille de la pièce **schématiques**, c'est écrit dans la fiche) ; bloc « 🎒 להדרכה במקום » dans une fiche quand elle a un `guide` dans la langue affichée ; liste « תחנות ההדרכה של הכיתה » (champ `tour` du site) en tête de la liste 📋.
- **Données** (`tools/site3d-data/masada.py` → `public/sites3d/masada/site.json`, seule la fiche de la synagogue et `tour` sont remplacés) : fiche בית הכנסת réécrite (fonction, dimensions, vestiges, événements, débat) et déroulé en 6 étapes = 15 min, en hébreu et en français. Sources : BYU Studies, BAS Library (plan et bancs), livret BAS du Drive du cours, COJS, HolyLandPhotos, Madain Project, Matassa (SBL 2018). **Orientation vers Jérusalem et usage avant la révolte : les sources se contredisent → présentés comme débat, pas comme fait.** Écartés faute de source sûre : le chapitre d'Ézéchiel, le nombre exact de colonnes.
- **Stations** : les 15 du tableau du cours (`הדרכות מצדה`), avec les durées, **sans les noms des élèves**. 12 pointent vers une fiche ; 3 sont « בהכנה » (רקע היסטורי, רקע גיאולוגי, הבור הדרומי).
- **Tests** : `tests/sites3d.test.mjs` (déroulé, stations) et `tests/sites3d-browser.mjs` (synagogue placée, 6 étapes, tout en hébreu, 15 stations) — **testé dans un navigateur (téléphone simulé), pas sur un vrai téléphone**.
- **Reste à faire** : le même travail (fiche précise + déroulé) pour les 14 autres stations ; les 3 stations sans fiche ; déroulé en anglais et en russe.

### 2026-12-03 — 🔊 Lecture à voix haute partout (Claude) — branche `claude/voix-partout`
Demande de Lionel : « je veux que ça soit écoutable partout, pour les malvoyants ». ElevenReader ne lit pas l'hébreu (32 langues, pas l'hébreu) et ne se branche pas dans un site : on utilise la voix du téléphone (gratuit, rien n'est envoyé).
- `public/comfort.js` : le bouton **🔊 est maintenant sur toutes les pages élèves**, mode Confort allumé ou non. Il lit la question affichée s'il y en a une, sinon **toute la page, ou la fiche / fenêtre ouverte** (titres et textes ; pas les boutons, ni les menus, ni les lignes faites seulement de liens externes). Une page faite seulement de boutons : il lit leurs noms. Second appui = arrêt. Phrases courtes (certains téléphones coupent une lecture trop longue), chaque phrase avec la voix de sa langue.
- Nouvelle portée `data-scope="read"` pour les 23 pages qui n'avaient pas le mode Confort (carte, 3D, רט״ג, guide, communauté…) : seulement le bouton 🔊, **sans** gros caractères ni contraste (ces pages ne sont pas prévues pour le zoom). Les 5 pages d'équipe n'ont pas le bouton : `admin`, `moderation`, `inbox`, `rtg-preview`, `rtg-sites-before`.
- Le bouton ne cache aucune commande fixe : il monte d'un cran quand un autre bouton flottant, une barre ou une fenêtre occupe sa place (sans sauter : il faut deux constats de suite), et les pages qui défilent gagnent 84 px en bas.
- Carte : `window.MDComfortPage` donne le résumé de l'écran (compteur, calques allumés, trois prochaines hiloulot) quand aucune fiche n'est ouverte ; fiche ouverte → la fiche est lue (texte, faits, météo, inscription de l'אנדרטה).
- Message visible (et plus seulement pour les lecteurs d'écran) quand le téléphone n'a pas de voix dans la langue, ou ne sait pas parler.
- Contrôle : `tests/voice-browser.mjs` (`npm run e2e:voice`, 457 contrôles sur 42 pages avec un faux moteur vocal), ajouté au robot `map-audit.yml` ; contrôle statique dans `tests/comfort.test.mjs`.
- **Pas vérifié sur un vrai téléphone** : la qualité dépend de la voix hébraïque installée (Android : « Services vocaux de Google » ; iPhone : voix « Carmit »). À écouter par Lionel.
- ⏳ Reste à faire (2ᵉ partie, pas commencée) : compatibilité lecteurs d'écran TalkBack / VoiceOver page par page (noms des boutons, ordre de lecture, annonces à l'ouverture d'une fiche). Option payante ElevenLabs pour une plus belle voix : pas décidée.

### 2026-12-03 — Calque 🎗️ אנדרטאות, bandeau des hiloulot, ordre des calques (Claude)
- **Bandeau 🕯️ dans le calque קברים** (demande de Lionel : « mieux voir quand est la prochaine hiloula et de qui ») : la prochaine en jaune (qui, date hébraïque, jour civil, dans combien de jours), puis les suivantes à faire défiler. Il remplace le petit bouton rond 🕯️. Calculé par le téléphone, donc toujours à jour.
- **Nouveau calque אנדרטאות** (« il y a des andarta sur la route, ajoute des explications ») : `tools/build-memorials.mjs` + robot `memorials.yml` (dimanche, et quand l'outil change). Sources : OpenStreetMap (`historic=memorial` / `monument` avec un nom hébreu, sans bancs ni arbres) et Wikidata (lieux de mémoire ayant un article en hébreu ; les tombes, mausolées et cimetières classés « lieu de mémoire » sont écartés, la liste écartée est dans le journal du robot).
  - Explications, toutes sourcées : inscription relevée sur place (OSM), description OSM, début de l'article Wikipédia du monument, ou de ce qu'il commémore (`subject:wikidata`), faits Wikidata. **Sans source, la fiche dit « אין עדיין הסבר »** : rien n'est écrit à la main.
  - Thème d'après le nom quand il le dit (נופלים ומלחמות, שואה, נפגעי טרור) : la fiche l'indique par « לפי השם ».
  - Contrôle : `auditMemorials` dans `tools/audit-map.mjs`, planchers par région et 10 sentinelles dans `tools/audit-rules.json`, `tests/memorials.test.mjs`, contrôles à l'écran dans `tests/map-layers-browser.mjs`.
- Ordre des calques : תנ״ך · ברית חדשה · קוראן côte à côte.
- **Bouton « 🛣️ 67 » retiré de la barre des calques** (validé par Lionel le 2026-12-03 : « enlève 67 »). Rien d'autre n'est supprimé : מסלול 67 reste dans la liste et la recherche des סיורים, avec ses modes LIVE / solo / simulation ; son tracé n'est dessiné que quand sa fiche est ouverte.
- Fusion de `main` dans la branche (calque 🪨 גיאולוגיה de la PR #144, כנסיית הקבר) : les deux travaux sont gardés, גיאולוגיה est placé après עגלות קפה.
- ⏳ Demandé le 2026-12-02, accord de Lionel le 2026-12-03 (« commence »), sur sa propre branche : lecture à voix haute partout (Mode Confort étendu aux 28 pages qui ne l'ont pas) et compatibilité lecteurs d'écran. ElevenReader ne lit pas l'hébreu.
- Testé en navigateur seulement, pas sur un vrai téléphone.

### 2026-12-02 — Fiches de guide (קברים, מוזיאונים, רחצה, עגלות קפה)
- Chaque lieu a une fiche : photo libre (Wikimedia), texte Wikipédia hébreu, « 🧭 עובדות למורה הדרך » (Wikidata : naissance, décès, fonction, maîtres, élèves, fondation, architecte… ; OpenStreetMap : entrée, accessibilité, toilettes, eau, saison, altitude, adresse, description), « 🌤️ מזג האוויר במקום » en direct (Open-Meteo : air, pluie, lever / coucher du soleil, température de la mer et vagues pour les plages, conseil du jour), « 📍 בסביבה » (lieux des autres calques à moins de 5 km, cliquables), Waze.
- Outils : `tools/osm-facts.mjs`, `tools/fiche-wiki.mjs` (robots de données), `tools/fiche-notes.json` + `.mjs` (notes saisies à la main avec source : température de l'eau, meilleure période, conseil). Tests `tests/fiche.test.mjs` ; contrôle étendu (forme et langue des fiches, compléments qui ne fondent pas, service météo).
- Couverture au 2026-12-02 : קברים 211 / 316 avec Wikipédia ou Wikidata ; רחצה 347 / 1057 (+ 398 descriptions OSM) ; עגלות קפה 0 (rien dans les sources).
- 🟡 Testé en navigateur (81 contrôles), pas sur un vrai téléphone. La météo n'a été vue qu'avec des réponses simulées ; le service réel est vérifié par le robot de contrôle.

### 2026-12-02 — Judée-Samarie dans tous les calques + robots de contrôle
- **Défaut trouvé** : la zone OSM `PS` ne renvoyait rien ; la Judée-Samarie était presque vide (קברים 15, רחצה 6, מוזיאונים 10). Corrigé : `tools/geo-zone.mjs` (zone commune Israël + Judée-Samarie + Golan par coordonnées ; Jordanie et Liban retirés par Overpass ; Gaza retirée). Résultat : קברים 33, רחצה 204, מוזיאונים 16 en Judée-Samarie.
- **Robots de contrôle** (détail : `docs/controle-carte.md`) : `tools/audit-map.mjs` + `tools/audit-rules.json` (forme, une seule langue, zone, doublons, couverture par région, sentinelles, régression, hiloulot, horaires) ; `tests/map-layers-browser.mjs` (carte dans un navigateur) ; `tests/map-audit.test.mjs` (zone, données, contrôle du contrôle) ; workflow `map-audit.yml` (dimanche + à chaque changement ; ouvre une issue en cas de défaut ; compare le site en ligne au dépôt).
- **Robots de données** : ne publient qu'après tests + contrôle ; données refusées = anciennes gardées, robot en rouge ; plus patients avec les serveurs Overpass saturés.
- **קברים, défauts révélés par le contrôle** : 11 « tombes » étaient des arrêts de bus ou des rues (ex. קבר רבי עקיבא = arrêt de bus ; la vraie tombe est maintenant sur la carte) ; un lieu à Gaza ; doublons (קבר דוד ×3, קבר רחל ×2…) ; noms non hébreux ; hiloula de רחל perdue quand son id a changé (les tables retrouvent maintenant une tombe par id, Wikidata ou alias). Emplacement approché signalé pour 2 tombes connues seulement par un arrêt de bus (`tools/graves-stops.json`).
- Écartés faute de nom hébreu : 10 tombes, 63 musées, 68 lieux de baignade (noms arabes ou anglais seulement). À traduire à la main si on veut les afficher.
- 🟡 Testé en navigateur (62 contrôles), pas sur un vrai téléphone.


### 2026-12-03 — 🪨 Carte : calque גיאולוגיה, d'après le cours (Claude)
- Demande de Lionel : ajouter un filtre géologie comme l'appli Geoformation (https://yoavnegev.github.io/geoformation/), puis « en plus simple, juste avec ce qu'on a dans le Drive ». La carte géologique du GSI (polygones) n'est donc **pas** reprise.
- `content/geology/places.src.json` : 39 lieux cités dans le document du cours « גאולוגיה וגאומורפולוגיה של ארץ ישראל » (מוטי זיק, résumé d'אפרת נקש), avec pour chacun les phrases du cours et le lien Drive. 7 types : געש וסלעים מגמתיים, סלעי משקע, סלעים מותמרים, קימוט ושבירה, קארסט, קרקע, מישור החוף. Judée-Samarie et Golan compris (הרי יהודה, הרי שומרון, מדבר יהודה, בקעת הירדן, רמת הגולן…).
- `tools/build-geology.mjs` + robot `geology.yml` : coordonnées lues sur Wikipédia en hébreu (jamais à la main) → `public/geology/geology.json`. Un lieu sans coordonnées n'est pas placé et apparaît dans `unplaced`.
- `map.html` : bouton 🪨 גיאולוגיה, barre de filtre par type, fiche « 📚 מה לומדים בקורס » + lien vers le document du Drive, Wikipédia, navigation. Même mécanisme que רחצה / עגלות קפה. SW v147.
- ✅ `tests/geology.test.mjs` (dans `npm test`). ✅ Testé en navigateur, téléphone 390×844 et ordinateur, **avec des coordonnées d'essai** (Wikipédia n'est pas joignable d'ici) : bouton, 7 filtres, fiche, lien Drive, aucun débordement, aucune erreur. 🟡 Pas vu sur un vrai téléphone.
- Résultat du robot : **34 lieux placés sur 39**. Non placés faute de coordonnées sur Wikipédia : נחל ארדון, בקעת באר שבע, נחל פרצים, רמת דלתון, נחל סער (⏳ trouver un article avec coordonnées). « תל חזקה » est placé sur l'article « הר חוזק » (redirection de Wikipédia).
- ⚠️ Limites : un seul point par lieu, même pour une région entière (הרי יהודה…). Un seul document du Drive est exploité pour l'instant ; les autres cours de géologie (leçons 10–13, סיור כרמל) restent à ajouter.

### 2026-12-02 — 💻 Version ordinateur : installeur Windows (.exe) (Claude)
- Demande de Lionel : avoir le jeu sur ordinateur « en .exe ».
- `desktop/` (Electron) : `main.js` ouvre le site publié (GitHub Pages) dans sa propre fenêtre → toujours à jour, rien à refaire à chaque changement du jeu. Sans Internet, chaque fichier est servi depuis la copie de `public/` embarquée dans l'installeur, **sous la même adresse** : la progression reste la même en ligne et hors ligne. Liens externes (Drive, WhatsApp…) ouverts dans le navigateur de l'ordinateur. F11 plein écran, F5 recharger.
- Robot `desktop.yml` (Windows) : construit `MorehDerechNEXT-Setup.exe` ; sur `main`, chaque dimanche et à la demande, il le publie dans la release « desktop ». Lien fixe : https://github.com/lebrati58/moreh-derech-next/releases/download/desktop/MorehDerechNEXT-Setup.exe
- `install.html` : carte « 🪟 תוכנה ל-Windows » avec le bouton de téléchargement, affichée seulement sur Windows. SW v146.
- ⚠️ L'installeur n'est pas signé : Windows affiche l'écran bleu SmartScreen (« מידע נוסף » → « הפעל בכל זאת »). Une signature coûte un certificat payant.
- 🟡 Testé : la fenêtre Electron sous Linux, sans réseau (accueil, modules JS, JSON et carte servis depuis la copie embarquée). **Pas encore lancé sur un vrai Windows.** Micro et GPS non vérifiés dans la fenêtre ordinateur.
### 2026-12-02 — ⛪ כנסיית הקבר : vrais murs tirés du plan, niveaux, escaliers, rendu (Claude)
- Demande de Lionel : « pourquoi il n'y a pas les escaliers », puis « la vision 3D au maximum de la précision et du rendu ».
- **Murs réels** : `tools/sepulchre-walls.py` (Python + OpenCV, à lancer à la main) lit `content/sepulchre/plan-1863-2048.jpg`, aplatit le fond du papier, classe chaque pixel par couleur d'encre et écrit `public/sepulchre/walls.json` (≈ 470 polygones avec trous, 142 Ko). La scène extrude ces polygones : les blocs approximatifs ont disparu, on voit chaque mur, pilier et abside du plan, coloré par détenteur. Le noir (rotonde, édicule, parvis) = parties communes ; les lettres sont écartées par forme.
- **Niveaux** : la chapelle d'Hélène est creusée à 747 m et celle de l'Invention de la Croix à 744 m, contre 752,40 m dans la rotonde (altitudes imprimées sur le plan). Le sol du plan est percé et recollé au fond.
- **Escaliers** : deux volées modelées là où le plan les dessine (vers Hélène, puis vers la Croix). Le nombre de marches est calculé (18 cm par marche), pas relevé.
- **Rendu** : ombres portées douces, ton ACES, ciel en dégradé, coupole de la rotonde ouverte au sommet et translucide. Bouton 🪨 pour voir tout en pierre. Rendu allégé automatique si l'appareil est lent (`?lite=1` pour le forcer, utilisé par les tests ; `?hq=1` pour l'interdire).
- Les zones sont maintenant un voile coloré au sol (toucher, filtre, jeu). Pendant le jeu, les murs passent en pierre pour ne pas donner la réponse.
- ⚠️ Approximatif et dit dans ℹ️ : l'échelle (14,8 px/m, calée sur le diamètre de la rotonde, ~20,5 m, valeur non tirée du plan), la hauteur des murs (4,5 m partout) et de la coupole. L'encre des Coptes et celle des Éthiopiens sont proches : départagées par vote local. L'église luthérienne et la chapelle des Jacobites sont attribuées par emplacement. Le plan porte une église luthérienne et un terrain russe : il est sans doute postérieur à 1863, date donnée par Wikimedia Commons.
- Tests : `tests/sepulchre.test.mjs` (8 tests), `npm run e2e:sepulchre` (15 vérifications, rendu allégé). SW v145.
- 🟡 Testé en navigateur (rendu logiciel), pas sur un vrai téléphone : la fluidité réelle sur mobile reste à vérifier.

### 2026-12-02 — ⛪ כנסיית הקבר בתלת-ממד : visite, jeu, atelier de tracé (Claude)
- Demande de Lionel : intégrer son « atelier cartographique » du Saint-Sépulcre comme jeu 3D, puis utiliser le plan de Wikimedia Commons : [Grabeskirche Plan 1863](https://commons.wikimedia.org/wiki/File:Grabeskirche_Plan_1863.jpg) (Conrad Schick, 1863, domaine public).
- `sepulchre3d.html` + `sepulchre/{sep-core.js, sep-app.js, zones.json, plan-1863.jpg}`. Le plan est le sol de la scène three.js ; 17 zones en prismes colorés, 9 détenteurs (Grecs, Latins, Arméniens, Coptes, Éthiopiens, Russes, Jacobites, biens musulmans, propriété allemande) + les parties communes.
- Robot `sepulchre-plan.yml` : télécharge le plan depuis Commons (inaccessible depuis l'environnement de travail), le réduit à 1600 px et l'ajoute à la branche.
- 🧭 סיור : toucher une zone ouvre sa fiche (détenteur, légende imprimée, faits du cours avec lien Drive). Filtre par communauté, vue de dessus, étiquettes.
- 🎮 משחק : 8 manches alternées « איפה זה? » et « של מי זה? » (4 choix). Record gardé sur le téléphone.
- ✏️ סדנה : l'atelier de Lionel porté en hébreu (tracer une parcelle, export / import JSON, 3 repères + export GeoJSON affine). Les tracés restent sur l'appareil, marqués « לא מאומת », et entrent dans la visite et le jeu.
- ⚠️ Le scan de Commons n'a pas de légende : la correspondance couleur → communauté vient de la légende visible sur la photo du même plan fournie par Lionel, recoupée avec les mentions imprimées (« Jacobites », « Franciscan Convent », « Lutheran Church »…). Les contours sont tracés à la main par Claude. Chaque fiche l'annonce comme non vérifié ; le plan date de 1863 et ne décrit pas forcément la situation actuelle. Hauteurs 3D symboliques. Les noms « המתחם הקופטי / האתיופי / הרוסי » sont déduits de la couleur, pas d'une mention imprimée. Laissés de côté : chapelle Saint-Jacques à l'est du parvis (couleur ambiguë), couvent Saint-Charalampos, Maghsan el-Belik.
- Faits de cours repris sans rien ajouter (rotonde et édicule, Hélène, parvis, cour couverte par les croisés) : source « סיור כנסיות ».
- Accueil : carte « כנסיית הקבר בתלת-ממד » sous Jérusalem 3D (4 langues, tous les modes). SW v144. `tests/sepulchre.test.mjs` (6 tests), `npm run e2e:sepulchre` (15 vérifications, S24 + ordinateur).
- 🟡 Testé en navigateur (360×780 + 1280×800), pas sur un vrai téléphone.
### 2026-12-07 — Calque 🏺 עתיקות (Claude) — branche `claude/atiqot`
Lionel : « רשות העתיקות, il y a une carte des fouilles ? » puis « rajoute un filtre à la carte ».
- **Les données de רשות העתיקות ne sont pas copiées** : le site des rapports de fouille (חדשות ארכיאולוגיות, hadashot.iaa.org.il) refuse les robots, et la réutilisation de la carte du סקר הארכיאולוגי n'est pas établie. Le calque vient donc de sources ouvertes, et **chaque fiche renvoie par un lien** vers חדשות ארכיאולוגיות et הסקר הארכיאולוגי של ישראל.
- `tools/build-antiq.mjs` + robot `antiq.yml` (dimanche, et quand l'outil change) : OpenStreetMap (`historic=archaeological_site` avec un nom hébreu) et Wikidata (sites archéologiques ayant un article en hébreu). 1 144 sites, dont 261 en Judée-Samarie et 50 au Golan ; 745 avec une explication (début d'article Wikipédia ou description OpenStreetMap).
- Nature : d'après l'étiquette OpenStreetMap, sinon d'après le nom (« לפי השם » sur la fiche), sinon d'après la nature Wikidata. Onze filtres : תלים, ערים, מבצרים, בתי כנסת וכנסיות, חורבות, קברים, מערות, מים, גתות, דרכים, אחרים. Période affichée seulement quand OpenStreetMap la donne (94 sites).
- Wikidata : le cadre déborde sur la Jordanie, le Liban, la Syrie et l'Égypte → on lit le pays (P17) et la position ; 41 sites écartés (פטרה, צור, חשבון…), liste dans le journal du robot. Le contrôle refuse tout site à l'est de la frontière.
- Contrôle : `auditAntiq`, planchers par région et 14 sentinelles (מגידו, חצור, לכיש, הרודיון, מצדה, קומראן…), `tests/antiq.test.mjs`, contrôles à l'écran. Le contrôle à l'écran tolère maintenant les chiffres romains des périodes (« IIIB »).
- Limites : 354 sites sans nature reconnue (« אתרים אחרים ») ; 218 sites OpenStreetMap sans nom hébreu ne sont pas montrés ; un même lieu peut apparaître deux fois sous deux noms (« תל מגידו » et « גן לאומי תל מגידו »). Testé en navigateur seulement.

### 2026-12-06 — ♨️ Sources chaudes : עין ג'ונס et עין אל-מקלה (Claude) — branche `claude/eaux-chaudes-golan`
Lionel a envoyé une liste de 7 points d'eau chaude (capture Instagram @israelin360) : « sûr qu'il y a tout ? ». Vérification sur la version en ligne : 4 avaient déjà leur fiche ♨️ (מאגר עורבים, מאגר בנטל, גב גבר, חמת טבריה) ; 2 étaient sur la carte comme sources ordinaires, sans mention d'eau chaude ; 1 n'a pas de point à elle.
- Ajoutés dans `content/swim-hot.json`, rattachés à leur point OpenStreetMap : **עין ג'ונס (עין א-ריח)**, avec l'avertissement « fermé pour travaux depuis le 31.8.2026 », et **עין אל-מקלה (״המחבת״)**, 52°, marquée « pas un lieu de baignade ». Chaque fait vient des sources listées dans la fiche (למטייל, מאקו, חדשות 12, ישראל היום, המכלול). 14 fiches chaudes.
- `tools/swim-hot.mjs` : `"bath": 0` dans une fiche = on ne s'y baigne pas ; le lieu reste sur la carte pour le guide.
- **Pas ajouté : « הנחל החם » au sud de עינות קדם.** Seule source : la publication Instagram, pour un accès à pied dans une zone de dolines. La carte a déjà עינות קדם avec sa fiche et l'avertissement. À ajouter seulement avec une source publiée.
- Les détails pratiques de la publication non confirmés ailleurs (horaires du tuyau de מאגר בנטל, date de réouverture de עין ג'ונס) ne sont pas repris.

### 2026-12-03 — Carte : ♨️ sources chaudes dans le calque רחצה (Claude)
- Demande de Lionel (capture d'un post Facebook « מעיינות חמים ») : ajouter ces lieux avec la mention « chaud ».
- `content/swim-hot.json` : 12 fiches écrites à la main (מאגר בנטל, מאגר עורבים, עין גופרה, גן לאומי חמת טבריה, חמי טבריה, חמת גדר, חמי געש, גן השלושה, נחל הקיבוצים, גב גבר, עינות קדם, חמאם צאלים). Chaque fait vient d'une source listée dans la fiche. Le post Facebook n'est pas une source : il a seulement donné la liste.
- `tools/swim-hot.mjs` fusionne les fiches dans `swim.json` ; `build-swim.mjs` l'appelle, donc la mention survit à la régénération du dimanche. Le robot précise les positions marquées `approx` avec Nominatim (inaccessible depuis l'environnement de travail).
- `map.html` : repère et pastille ♨️, « מים חמים » (chaud) ou « מים חמימים » (tiède, température constante), bouton de filtre « ♨️ רק מים חמים », recherche « חם ». Fiche de guide : טמפרטורה, מקור המים, זהירות, מתי לבוא, כניסה ושעות, איך מגיעים, טוב לדעת למדריך, מקורות. SW v149. Refait par-dessus la PR #139 (nouveau `build-swim.mjs` et fiches de guide), sans rien y changer d'autre.
- ⚠️ Écarts avec le post, tranchés par les sources : נחל הקיבוצים est à 24° (pas 28°) ; חמאם צאלים est un spa payant du kibboutz (37°), pas une source libre ; prix de גן השלושה non affiché (39, 40 ou 46 ₪ selon la source) ; גב גבר : « חמימים » sans chiffre. מאגר בנטל et עינות קדם portent un avertissement (noyade ; בולענים).
- Positions : 6 précisées par le robot (Nominatim) et recopiées dans `content/swim-hot.json`. ⚠️ נחל הקיבוצים et עינות קדם restent approximatives (OSM ne donne que le milieu du cours d'eau) ; leur fiche l'indique (« המיקום על המפה משוער »).
- Suite (même jour) : le robot « Contrôle des calques » a refusé la fiche de גן השלושה (pas les rubriques communes, mot latin « mako »). Les fiches chaudes passent maintenant par la fiche de guide commune (עובדות למורה הדרך, נקודת ציון, ניווט, בסביבה) et les noms de sources sont en hébreu. SW v150. `map-layers-browser.mjs` et `audit-map.mjs` : aucun défaut en local.
- `tests/swim.test.mjs` : +1 test. 🟡 Testé en navigateur (360×780 + 1280×800), pas sur un vrai téléphone.

### 2026-12-01 — Carte : calques 🏊 רחצה et ☕ עגלות קפה
- `tools/build-swim.mjs` (robot swim.yml) : plages, lieux de baignade, toutes les sources nommées, גבים et bassins naturels, piscines publiques, parcs aquatiques (OSM). Filtre : ים, כנרת, ים המלח, מעיינות וגבים, בריכות. Fiche : מציל (חוף מוכרז), baignade confirmée ou non pour les sources, payant, רחצה נפרדת.
- `tools/build-coffee.mjs` (robot coffee.yml) : cafés ambulants OSM (street_vendor, kiosque, nom « עגלת קפה »…). Seulement ~19 dans OSM.
- Code commun « calques simples » (POI) dans map.html. Robots chaque dimanche.
- 🟡 Testé en navigateur, pas sur un vrai téléphone.

### 2026-12-01 — Carte allégée
- Groupes de repères : plus de pastille de symboles (trop chargé) ; l'anneau aux couleurs des religions/types reste.
- « ההילולא הקרובה » : bouton rond 🕯️ dans la colonne de droite (pastille = jours restants), à la place de la longue puce dans la barre.

### 2026-12-01 — 🫘 טיול בארץ v2 : graphismes + site séparé (Claude)
- Graphismes : camembert façon Trivial Pursuit pour chaque joueur (6 parts qui se colorent avec les ⭐), carte avec mer, vagues, כנרת et ים המלח, dégradé du Galil vert au Negev désert, route en pointillés sur un chemin clair, תחנות מפתח en forme d'étoile, Jérusalem dorée avec halo.
- Pions = épingles de couleur (une couleur par joueur) qui avancent case par case ; dé avec de vrais points ; carte-question aux couleurs de la catégorie (réponses א ב ג ד) ; « +1 🫘 » qui s'envole, confettis pour une ⭐ et pour la victoire. Animations coupées si le téléphone demande moins de mouvement.
- Site séparé : `sites/tiyul/` (build.mjs copie le jeu et la banque depuis `public/`, source unique). Projet Vercel **tiyul-baarets**, Root Directory `sites/tiyul`. Icônes et manifeste propres (installable comme une appli).
- SW v141, fichiers en ?v=2. `tests/tiyul.test.mjs` : 7 tests. 🟡 Testé en navigateur (360×780), pas sur un vrai téléphone.

### 2026-12-01 — 🫘 טיול בארץ : jeu de plateau façon Trivial Pursuit / Tiyoul (Claude)
- Demande de Lionel : un jeu « comme tiyoul.fr » (plateau sur la carte d’Israël, pois chiches, victoire à Jérusalem), mais façon Trivial Pursuit avec les questions du jeu.
- `tiyul.html` + `tiyul/{tiyul-core.js, tiyul-app.js, tiyul.css}`. 2 à 6 joueurs sur un seul téléphone. Boucle de 34 sites réels (de Tel Dan à Eilat), Jérusalem au centre, reliée par 2 שערים (יריחו, שער הגיא).
- 6 catégories en couleur (comme les camemberts) : טבע וגאוגרפיה, פרהיסטוריה וכנען, מקרא ובית ראשון, בית שני (+ architecture), ביזנטים וימי הביניים, דתות, עדות ומורשת. Cases spéciales : ⭐ תחנת מפתח (question plus dure, 2 🫘 + l’étoile de la catégorie), 🧭 שאלת סיור (questions des 22 סיורים, 2 🫘), 🎲 עוד הטלה.
- Bonne réponse = 🫘 + on rejoue (3 tours de suite au plus). Avec assez de 🫘 et de ⭐ (קצר 8/2, בינוני 14/4, ארוך 20/6), on entre à Jérusalem par un שער : les autres choisissent la catégorie de la question finale (niveau 3).
- Questions : la banque d’אלוף הקורס (`MDCampus.buildBank`), donc uniquement des questions déjà sourcées (Drive / סיורים), avec le lien « 📄 למסמך בדרייב ». Aucune question nouvelle.
- Options : niveau קל / מעורב / קשה, chrono 30 s facultatif. Partie sauvegardée sur le téléphone (reprise possible).
- Accueil : carte « טיול בארץ » sous אלוף הקורס (4 langues, visible dans tous les modes). SW v140. `tests/tiyul.test.mjs` (6 tests).
- 🟡 Testé en navigateur (S24 360×780 + ordinateur), pas encore sur un vrai téléphone. ⏳ Mode en ligne (chacun sur son téléphone, comme אלוף הקורס) : prochaine étape possible.
### 2026-12-01 — Mise à jour automatique
- Robots `graves.yml` et `museums.yml` : aussi chaque dimanche (cron), puis relance du déploiement Pages quand ils écrivent sur `main` (un push du robot ne le déclenche pas). Sécurité : une liste Overpass incomplète (< 95 % de la précédente) ne remplace jamais les données.
- Calque קברים : bouton « 🕯️ ההילולא הקרובה » (ouvre la tombe) et section « הילולות קרובות » (6 prochaines) dans la liste, calculés à l'ouverture.
- Dates de hiloula : la prochaine date et « בעוד N ימים » sont calculées dans le navigateur à chaque ouverture (calendrier hébreu Intl) — rien à mettre à jour.

### 2026-12-01 — Carte קברים : fiche « מי היה »
- `tools/graves-bio.mjs` (robot graves.yml, après build-graves) : pour chaque tombe juive, description Wikidata + 3 premières phrases de l'article Wikipédia hébreu (CC BY-SA, lien). Personne trouvée par Wikidata (who, P547, P138), l'article de la tombe, le nom (seulement si l'article est sur un humain) ou `tools/graves-bio-alias.json` (à la main). ≈ 175 tombes sur 222.
- Corrigé : « קבר חסן בן עלי » et deux tombes de cheikhs étaient classées juives.
- 🟡 Testé en navigateur, pas sur un vrai téléphone.

### 2026-12-01 — Carte : symboles dans les groupes, horaires lus sur les sites des musées
- Groupes de repères (clusters) des calques קברים et מוזיאונים : anneau aux couleurs des religions/types (proportionnel) + pastille avec les 3 symboles principaux (✡️ ☪️ ✝️…).
- `tools/museums-web.mjs` (robot museums.yml, après build-museums) : lit le site de chaque musée (accueil + pages « שעות / ביקור / hours ») → horaires (JSON-LD schema.org, sinon texte « שעות פתיחה ») et téléphone (lien tel:). Source + date dans la fiche.
- 🟡 Testé en navigateur, pas sur un vrai téléphone.

### 2026-12-01 — Carte : calque 🖼️ מוזיאונים
- `tools/build-museums.mjs` (robot `.github/workflows/museums.yml`) → `public/museums/museums.json` : OpenStreetMap `tourism=museum` + Wikidata (Q33506). Environ 400 musées, uniquement ceux qui ont un nom hébreu. Archives et cinémathèques écartées.
- Filtre par type (היסטוריה ומורשת, ארכאולוגיה, אמנות, צבא וביטחון, שואה, מדע, טבע, ילדים, תחבורה, דת ומקרא, אחר) + bouton « הכול ». Type : OSM `museum=`, sinon Wikidata, sinon déduit du nom (affiché « לפי השם »).
- Fiche : type, ville, liens (site du musée, ויקיפדיה, OSM, ויקינתונים, ניווט). `tests/museums.test.mjs`.
### 2026-12-01 — Carte קברים : modèle Wikipédia + grands d'Israël
- `tools/wiki-kevarim.mjs` (robot graves.yml) lit `תבנית:קברי צדיקים בארץ ישראל` → `public/graves/wiki-template.json`. Les tombes du modèle absentes de la carte sont ajoutées (מערת המכפלה, קבר יוסף, נבי סמואל, אבנר, עתניאל, אלעזר, אלישע). Sans coordonnées, non placées : גבעת פינחס, איתמר, מערת הלל, קבר ראובן (+ אסתר ומרדכי, hors d'Israël).
- Grands d'Israël : personnes inhumées en Israël (Wikidata P119), ≥ 25 Wikipédias, décès depuis 1800 ; placées sur le cimetière (« 📍 מקום הקבורה », pas la tombe exacte). Date hébraïque du décès calculée pour les tombes juives. Exclu : ברוך גולדשטיין.
- 🟡 Testé en navigateur, pas sur un vrai téléphone.

### 2026-12-01 — Carte קברים : hiloula
- Fiche des tombes juives : 🕯️ הילולא (tsadikim) ou יום הפטירה (personnalités), date hébraïque + prochaine date civile **en hébreu** (Intl he-IL, calendrier hébreu du navigateur). Source : `tools/graves-hiloula.json` (39 tombes), appliqué par `build-graves.mjs`. PR #125, #126, puis correctif : une seule langue dans la fiche (plus de ligne française, sous-titre anglais masqué quand le nom hébreu existe).
- 🟡 Testé en navigateur, pas sur un vrai téléphone. À compléter avec hiloulots.com (liste chargée en JavaScript, à lire depuis Chrome).

### 30/11/2026 (soir, 2) — Carte : détails quand on touche un résultat (Claude)
- Demande de Lionel : en touchant un résultat (ex. n° 1), la liste disparaissait et rien ne s'affichait.
- Monument 3D : une fiche s'ouvre (nom, site, époques, texte du monument, bouton « פתיחה בתלת-ממד »), avec un point rouge sur la carte.
- Site d'examen : la fiche habituelle s'ouvre avec, en haut, « 🔎 מה אומר החומר » (les phrases du cours qui contiennent les mots cherchés, les plus pertinentes d'abord).
- Dans les deux cas, bouton « ↩ חזרה לתוצאות » dans l'en-tête de la fiche ; toucher le champ de recherche rouvre aussi la liste. Le texte du repère ne déborde plus de l'écran.
- `e2e:map` : 3 vérifications de plus. Testé en navigateur, pas encore sur un vrai téléphone. SW v125, place-search.js?v=4.

### 30/11/2026 (soir) — Carte : la recherche filtre la carte toute seule + questions (Claude)
- Bug signalé par Lionel : « בית שני בית כנסת ירושלים » affichait le Liban/la Syrie. Cause : en tapant, le filtre texte de la carte zoomait sur les épingles qui contenaient le début (« בית… », dont des lieux du Coran hors d'Israël), puis la phrase complète ne donnait plus aucune épingle, donc la carte restait là.
- Correction : quand la phrase est reconnue (mots-clés ou question), les résultats numérotés s'affichent et la carte va dessus toute seule (0,7 s après la frappe), sans fermer la liste. Le filtre texte ne zoome plus pendant une recherche par mots-clés, ni sous 3 lettres.
- Questions : מתי, מה, מי, איפה, היכן, איזה, אילו, למה, איך, כמה, האם (et where/when/who…, où/quand/qui/quoi…) sont retirés. Une question sans mot-clé reconnu cherche ses mots dans les sites et les faits du cours (« מתי נבנתה קיסריה »). « בקיסריה » trouve « קיסריה ». Pluriels français/anglais reconnus (« mosaïques byzantines »).
- Tests : `e2e:map` vert (3 vérifications de plus, dont la frappe lettre par lettre). Pas encore vérifié sur un vrai téléphone. SW v124, place-search.js?v=3.

### 2026-11-30 (2) — Frise : l'époque musulmane par dynastie ; recherche par mots-clés étendue aux monuments 3D (branche `claude/frise-islam-precise`)
- **Frise de la carte**, ère « אסלאם וצלבנים » découpée selon le tableau du cours (שיעור 32–33, ד״ר אייל מירון), avec années et capitale : הכיבוש המוסלמי · אומיים (דמשק) · עבאסים (בגדד) · פאטימים (קהיר) · סלג׳וקים · צלבנים I · איובים · צלבנים II (עכו) · ממלוכים.
  - Les tranches sans événement (Abbassides, Seldjoukides) affichent « אין עדיין אירוע מתוארך בקורס » : rien n'est inventé.
  - 3 événements sourcés ajoutés : 1009 al-Hakim détruit le Saint-Sépulcre (סיור 18) ; 1070 hôpital de l'ordre de Saint-Jean (שיעור 32) ; 1168 les Hospitaliers bâtissent Belvoir (סיור 19). La frise compte 72 événements.
- **Recherche par mots-clés** (demande de Lionel : « tous les exemples ») :
  - nouvelle source : les monuments des 23 sites 3D (époques du monument, nom, texte ; lien « 🏛️ 3D » sur le repère) ;
  - régions géographiques : ירושלים (20 km), גליל, גולן, נגב, מדבר יהודה ;
  - un site d'examen et un monument 3D au même endroit ne comptent qu'une fois ;
  - « בתי כנסת בית שני » donne 10 lieux (Hérodion, Cité de David, Massada, Gamla, Césarée, Ein Gedi…) et « … ירושלים » donne la Cité de David et l'Hérodion.
  - Bruit connu : un texte qui cite seulement le mot (le mont du Précipice à Nazareth, Kafr Kanna « peut-être une synagogue ») ressort aussi, avec sa phrase pour juger.
- Tests : `e2e:map` vert (6 vérifications de plus). SW v120.

### 2026-11-30 — Carte d'Israël : rechercher n'importe quel endroit (branche `claude/recherche-lieux`)
- Demande de Lionel : « un espace où on peut rechercher l'endroit ».
- `public/place-search.js` : sous la barre de recherche de `map.html`, une liste « 📍 » apparaît pendant la frappe.
  - En tête, « בסיורים שלנו » : nos arrêts déjà vérifiés (`places.json`).
  - Ensuite, « בכל מקום » : n'importe quel endroit d'Israël via OpenStreetMap (Nominatim, `countrycodes=il,ps`).
  - Toucher un résultat amène la carte à l'endroit, pose un repère nommé (✕ pour le retirer) et vide le filtre pour que tous les pins reviennent.
  - Clavier : ↑ ↓ Entrée Échap ; lecteurs d'écran : combobox et listbox.
- Règles Nominatim respectées : au plus 1 requête par seconde, envoyée seulement après 0,9 s sans frappe ou sur Entrée ; résultats en cache ; crédit OSM affiché.
- Tests : `e2e:map` (5 vérifications de plus, réponse Nominatim simulée), qui passe en navigateur. Pas encore vérifié sur un vrai téléphone ni avec le vrai Nominatim : l'environnement de test n'a pas accès au réseau. SW v118.
- **Recherche par mots-clés** (demande de Lionel : « toutes les synagogues de bayit 2 ») sur les 118 sites de l'examen.
  - Mots reconnus : type de lieu (בית כנסת, כנסייה, מסגד, מבצר, קבר, מים, מערה, פסיפס, קרב, תצפית…) et époque (בית שני / bayit 2, בית ראשון, רומית, ביזנטית, צלבנית, ממלוכית, עות׳מאנית, מנדט…), en hébreu, français et anglais. Tous les mots doivent correspondre ; le reste cherche dans le nom et les faits.
  - Un mot correspond par l'étiquette ou la période du site, ou s'il est écrit dans un fait du site.
  - Sous chaque résultat, la phrase du cours qui le justifie. En tête, avec ✓, les sites où une même phrase contient tous les mots. Cela compense les trous de l'étiquetage (Gamla, par exemple, n'a pas de fait « בית כנסת » dans nos données) et les sites à plusieurs époques (Ein Gedi : la synagogue est d'époque romaine ou byzantine).
  - Bouton « 🗺️ הצגת כולם על המפה » : repères numérotés de tous les résultats. Toucher un résultat ouvre la fiche du site. SW v119.

### 2026-11-29 (soir, 3) — Carte d'Israël : frise du temps à 3 étages (branche `claude/frise-carte-3-etages`)
- Demande de Lionel : « 3 couches » sur la frise de la carte.
- `israel-timeline.js` :
  - en bas, 5 grandes ères (mêmes regroupements que la 3D) ;
  - au milieu, les époques de l'ère choisie, avec le nombre d'événements ;
  - en haut, seulement les événements de cette époque.
- Les flèches ‹ › parcourent tous les événements et changent d'ère et d'époque toutes seules. Le filtre ⚔️ marche à chaque étage. Les boutons 🗺️ ⚔️ ✕ sont passés sur la ligne des époques, pour laisser plus de place aux événements.
- Ajout du libellé manquant « החשמונאים » (les événements hasmonéens n'avaient pas de nom d'époque).
- Tests : `e2e:map` (3 vérifications de plus, tout est vert) et `e2e:kingdoms` verts en navigateur. SW v116.
- **Tremblements de terre** (demande de Lionel : « les noter chaque fois par une icône spéciale ») : icône sismographe 〰 dessinée (pas un émoji), dans la frise et la bulle ; ondes animées sur la carte ; filtre 〰 comme ⚔️.
  - 6 séismes : Ozias (מסורת, Amos 1,1 ; Zacharie 14,5), 31 av. J.-C. (Qumrân), 363 (Beït-Shéarim), 749 (Beït-Shéan), 1759 (Nimrod), 1837 (Safed et Peqi'in).
  - Sources : versets, « חומר עזר למבחן » et fiches de sortie 17 et 22 du Drive.
  - Tibériade 1670 (mentionné dans le חומר עזר) **n'est pas ajouté** : aucune position vérifiée de Tibériade dans le dépôt (la frise refuse les coordonnées à la main).
- Correctif : le style global `.chips` de map.html débordait sur la ligne des époques ; la classe a été renommée `itl-chips`. SW v117.

### 2026-11-29 (soir, 2) — « מסע בני ישראל » directement dans la frise de la carte d'Israël (branche `claude/royaumes-carte`)
- Demande de Lionel : avoir les royaumes « dans la map frise où il y a tout ».
- `public/kingdoms-map.js` : le bouton 🗺️ de la frise de `map.html` passe en **mode royaumes** sur la vraie carte Leaflet.
  - Sur la carte : polygones des royaumes, parcours animés, lieux et villes repères. Les pins des סיורים passent en transparence.
  - En bas : la frise devient ères → étapes → « 👑 מלך אחר מלך » (les 42 rois), avec une fiche repliable (texte, ce qui change, חז״ל, sources). Le bouton ✕ ramène la frise normale.
  - En mode royaumes, le zoom arrière est autorisé jusqu'à Ur et Haran ; les limites normales reviennent en sortant. Adresse partageable : `map.html?kg=king:ahab`.
- La page Histoire garde la fenêtre plein écran (kingdoms.js). Les deux pages lisent les mêmes données.
- Tests : `e2e:kingdoms` (6 vérifications de plus sur la carte), qui passe en navigateur. Les tuiles sont bloquées dans l'environnement de test : le fond de carte réel n'a pas été vu. SW v115.

### 2026-11-29 (soir) — « מסע בני ישראל » : les rois un par un, et des cartes des rois plus précises (branche `claude/rois-precis`)
- Demande de Lionel : les rois « aussi précis » que sa carte de Jéroboam II, puis « tous les rois un par un ».
- **👑 מלך אחר מלך** : 42 rois (Saül, David, Salomon, puis 20 de Juda à droite et 19 d'Israël à gauche, comme dans le cours). Toucher un roi met la carte à l'état de son règne avec ses lieux ; les flèches passent d'un roi au suivant ; l'adresse est partageable (`?kg=king:ahab`).
  - Pour chaque roi : durée de règne et fait marquant d'après le Tanakh (verset Sefaria) ; dynastie et dates d'Israël d'après le cours (שיעור 7).
  - **Aucune année par roi** : le cours ne donne pas de liste roi par roi (vérifié : שיעור 7, הרצאת זום ממלכות יהודה וישראל, טבלת מידע, תאריכון).
- Nouveaux états de carte : Joram (Moab et Édom se révoltent), Hazaël (Galaad perdu, 2 R 10,32), Amatsia (Séla), vassalité envers Babylone.
- Nouvelle étape **Jéroboam II et Ozias** (2 R 14,22-28 ; 2 Ch 26), cadrée de Hamath à Eilat. Calque de 27 villes repères sur toutes les cartes des rois, dont les noms s'effacent quand ils chevauchent un autre texte.
- Données : `tools/hebrews-map/build.py` et `kings.py`. Tests : `kingdoms.test.mjs` (6) et `e2e:kingdoms`, qui passe en navigateur. Pas encore vérifié sur un vrai téléphone. SW v114.

### 2026-11-29 — « 🗺️ מסע בני ישראל » : l'histoire des Hébreux en cartes, des patriarches à 586 (branche `claude/royaumes`)
- Demande de Lionel : voir les différences entre les royaumes, à partir de la sortie d'Égypte et des 40 ans dans le désert, avec les parcours, et des sources talmudiques.
- `public/kingdoms/hebrews.json` : 17 étapes en 4 ères (האבות · יציאת מצרים והמדבר · כיבוש והתנחלות · המלכים). Pour chaque étape : texte en 4 langues, « ce qui change », royaumes et peuples (statut propre, vassal, ennemi ou empire), parcours, lieux, sources.
  - Sources : cours (שיעור 7 ברזל 1-2, תקציר ברזל, תקציר ברונזה pour ימי האבות), versets (Sefaria), et « 📜 חז״ל » pour 7 étapes (Bereshit Rabba, Houlin 91b, Rachi, Avot 5:4, Taanit 9a/29a, Sota 14a/34b, Berakhot 54a, Baba Batra 122a, Zeva'him 118b).
  - Les étapes avant Saül sont marquées « מסורת מקראית ». L'emplacement du mont Sinaï et du passage de la mer est dit inconnu (la carte suit la tradition du Djebel Moussa).
  - Les tracés sont schématiques et l'écran le dit. Les cartes « Biblical Tips » et « Holy Land Atlas » envoyées par Lionel n'ont pas été copiées.
  - Générateur : `python3 tools/hebrews-map/build.py` (régions et rois dans `base.py`).
- `public/kingdoms.js` : carte plein écran « parchemin » en SVG, avec la navigation ères → étapes, les parcours animés, la frontière précédente en pointillés, un glissement du doigt pour changer d'étape, et une adresse partageable (`?kg=david`).
  - Accès depuis la page Histoire : bouton dans l'en-tête, plus « 🗺️ מפה » sur les périodes du bronze et du fer.
  - Accès depuis la carte d'Israël : bouton 🗺️ dans la frise, qui ouvre l'étape de l'événement choisi.
- Tests : `tests/kingdoms.test.mjs` (dans `npm test`) et `npm run e2e:kingdoms`, qui passe en navigateur. Pas encore vérifié sur un vrai téléphone. SW v113.
- Idées pour la suite : dessiner aussi les royaumes sur la vraie carte Leaflet ; continuer après 586 (exil, retour à Sion, Hasmonéens).

### 2026-11-29 — Jérusalem 3D : statistiques (panneau illustré : carte des quartiers, chiffres-clés, gaufre de 100 carrés, fiches par quartier), sol colorié par pouvoir et quartiers, transitions animées (branche `claude/j3d-stats`)
- 📊 **Statistiques** (menu Outils) : surface de la Vieille Ville (0,86 km²), bâti total, emprise des synagogues, églises et mosquées (m², part du bâti, nombre, médiane), tableau par quartier, plus grands sites, méthode et limites. Le mont du Temple est compté à part.
- Données : `tools/build-jerusalem-stats.mjs` (OSM Overpass) lancé par le robot `.github/workflows/jerusalem-stats.yml` → `public/jerusalem3d/stats.json`. Garde-fou : `tests/jerusalem-stats.test.mjs`.
- Limite connue : OSM est incomplet (par exemple seulement 102 m² de mosquées cartographiées dans le quartier musulman, et des lieux notés par un simple point). C'est affiché comme une estimation, pas comme un recensement.
- 🏳️ **Pouvoirs et quartiers** : le sol est teinté à la couleur du pouvoir de chaque période. Pour les périodes anciennes, c'est l'enveloppe des murailles de l'époque (schématique). Pour les périodes ottomane et actuelle, ce sont les 4 quartiers et le mont du Temple, avec leurs contours OSM et leurs noms écrits. Le même rendu existe sur le plan 2D.
- ✨ **Transitions** entre périodes : l'ancienne ville s'enfonce, la nouvelle sort de terre en vague depuis le centre, les étiquettes apparaissent en fondu, l'en-tête s'anime et la frise défile en douceur. Tout est désactivé si l'appareil demande `prefers-reduced-motion`.
- 🕰️ **Frise à deux étages** : en bas, 5 grandes ères toujours visibles (ימי המקרא, בית שני, רומא וביזנטיון, אסלאם וצלבנים, העות׳מאנים ועד היום). Au-dessus, seulement les périodes précises de l'ère choisie, qui glissent quand on change d'ère. Les 12 périodes sont inchangées et le grand sélecteur reste.
- Tests : `e2e:jerusalem3d` passe en navigateur avec 11 nouvelles vérifications (testé en navigateur, pas encore sur un vrai téléphone). La fluidité de l'animation n'est pas vérifiable en rendu logiciel. Service worker : v112.

### 29 novembre 2026 — Frise : passage d'un royaume à l'autre au Moyen Âge (branche `claude/frise-royaumes-medievaux`)

D'après la diapo du cours (photo de Lionel) : צלבנית ראשונה 1099–1187, איובית 1187–1260, צלבנית שנייה 1192–1291, ממלוכית 1260–1516/17.
- ✅ `history-events.json` : « צלבנית » devient « צלבנית א׳ » (1099–1187) ; nouvelles périodes `ayyubid`, `crusader2`, `mamluk`, `ottoman` (1516/17–1800) à la place de `mamluk_ottoman`. 19 périodes.
- ✅ 2 événements de passage : הסכם יפו (1192, début צלבנית ב׳) et עין ג׳אלות (1260, début ממלוכית). חיטין → איובית, עכו 1291 → fin de צלבנית ב׳, כיבוש עות׳מאני 1516/17.
- ✅ Frise : bandeau « 🔄 מעבר שלטון X ← Y · année » entre chaque période ; « ↔️ במקביל » quand deux périodes se chevauchent (איובית / צלבנית ב׳) ; note sous l'en-tête des périodes simultanées. Champ `parallel` (jamais leurres l'une de l'autre dans les questions « אילו אירועים שייכים לתקופה ») et `from` (ממלוכית remplace איובית, צלבנית ב׳ continue jusqu'en 1291).
- ✅ `sw.js` : cache `v111`. Tests history (20) + campus + navigateur S24/ordinateur : verts.

### 29 novembre 2026 — Carte : calque « 🪦 קברים » (branche `claude/kevarim`)
- Demande de Lionel : tous les קברים, avec la religion précisée pour chacun.
- `tools/build-graves.mjs` (robot `.github/workflows/graves.yml`) → `public/graves/graves.json` : **OpenStreetMap** (historic=tomb + lieux dont le nom commence par « קבר / קברי / ציון / מקאם / נבי / Tomb of / Kever / maqam… ») + **Wikidata** (tombeaux et mausolées ; cénotaphes et mémoriaux exclus). Zone : Israël, Judée-Samarie, Golan. Cimetières exclus.
- Résultat : 254 tombes — juives 150, musulmanes 52, chrétiennes 7, druzes 8, non précisées 37.
- **Religion** : tag OSM ou Wikidata (y compris la religion de la personne inhumée, P119), sinon déduite du nom et affichée « (לפי השם) » ; sinon « לא צוין ». Les noms hébreux « קבר … » sans indice musulman ou chrétien sont classés juifs (déduit).
- `map.html` : bouton 🪦 קברים, filtres par religion avec compteurs (mémorisés), épingles colorées, liste (400 premiers, recherche par nom), fiche (religion et son origine, type de tombe, liens OSM / Wikipédia / Wikidata). `sw.js` : cache `v109`. `tests/map-browser.mjs` : 9 calques.
- ✅ `graves.test.mjs`, `map-browser` sans échec. 🟡 pas vu sur un vrai téléphone. Limite : OSM et Wikidata ne recensent pas tous les קברי צדיקים ; on peut compléter en ajoutant des tags dans OSM ou une liste source.

### 29 novembre 2026 — Jérusalem 3D : Siloé, rue des pèlerins, canal, barrage (branche `claude/j3d-shiloah`)
- **Rue des pèlerins** : la partie fouillée s'arrête maintenant au secteur de Givati. Les fouilles 2023–2024 (Drive « דרך עולי הרגל », §3, et point de guidage de Yosef Kahana) montrent que la rue quitte le canal et monte en diagonale vers les portes sud ; ajout de « המשך דרך עולי הרגל (השערה) », Givati → marches sud, en hypothèse.
- ➕ **Canal de drainage hérodien** (périodes 5–8, attesté) : nouveau type de tracé `channel` (bande sombre + regards), Siloé → Givati → arc de Robinson ; découverte 2006, fouille en tunnel horizontal, marmites, cachette de 70 (Josèphe), en usage jusqu'aux VIIIe–IXe s.
- ➕ **Période « היום »** : « דרך עולי הרגל — פתוחה למבקרים » (ouverture début 2026 après 13 ans de fouilles ; visite guidée sur réservation, d'après le Drive סיור 13).
- ➕ **Barrage de Siloé** (périodes 2–12, attesté) : côté est du réservoir (Drive סיור 12), vers 805–795 av. J.-C., 12 m de haut, > 8 m d'épaisseur, 21 m dégagés (Cité de David / PNAS).
- Plan 2D : la rue et le canal sont maintenant dessinés en lignes (avant : un point). `sw.js` : cache `v108`. ✅ `jerusalem3d.test.mjs`, `e2e:jerusalem3d`. 🟡 pas vu sur un vrai téléphone.

### 26 novembre 2026 — Sites 3D : bâtiments d'aujourd'hui et végétation sur tous les sites (même branche)
- Demande de Lionel : « fais ça partout ».
- `tools/build-site3d-context.mjs` (robot `.github/workflows/site3d-context.yml`, une tâche par site) → `public/sites3d/<site>/context.json` : tous les bâtiments OpenStreetMap du cadre (hors ruines et monuments), réduits à leur rectangle orienté ; hauteur = tag `height`, sinon étages × 3,2 m, sinon **estimée** selon le type (champ dédié). 23 sites (Nazareth 4 473 bâtiments, Beit Shean 884…, Nimrod 0). Atlit, Shilo, Soussia : pas de `site.json`, ignorés.
- `app.js` : ces bâtiments sont affichés **seulement à la période « aujourd'hui »**, en boîtes instanciées gris-beige (pour que les monuments restent lisibles), sauf ceux déjà modélisés comme monuments.
- Végétation d'ambiance sur 19 sites selon la région (`integrate.py`, VEG) ; aucune dans les sites du désert (Massada, Qumrân, Ein Gedi, Arad, Beer-Sheva, Hérodion) ; jamais sur les bâtiments ni à moins de 60 m d'un repère du site.
- `app.js?v=3`. ✅ `sites3d.test.mjs` 48/48, `e2e:sites3d` sur les 23 sites. 🟡 pas vu sur un vrai téléphone (à surveiller : Nazareth, 4 473 boîtes).

### 26 novembre 2026 — Sites 3D : rendu des églises et de la Galilée (branche `claude/3d-rendu-eglises`)
- Retour de Lionel : « le rendu 3D est pourri » (les églises étaient de simples blocs).
- `sites3d/models.js` : nouveau modèle `church` — nef, bas-côtés en appentis, toit de tuiles à deux pans, abside, fenêtres, rosace, portail, clochers à flèche, coupole ou lanterne conique, croix. `app.js` : type `church` posé sur l'emprise OSM réelle, orienté sur l'axe principal du bâtiment (abside vers l'est par défaut). Proportions schématiques, signalées dans chaque fiche (`placementNote`).
- Végétation d'ambiance (`DATA.vegetation` : pins, oliviers, clairières, graine fixe, jamais sur les bâtiments) et couleurs de relief de la Galilée pour הר תבור, נצרת, כפר כנא.
- Thabor : deux clochers (décrits dans la brochure) ; Annonciation : lanterne conique ; les autres églises : nef + abside sans détail inventé.
- `app.js?v=2`, `models.js?v=2`, `sw.js` cache `v112`. ✅ `sites3d.test.mjs` 48/48, `e2e:sites3d` (Thabor, Kafr Kanna, Nazareth + Tsippori, Massada, Beit Shean), captures ordinateur. 🟡 pas vu sur un vrai téléphone.

### 26 novembre 2026 — Sites 3D « נצרות בגליל » : הר תבור, כפר כנא, נצרת (branche `claude/3d-notsrut-galil`)
- Demande de Lionel : les églises et tout ce qui concerne la נצרות dans le nord, en 3D. Choix de Lionel : **une scène par site**. Source : « חוברת הכנה לסיור נצרות בגליל » (Drive du cours).
- `tools/site3d-sites.json` : cadres `tabor`, `kafrkanna`, `nazareth` ; `geo.json` construit par le robot `site3d.yml` (Wikipédia, OpenStreetMap, SRTM 30 m), rien saisi à la main.
- `tools/site3d-data/notsrut_galil.py` : fiches en 4 langues — Thabor 9 (basilique de Barluzzi, églises anciennes et « trois tentes », forteresse ayyoubide, Transfiguration + débat Hermon, Josèphe, Débora…), Nazareth 15 (basilique de l'Annonciation, églises anciennes, village du Ier s., Saint-Gabriel, fontaine de Marie, église de la Synagogue, souk, mont du Précipice + débat « pas de saut »), Kafr Kanna 6 (église des Noces, crypte et mosaïque araméenne, église orthodoxe, débat Khirbet Qana).
- Les églises absentes de la brochure (Saint-Joseph, Mensa Christi, salésienne, anglicane, maronite, melkite, Saint-Barthélemy…) sont posées avec **nom et confession seulement** (`osmOnly`, source OpenStreetMap) ; `tests/sites3d.test.mjs` ne les compte pas dans la règle « 70 % de fiches sourcées par le cours ». Deux dates contradictoires (brochure / OSM) sont affichées en « autre avis ».
- Intégration (`integrate.py`) : carte (panneaux 3D), accueil, liens « autres sites » — 23 sites.
- ✅ `sites3d.test.mjs` 48/48 ; `e2e:sites3d` sur les 3 sites (monuments placés, tailles, étiquettes). 🟡 pas vu sur un vrai téléphone. ⏳ Suite : les sites du lac (כפר נחום, טבחה, הר האושר, כורסי, מגדלא) dès que les documents du cours sont trouvés ; modèles plus détaillés (tours de la basilique du Thabor, coupole de l'Annonciation).
### 26 novembre 2026 — Installer l'app sur ordinateur (branche `claude/app-pc`)
- Demande de Lionel : pouvoir installer Moreh Derech comme application sur PC. Le site était déjà une application web installable (manifeste + service worker), mais `install.html` ne proposait sur ordinateur qu'un QR vers le téléphone.
- `install.html` : nouvelle carte « 💻 התקנה במחשב » avec les étapes selon le navigateur (Chrome, Edge, Safari sur Mac ; Firefox : ouvrir dans Chrome/Edge). Quand Chrome/Edge propose l'installation, le bouton « להתקין עכשיו » la lance directement. Le QR reste (« 📱 גם בטלפון »). Message « déjà installée במחשב הזה » sur ordinateur. `sw.js` : cache `v111`.
- `tests/install-browser.mjs` : cas Chrome et Edge sur ordinateur ajoutés. ✅ testé en navigateur (tout OK). 🟡 pas essayé sur un vrai PC.

### 25 novembre 2026 — Carte : lisibilité sur ordinateur (branche `claude/map-lisible`)
- Retour de Lionel (photo de l'écran d'ordinateur) : on lit mal les textes de la carte.
- Ordinateur (≥ 900 px) : boutons de calques, filtres et pastille de compte plus grands ; contraste renforcé partout (boutons non actifs en blanc bleuté au lieu de gris transparent).
- Quand plusieurs textes (📖 תנ״ך, 🕌 קוראן, ✝️ ברית חדשה) sont allumés, **un seul** affiche ses filtres ; une rangée « סינון: » permet de choisir lequel (avant : jusqu'à 6 rangées de filtres sur la carte). Rien n'est supprimé.
- Pastille de compte raccourcie pour les textes (« 📖 50 · 🕌 21 · ✝️ 49 »).
- Frise (`israel-timeline.js?v=2`) : cartes plus larges et texte plus grand sur ordinateur ; les hachures « date traditionnelle » ne passent plus sous le texte (bande en bas de la carte). `sw.js` : cache `v110`.
- ✅ testé en navigateur (1440×900 + Pixel 7, tuiles simulées) : onglets, filtres, parcours, pas d'erreur ni de débordement. 🟡 pas vu sur un vrai téléphone.

### 25 novembre 2026 — Carte : mode clair ☀️ (branche `claude/map-clair`)
- Demande de Lionel : une carte plus claire. Bouton ☀️/🌙 au-dessus de 🇮🇱 : en mode clair, les tuiles OpenStreetMap gardent leurs vraies couleurs (le filtre sombre `osm-dark` est retiré) ; le choix est mémorisé (`mdl_map_light`). Le mode sombre reste celui par défaut ; le bandeau et les fiches ne changent pas.
- Le bouton reste au-dessus de 🇮🇱 quand la frise historique est affichée (`body.itl-on`). `sw.js` : cache `v109`. Test ajouté dans `tests/map.test.mjs`.
- ✅ testé en navigateur (Pixel 7 + ordinateur, tuiles simulées car pas d'Internet ici) : bascule, mémorisation après rechargement, pas de chevauchement ni d'erreur. 🟡 pas vu sur un vrai téléphone.

### 25 novembre 2026 — Carte : calques « 🕌 קוראן » et « ✝️ ברית חדשה » (branche `claude/scripture-layers`)
- Demande de Lionel : la même chose que le calque 📖 תנ״ך pour l'islam (Coran) et le christianisme, **y compris hors d'Israël** et avec les grands événements historiques (ex. l'édit de Milan, 313, placé à Milan).
- Sources uniques : `content/quran/places.src.json` (25 lieux, 6 parcours : אל-אסראא, ההג׳רה, משה, החג׳, מערכות הנביא, בירות הח׳ליפות) et `content/nt/places.src.json` (48 lieux, 10 parcours : la naissance, le baptême, la montée à Jérusalem, la Passion, Philippe, Pierre, les voyages de Paul, Constantin). Résumés hébreux écrits pour l'app.
- `tools/build-scripture.mjs quran|nt` (robot `.github/workflows/scripture.yml`, sur toute branche quand une source change) : coordonnées Wikipédia/Wikidata ; **chaque verset récupéré et vérifié** (Coran : texte Tanzil en arabe via api.alquran.cloud ; Nouveau Testament : Delitzsch en hébreu si getbible.net le fournit, sinon World English Bible, domaine public) ; **chaque événement** (« h ») : l'année doit figurer dans l'introduction de l'article Wikipédia hébreu. Le robot ne commite que si `tests/scripture.test.mjs` passe.
- `map.html` : le code du calque תנ״ך est devenu générique (`SC` : תנ״ך, קוראן, ברית חדשה) — même bouton, mêmes filtres par livre/sourate (+ « 🕰️ היסטוריה ») et par parcours, fiche avec verset en arabe, hébreu ou anglais, note sur les identifications discutées. `sw.js` : cache `v108` + `quran/places.json`, `nt/places.json` (⚠️ ne fusionner qu'après le passage du robot, sinon le cache hors ligne échoue).
- Pour ajouter un lieu, un verset ou un événement : éditer la liste source et pousser ; le robot vérifie et reconstruit.

### 25 novembre 2026 — Jérusalem 3D : églises, mosquées, synagogues et portes (branche `claude/j3d-lieux-de-culte`)
- `tools/build-jerusalem3d-worship.mjs` (robot `.github/workflows/jerusalem3d-worship.yml`, quand l'outil change) → `public/jerusalem3d/worship.json` depuis **OpenStreetMap** (ODbL) : Vieille Ville, mont Sion, Cité de David, Kidron, bas du mont des Oliviers. 66 églises, 22 mosquées, 30 synagogues, 14 portes en plus des 8 portes de la ville déjà modélisées (surtout les portes de l'esplanade : שער השלשלת, שער הברזל…). Lieux sans nom écartés ; Dôme du Rocher, Al-Aqsa et Saint-Sépulcre non dupliqués.
- Affichage **seulement à la période 12 « היום »** (OSM ne donne pas la date de construction). Barre ⛪ 🕌 🕍 🚪 avec compteurs (filtre mémorisé), petits piliers colorés + étiquettes en 3D, points sur le plan 2D, fiche avec noms (he/en/ar), confession, liens OSM / Wikipédia / Wikidata.
- `sw.js` : cache `v107` + `worship.json`. Tests : `tests/jerusalem3d-worship.test.mjs` (données + page), `e2e:jerusalem3d` OK. 🟡 pas vu sur un vrai téléphone.

### 25 novembre 2026 — Carte : calque « 📖 תנ״ך » (branche `claude/tanakh-layer`)
- Demande de Lionel : intégrer la carte de Avichai Mishneot (avimish10.github.io/tanach-map) en vue spéciale, totalement dédoublée. **Non repris** : le dépôt n'a aucune licence et son contenu vient des fiches payantes « תנ״ך ישראלי » (autorisation donnée à Avichai seul, sous conditions). Lionel a choisi notre propre calque.
- Rien n'est copié de cette carte. Source unique `content/tanakh/places.src.json` : 51 lieux, ~100 références, 5 parcours (אברם, ארון הברית, שמשון, דוד בורח מפני שאול, אליהו), résumés courts écrits pour l'app.
- `tools/build-tanakh.mjs` (robot `.github/workflows/tanakh.yml`, sur toute branche quand la source change) : coordonnées Wikipédia/Wikidata ; **chaque verset récupéré sur Sefaria** (« Miqra according to the Masorah », CC-BY-SA) et écarté si le nom du lieu n'y figure pas. Résultat : 50/51 lieux placés (מעון : pas d'article avec coordonnées), 0 référence écartée. Le robot ne commite que si `tests/tanakh.test.mjs` passe.
- `map.html` : bouton 📖 תנ״ך ; filtres par livre et par parcours (ligne pointillée + étapes numérotées) ; fiche avec références groupées par livre, verset dépliable, identification Wikipédia, sources et licence. `sw.js` : cache `v106` + `tanakh/places.json`.
- Pour ajouter un lieu ou un parcours : éditer `content/tanakh/places.src.json` et pousser ; le robot vérifie et reconstruit.
- ✅ testé en navigateur (Pixel, sans fond de carte car pas d'Internet ici) : 50 épingles, filtre שופטים = 13 lieux, parcours de David 7 étapes, fiche de גת. 🟡 pas vu sur un vrai téléphone.

### 25 novembre 2026 — Jérusalem 3D : apports de la « מצגת חומות ירושלים » (branche `claude/jerusalem3d-chomot`)
- Source : présentation publique d'Efrat Nakash (archéologue), croquis d'après Dan Bahat (Atlas Carta 2000) et Ephraim Stern (1992) : https://docs.google.com/presentation/d/1692dQ6be9GsXgXOUKr47uwRKb6bKt4jJCaT3guk_np0/pub — ajoutée en source « en ligne » aux fiches touchées.
- Calage : la muraille ottomane vectorielle de la diapositive 6 a été superposée à la muraille OSM (écart médian 2,7 m ; 7 portes sur 8 à moins de 8 m). **Au sud de la Vieille Ville, le croquis est schématique** (Siloé décalée d'environ 150 m) : les tracés existants, qui passent par des vestiges localisés, sont gardés. Aucune coordonnée tirée du dessin n'est stockée (règle du test).
- ➕ **Muraille de Salomon** (`jerusalem_wall_solomon`, période 2, hypothèse) : Cité de David + Ophel + mont du Temple. Autour du mont du Temple : repères + décalages ≤ 80 m relevés sur le croquis calé ; à l'est, la muraille orientale actuelle.
- ✏️ **Néhémie** (période 3) : le tracé englobe aussi le mont du Temple (Stern) ; nom sans « (עיר דוד) » ; avis noté dans « מקורות אחרים ».
- ✏️ Événements ajoutés : 586 av. (Nabuchodonosor) sur Salomon et Ézéchias ; 70 (Titus) sur les 1re, 2e et 3e murailles ; 1033 (séisme) sur Aelia/Dioclétien et Eudocie ; 1187 (Saladin) sur la fatimide ; muraille d'al-Mu'azzam Isa avec le mont Sion (≈ 7 ans, rasée en 1219) sur la fiche « עיר ללא חומה ». Bâtisseurs fatimides : az-Zahir et al-Mustansir.
- Période 10 : toujours **aucune ligne** (muraille debout 7 ans sur plus de 300 ; choix verrouillé par le test).
- `sw.js` : cache `v105`. ✅ `jerusalem3d.test.mjs` 7/7, `e2e:jerusalem3d` OK, captures plan 2D des périodes 2, 3, 10. 🟡 pas vu sur un vrai téléphone.

### 23 novembre 2026 — Publication bloquée : faits « חומר עזר » de l'examen à restaurer (branche `claude/fix-exam-ezer`)
- ⚠️ Depuis le 21/11 au soir, **rien n'est publié** : le test `ezer.test.mjs` échoue (5 faits « ezer » au lieu de ≥ 50).
- Cause : la fusion de « Césarée 3D » (#92) contenait un commit du robot `exam-regions.yml` (« data(exam): coordonnées + trajets des régions ») fait sur une base ancienne. Il a effacé ~1 400 lignes dans `public/exam/*.json` : faits tirés de « חומר עזר למבחן » et sujets `jd3`, `js3`, `va3` de `regions.json`.
- Correction proposée : `public/exam/` remis à l'identique de `c7e2def` (juste avant #92, avec le travail « conditions réelles » de #74). Rien d'autre de #92 n'est touché (Césarée 3D gardée).
- Garde-fou : `exam-regions.yml` ne commite plus si `ezer`, `repertoire` ou `exam` échouent. `sw.js` : cache `v104`.
- ✅ tests `ezer` + `repertoire` + `exam` : 27/27 en local. ⏳ en attente du « yallah » de Lionel.

### 23 novembre 2026 — Nettoyage de l'accueil (branche `claude/accueil-propre`)
- Rien n'est supprimé : tous les liens de l'accueil sont toujours là, seulement rangés.
- Le bloc ajouté en vrac en haut (quiz du bus + דפי חזרה, styles en ligne, hébreu seulement) est remplacé par une rubrique **« אחרי הסיור »** sous le défi du jour. Le dernier quiz du bus est en grand, les précédents en petites pastilles. Titre et nombre de questions sont lus dans `return-bus/<date>.json`.
  - **Nouveau quiz du bus : ajouter sa date en tête de la liste `BUS` dans `index.html`.** Un test (`fiches.test.mjs`) échoue si un fichier `return-bus/*.json` n'y est pas.
- Le sélecteur de mode (Amateur / Explorateur / Doctorant / Guide) est replié en une barre « תצוגה: … ▾ » avec le bouton ♿ à côté ; on l'ouvre pour changer de mode. Les titres de rubriques suivent leurs blocs par `data-group`.
- « מבחן אמצע – בני » et « דפי חזרה » : deux petites tuiles côte à côte dans « הכנה למבחן », traduites dans les 4 langues (la flèche de Beni pointait à l'envers).
- `sw.js` : cache `v103`. `tests/modes-browser.mjs` ouvre la barre avant de choisir un mode.
- ✅ test navigateur (Pixel 7, S24, ordinateur) : `e2e:modes` 104/104, `e2e:journey`, `access-browser`, sans débordement ni erreur JS. 🟡 pas encore vérifié sur un vrai téléphone.

### 21 novembre 2026 — Page cachée « ממילא — מה היה כאן » (branche `claude/mamilla-avant`)
- `mamilla.html` : outil du guide (hébreu) pour la promenade Mamilla — 8 lieux cliquables dans l'ordre (בריכת ממילא, מערת 614, סן ונסן דה פול, בית שטרן, בית קלארק, קיר האבנים הממוספרות, קו הגבול 1948–1967, שער יפו). Un toucher : la carte Leaflet (locale) va au lieu, la fiche s'ouvre avec l'histoire, « מה להראות », un bouton Google Maps et les sources.
- Précision affichée pour chaque lieu : exacte (Wikipédia : bassin, porte de Jaffa), approximative (couvent ±100 m ; Stern = point de la photo Wikimedia), ou aucun point vérifié (Clark, mur d'Akasha, grotte sous le parking, ligne de frontière → recherche Google Maps seulement). Dates contradictoires entre sources (Stern 1870/1877, couvent 1885/1886) ramenées à la décennie, avec un ⚠️.
- Accès discret : « ⋯ » replié tout en bas du menu עוד (`tabbar.js`, 4 langues). `sw.js` : page ajoutée au cache hors ligne, cache `v101`.
- ✅ test navigateur (412×915) : ouverture d'une fiche, 4 repères, pas de débordement, lien caché invisible avant « ⋯ », aucune erreur JS. 🟡 pas encore vérifié sur un vrai téléphone (les tuiles OSM ne chargent pas dans l'environnement de test).

### 10 novembre 2026 — Essai réversible des fiches
- `rtg-preview.html` : comparaison Avant / Après sur Tsipori, boutons explicites et réponse OUI / NON dans la conversation. Aucun choix enregistré ou envoyé, aucune bascule globale déclenchée par la page.
- Ancienne présentation conservée dans `rtg-sites-before.html/.css/.js`, issue de `266b2f8` ; mêmes contenus publics actuels. Les fiches principales ne sont pas modifiées par cet essai.
- Si Lionel répond NON, rétablir les fichiers de présentation de `266b2f8` (`rtg-sites.html`, `.css`, `.js`, et retirer le lien ajouté à la mini-fiche dans `rtg-app.js`), en versionnant leurs liens pour éviter le cache. Conserver les contenus, coordonnées, banques, scores, tests et fichiers Supabase actuels ; ne pas remettre toute la branche à un ancien commit.
- Vérifications et publication : commentaire de reprise dans #80.

### 10 novembre 2026 — Fiches récap RTG plus lisibles
- Résumé du lieu placé en premier : cinq repères numérotés, grandes lignes de texte sur fond clair, références paginées et citations dépliables. Onglets persistants résumé / guide / exercices ; compteurs des points, stations et questions.
- Consignes de visite conservées sous le résumé ; limites détaillées du recoupement et liste des sources dans une rubrique dépliable, statut partiel visible dès le titre. Pas de changement pédagogique ou de coordonnées.
- Dates explicitement présentes dans les cinq repères mises en évidence dans le texte et dans un encadré paginé ; aucun ajout ou conversion de date. Préparation guide avec stations numérotées ; impression/PDF depuis le navigateur. Lien direct vers la fiche du lieu depuis la mini-fiche de la bibliothèque. S'applique aux 21 groupes existants.
- Tests ciblés RTG : 41/41 ; publication et contrôle public consignés dans #80. Données RTG, banques et Supabase inchangés. [Détails](docs/rtg/clear-recaps.md).

### 10 novembre 2026 — RTG lot 14 : Mamshit et Hérodion (#80)
- Mini-fiches : cinq repères, un conseil, trois stations et trois nouveaux exercices par brochure, références aux pages PDF 1–2 lues visuellement. Deux points cartographiques sourcés avec liens Google Maps ; ce ne sont pas des entrées ni des itinéraires validés.
- Drive : trois réponses d'Hérodion recoupées avec le cours original ; Mamshit seulement avec la copie de la brochure, sans confirmation indépendante du cours. Hérodion reste dans une région provisoire ; liens automatiques Césarée/Ramat Rachel retirés.
- Couverture RTG : 21 lieux, 20 sélections partielles, **0 audit intégral** ; 34/100 sources prioritaires associées (10 guides, 21 brochures, 3 cartes). Restent 56 brochures et 10 cartes ; Jérusalem et désert de Judée sans groupe. **Objectif national du 10 novembre non atteint.**
- Tests ciblés : 40/40. Résultats complets, publication et déploiement : [#80](https://github.com/lebrati58/moreh-derech-next/issues/80). [Preuves, limites et bilan détaillé](docs/rtg/mamshit-herodium-brochures.md). Aucun changement Supabase ou banque du jeu.

### 9 novembre 2026 — « חומר עזר למבחן » dans l'atelier, le répertoire et un quiz (branche `claude/chomer-ezer`)
- ✅ Source : document Word envoyé par Lionel (« חומר עזר למבחן — תקצירים לטבלה / נקודות הרחבה », ~125 p., 243 sites rangés par itinéraire). Pas dans le Drive du cours. **Texte intégral non versionné** (dépôt public, `.gitignore`) : seules des citations courtes entrent dans l'appli ; les tests vérifient les citations quand le texte est présent en local (`content/ezer/chomer-ezer.json`).
- ✅ `tools/build-ezer.mjs` : `content/ezer/out/*.json` (fiche, faits, questions rédigés depuis le texte de chaque site) → `public/sadna/ezer.json`. Toute citation doit être **mot pour mot** dans le texte du site, sinon écartée (0 écart). 89 passages douteux du document (dates, attributions, contradictions) ont été **retirés des fiches** et s'affichent en « ⚠️ לבדוק » sur 71 fiches.
- ✅ Atelier 180·400 : 240 fiches filtrables par itinéraire (36) + recherche + « להציג עוד », 📄 phrase d'origine sous chaque point clé, ✅ ידעתי / 🔁 לחזור ; onglet **🔁 חזרה** (révision espacée, boîtes 1·3·7·21 jours, `MDSadna.grade/dueList`) ; onglet **❓ חידון** (452 questions, preuve citée). Lien depuis l'accueil de מבחן חלק א׳.
- ✅ Répertoire de « אתגר המבחן » : 215 faits (source `ezer`, citation exacte) ajoutés aux lieux existants du même nom ; corrections manuelles dans `content/ezer/repertoire-overrides.json`. 200 fiches sans lieu équivalent (le répertoire n'a que 5–19 lieux par région) : listées dans `content/ezer/report.json`.
- ✅ Tests : `tests/ezer.test.mjs` (5), `tests/sadna-browser.mjs` étendu (S24 + ordinateur, 49 vérifications, 3 passages verts).
- ⏳ Créer dans le répertoire les lieux manquants (il faut des coordonnées vérifiées).

### 8 novembre 2026 — Vérification de la PR #78 (4 modes) + mode Confort (branche `feat/modes-confort`)
- ✅ **PR #78 vérifiée** (4 modes × 4 langues × S24 + ordinateur). Défauts trouvés et corrigés :
  - langue : le sélecteur restait **en hébreu** en français, anglais et russe (il lisait `mdl_lang`, l'accueil enregistre `mdl_mode_lang`) → suit maintenant la langue affichée (évènement `md-lang`) ;
  - police des boutons de mode ignorée (`font:800 14px inherit` est invalide) ;
  - un joueur **déjà inscrit** se retrouvait en Amateur avec un accueil réduit à 3 blocs → sans choix enregistré : **Guide (tout, comme avant)** pour les joueurs existants, Amateur pour les nouveaux ;
  - la **visite guidée** de Lionel pointait des blocs cachés (projecteur vide) → pendant la visite, tous les blocs s'affichent (`ob-touring`), puis le mode revient ;
  - l'examen partie A apparaissait sous le titre « לשחק » quand son titre était caché → chaque titre de rubrique suit ses blocs.
- ✅ **Mode Confort** (`public/comfort.js`), indépendant du mode choisi, réglages gardés dans le téléphone (`mdl_comfort_v1`, rien n'est envoyé) :
  - gros caractères 100 / 125 / 150 % (la mise en page garde au moins 320 px utiles sur téléphone, le reste agrandit le texte des questions et réponses) ;
  - boutons élargis (une réponse par ligne, 64 px de haut) ; contraste élevé noir / blanc / jaune, bonne réponse en vert, mauvaise en rouge, choix en jaune ;
  - lecture vocale des questions puis des réponses numérotées (voix du téléphone, hébreu / français / anglais / russe selon le texte), lecture automatique facultative, bouton 🔊 / ⏹, vitesse ×0,6 à ×1,6 avec bouton d'essai ;
  - « sans chronomètre » dans les quiz d'entraînement : examen partie A, frise (entraînement), architecture. **Restent chronométrés** : mode examen de la frise, simulation d'examen, אלוף הקורס (jeu de classe en direct).
  - Accès : bouton « ♿ » dans le sélecteur de l'accueil, bouton flottant « Aa » sur les pages de jeu. 4 langues.
- ✅ Tests : `tests/modes-browser.mjs` (104 vérifications, S24 + ordinateur, tout vert, `npm run e2e:modes`), `tests/comfort.test.mjs` (5). Suite complète Postgres (avec `main` à jour, ממבחני רישוי compris) : **226/226**. Non-régression navigateur : guide, install, journey, parta, history, architecture, exam, repertoire, campus, map OK. `sadna-browser` : 2 échecs **identiques sur `main`** (déjà présents) ; `solo`/`v4` demandent le serveur de dev (identique sur `main`).
- ⏳ Écouter la voix hébraïque sur un vrai S24 / iPhone (si aucune voix hébraïque n'est installée, le panneau le signale).
### 7 novembre 2026 — « 📜 ממבחני רישוי » : vraies questions d'examens dans מבחן חלק א׳ (branche `feat/rishui`)
- ✅ Source : le document d'Efrat Nakash « קישורים לשאלות על נושאי הלימוד » (Drive) → 23 PDF par thème (examens 2000–2017 + « שאלות נוספות מהרשת ») et 12 examens complets (juin 2018 → juillet 2024). Les PDF n'ont **pas de corrigé** (le lien « לפתרון » est inaccessible) et le site bloque le téléchargement direct : extraction par WebFetch, texte hébreu mot pour mot.
- ✅ Choix de Lionel : un **mode à part** avec solution non officielle ; la banque du cours (`bank.json`, politique drive-only) n'est pas touchée.
- ✅ Contrôle qualité : 3 338 questions extraites → écartées si carte/photo, réponse ouverte, texte coupé, fait périmé (dont 7 premiers secours qui ne suivent plus les gestes actuels), doublons entre PDF, ou solution peu sûre. Chaque question a été **résolue deux fois à l'aveugle** ; 284 désaccords/hésitations arbitrés avec sources → 258 gardées, 26 écartées. Résultat : **3 041 questions** (2 698 « נפתר פעמיים », 258 « נבדק מול מקורות »).
- ✅ Données : `content/parta/rishui/<pdf>.json` → `node tools/build-rishui.mjs` → `public/parta/rishui.json`. Ids stables dans `content/parta/rishui-ids.json` ((PDF, numéro) → id) pour que la progression ne se mélange pas quand on ajoute un PDF.
- ✅ Écran (`parta.html#/rishui`) : lien depuis l'accueil du quiz, filtre 2018–2024 / jusqu'à 2017, thème, tableau des erreurs ; ordre des réponses conservé (les choix « ב + ג נכונות ») ; après chaque réponse : numéro, examen, lien vers le PDF, mention « פתרון לא רשמי ». Points dans « המסע שלי » (même circuit que חלק א׳). Hors ligne (cache v96).
- ✅ Tests : `tests/rishui.test.mjs` (5) et `tests/rishui-browser.mjs` (S24, 12 vérifications, tout vert).
- ⏳ Signalements des élèves (💡) à reporter dans `content/parta/rishui/` puis reconstruire.

### 6 novembre 2026 (suite) — Visite guidée de Lionel refaite avec les nouveautés
- ✅ `onboarding.js` : 14 étapes au lieu de 10, en hébreu, français et anglais. Nouvelles étapes : 🏆 אלוף הקורס, 🚌 סיפורי דרך, 📝 מבחן חלק א׳, ✍️ סדנת 180 · 400 (dans l'étape אתגר המבחן), 🏛️ אדריכלות קלאסית, 🌍 Césarée 3D. Le menu ☰ ne liste plus l'examen (il a son étape).
- ✅ Clé `mdl_onboarded_v3` : la nouvelle visite s'affiche une fois à ceux qui avaient déjà vu l'ancienne (sauf « לא להציג שוב »).
- ✅ `tests/guide-browser.mjs` parcourt les 14 étapes et vérifie que chacune trouve son bloc sur l'accueil (S24, 24 vérifications, tout vert).

### 6 novembre 2026 — « ✍️ סדנת 180 · 400 » : atelier d'écriture des יחידות הדרכה (branche `feat/sadna-180-400`)
- ✅ Demande de Lionel : une version plus facile à lire et à retenir des exercices 180 / 400 mots du dossier « קטעי כתיבה קצרים וארוכים », visuelle, **tout en hébreu**, intégrée au jeu.
- ✅ `sadna.html` + `sadna/sadna-data.js` : barème de la partie 2, squelettes 180 (4 temps) et 400 (3 stations) en barres de budget, en-tête du cahier, 8 réflexes, phrases clés, 18 fiches (accroche, clés, chute, אמצעי, « זהירות »), mode révision (clés floutées), entraînement avec chrono 15/30 min, compteur identique au cahier (`MDExamCore.wordCount`), repères cochés automatiquement, brouillon gardé dans le téléphone.
- ✅ Corrections vérifiées dans les textes des élèves : Agrippa à Hérodion en 15 **av.** (peinture **à sec**, peintres italiens selon Netzer), synagogue d'Ein Gedi **byzantine**, 11 Adar = יום תל חי (Yom HaZikaron = 4 Iyar), Gédéon : 22 000 **rentrent chez eux**, Nimrod **ayyoubide**, ״יהוה ואשרתו״ à Kuntillet Ajrud.
- ✅ Entrées : 4e bouton sous « אתגר המבחן » sur l'accueil (4 langues) + bouton sur l'accueil de l'examen ; hors ligne (`sw.js`, cache v94).
- ✅ Tests : `tests/sadna.test.mjs` (6) et `tests/sadna-browser.mjs` (S24 + ordinateur, tout vert). Non-régression exam + repertoire OK.
- ⏳ Ajouter les fiches botaniques d'Inbar et les autres 180 d'Itaï (Nebi Moussa, Maresha, Nahal Prat…).

### 3 novembre 2026 (suite) — אלוף הקורס : tout le Drive + géologie
- ✅ Demande de Lionel : choisir les סיורים par thème (pas par numéro) ; ajouter la géologie et « tout ce qui concerne le Drive ».
- ✅ 745 questions écrites d'après ~150 documents des cours de théorie (13 thèmes, dont 86 en géologie), chacune avec son lien Drive ; contrôles automatiques (`tools/build-campus-lessons.mjs`) ; banque totale ≈ 2 570 questions.
- ⚠️ Dossiers maigres dans le Drive : préhistoire = seulement chalcolithique ; Moyen Âge = surtout croisés (1er cours seulement). Transcriptions .docx vides et audio non exploités. À refaire quand le Drive s'enrichit (relancer la rédaction du thème, puis le script).

### 3 novembre 2026 — « 🏆 אלוף הקורס » : jeu de campus en direct façon Kahoot (branche `feat/campus-champion`)
- ✅ Demande de Lionel : un « Kahoot » chronométré quand la classe est ensemble (campus ou bus), questions sur tout le cours, style « Questions pour un champion », vitesse décisive, podium.
- ✅ `campus.html` + `campus/` : salle à code 5 chiffres (QR, WhatsApp), lancement sans mot de passe, ~1 830 questions (סיורים + frise + architecture), difficulté croissante, lecture puis chrono, 1 000 → 500 pts selon la vitesse, séries, question finale ×2, classement après chaque question, podium animé, nouveau tour.
- ✅ Temps réel par Supabase Realtime Broadcast (clé publique, **pas de SQL**), robuste aux coupures (état renvoyé toutes les 2 s, réponses renvoyées jusqu'à confirmation, reprise après rechargement).
- ✅ Tests : `tests/campus.test.mjs` (5) et `tests/campus-browser.mjs` (hôte + 3 téléphones, tout vert). Non-régression histoire, journey, architecture OK.
- 🟡 Pas encore vérifié contre le vrai Supabase depuis l'environnement de travail (accès bloqué) → workflow `campus-realtime.yml` lancé sur GitHub ; puis **partie test avec 2–3 vrais téléphones**.

### 2 novembre 2026 — « הדרכת דרך — מדריך באוטובוס » : audit, plan et prototype Savidor → Jérusalem (branche `feat/hadrachat-derech`)
- ✅ Audit, API (conditions Google : pas de contenu Routes/Places sur une carte non-Google, pas d'IA sur Street View), coûts (0 $ Google sous les plafonds), plan, base et interface : **`docs/HADRACHAT_DERECH_plan.md`**.
- ✅ `public/hadracha-engine.js` : `trigger_point` calculé depuis la durée du texte et la vitesse, `observation_point` ≠ passage, versions courtes, pas d'explication tardive, conflits sans chevauchement, lieu invisible (tunnel). Tests : `tests/hadracha.test.mjs` (9).
- ✅ `content/hadracha/savidor-jerusalem.src.json` : 15 lieux, sources du Drive typées (verbatim סיור 01, feuilles סיפור דרך סיור 5 et ירושלים, notes, IA), textes hébreux complets + courts + retour. Build OSRM/Wikipédia par `.github/workflows/hadracha.yml` → 62,2 km, routes 20 puis 1 ; 9 côtés du prof sur 9 confirmés par le calcul.
- 🟡 Tout est « estimé » : aucune visibilité vérifiée. Corridor **partiellement analysé**. `supabase/hadracha_draft.sql` : brouillon non exécuté.
- ✅ Phase 2 bis : page `hadracha.html` (aperçu seulement : `?preview=1`, non liée depuis l'accueil, `noindex`) — simulation 30–110 km/h ×1/×4/×10, GPS (`gps-engine.js`), mode manuel « הבא », מצב לימוד / תרגול (texte masqué puis révélé), voix hébraïque du téléphone si disponible, repérage « 👁️ רואים / 🚫 לא רואים » stocké dans le téléphone + export. Test navigateur `tests/hadracha-browser.mjs` (33 vérifications, S24 + ordinateur).
- ✅ (25/11) Cloudflare Workers Builds : cause trouvée dans le journal — `npx wrangler preview` exige un bloc `"previews": {}` dans `wrangler.jsonc` ; ajouté.
- ⏳ Lionel : tester la simulation à la maison, puis faire le repérage pendant une sortie vers Jérusalem (après fusion, ou via l'aperçu).

### 1er novembre 2026 — Monde 3D jouable : Césarée (branche `feature/caesarea-3d-world`, PR, non déployé)
- ✅ Recherche d'assets : aucun modèle 3D du théâtre réutilisable légalement → théâtre modélisé dans le code à partir des publications (Frova/Weiss/theatrum.de/NEAEHL), textures et ciel CC0 Poly Haven (workflow dédié).
- ✅ `world3d.html` : marche, collisions, vol, 2 époques alignées, comparaison/transparence, sélection avec sources et certitude, 5 missions, progression, 3 langues, qualité graphique, pause/reprise.
- ✅ Tests unitaires (7) + navigateur S24/ordinateur (tous verts). ⚠️ i/s non mesurées sur un vrai téléphone (rendu logiciel en test).
- ⏳ Plans de Frova/Segal/Sear, photogrammétrie de l'état actuel, GLB Blender + KTX2, validation de l'enseignant, mesure sur S24/iPhone. Voir `docs/WORLD3D_CAESAREA.md`.

### 31 octobre 2026 — Architecture classique en 3D (« אדריכלות קלאסית »)
- ✅ Demande de Lionel : « une photo 3D de tout ce qui concerne l'architecture et les noms qu'ils donnent », pas seulement Jérusalem (Beit Shean, pressoirs…), adaptée au jeu, et des questions améliorées. Termes tirés du Drive (leçon 4 du Dr Miron + sorties 5, 6, 16, 19).
- ✅ `architecture.html` : 14 maquettes, 162 éléments (hébreu + latin), jeu de zihouï en 3 types de manches, 83 questions ouvertes de type examen, banque ; points dans « המסע שלי ». Lien sur l'accueil (4 langues).
- ✅ Tests : `tests/architecture.test.mjs` (5) et `tests/architecture-browser.mjs` (S24 + ordinateur). Les 53 échecs de `npm test` liés à Postgres existaient déjà avant (identiques avec et sans ce changement).
- ⏳ La גת : aucun document du cours trouvé — contenu général à valider. Maquettes schématiques (pas de restitution exacte d'un site). Page en hébreu seulement, comme les autres pages de jeu.

### 28–29 octobre 2026 — Généraliser la route 67 à tous les סיורים (« סיפורי דרך »)
- ✅ **Audit Drive** : 23 dossiers (le n° 23 est apparu le 28/10), audio dans 20 d'entre eux (≈ 7,5 Go). Les `.docx` placés à côté des MP3 sont des **transcriptions ivrit.ai**, illisibles dans l'aperçu Drive. Les « Copy of … סיפור דרך » ajoutés le 28/10 sont soit des transcriptions brutes (01, 03), soit des **réécritures IA enrichies** (06, 09, 15, 17, 20, 22), soit des notes ou exercices d'élèves (02, 19). Tout est classé dans `content/tours/registry.json`.
- ✅ **Moteur commun** : `public/tour-engine.js` (validation, garde-fous de publication, examen, score, chrono, correction) + `public/parcours.html` / `parcours-app.js` (carte Leaflet, מצב לימוד avec citations du prof, côté du bus, simulation et GPS via `gps-engine.js`, מצב מבחן avec chrono, pause, correction détaillée et sources). Points : `progress.js → saveTourRun` (meilleur score d'examen par question, brouillons jamais comptés).
- ✅ **Route 67** convertie automatiquement en parcours `road67` (fichiers d'origine inchangés).
- 🧪 **Pilote סיור 01** : `content/tours/01.src.json` (20 lieux, 24 questions + questions de côté, toutes avec une citation de l'enregistrement). Statut « à vérifier », pas publié.
- ✅ Outils : `tools/build-tours.mjs` (coordonnées Wikipédia + tracé OSRM en ligne via `.github/workflows/tours.yml`, contrôle du côté prof/carte), `tools/parse-ivrit-docx.mjs`, `tools/tours-registry.mjs`. Mode d'emploi : `content/tours/README.md`.
- ✅ Tests : `tests/tours.test.mjs` (10), `tests/tours-browser.mjs` (37 vérifications S24 + ordinateur). Non-régression journey et histoire OK.
- ⏳ À faire : lire les transcriptions ivrit.ai (07, 08, 09, 10, 11, 18 — il faut les fichiers `.docx` ; voir le README), transcrire l'audio des סיורים sans texte, construire 03, valider 01.

### 27 octobre 2026 — Frise historique et quiz de 48 événements (« ציר הזמן והחידון »)
Intégration du pack de Lionel (prototypes HTML autonomes) **dans le jeu**, sans iframe.
- ✅ **Données uniques** `public/history-events.json` : 48 événements à identifiants stables (`ezra`, `masada`…), 7 périodes alignées sur les dossiers « מאורגן לפי תקופות » du Drive, lien de chaque période vers son **תקציר מאורגן** précis + dossier des leçons + תאריכון. Audit complet : `docs/AUDIT_histoire_48.md` (19 av. au lieu de 20 pour le Temple d'Hérode ; « 612 » remplacé par 614 ; 4 événements contestés hors examen).
- ✅ **Logique partagée** `public/history-data.js` (validation, questions de date à 4 choix avec leurres ≥ 5 ans, score, chronomètre avec pause, résultat versionné) ; **page** `public/history.html` + `public/history-app.js` : onglets ⏳ ציר הזמן / 🎯 חידון, navigation par ancres (le bouton retour Android ferme la fiche), recherche, filtres, fiche en feuille du bas, entraînement / examen / révision des erreurs, chronomètre 30 s (pause si l'appli passe en arrière-plan, question masquée), confettis (sauf reduced motion), reprise d'une partie après sortie ou rechargement.
- ✅ **Points** (`progress.js`) : seul le **meilleur score d'examen par événement** compte (≤ 290, compatible avec la borne serveur `points ≤ answered × 300`) ; anti-doublon par `runId` ; l'entraînement ne compte pas ; l'activité compte pour la série de jours. Événement `moreh-dereh:quiz-complete` émis en fin de partie.
- ✅ **Entrées** : tuile d'accueil (4 langues), carte dans « המסע שלי », bouton ⏳ dans Jérusalem 3D (période correspondante) et dans les sites 3D liés (Massada, Hérodion, Césarée, Banias, Tsippori, Beit Shearim). Hors ligne : ajouté à `sw.js` (cache v24).
- ✅ Tests : `tests/history.test.mjs` (9 tests) ; `tests/history-browser.mjs` (≈ 70 vérifications, Galaxy S24 360×780 + ordinateur 1280×800). Non-régression : journey, sites 3D, Jérusalem 3D OK.
- ⏳ À trancher par Lionel : Bar Kokhba 131/132, remplacement de « 612 », liste des dates `external` (voir l'audit). Questions « personnages / causes / ordre chronologique » : registre `QUESTION_TYPES` prêt, contenu à écrire.

### 24 octobre 2026 — Suivi du joueur + motivation quotidienne
Objectif : rendre le jeu plus motivant et donner un vrai suivi de progression.

- ✅ **`progress.js`** : enregistre l'activité de chaque jour (questions répondues / justes, 120 jours max), calcule la **série de jours joués 🔥**, le **% de réussite**, la liste des **erreurs jamais corrigées**, et le **défi du jour** (5 questions : 2 קל, 2 בינוני, 1 קשה — tirage selon la date, donc **identique pour toute la classe** ; seul le premier essai du jour compte). Tout reste sur le téléphone ; rien de nouveau n'est envoyé au serveur.
- ✅ **`journey.html` « 📈 המסע שלי »** : points, étoiles, série de jours, précision ; carte « אתגר היום » ; carte « N טעויות לתיקון » ; suggestion « הכוכב הבא » (reprendre le niveau commencé) ; graphique des 14 derniers jours ; grille des 22 סיורים × 3 niveaux (★ ou % avancé, un tap ouvre le niveau).
- ✅ **Jeu** : mode `daily` (fin de partie avec grille 🟩🟥, série, bouton 📤 partage WhatsApp) et mode `review` (rejoue uniquement les questions ratées ; corrigée = sort de la liste). En fin de partie normale : bouton « 🔁 לתקן N טעויות ». La pastille en haut affiche maintenant points · ⭐ · 🔥 et mène à « המסע שלי ».
- ✅ **Accueil** : deux nouvelles tuiles (☀️ défi du jour, 📈 mon parcours) avec l'état en direct (résultat du jour, série, erreurs), traduites en 4 langues.
- ✅ Tests : `tests/journey.test.mjs` (4 tests) ; `tests/journey-browser.mjs` (parcours complet sur téléphone 390×844 : accueil → défi → suivi → révision, 16 vérifications OK).
- ℹ️ 3 tests base de données échouaient **déjà avant** cette session (rôles publics, confidentialité LIVE, migration V2) — sur Postgres local ; à examiner séparément.

### 25 octobre 2026 — Jérusalem 3D, phase 1
- ✅ Audit historique et technique (document Claude « Audit — Jérusalem 3D ») ; décision de Lionel : **11 périodes**, **le Drive d'abord**, recherches en ligne en complément (« autre avis » affiché, jamais en remplacement).
- ✅ `jerusalem3d.html` + `jerusalem3d/app.js` (three.js 0.169 copié dans `vendor/three/`) : relief réel, murailles et esplanade réelles, curseur de 11 périodes, couleur selon la certitude (attesté / reconstitution / hypothèse), vestiges des périodes antérieures en gris, tracé actuel en pointillé, fiches en 4 langues avec sources (📄 Drive, 📜 source antique, 🌐 en ligne), liste des sites, plan 2D (sans WebGL ou au choix).
- ✅ `jerusalem3d/monuments.json` : 49 fiches, identifiants stables `jerusalem_*`, `quiz3dEnabled: false`. Les éléments sans position fiable (Hippicus, Mariamne, 1re/2e/3e murailles, camp de la Xe légion…) restent dans la liste, **sans position inventée**.
- ✅ `jerusalem3d/geo.json` généré par `tools/build-jerusalem3d.mjs` (workflow « Jérusalem 3D — géographie ») : 35 repères Wikidata, murailles et contours OpenStreetMap, relief SRTM 30 m. Aucune coordonnée saisie à la main.
- ✅ Entrée : bouton « 🏛️ העיר העתיקה בתלת-ממד » dans les fiches des סיורים 11, 12, 13 et 18 de la carte. Hors ligne : ajouté à `sw.js`.
- ✅ Tests : `tests/jerusalem3d.test.mjs` (4) ; `tests/jerusalem3d-browser.mjs` (14 vérifications sur téléphone 390×844, WebGL).
- ⚠️ Contradictions Drive ↔ en ligne affichées dans les fiches : Gihon (datation), porte de Damas (1561 / 1537), carte de Madaba (croisée / VIe s.). Omar « 3e calife » : non repris dans les fiches.
- ⏳ Reste : tracés des murailles antiques (plans géoréférencés à obtenir), repère du Cardo (aucune coordonnée Wikidata), éviter le chevauchement d'étiquettes dans la Cité de David, administration des fiches (table Supabase), phase 2 (quiz 3D) **interdite sans accord**.

### 25 octobre 2026 (après-midi) — Murailles par époque + rendu 3D
- ✅ **11 tracés de murailles** (`wallline` dans `monuments.json`), chacun avec sa couleur, son niveau de certitude et ses sources : cananéenne, Premier Temple (Ézéchias), Néhémie, première muraille hasmonéenne, deuxième muraille, troisième muraille (ligne nord maximaliste **et** variante minimaliste), Aelia, Eudocie, fatimide, Soliman. Période ayyoubide : aucune muraille (rasée en 1219).
- Méthode : texte du Drive d'abord ; points de passage = repères Wikidata (tour de David, Kishle, tour israélite, muraille large, cimetière protestant/porte des Esséniens, Siloé, Gihon, structure à degrés, Ophel, Muristan, Alexander Nevsky…), angles réels de l'esplanade (OSM), et **coordonnées ITM publiées par Spiezer 2023** pour la troisième muraille (converties avec pyproj ; contrôle : l'Institut Albright tombe à ~100 m du coude). Chaque fiche dit que le tracé entre deux points est schématique.
- ✅ **Mode « 🧱 השוואת חומות »** : toutes les murailles de toutes les époques ensemble, en 3D et en 2D, avec cases pour en masquer.
- ✅ Rendu 3D : murailles en volume qui suivent le relief, ombres portées, relief ombré et lissé, ciel en dégradé, bouton 🗺️ carte de fond OpenStreetMap drapée (non vérifiable dans l'environnement de test : tuiles bloquées), bâtiments actuels OSM récupérés au déploiement (`tools/build-jerusalem3d-buildings.mjs`), en fantôme pour les périodes anciennes.
- ⏳ Reste : porte des Esséniens sans coordonnée propre ; tracé exact entre les points (plans publiés à géoréférencer) ; vérifier sur un vrai téléphone la carte de fond et les bâtiments.

### 25 octobre 2026 (soir) — Jérusalem 3D « qualité télévision »
Demande de Lionel : modèle 3D le plus précis possible, bâtiments importants en 3D, rendu présentable à la télévision.
- ✅ **Bibliothèque de modèles** `jerusalem3d/models.js` (dimensions tirées des sources, notées dans le code) : Second Temple d'après le traité Middot et Josèphe (cours, portes, porte de Nicanor, autel 32 coudées, sanctuaire 100 × 100 × 100, façade dorée, épis du toit) ; portiques doubles (Josèphe 5.190) ; Portique royal (Ant. 15.410–420) ; arc de Robinson ; arc de Wilson (15 m de large, Weizmann 2020) ; portes de Houlda et escaliers du sud (64 m, document « דוידסון ») ; Antonia ; Phasaël ; palais d'Hérode (schématique) ; rotonde + basilique byzantines du Saint-Sépulcre ; Néa ; Cardo ; Dôme du Rocher (octogone OSM réel, coupole dorée, faïence ottomane) ; al-Aqsa et Saint-Sépulcre actuel (emprises OSM réelles).
- ✅ **Matériaux** `jerusalem3d/materials.js` : pierre hérodienne à marges ciselées, appareil ottoman, marbre, dallage, sol calcaire — textures générées dans la page, à l'échelle réelle (m).
- ✅ **Rendu** : ciel physique + éclairage d'environnement, ombres 4096, occlusion ambiante (GTAO), anticrénelage (SMAA), relief réel (×1, plus d'exagération), horizon prolongé, brume selon le cadrage, étiquettes sans chevauchement. Bouton **HD/SD** (HD par défaut sur ordinateur, SD sur téléphone).
- ✅ **🎬 Mode cinéma** : survol automatique de la période (vue d'ensemble puis orbite autour de chaque monument), sous-titres nom + dates + certitude, interface masquée. **⏺️ Enregistrement** : le même survol téléchargé en vidéo WebM (sous-titres incrustés).
- ✅ **🎨** bascule matériaux réalistes / couleurs de certitude. Les hypothèses restent translucides. Fiches des modèles reconstitués : mention « 📐 dimensions d'après les sources ; détails reconstitués ».
- ✅ Fiches nouvelles : portiques doubles, arc de Wilson (avec débat de datation). Antonia décalée pour jouxter l'esplanade sans la recouvrir (noté dans la fiche).
- ✅ Tests : `tests/jerusalem3d.test.mjs` (7, dont résolution de tous les modules + cache hors ligne) ; `tests/jerusalem3d-browser.mjs` (22 vérifications sur téléphone, dont cinéma et vidéo). Captures HD 1920×1080 faites en rendu logiciel.
- ⚠️ Non vérifiable ici : fluidité sur une vraie carte graphique / un vrai téléphone (l'environnement de test est un rendu logiciel lent), carte de fond et bâtiments OSM. **À tester sur l'ordinateur qui servira à l'émission** (HD) et sur un téléphone (SD).
- ⏳ Reste : maisons de la ville ancienne non représentées (aucune donnée fiable — volontaire) ; Hippicus et Mariamne sans position ; phase 2 (quiz 3D) toujours interdite sans accord.

### 25 octobre 2026 (fin d'après-midi) — Tours d'Hérode, portes, Cardo, murailles plus lisibles
- ✅ **Hippicus et Mariamne** dessinées d'après Josèphe (Guerre 5.161–175) : Hippicus 25 × 25 coudées, 80 de haut (plein, réservoir, maison à deux étages, tourelles) ; Mariamne 20 × 20, 50 de haut, étages plus ornés. Josèphe dit seulement qu'elles étaient « tout près » de Phasaël sur la première muraille et que celle-ci « commençait à Hippicus » : **placement schématique** (Hippicus ~36 m à l'ouest, Mariamne ~32 m à l'est), restent en **hypothèse** (translucides), noté dans les fiches.
- ✅ **Portes ottomanes** : tour-porte à arc brisé, mâchicoulis, créneaux (d'après le document du cours sur la porte de Damas) ; porte de Damas avec deux tours ; porte Dorée à double passage muré et deux coupoles. Proportions schématiques, notées.
- ✅ **Arc d'Hadrien** (période romaine–byzantine) : arc à trois baies entre deux tours, d'après le cours (סיור 18).
- ✅ **Cardo** refait selon le cours : 20 m — boutiques, colonnade, trottoir couvert, chaussée. Le cardo oriental (rue HaGai) n'est pas encore représenté.
- ✅ **Murailles** : hauteur ×2 par défaut pour la lisibilité (bouton « ↕ » dans la légende pour revenir à la hauteur réelle), bandeau de la couleur de l'époque au sommet, et **constructeur + date** sur chaque étiquette, dans la fiche (« 🏗️ Bâtie par »), dans la comparaison et dans le mode cinéma.
- ✅ **Cité de David (ville basse), période hérodienne** : rue à degrés des pèlerins (8–10 m, paliers, bordures, « bema » de 4 marches ; vers 20/30 apr. J.-C., d'après le document « דרך עולי הרגל ») de Siloé jusqu'au secteur de l'arc de Robinson (tracé schématique par Givati) ; bassin de Siloé (69 m de large, trois volées de 5 marches, côtés nord et est). Les maisons de la ville basse ne sont pas dessinées (pas de plan fiable).

### 25 octobre 2026 (soir) — Audit Jérusalem 3D et corrections prioritaires
- ✅ Audit complet (accès réels, 19 anomalies) : `docs/AUDIT_jerusalem3d.md` (copie dans le projet Claude).
- ✅ Décision de Lionel : **11 périodes + « Jérusalem aujourd'hui »**. Quiz 3D / mode examen : **toujours éteints** (pas d'autorisation explicite).
- ✅ Corrections : repère hérodien (tour nord-est, pas la Citadelle entière), mention « tour de David » ≠ tours d'Hérode, 1re muraille depuis Hippicus, cardos d'Aelia, 4e rangée du Portique royal, période « aujourd'hui » et bouton « Comparer avec aujourd'hui », fiches enrichies (fonction, événements, constructeur, vestiges) depuis le Drive, nom en 2 langues, menu ☰ Outils avec libellés, message de préparation, accès depuis tout parcours de la Vieille Ville.
- ✅ Tests : 7 tests unitaires ; 27 vérifications navigateur sur téléphone simulé.
- ✅ **Carte d'Israël** : panneau doré « 🏛️ ירושלים 3D » posé sur le mont du Temple (coordonnée Wikidata lue dans `geo.json`), hors des grappes, toujours visible ; un toucher ouvre la 3D (testé : navigation vers `jerusalem3d.html?period=5`, aucune erreur). « 3D » isolé en sens gauche-droite pour ne pas être coupé par l'hébreu.

### 25 octobre 2026 (nuit) — « Museum Edition », étape B : vrai modèle du mont du Temple
- ✅ Audit + inventaire des modèles 3D : `docs/PROPOSITION_musee_jerusalem3d.md` (copie dans le projet). Retenu : **OpenBible.info « Herod's Temple Mount », licence MIT**, sources Middot / Josèphe / fouilles, ~30 contrôles géométriques exécutés (tous OK). Écartés : modèle CGTrader (payant, aucune source), maquette du Musée d'Israël (protégée).
- ✅ Lionel valide l'intégration directe. Conversion en GLB (`tools/templemount/`), 6,6 Mo, recalé sur le contour OSM réel (écart des angles ≤ 1,9 m), affiché à la période hérodienne en mode réaliste ; nos volumes simplifiés restent en secours (échec de chargement, mode couleurs de certitude, autres périodes).
- ✅ Chaque élément du modèle est classé **A/B/C/D** et relié à une fiche (`models/temple-mount-30ce.json`) ; la fiche affiche la liste et le crédit OpenBible (MIT). Hypothèses illustratives (chaussée vers le mont des Oliviers, piscine d'Israël) translucides.
- ⚠️ Le modèle représente **vers 30 apr. J.-C.** (pas 66) ; différences mineures sur l'esplanade. Leur relief n'est pas repris : petites différences possibles au pied des murs.
- ⏳ Étapes suivantes proposées : C (fiches A/B/C/D détaillées en hébreu), D (trois tours, palais, villes haute et basse, à modéliser nous-mêmes), E (quiz — sur autorisation), F (optimisation, mesure sur Android réel).
- ✅ **Accès plus facile à la 3D** : grande bannière dorée « 🏛️ ירושלים בתלת‑ממד » en haut de l'accueil (4 langues, avant les modes de jeu), bouton « 🏛️ תלת‑ממד » dans l'en-tête des parcours de Jérusalem (סיורים 11, 12, 13, 14, 18) ; en plus du panneau sur la carte. Testé sur téléphone simulé (accueil → 3D, parcours 12 → 3D, pas de bouton sur le parcours 04) ; test du suivi joueur toujours OK.
- ✅ **Ville d'aujourd'hui en transparence** (demande de Lionel, anachronisme assumé et signalé dans la légende) : bâtiments OpenStreetMap à 36 % d'opacité dans toutes les périodes anciennes, pleins aux périodes ottomane et « aujourd'hui » ; les bâtiments de l'esplanade sont retirés de la ville fantôme. Corrigé au passage : un commentaire mal placé (audit du 25/10) avait désactivé la transparence. Vérifié avec des bâtiments d'essai (le vrai fichier n'est créé qu'au déploiement).
- ✅ **Vallées et eau (💧, menu ☰)** : Nahal Kidron (tracé OpenStreetMap), גיא בן הינום et גיא הטירופיאון calculés sur le relief SRTM (comblement des cuvettes + écoulement D8 ; écart médian avec le Kidron d'OSM 14–18 m pour une grille de 40 m) ; partie sud du Tyropéon (comblée) d'après le cours, plus transparente ; petits ravins du réseau en trait léger ; source du Gihon. Fiches en 4 langues (texte du cours « דגם ירושלים בית שני »), aussi sur le plan 2D. `geo.json` régénéré avec vallées et cours d'eau OSM.
- ✅ **Arches et vieille ville** : arc de l'Ecce Homo (Hadrien, 135 ; cours סיור 18 — מנזר האחיות מציון) ; cardo occidental et cardo oriental d'Aelia ; à la période « aujourd'hui », tronçon restauré du Cardo avec colonnade (quartier juif), et vestiges visibles aujourd'hui (Maison brûlée, quartier hérodien, muraille large, puits de Warren, piscine de Siloé).
- ✅ Tests : 7 unitaires, 30 vérifications navigateur (34 depuis le 26/10).
- ✅ **L'eau en bleu** : Cédron, Hinnom et Tyropéon dessinés en ruban bleu vif, plus large, avec un courant animé ; ravins secondaires en bleu clair ; l'eau reste bleue même en mode « couleurs de certitude » ; bassins (Siloé, piscines du modèle du mont du Temple) en bleu. Précision : ce sont des **vallées** (oueds), à sec la plupart de l'année, pas des rivières permanentes ; seule la source du Gihon coule toute l'année.
- ✅ **Muraille à Siloé** : la 1re muraille (et celle d'Eudocie) passait au milieu du bassin de Siloé ; elle passe maintenant au sud du bassin, qui est à l'intérieur de la ville, comme le dit le document du cours « השילוח » (« חומת העיר מבית שני עברה מדרום למאגר »). La rue à degrés part du bord nord du bassin. Les autres tracés n'ont pas changé depuis le début (vérifié : mêmes repères, mêmes points), sauf le départ à Hippicus.

### 26 octobre 2026 — Sélecteur d'époque bien visible, tours d'Hérode refaites
- ✅ **Époque** (choix de Lionel : « barre plus visible ») : grand bouton doré « 🕰️ nom de l'époque · dates ▾ » en bas, avec flèches ‹ › pour passer à l'époque précédente / suivante ; un toucher ouvre la liste des 12 époques en gros boutons. La bande défilante reste dessous. Testé sur téléphone simulé (412 × 860) : ouverture, choix, flèche suivante, liste refermée.
- ✅ **Tours d'Hérode** refaites d'après Josèphe (Guerre 5.161–175) : Phasaël = base pleine 20 × 20 × 20 m, parapets et bastions d'angle, galerie à colonnes de 10 coudées, tour centrale à étages et tourelles (≈ 45 m) ; Hippicus = base pleine 30 coudées, réservoir 20, maison à deux étages 25, tourelles et créneaux (40 m) ; Mariamne = base pleine 20 coudées, étages ornés de pilastres (25 m). Fenêtres étroites en plein cintre au lieu des grands carrés noirs. Mesures de Josèphe ; formes des détails reconstituées.
- ✅ Hippicus et Mariamne passent de « hypothèse » à « reconstruction argumentée » : leur existence et leurs mesures sont dans Josèphe, seule la position exacte est schématique (note conservée dans la fiche). Elles ne sont donc plus translucides. Les vraies hypothèses restent translucides, mais moins (72 % au lieu de 55 %) et sans effet « fil de fer ».
- ✅ 3e muraille (tracé Sukenik–Mayer) : part maintenant de la tour Hippicus (Josèphe 5.147), comme la 1re.

### 26 octobre 2026 (après-midi) — Massada, Césarée et Beit Shean en 3D
- ✅ Panneau « 🏛️ 3D » de la carte réduit en petit badge (58 × 28 px), un badge par site modélisé (Jérusalem, Massada, Césarée, Beit Shean).
- ✅ **Nouvelle page `site3d.html?site=…`** (moteur commun `public/sites3d/`) : même principe que Jérusalem — relief SRTM réel, positions réelles (Wikipédia/Wikidata et OpenStreetMap, identifiants cités dans les fiches), fiches en 4 langues avec sources, 3 niveaux de certitude, grand sélecteur d'époque, liste des sites, quiz 3D éteints.
- ✅ Géographie réelle générée par le workflow « Sites 3D — géographie » (`tools/build-site3d.mjs`, cadres dans `tools/site3d-sites.json`) ; fiches écrites dans `tools/site3d-data/<site>.py` (hébreu d'abord).
- ✅ **Massada** (5 époques, 17 fiches) : muraille à casemates sur le contour réel du site, palais du Nord en 3 terrasses (points OSM « terrasse supérieure / médiane / inférieure », dénivelés ≈ 20 m puis 15 m), palais occidental, entrepôts, thermes, petits palais, columbarium, piscine, synagogue, mikvé, 8 camps romains (contours OSM), rampe de siège jusqu'au « point de la brèche », église byzantine, sentier du Serpent. ⚠️ Le cours n'a pas de document détaillé sur Massada : mesures tirées de Josèphe (Guerre 7.275–319), Wikipédia et WiBiLex.
- ✅ **Césarée** (8 époques, 15 fiches, surtout d'après סיור 15) : théâtre (orientation et rayon tirés du contour OSM), palais du promontoire (piscine 35 × 18 m), hippo-stade d'Hérode, port Sébastos (môles 500 m et 275 m — tracé schématique), temple d'Auguste et Rome (position estimée → « hypothèse »), aqueduc haut (tracé OSM), thermes, synagogue, hippodrome oriental, pierre de Pilate. Sans tracé dans les données (fiche seulement) : tour de Straton, mithraeum, muraille byzantine, ville croisée, village bosniaque.
- ✅ **Beit Shean** (7 époques, 16 fiches, d'après סיור 19) : tell, résidence du gouverneur égyptien (23 × 22 m, position estimée), mort de Saül, temple du tell (hypothèse), Tel Iztabba, théâtre, rues Palladius et Silvanus, temple romain, nymphée, amphithéâtre, thermes, pont, Nahal Harod, séisme de 749. Muraille byzantine : fiche seulement.
- ✅ Accès : badges sur la carte, 3 boutons sous la bannière de l'accueil, bouton « 🏛️ תלת‑ממד » dans les parcours 15 (Césarée) et 19 (Beit Shean).
- ⏳ À vérifier par Lionel sur téléphone réel ; plans des murailles byzantines/croisées et du temple de Césarée à ajouter si un plan géoréférencé est disponible.

### 26 octobre 2026 (soir) — 17 sites 3D de plus (20 au total)
- ✅ En ligne (commit 88319cf) : Hérodion, Megiddo, Tsippori, Gamla, Arad, Beer-Sheva, Qumrân, Banias, Nimrod, Beit Guvrin–Marésha, Lakhish, Qeiyafa, Beit Shearim, Apollonia, Ein Gedi, Beit Alpha, Baram (+ Massada, Césarée, Beit Shean). Fiches en 4 langues tirées des documents du cours (Drive) ; positions OSM/Wikidata ; ce qui n'est pas dans les données reste en fiche « sans position ».
- ✅ Accès : badges carte, rangée défilante sur l'accueil (générée par `tools/site3d-data/integrate.py`), bouton 3D dans les parcours 01, 03, 04, 05, 06, 15, 16, 17, 19, 21, 22 (un site par parcours ; les autres via le menu « autres sites »).
- ✅ Moteur : la mer n'inonde plus les creux à l'intérieur des terres (remplissage depuis le bord) ; pierre « moellons ».
- ✅ Tests : 41 unitaires sites 3D ; navigateur (téléphone simulé) sur les 20 sites — chargement, monuments placés, étiquettes, sans erreur.
- ⛔ Non faits (données insuffisantes, rien inventé) : Soussia (seule la localité moderne est cartographiée), Shiloh (seul le contour du parc), Atlit (château en zone militaire, cours = géologie).
- ⏳ Schématique à améliorer : rampe de Lakhish, enceinte de Qeiyafa (ellipse passant par les 2 portes), dimensions de Beit Alpha et Baram (absentes des résumés).
- ⏳ « מדריך למדריך » de רט״ג (Lakhish, Apollonia) : PDF non accessibles depuis la session — à déposer dans le Drive.

### 28 octobre 2026 — Accueil épuré, barre d'onglets, espace guide
Constat de Lionel : « trop de choses, plus du tout ergonomique ». L'accueil comptait 39 boutons sur 2,5 écrans de téléphone, mélangeait outils élèves et outils guide, et avait des doublons (titre « Choisir un mode » ×2, « quatre façons » pour 5 modes, carte / visite guidée, micro / écran du guide).
- ✅ **`index.html` refait** : tient sur un seul écran (390×844). Trois blocs : **Aujourd'hui** (défi du jour + « Mon parcours » avec série et erreurs en direct), **Jouer** (visite guidée sur la carte, Solo, Anecdotes), **Explorer en 3D** (Jérusalem + les 20 sites en une ligne). Lien discret « Je suis guide ». Rien n'est supprimé : tout reste accessible.
- ✅ **`tabbar.js`** (nouveau, partagé) : barre d'onglets fixe Accueil · Carte · Parcours · Classe · Plus. « Plus » ouvre un panneau : bibliothèque, communauté, ajouter un document, créer un parcours, espace guide, signaler un bug. 4 langues. Ajoutée à l'accueil, `journey.html`, `class.html` et `guide.html` (pas aux pages de jeu plein écran ni à la carte).
- ✅ **`guide.html`** (nouveau) : espace guide — sortie avec micro, lien pour les élèves, écran du guide direct, simulation. 4 langues.
- ✅ `journey.html` : bouton flottant « idée/bug » retiré (il est dans « Plus »). `sw.js` : cache `v29-accueil`, `guide.html` et `tabbar.js` hors ligne.
- ✅ Tests : `community.test.mjs` adapté (les liens communauté passent par `tabbar.js`) ; tests navigateur journey, carte et sites 3D verts. Les échecs restants sont les tests base de données (Postgres absent), identiques avant/après.

### 28 octobre 2026 (suite) — Quiz des dates mis en ligne
La frise + quiz des 48 événements (branche `feature/frise-quiz-histoire`, demande #1) n'avait jamais été fusionnée : Lionel ne la voyait pas dans l'appli.
- ✅ Fusion dans `main` avec le nouvel accueil : carte **« ⏳ Quiz dates et événements »** en tête de « Jouer » (ouvre `history.html#/quiz`, progression ✅ N/48 · 🏆 points), lien « Voir la frise par période » (`#/timeline`). 4 langues.
- ✅ `sw.js` : cache `v31-quiz-dates`, fichiers `history*` hors ligne. `tests/history-browser.mjs` adapté (la carte ouvre le quiz, la frise par le lien). Tests history (unitaires + 66 vérifications S24/ordinateur), journey et carte : verts.
- ⏳ Toujours à trancher par Lionel (voir `docs/AUDIT_histoire_48.md`) : Bar Kokhba 131/132, Esdras, crucifixion, Aelia Capitolina (hors examen en attendant), « 614 » à la place de « 612 ».

### 28 octobre 2026 (nuit) — Quiz des dates : 6 types de questions, plusieurs réponses
Demande de Lionel : beaucoup plus de questions différentes, pouvoir inverser (« que s'est-il passé en 70 ? »), et des QCM à plusieurs réponses.
- ✅ `history-data.js` : nouveaux types dans `QUESTION_TYPES` — **inverse** (`event`, « מה קרה בשנת …? »), **ordre** (`first`, « קרה ראשון / אחרון »), **siècle** (`century`), **plusieurs réponses** (`multiPeriod` « שייכים לתקופת … », `multiBefore` « קרו לפני … »). Garde-fous : jamais deux événements à moins de 10 ans l'un de l'autre dans une même question (ni leurs années alternatives), pas de siècle pour une année à ±5 ans d'un changement de siècle, pas de question de période pour un événement à la frontière de deux périodes. En examen, seules des dates sûres (`examReady`) apparaissent, y compris dans les options.
- ✅ `buildRun` : un même événement revient sous d'autres types → jusqu'à ~250 questions différentes en « mélangé » (parties de 10, 20, 40 ou 60). `TYPE_GROUPS` : mélangé (défaut), année, inverse, plusieurs réponses, ordre/siècles.
- ✅ Écran : choix du type de questions ; QCM = cocher puis « ✔ בדיקה » (45 s au lieu de 30) ; correction avec **l'année de chaque option**, dans l'ordre du temps ; récapitulatif de fin avec la question et la bonne réponse. Clavier : 1–9 pour cocher, Entrée pour valider.
- ✅ Tests : `history.test.mjs` (10, dont un test de ~7 000 questions générées), `history-browser.mjs` (82 vérifications, dont un parcours « types de questions » sur S24). Cache hors ligne v32.

### 28 octobre 2026 (nuit, suite) — Précisions demandées par Lionel
- ✅ Questions à plusieurs réponses : une consigne sous la question dit **combien** de réponses sont justes (« ☑️ כאן יש 2 תשובות נכונות — סמנו את כולן ») ; même info dans l'étiquette et sur le bouton « בדיקה (1 מתוך 2 נבחרו) ».
- ✅ Toutes les années des textes (`yearText`, descriptions, notes) précisent **לפנה״ס / לספירה** (46 corrections dans `history-events.json`, ex. « 132 לספירה (בתאריכון: 131 לספירה) »). Nouveau test : aucune année sans ère dans les données ni dans les questions générées.

### 13 novembre 2026 — Mission d'examen : מבחן אמצע de Benny (חלק ב׳)
Photo du sujet envoyée par Lionel (3 questions, une au choix, 5 courtes + 1 longue).
- ✅ 3 missions « 📝 מדף התרגול של המרצה » (`source: prof`), énoncés recopiés tels quels : **js3** הרי יהודה ירושלים → באר שבע (longue : הרודיון), **va3** קריית שמונה → בית שאן (longue : מפעל נהריים), **jd3** אלמוג → נאות הכיכר (longue : קומראן). Ancres ajoutées : באר שבע, קריית שמונה, אלמוג, נאות הכיכר.
- ⚠️ Sans page dans le cours (signalé dans la mission) : מצודה צלבנית et תצפית en הר חברון, מפעל נהריים, עינות צוקים ; ראש פינה / תל חי / באר שבע ottomane sont dans d'autres fichiers de région.

### 19 novembre 2026 — « חידון חזרה » devient « חידון על הדרך » + quiz Via Dolorosa (Claude)
- ✅ Renommage dans l'interface : titre et h1 de `return-bus.html`, carte de l'accueil, titres des JSON du 12.11. Le nom de fichier `return-bus` est inchangé (les liens existants marchent toujours).
- ✅ Nouveau quiz du 19.11 : `public/return-bus/2026-11-19.json` (+ copie dans `content/`), **64 questions** sur 9 étapes (גן הקבר, סנטה אנה, אנטוניה/ליתוסטרוטוס, תחנות 3–9, רחבת הכנסייה, גולגולתא, אדיקולה, emplacements inférieurs, rappels historiques). Chaque question a un champ `source` vers l'un des deux documents du dossier de la sortie : « חוברת הכנה לסיור: הוויה דולורוזה וכנסיית הקבר » et « חוברת הכנה לסיור: גן הקבר » (חנה בנדקובסקי). Fait écarté car les deux documents se contredisent : le siècle d'arrivée des Franciscains (XIIIe ou XIVe).
- ✅ Accueil : la carte mène au quiz du 19.11, avec un second lien vers celui du 12.11 (libellé corrigé : 125 questions et non 25).
- ✅ Testé en navigateur (Chromium, 360×780) : chargement, 64 questions jouées jusqu'au bout, pas de débordement, aucune erreur console. Pas vérifié sur un vrai téléphone.

### 19 novembre 2026 (soir) — Quiz du 19.11 complété depuis les enregistrements de la sortie (Claude)
- ✅ 23 enregistrements du jour (dossier Drive de Lionel, ≈ 4 h 30) transcrits sur GitHub Actions avec le modèle ivrit.ai (`.github/workflows/transcribe.yml`, `tools/transcribe/`), 32 tranches de 15 min en parallèle. Le texte est chiffré avec une clé publique avant de quitter chaque machine : rien de lisible dans le dépôt, les journaux ni les artefacts. Les transcriptions ne sont pas versionnées.
- Accès : copies temporaires dans un dossier Drive partagé « lecteur avec le lien », mis à la corbeille juste après (les originaux sont restés privés). ⏳ Lionel peut vider la corbeille : dossier « tmp-transcription-19.11 (à supprimer) ».
- ✅ `public/return-bus/2026-11-19.json` (+ copie `content/`) : **+208 questions** tirées de ce que la guide a dit (272 au total), 2 nouvelles étapes : « העדות והזרמים הנוצריים » et « טיפים להדרכה ולמבחן ». Chaque question a `source` (lien Drive de l'enregistrement), `sourceRecording`, `sourceTime`, `sourceQuote` (citation exacte, vérifiée par script) et `sourceType` « הקלטה מהסיור (תמלול אוטומטי) » : **tirées d'une transcription automatique, pas relues par un humain.**
- Écartés : passages inaudibles ou déformés, logistique, et les contradictions (procès de Jésus au mont Sion « au 5e siècle » contre « après la conquête perse » ; accord Israël–Vatican 1964/1967 ; église devenue mosquée à la conquête arabe).
- ✅ Testé en navigateur (Chromium, 360×780) : les 272 questions jouées jusqu'au bout, pas de débordement, aucune erreur console. Pas vérifié sur un vrai téléphone.

### 19 novembre 2026 (nuit) — 📘 Fiches de révision « דפי חזרה » (Claude)
- ✅ `fiches.html` (+ `fiches.css`, `fiches.js`) : une fiche par סיור, soit les 22 du cours et les deux sorties à Jérusalem (12.11 et 19.11). Chaque fiche contient le fil rouge en une phrase, les étapes numérotées dans l'ordre du parcours, « ⭐ חובה לדעת », les points par lieu, une frise des dates, les mots à connaître et un truc pour retenir.
- ✅ Mode **🧠 שינון** : les réponses sont cachées, un tap les révèle. Bouton « ✅ אני יודע/ת » par étape, avec la progression gardée sur le téléphone. Impression/PDF. Bouton « 🎯 לבחון את עצמי » vers le quiz du סיור. Recherche. Lien depuis l'accueil, sous la carte du חידון על הדרך.
- ✅ Contenu : `content/fiches/*.json` → `tools/build-fiches.mjs` (`npm run build:fiches`) → `public/fiches/`. **Chaque point cite les qid des questions du jeu dont il est tiré** (banque `guided-quiz.json` ou `return-bus/<date>.json`). Le script refuse un qid inconnu, ou un chiffre absent des faits cités, puis remplace les qid par les liens sources (📄). Total : 1 279 points. Rédaction par Claude à partir de la banque, sans relecture humaine.
- ✅ Corrigé au passage dans le quiz du 12.11 : 3 questions dont la bonne réponse contredisait l'explication (`har-hazeitim-cen-7`, `-8`, `-10`). L'indice de réponse est aligné sur l'explication, la question n'est pas supprimée.
- ✅ Quiz du 19.11 : `via-dolorosa-rec-041` est retirée (271 questions). Elle disait que la muraille ottomane suit la 2e muraille, ce qui contredit la brochure : la Golgotha était hors de la 2e muraille.
- Écartés des fiches : la date de fondation de la colonie yéménite de Silwan (1882 ou 1885) et la largeur du קארדו (20 ou 22 m).
- ✅ Tests : `tests/fiches.test.mjs` (3). Navigateur 360×780 et 1280×860 : 24 fiches ouvertes, aucun débordement, mode שינון, progression gardée après rechargement, lien vers le quiz, aucune erreur console. Pas vérifié sur un vrai téléphone.

### 5 décembre 2026 — 🌿 Fiche רט״ג du jour : נחל תנינים (Claude, branche `claude/rtg-quotidien`, PR non fusionnée)
- Règle de Lionel du 4 décembre : une fiche רט״ג par jour, dans une seule PR qui s'allonge. Journal : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- ✅ שמורת טבע נחל תנינים : cinq repères, un conseil, trois stations, trois exercices, d'après les pages 1–2 de la brochure officielle. Lue sur la copie du Drive (même SHA-256 que l'import), car parks.org.il n'est pas accessible depuis la session et l'artefact `rtg-text` a expiré.
- ⏳ Écarté, à trancher par Lionel : qui a construit le barrage (Romains selon la brochure, Byzantins selon le cours) et les dates de l'assèchement des marais (1922 ou début des années 1930).
- Couverture du module : 22 lieux, 21 sélections partielles, 0 audit intégral ; 35/100 sources prioritaires. Carte : 18 lieux faits sur 46, 28 restent.
- Tests רט״ג : 42/42. `npm test` : 231 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL dans la session). Testé en navigateur (Chromium, 390×844). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 6 décembre 2026 — 🌿 Fiche רט״ג du jour : נבי סמואל (Claude, branche `claude/rtg-quotidien`, PR non fusionnée)
- 🔧 `rtg-text-out.yml` réparé avec l'accord de Lionel : quand l'artefact `rtg-text` a expiré, il télécharge le PDF officiel depuis parks.org.il et le refuse si son SHA-256 diffère de l'inventaire.
- ✅ פארק (גן לאומי) נבי סמואל : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages). Lue sur le **texte extrait** du PDF (pages non vues en image). Document `68a01dbb8966` reclassé « brochure » (101 documents prioritaires).
- ⏳ Écarté, à trancher par Lionel : l'altitude (885 m selon la brochure, 908 m selon le cours).
- Couverture du module : 23 lieux, 22 sélections partielles, 0 audit intégral ; 36/101 sources prioritaires. Carte : 19 lieux faits sur 46, 27 restent.
- Tests רט״ג : 43/43. `npm test` : 231 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 7 décembre 2026 — 🌿 Fiche רט״ג du jour : תל באר שבע (Claude, branche `claude/rtg-quotidien`, PR non fusionnée)
- ✅ גן לאומי תל באר שבע : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, copie du Drive au même SHA-256 que l'inventaire, pages lues en image). Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- ⏳ Écarté, à trancher par Lionel : où les pierres de l'autel ont été trouvées (בית המחסנים selon la brochure, מבנה המרתפים selon le cours) et la date de la réforme (fin du VIIIe siècle selon la brochure, autre chose dans les notes du cours).
- Lieu écarté sans fiche : כנסיית הקבר (pas un site de רט״ג, aucun document officiel sur le lieu).
- Couverture du module : 24 lieux, 23 sélections partielles, 0 audit intégral ; 37/101 sources prioritaires. Carte : 20 lieux faits sur 46, 1 écarté, 25 restent.
- Tests רט״ג : 44/44. `npm test` : 231 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 7 décembre 2026 (2e passage) — 🌿 Fiche רט״ג : עין גדי (Claude, branche `claude/rtg-quotidien`, PR non fusionnée)
- Nouvelle cadence fixée par Lionel le 7 décembre : six passages par jour, une fiche par passage. La PR #148 étant fusionnée, la branche repart de `main`.
- ✅ שמורת טבע עין גדי (lieu de la carte : בית הכנסת העתיק ותולדות היישוב) : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF téléchargé de parks.org.il par `rtg-text-out` le 6 décembre, SHA-256 de l'inventaire). **Lu sur le texte extrait seulement, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- ⏳ Écarté, à trancher par Lionel : la fin du village juif (milieu du VIe siècle selon la brochure, 614 selon le cours) et le début de l'habitat à תל גורן (VIIe siècle av. J.-C. selon la brochure, IXe–VIIe selon le cours).
- Lieu écarté sans fiche : ראש פינה (la moshava n'est pas un site de רט״ג ; seul un article de magazine sur la réserve de נחל ראש פינה existe).
- Couverture du module : 25 lieux, 24 sélections partielles, 0 audit intégral ; 38/101 sources prioritaires. Carte : 21 lieux faits sur 46, 2 écartés, 23 restent.
- Tests רט״ג : 45/45. `npm test` : 232 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 7 décembre 2026 (3e passage) — 🌿 Fiche רט״ג : קיסריה (Claude, branche `claude/rtg-quotidien`, PR #152 non fusionnée)
- ✅ גן לאומי קיסריה : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, copie de la bibliothèque RTG du Drive, SHA-256 de l'inventaire, **pages vues en image**). Une seule fiche pour les deux entrées de la carte (קיסריה של הורדוס ; ארמון השונית וההיפוסטדיום) : à confirmer par Lionel. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- ⏳ Écarté, à trancher par Lionel : la langue du nom « סבסטוס » (latin selon la brochure, grec selon le cours) et la fin de la ville croisée (1265 selon la brochure, 1291 selon le cours).
- Lieux écartés sans fiche (aucun document officiel de רט״ג dont ils sont le sujet) : אגמון החולה, שמורת המסרק, « עולים על כביש 6 », הר גריזים, דליית אל-כרמל, ראש הנקרה.
- Couverture du module : 26 lieux, 25 sélections partielles, 0 audit intégral ; 39/101 sources prioritaires. Carte : 23 lieux faits sur 46, 8 écartés, 15 restent.
- Tests רט״ג : 46/46. `npm test` : 232 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 7 décembre 2026 (4e passage) — 🌿 Fiche רט״ג : מבצר נמרוד (Claude, branche `claude/rtg-quotidien`, PR #156 fusionnée le 7 décembre)
- La PR #152 étant fusionnée, la branche repart de `main`.
- ✅ גן לאומי מבצר נמרוד : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF téléchargé de parks.org.il par `rtg-text-out` le 6 décembre, SHA-256 de l'inventaire). **Lu sur le texte extrait seulement, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- ⏳ Écarté, à trancher par Lionel : qui a fait bâtir la forteresse et quand (אל-מועט'ם en 1227 selon la brochure, אל-כאמל en 1228 selon un exercice d'élève), et si elle a été attaquée puis détruite par les Mongols (brochure) ou jamais attaquée et détruite par les séismes (exercices d'élèves).
- Lieux écartés sans fiche (ni brochure ni guide de רט״ג dont ils sont le sujet) : חניון גבעתי, חורבת קיאפה, עין קשתות, בת שלמה.
- Couverture du module : 27 lieux, 26 sélections partielles, 0 audit intégral ; 40/102 sources prioritaires. Carte : 24 lieux faits sur 46, 12 écartés, 10 restent.
- Tests רט״ג : 47/47. `npm test` : 233 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 7 décembre 2026 (5e passage) — 🌿 Fiche רט״ג : תל חברון (Claude, branche `claude/rtg-quotidien`, PR #165 fusionnée le 8 décembre)
- La PR #156 étant fusionnée, la branche repart de `main`.
- **La carte רט״ג est épuisée** : les dix derniers lieux ont été examinés ; aucun n'a de brochure ou de guide de רט״ג dont il est le sujet (היכל הספר, מערת המכפלה, שער שכם, החומה הרחבה, טיילת ארמון הנציב, רמת רחל, סטלה מאריס, סוסיתא, זכרון יעקב, מעלה לבונה). Les passages suivants prennent les brochures en hébreu de `national-coverage.json`, dans l'ordre.
- ✅ אתר ארכיאולוגי תל חברון (תל רומיידה) : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, copie Drive au SHA-256 de l'inventaire, **pages vues en image**). Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- ⏳ À trancher par Lionel : qui a bâti l'édifice de מערת המכפלה (Hérode selon la brochure ; « אין ידיעות ממשיות » selon le cours) — rien n'est publié ; et si la fiche de תל חברון doit rester visible sous le marqueur מערת המכפלה de la carte (lien automatique non modifié).
- ⚠️ Le point de la carte (31.52509, 35.10222) vient de Wikidata, déjà dans le dépôt depuis le 25 novembre ; il n'a pas pu être relu aujourd'hui (Wikipédia en hébreu inaccessible). Jours d'ouverture non publiés : la brochure et la page officielle ne disent pas la même chose.
- Couverture du module : 28 lieux, 27 sélections partielles, 0 audit intégral ; 41/102 sources prioritaires. Carte : 24 lieux avec leur propre fiche, 22 écartés, 0 restant.
- Tests רט״ג : 48/48. `npm test` : 249 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 8 décembre 2026 (1er passage) — 🌿 Fiche רט״ג : בית שערים (Claude, branche `claude/rtg-quotidien`, PR #165 fusionnée le 8 décembre)
- ✅ גן לאומי בית שערים : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF téléchargé de parks.org.il par `rtg-text-out` le 8 décembre, SHA-256 de l'inventaire). **Lu sur le texte extrait seulement, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ La brochure est reliée à la main au lieu « בית שערים — הנקרופוליס » du jeu : le calque רט״ג de la carte passe de 46 à 47 lieux. À dire par Lionel si ce marqueur ne convient pas.
- ⏳ Écarté, à trancher par Lionel : où la Mishna a été close (ציפורי selon la brochure, בית שערים selon le résumé du cours) ; comment Zaïd a découvert le site (brèche dans une grotte selon la brochure, chapiteau trouvé en creusant selon le cours) ; date du bloc de verre (IXe siècle selon la brochure, VIIe selon le cours).
- ⚠️ Ni la page officielle ni le point de la carte (valeur Wikidata du dépôt, 26 octobre) n'ont pu être relus : l'outil de lecture web n'a pas répondu pendant le passage automatique. La fiche ne donne ni horaire ni tarif.
- Écarté sans fiche : « בטיחה פלאייר » (annonce d'une page, pas une brochure de visite).
- Couverture du module : 29 lieux, 28 sélections partielles, 0 audit intégral ; 42/102 sources prioritaires.
- Tests רט״ג : 49/49. `npm test` : 249 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglet résumé). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 8 décembre 2026 (2e passage) — 🌿 Fiche רט״ג : פארק הבשור (אשכול) (Claude, branche `claude/rtg-quotidien`, PR #165 fusionnée le 8 décembre)
- ✅ גן לאומי פארק הבשור (אשכול) : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF téléchargé de parks.org.il par `rtg-text-out` le 8 décembre, SHA-256 de l'inventaire). **Lu sur du texte extrait, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🔧 `tools/rtg/text_out.py` sort maintenant, à côté du texte brut inchangé, une lecture où les caractères sont rangés d'après leur position sur la page : le texte brut de cette brochure sortait en morceaux, avec des chiffres déplacés. Le workflow ne commite toujours rien. Déjà sorti aussi pour בית אלפא et ארבל.
- 🗺️ Pas de lieu du jeu pour ce parc : la fiche n'apparaît que dans la liste des lieux רט״ג, pas sur la carte du jeu (47 lieux, inchangé). Le lien automatique de la brochure vers תל באר שבע (simple mention « אתרים נוספים בקרבת מקום ») est retiré.
- ⚠️ La page officielle n'a pas pu être lue (outil de lecture web sans réponse pendant le passage automatique) : ni horaire ni tarif. Point de la carte : Wikipédia en anglais, copie du 4 septembre 2026. Région « הנגב הצפוני » provisoire (la brochure dit « הנגב המערבי »).
- Aucun document du cours sur ce parc ; aucun fait écarté pour contradiction.
- Couverture du module : 30 lieux, 29 sélections partielles, 0 audit intégral ; 43/102 sources prioritaires.
- Tests רט״ג : 50/50. `npm test` : 249 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, trois onglets). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 8 décembre 2026 (3e passage) — 🌿 Fiche רט״ג : בית אלפא (Claude, branche `claude/rtg-quotidien`, PR #165 fusionnée le 8 décembre)
- ✅ גן לאומי בית אלפא : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF téléchargé de parks.org.il par `rtg-text-out` le 8 décembre, SHA-256 de l'inventaire). **Lu sur du texte extrait, pages de l'édition en hébreu non vues en image** ; l'édition anglaise (copie Drive) a été regardée en image pour comparaison seulement. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Nouveau marqueur רט״ג sur la carte : « בית הכנסת העתיק בית אלפא » (48 lieux). Le lien automatique de la brochure vers מעיין חרוד (simple mention en couverture) est retiré.
- ⚠️ Non publié, à trancher par Lionel : l'année et les auteurs de la découverte (1928 ou 1929), les animaux du char d'Hélios (chevaux ou « שוורים » selon les documents du cours), la galerie des femmes, les années 517–528 données par la brochure pour Justin Ier.
- Couverture du module : 31 lieux, 30 sélections partielles, 0 audit intégral ; 44/102 sources prioritaires.
- Tests רט״ג : 51/51. `npm test` : 249 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 8 décembre 2026 (4e passage) — 🌿 Fiche רט״ג : ארבל (Claude, branche `claude/rtg-quotidien`, PR #165 fusionnée le 8 décembre)
- ✅ גן לאומי ושמורת טבע ארבל : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF téléchargé de parks.org.il par `rtg-text-out` le 8 décembre, SHA-256 de l'inventaire). **Lu sur du texte extrait, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour ארבל : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (48 lieux, inchangé). Région « הגליל התחתון » provisoire.
- ⚠️ Non publié, à trancher par Lionel : les références que la brochure donne pour מקבים et pour Josèphe (« קדמוניות יב 421 »), non recoupées. Aucun document du cours sur ce parc ; aucun fait écarté pour contradiction.
- ℹ️ Page officielle lue le 8 décembre : l'entrée de la synagogue est interdite à cause d'une fouille ; la fiche le dit.
- Couverture du module : 32 lieux, 31 sélections partielles, 0 audit intégral ; 45/102 sources prioritaires.
- Tests רט״ג : 52/52. `npm test` : 249 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglet résumé et page du document). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 8 décembre 2026 (5e passage) — 🌿 Fiche רט״ג : חורשת טל (Claude, branche `claude/rtg-quotidien`, PR #165 fusionnée le 8 décembre)
- ✅ גן לאומי חורשת טל : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF téléchargé de parks.org.il par `rtg-text-out` le 8 décembre, SHA-256 de l'inventaire). **Lu sur du texte extrait, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour חורשת טל : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (48 lieux, inchangé). Région « הגליל העליון והחולה » vérifiée dans la brochure. Le plan du camping (`0765cccde748`) n'est pas une source.
- ⚠️ Non publié, à trancher par Lionel : l'âge des chênes (brochure : moins de 200 ans ; page « מסלול » de רט״ג : environ 350 ans, peut-être 400). Aucun document du cours sur ce parc.
- ℹ️ Page officielle du parc non lue (outil de lecture web sans autorisation pendant le passage automatique) : ni horaire ni tarif.
- Couverture du module : 33 lieux, 32 sélections partielles, 0 audit intégral ; 46/102 sources prioritaires.
- Tests רט״ג : 53/53. `npm test` : 249 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé, guide et entraînement). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 8 décembre 2026 (6e passage) — 🌿 Fiche רט״ג : תל אפק (אנטיפטריס) (Claude, branche `claude/rtg-quotidien`, PR #165 fusionnée le 8 décembre)
- ✅ גן לאומי ירקון – תל אפק (אנטיפטריס) : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle du parc (2 pages, PDF téléchargé de parks.org.il par `rtg-text-out` le 8 décembre, SHA-256 de l'inventaire). **Lu sur du texte extrait et converti depuis une ancienne police, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Nouvelle fiche, distincte de « מקורות הירקון » (qui vient du guide officiel et n'est pas touchée) : la brochure traite les deux ensembles du parc, la fiche seulement תל אפק. **À confirmer par Lionel.** Pas de lieu du jeu : la fiche n'est pas sur la carte du jeu (48 lieux, inchangé). Région « מרכז הארץ » provisoire.
- ⚠️ Non publié, à trancher par Lionel (brochure et cours ne s'accordent pas) : le nom turc de la forteresse (« בינאר באשי » / « מינאר באשי »), l'époque du palais égyptien (bronze récent / bronze moyen), l'époque du cardo (ville romaine tardive / ville d'Hérode).
- ℹ️ Point de la carte repris du calque תנ״ך (récupéré le 25 novembre), pas relu aujourd'hui ; page officielle du parc non lue (outil de lecture web sans autorisation pendant le passage automatique) : ni horaire ni tarif.
- Couverture du module : 34 lieux, 33 sélections partielles, 0 audit intégral ; 47/102 sources prioritaires.
- Tests רט״ג : 54/54. `npm test` : 249 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide, accueil de l'entraînement). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 9 décembre 2026 (1er passage) — 🌿 Fiche רט״ג : כורזים (Claude, branche `claude/rtg-quotidien` recréée depuis `main`, PR #179 non fusionnée)
- ✅ גן לאומי כורזים : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF téléchargé de parks.org.il par `rtg-text-out` le 8 décembre, SHA-256 de l'inventaire). **Lu sur du texte extrait, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour כורזים : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (48 lieux, inchangé). Région « הגליל העליון והחולה » provisoire. Deux liens automatiques de la brochure (ראש פינה, עין קשתות : simples mentions) retirés.
- ⚠️ Non publié, à trancher par Lionel : l'âge du basalte de רמת כורזים (brochure : environ 700 000 ans ; quatre âges différents dans le cours). Aucun document du cours sur le site lui-même.
- ℹ️ Page officielle du parc lue le 9 décembre (outil de lecture web) : inscription à l'avance, entrée fermée une heure avant la fermeture. Ni horaire ni tarif publiés.
- Couverture du module : 35 lieux, 34 sélections partielles, 0 audit intégral ; 48/102 sources prioritaires.
- Tests רט״ג : 55/55. `npm test` : 257 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 9 décembre 2026 (2e passage) — 🌿 Fiche רט״ג : תל מגידו (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ גן לאומי תל מגידו : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, copie de la bibliothèque RTG du Drive, SHA-256 de l'inventaire). **Pages vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour מגידו (seulement un point d'ancrage) : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (48 lieux, inchangé). Région « העמקים, הגלבוע ובית שאן » vérifiée dans la brochure. Lien automatique vers תל באר שבע (simple mention UNESCO) retiré.
- ⚠️ Non publié, à trancher par Lionel (brochure et cours ne s'accordent pas) : le nombre de marches du système d'eau (187 et 77 / 183 ou 180 et 80), le nombre de lettres d'el-Amarna (six / sept ou cinq), qui a bâti les écuries, la porte israélite et le système d'eau.
- ℹ️ Point de la carte repris du calque תנ״ך (récupéré le 25 novembre), pas relu aujourd'hui ; page officielle du parc non lue (outil de lecture web sans autorisation pendant le passage automatique) : ni horaire ni tarif.
- Couverture du module : 36 lieux, 35 sélections partielles, 0 audit intégral ; 49/102 sources prioritaires.
- Tests רט״ג : 56/56. `npm test` : 257 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 9 décembre 2026 (3e passage) — 🌿 Fiche רט״ג : מעיין חרוד (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ גן לאומי מעיין חרוד : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF téléchargé par `rtg-text-out`, SHA-256 de l'inventaire). **Texte extrait seulement, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ La fiche est reliée au lieu du jeu `exam:valleys:ein_harod` (lien ajouté à la main) : elle apparaît sur la carte du jeu (48 lieux, inchangé). Région « העמקים, הגלבוע ובית שאן » vérifiée dans la brochure.
- ⚠️ Non publié, à trancher par Lionel (brochure et cours ne s'accordent pas) : le débit de la source (360 m³/h dans la brochure ; à sec et alimentée par un tuyau d'après le cours), le type de source (failles / « מעיינות שכבה »), les années de construction de la maison Hankin (1932–1936 / début des années 1940).
- ℹ️ La brochure n'a pas de stations numérotées : les trois arrêts (מערת גדעון, בית חנקין, אחוזת הקבר) sont des noms de lieux de son texte. Point de la carte repris du calque תנ״ך (25 novembre), pas relu aujourd'hui ; page officielle du parc non lue : ni horaire ni tarif.
- Couverture du module : 37 lieux, 36 sélections partielles, 0 audit intégral ; 50/102 sources prioritaires.
- Tests רט״ג : 57/57. `npm test` : 257 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 9 décembre 2026 (4e passage) — 🌿 Fiche רט״ג : עין חמד (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ גן לאומי עין חמד : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, copie de la bibliothèque RTG du Drive, SHA-256 de l'inventaire). **Les deux pages vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour עין חמד : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (48 lieux, inchangé). Région « הרי ירושלים וסובב ירושלים » vérifiée dans la brochure.
- ⚠️ Non publié, à trancher par Lionel : à quoi servait le bâtiment croisé (brochure : ferme fortifiée, peut-être maison de convalescence des Hospitaliers ; cours : « מנזר נשים צלבני »). Non publiés non plus, la brochure semblant se tromper : les dimensions imprimées (« 63X72 מ׳ ») et le roi associé aux années 1140–1160.
- ℹ️ La brochure n'a pas de stations numérotées : les trois arrêts viennent du texte de sa promenade. Point de la carte repris du calque עתיקות (7 décembre), pas relu aujourd'hui ; page du parc non lue : ni horaire ni tarif. Réservation à l'avance d'après la page « המלצה למסלול » de רט״ג (lecture de machine).
- Couverture du module : 38 lieux, 37 sélections partielles, 0 audit intégral ; 51/102 sources prioritaires.
- Tests רט״ג : 58/58. `npm test` : 257 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 9 décembre 2026 (5e passage) — 🌿 Fiche רט״ג : עין עבדת (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ גן לאומי עין עבדת : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF officiel téléchargé par `rtg-text-out`, SHA-256 de l'inventaire). **Texte extrait seulement, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour עין עבדת : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (48 lieux, inchangé). Lieu distinct de עבדת. Lien automatique vers תל באר שבע retiré (simple mention). Région « הנגב הדרומי », comme עבדת.
- ⚠️ Non publié, à trancher par Lionel : la roche de רמת עבדת (brochure : calcaire éocène dur et silex sur des argiles et marnes tendres ; cours : craie tendre) et le nom de la source haute (brochure et page du parc : עין מעריף ; cours : « עין עריף »).
- ℹ️ Brochure ancienne (marquée 3.18) : ni horaire ni tarif. Page du parc lue le 9 décembre (lecture de machine) : le sentier de la grotte des moines est fermé ; la fiche le dit. Point de la carte : Wikipédia en anglais, copie du 4 septembre 2026 ; ce n'est pas une entrée.
- Couverture du module : 39 lieux, 38 sélections partielles, 0 audit intégral ; 52/102 sources prioritaires.
- Tests רט״ג : 59/59. `npm test` : 257 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 9 décembre 2026 (6e passage) — 🌿 Fiche רט״ג : קומראן (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ גן לאומי קומראן : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, copie de la bibliothèque RTG du Drive, SHA-256 de l'inventaire). **Les deux pages vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ La fiche est sur la carte du jeu, sous le lieu « קומראן » (lien automatique existant ; 48 lieux, inchangé). Elle s'affiche aussi sous היכל הספר (lien automatique laissé tel quel, simple mention : à dire s'il faut le retirer). Région « מדבר יהודה וים המלח » vérifiée dans la brochure.
- ⚠️ À trancher par Lionel : l'identité des habitants (la brochure affirme « les Esséniens » ; le cours dit « opinion admise, mais pas la seule » ; la fiche écrit « העלון מזהה… »). Non publiés : qui a reconstruit après le séisme de 31 av. J.-C. (brochure : sous Archélaos ; cours : Hérode), les logements (cabanes, tentes, grottes), le cimetière, la garnison romaine au temps de Bar Kokhba.
- ℹ️ Page du parc lue le 9 décembre (lecture de machine) : inscription à l'avance, site en travaux ; ni horaire ni tarif. Point de la carte : celui déjà dans le jeu (Wikipédia en hébreu), pas relu aujourd'hui.
- Couverture du module : 40 lieux, 39 sélections partielles, 0 audit intégral ; 53/102 sources prioritaires.
- Tests רט״ג : 60/60. `npm test` : 257 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 10 décembre 2026 (1er passage) — 🌿 Fiche רט״ג : שבטה (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ גן לאומי שבטה : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF officiel téléchargé par `rtg-text-out`, SHA-256 de l'inventaire). **Texte extrait seulement, pages non vues en image.** Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour שבטה : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (48 lieux, inchangé). Région « הנגב הדרומי » **provisoire** (la brochure ne situe pas le lieu) : à confirmer par Lionel.
- ⚠️ À trancher par Lionel : la hauteur de la tour de « בית המושל » (la brochure imprime « environ 21 m », sans doute « 12 » inversé) : non publiée. Non publiés non plus : le passage de Pline sur « סבוטה », l'hypothèse d'un Néguev plus humide. À relire sur la brochure : l'aqueduc « venu du nord-est » (texte extrait en morceaux à cet endroit).
- ℹ️ Le cours n'a aucun document sur שבטה (seulement des mentions d'une ligne) : aucune contradiction trouvée. Page du parc lue le 10 décembre (lecture de machine) : pas de réservation ; ni horaire ni tarif dans la fiche. Point de la carte : celui du calque עתיקות (Wikipédia en hébreu, 7 décembre), pas relu aujourd'hui.
- Couverture du module : 41 lieux, 40 sélections partielles, 0 audit intégral ; 54/102 sources prioritaires.
- Tests רט״ג : 61/61. `npm test` : 257 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 10 décembre 2026 (2e passage) — 🌿 Fiche רט״ג : תל חצור (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ גן לאומי תל חצור : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages, PDF officiel téléchargé par `rtg-text-out`, SHA-256 de l'inventaire). **Texte extrait seulement, pages non vues en image** ; nombres recoupés avec l'édition anglaise (copie Drive, lecture de machine). Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour תל חצור : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (48 lieux, inchangé). Lien automatique vers תל באר שבע retiré (194 documents reliés au jeu, 195 avant). Région « הגליל העליון והחולה », vérifiée dans la brochure.
- ⚠️ À trancher par Lionel : la surface de חצור (brochure : environ 800 dounams ; question du campus : environ 790) : non publiée. Le nombre de chambres de la porte (brochure : six ; fiche d'aide du cours : « שלוש תאים ») : la fiche écrit « שלושה מול שלושה ». La fiche d'aide du cours écrit « 732 לספירה » par erreur ; la fiche garde 732 av. J.-C.
- ℹ️ Page du parc non lue. D'après la page « המלצה למסלול » de רט״ג (lecture de machine, 10 décembre) : système d'eau et musée fermés pour raisons de sécurité, date de l'avis inconnue ; la fiche le dit, « à vérifier ». Ni horaire ni tarif. Point de la carte : celui du calque תנ״ך (Wikipédia en hébreu, 25 novembre), pas relu aujourd'hui.
- Couverture du module : 42 lieux, 41 sélections partielles, 0 audit intégral ; 55/102 sources prioritaires.
- Tests רט״ג : 62/62. `npm test` : 257 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 12 décembre 2026 (1er passage) — 🌿 Fiche רט״ג : תל ערד (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ גן לאומי תל ערד : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages). PDF lu : la copie du dossier du סיור dans le Drive du cours, **au SHA-256 de l'inventaire** ; **les deux pages vues en image**. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ La fiche est sur la carte du jeu, sous « תל ערד – העיר » et « מצודת ערד » (liens ajoutés à la main ; calque à 50 lieux, 48 avant). Lien automatique vers תל באר שבע retiré. Région provisoire « הנגב הצפוני » (la brochure écrit « בנגב המזרחי »).
- ⚠️ À trancher par Lionel, rien n'est publié sur ces points : largeur de la muraille cananéenne (brochure 2,4 m ; cours 1 à 2 m), surface de la ville (100 ou 120 dounams), dates de la ville, date du puits, pierre de la maison d'Arad (pilier ou pierre de culte), nombre d'ostraca, phases de la forteresse (la brochure se contredit : quatre ou sept couches ; cours : six), origine de l'eau des citernes, nombre de stèles du דביר (une ou deux).
- ℹ️ Page du parc lue le 12 décembre (lecture de machine) : inscription à l'avance, entrée fermée une heure avant la fermeture, chiens en laisse et muselés. Ni horaire ni tarif. Point de la carte : celui du calque תנ״ך (Wikipédia en hébreu, 25 novembre), pas relu aujourd'hui.
- Couverture du module : 43 lieux, 42 sélections partielles, 0 audit intégral ; 56/102 sources prioritaires.
- 🔀 `main` fusionné dans la branche (conflit sur `public/trails/trails.json`, fichier généré : version de `main` gardée).
- Tests רט״ג : 63/63. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 12 décembre 2026 (2e passage) — 🌿 Fiche רט״ג : מכתש רמון (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ מכתש רמון : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure officielle (2 pages). PDF lu : la copie de la bibliothèque RTG du Drive, **au SHA-256 de l'inventaire** ; **les passages retenus vus en image** (la grande carte de la page 2 seulement en vue d'ensemble). Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour מכתש רמון : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu. Lien automatique vers תל באר שבע retiré (193 documents reliés au jeu, 194 avant). Région « הנגב הדרומי », comme עבדת et עין עבדת.
- ⚠️ À trancher par Lionel, rien n'est publié sur ces points : les âges en millions d'années des étapes de formation (brochure et cours ne concordent pas), l'âge des roches les plus anciennes (la brochure écrit 220 millions en page 1 et environ 200 en page 2), le nom de la crête (« רכס רמון » dans la brochure et la leçon 12, « רכס מחמל » dans l'aide-mémoire du cours), les dates des Nabatéens, le nombre d'onagres (phrase coupée dans la brochure).
- ℹ️ Page du centre des visiteurs lue le 12 décembre (lecture de machine, copie du 11 décembre) : visite sur inscription à l'avance, dernier départ une heure avant la fermeture, chiens interdits. Ni horaire ni tarif dans la fiche.
- Couverture du module : 44 lieux, 43 sélections partielles, 0 audit intégral ; 57/102 sources prioritaires.
- Tests רט״ג : 64/64. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 12 décembre 2026 (3e passage) — 🌿 Fiche רט״ג : מנזר אבתימיוס (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ מנזר אבתימיוס (ח׳אן אלאחמר) : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu (2 pages). PDF lu : la copie de la bibliothèque RTG du Drive, **au SHA-256 de l'inventaire**. C'est un scan sans texte : **tous les blocs de texte lus en image** ; citations contrôlées par script sur un texte tiré des images (reconnaissance de caractères). Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- ℹ️ La brochure est donnée par רט״ג sur la page officielle du lieu (« מנזר אותימיוס »), mais elle est éditée par קצין מטה ארכיאולוגיה (המינהל האזרחי). À dire si Lionel ne veut pas de ces brochures comme source.
- 🗺️ Pas de lieu du jeu pour ce monastère : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu. Région « מדבר יהודה וים המלח ».
- ⚠️ À trancher par Lionel, rien n'est publié sur ces points, car la brochure se contredit : le début des fouilles (1928 en page 1, « les années soixante-dix » en page 2), le siècle des conquêtes (milieu du VIIe en page 1, début du VIe en page 2), l'âge d'אבתימיוס (29 et 97 ans écrits, 28 et 96 d'après ses propres années).
- ℹ️ Page officielle lue le 12 décembre (lecture de machine) : ouvert seulement sur rendez-vous, pour des groupes de 30 personnes ou plus, 48 heures à l'avance. Ni horaire, ni tarif, ni téléphone dans la fiche.
- Couverture du module : 45 lieux, 44 sélections partielles, 0 audit intégral ; 58/102 sources prioritaires. Prochain lieu : עין פרת.
- Tests רט״ג : 65/65. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 12 décembre 2026 (4e passage) — 🌿 Fiche רט״ג : עין פרת (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ שמורת טבע עין פרת : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu (2 pages). PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out` (exécution 48973905545), **au SHA-256 de l'inventaire**. **Lu en texte extrait seulement, pas en image** ; citations et nombres contrôlés par script. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour עין פרת : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu. Région « מדבר יהודה וים המלח ». Le lien automatique de la brochure vers « קומראן » est retiré (simple mention dans la liste des lieux voisins).
- ⚠️ À trancher par Lionel, non publié : l'année du début du pompage vers Jérusalem (1927 dans la brochure et le récit de route du סיור, 1926–1928 dans le résumé de l'enregistrement).
- ℹ️ Point de la carte : la source עין פרת d'OpenStreetMap, déjà dans le calque « רחצה » du jeu ; `www.openstreetmap.org` est ajouté aux sources de coordonnées admises par le test. À dire si une autre source est préférée.
- ℹ️ Page officielle lue le 12 décembre (lecture de machine) : entrée sur inscription préalable depuis le 1er janvier 2026 ; des sentiers fermés plus bas dans le נחל à cause d'une pollution de l'eau. Ni horaire, ni tarif, ni téléphone dans la fiche.
- Couverture du module : 46 lieux, 45 sélections partielles, 0 audit intégral ; 59/102 sources prioritaires. Prochain lieu : יער יהודיה.
- Tests רט״ג : 66/66. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé, guide et entraînement). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 12 décembre 2026 (5e passage) — 🌿 Fiche רט״ג : יער יהודיה (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ שמורת טבע יער יהודיה : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu (2 pages). PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out` (exécution 49003562199), **au SHA-256 de l'inventaire**. **Lu en texte extrait seulement, pas en image** ; citations et nombres contrôlés par script. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour יער יהודיה : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu. Région « מרכז וצפון הגולן והחרמון » (la brochure : « הגולן התיכון »).
- ⚠️ À trancher par Lionel, non publié : les hauteurs de מפל גמלא (15 m dans la brochure, qui l'appelle pourtant le plus haut d'Israël) et de מפל זוויתן (72 m dans la même brochure). Chiffres peut-être imprimés à l'envers.
- ℹ️ Surface de la réserve : 66 km² « לפי העלון » (Wikipédia en anglais : 134 km², dont 66 de forêt). Chiens : interdits d'après la page officielle d'aujourd'hui, la règle de la brochure n'est pas reprise.
- ℹ️ Page officielle lue le 12 décembre (lecture de machine) : descente vers מפל זוויתן fermée, une partie du canyon fermée. Ni horaire, ni tarif, ni téléphone dans la fiche.
- Couverture du module : 47 lieux, 46 sélections partielles, 0 audit intégral ; 60/102 sources prioritaires. Prochain lieu : כוכב הירדן.
- Tests רט״ג : 67/67. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglet résumé seulement). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 12 décembre 2026 (6e passage) — 🌿 Fiche רט״ג : כוכב הירדן (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ גן לאומי כוכב הירדן : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu (2 pages). Copie du dossier du סיור dans le Drive du cours, **au SHA-256 de l'inventaire** ; **les deux pages vues en image** (le plan en vue d'ensemble). Citations contrôlées par script. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ La fiche est sur la carte du jeu, sous le lieu « כוכב הירדן » (lien ajouté à la main). Titre du document corrigé (« גן לאומי », pas « שמורת הטבע »). Région provisoire : « העמקים, הגלבוע ובית שאן » comme le lieu du jeu ; le cours dit « הגליל התחתון המזרחי ».
- ⚠️ À trancher par Lionel, non publié : où sont partis les chevaliers après la reddition (Tyr dans la brochure et deux documents du cours, Sidon dans la fiche du סיור) ; la liste des passages du Jourdain ; le niveau du Jourdain (−220 m ou −250 m) ; la taille des citernes.
- ℹ️ Page officielle du parc et Wikipédia non rouvertes à ce passage (outil de lecture web indisponible). Ni horaire, ni tarif, ni téléphone dans la fiche.
- Couverture du module : 48 lieux, 47 sélections partielles, 0 audit intégral ; 61/102 sources prioritaires. Prochain lieu : נחל המערות.
- Tests רט״ג : 68/68. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé, guide et entraînement). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 13 décembre 2026 (1er passage) — 🌿 Fiche רט״ג : נחל מערות (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ שמורת טבע נחל מערות : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu (2 pages). PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out`, **au SHA-256 de l'inventaire** ; **lu en texte extrait seulement, pas en image**. Citations contrôlées par script. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour נחל מערות : la fiche n'est pas sur la carte du jeu. Deux liens automatiques retirés (la brochure ne fait que citer באר שבע et נחל תנינים). Région corrigée : « חיפה והכרמל ». Nom de la brochure : « נחל מערות » (le site de רט״ג écrit « נחל המערות »).
- ⚠️ À trancher par Lionel, non publié : la fin de la culture natoufienne (10 000 ans page 1, environ 11 000 ans page 2) ; la durée de la culture aurignacienne et la coupure de l'occupation de מערת הנחל (le compte de la page 2 ne tombe pas juste).
- ℹ️ « Seul site au monde avec Néandertaliens et premiers hommes modernes » : donné « לפי העלון ». Page officielle lue le 13 décembre (lecture de machine) : arriver par גבע כרמל, chiens interdits. Ni horaire, ni tarif, ni téléphone dans la fiche.
- Couverture du module : 49 lieux, 48 sélections partielles, 0 audit intégral ; 62/102 sources prioritaires. Prochain lieu : נחל שניר.
- Tests רט״ג : 69/69. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé, guide et entraînement). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.
### 13 décembre 2026 (2e passage) — 🌿 Fiche רט״ג : נחל שניר (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ שמורת טבע נחל שניר (חצבני) : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu (2 pages). PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out`, **au SHA-256 de l'inventaire** ; **lu en texte extrait seulement, pas en image**. Citations et nombres contrôlés par script. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour נחל שניר : la fiche n'est pas sur la carte du jeu. Région corrigée : « הגליל העליון והחולה ». Point de référence : l'aire de pique-nique de la réserve (OpenStreetMap, déjà dans `public/field/field.json`), pas l'entrée.
- ⚠️ À trancher par Lionel, non publié : la date de la frontière du mandat (1922 dans la brochure ; 1920 puis 1924 dans le résumé du סיור 20 ; 1923 dans une question du cours). Tout le paragraphe de la brochure sur la frontière est laissé de côté.
- ℹ️ Années de מטולה, כפר גלעדי, חמארה et מעיין ברוך : brochure seule, écrites « לפי העלון ». Page officielle lue le 13 décembre (lecture de machine) : chiens interdits, canyon inaccessible. Ni horaire, ni tarif, ni téléphone dans la fiche.
- Couverture du module : 50 lieux, 49 sélections partielles, 0 audit intégral ; 63/102 sources prioritaires. Prochain lieu : עיינות צוקים.
- Tests רט״ג : 70/70. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé, guide et entraînement). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 13 décembre 2026 (3e passage) — 🌿 Fiche רט״ג : עיינות צוקים (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ שמורת טבע עיינות צוקים (עין פשחה) : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu (2 pages). PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out`, **au SHA-256 de l'inventaire** ; **lu en texte extrait seulement, pas en image**. Citations et nombres contrôlés par script. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour עיינות צוקים : la fiche n'est pas sur la carte du jeu. Région corrigée : « מדבר יהודה וים המלח ». Point de référence : Wikipédia en anglais (« Ein Feshkha »), pas l'entrée.
- ⚠️ À trancher par Lionel, non publié : le niveau de la mer Morte (430 m dans la brochure, environ 438 m dans le cours) ; la fin de אגם הלשון (10 000 ans dans la brochure, 14 000 dans le cours) ; l'ouverture du rift (« 5 millions d'années » ne désigne pas la même étape dans la brochure et dans le cours). À relire : l'année de la première fouille (1958 dans la brochure, non publiée).
- ℹ️ Baume : écrit « לדעת פרופ׳ הירשפלד », avec l'autre avis (vin ou miel de dattes). Page officielle lue le 13 décembre (lecture de machine) : inscription préalable, chiens interdits, rivage inaccessible. Ni horaire, ni tarif, ni téléphone dans la fiche.
- Couverture du module : 51 lieux, 50 sélections partielles, 0 audit intégral ; 64/102 sources prioritaires. Prochain lieu : נחל אל־על (PDF scanné : à voir si le texte sort).
- Tests רט״ג : 71/71. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé, guide et entraînement). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 13 décembre 2026 (4e passage) — 🌿 Fiche רט״ג : נחל אל־על (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ שמורת טבע נחל אל-על : cinq repères courts, un conseil, trois stations, trois exercices, d'après le feuillet du lieu. PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out`, **au SHA-256 de l'inventaire** ; **page 2 lue en texte extrait seulement ; la page 1 est une image scannée qui n'a pas été vue**. Citations et nombres contrôlés par script. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- ℹ️ **Fiche courte** : le feuillet n'a qu'une page de texte, presque tout son contenu descriptif est dans la fiche. À Lionel de dire s'il la garde.
- 🗺️ Pas de lieu du jeu pour נחל אל-על : la fiche n'est pas sur la carte du jeu. Région corrigée : « דרום רמת הגולן ». Point de référence : עמוד ענן, pas un parking.
- ⚠️ À trancher par Lionel, non publié : la difficulté (« מטיבי לכת » dans le feuillet, « בינונית » sur la page du parcours de רט״ג) et la durée (environ 3 heures ou 3 à 4 heures). À relire : « נחל איתן » (nom commun, pas un nom de נחל).
- ℹ️ Le cours n'a pas de document sur la réserve. La page officielle de la réserve ne s'est pas ouverte ; conditions pratiques d'après la page du parcours. Ni horaire, ni tarif, ni téléphone.
- Couverture du module : 52 lieux, 51 sélections partielles, 0 audit intégral ; 65/102 sources prioritaires. Prochain lieu : נחל גילבון (même type de PDF). Il reste 4 lieux nouveaux dans la liste.
- Tests רט״ג : 72/72. `npm test` : 275 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé, guide et entraînement). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 13 décembre 2026 (5e passage) — 🌿 Fiche רט״ג : נחל ג׳ילבון (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ שמורת טבע נחל ג׳ילבון (« שמורת טבע מורדות הגולן » sur le site de רט״ג) : cinq repères, un conseil, trois stations, trois exercices, d'après le feuillet du lieu. PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out`, **au SHA-256 de l'inventaire** ; **page 2 lue en texte extrait seulement ; la page 1 est une carte scannée qui n'a pas été vue**. Citations et nombres contrôlés par script. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🔀 `main` fusionné dans la branche avant la fiche : la PR était en conflit sur quatre fichiers de données générées (coffee, graves, museums) ; versions de `main` gardées.
- 🗺️ Pas de lieu du jeu pour נחל ג׳ילבון : la fiche n'est pas sur la carte du jeu. Région corrigée : « מרכז וצפון הגולן והחרמון ». Point de référence : עמוד ענן, pas un parking.
- ⚠️ À trancher par Lionel, non publié : la longueur du parcours long (environ 6 km dans le feuillet, 6,5 km sur la page du parcours de רט״ג) et sa durée (environ 5 heures ou 4 h 30 à 5 heures). À relire : parcours court dit « מעגלי » alors que le feuillet conseille d'avancer une voiture.
- ℹ️ Le cours n'a qu'une phrase sur le נחל (limite entre le centre et le nord du Golan), sans contradiction. Ni horaire, ni tarif, ni téléphone.
- Couverture du module : 53 lieux, 52 sélections partielles, 0 audit intégral ; 66/102 sources prioritaires. Prochain lieu : נחל עיון. Il reste 3 lieux nouveaux dans la liste (נחל עיון, עין אפק, אבטח).
- Tests רט״ג : 73/73. `npm test` : 290 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 13 décembre 2026 (6e passage) — 🌿 Fiche רט״ג : נחל עיון (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ שמורת טבע נחל עיון (התנור) : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu. PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out`, **au SHA-256 de l'inventaire** ; **les deux pages lues en texte extrait seulement, pas en image**. Citations contrôlées par script ; chaque nombre recoupé avec la page de la réserve ou un article de רט״ג. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour נחל עיון : la fiche n'est pas sur la carte du jeu. Région corrigée : « הגליל העליון והחולה ». Point de référence : עמוד ענן (pied de מפל התנור), pas un parking.
- ⚠️ À trancher par Lionel, non publié : le débit en hiver et la longueur des poissons חפף (nombres imprimés à l'envers dans la brochure), la longueur du canyon sous מפל עיון (200 m ou environ 70 m), l'heure de fermeture du parcours long. À relire : longueur du ravin, מפלי האשד, baignade.
- ℹ️ Le cours n'a pas de document sur la réserve ; une question de רישוי du jeu s'accorde avec la brochure. Ni horaire, ni tarif, ni téléphone.
- Couverture du module : 54 lieux, 53 sélections partielles, 0 audit intégral ; 67/102 sources prioritaires. Prochain lieu : עין אפק. Il reste 2 lieux nouveaux dans la liste (עין אפק, אבטח).
- Tests רט״ג : 74/74. `npm test` : 290 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 14 décembre 2026 (1er passage) — 🌿 Fiche רט״ג : עין אפק (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- ✅ שמורת טבע עין אפק : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu. PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out`, **au SHA-256 de l'inventaire** ; **les deux pages lues en texte extrait seulement, pas en image**. Citations contrôlées par script ; une partie des nombres recoupée avec la page de la réserve et la page du parcours de רט״ג. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🗺️ Pas de lieu du jeu pour עין אפק : la fiche n'est pas sur la carte du jeu. Lien automatique vers « שמורת החולה » retiré (simple mention des ג׳מוסים). Région « מישור החוף », provisoire (la brochure dit « עמק עכו »). Point de référence : Wikipédia en anglais, pas un parking.
- ⚠️ À trancher par Lionel, non publié : le début de l'habitat sur תל אפק (Bronze moyen dans la brochure, Bronze ancien sur le site de רט״ג) ; l'identification du tell (sûre en page 1, discutée en page 2 : la fiche garde « החוקרים חלוקים »). À relire : barrage (625 m ou 600 m), quel moulin à quel ordre, 660 dounams, région.
- ℹ️ Le cours n'a pas de document sur la réserve. Ni horaire, ni tarif, ni téléphone.
- Couverture du module : 55 lieux, 54 sélections partielles, 0 audit intégral ; 68/102 sources prioritaires. Prochain lieu : אבטח, le dernier de la liste (noté « carte », une page : peut-être à écarter).
- Tests רט״ג : 75/75. `npm test` : 290 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL). Testé en navigateur (Chromium, 390×844, onglets résumé et guide). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 14 décembre 2026 (2e passage) — 🌿 Fiche רט״ג : מערת הנטיפים (Claude, branche `claude/rtg-quotidien`, PR #179 non fusionnée)
- 🚫 **אבטח écarté** : le document (`d3402bbc8f85`, 1 page) est une annonce sur la déclaration d'une réserve **marine** (règles pour les pêcheurs, légende de carte). Ni histoire, ni parcours, ni stations. Rien écrit pour ce lieu.
- ✅ שמורת טבע מערת הנטיפים : cinq repères, un conseil, trois stations, trois exercices, d'après la brochure du lieu. PDF téléchargé depuis parks.org.il par le workflow `rtg-text-out`, **au SHA-256 de l'inventaire** ; **les trois pages lues en texte extrait seulement, pas en image**, et converties depuis un **ancien gabarit de police hébraïque**. Chaque citation contrôlée par script dans trois formes de lecture ; chaque nombre relu dans le flux brut. Détail : [docs/rtg/quotidien.md](docs/rtg/quotidien.md).
- 🔤 **Langue corrigée** : l'import avait classé cette brochure hébraïque en anglais (`lg` = `en`) à cause de la police. Corrigée en `he` dans `content/rtg/corrections.json`. C'est ce contrôle, prévu au passage précédent, qui a fait apparaître un dernier lieu nouveau.
- 🗺️ Pas de lieu du jeu pour מערת הנטיפים : la fiche n'est pas sur la carte du jeu, et le document n'avait aucun lien automatique. Région « הרי ירושלים וסובב ירושלים », provisoire. Point de référence : עמוד ענן, pas un parking.
- ⚠️ À relire : altitude de l'entrée (385 m dans la brochure, « environ 400 m » dans le dossier pour les enseignants, 405 m sur עמוד ענן) ; température (22 °C dans la brochure, 22–23 °C aujourd'hui) ; surface (180 dounams, sans seconde source officielle) ; la brochure décrit une visite **guidée en groupe**, la page officielle décrit aujourd'hui une visite **libre** — les conditions pratiques de la fiche viennent de la page officielle.
- 🏁 **Plus aucun lieu nouveau à faire** : les 46 documents prioritaires restants sont des éditions étrangères, des cartes, des lieux déjà faits ou des documents écartés. Lionel doit dire s'il veut arrêter la tâche quotidienne ou la faire porter sur autre chose.
- Couverture du module : 56 lieux, 55 sélections partielles, 0 audit intégral ; 69/102 sources prioritaires.
- Tests רט״ג : 76/76. `npm test` : 290 réussis ; 53 tests SQL non exécutés (pas de PostgreSQL), comme sur `main`. Testé en navigateur (Chromium, 390×844, onglets résumé et guidage). Pas vérifié sur un vrai téléphone. Aucun SQL, aucun changement Supabase.

### 17 décembre 2026 (passage automatique) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR ouverte)
- 🏁 **Carte épuisée, aucune fiche à écrire** : 50 lieux sur la carte, 30 avec fiche, 20 écartés. Comptes faits sur `main`.
- ⚠️ **Lacune corrigée au journal** : **חמת טבריה** (brochure anglaise seule, `e37700b9fa58`) n'est ni faite ni écartée. Ce n'est pas une source hébraïque : **à trancher par Lionel**.
- Couverture : 56/102 sources prioritaires avec fiche. Tests רט״ג non relancés (aucun code modifié). Aucun SQL.

### 17 décembre 2026 (passage programmé, 8 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212 ouverte)
- 🏁 Même constat qu'à 5 h 23 : 50 lieux, 30 avec fiche, 20 écartés ; aucune brochure hébraïque restante. חמת טבריה (anglais seul) attend toujours la décision de Lionel.
- ⚠️ La branche porte 4 commits `data(...)` d'un autre agent ou d'un workflow (panorama, antiq, tanakh, graves) qui ne sont pas du RTG : laissés tels quels, à vérifier avant « yallah ».

### 17 décembre 2026 (passage programmé, 11 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)
- 🏁 Même constat : 50 lieux, 30 avec fiche, 20 écartés ; aucune brochure hébraïque restante ; חמת טבריה (anglais seul) attend la décision de Lionel.
- ⛔ **PR #212 en conflit avec `main`** (`mergeable_state: dirty`) : à résoudre avant « yallah ». Non réécrite ici, pour ne pas toucher aux commits `data(...)` d'un autre agent.

### 25 décembre 2026 (22 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)

- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Aucune brochure en hébreu ne reste ouverte (recompté : les 46 sans fiche sont rattachés, écartés, ou en autre langue, carte). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main`, aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 25 décembre 2026 (19 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)

- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Les brochures en hébreu restantes ouvrent des lieux déjà faits ou sont écartées. Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue. PR #212 en conflit réel avec `main` sur 4 fichiers de données d'autres modules (antiq, graves, panorama), aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 26 décembre 2026 (14 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue, depuis le 17 décembre. Aucune réponse de Lionel sur la PR #212. Détail : `docs/rtg/quotidien.md`.

### 26 décembre 2026 (19 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue, depuis le 17 décembre. PR #212 toujours en conflit avec `main`, aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 27 décembre 2026 (5 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue depuis le 17 décembre. PR #254 (חמת טבריה) ouverte par un autre agent, non touchée. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.

## 3. À faire / idées (par priorité)

0. ⏳ **Jérusalem 3D** — phase 1 en ligne (voir journal du 25/10). Prochaines étapes : plans géoréférencés des murailles antiques, onglet admin des fiches, phase 2 (quiz 3D) seulement avec accord explicite.

1. ⛔ **Supabase NEXT** : exécuter une fois `class_contest.sql`, `feedback.sql`, `community_quizzes.sql`, `community_documents.sql` (SQL Editor). Sans cela, le classement de la classe et les signalements ne fonctionnent pas.
2. ⏳ Essai réel avec 2–3 élèves sur téléphone (défi du jour + partage WhatsApp) et retour d'expérience.
3. ⏳ Examiner les 3 tests base de données en échec.
4. ⏳ Traduire l'interface des pages de jeu / suivi en FR/EN/RU (les questions elles-mêmes restent en hébreu tant qu'elles ne sont pas traduites et vérifiées).
5. ⏳ Badges thématiques (ex. « 🏛️ maître du Second Temple ») à partir des thèmes des questions — nécessite d'ajouter un champ `topic` vérifié aux questions.
6. ⏳ Étendre LIVE / Solo / Simulation aux 22 סיורים (aujourd'hui : route 67 seulement).
7. ⏳ Placer les 14 étapes manquantes sur la carte (titres Wikipédia à corriger dans `tools/places-sources.json`).

## 4. Comment vérifier rapidement

- Site : https://lebrati58.github.io/moreh-derech-next/ (déployé automatiquement à chaque push sur `main`).
- Sur le téléphone : Accueil → « ☀️ אתגר היום » → répondre aux 5 questions → « 📈 המסע שלי » → « 🔁 טעויות לתיקון ».
- Tests : `npm test` (Postgres local requis pour les tests SQL) ; `CHROME=/chemin/chrome node tests/journey-browser.mjs`.
### 17 décembre 2026 (programmé, 22 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (30 lieux avec fiche, 20 écartés, 0 restant, recomptés sur main). Brochure restante en anglais : חמת טבריה, attend la décision de Lionel. PR #212 toujours en conflit avec main. Aucune source lue, aucun code modifié.

### 18 décembre 2026 (programmé, 22 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate : חמת טבריה en anglais (`e37700b9fa58`), toujours à trancher par Lionel. PR #212 toujours en conflit avec `main`. Détail dans `docs/rtg/quotidien.md`.

### 18 décembre 2026 (programmé, 19 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate : חמת טבריה en anglais (`e37700b9fa58`), toujours à trancher par Lionel. PR #212 toujours en conflit avec `main`. Détail dans `docs/rtg/quotidien.md`.

### 18 décembre 2026 (programmé, 14 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate : חמת טבריה en anglais (`e37700b9fa58`), toujours à trancher par Lionel. PR #212 toujours en conflit avec `main` (commit `data(panorama)` d'un autre agent). Détail dans `docs/rtg/quotidien.md`.

### 19 décembre 2026 (programmé, 8 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Aucune fiche : la seule candidate restante est חמת טבריה (brochure anglaise seule), en attente de la décision de Lionel. PR #212 toujours en conflit avec `main` (commit `data(panorama)`). Détail dans `docs/rtg/quotidien.md`.

### 18 décembre 2026 (programmé, 5 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Brochure restante en anglais : חמת טבריה (`e37700b9fa58`), à trancher par Lionel ; le PDF est dans une archive Drive de 82 Mo que le connecteur ne télécharge pas. PR #212 toujours en conflit avec `main` (seulement `public/panorama/panorama.json`, commit `data(panorama)` d'un autre agent). Détail dans `docs/rtg/quotidien.md`.

### 19 décembre 2026 (programmé, 11 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate : חמת טבריה en anglais (`e37700b9fa58`), à trancher par Lionel ; PDF officiel refusé par le proxy (403) et archive Drive de 82 Mo hors connecteur. PR #212 toujours en conflit avec `main`. Détail dans `docs/rtg/quotidien.md`.

### 19 décembre 2026 (programmé, 14 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate : חמת טבריה en anglais (`e37700b9fa58`), toujours sans réponse de Lionel ; PDF officiel refusé par le proxy (403) et archive Drive de 82 Mo hors connecteur. PR #212 toujours en conflit avec `main`. Détail dans `docs/rtg/quotidien.md`.

### 19 décembre 2026 (programmé, 19 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate toujours : חמת טבריה (`e37700b9fa58`, anglais seul), en attente de la décision de Lionel. PR #212 toujours en conflit avec `main` (commit `data(panorama)` d'un autre agent), non résolu. Journal : `docs/rtg/quotidien.md`.

### 20 décembre 2026 (programmé, 5 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate toujours : חמת טבריה (`e37700b9fa58`, anglais seul), en attente de la décision de Lionel. PR #212 en conflit avec `main` uniquement sur `public/panorama/panorama.json` (commit `dfd59a1` d'un autre agent), non résolu. Journal : `docs/rtg/quotidien.md`.

### 20 décembre 2026 (programmé, 8 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Candidate toujours en attente : חמת טבריה (`e37700b9fa58`, anglais seul). PR #212 toujours en conflit avec `main`, non résolu. Journal : `docs/rtg/quotidien.md`.

### 20 décembre 2026 (programmé, 11 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Aucune brochure hébraïque nouvelle. Candidates en anglais hors carte (חמת טבריה, גמלא, תל דן, חי בר כרמל) : décision de Lionel toujours attendue. PR #212 en conflit avec `main` sur trois fichiers de données (`panorama.json`, `graves.json`, `wiki-template.json`), non résolu. Journal : `docs/rtg/quotidien.md`.

### 20 décembre 2026 (programmé, 14 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Candidates en anglais hors carte (חמת טבריה, גמלא, תל דן, חי בר כרמל) : décision de Lionel toujours attendue, aucune réponse sur l'issue #80 ni sur la PR #212. PR #212 toujours en conflit avec `main`, non résolu. Journal : `docs/rtg/quotidien.md`.

### 20 décembre 2026 (programmé, 19 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate : חמת טבריה (`e37700b9fa58`, anglais seul), en attente de la décision de Lionel. Source officielle refusée par le proxy (403). PR #212 toujours en conflit avec `main`, non résolu. Journal : `docs/rtg/quotidien.md`.

### 20 décembre 2026 (programmé, 22 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Candidates restantes en anglais seul (חמת טבריה, גמלא, תל דן, חי בר כרמל) : décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main` (4 fichiers de données), non résolu. Journal : `docs/rtg/quotidien.md`.

### 21 décembre 2026 (programmé, 5 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Candidate restante en anglais seul : חמת טבריה (`e37700b9fa58`), non écrite (citations anglaises sur un écran hébreu interdites par `CLAUDE.md`) ; décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main`, non résolu. Journal : `docs/rtg/quotidien.md`.

### 21 décembre 2026 (programmé, 8 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate : חמת טבריה (`e37700b9fa58`, anglais seul), non écrite, décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main`, non résolu. Journal : `docs/rtg/quotidien.md`.

### 21 décembre 2026 (programmé, 11 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Seule candidate : חמת טבריה (`e37700b9fa58`, anglais seul), non écrite, décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main`, non résolu. Journal : `docs/rtg/quotidien.md`.

### 21 décembre 2026 (programmé, 17 h 23) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant ; recompté sur `main`). Seule candidate : חמת טבריה (`e37700b9fa58`, anglais seul), non écrite, décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main`, non résolu. 3 points à trancher, sans réponse. Journal : `docs/rtg/quotidien.md`.

### 21 décembre 2026, 22 h 23 (déclenchement programmé) — 🌿 Fiches רט״ג : aucune fiche écrite (Claude, branche `claude/rtg-quotidien`, PR #212)
- Carte épuisée (50 lieux, 30 faits, 20 écartés). Seule candidate : חמת טבריה, brochure anglaise seule, en attente de la décision de Lionel. Aucune fiche écrite. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.

### 22 décembre 2026 (5 h 23, passage programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), aucune brochure hébraïque nouvelle. Recomptes faits sur `main` (e63da40). Détail : `docs/rtg/quotidien.md`.
- ⛔ Lionel doit trancher dans la PR #212 : (a) brochure anglaise (חמת טבריה) ? (b) arrêter la tâche quotidienne ? (c) feu vert pour résoudre le conflit de la PR en gardant `main` pour les données.

### 22 décembre 2026 (programmé, 8 h 23) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), seule candidate חמת טבריה (anglais seul) en attente de la décision de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.

### 22 décembre 2026 (11 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), aucune brochure hébraïque ouverte. Candidate inchangée : חמת טבריה (anglais seul), en attente de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.
### 22 décembre 2026 (14 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
### 22 décembre 2026 (19 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), aucune brochure hébraïque nouvelle (`main` f3f7d67). Candidate inchangée : חמת טבריה (anglais seul), en attente de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), aucune brochure hébraïque nouvelle (`main` f3f7d67). Candidate inchangée : חמת טבריה (anglais seul), en attente de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.
### 22 décembre 2026 (22 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), aucune brochure hébraïque nouvelle (`main` f3f7d67). Candidate inchangée : חמת טבריה (anglais seul), en attente de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.

### 23 décembre 2026 (8 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), seule candidate חמת טבריה (anglais seul) en attente de la décision de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.

### 23 décembre 2026 (14 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), seule candidate חמת טבריה (anglais seul) en attente de la décision de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.

### 23 décembre 2026 (19 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), seule candidate חמת טבריה (anglais seul) en attente de la décision de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.
### 23 décembre 2026 (22 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), seule candidate חמת טבריה (anglais seul) en attente de la décision de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.

### 24 décembre 2026 (5 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), seule candidate חמת טבריה (anglais seul) en attente de la décision de Lionel. PR #212 toujours en conflit avec `main`. Détail : `docs/rtg/quotidien.md`.

### 24 décembre 2026 (8 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls : חמת טבריה et גמלא (la seconde était oubliée). Les fiches de la PR sont déjà sur `main` (commit `6ce75b6`) ; PR #212 toujours en conflit (données antiq, graves, panorama). Attente des 3 décisions de Lionel. Détail : `docs/rtg/quotidien.md`.

### 24 décembre 2026 (11 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls : חמת טבריה et גמלא, en attente de la décision de Lionel. Aucune réponse de Lionel sur la PR #212 ni sur l'issue #80. Détail : `docs/rtg/quotidien.md`.

### 24 décembre 2026 (14 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls : חמת טבריה et גמלא, en attente de la décision de Lionel. PR #212 toujours en conflit avec `main`, aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.
### 24 décembre 2026 (19 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls : חמת טבריה et גמלא, en attente de la décision de Lionel. PR #212 toujours en conflit avec `main`, aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 24 décembre 2026 (22 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls : חמת טבריה et גמלא, en attente de la décision de Lionel. PR #212 toujours en conflit avec `main`, aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 25 décembre 2026 (5 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)

- Carte épuisée (50 lieux : 30 avec fiche, 20 écartés, 0 restant). Candidats hors carte en anglais seul (חמת טבריה, גמלא) : rien écrit, décision de Lionel attendue. PR #212 toujours en conflit avec `main` (données d'autres agents). Détail : `docs/rtg/quotidien.md`.

### 25 décembre 2026 (8 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)

- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main`, aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 25 décembre 2026 (11 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)

- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Aucune brochure en hébreu ne reste (les entrées hébraïques sont des cartes). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main`, aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 26 décembre 2026 (5 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main` (données d'autres agents), aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 26 décembre 2026 (8 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Vérifié : les brochures en hébreu restantes sont écartées ou rattachées à des lieux déjà faits. Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue. PR #212 toujours en conflit avec `main` (données d'autres agents), aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 26 décembre 2026 (11 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidat anglais seul (חמת טبריה, brochure en anglais, sections vides dans l'inventaire) : décision de Lionel toujours attendue. Aucune réponse de Lionel sur la PR #212. Détail : `docs/rtg/quotidien.md`.

### 27 décembre 2026 (8 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue ; חמת טבריה est déjà dans la PR #254 d'un autre agent. PR #212 toujours en conflit avec `main` (données d'autres agents), aucune réponse de Lionel. Détail : `docs/rtg/quotidien.md`.

### 27 décembre 2026 (11 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue ; חמת טבריה est dans la PR #254 d'un autre agent. Aucune réponse de Lionel sur la PR #212 depuis le 17 décembre. Détail : `docs/rtg/quotidien.md`.

### 27 décembre 2026 (14 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue ; חמת טבריה est dans la PR #254 d'un autre agent. PR #212 : aucune réponse de Lionel depuis le 17 décembre. Détail : `docs/rtg/quotidien.md`.

### 27 décembre 2026 (19 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue ; חמת טבריה est dans la PR #254 d'un autre agent. PR #212 : aucune réponse de Lionel depuis le 17 décembre. Détail : `docs/rtg/quotidien.md`.

### 27 décembre 2026 (22 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue ; חמת טבריה est dans la PR #254 d'un autre agent. PR #212 en conflit avec `main`, aucune réponse de Lionel depuis le 17 décembre. Détail : `docs/rtg/quotidien.md`.

### 28 décembre 2026 (5 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés). Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue ; חמת טבריה est dans la PR #254 d'un autre agent. PR #212 en conflit avec `main`, aucune réponse de Lionel depuis le 17 décembre. Détail : `docs/rtg/quotidien.md`.

### 28 décembre 2026 (8 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), bibliothèque sans brochure en hébreu restante. Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue ; חמת טבריה est dans la PR #254 d'un autre agent. Détail : `docs/rtg/quotidien.md`.

### 29 décembre 2026 (5 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), bibliothèque sans brochure en hébreu restante. Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue, aucune réponse sur l'issue #80 ni sur la PR #212. Détail : `docs/rtg/quotidien.md`.

### 29 décembre 2026 (8 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), bibliothèque sans brochure en hébreu restante. Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue. PR #212 en conflit avec `main` (branche sans ancêtre commun) : à résoudre après feu vert de Lionel. Détail : `docs/rtg/quotidien.md`.

### 29 décembre 2026 (11 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), bibliothèque sans brochure en hébreu restante. Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue. PR #212 toujours sans ancêtre commun avec `main`. Détail : `docs/rtg/quotidien.md`.

### 29 décembre 2026 (14 h 23, programmé) — 🌿 RTG quotidien : aucune fiche (branche `claude/rtg-quotidien`, PR #212)
- Aucune fiche écrite : carte épuisée (50 lieux, 30 avec fiche, 20 écartés), bibliothèque sans brochure en hébreu restante. Candidats anglais seuls (חמת טבריה, גמלא) : décision de Lionel toujours attendue ; חמת טבריה est dans la PR #254 d'un autre agent. PR #212 toujours sans ancêtre commun avec `main`. Détail : `docs/rtg/quotidien.md`.

### 29 décembre 2026 (15 h 55) — 🛑 RTG quotidien arrêté (décision de Lionel)
- Lionel a dit « Arrete ». La tâche planifiée « Fiches רט״ג (6 par jour) » (`trig_0175cQ2CLtVtkNGZENRBuV1n`) est désactivée ; les autres tâches ne sont pas touchées. PR #212 laissée ouverte et en conflit avec `main` : à décider par Lionel. Détail : `docs/rtg/quotidien.md`.
