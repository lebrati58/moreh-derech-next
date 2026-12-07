# Fiches de Massada (Moreh Derech NEXT — sites 3D). Hébreu d'abord, puis fr/en/ru.
# Sources : cours (Drive), Josèphe (Guerre des Juifs 7.252–406), Wikipédia, WiBiLex (Deutsche Bibelgesellschaft).
# Toute position vient d'OpenStreetMap (identifiants cités) ; les dimensions viennent des sources citées.
import json, sys

DRIVE_ROMAN = {"kind": "drive", "label": "התקופה הרומית הראשונה (סיכום הרצאה)", "url": "https://drive.google.com/file/d/16VZd3J6UNXoADV1hFpMrUoOJi0_y4pRA/view"}
DRIVE_LOZ = {"kind": "drive", "label": "מצדה — לו״ז הסיור (יוסף בן מתתיהו, נאום אלעזר בן יאיר; ידין)", "url": "https://drive.google.com/file/d/1uXt-2ymKuXeOYJb2XXHejki_3tJ1I7Ks/view"}
JOS_DESC = {"kind": "primary", "label": "יוסף בן מתתיהו, מלחמת היהודים 7.275–319", "url": "https://lexundria.com/j_bj/7.275-7.319/wst"}
JOS_SIEGE = {"kind": "primary", "label": "יוסף בן מתתיהו, מלחמת היהודים 7.252–388", "url": "https://lexundria.com/j_bj/7.252-7.388/wst"}
WIKI = {"kind": "online", "label": "Masada (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Masada"}
WIBI = {"kind": "online", "label": "Masada — WiBiLex (Deutsche Bibelgesellschaft)", "url": "https://www.die-bibel.de/stichwort/51989"}
OSM = lambda w: {"kind": "online", "label": "OpenStreetMap " + w, "url": "https://www.openstreetmap.org/" + w}

def L(he, fr, en, ru): return {"he": he, "fr": fr, "en": en, "ru": ru}

periods = [
  {"n": 1, "name": L("חשמונאית", "Hasmonéenne", "Hasmonean", "Хасмонейская"), "dates": L("המאה ה-2–1 לפנה״ס", "IIe–Ier s. av. J.-C.", "2nd–1st c. BCE", "II–I вв. до н. э.")},
  {"n": 2, "name": L("הורדוס", "Hérode", "Herod", "Ирод"), "dates": L("37–4 לפנה״ס", "37–4 av. J.-C.", "37–4 BCE", "37–4 гг. до н. э.")},
  {"n": 3, "name": L("המרד הגדול והמצור", "Grande Révolte et siège", "Great Revolt and siege", "Великое восстание и осада"), "dates": L("66–73/74 לסה״נ", "66–73/74 apr. J.-C.", "66–73/74 CE", "66–73/74 гг. н. э.")},
  {"n": 4, "name": L("ביזנטית — נזירים", "Byzantine — moines", "Byzantine — monks", "Византийская — монахи"), "dates": L("המאות ה-5–6 לסה״נ", "Ve–VIe s.", "5th–6th c. CE", "V–VI вв.")},
  {"n": 5, "name": L("מצדה היום", "Massada aujourd’hui", "Masada today", "Масада сегодня"), "dates": L("חפירות ידין 1963–1965 · אונסק״ו 2001", "fouilles Yadin 1963–1965 · UNESCO 2001", "Yadin excavations 1963–65 · UNESCO 2001", "раскопки Ядина 1963–65 · ЮНЕСКО 2001")},
]

M = []
def mon(**k): M.append(k)

mon(id="masada_hasmonean", **{"from": 1, "to": 1}, certainty="hypothesis", pri=1,
    name=L("המבצר החשמונאי", "La forteresse hasmonéenne", "The Hasmonean fortress", "Хасмонейская крепость"),
    text=L("יוסף בן מתתיהו כותב שיונתן הכהן הגדול בנה ראשון מבצר במקום וקרא לו מצדה; יש המייחסים את הביצור לאלכסנדר ינאי. בחפירות לא זוהו שרידי בנייה חשמונאיים.",
           "Josèphe écrit que « Jonathan le grand prêtre » bâtit le premier une forteresse et l’appela Massada ; d’autres l’attribuent à Alexandre Jannée. Les fouilles n’ont identifié aucun bâtiment hasmonéen.",
           "Josephus writes that “Jonathan the high priest” first built a fortress here and called it Masada; others attribute it to Alexander Jannaeus. Excavations identified no Hasmonean buildings.",
           "Иосиф Флавий пишет, что «первосвященник Ионатан» первым построил здесь крепость и назвал её Масадой; другие приписывают её Александру Яннаю. Раскопки не выявили хасмонейских построек."),
    placementNote=L("אין שרידים מזוהים ולכן אין סימון בסצנה.", "Aucun vestige identifié : rien n’est placé dans la scène.", "No identified remains, so nothing is placed in the scene.", "Опознанных остатков нет, поэтому в сцене ничего не показано."),
    debate=L("איזה יונתן? יונתן החשמונאי (אחי יהודה המכבי) או אלכסנדר ינאי (יהונתן) — הדבר שנוי במחלוקת.", "Quel Jonathan ? Le frère de Judas Maccabée ou Alexandre Jannée (Yehonatan) : la question est débattue.", "Which Jonathan? Judas Maccabeus’ brother or Alexander Jannaeus (Yehonatan) — debated.", "Какой Ионатан? Брат Иуды Маккавея или Александр Яннай (Иехонатан) — спорно."),
    sources=[JOS_DESC, WIKI])

mon(id="masada_casemate_wall", **{"from": 2, "to": 5}, certainty="attested", keep=True, pri=2,
    name=L("חומת הסוגרים", "La muraille à casemates", "The casemate wall", "Казематная стена"),
    builder=L("הורדוס", "Hérode", "Herod", "Ирод"),
    text=L("חומה כפולה המקיפה את כל ראש ההר (מלבד הארמון הצפוני), ובין שני הקירות חדרים — ״סוגרים״. בימי המרד גרו המורדים בחדרים אלה.",
           "Double mur entourant tout le sommet (sauf le palais du Nord), avec des pièces entre les deux murs — les « casemates ». Pendant la révolte, les rebelles y habitaient.",
           "A double wall around the whole summit (except the Northern Palace), with rooms between the two walls — the “casemates”. During the revolt the rebels lived in them.",
           "Двойная стена вокруг всей вершины (кроме Северного дворца) с помещениями между стенами — «казематами». Во время восстания в них жили повстанцы."),
    dims=L("יוסף בן מתתיהו: אורך 7 ריס, גובה 12 אמה, רוחב 8 אמה, 38 מגדלים בגובה 50 אמה (תרגום ויסטון). בחפירות: אורך כ-1,300 מ׳; קיר חיצוני 1.4 מ׳, קיר פנימי כ-1 מ׳, גובה 4–5 מ׳, כ-30 מגדלים במרווחים של 35–90 מ׳.",
           "Josèphe : 7 stades de long, 12 coudées de haut, 8 de large, 38 tours de 50 coudées (trad. Whiston). Fouilles : env. 1 300 m ; mur extérieur 1,4 m, intérieur env. 1 m, 4–5 m de haut, env. 30 tours espacées de 35 à 90 m.",
           "Josephus: 7 stadia long, 12 cubits high, 8 wide, 38 towers 50 cubits high (Whiston). Excavations: c. 1,300 m; outer wall 1.4 m, inner c. 1 m, 4–5 m high, c. 30 towers 35–90 m apart.",
           "Иосиф: длина 7 стадий, высота 12 локтей, ширина 8, 38 башен по 50 локтей (пер. Уистона). Раскопки: ок. 1300 м; внешняя стена 1,4 м, внутренняя ок. 1 м, высота 4–5 м, ок. 30 башен через 35–90 м."),
    placementNote=L("התוואי לפי היקף האתר ב-OpenStreetMap; המגדלים מצוירים במרווחים קבועים (מיקומם המדויק אינו בנתונים).", "Tracé : contour du site dans OpenStreetMap ; tours dessinées à intervalle régulier (leurs positions exactes ne sont pas dans les données).", "Line: site outline in OpenStreetMap; towers drawn at regular intervals (exact positions not in the data).", "Линия: контур памятника в OpenStreetMap; башни нарисованы через равные интервалы (точных мест нет в данных)."),
    schematic=True, shape={"type": "casemate", "osm": "site", "kind": "dolomite", "h": 5, "towerEvery": 55, "towerH": 7},
    sources=[JOS_DESC, WIBI, WIKI, OSM("way/32231475")])

mon(id="masada_northern_palace", **{"from": 2, "to": 5}, certainty="attested", keep=True, pri=3,
    name=L("הארמון הצפוני", "Le palais du Nord", "The Northern Palace", "Северный дворец"),
    builder=L("הורדוס", "Hérode", "Herod", "Ирод"),
    text=L("ארמון בשלוש מדרגות התלויות על הצוק הצפוני: למעלה — חדרי המגורים ומרפסת חצי-עגולה; באמצע — מבנה עגול לאירוח; למטה — אולם מוקף עמודים ובית מרחץ קטן. יוסף בן מתתיהו מתאר ארמון ״במעלה המערבי… נוטה לצד צפון״.",
           "Palais à trois niveaux accrochés à la falaise nord : en haut les appartements et une exèdre semi-circulaire ; au milieu un pavillon circulaire de réception ; en bas une salle entourée de colonnes et un petit bain. Josèphe décrit un palais « à la montée occidentale… incliné vers le nord ».",
           "A palace on three levels hanging on the northern cliff: living quarters and a semicircular porch at the top; a circular reception pavilion in the middle; a colonnaded hall and a small bath at the bottom. Josephus describes a palace “at the western ascent… inclining to the north”.",
           "Дворец на трёх уровнях на северном утёсе: наверху жилые покои и полукруглая экседра; посередине круглый павильон для приёмов; внизу зал с колоннадой и небольшая баня. Иосиф описывает дворец «у западного подъёма… склоняющийся к северу»."),
    dims=L("המדרגה התיכונה נמוכה בכמעט 20 מ׳ מהעליונה, והתחתונה נמוכה בעוד 15 מ׳ (WiBiLex).", "Terrasse médiane presque 20 m sous la terrasse supérieure, terrasse inférieure 15 m plus bas encore (WiBiLex).", "Middle terrace almost 20 m below the upper one, lower terrace a further 15 m down (WiBiLex).", "Средняя терраса почти на 20 м ниже верхней, нижняя ещё на 15 м ниже (WiBiLex)."),
    remains=L("קירות, ציורי קיר וריצופי פסיפס שוחזרו; בבית המרחץ התחתון נמצאו שרידי שלושה בני אדם.", "Murs, fresques et mosaïques restaurés ; dans le bain inférieur, les restes de trois personnes.", "Walls, frescoes and mosaics restored; remains of three people were found in the lower bath.", "Стены, фрески и мозаики восстановлены; в нижней бане найдены останки трёх человек."),
    placementNote=L("שלוש המדרגות ממוקמות לפי נקודות OpenStreetMap ״דרגה עליונה / תיכונה / תחתונה״; הבניינים עצמם בצורה פשוטה.", "Les trois terrasses sont placées sur les points OpenStreetMap « terrasse supérieure / médiane / inférieure » ; bâtiments simplifiés.", "The three terraces sit on the OpenStreetMap points “upper / middle / lower terrace”; buildings simplified.", "Три террасы поставлены по точкам OpenStreetMap «верхняя / средняя / нижняя»; здания упрощены."),
    schematic=True, shape={"type": "terraces", "upper": "o:upper", "middle": "o:middle", "lower": "o:lower", "drop1": 20, "drop2": 15},
    sources=[JOS_DESC, WIBI, WIKI, OSM("way/751256375")])

