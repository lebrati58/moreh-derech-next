# Fiches רט״ג quotidiennes — journal

Règle fixée par Lionel le 4 décembre 2026 : **une fiche רט״ג par jour**, jamais plusieurs. Une seule branche (`claude/rtg-quotidien`) et une seule PR qui s'allonge ; Lionel la met en ligne en disant « yallah ».

Même format et même niveau de preuve que le lot 14 ([Mamshit et Hérodion](mamshit-herodium-brochures.md)) : cinq repères, un conseil, trois stations, trois exercices ouverts (niveaux 1, 2, 3). Chaque fait porte la page physique du PDF et une citation exacte. Seule la sélection publiée est contrôlée : aucun audit intégral du document (`fullyAudited: false`).

Ordre : la liste de `public/rtg/places.json` (46 lieux du calque רט״ג de la carte). Un lieu est « fait » quand un de ses documents porte `"fx": true`.

## Lieux en attente dans la PR

| Date | Lieu | Fiche | Source officielle | Pages | SHA-256 du PDF lu |
| --- | --- | --- | --- | --- | --- |
| 5 décembre 2026 | שמורת טבע נחל תנינים (carte : `exam:coast:taninim`) | `rtg-sites.html#/s/nahal-taninim` · `content/rtg/facts/7a7765facbe1.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/nachal-Taninim.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a0%d7%97%d7%9c-%d7%aa%d7%a0%d7%99%d7%a0%d7%99%d7%9d/) | 1 et 2 (PDF de 2 pages) | `7a7765facbe1d039ac3e29cc96bccd9a49a2e7f38ed47165f563e0388543c7af` (1 135 484 octets) |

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

## 6 décembre 2026 — נבי סמואל : aucune fiche écrite (source illisible aujourd'hui)

Lieu du jour : נבי סמואל (carte : `exam:jerusalem_hills:nebi_samuel`), premier lieu non fait de la liste.

- Le lieu **a** une brochure officielle : « דפדפת נבי סמואל », rangée sous « דפדפות יוש » sur la [page des brochures de רט״ג](https://www.parks.org.il/files/%D7%93%D7%A4%D7%93%D7%A4%D7%95%D7%AA/) (lien vérifié le 6 décembre 2026) : [nebi-samuel.pdf](https://static.parks.org.il/wp-content/uploads/2025/04/nebi-samuel.pdf), 2 pages. Dans le catalogue c'est le document `68a01dbb8966`, classé par erreur « other » et « מישור החוף » (titre automatique « דפדפות יוש — ברוכים הבאים סיור באתר »). Il faudra corriger son type en « brochure » dans `content/rtg/corrections.json` le jour où la fiche sera écrite.
- **Le PDF n'a pas pu être lu aujourd'hui**, par aucun des moyens :
  - `static.parks.org.il` : refusé par le proxy de la session (403) ; l'outil de lecture web demande une autorisation que personne ne peut donner pendant une exécution automatique ;
  - `rtg-text-out.yml` : toujours inutilisable, il n'y a plus aucun artefact `rtg-text` (expiré) ;
  - Drive : cette brochure n'existe pas en fichier séparé dans la bibliothèque RTG. Elle est seulement dans `RTG_Partie_13_sur_14.zip` (62 Mo), et le connecteur Drive refuse les téléchargements de plus de 10 Mo.
- Conformément à la règle (« si aucune source officielle n'est lisible : aucune fiche »), **rien n'a été écrit** : aucun fait, aucune fiche, aucun fichier de données modifié. Le lieu n'est pas écarté : il reste le prochain.
- Non utilisés à la place de la brochure : « נבי סמואל - חוברת מאמרים » (`a8138087f1cf`, recueil d'articles de 74 pages, type « article », présent dans Drive) et la brochure anglaise de 2018. Ce ne sont pas la brochure de visite du catalogue ; à Lionel de dire s'il veut qu'on s'en serve.

**Pour débloquer (au choix de Lionel) :**

1. déposer `nebi-samuel.pdf` en fichier séparé dans le dossier Drive de la bibliothèque RTG (le plus simple) ; ou
2. autoriser la réparation de `rtg-text-out.yml` pour qu'il télécharge lui-même un PDF officiel quand l'artefact a expiré (changement d'un workflow, donc à valider) ; ou
3. relancer l'import complet `rtg-import.yml` (long, recrée l'artefact pour 14 jours).

Le même blocage reviendra pour tous les documents qui ne sont que dans les fichiers zip de la bibliothèque.

## Lieux sans source officielle

Aucun lieu écarté pour l'instant. (Le 5 décembre, le premier lieu non fait de la liste avait une brochure officielle lisible.)

## Suite

18 lieux de la carte sur 46 ont une fiche, 28 restent à examiner dans l'ordre de la liste. Le prochain est toujours נבי סמואל : sa brochure officielle existe (`68a01dbb8966`), mais il faut d'abord pouvoir la lire (voir le 6 décembre).
