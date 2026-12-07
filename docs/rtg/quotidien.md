# Fiches רט״ג quotidiennes — journal

Règle fixée par Lionel le 4 décembre 2026 : **une fiche רט״ג par jour**, jamais plusieurs. Une seule branche (`claude/rtg-quotidien`) et une seule PR qui s'allonge ; Lionel la met en ligne en disant « yallah ».

Même format et même niveau de preuve que le lot 14 ([Mamshit et Hérodion](mamshit-herodium-brochures.md)) : cinq repères, un conseil, trois stations, trois exercices ouverts (niveaux 1, 2, 3). Chaque fait porte la page physique du PDF et une citation exacte. Seule la sélection publiée est contrôlée : aucun audit intégral du document (`fullyAudited: false`).

Ordre : la liste de `public/rtg/places.json` (46 lieux du calque רט״ג de la carte). Un lieu est « fait » quand un de ses documents porte `"fx": true`.

## Lieux en attente dans la PR

| Date | Lieu | Fiche | Source officielle | Pages | SHA-256 du PDF lu |
| --- | --- | --- | --- | --- | --- |
| 5 décembre 2026 | שמורת טבע נחל תנינים (carte : `exam:coast:taninim`) | `rtg-sites.html#/s/nahal-taninim` · `content/rtg/facts/7a7765facbe1.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/nachal-Taninim.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a0%d7%97%d7%9c-%d7%aa%d7%a0%d7%99%d7%a0%d7%99%d7%9d/) | 1 et 2 (PDF de 2 pages) | `7a7765facbe1d039ac3e29cc96bccd9a49a2e7f38ed47165f563e0388543c7af` (1 135 484 octets) |
| 6 décembre 2026 | פארק (גן לאומי) נבי סמואל (carte : `exam:jerusalem_hills:nebi_samuel`) | `rtg-sites.html#/s/nebi-samuel` · `content/rtg/facts/68a01dbb8966.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/nebi-samuel.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a4%d7%90%d7%a8%d7%a7-%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%a0%d7%91%d7%99-%d7%a1%d7%9e%d7%95%d7%90%d7%9c/) | 1 et 2 (PDF de 2 pages) | `68a01dbb89661ee09de5983ca2ca45fac256f9391c4d72897b333033079eb530` (431 831 octets) |
| 7 décembre 2026 | גן לאומי תל באר שבע (carte : `exam:negev:tel_beer_sheva`) | `rtg-sites.html#/s/tel-beer-sheva` · `content/rtg/facts/05006cbba25a.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/Tel-BeerSheva.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%aa%d7%9c-%d7%91%d7%90%d7%a8-%d7%a9%d7%91%d7%a2/) | 1 et 2 (PDF de 2 pages) | `05006cbba25a1499f5b4a0e700e195f441cd0c8c780b2685da33d30ebf11b53a` (623 121 octets) |

## 5 décembre 2026 — נחל תנינים

### Comment la source a été lue

- `static.parks.org.il` n'est pas accessible depuis la session (refus du proxy). Le moyen prévu, `rtg-text-out.yml`, ne fonctionne plus : l'artefact `rtg-text` de l'import a expiré (conservation de 14 jours, dernier import le 2 novembre).
- Le PDF lu est donc la **copie de la brochure officielle rangée dans la bibliothèque RTG du Drive** (`דפדפת שמורת הטבע נחל תנינים_7a7765.pdf`). Son empreinte SHA-256 est identique à celle enregistrée par l'import pour ce document officiel (`content/rtg/inventory.json`, `manifestId`). Le fichier n'a **pas** été retéléchargé depuis parks.org.il aujourd'hui.
- Les deux pages ont été rendues en images et lues à l'écran. Le texte a aussi été extrait (`pdftotext`) et un script a vérifié que chaque citation retenue figure telle quelle dans le texte de sa page.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Barrage : mur de pierre de 194 m, large de 4 à 10 m, qui ferme la brèche de נחל עדה et נחל התנינים dans la crête de kourkar | 2 | « באורך 194 מטרים וברוחב שנע בין ארבעה לעשרה מטרים » |
| Nom du ruisseau : les crocodiles des marais de כבארה jusqu'au début du XXe siècle ; Strabon et קרוקודילופוליס | 1 | « שם הנחל נגזר מהתנינים שחיו בביצות כבארה » |
| « האמה הבלתי גמורה » : l'eau n'y a jamais coulé ; dénivelé insuffisant, d'où le barrage et « האמה הנמוכה » (hypothèse des archéologues) | 2 | « לא זרמו בה מים מעולם » |
| Moulins de l'époque byzantine à la fin de l'époque ottomane ; moulins byzantins à roue verticale à aubes | 2 | « הופעלו בכוח גלגל כנפיים אנכי » |
| Plan de drainage de דב קובלנוב : captage des sources, tuyaux de terre cuite enterrés, 50 km | 2 | « תפיסת הנביעות והזרמת מימיהן בצינורות חרס » |
| Conseil : chaussures pour marcher dans l'eau sur le sentier de l'aqueduc, sentier « sec » possible | 2 | « יש להצטייד בנעליים להליכה במים » |

Stations (noms de la brochure, page 2) : תצפית הסכר ; מפעל צינורות החרס, אמת המים הנמוכה והמחצבה ; טחנות קמח ביזנטיות. Les trois exercices s'appuient sur les repères 1, 3 et 5.

### Comparaison avec le cours (Drive)

Deux documents du dossier « סיור 15- קיסריה, נחל תנינים, אפולוניה » ont été lus : `20260820 סיור 15 מערכות מים נחל תנינים.docx` et `נחל תנינים_ג_סר הזרקא-חורחה.docx` (transcription mise en forme). Ils concordent sur la longueur du barrage (environ 194 m), la brèche de la crête de kourkar, les moulins à roue verticale et les tuyaux de terre cuite de Kovlanov. Leurs textes ne sont pas versionnés.

**Faits écartés parce que les documents se contredisent :**

- **Qui a construit le barrage, et quand.** La brochure parle des Romains et d'une construction « pas plus tard que le début du IVe siècle » ; la transcription du cours l'attribue aux Byzantins (IVe–Ve siècles). Rien n'est publié sur ce point. **À trancher par Lionel.**
- **Dates de l'assèchement des marais.** La brochure donne 1922 (et 1926 pour l'ingénieur français) ; la transcription du cours situe l'achat par פיק״א au début des années 1930. Aucune date de l'assèchement n'est publiée.

Non repris non plus : les « 3 000 sources » et la légende des deux frères (anecdotes de la brochure seule), les horaires et tarifs.

### Carte et conditions pratiques

- Point de référence : 32.5475, 34.915 — [Nahal Taninim](https://en.wikipedia.org/wiki/Nahal_Taninim) (lu le 5 décembre 2026 ; identique au point déjà utilisé par la carte du jeu). La source ne dit pas à quel endroit du ruisseau correspond ce point : ce n'est ni l'entrée ni le parking.
- Région : מישור החוף. La brochure situe la réserve « במישור חוף הכרמל » (p. 1) et le jeu range déjà le lieu dans cette région.
- Page RTG consultée le 5 décembre 2026 (à travers l'outil de lecture web, pas dans un navigateur) : on ne peut patauger que dans l'eau de l'aqueduc ; la brochure, elle, écrit « אין להיכנס למים » pour la réserve. La fiche le signale et renvoie à la page officielle pour les horaires, les tarifs et la réservation.

### Vérifications

- Tests רט״ג : 42 sur 42 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Les compteurs fixes des tests passent de 21 à 22 lieux, de 34 à 35 documents associés, de 30 à 31 fichiers de faits et de 235 à 238 exercices.
- `npm test` : 231 réussis, 53 en échec. Les 53 échecs demandent PostgreSQL, absent de la session (`connect ENOENT /var/tmp/.s.PGSQL.5433`) : **ces tests n'ont pas été exécutés ici**, la CI GitHub les lance sur Postgres 17.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé / guide / entraînement, mini-fiche de la bibliothèque et première question du quiz. Pas de défilement horizontal, aucune erreur JavaScript. **Pas vérifié sur un vrai téléphone.**
- `tests/rtg-browser.mjs` : 24 contrôles réussis, 2 en échec (« lien officiel » et « nouvel onglet » sur la fiche d'un guide). Ces deux échecs existent déjà sur `main` sans ce changement ; ils ne sont pas corrigés ici.
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs` et `coverage.mjs`. `derive.mjs` n'a pas été relancé (il a besoin des textes de l'import). Aucun JS ni CSS modifié, donc pas de changement de version ni de cache. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure (faune, flore, sentier du ruisseau, consignes) n'est pas contrôlé. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 6 décembre 2026 — נבי סמואל