for (mid, key, he, fr, en, ru, h, osmid, txt) in [
  ("masada_western_palace", "western", "הארמון המערבי", "Le palais occidental", "The Western Palace", "Западный дворец", 6, "way/737549501",
   L("הארמון הגדול ביותר במצדה, מרכז השלטון והאירוח; נבנה בכמה שלבים סביב חצר.", "Le plus grand palais de Massada, centre administratif et de réception, bâti en plusieurs phases autour d’une cour.", "Masada’s largest palace, the administrative and reception centre, built in several phases around a courtyard.", "Самый большой дворец Масады, административный и приёмный центр, построенный в несколько этапов вокруг двора.")),
  ("masada_storerooms", "storerooms", "מכלול המחסנים", "Les entrepôts", "The storerooms", "Склады", 4, "way/737549509",
   L("מחסנים ארוכים למזון, יין ושמן. יוסף בן מתתיהו מספר שהמזון נשמר בהם שנים רבות.", "Longs magasins pour la nourriture, le vin et l’huile ; Josèphe raconte que les vivres s’y conservaient longtemps.", "Long storerooms for food, wine and oil; Josephus says the provisions kept there for a long time.", "Длинные склады для еды, вина и масла; по Иосифу, припасы хранились там долго.")),
  ("masada_bathhouse", "bath", "בית המרחץ", "Les thermes", "The bathhouse", "Бани", 5, "way/737549519",
   L("בית מרחץ רומי בסגנונו: חדר הלבשה, חדר קר, חדר פושר וחדר חם מחומם מתחת לרצפה.", "Bain de style romain : vestiaire, salle froide, tiède et chaude chauffée par le sol.", "A Roman-style bathhouse: changing room, cold, warm and hot rooms heated under the floor.", "Баня римского типа: раздевалка, холодный, тёплый и горячий залы с подогревом пола.")),
  ("masada_small_palaces", "smallpal", "הארמונות הקטנים", "Les petits palais", "The small palaces", "Малые дворцы", 4, None,
   L("שלושה מבני מגורים מפוארים בדרום-מערב ההר, כנראה לבני משפחת המלך או לנכבדים.", "Trois résidences au sud-ouest du sommet, probablement pour la famille royale ou des dignitaires.", "Three residences in the south-west of the summit, probably for the royal family or dignitaries.", "Три резиденции на юго-западе вершины, вероятно для царской семьи или сановников.")),
  ("masada_columbarium", "columb", "מגדל הקולומבריום", "La tour-columbarium", "The columbarium tower", "Башня-колумбарий", 7, "way/737549498",
   L("מבנה עגול שקירותיו מלאים גומחות קטנות; כנראה שובך יונים (לבשר ולזבל) או מקום לכדים.", "Bâtiment rond aux murs creusés de petites niches : probablement un pigeonnier (viande et engrais) ou un dépôt de jarres.", "A round building with walls full of small niches — probably a dovecote (meat and fertiliser) or a jar store.", "Круглое здание со стенами в нишах — вероятно, голубятня (мясо и удобрение) или хранилище кувшинов.")),
  ("masada_pool", "swim", "בריכת השחייה", "La piscine", "The swimming pool", "Бассейн", 1.5, "way/737549520",
   L("בריכה גלויה בדרום ההר, מוקפת מדרגות; עדות לשפע המים שנאגרו בבורות.", "Bassin à ciel ouvert au sud du sommet, avec des marches — preuve de l’eau abondante stockée dans les citernes.", "An open pool in the south of the summit with steps — evidence of the water stored in the cisterns.", "Открытый бассейн на юге вершины со ступенями — свидетельство запасов воды в цистернах.")),
]:
    shp = {"type": "footprint", "osm": key, "h": h, "kind": "dolomite"}
    mon(id=mid, **{"from": 2, "to": 5}, certainty="attested", keep=True, name=L(he, fr, en, ru), builder=L("הורדוס", "Hérode", "Herod", "Ирод"), text=txt,
        placementNote=L("קווי היסוד לפי OpenStreetMap; הגובה לצורך המחשה.", "Plan au sol d’après OpenStreetMap ; hauteur indicative.", "Footprint from OpenStreetMap; height indicative.", "План по OpenStreetMap; высота условная."),
        shape=shp, sources=[WIKI, WIBI] + ([OSM(osmid)] if osmid else []))

M[[m["id"] for m in M].index("masada_storerooms")]["dims"] = L("לפי WiBiLex: מחסן ציבורי אחד בצפון (27 × 3.8 מ׳) ו-11 מחסנים בדרום (27 × 4 מ׳ כל אחד).", "Selon WiBiLex : un magasin au nord (27 × 3,8 m) et 11 au sud (27 × 4 m chacun).", "Per WiBiLex: one storeroom in the north (27 × 3.8 m) and 11 in the south (27 × 4 m each).", "По WiBiLex: один склад на севере (27 × 3,8 м) и 11 на юге (по 27 × 4 м).")
M[[m["id"] for m in M].index("masada_western_palace")]["dims"] = L("כ-4,000 מ״ר (WiBiLex).", "Env. 4 000 m² (WiBiLex).", "About 4,000 m² (WiBiLex).", "Около 4000 м² (WiBiLex).")

mon(id="masada_cisterns", **{"from": 2, "to": 5}, certainty="attested", keep=True,
    name=L("בורות המים", "Les citernes", "The cisterns", "Цистерны"), builder=L("הורדוס", "Hérode", "Herod", "Ирод"),
    text=L("הורדוס חצב בסלע בורות מים גדולים (יוסף בן מתתיהו). מי השיטפונות הוזרמו מן הוואדיות בתעלות אל הבורות במדרון הצפון-מערבי, ומשם הועלו המים לראש ההר דרך ״שער המים״.",
           "Hérode fit tailler dans le roc de grandes citernes (Josèphe). Les crues des oueds étaient dérivées par des canaux vers les citernes du versant nord-ouest, puis l’eau était montée au sommet par la « porte de l’eau ».",
           "Herod cut large cisterns in the rock (Josephus). Flash floods from the wadis were channelled to cisterns on the north-west slope; water was then carried up through the “Water Gate”.",
           "Ирод высек в скале большие цистерны (Иосиф). Паводки из вади отводились каналами к цистернам на северо-западном склоне, затем вода поднималась наверх через «Водяные ворота»."),
    dims=L("כ-40,000 מ״ק בסך הכול (ויקיפדיה).", "Environ 40 000 m³ au total (Wikipédia).", "About 40,000 m³ in total (Wikipedia).", "Всего около 40 000 м³ (Википедия)."),
    placementNote=L("הסימון ב״שער המים״ (נקודת OpenStreetMap); הבורות עצמם חצובים במדרון ואינם מצוירים.", "Repère à la « porte de l’eau » (point OpenStreetMap) ; les citernes, taillées dans le versant, ne sont pas dessinées.", "Marker at the “Water Gate” (OpenStreetMap point); the rock-cut cisterns are not drawn.", "Метка у «Водяных ворот» (точка OpenStreetMap); высеченные цистерны не нарисованы."),
    shape={"type": "marker", "at": "o:watergate", "h": 7}, sources=[JOS_DESC, WIKI, OSM("node/913527022")])

mon(id="masada_snake_path", **{"from": 2, "to": 5}, certainty="attested", keep=True,
    name=L("שביל הנחש", "Le sentier du Serpent", "The Snake Path", "Змеиная тропа"),
    text=L("העלייה המזרחית מכיוון ים המלח. יוסף בן מתתיהו: ״נקראת הנחש״ בשל פיתוליה, ואורך ההליכה בה 30 ריס.", "La montée orientale depuis la mer Morte. Josèphe : « on l’appelle le Serpent » à cause de ses lacets ; la marche fait 30 stades.", "The eastern ascent from the Dead Sea. Josephus: “it is called the Serpent” for its windings; the walk is 30 stadia.", "Восточный подъём от Мёртвого моря. Иосиф: «её называют Змеёй» из-за извилин; путь — 30 стадий."),
    dims=L("הפרש גובה של כ-300 מ׳ (ויקיפדיה).", "Dénivelé d’environ 300 m (Wikipédia).", "About 300 m of ascent (Wikipedia).", "Перепад около 300 м (Википедия)."),
    placementNote=L("התוואי של השביל של היום (OpenStreetMap).", "Tracé du sentier actuel (OpenStreetMap).", "Line of today’s trail (OpenStreetMap).", "Линия современной тропы (OpenStreetMap)."),
    shape={"type": "path", "osm": "snake", "w": 2.2, "color": "#f6e7c0"}, sources=[JOS_DESC, WIKI, OSM("way/97602598")])

# ---- בית הכנסת : fiche détaillée + déroulé de guidage (station de la classe, 15 minutes)
BYU_SYN = {"kind": "online", "label": "BYU Studies 36:3 — The Masada Synagogue (חפירת 1963, מידות, ספסלים)", "url": "https://scholarsarchive.byu.edu/byusq/vol36/iss3/19"}
BAS_PLAN = {"kind": "online", "label": "BAS Library — תוכנית בית הכנסת: השינויים שעשו המורדים, הבורות והמגילות", "url": "https://library.biblicalarchaeology.org/images/bsbr010201823ljpg/"}
BAS_BENCH = {"kind": "online", "label": "BAS Library — ארבע מדרגות הספסלים המטויחים", "url": "https://library.biblicalarchaeology.org/images/bsba410303220ljpg/"}
COJS_SYN = {"kind": "online", "label": "COJS — The Synagogue at Masada (אוסטרקון המעשר, הכיוון)", "url": "https://cojs.org/?p=8228"}
HLP_SYN = {"kind": "online", "label": "HolyLandPhotos — בית הכנסת: הספסלים והחדר האחורי", "url": "https://holylandphotos.org/photos/ICDSMSSY02"}
MADAIN_SYN = {"kind": "online", "label": "Madain Project — Masada Synagogue", "url": "https://madainproject.com/masada_synagogue"}
MATASSA = {"kind": "online", "label": "L. Matassa, Invention of the First-Century Synagogue (SBL Press, 2018)", "url": "https://repositorio.uca.edu.ar/bitstream/123456789/8011/1/invention-first-century-synagogue.pdf"}
DRIVE_BAS = {"kind": "drive", "label": "Masada: The Dead Sea’s Desert Fortress (BAS, 2014) — חומרי רקע לשיתוף, עמ׳ iv, 2, 15, 19", "url": "https://drive.google.com/file/d/13s2VNcyHdiGEctNrTE1CvNXH7R36RsMW/view"}

mon(id="masada_synagogue", **{"from": 3, "to": 5}, certainty="attested", keep=True, pri=2, schematic=True,
    name=L("בית הכנסת", "La synagogue", "The synagogue", "Синагога"),
    text=L("אולם הצמוד לחומת הסוגרים בצפון-מערב ההר. יגאל ידין וצוותו חשפו אותו בעונת החפירות הראשונה, ב-1963. לאורך הקירות ספסלים מדורגים ומטויחים, ובמרכז שתי שורות עמודים. בימי המרד שינו המורדים את המבנה שנבנה בימי הורדוס: הוסיפו את הספסלים, סילקו קירות ועמודים, ובנו חדר קטן הצמוד לקיר האחורי. מתחת לרצפה חפרו שני בורות, ובהם נמצאו קטעי מגילות: ספר דברים בבור אחד וספר יחזקאל בשני.",
           "Salle adossée à la muraille à casemates, au nord-ouest du plateau. Yigael Yadin et son équipe l’ont dégagée dès la première saison de fouilles, en 1963. Des bancs en gradins, enduits, courent le long des murs ; au centre, deux rangées de colonnes. Pendant la révolte, les rebelles ont transformé ce bâtiment de l’époque d’Hérode : ils ont ajouté les bancs, supprimé des murs et des colonnes, et bâti une petite pièce contre le mur du fond. Sous le sol, ils ont creusé deux fosses où l’on a trouvé des fragments de rouleaux : le Deutéronome dans l’une, Ézéchiel dans l’autre.",
           "A hall built against the casemate wall in the north-west of the plateau. Yigael Yadin’s team uncovered it in the first excavation season, in 1963. Plastered, stepped benches line the walls, with two rows of columns in the middle. During the revolt the rebels remodelled this Herodian-period building: they added the benches, removed walls and columns, and built a small room against the back wall. Beneath the floor they dug two pits, in which scroll fragments were found: Deuteronomy in one, Ezekiel in the other.",
           "Зал, примыкающий к казематной стене на северо-западе плато. Игаэль Ядин и его экспедиция раскрыли его в первый сезон раскопок, в 1963 году. Вдоль стен идут оштукатуренные ступенчатые скамьи, в центре — два ряда колонн. Во время восстания повстанцы перестроили это здание времён Ирода: добавили скамьи, убрали стены и колонны и пристроили к задней стене небольшую комнату. Под полом они вырыли две ямы, где найдены фрагменты свитков: Второзаконие в одной и Иезекииль в другой."),
    function=L("מקום ההתכנסות של קהילת המורדים: הקהל ישב על הספסלים בזמן הקריאה בתורה ובזמן דיונים, דתיים וציבוריים. החדר הקטן מתפרש כגניזה, מקום שמירת כתבי הקודש.",
               "Lieu de rassemblement de la communauté des rebelles : l’assemblée s’asseyait sur les bancs pour la lecture de la Torah et pour les débats, religieux ou publics. La petite pièce est interprétée comme une gueniza, où l’on gardait les écrits sacrés.",
               "The gathering place of the rebel community: people sat on the benches while the Torah was read and during discussions, religious and communal. The small room is interpreted as a genizah, where sacred writings were kept.",
               "Место собраний общины повстанцев: люди сидели на скамьях во время чтения Торы и обсуждений, религиозных и общественных. Малую комнату считают генизой — хранилищем священных текстов."),
    events=L("66–73/74 לסה״נ: המורדים מתאימים את האולם לצורכיהם. על הרצפה נמצאו מטבעות מימי המרד, ובמבנה נמצא אוסטרקון העוסק במעשר לכוהנים.",
             "66–73/74 apr. J.-C. : les rebelles adaptent la salle à leurs besoins. On a trouvé sur le sol des monnaies de la révolte, et dans le bâtiment un ostracon qui parle de la dîme des prêtres.",
             "66–73/74 CE: the rebels adapt the hall to their needs. Coins of the revolt were found on the floor, and an ostracon referring to the priests’ tithe was found in the building.",
             "66–73/74 гг. н. э.: повстанцы приспосабливают зал для своих нужд. На полу найдены монеты времён восстания, а в здании — остракон о десятине для священников."),
    dims=L("מידות הפנים של האולם הראשי: 27 × 36 רגל רומית, כ-8 × 10.6 מ׳ (רגל רומית = 0.2957 מ׳). ארבע מדרגות ספסלים.",
           "Dimensions intérieures de la salle principale : 27 × 36 pieds romains, soit environ 8 × 10,6 m (un pied romain = 0,2957 m). Quatre gradins de bancs.",
           "Inner dimensions of the main room: 27 × 36 Roman feet, about 8 × 10.6 m (one Roman foot = 0.2957 m). Four tiers of benches.",
           "Внутренние размеры главного зала: 27 × 36 римских футов, около 8 × 10,6 м (римский фут = 0,2957 м). Четыре ряда скамей."),
    remains=L("קירות האולם, מדרגות הספסלים, העמודים והחדר האחורי.", "Les murs de la salle, les gradins de bancs, les colonnes et la pièce du fond.", "The hall walls, the tiers of benches, the columns and the back room.", "Стены зала, ряды скамей, колонны и задняя комната."),
    debate=L("מה היה המבנה לפני המרד? יש הכותבים שכבר בימי הורדוס שימש להתכנסות, ויש הכותבים שהיה אורווה והוסב לבית כנסת רק בימי המרד. חוקרת אחת, לידיה מטסה, בחנה מחדש ובביקורתיות את עצם הזיהוי של בתי הכנסת מהמאה הראשונה, ומצדה בתוכם. גם הכיוון אינו מוסכם: מקור אחד כותב שהמבנה פונה צפונה, לירושלים, ומקור אחר כותב שאינו מכוון אליה.",
             "Qu’était le bâtiment avant la révolte ? Pour les uns, il servait déjà de salle d’assemblée sous Hérode ; pour d’autres, c’était une écurie, transformée en synagogue seulement pendant la révolte. Une chercheuse, Lidia Matassa, a réexaminé de façon critique l’identification même des synagogues du Ier siècle, dont celle de Massada. L’orientation non plus ne fait pas l’unanimité : une source écrit que le bâtiment regarde au nord, vers Jérusalem, une autre qu’il n’est pas orienté vers elle.",
             "What was the building before the revolt? Some write that it already served as an assembly hall under Herod; others that it was a stable, converted into a synagogue only during the revolt. One scholar, Lidia Matassa, critically re-examined the very identification of first-century synagogues, Masada included. The orientation is not agreed either: one source says the building faces north, towards Jerusalem, another that it is not oriented towards it.",
             "Чем было здание до восстания? Одни пишут, что уже при Ироде оно служило залом собраний; другие — что это была конюшня, превращённая в синагогу только во время восстания. Исследовательница Лидия Матасса критически пересмотрела само отождествление синагог I века, включая Масаду. Нет согласия и об ориентации: один источник пишет, что здание обращено на север, к Иерусалиму, другой — что оно к нему не ориентировано."),
    placementNote=L("המיקום והמתאר: OpenStreetMap. מספר העמודים, רוחב הספסלים ומידות החדר האחורי בסצנה הם סכמטיים.",
                    "Position et contour : OpenStreetMap. Le nombre de colonnes, la largeur des bancs et les dimensions de la pièce du fond sont schématiques dans la scène.",
                    "Position and outline: OpenStreetMap. The number of columns, the width of the benches and the size of the back room are schematic in the scene.",
                    "Положение и контур: OpenStreetMap. Число колонн, ширина скамей и размеры задней комнаты в сцене условны."),
    guide={"min": 15,
      "he": [["איפה עומדים (דקה).", "אנחנו בצפון-מערב ההר, צמוד לחומת הסוגרים. הקיר האחורי של המבנה הוא חלק מקו ההגנה החיצוני של מצדה."],
             ["מה רואים (3 דקות).", "ארבע מדרגות ספסלים מטויחים לאורך הקירות, שתי שורות עמודים במרכז, וחדר קטן צמוד לקיר האחורי. כולם יושבים סביב: מוקד האולם הוא מרכזו."],
             ["שני שלבים (3 דקות).", "המבנה נבנה בימי הורדוס. המורדים שינו אותו: הוסיפו את הספסלים, סילקו קירות ועמודים ובנו את החדר האחורי. ידין חשף אותו ב-1963 וזיהה אותו כבית כנסת."],
             ["הממצא (4 דקות).", "מתחת לרצפה נמצאו שני בורות ובהם קטעי מגילות: דברים באחד ויחזקאל בשני. נמצאו גם אוסטרקון על מעשר לכוהנים ומטבעות מימי המרד. בסוגר סמוך בחומה נמצאו קטעי מגילות נוספים, ובהם ״שירות עולת השבת״ וקטע מחיבור על יהושע. החוקרת עדה ירדני זיהתה בו את כתב ידו של סופר שכתב גם יותר מ-50 מגילות מקומראן."],
             ["למה זה חשוב (2 דקות).", "זה אחד מבתי הכנסת המעטים שנמצאו מהזמן שלפני חורבן בית שני, יחד עם גמלא והרודיון. בית המקדש עוד עומד, וכאן כבר מתכנסים לקריאה בתורה ולדיון."],
             ["שאלה לקבוצה (2 דקות).", "האם זה היה בית כנסת כבר בימי הורדוס, או אורווה שהוסבה? והאם המבנה מכוון לירושלים? המקורות חלוקים, וזו הזדמנות להראות שגם זיהוי ארכיאולוגי הוא פרשנות."]],
      "fr": [["Où l’on se tient (1 min).", "Nous sommes au nord-ouest du plateau, contre la muraille à casemates. Le mur du fond du bâtiment fait partie de la ligne de défense extérieure de Massada."],
             ["Ce que l’on voit (3 min).", "Quatre gradins de bancs enduits le long des murs, deux rangées de colonnes au centre, et une petite pièce contre le mur du fond. Tout le monde est assis autour : le centre de la salle est le point focal."],
             ["Deux phases (3 min).", "Le bâtiment date de l’époque d’Hérode. Les rebelles l’ont transformé : bancs ajoutés, murs et colonnes supprimés, pièce du fond construite. Yadin l’a dégagé en 1963 et identifié comme une synagogue."],
             ["Les trouvailles (4 min).", "Sous le sol, deux fosses avec des fragments de rouleaux : le Deutéronome dans l’une, Ézéchiel dans l’autre. Aussi un ostracon sur la dîme des prêtres et des monnaies de la révolte. Dans un casemate voisin de la muraille, d’autres fragments, dont les « Chants du sacrifice du sabbat » et un texte sur Josué. La paléographe Ada Yardeni y a reconnu la main d’un scribe qui a aussi copié plus de 50 rouleaux de Qumrân."],
             ["Pourquoi c’est important (2 min).", "C’est l’une des rares synagogues retrouvées d’avant la destruction du Second Temple, avec Gamla et l’Hérodion. Le Temple est encore debout, et ici on se réunit déjà pour lire la Torah et débattre."],
             ["Question au groupe (2 min).", "Était-ce déjà une synagogue sous Hérode, ou une écurie transformée ? Et le bâtiment est-il orienté vers Jérusalem ? Les sources divergent : l’occasion de montrer qu’une identification archéologique est aussi une interprétation."]]},
    otherView=L("המבנה עצמו קדום יותר (ימי הורדוס); תפקידו אז אינו ודאי.", "Le bâtiment lui-même est plus ancien (époque d’Hérode) ; sa fonction d’origine est incertaine.", "The building itself is older (Herod’s time); its original function is uncertain.", "Само здание древнее (времена Ирода); его первоначальное назначение неясно."),
    shape={"type": "synagogue", "osm": "synagogue", "h": 2.6, "back": 315, "kind": "dolomite"},
    sources=[BYU_SYN, BAS_PLAN, BAS_BENCH, DRIVE_BAS, COJS_SYN, HLP_SYN, MADAIN_SYN, MATASSA, DRIVE_LOZ, OSM("way/737549503")])

mon(id="masada_mikveh", **{"from": 3, "to": 5}, certainty="attested", keep=True,
    name=L("בריכת הטבילה (מקווה)", "Le bain rituel (mikvé)", "The ritual bath (mikveh)", "Ритуальная купальня (миква)"),
    text=L("בריכת טבילה שבנו המורדים, עדות לשמירת דיני הטהרה על ראש ההר.", "Bassin d’immersion construit par les rebelles, témoin du respect des lois de pureté au sommet.", "An immersion pool built by the rebels, evidence of purity laws kept on the summit.", "Бассейн для омовения, построенный повстанцами, — свидетельство соблюдения законов чистоты."),
    shape={"type": "footprint", "osm": "mikveh", "h": 1.5, "kind": "dolomite"}, sources=[WIKI, OSM("way/737549505")])