### Comment la source a été lue

- Le matin (exécution automatique), la brochure était illisible : `static.parks.org.il` refusé par le proxy de la session, plus aucun artefact `rtg-text` (expiré), et dans Drive la brochure n'est que dans `RTG_Partie_13_sur_14.zip` (62 Mo ; le connecteur Drive refuse au-delà de 10 Mo). Aucune fiche n'avait été écrite.
- Lionel a ensuite autorisé (« Oui », dans la session) la **réparation de `rtg-text-out.yml`** : si l'artefact `rtg-text` a expiré, `tools/rtg/text_out.py fetch` télécharge le PDF officiel (lien `officialUrl` de l'inventaire, parks.org.il seulement) et **refuse le fichier si son SHA-256 n'est pas celui de l'inventaire**. Usage inchangé : mettre les identifiants dans `tools/rtg/text_out_ids.txt` et pousser.
- [Exécution 47621188550](https://github.com/lebrati58/moreh-derech-next/actions/runs/47621188550) : PDF téléchargé depuis parks.org.il le 6 décembre 2026, 431 831 octets, 2 pages, SHA-256 identique à l'inventaire.
- **Limite de lecture :** seul le texte extrait (PyMuPDF) est arrivé dans la session ; l'artefact contenant le PDF n'est pas téléchargeable d'ici. Les pages n'ont donc **pas été vues en image** (contrairement à נחל תנינים). Méthode notée `manual_read_of_extracted_official_pdf_text`. Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte de leur page.
- Le document `68a01dbb8966` était classé « other » / « מישור החוף » avec un titre automatique. Corrigé dans `content/rtg/corrections.json` : type « brochure » (la [page des brochures de רט״ג](https://www.parks.org.il/files/%D7%93%D7%A4%D7%93%D7%A4%D7%95%D7%AA/) le liste comme « דפדפת נבי סמואל », sous « דפדפות יוש »), titre, lieu, région. Conséquence : 101 documents prioritaires au lieu de 100 (78 brochures).

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Identifié à מצפה d'après la Bible ; **selon la tradition** à רמה, lieu de sépulture de Samuel ; tombe dans la grotte sous la forteresse | 1 | « לפי המסורת מזוהה נבי סמואל עם רמה, מקום קבורתו של » |
| Quartier d'habitation et rue centrale de l'époque du Second Temple, avec un canal d'évacuation des eaux de pluie ; maisons à deux étages | 1 | « ורחוב מרכזי שמתחתיו תעלה לניקוז מי גשמים » |
| Époque perse : probable centre administratif de la province de Yehud, d'après les empreintes « יהד » sur des anses de jarres | 1 | « היה כאן כנראה מרכז מינהלי של פחוות יהודה » |
| 1099 : les Croisés voient Jérusalem d'ici, d'où « הר השמחה » ; forteresse du XIIe siècle qui domine la route de la Shéphéla à Jérusalem | 1 | « זו, החולשת על הדרך מהשפלה לירושלים » |
| La carrière croisée est aussi un fossé de défense ; pierres taillées sur place pour la forteresse et l'église | 1 | « בהמשך המסלול נראית המחצבה שהיא גם חפיר » |
| Conseil : commencer au panneau d'explication de l'entrée, puis continuer vers l'ouest jusqu'au mur croisé | 1 | « הסיור מתחיל משלט ההסבר הכללי בכניסה » |

Stations (noms de la légende de la carte, page 2) : שרידי יישוב מתקופת בית שני ; החומה הצלבנית ושער הכניסה למבצר ; מחצבה צלבנית. Les trois exercices s'appuient sur les repères 4, 3 et 5.

### Comparaison avec le cours (Drive)

Deux documents du cours ont été lus : `20260813 סיור 14 סובב ירושלים נבי סמואל.docx` et `נבי סמואל.docx`. Ils concordent sur les identifications (מצפה / רמה), les empreintes « יהד », 1099 et « הר השמחה », la carrière qui sert aussi de fossé, la rue avec son canal. Leurs textes ne sont pas versionnés.

**Fait écarté parce que les documents se contredisent :** l'altitude (885 m dans la brochure, 908 m dans les deux documents du cours). **À trancher par Lionel.**

Non repris non plus : les horaires (la brochure, le cours et la page du site ne disent pas la même chose), les dimensions de la tranchée de carrière, le fondateur séleucide de l'agglomération, 1187, 1730 et 1917 (brochure seule, non recoupés).

### Carte et conditions pratiques

- Point de référence : 31.83298, 35.18163 — [Tomb of Samuel](https://en.wikipedia.org/wiki/Tomb_of_Samuel) (lu le 6 décembre 2026 sur une copie de la page datée du 9 novembre 2026). C'est le bâtiment de la tombe, ni l'entrée ni le parking. La carte du jeu garde son propre point (31.8327, 35.1801), à environ 150 m.
- Région : הרי ירושלים וסובב ירושלים. La brochure dit du lieu « שהוא הגבוה ביותר בהרי ירושלים » (p. 1).
- Page RTG consultée le 6 décembre 2026 (outil de lecture web, pas un navigateur) : point de vue du toit fermé les jours de pluie ; pas d'ascenseur vers la tombe souterraine. La fiche renvoie à la page officielle pour les horaires.

### Vérifications

- Tests רט״ג : 43 sur 43, dont un nouveau test pour ce lieu. Compteurs : 23 lieux, 36 documents associés, 32 fichiers de faits, 241 exercices, 101 documents prioritaires.
- `npm test` : 231 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session : **non exécutés ici**.
- Navigateur (Chromium, 390×844) : fiche du lieu et page du document dans la bibliothèque. Pas de défilement horizontal, aucune erreur JavaScript (seuls des chargements réseau externes échouent dans la session). `tests/rtg-browser.mjs` n'a pas été relancé. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur le texte extrait et non sur les pages mises en page. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 7 décembre 2026 — תל באר שבע

### Choix du lieu

- Le premier lieu non fait de la liste était **כנסיית הקבר וכנסיית אלכסנדר נבסקי** : écarté (voir « Lieux sans source officielle »).
- Le suivant, **תל באר שבע**, a une brochure officielle (`05006cbba25a`). Les autres brochures rattachées automatiquement à ce lieu (אשכול, מגידו, תל ערד…) ne font que le mentionner : elles ne sont pas des sources de cette fiche et leurs liens n'ont pas été touchés.

### Comment la source a été lue

- PDF lu : la **copie de la brochure officielle rangée dans la bibliothèque RTG du Drive** (`דפדפת גן לאומי תל באר שבע_05006c.pdf`, 623 121 octets). Son SHA-256 est identique à celui de l'inventaire. Le même fichier avait été téléchargé depuis parks.org.il le 6 décembre par `rtg-text-out` ([exécution 47622530250](https://github.com/lebrati58/moreh-derech-next/actions/runs/47622530250), même empreinte). Il n'a pas été retéléchargé aujourd'hui (`static.parks.org.il` reste inaccessible depuis la session).
- Les deux pages ont été rendues en images et **lues à l'écran**. Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte extrait de leur page.
- La même brochure se trouve aussi dans le dossier du cours (`עלון גן לאומי תל באר שבע.pdf`, même taille ; empreinte non comparée).

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| 2005 : l'UNESCO inscrit les trois tels bibliques (חצור, מגידו, באר שבע), choisis parmi environ 200 tels | 1 | « הכריז אונסקו על שלושת התלים המקראיים » |
| Ville de la couche 2 : plan ovale, mur à casemates, habitations et bâtiments d'administration ; ville des fonctionnaires du Néguev du royaume de Juda | 2 | « העיר נועדה לשמש את פקידי המינהל של אזור הנגב בממלכת » |
| Autel à quatre cornes : copie reconstituée sur l'esplanade, original au Musée d'Israël ; son démontage témoigne d'un changement du culte | 2 | « המזבח המקורי מוצג במוזיאון ישראל » |
| Puits à gauche de la porte, côté extérieur ; pour les habitants et les caravanes ; **« יש המקשרים »** avec le puits d'Abraham et d'Isaac (Genèse) | 2 | « היא נחצבה לעומק רב, ומימיה שימשו את תושבי העיר ואת עוברי » |
| Système d'eau : fait partie des fortifications, pour le temps de siège ; puits à escalier, réservoir de cinq salles, canal qui amène les crues du נחל חברון ; le puits sert au quotidien | 2 | « ונועד להבטיח לתושביה גישה אל מאגר המים בשעת מצור » |
| Conseil : la visite part de l'esplanade de l'autel et finit au système d'eau ; environ une heure | 2 | « הסיור באתר מתחיל ברחבת המזבח, עולה לשער העיר והבאר שלצדו » |

Stations (noms de la liste numérotée de la brochure, page 2) : המזבח (1) ; באר המים (3) ; מפעל המים (15). Les trois exercices s'appuient sur les repères 1, 5 et 3.

### Comparaison avec le cours (Drive)

Deux documents ont été lus : `20260528 סיור 3 נגב צפוני תל באר שבע.docx` (notes du cours) et `1. תל שבע.docx` (exercice d'une élève sur le système d'eau). Ils concordent sur l'UNESCO, la ville administrative, le puits hors de la porte et son lien possible avec le serment d'Abraham, la copie de l'autel à l'entrée, les crues du נחל חברון. Leurs textes ne sont pas versionnés.

**Faits écartés parce que les documents se contredisent :**

- **Où les pierres de l'autel ont été trouvées.** Brochure : dans un mur de בית המחסנים. Notes du cours : dans מבנה המרתפים. Non publié. **À trancher par Lionel.**
- **Date de la réforme religieuse.** Brochure : Ézéchias, fin du VIIIe siècle av. J.-C. Notes du cours : Ézéchias « fin du VIIe » ou « ישעיהו, fin du VIe ». Ni la réforme ni sa date ne sont publiées. **À trancher par Lionel.**
- **Maisons d'habitation.** Brochure : environ 70 maisons et 300 habitants. Cours : « peu de maisons ». Aucun nombre publié.
- **Profondeur du puits à escalier.** La brochure donne elle-même deux chiffres (environ 17 m et environ 20 m). Non publié. Le volume du réservoir (700) n'est pas publié non plus : l'unité diffère dans l'exercice de l'élève.

Non repris non plus : le barrage sur le נחל חברון (cours seul), la profondeur du puits de la porte (69 m), Sennachérib et 701, le séisme d'Amos, les époques tardives et 1917 (brochure seule, non recoupés), les horaires et tarifs.

### Carte et conditions pratiques

- Point de référence : 31.24472, 34.84083 — [Tel Be'er Sheva](https://en.wikipedia.org/wiki/Tel_Be'er_Sheva_National_Park) (lu le 7 décembre 2026 sur une copie de la page datée du 23 novembre 2026 ; identique au point déjà utilisé par la carte du jeu). La source ne dit pas à quel endroit du tel correspond ce point : ce n'est ni l'entrée ni le parking.
- Région : הנגב הצפוני. La brochure situe le parc à l'est de Beer Sheva et identifie la vallée avec le « נגב יהודה » biblique (p. 1). Le classement automatique « חיפה והכרמל » est corrigé dans `content/rtg/corrections.json`.
- Page RTG consultée le 7 décembre 2026 (outil de lecture web, pas un navigateur) : l'inscription à l'avance garantit une place ; mains courantes le long des escaliers, y compris ceux du système d'eau. La fiche renvoie à la page officielle pour les horaires et les tarifs.

### Vérifications

- Tests רט״ג : 44 sur 44, dont un nouveau test pour ce lieu. Compteurs : 24 lieux, 37 documents associés, 33 fichiers de faits, 244 exercices.
- `npm test` : 231 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : 24 contrôles réussis, 2 en échec (« lien officiel » et « nouvel onglet » sur la fiche d'un guide), les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu et page du document. Pas de défilement horizontal, aucune erreur JavaScript (seuls des chargements réseau externes échouent dans la session). **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : l'histoire des couches, les autres stations du parcours et les consignes ne sont pas contrôlées. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## Lieux sans source officielle

| Date | Lieu | Raison |
| --- | --- | --- |
| 7 décembre 2026 | כנסיית הקבר וכנסיית אלכסנדר נבסקי (`exam:jerusalem:holy_sepulchre`) | Ce n'est pas un site de רשות הטבע והגנים. Le seul document rattaché est un article de magazine sur קאסר אל יהוד (`3ece7cdf5366`), sans rapport avec le lieu ; ni brochure ni guide dans le catalogue. Rien n'a été écrit. |

## Suite

20 lieux de la carte sur 46 ont une fiche, 1 est écarté, 25 restent à examiner dans l'ordre de la liste. Le prochain est ראש פינה : ses documents sont la brochure de כורזים et deux articles de magazine, il faudra vérifier s'il existe une source officielle sur le lieu (sinon, lieu à écarter). Les textes des brochures de קיסריה, נמרוד et עין גדי ont déjà été sortis par `rtg-text-out` le 6 décembre (annotations de l'exécution 47622530250). Pour lire un autre PDF officiel : `tools/rtg/text_out_ids.txt` + `rtg-text-out.yml`.