mon(id="masada_lots", **{"from": 3, "to": 5}, certainty="reconstruction",
    name=L("מקום מציאת ״הגורלות״", "Le lieu des « sorts »", "Where the “lots” were found", "Место находки «жребиев»"),
    text=L("כאן נמצאו חרסים ועליהם שמות, ובהם ״בן יאיר״. ידין קשר אותם להגרלה שמתאר יוסף בן מתתיהו בלילה האחרון; הפרשנות שנויה במחלוקת.", "On y trouva des tessons portant des noms, dont « ben Yaïr ». Yadin les relia au tirage au sort que décrit Josèphe pour la dernière nuit ; l’interprétation est discutée.", "Inscribed sherds with names, including “ben Yair”, were found here. Yadin linked them to the lot-drawing Josephus describes on the last night; the reading is debated.", "Здесь найдены черепки с именами, в том числе «бен Яир». Ядин связал их с жеребьёвкой последней ночи у Иосифа; толкование спорно."),
    debate=L("האם אלה ״הגורלות״ שבסיפור יוסף בן מתתיהו? ידין סבר שכן; חוקרים אחרים מציעים שימוש אחר (למשל חלוקת מזון).", "Sont-ce les « sorts » du récit de Josèphe ? Yadin le pensait ; d’autres proposent un autre usage (p. ex. le rationnement).", "Are these the “lots” of Josephus’ story? Yadin thought so; others suggest another use (e.g. food rationing).", "Это ли «жребии» из рассказа Иосифа? Ядин так считал; другие предлагают иное назначение (например, раздачу пищи)."),
    shape={"type": "marker", "at": "o:lots", "h": 6}, sources=[JOS_SIEGE, DRIVE_LOZ, OSM("node/6177201789")])

mon(id="masada_roman_camps", **{"from": 3, "to": 5}, certainty="attested", keep=True, pri=2,
    name=L("מחנות הצבא הרומי", "Les camps romains", "The Roman camps", "Римские лагеря"),
    builder=L("הלגיון העשירי בפיקוד פלביוס סילבה", "La Xe légion, sous Flavius Silva", "The Tenth Legion under Flavius Silva", "Десятый легион под командованием Флавия Сильвы"),
    text=L("שמונה מחנות (א׳–ח׳) כיתרו את ההר; המחנה הראשי (ו׳) ממערב. ביניהם עברה חומת מצור (סוללת הקפה) שמנעה בריחה.", "Huit camps (A à H) encerclaient la montagne ; le camp principal (F) à l’ouest. Un mur de circonvallation les reliait pour empêcher toute fuite.", "Eight camps (A–H) surrounded the mountain; the main camp (F) lay to the west. A circumvallation wall joined them to prevent escape.", "Восемь лагерей (A–H) окружали гору; главный (F) — на западе. Их соединяла стена окружения, чтобы никто не сбежал."),
    dims=L("חומת ההקפה: רוחב 1.5 מ׳, אורך 4.6 ק״מ, 13 מגדלי שמירה (WiBiLex).", "Circonvallation : 1,5 m de large, 4,6 km de long, 13 tours de guet (WiBiLex).", "Circumvallation: 1.5 m wide, 4.6 km long, 13 watchtowers (WiBiLex).", "Стена окружения: ширина 1,5 м, длина 4,6 км, 13 сторожевых башен (WiBiLex)."),
    placementNote=L("קווי המחנות לפי OpenStreetMap; חומת ההקפה אינה בנתונים ולכן אינה מצוירת.", "Contours des camps d’après OpenStreetMap ; le mur de circonvallation n’est pas dans les données et n’est pas dessiné.", "Camp outlines from OpenStreetMap; the circumvallation wall is not in the data and is not drawn.", "Контуры лагерей по OpenStreetMap; стены окружения нет в данных, она не нарисована."),
    shape={"type": "wall", "osm": "camps", "h": 2.2, "thick": 1.6, "kind": "dolomite"}, sources=[JOS_SIEGE, WIBI, WIKI, OSM("way/87684153")])

mon(id="masada_ramp", **{"from": 3, "to": 5}, certainty="attested", keep=True, pri=3,
    name=L("סוללת המצור", "La rampe de siège", "The siege ramp", "Осадная насыпь"),
    builder=L("הצבא הרומי (פלביוס סילבה)", "L’armée romaine (Flavius Silva)", "The Roman army (Flavius Silva)", "Римская армия (Флавий Сильва)"),
    text=L("סוללה שנבנתה על שלוחה טבעית במערב (״הלבן״) עד החומה. עליה הועלה איל ניגוח שפרץ את החומה; המגינים בנו מאחוריה חומת עץ ועפר, והרומאים הציתו אותה.",
           "Rampe élevée sur un éperon naturel à l’ouest (le « Blanc ») jusqu’au mur. Un bélier y fut monté et ouvrit une brèche ; les défenseurs bâtirent derrière un mur de bois et de terre, que les Romains incendièrent.",
           "A ramp built on a natural spur to the west (the “White”) up to the wall. A battering ram was hauled up and breached the wall; the defenders built a wood-and-earth wall behind it, which the Romans set on fire.",
           "Насыпь на естественном отроге на западе («Белый») до стены. По ней подняли таран и пробили стену; защитники построили за ней стену из дерева и земли, которую римляне подожгли."),
    dims=L("יוסף בן מתתיהו: סוללה בגובה 200 אמה ועליה במה של 50 אמה ומגדל של 60 אמה. ויקיפדיה: גובה 114 מ׳, רובה שלוחת סלע טבעית.", "Josèphe : remblai de 200 coudées, plate-forme de 50, tour de 60 coudées. Wikipédia : 114 m de haut, surtout un éperon rocheux naturel.", "Josephus: a 200-cubit bank, a 50-cubit platform and a 60-cubit tower. Wikipedia: 114 m high, mostly a natural rock spur.", "Иосиф: насыпь 200 локтей, платформа 50, башня 60 локтей. Википедия: 114 м, в основном природный скальный отрог."),
    events=L("73 (או 74) לסה״נ: פריצת החומה; לפי יוסף בן מתתיהו, 960 המגינים בחרו למות בלילה האחרון (נאום אלעזר בן יאיר).", "73 (ou 74) apr. J.-C. : brèche ; selon Josèphe, les 960 défenseurs choisirent la mort la dernière nuit (discours d’Éléazar ben Yaïr).", "73 (or 74) CE: the breach; according to Josephus the 960 defenders chose death on the last night (Eleazar ben Yair’s speech).", "73 (или 74) г. н. э.: пролом; по Иосифу, 960 защитников выбрали смерть в последнюю ночь (речь Элеазара бен Яира)."),
    placementNote=L("מתחילת ״שביל הסוללה״ (OpenStreetMap) אל ״נקודת הפריצה״.", "Du début du « sentier de la rampe » (OpenStreetMap) au « point de la brèche ».", "From the start of the “Ramp path” (OpenStreetMap) to the “Breaching Point”.", "От начала «тропы насыпи» (OpenStreetMap) до «места пролома»."),
    shape={"type": "ramp", "from": "o:rampfoot", "to": "o:breach", "w": 14, "topInward": 20}, sources=[JOS_SIEGE, JOS_DESC, WIKI, DRIVE_ROMAN, OSM("node/1392658074")])

mon(id="masada_byzantine_church", **{"from": 4, "to": 5}, certainty="attested", keep=True, pri=2,
    name=L("הכנסייה הביזנטית", "L’église byzantine", "The Byzantine church", "Византийская церковь"),
    builder=L("נזירים (מנזר מרדה)", "Des moines (laure de Marda)", "Monks (the Marda laura)", "Монахи (лавра Марда)"),
    text=L("כנסייה קטנה מהמאות ה-5–6, במרכז ההר, עם רצפת פסיפס. הנזירים שישבו במקום קראו לו מרדה ונכנסו דרך ״השער הביזנטי״ שבמערב.", "Petite église des Ve–VIe s., au centre du sommet, avec une mosaïque. Les moines appelaient le lieu Marda et entraient par la « porte byzantine » à l’ouest.", "A small 5th–6th-century church in the centre of the summit, with a mosaic floor. The monks called the place Marda and entered by the “Byzantine gate” in the west.", "Небольшая церковь V–VI вв. в центре вершины с мозаичным полом. Монахи называли место Марда и входили через «византийские ворота» на западе."),
    shape={"type": "footprint", "osm": "church", "h": 7, "kind": "dolomite"}, sources=[WIKI, OSM("way/737549502")])

# ---- Déroulés de guidage des autres stations de la classe (hébreu + français) et deux fiches de contexte.
# Chaque fait vient d'une source citée dans la fiche ; ce qui est une hypothèse d'auteur est dit comme tel.
BAS_BOOK = {"kind": "drive", "label": "Masada: The Dead Sea’s Desert Fortress (BAS, 2014) — חומרי רקע לשיתוף: נצר, גיל, מגנס, בן-יהודה", "url": "https://drive.google.com/file/d/13s2VNcyHdiGEctNrTE1CvNXH7R36RsMW/view"}
JVL = {"kind": "online", "label": "Masada Desert Fortress — Jewish Virtual Library (לפי משרד החוץ)", "url": "https://www.jewishvirtuallibrary.org/masada-desert-fortress"}
BYU_MIQ = {"kind": "online", "label": "S. D. Ricks, Miqvaot: Ritual Immersion Baths (BYU Studies 36:3)", "url": "https://scholarsarchive.byu.edu/byusq/vol36/iss3/20"}
OTSAR = {"kind": "online", "label": "The myth of the ʾôṣār in Second Temple-period ritual baths (תקציר)", "url": "https://cris.iucc.ac.il/en/publications/the-myth-of-the-%C3%B4s%C4%81r-in-second-temple-period-ritual-baths-an-anac/"}

GUIDES = {
 "masada_ramp": (10, [BAS_BOOK], [
   ["איפה עומדים (דקה).", "אנחנו בצד המערבי של ההר, מול נקודת הפריצה. מכאן רואים את השלוחה הלבנה שעולה אל החומה, ומסביב את מחנות הצבא הרומי."],
   ["מה מספר יוסף בן מתתיהו (2 דקות).", "פלביוס סילבה הקים סוללה על השלוחה שממערב, העלה עליה מגדל מצור ואיל ניגוח ופרץ את החומה. המספרים של יוסף: סוללה של 200 אמה, במה של 50 אמה ומגדל של 60 אמה."],
   ["מה אומר הגיאולוג (3 דקות).", "הגיאולוג דן גיל בדק את השלוחה ומצא שרובה טבעי: שכבות סלע של תצורת מנוחה ומעליהן תצורת מישאש. הרומאים הוסיפו עליה שכבת מילוי בלבד, כ-5 מטרים בממוצע לאורך הרכס היום, באורך של כ-155 מטרים. לדעתו אפשר היה להשלים את העבודה בשבועות ולא בחודשים. המספרים של יוסף אינם מתאימים לשטח: בין בסיס השלוחה לראש החומה יש כ-96 מטרים בלבד."],
   ["העץ שבסוללה (2 דקות).", "בתוך המילוי נמצאו ענפים וקורות קצרות, רובם של עץ אשל שגדל באזור. בדיקת פחמן-14 נתנה תאריך של 119 לסה״נ, פלוס-מינוס 47 שנה; שנת המצור, 73 או 74, נמצאת בקצה הטווח הזה."],
   ["מה עשו המורדים (2 דקות).", "מול הסוללה בנו המורדים קיר של קורות עץ ועפר, שבולם את מכות האיל. סילבה הורה להשליך עליו לפידים, והקיר נשרף. האדריכל אהוד נצר משער שהקורות נלקחו מתקרות המבנים שעל ההר; בחפירות לא נמצאו שרידים ישירים של הקיר הזה."]],
  [["Où l’on se tient (1 min).", "Nous sommes côté ouest, face au point de la brèche. D’ici on voit l’éperon blanc qui monte jusqu’à la muraille et, tout autour, les camps romains."],
   ["Ce que raconte Josèphe (2 min).", "Flavius Silva élève une rampe sur l’éperon de l’ouest, y fait monter une tour de siège et un bélier, et ouvre la muraille. Ses chiffres : un remblai de 200 coudées, une plate-forme de 50 et une tour de 60."],
   ["Ce que dit le géologue (3 min).", "Le géologue Dan Gill a étudié l’éperon : il est en grande partie naturel, fait de couches de roche de la formation Menouha surmontées de la formation Mishash. Les Romains n’y ont ajouté qu’une couche de remblai, épaisse d’environ 5 m en moyenne sur la crête aujourd’hui, longue d’environ 155 m. Pour lui, le chantier a pu durer des semaines et non des mois. Les chiffres de Josèphe ne collent pas au terrain : du pied de l’éperon au haut de la muraille, il n’y a que 96 m environ."],
   ["Le bois dans la rampe (2 min).", "On trouve dans le remblai des branches et de courtes pièces de bois, surtout du tamaris, qui pousse dans la région. Le carbone 14 donne 119 apr. J.-C., à 47 ans près ; l’année du siège, 73 ou 74, est à l’extrémité de cette fourchette."],
   ["La réponse des assiégés (2 min).", "Face à la rampe, les rebelles bâtissent un mur de poutres et de terre qui amortit les coups du bélier. Silva y fait jeter des torches et le mur brûle. L’architecte Ehud Netzer suppose que les poutres venaient des plafonds des bâtiments du sommet ; les fouilles n’ont retrouvé aucune trace directe de ce mur."]]),
 "masada_cisterns": (15, [WIBI, BAS_BOOK], [
   ["איפה עומדים (2 דקות).", "אנחנו ליד שער המים, בצפון-מערב ההר. מכאן ירד שביל אל בורות המים החצובים במדרון, ובו העלו את המים אל ראש ההר."],
   ["הבעיה (2 דקות).", "מצדה נמצאת במדבר יהודה ואין בה מעיין. מי שרוצה להחזיק כאן ארמונות, בתי מרחץ וחיל מצב חייב לאגור את מי השיטפונות."],
   ["הפתרון של הורדוס (4 דקות).", "לפי הלקסיקון המקראי הגרמני נסכרו שני ואדיות ממערב להר, ותעלה ברוחב 1.4 מטרים הובילה את מי השיטפונות אל 12 בורות חצובים בצפון-מערב: שמונה בשורה העליונה וארבעה בתחתונה. הקיבולת הכוללת: כ-40,000 מטרים מעוקבים."],
   ["מהבור אל ההר (3 דקות).", "המים לא עלו לבד: העלו אותם בשביל, מן הבורות אל שער המים, ומשם אל הבורות שעל ההר. יוסף בן מתתיהו כותב שהורדוס חצב בסלע בורות גדולים."],
   ["הלילה האחרון (2 דקות).", "לפי אהוד נצר עלו החיילים הרומאים בדרך הזאת אחרי שהאש שככה. הם פינו את שרידי התקרה השרופה משער המים אל החדר הסמוך, ושם מצא ידין את 11 האוסטרקונים שעליהם שמות."],
   ["שאלה לקבוצה (2 דקות).", "מה מלמדת מערכת מים כזאת על מי שתכנן את מצדה: ארמון נופש, או מבצר למקרה חירום?"]],
  [["Où l’on se tient (2 min).", "Nous sommes près de la porte de l’eau, au nord-ouest du plateau. D’ici descendait le sentier vers les citernes taillées dans le versant ; c’est par lui que l’eau montait au sommet."],
   ["Le problème (2 min).", "Massada est dans le désert de Judée, sans aucune source. Pour y entretenir des palais, des thermes et une garnison, il faut stocker l’eau des crues."],
   ["La solution d’Hérode (4 min).", "D’après le lexique biblique allemand, deux oueds à l’ouest ont été barrés, et un canal large de 1,4 m conduisait l’eau des crues vers 12 citernes taillées au nord-ouest : huit dans la rangée du haut, quatre dans celle du bas. Capacité totale : environ 40 000 m³."],
   ["De la citerne au sommet (3 min).", "L’eau ne montait pas seule : on la portait par le sentier, des citernes à la porte de l’eau, puis vers les citernes du sommet. Josèphe écrit qu’Hérode fit tailler de grandes citernes dans le roc."],
   ["La dernière nuit (2 min).", "Selon Ehud Netzer, les soldats romains sont montés par ce chemin une fois le feu retombé. Ils ont dégagé les débris du plafond brûlé de la porte de l’eau vers la pièce voisine : c’est là que Yadin a trouvé les 11 ostraca portant des noms."],
   ["Question au groupe (2 min).", "Que nous dit un tel système d’eau sur celui qui a conçu Massada : un palais de plaisance, ou une forteresse pour les jours d’urgence ?"]]),
 "masada_byzantine_church": (10, [WIBI, BAS_BOOK], [
   ["איפה עומדים (דקה).", "אנחנו בכנסייה, מצפון-מזרח לארמון המערבי, קרוב למרכז ההר."],
   ["מי בנה (2 דקות).", "במאות ה-5–6 לסה״נ, אחרי מאות שנים שבהן ההר עמד נטוש, התיישבו כאן נזירים וקראו למקום מרדא. הם גרו בסוגרי החומה, במערות ובחורבות, ובנו מרכז ובו כנסייה ומטבח."],
   ["מה רואים (3 דקות).", "הכנסייה פונה מזרחה, ובה אפסיס, נרתקס וחדר צדדי. ברצפה פסיפס בדגם צמה, עשוי מאבנים שנאספו ונחתכו במקום."],
   ["מה מצאו הנזירים (2 דקות).", "לפי אהוד נצר מצאו הנזירים תל על גבי תל של חורבות: אחרי המצור נשחקו המבנים ברוח ובגשם, ורעידת אדמה אחת או יותר גרמה נזק כבד. הנזירים פינו ובנו מחדש אחד ממגדלי היונים שבחומה המערבית."],
   ["למה דווקא כאן? (2 דקות).", "החוקר נחמן בן-יהודה שואל, כהשערה בלבד: נזירים נהגו לבנות במקומות בעלי משמעות. האם ידעו, או ניחשו, שכאן, ליד הארמון המערבי, היה הסוף של מצדה? אין לכך הוכחה."]],
  [["Où l’on se tient (1 min).", "Nous sommes dans l’église, au nord-est du palais occidental, près du centre du plateau."],
   ["Qui l’a bâtie (2 min).", "Aux Ve–VIe siècles, après des siècles d’abandon, des moines s’installent ici et appellent le lieu Marda. Ils vivent dans les casemates, les grottes et les ruines, et bâtissent un centre avec une église et une cuisine."],
   ["Ce que l’on voit (3 min).", "L’église est tournée vers l’est, avec une abside, un narthex et une pièce latérale. Au sol, une mosaïque à motif de tresse, faite de pierres ramassées et taillées sur place."],
   ["Ce que les moines ont trouvé (2 min).", "Selon Ehud Netzer, les moines ont trouvé des monceaux de ruines : après le siège, le vent et la pluie ont usé les bâtiments, et un ou plusieurs séismes ont fait de gros dégâts. Les moines ont vidé et rebâti l’une des tours à pigeons de la muraille ouest."],
   ["Pourquoi ici ? (2 min).", "Le chercheur Nachman Ben-Yehuda pose la question, comme simple hypothèse : les moines bâtissaient volontiers sur des lieux chargés de sens. Savaient-ils, ou devinaient-ils, que la fin de Massada s’était jouée ici, près du palais occidental ? Rien ne le prouve."]]),
 "masada_western_palace": (15, [BAS_BOOK, JVL], [
   ["איפה עומדים (דקה).", "אנחנו בארמון המערבי, סמוך לחומה המערבית ולנקודה שאליה הגיעה הסוללה הרומית."],
   ["הארמון הגדול (3 דקות).", "זה המבנה הגדול במצדה, כ-4,000 מטרים רבועים: מרכז המנהל וארמון הטקסים של המלך. הוא נחלק לארבעה אגפים: מגורים, מחסנים, שירות וייצוג."],
   ["מה רואים (3 דקות).", "בלב הארמון, סביב החצר, נמצאים החדרים המפוארים: חדר הכס, חדר עם רצפת פסיפס וחדר מעוטר בפרסקו. בשלושתם נמצאו סימני שרפה ברורים."],
   ["הארמון בימי המרד (4 דקות).", "לפי אהוד נצר שימש הארמון את המורדים כאזור משותף: נמצאו בו מטבח מרכזי גדול ואזור אחסון עם קנקנים וכלי בית. בחדר הפסיפס ובחדר הסמוך נמצאו יותר מ-200 ראשי חץ מברזל; החוקרת ג׳ודי מגנס מזהה שם את נפחיית המורדים."],
   ["איפה נפלו המגינים? (2 דקות).", "יוסף כותב שהורדוס בנה ארמון ״במעלה המערבי״. החוקר נחמן בן-יהודה טוען שהכוונה לארמון המערבי, ושכאן, קרוב לנקודת הפריצה, היה הסוף, ולא בארמון הצפוני. זו השערה שנויה במחלוקת: ידין ואחרים סברו שיוסף מתכוון לארמון הצפוני."],
   ["שאלה לקבוצה (2 דקות).", "למה לא פירקו המורדים את התקרות דווקא בחדרים המפוארים? לפי נצר, לא בגלל היופי: שם הכינו חצים עד הימים האחרונים."]],
  [["Où l’on se tient (1 min).", "Nous sommes dans le palais occidental, près de la muraille ouest et du point où arrivait la rampe romaine."],
   ["Le grand palais (3 min).", "C’est le plus grand bâtiment de Massada, environ 4 000 m² : centre de l’administration et palais d’apparat du roi. Il se divise en quatre ailes : logements, réserves, service et réception."],
   ["Ce que l’on voit (3 min).", "Au cœur du palais, autour de la cour, les pièces de prestige : la salle du trône, une pièce au sol de mosaïque et une pièce ornée de fresques. Toutes trois portent des traces nettes d’incendie."],
   ["Le palais pendant la révolte (4 min).", "Selon Ehud Netzer, les rebelles en ont fait un espace commun : on y a trouvé une grande cuisine centrale et une réserve avec des jarres et de la vaisselle. Dans la pièce à la mosaïque et la pièce voisine, plus de 200 pointes de flèche en fer ; la chercheuse Jodi Magness y reconnaît la forge des rebelles."],
   ["Où sont tombés les défenseurs ? (2 min).", "Josèphe écrit qu’Hérode bâtit un palais « à la montée occidentale ». Le chercheur Nachman Ben-Yehuda soutient qu’il s’agit du palais occidental, et que la fin s’est jouée ici, près de la brèche, et non au palais du Nord. C’est une hypothèse discutée : Yadin et d’autres pensaient que Josèphe parlait du palais du Nord."],
   ["Question au groupe (2 min).", "Pourquoi les rebelles n’ont-ils pas démonté les plafonds des plus belles pièces ? Selon Netzer, pas pour leur beauté : on y fabriquait des flèches jusqu’aux derniers jours."]]),
 "masada_columbarium": (10, [BAS_BOOK], [
   ["איפה עומדים (דקה).", "אנחנו במבנה העגול שבמרכז החלק הדרומי של ההר."],
   ["מה רואים (2 דקות).", "קירות מלאים גומחות קטנות, שורה מעל שורה. מכאן השם קולומבריום: שובך יונים."],
   ["למה יונים? (3 דקות).", "ההסבר המקובל: גידול יונים, לבשר ולזבל. הצעה אחרת: מקום לאחסון כדים. שני ההסברים מופיעים במקורות, ולכן אומרים ״כנראה״."],
   ["שלושה שובכים (2 דקות).", "לפי אהוד נצר יש במצדה שלושה מבנים כאלה: העגול שלפנינו, ושני מגדלים בחומה המערבית."],
   ["מה קרה כאן במצור (2 דקות).", "ברוב מבני ההר פירקו המורדים את קורות התקרה כדי לבנות את קיר העץ והעפר מול הסוללה. כאן לא: הקורות המקוריות נמצאו על הרצפה, בלי סימני שרפה. נצר משער שגם המורדים וגם הרומאים השאירו את השובכים שלמים, אולי כדי לא להפריע ליונים."]],
  [["Où l’on se tient (1 min).", "Nous sommes dans le bâtiment rond, au centre de la partie sud du plateau."],
   ["Ce que l’on voit (2 min).", "Des murs couverts de petites niches, rangée sur rangée. D’où le nom de columbarium : un pigeonnier."],
   ["Pourquoi des pigeons ? (3 min).", "L’explication courante : un élevage de pigeons, pour la viande et l’engrais. Autre proposition : un dépôt de jarres. Les deux figurent dans les sources, d’où le « probablement »."],
   ["Trois pigeonniers (2 min).", "Selon Ehud Netzer, Massada compte trois bâtiments de ce type : le bâtiment rond devant nous et deux tours de la muraille ouest."],
   ["Pendant le siège (2 min).", "Dans la plupart des bâtiments, les rebelles ont démonté les poutres des plafonds pour bâtir le mur de bois et de terre face à la rampe. Pas ici : les poutres d’origine ont été retrouvées au sol, sans trace de feu. Netzer suppose que rebelles et Romains ont laissé les pigeonniers intacts, peut-être pour ne pas déranger les pigeons."]]),
 "masada_casemate_wall": (10, [BAS_BOOK], [
   ["איפה עומדים (דקה).", "אנחנו על החומה. היא מקיפה את כל ראש ההר, מלבד הארמון הצפוני."],
   ["מהו סוגר (2 דקות).", "שני קירות מקבילים, וביניהם קירות רוחב שיוצרים חדרים: הסוגרים. הקיר החיצון בעובי כ-1.4 מטרים, הפנימי כמטר, והגובה 4–5 מטרים."],
   ["המספרים (2 דקות).", "לפי יוסף: היקף של 7 ריס, גובה 12 אמה, רוחב 8 אמות ו-38 מגדלים. לפי החפירות: כ-1,300 מטרים וכ-30 מגדלים, במרחק 35–90 מטרים זה מזה."],
   ["החומה בימי המרד (3 דקות).", "המורדים גרו בסוגרים: כ-70 חדרים הוסבו למגורים. באחד מהם, ״חדר המגילות״, מצא ידין קטעי מגילות, פפירוסים ושקלי כסף משנת שתיים למרד, 67 לסה״נ, ומתחתם מאות אבני בליסטרה ואבני גלגול."],
   ["נקודת התורפה (2 דקות).", "לפי נצר, חומת אבן כזאת לא יכלה לעמוד מול איל ניגוח. לכן, כשהסוללה התקרבה, בנו המורדים מאחוריה קיר גמיש של קורות עץ ועפר, כפי שמתאר יוסף."]],
  [["Où l’on se tient (1 min).", "Nous sommes sur la muraille. Elle entoure tout le plateau, sauf le palais du Nord."],
   ["Qu’est-ce qu’une casemate ? (2 min).", "Deux murs parallèles, reliés par des murs de refend qui forment des pièces : les casemates. Le mur extérieur fait environ 1,4 m d’épaisseur, l’intérieur environ 1 m, pour 4 à 5 m de haut."],
   ["Les chiffres (2 min).", "Selon Josèphe : 7 stades de tour, 12 coudées de haut, 8 de large et 38 tours. Selon les fouilles : environ 1 300 m et une trentaine de tours, espacées de 35 à 90 m."],
   ["La muraille pendant la révolte (3 min).", "Les rebelles habitaient les casemates : environ 70 pièces ont été aménagées en logements. Dans l’une d’elles, la « pièce des rouleaux », Yadin a trouvé des fragments de rouleaux, des papyrus et des sicles d’argent de l’an 2 de la révolte (67), posés sur des centaines de boulets de baliste et de pierres à rouler."],
   ["Le point faible (2 min).", "Selon Netzer, un tel mur de pierre ne résistait pas au bélier. Quand la rampe s’est approchée, les rebelles ont donc bâti derrière lui un mur souple de poutres et de terre, comme le décrit Josèphe."]]),
 "masada_mikveh": (10, [BYU_MIQ, OTSAR], [
   ["איפה עומדים (דקה).", "המקווה שזוהה ראשון במצדה נמצא בחומת הסוגרים הדרומית. מקווה נוסף נמצא בצפון ההר, בחצר בניין המנהלה."],
   ["מה רואים (2 דקות).", "שלוש בריכות: קטנה, בינונית וגדולה. בריכה מדורגת מחוברת לבריכה הסמוכה דרך חור בקיר המשותף."],
   ["הסיפור (3 דקות).", "כשנודע על הממצא ביקשו שני רבנים מומחים למקוואות, הרב דוד מינצברג והרב אליעזר אלתר, לבדוק אותו. ביום חם מאוד הם עלו להר, הרב מינצברג נכנס לבריכה עם סרט מדידה, ופסק: מן המהודרים שבמהודרים, שבע פעמים שבע."],
   ["למה זה חשוב (2 דקות).", "זה המתקן הקדום הראשון שזוהה כמקווה טהרה, בשנת 1964. הוא מראה שעל ההר הקפידו על דיני הטהרה."],
   ["ויכוח פתוח (2 דקות).", "ידין הסביר שהבריכה הסמוכה היא ״אוצר״ שמכשיר את מי הטבילה. מחקר מאוחר טוען שה״אוצר״ הוא חידוש של העת החדשה, ושאין לייחס אותו לימי הבית השני."]],
  [["Où l’on se tient (1 min).", "Le premier bain rituel identifié à Massada se trouve dans la muraille à casemates, au sud. Un autre a été trouvé au nord, dans la cour du bâtiment de l’administration."],
   ["Ce que l’on voit (2 min).", "Trois bassins : un petit, un moyen et un grand. Un bassin à marches communique avec le bassin voisin par un trou dans le mur mitoyen."],
   ["L’histoire (3 min).", "Quand la découverte est annoncée, deux rabbins spécialistes des bains rituels, David Muntzberg et Eliezer Alter, demandent à l’examiner. Par une journée de forte chaleur ils montent au sommet, le rabbin Muntzberg descend dans le bassin avec un mètre ruban, et conclut : parmi les plus parfaits, « sept fois sept »."],
   ["Pourquoi c’est important (2 min).", "C’est la première installation antique identifiée comme un bain rituel juif, en 1964. Elle montre qu’au sommet on respectait les lois de pureté."],
   ["Un débat ouvert (2 min).", "Yadin expliquait que le bassin voisin était un « otsar », une réserve qui rend l’eau d’immersion conforme. Une étude plus récente soutient que l’otsar est une innovation moderne, qu’il ne faut pas attribuer à l’époque du Second Temple."]]),
 "masada_storerooms": (15, [BAS_BOOK, JVL, JOS_SIEGE], [
   ["איפה עומדים (דקה).", "אנחנו במכלול המחסנים, בצפון ההר, ליד בית המרחץ הגדול ומדרום לארמון הצפוני."],
   ["מה רואים (3 דקות).", "אולמות ארוכים וצרים בשתי שורות, הנפתחים אל מסדרון מרכזי. לפי הלקסיקון המקראי הגרמני: 11 מחסנים בדרום, כל אחד 27 על 4 מטרים, ומחסן אחד בצפון. הרצפות מטויחות בטיח עבה, והגגות היו קורות עץ מכוסות טיח."],
   ["מה אחסנו (3 דקות).", "בקנקנים השבורים שנמצאו כאן היו שמן, יין, דגנים ומצרכי מזון אחרים, כל סוג בנפרד. יוסף מספר שהמצרכים נשמרו כאן שנים רבות."],
   ["המחסנים בימי המרד (4 דקות).", "לפי אהוד נצר מצאו המורדים מחסנים מלאים, ובשנות ישיבתם על ההר רוקנו אותם בהדרגה. בכמה מחסנים נמצאו קנקנים בתוך שכבת אפר; ברוב האחרים אין אפר, כלומר התקרות פורקו עוד לפני השרפה."],
   ["למה זה חשוב לסיפור (2 דקות).", "כשהרומאים פרצו אל ההר נשאר מזון במחסנים: המגינים לא הוכנעו ברעב."],
   ["שאלה לקבוצה (2 דקות).", "למה לא שרפו המורדים גם את המזון? חפשו את התשובה בנאום שיוסף שם בפי אלעזר בן יאיר."]],
  [["Où l’on se tient (1 min).", "Nous sommes dans le quartier des entrepôts, au nord du plateau, près des grands thermes et au sud du palais du Nord."],
   ["Ce que l’on voit (3 min).", "De longues salles étroites sur deux rangées, ouvrant sur un couloir central. D’après le lexique biblique allemand : 11 magasins au sud, de 27 m sur 4 chacun, et un au nord. Les sols portent un enduit épais ; les toits étaient faits de poutres couvertes d’enduit."],
   ["Ce que l’on stockait (3 min).", "Les jarres brisées trouvées ici contenaient de l’huile, du vin, des céréales et d’autres vivres, chaque denrée à part. Josèphe raconte que les provisions s’y conservaient de longues années."],
   ["Les entrepôts pendant la révolte (4 min).", "Selon Ehud Netzer, les rebelles ont trouvé des magasins pleins et les ont vidés peu à peu au fil de leurs années sur la montagne. Dans quelques magasins, des jarres gisaient dans une couche de cendres ; dans la plupart des autres, pas de cendres : les plafonds avaient été démontés avant l’incendie."],
   ["Pourquoi c’est important (2 min).", "Quand les Romains ont forcé le sommet, il restait des vivres dans les entrepôts : les défenseurs n’ont pas été vaincus par la faim."],
   ["Question au groupe (2 min).", "Pourquoi les rebelles n’ont-ils pas brûlé aussi les vivres ? Cherchez la réponse dans le discours que Josèphe prête à Éléazar ben Yaïr."]]),
 "masada_bathhouse": (15, [JVL, BAS_BOOK], [
   ["איפה עומדים (דקה).", "אנחנו בבית המרחץ הגדול, בצפון ההר, מדרום לארמון הצפוני וליד המחסנים."],
   ["למי נבנה (2 דקות).", "בית מרחץ בסגנון רומי שבנה הורדוס. הוא בנוי בהידור, וכנראה שימש את האורחים ואת הפקידים הבכירים של מצדה."],
   ["המסלול (4 דקות).", "נכנסים דרך חצר מוקפת סטווים ועוברים בין החדרים: חדר ההלבשה, החדר הקר, החדר הפושר והחדר החם. הרצפות עשויות פסיפס או אריחים, ובחלק מהחדרים הקירות מעוטרים בפרסקו."],
   ["איך מחממים (4 דקות).", "רצפת החדר החם תלויה: היא נשענת על עמודונים נמוכים. אוויר חם מן התנור שבחוץ עבר מתחת לרצפה ועלה בצינורות חרס לאורך הקירות, וכך התחמם החדר."],
   ["בית המרחץ במצור (2 דקות).", "לפי אהוד נצר סימני השרפה כאן מבולבלים, כנראה משום שהחיילים הרומאים רוקנו את המבנה אחרי הכיבוש. סימן ברור לשרפה נמצא רק באכסדרה שבצד הצפוני."],
   ["שאלה לקבוצה (2 דקות).", "מה מספר בית מרחץ רומי בלב מדבר יהודה על הורדוס ועל אורחיו?"]],
  [["Où l’on se tient (1 min).", "Nous sommes dans les grands thermes, au nord du plateau, au sud du palais du Nord et près des entrepôts."],
   ["Pour qui (2 min).", "Des thermes de style romain bâtis par Hérode. Construits avec soin, ils servaient sans doute aux invités et aux hauts fonctionnaires de Massada."],
   ["Le parcours (4 min).", "On entre par une cour entourée de portiques, puis on passe de salle en salle : vestiaire, salle froide, salle tiède, salle chaude. Les sols sont en mosaïque ou en dalles, et certaines salles ont des murs peints à fresque."],
   ["Comment on chauffe (4 min).", "Le sol de la salle chaude est suspendu : il repose sur de petits piliers bas. L’air chaud du four extérieur circulait sous le sol et montait dans des tuyaux de terre cuite le long des murs : ainsi chauffait-on la salle."],
   ["Les thermes pendant le siège (2 min).", "Selon Ehud Netzer, les traces d’incendie sont confuses ici, sans doute parce que les soldats romains ont vidé le bâtiment après la prise. Le seul indice net de feu se trouve dans l’exèdre, côté nord."],
   ["Question au groupe (2 min).", "Que disent des thermes romains, en plein désert de Judée, d’Hérode et de ses invités ?"]]),
 "masada_northern_palace": (15, [BAS_BOOK, JVL], [
   ["איפה עומדים (דקה).", "אנחנו בקצה הצפוני של ההר. הארמון תלוי על המצוק בשלוש מדרגות, ואליו חומת הסוגרים אינה מגיעה."],
   ["המדרגה העליונה (3 דקות).", "חדרי המגורים, ולפניהם מרפסת חצי עגולה עם שתי שורות עמודים. בחדרים רצפות פסיפס בשחור-לבן, בדגמים גאומטריים."],
   ["המדרגה התיכונה (3 דקות).", "כ-20 מטרים מתחת: מבנה עגול מוקף עמודים, תולוס. לפי אהוד נצר פירקו אותו המורדים כולו, כנראה כבר בשנים הראשונות לישיבתם על ההר."],
   ["המדרגה התחתונה (3 דקות).", "15 מטרים נוספים למטה: חצר רבועה מוקפת סטווים, עמודים עם כותרות קורינתיות, פרסקאות ובית מרחץ קטן ופרטי. שתי המדרגות התחתונות נועדו לאירוח ולמנוחה."],
   ["מה נמצא כאן (3 דקות).", "במדרגה התחתונה נמצאו שרידי שלושה שלדים: גבר, אישה וילד. ידין ראה בשלדים שמצא את המורדים; יש חוקרים שהציעו שאינם של המגינים. כאן נמצאו גם קבוצה של 80 ראשי חץ ו-430 קשקשי שריון."],
   ["איזה ארמון תיאר יוסף? (2 דקות).", "יוסף מתאר ארמון ״במעלה המערבי״ ש״נוטה לצד צפון״. ידין ואחרים הבינו שהכוונה לארמון הצפוני. החוקר נחמן בן-יהודה טוען שהמשפט משובש, ושתחילתו מתארת דווקא את הארמון המערבי."]],
  [["Où l’on se tient (1 min).", "Nous sommes à la pointe nord du plateau. Le palais s’accroche à la falaise sur trois terrasses ; la muraille à casemates ne l’entoure pas."],
   ["La terrasse supérieure (3 min).", "Les appartements, précédés d’un balcon en demi-cercle à deux rangées de colonnes. Dans les pièces, des mosaïques noir et blanc à motifs géométriques."],
   ["La terrasse médiane (3 min).", "Une vingtaine de mètres plus bas : un bâtiment rond entouré de colonnes, une tholos. Selon Ehud Netzer, les rebelles l’ont entièrement démontée, sans doute dès leurs premières années sur la montagne."],
   ["La terrasse inférieure (3 min).", "Encore 15 m plus bas : une cour carrée entourée de portiques, des colonnes à chapiteaux corinthiens, des fresques et un petit bain privé. Les deux terrasses du bas servaient à recevoir et à se reposer."],
   ["Ce qu’on y a trouvé (3 min).", "Sur la terrasse inférieure, les restes de trois squelettes : un homme, une femme et un enfant. Yadin voyait dans les squelettes qu’il a trouvés des rebelles ; des chercheurs ont proposé que ce ne soient pas les défenseurs. On y a aussi trouvé un lot de 80 pointes de flèche et 430 écailles d’armure."],
   ["Quel palais Josèphe décrit-il ? (2 min).", "Josèphe décrit un palais « à la montée occidentale », « incliné vers le nord ». Yadin et d’autres y ont vu le palais du Nord. Le chercheur Nachman Ben-Yehuda soutient que la phrase est altérée et que son début décrivait le palais occidental."]]),
 "masada_roman_camps": (10, [BAS_BOOK, JVL], [
   ["איפה עומדים (דקה).", "מראש ההר מסתכלים למטה: המלבנים שעל הקרקע הם מחנות הצבא הרומי, והקו שמחבר ביניהם הוא הדייק, חומת המצור."],
   ["המספרים (3 דקות).", "שמונה מחנות מקיפים את ההר; ארבעה מהם ממערב, ובהם המחנה הראשי. הדייק: 1.5 מטרים רוחב, 4.6 קילומטרים אורך ו-13 מגדלי שמירה."],
   ["מי ולמה (2 דקות).", "הלגיון העשירי, בפיקוד פלביוס סילבה, ועמו חילות עזר ואלפי שבויים יהודים. מטרת הדייק: שאיש מן הנצורים לא יברח."],
   ["כמה זמן נמשך המצור? (2 דקות).", "ספרים רבים מדברים על מצור של שלוש שנים. הגיאולוג דן גיל קורא לזה מיתוס: הסוללה היא שכבה על שלוחה טבעית, ואפשר היה להשלים אותה בשבועות."],
   ["אחרי הכיבוש (2 דקות).", "לפי אהוד נצר נשאר על ההר חיל מצב רומי. החיילים גרו במבנים ארעיים בין החורבות, כנראה מכוסים ביריעות בד: כמעט לא נשאר על ההר גג שלם."]],
  [["Où l’on se tient (1 min).", "Du sommet, on regarde en bas : les rectangles au sol sont les camps romains, et la ligne qui les relie est le mur de circonvallation."],
   ["Les chiffres (3 min).", "Huit camps entourent la montagne ; quatre sont à l’ouest, dont le camp principal. Le mur de circonvallation : 1,5 m de large, 4,6 km de long et 13 tours de guet."],
   ["Qui et pourquoi (2 min).", "La Xe légion, commandée par Flavius Silva, avec des troupes auxiliaires et des milliers de prisonniers juifs. Le but du mur : qu’aucun assiégé ne s’échappe."],
   ["Combien de temps a duré le siège ? (2 min).", "Beaucoup de livres parlent d’un siège de trois ans. Le géologue Dan Gill y voit un mythe : la rampe n’est qu’une couche posée sur un éperon naturel, et quelques semaines pouvaient suffire."],
   ["Après la prise (2 min).", "Selon Ehud Netzer, une garnison romaine est restée au sommet. Les soldats logeaient dans des abris de fortune parmi les ruines, sans doute couverts de toile : il ne restait presque aucun toit entier."]]),
}
for _m in M:
    if _m["id"] in GUIDES:
        _min, _src, _he, _fr = GUIDES[_m["id"]]
        _m["guide"] = {"min": _min, "he": _he, "fr": _fr}
        _m["sources"] = _m["sources"] + [s for s in _src if s not in _m["sources"]]

_NOPLACE = L("תחנת רקע: אין סימון בסצנה.", "Station de contexte : rien n’est placé dans la scène.", "Background station: nothing is placed in the scene.", "Вводная остановка: в сцене ничего не отмечено.")
M.insert(0, dict(id="masada_geology", **{"from": 1, "to": 5}, certainty="attested", pri=1, context=True,
    name=L("רקע גיאולוגי", "Repères géologiques", "Geological background", "Геологическая справка"),
    text=L("מצדה היא הורסט: גוש סלע מורם בין שני העתקים, בשולי בקע ים המלח. ההר בנוי גיר ודולומיט קשים, ולידו שכבות של קירטון לבן. המצוקים מתנשאים יותר מ-400 מטרים מעל ים המלח.",
           "Massada est un horst : un bloc de roche soulevé entre deux failles, au bord du fossé de la mer Morte. La montagne est faite de calcaire et de dolomie durs, bordés de couches de craie blanche. Ses falaises dominent la mer Morte de plus de 400 m.",
           "Masada is a horst: a block of rock uplifted between two faults, on the edge of the Dead Sea Rift. The mountain is made of hard limestone and dolomite, flanked by layers of white chalk. Its cliffs rise more than 400 m above the Dead Sea.",
           "Масада — это горст: блок породы, поднятый между двумя разломами на краю рифта Мёртвого моря. Гора сложена твёрдыми известняками и доломитами, рядом — слои белого мела. Обрывы поднимаются более чем на 400 м над Мёртвым морем."),
    placementNote=_NOPLACE,
    guide={"min": 10, "he": [
      ["התמונה הגדולה (2 דקות).", "אנחנו בשוליים המערביים של בקע ים המלח, חלק מן השבר הסורי-אפריקאי: קו שבירה שמתחיל בצפון סוריה, עובר בבקעת הלבנון, בעמק הירדן, בים המלח ובערבה, וממשיך אל הים האדום ואל מזרח אפריקה."],
      ["מהו הורסט (2 דקות).", "מצדה היא הקצה הצפוני של הורסט, גוש מורם, שרוחבו כ-500 עד 900 מטרים והוא נמשך כעשרה קילומטרים דרומה. נחל מצדה התחתר בגוש והפריד את ההר משאר ההורסט."],
      ["שני העתקים (2 דקות).", "ממזרח וממערב תוחמים את ההר העתקים. ההעתק המזרחי שייך לקו ההעתקים שיצר את המצוקים לאורך ים המלח. בהעתק המערבי, הפרש הגובה בין הגוש המורם לגוש השקוע הוא כ-110 מטרים."],
      ["הסלעים (2 דקות).", "מלמטה למעלה: תצורת בינה, כ-150 מטרים של גיר ודולומיט קשים וחומים מגיל הטורון; מעליה תצורת מנוחה, כ-45 מטרים של קירטון לבן ברובו, מגיל הסנטון; ומעליה תצורת מישאש."],
      ["מה זה נותן למדריך (2 דקות).", "הדולומיט הקשה הוא אבן הבנייה של מבני מצדה. השלוחה שבמערב בנויה שכבות טבעיות של מנוחה ומישאש: לפי הגיאולוג דן גיל, הרומאים הוסיפו עליה שכבת מילוי בלבד כדי לבנות את הסוללה."]],
     "fr": [
      ["La vue d’ensemble (2 min).", "Nous sommes au bord ouest du fossé de la mer Morte, un segment de la faille syro-africaine : une ligne de fracture qui part du nord de la Syrie, passe par la Bekaa, la vallée du Jourdain, la mer Morte et la Arava, puis continue vers la mer Rouge et l’Afrique de l’Est."],
      ["Qu’est-ce qu’un horst ? (2 min).", "Massada est l’extrémité nord d’un horst, un bloc soulevé, large de 500 à 900 m environ, qui se prolonge sur une dizaine de kilomètres vers le sud. Le Nahal Massada a entaillé ce bloc et isolé la montagne du reste du horst."],
      ["Deux failles (2 min).", "À l’est et à l’ouest, des failles bordent la montagne. Celle de l’est appartient à la ligne de failles qui a créé les falaises le long de la mer Morte. Sur celle de l’ouest, le décalage entre le bloc soulevé et le bloc affaissé est d’environ 110 m."],
      ["Les roches (2 min).", "De bas en haut : la formation Bina, environ 150 m de calcaire et de dolomie durs et bruns, du Turonien ; puis la formation Menouha, environ 45 m surtout de craie blanche, du Santonien ; puis la formation Mishash."],
      ["Ce que le guide en tire (2 min).", "La dolomie dure est la pierre des bâtiments de Massada. L’éperon de l’ouest est fait de couches naturelles de Menouha et de Mishash : selon le géologue Dan Gill, les Romains n’y ont ajouté qu’une couche de remblai pour bâtir la rampe."]]},
    sources=[BAS_BOOK]))
M.insert(0, dict(id="masada_history", **{"from": 1, "to": 5}, certainty="attested", pri=1, context=True,
    name=L("רקע היסטורי", "Repères historiques", "Historical background", "Историческая справка"),
    text=L("מצדה בקצרה: מבצר חשמונאי לפי יוסף בן מתתיהו; ארמון-מבצר של הורדוס (37–4 לפנה״ס); מעוז המורדים במרד הגדול, שנפל ב-73 או 74 לסה״נ; יישוב נזירים במאות ה-5–6; חפירות יגאל ידין, 1963–1965.",
           "Massada en bref : une forteresse hasmonéenne selon Josèphe ; le palais-forteresse d’Hérode (37–4 av. J.-C.) ; le bastion des rebelles de la Grande Révolte, tombé en 73 ou 74 ; des moines aux Ve–VIe siècles ; les fouilles de Yigael Yadin, 1963–1965.",
           "Masada in brief: a Hasmonean fortress according to Josephus; Herod’s palace-fortress (37–4 BCE); the rebels’ stronghold in the Great Revolt, which fell in 73 or 74 CE; monks in the 5th–6th centuries; Yigael Yadin’s excavations, 1963–1965.",
           "Масада вкратце: хасмонейская крепость, по Иосифу Флавию; дворец-крепость Ирода (37–4 гг. до н. э.); оплот повстанцев в Великом восстании, павший в 73 или 74 г. н. э.; монахи в V–VI вв.; раскопки Игаэля Ядина, 1963–1965."),
    placementNote=_NOPLACE,
    guide={"min": 10, "he": [
      ["המקור (דקה).", "כמעט כל מה שידוע על סיפור מצדה בא ממקור אחד: יוסף בן מתתיהו, ״מלחמת היהודים״. מה שרואים בשטח נחשף בחפירות יגאל ידין, 1963–1965."],
      ["החשמונאים (דקה).", "יוסף כותב ש״יונתן הכהן הגדול״ בנה כאן מבצר ראשון. איזה יונתן? הדבר שנוי במחלוקת, ובחפירות לא זוהו מבנים חשמונאיים."],
      ["הורדוס (2 דקות).", "הורדוס, שמלך בשנים 37–4 לפנה״ס, בנה כאן ארמון-מבצר: ארמונות, בתי מרחץ, מחסנים, בורות מים וחומת סוגרים סביב ראש ההר."],
      ["המרד הגדול (3 דקות).", "בשנת 66 לסה״נ תפסו המורדים את מצדה והחזיקו בה כל ימי המרד. אחרי חורבן ירושלים בשנת 70 נשארה מצדה המעוז האחרון. הלגיון העשירי, בפיקוד פלביוס סילבה, הקיף את ההר במחנות ובדייק, הקים סוללה במערב ופרץ את החומה ב-73 או 74."],
      ["הלילה האחרון (2 דקות).", "לפי יוסף בחרו 960 המגינים למות ולא ליפול בשבי, ורק שתי נשים וחמישה ילדים שרדו וסיפרו. יש חוקרים המטילים ספק בפרטי הסיפור: כדאי להבחין מול הקבוצה בין מה שכתוב אצל יוסף ובין הממצא בשטח."],
      ["אחרי המצור (דקה).", "במאות ה-5–6 ישבו כאן נזירים ובנו כנסייה. בשנת 2001 הוכרזה מצדה אתר מורשת עולמית של אונסק״ו."]],
     "fr": [
      ["La source (1 min).", "Presque tout ce que l’on sait du récit de Massada vient d’une seule source : Flavius Josèphe, « La Guerre des Juifs ». Ce que l’on voit sur le terrain a été dégagé par les fouilles de Yigael Yadin, 1963–1965."],
      ["Les Hasmonéens (1 min).", "Josèphe écrit que « Jonathan le grand prêtre » bâtit ici une première forteresse. Quel Jonathan ? La question est débattue, et les fouilles n’ont identifié aucun bâtiment hasmonéen."],
      ["Hérode (2 min).", "Hérode, roi de 37 à 4 av. J.-C., bâtit ici un palais-forteresse : palais, thermes, entrepôts, citernes et une muraille à casemates autour du plateau."],
      ["La Grande Révolte (3 min).", "En 66, les rebelles prennent Massada et la tiennent pendant toute la révolte. Après la destruction de Jérusalem en 70, Massada reste le dernier bastion. La Xe légion, commandée par Flavius Silva, encercle la montagne de camps et d’un mur, élève une rampe à l’ouest et ouvre la muraille en 73 ou 74."],
      ["La dernière nuit (2 min).", "Selon Josèphe, les 960 défenseurs choisissent la mort plutôt que la captivité ; seuls deux femmes et cinq enfants survivent et racontent. Des chercheurs doutent des détails du récit : devant le groupe, distinguez ce qu’écrit Josèphe de ce que montrent les fouilles."],
      ["Après le siège (1 min).", "Aux Ve–VIe siècles, des moines vivent ici et bâtissent une église. En 2001, Massada est inscrite au patrimoine mondial de l’UNESCO."]]},
    sources=[JOS_SIEGE, BAS_BOOK, JVL]))


out = {
  "site": "masada", "title": L("מצדה", "Massada", "Masada", "Масада"), "defaultPeriod": 3, "cubitMeters": 0.5, "stone": "dolomite", "tint": "#ecd3a2",
  "home": {"at": "o:site", "dist": 1100, "from": 135, "elev": 32},
  "terrain": {"lo": "#9f8a6a", "mid": "#c8b48e", "hi": "#e2d3b2"},
  "otherSites": {"masada": L("מצדה", "Massada", "Masada", "Масада"), "caesarea": L("קיסריה", "Césarée", "Caesarea", "Кесария"), "beitshean": L("בית שאן", "Beit Shean", "Beit She'an", "Бейт-Шеан")},
  "certainty": {"attested": {"color": "#3fbf8a", "name": L("מתועד בשטח", "Attesté", "Attested", "Подтверждено")}, "reconstruction": {"color": "#f0b44c", "name": L("שחזור מבוסס", "Reconstruction argumentée", "Reasoned reconstruction", "Обоснованная реконструкция")}, "hypothesis": {"color": "#e0607e", "name": L("השערה", "Hypothèse", "Hypothesis", "Гипотеза")}},
  "osm": {
    "site": {"osm": "way/32231475"}, "upper": {"osm": "node/907899983"}, "middle": {"osm": "node/7023811683"}, "lower": {"osm": "node/7023814710"},
    "western": {"osm": "way/737549501"}, "storerooms": {"osm": "way/737549509"}, "bath": {"osm": "way/737549519"}, "smallpal": {"osm": ["way/737549499", "way/737549506", "way/737549507"]},
    "columb": {"osm": "way/737549498"}, "swim": {"osm": "way/737549520"}, "watergate": {"osm": "node/913527022"}, "snake": {"osm": "way/97602598"},
    "synagogue": {"osm": "way/737549503"}, "mikveh": {"osm": "way/737549505"}, "lots": {"osm": "node/6177201789"}, "church": {"osm": "way/737549502"},
    "camps": {"tag": "historic=archaeological_site&archaeological_site=fortification", "name": "Camp|מחנה"}, "breach": {"osm": "node/1392658074"}, "rampfoot": {"osm": "way/72016893", "end": "west"}
  },
  "periods": periods, "monuments": M,
  "tour": {"date": "31.12.2026", "source": "https://drive.google.com/file/d/1CahGmXj1rwHHeLqQ2hX7bIkmvlJUEza0/view", "stops": [
    {"id": "masada_history", "min": 10, "name": L("רקע היסטורי קצר", "Bref rappel historique", "Short historical background", "Краткая историческая справка")},
    {"id": "masada_geology", "min": 10, "name": L("רקע גיאולוגי קצר", "Bref rappel géologique", "Short geological background", "Краткая геологическая справка")},
    {"id": "masada_ramp", "min": 10, "name": L("הסוללה", "La rampe de siège", "The siege ramp", "Осадная насыпь")},
    {"id": "masada_cisterns", "min": 15, "name": L("מערכת המים במדרון המערבי", "Le système d’eau du versant ouest", "The water system on the western slope", "Система водоснабжения западного склона")},
    {"id": "masada_byzantine_church", "min": 10, "name": L("הכנסייה הביזנטית", "L’église byzantine", "The Byzantine church", "Византийская церковь")},
    {"id": "masada_western_palace", "min": 15, "name": L("הארמון המערבי", "Le palais occidental", "The Western Palace", "Западный дворец")},
    {"id": "masada_columbarium", "min": 10, "name": L("הקולומבריום", "Le columbarium", "The columbarium", "Колумбарий")},
    {"id": "masada_casemate_wall", "min": 10, "name": L("החומה", "La muraille", "The wall", "Стена")},
    {"id": "masada_mikveh", "min": 10, "name": L("המקוואות", "Les bains rituels", "The ritual baths", "Миквы")},
    {"id": None, "min": 15, "name": L("הבור הדרומי", "La citerne sud", "The southern cistern", "Южная цистерна")},
    {"id": "masada_storerooms", "min": 15, "name": L("המחסנים", "Les entrepôts", "The storerooms", "Склады")},
    {"id": "masada_bathhouse", "min": 15, "name": L("בית המרחץ", "Les thermes", "The bathhouse", "Баня")},
    {"id": "masada_northern_palace", "min": 15, "name": L("הארמון הצפוני", "Le palais du Nord", "The Northern Palace", "Северный дворец")},
    {"id": "masada_roman_camps", "min": 10, "name": L("הדייק ומחנות המצור", "Le mur de circonvallation et les camps", "The siege wall and camps", "Осадная стена и лагеря")},
    {"id": "masada_synagogue", "min": 15, "name": L("בית הכנסת", "La synagogue", "The synagogue", "Синагога")}]}
}
json.dump(out, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print(len(M), "fiches")
