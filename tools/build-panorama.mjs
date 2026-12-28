// Construit public/panorama/panorama.json : données du module « פנורמה חיה » (réalité augmentée, prototype).
// Aucune coordonnée saisie à la main : chaque point de vue et chaque monument est repris, par son identifiant,
// d'un calque déjà construit de la carte (OpenStreetMap / Wikidata / Wikipédia), avec sa source.
// Altitude du sol : relief SRTM 30 m de Jérusalem 3D (public/jerusalem3d/geo.json) quand le point est dans sa zone ;
// sinon, avec --online : OpenTopoData (SRTM 30 m), puis repli Open-Meteo (Copernicus GLO-90). Sinon : null (le module l'affiche).
// Hauteur du bâtiment au-dessus du sol : inconnue (null) tant qu'aucune source ne la donne. On ne l'invente pas.
// Masquage par le relief (pas par les bâtiments) : calculé quand le relief couvre tout le trajet ; sinon « unknown ».
// Usage : node tools/build-panorama.mjs [--online]
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { terrainCheck, demHeight } from '../public/panorama/geo.js';

const pub = p => new URL('../public/' + p, import.meta.url);
const ONLINE = process.argv.includes('--online');

// Points de vue du prototype (identifiants du calque תצפיות) et monuments à annoter (identifiant + calque).
// Le choix « quels monuments regarder depuis où » est une sélection de démonstration, PAS une preuve de visibilité.
export const VIEWPOINTS = [
  { id: 'w655718796', layer: 'views', look: 'מבט מזרחה: הר הבית והר הזיתים',
    targets: ['w4709536', 'w280309331', 'w280347366', 'w280345343', 'n2772835990', 'n12805705801', 'w156839219', 'w280394876', 'w137729554', 'q331729', 'w126864879'] },
  { id: 'n2696108582', layer: 'views', look: 'מבט מערבה: הר הבית והעיר העתיקה',
    targets: ['w4709536', 'w280309331', 'w1022672085', 'r3925223', 'w290821793', 'w126864879', 'w137729554', 'q331729', 'w280347366', 'w280345343'] },
];
export const TARGET_LAYERS = { w4709536: 'worship', w280309331: 'worship', w280347366: 'worship', w280345343: 'worship', n2772835990: 'worship',
  n12805705801: 'views', w156839219: 'worship', w280394876: 'worship', w137729554: 'worship', q331729: 'antiq', w126864879: 'worship',
  w1022672085: 'worship', r3925223: 'worship', w290821793: 'worship', w45081545: 'worship', q134821: 'antiq', q2912191: 'antiq', w254156485: 'worship', n976504072: 'worship', w759977545: 'views', n933265036: 'antiq',
  n2156431602: 'views', n1005375203: 'views', n907899983: 'views', n7023811683: 'views', n7023814710: 'views', w737549503: 'antiq', w737549519: 'antiq', n913527022: 'views', w87684122: 'antiq', n1738910163: 'views', n6875179849: 'views',
  w219722712: 'antiq', w219722714: 'antiq', q7951237: 'antiq', w1193490603: 'worship', q601742: 'antiq',
  n2587877200: 'views', n9356463601: 'views', n2398403036: 'views', n989241279: 'views', n12627912001: 'views', n2494337273: 'views', n8311759417: 'views',
  n1081746474: 'views', n10767101405: 'views', n674647942: 'views', n5155619059: 'views', n4473373462: 'views', n3186808582: 'views', n760193978: 'views', n5598295995: 'views', n3800723609: 'views', w196008084: 'worship', n3437920672: 'views', n9070800134: 'views', w91970948: 'worship' };

const TARGET_DESCRIPTIONS = {
  w91970948: ["מקדש הבאב שוכן בטרסה המרכזית של הגנים הבהאיים במדרון הכרמל. זהו מקום קבורתו של הבאב, מבשר הדת הבהאית. במבט מן המרפסת העליונה רואים חלק מכיפת הזהב מבעד לשער הברזל.", "המרכז הבהאי העולמי", "https://ganbahai.org.il/visit-us-haifa/", "כיפת מקדש הבאב"],
  w196008084: ['מסגד אל־ג׳זאר בולט בקו הרקיע של עכו העתיקה בכיפה ירוקה גדולה ובצריח גבוה. לפי החברה לפיתוח עכו העתיקה נחנך המסגד בסביבות 1781 בימי שלטונו של אחמד אל־ג׳זאר. בתמונה נראים הכיפה הירוקה והמבנה הבהיר שמתחתיה.', 'החברה לפיתוח עכו העתיקה', 'https://www.akko.org.il/attraction/the-mosques-of-old-akko/', 'מסגד אל־ג׳זאר'],
  n3437920672: ['עמדת המגן שעל גג טחנת הקמח בעין אפק עשויה בטון ונבנתה בשנת 1936, לפי רשות הטבע והגנים. היא תוספת מאוחרת למבנה הטחנה העתיק. בתמונה נראים הקיר הבהיר וחרכי התצפית המלבניים.', 'רשות הטבע והגנים', 'https://www.parks.org.il/reserve-park/שמורת-טבע-עין-אפק/', 'עמדת המגן על גג טחנת הקמח'],
  n9070800134: ['מצפה עדי בטבריה מנציח את עדי אביטן, בני אברהם ועומר סואעד. במפלס העליון רחבה מוצלת ומדרגות אבן לישיבה. בתמונה נראים מדרגות הישיבה המעוגלות, עמודי האבן וקירוי המתכת.', 'יזכור — משרד הביטחון', 'https://www.izkor.gov.il/en_9cf0d16e957370f68f43009430e80b78', 'הרחבה המוצלת במצפה עדי'],
  n760193978: ['קיר ההנצחה במצפור דוד איזן נושא את שמות דוד איזן ושבעת חבריו שנפלו עמו ליד תעלת סואץ במאי 1970. בתמונה נראים לוח השמות והכיתוב שבראשו, התואמים לתיאור באתר יזכור.', 'יזכור — משרד הביטחון', 'https://www.izkor.gov.il/monument/en_62540235b3bf6066b386f95b03a6f398/', 'קיר ההנצחה במצפור דוד איזן'],
  n5598295995: ['הפרגולה במצפור קרל לוץ מקורה בקורות עץ וניצבת מעל רחבת אבן ביער שווייץ. המצפור מוקדש לדיפלומט השווייצרי קרל לוץ, חסיד אומות העולם שסייע להצלת יהודים בשואה.', 'קרן קימת לישראל', 'https://www.kkl.org.il/travel/scenic_lookout_kl/', 'הפרגולה במצפור קרל לוץ'],
  n3800723609: ['אנדרטת לוי אשכול בדרך הנוף יבנאל–מנחמיה היא סלע גדול שעליו שלטי הנצחה. היא מוקדשת לראש הממשלה השלישי של ישראל. בתצלום אפשר לקרוא את שמו על הסלע.', 'קרן קימת לישראל', 'https://www.kkl.org.il/travel/scenic_lookout_eshkol/', 'אנדרטת לוי אשכול'],
  n1081746474: ['מבנה המתכת המכונה ״החללית״ הוקם בקיבוץ אפיקים לצורך הקרנת סרטים. לפי מועצת הגליל התחתון הועבר בתחילת שנות התשעים לרמת סירין לשימוש בשמירה. בתמונה נראים שלד המתכת וגרם המדרגות של המבנה המוגבה.', 'המועצה האזורית הגליל התחתון', 'https://glt.org.il/החללית/', 'מבנה החללית ברמת סירין'],
  n10767101405: ['פסל הפלדה והאדנים ״מצבו של האדם״ של עזרא אוריון הוצב במצפור מפעלי ים המלח בסדום בשנת 1991. בתמונה נראים העמוד האנכי והאדנים הפרושים למרגלותיו.', 'אתר מורשת עזרא אוריון', 'https://ezraorion.org/ביוגרפיה/', 'מצבו של האדם — עזרא אוריון'],
  n674647942: ['בתצלום מיוני 2016 נראה מגדל המתכת בראש הר ברקן. גרם המדרגות מקיף את שלד המגדל ועולה אל תא תצפית מקורה. הסימון מתאר את המבנה שבתמונה הישנה ואינו אישור לקיומו או לגישה אליו כיום.', 'קרן קימת לישראל — סקר מגדלי תצפית, מרחב צפון', 'https://www.kkl.org.il/files/accessible-5/kkl-watchtowers-seker-north.pdf#page=165', 'מגדל התצפית בהר ברקן'],
  n5155619059: ['בתצלום מיוני 2019 נראים מבני הייצור והארובות של אתר תחנות הכוח אורות רבין בחדרה. הסימון מצביע על אחת הארובות הגבוהות באתר, ללא שיוך למספר יחידת ייצור.', 'חברת החשמל לישראל', 'https://www.iec.co.il/content/community/imagelistpages/visitorscenters', 'ארובות תחנת הכוח אורות רבין'],
  n4473373462: ['הפרגולה במרכז מצפור דובי וערן שמיר מקורה בקורות עץ ופונה אל בקעת בית שאן. המצפור מנציח את דובי שמיר ואת בנו ערן, ולפני הפרגולה לוחות אבן המתארים את הנוף.', 'יזכור — משרד הביטחון', 'https://www.izkor.gov.il/monument/en_937c5f089b34e162ad9e9189f5fe39b2/', 'הפרגולה במצפור דובי וערן שמיר'],
  n3186808582: ['מרפסת מצפור ויניה כהן בגלבוע נמצאת בין עצי אורן וצופה לעבר הר שאול ועמק חרוד. המצפור מנציח את ראובן ״ויניה״ כהן. בתצלום נראים קיר התמך מאבן ומעקה המתכת של המרפסת.', 'קרן קימת לישראל', 'https://www.kkl.org.il/travel/scenic_lookout_vinya/', 'מרפסת מצפור ויניה כהן'],
  n989241279: ["פסל הבטון במצפה מואב שבערד הוא יצירתו של יגאל תומרקין, המשקיפה אל מדבר יהודה וים המלח.", "פורטל התיירות 31 מזרח", "https://www.goarad.co.il/מצפור-מואב-והפסל-של-תומרקין-בערד/"],
  n12627912001: ["בפסגת תל קאקון שרידי מצודה צלבנית־ממלוכית. קירות האבן והחללים המקורים משמרים את המבנה שהשקיף על מזרח השרון.", "רשות הטבע והגנים", "https://www.parks.org.il/reserve-park/tel-kakun/"],
  n2494337273: ["מרפסת התצפית המוצלת של מצפור ויקר ניצבת מעל מאגר משמר השרון. המבנה נבנה בתרומתם של לארי וטובה ויקר.", "קרן קימת לישראל", "https://www.kkl.org.il/birding_articles/saknahim_kol_kore_1711/"],
  n8311759417: ["מצפה הדר ליד סלעית מנציח את הדר גולדין. ברחבת התצפית שני שלטי פנורמה קוליים המתארים את הנוף ואת תחנות חייו.", "המועצה המקומית כוכב יאיר צור יגאל", "https://www.kyair.org.il/מסלולי-טיול/"],
  n2587877200: [
    'מצפור עומר הוקם לזכר עומר רובינוביץ׳. לוח הזיכרון פונה לרחבה הצופה אל בקעת הקנאים ומדבר יהודה.',
    'יזכור — משרד הביטחון',
    'https://www.izkor.gov.il/%D7%A2%D7%95%D7%9E%D7%A8-%D7%99%D7%A9%D7%A8%D7%90%D7%9C%20%D7%A8%D7%95%D7%91%D7%99%D7%A0%D7%95%D7%91%D7%99%D7%A5/en_969f27dd986c704d3249b3642b31554c'
  ],
  n9356463601: [
    'מצפה השניים באלפי מנשה מנציח את שחר קיסוס ושגיא ברקוביץ׳, שנהרגו באסון המסוקים ב־1997. סככת העץ והספסל פונים אל הנוף, ומולם רחבת ההנצחה.',
    'יזכור — משרד הביטחון',
    'https://www.izkor.gov.il/monument/en_790637bb77c1d40b3bf77b553e237c18'
  ],
  n2398403036: [
    'רחבת התצפית ביער חורשים, ליד נירית, מנציחה את חזי ספיר. מרחבת האבן בראש הגבעה נשקפים הרי מערב השומרון.',
    'קרן קימת לישראל',
    'https://www.kkl.org.il/travel/scenic_lookout_hezi_sapir/'
  ],
  w219722712: [
    'שרידי הכנסייה הביזנטית המתומנת, שהוקדשה למרים, נמצאים במתחם המבוצר בראש הר גריזים.',
    'רשות הטבע והגנים',
    'https://www.parks.org.il/reserve-park/הר-גריזים/'
  ],
  w219722714: [
    'המבנה בעל הכיפה בפינה הצפון־מזרחית של המתחם המקודש מזוהה במסורת המקומית כקבר שיח׳ ע׳נם.',
    'רשות הטבע והגנים',
    'https://www.parks.org.il/reserve-park/הר-גריזים/'
  ],
  q7951237: [
    'תל שכם (תל בלאטה) משמר את שרידי העיר הקדומה במזרח עמק שכם. בתל נחשפו בין השאר ביצורים ושרידי מבנים מתקופת הברונזה.',
    'רשות הטבע והגנים',
    'https://www.parks.org.il/trip/%D7%AA%D7%A6%D7%A4%D7%99%D7%AA-%D7%9E%D7%A9%D7%9B%D7%A8%D7%AA-%D7%9E%D7%90%D7%AA%D7%A8-%D7%94%D7%A8-%D7%92%D7%A8%D7%99%D7%96%D7%99%D7%9D-%D7%95%D7%A9%D7%9B%D7%A9%D7%95%D7%9A-%D7%91%D7%9E%D7%A2%D7%99/'
  ],
  w1193490603: [
    'מתחם קבר יוסף במזרח שכם נמצא סמוך לתל בלאטה. האתר מזוהה במסורת עם מקום קבורתו של יוסף.',
    'רשות הטבע והגנים',
    'https://www.parks.org.il/reserve-park/הר-גריזים/'
  ],
  q601742: [
    'בפסגת קרן סרטבה נראים שרידי המבצר אלכסנדריון, המשקיף על בקעת הירדן.',
    'רשות הטבע והגנים',
    'https://www.parks.org.il/trip/sartaba/'
  ],
  "n1738910163": [
    "מגדל התצפית ביער עופר הוקם בידי קק״ל בשנות השישים ומשמש את צופי האש. בתמונה נראים גוף הבטון, מרפסת התצפית והתא בראש המגדל.",
    "קרן קימת לישראל",
    "https://www.kkl.org.il/travel/kkl_hof_hacarmel_forest/"
  ],
  "n6875179849": [
    "המגדל העגול נמצא בקצה העליון של חומת העיר הקדומה גמלא, סמוך לשרידי רובע מגורים מהתקופה החשמונאית.",
    "רשות הטבע והגנים",
    "https://www.parks.org.il/wp-content/uploads/2017/08/golan-maslulim.pdf#page=10"
  ],
  "n2156431602": [
    "בראש הגבעה מעל ערוץ נחל פרת עומד צלב על גבי עמוד אבן מרובע. הצילום מראה את העמוד ואת המצוק שמעבר לו.",
    "OpenStreetMap — נקודת התצפית",
    "https://www.openstreetmap.org/node/2156431602"
  ],
  "n1005375203": [
    "מגדל התצפית של קק״ל בפארק בריטניה משמש לאיתור שריפות. מן המצפה נשקפים שפלת יהודה ומישור החוף.",
    "קרן קימת לישראל",
    "https://www.kkl.org.il/travel/scenic_lookout_masuha/"
  ],
  "n907899983": [
    "המדרגה העליונה של הארמון הצפוני במצדה שימשה אגף מגורים. לצד החדרים הייתה מרפסת חצי עגולה שממנה נשקף הנוף.",
    "רשות הטבע והגנים",
    "https://www.parks.org.il/article/masada-bama/"
  ],
  "n7023811683": [
    "במדרגה התיכונה של הארמון הצפוני במצדה עמד אולם עגול ששימש לאירוח. יסודות המבנה הם השרידים שנשארו.",
    "רשות הטבע והגנים",
    "https://www.parks.org.il/article/masada-bama/"
  ],
  "n7023814710": [
    "במרכז המדרגה התחתונה של הארמון הצפוני במצדה עמד אולם מוקף עמודים. קירותיו עוטרו בסטוקו ובציורי קיר.",
    "רשות הטבע והגנים",
    "https://www.parks.org.il/article/masada-bama/"
  ],
  "w737549503": [
    "בית הכנסת במצדה שוכן ליד חומת הסוגרים המערבית. באולם התגלו ספסלים לאורך הקירות; המורדים השתמשו במבנה בתקופת המרד הגדול.",
    "רשות הטבע והגנים",
    "https://www.parks.org.il/article/masada-bama/"
  ],
  "w737549519": [
    "בית המרחץ הגדול של מצדה כולל חדרי רחצה בדרגות חום שונות. רצפת החדר החם נשענה על עמודונים כדי שהאוויר החם יעבור מתחתיה.",
    "רשות הטבע והגנים",
    "https://www.parks.org.il/article/masada-bama/"
  ],
  "n913527022": [
    "שער המים בחומת מצדה קישר בין במת ההר לשביל שבמצוק הצפון־מערבי, שממנו הגיעו אל בורות המים.",
    "רשות הטבע והגנים",
    "https://static-en.parks.org.il/wp-content/uploads/2018/06/massada_heb.pdf#page=2"
  ],
  "w87684122": [
    "מחנה ג׳ הוא אחד ממחנות המצור הרומיים סביב מצדה. קירות האבן מסמנים את תחום המחנה על פני השטח.",
    "רשות הטבע והגנים",
    "https://static-en.parks.org.il/wp-content/uploads/2018/06/massada_heb.pdf#page=2"
  ]
};

// Contour du phare, OpenStreetMap way 816172806 (centre arrondi à 5 décimales).
export const SOURCED_TARGETS = [{
  id: 'w816172806', layer: 'osm', name: { he: 'מגדלור עכו', fr: null }, cat: 'other',
  lat: 32.91932, lon: 35.06643,
  anchor: 'מרכז קו המתאר במפה הפתוחה (OSM)', anchorH: null, year: null, period: null,
  wd: 'Q2891457', wp: 'he:מגדלור עכו',
  geoUrl: 'https://www.openstreetmap.org/way/816172806',
  text: 'המגדלור מסמן לספינות את הפינה הדרום־מערבית של עכו העתיקה. בתמונה נראים הגוף הצבוע שחור ולבן ותא האור בראשו.',
  textSrc: 'החברה לפיתוח עכו העתיקה',
  textUrl: 'https://www.akko.org.il/route/the-walls-route/',
}, {
  id: 'w91057495', layer: 'osm', name: { he: 'מגדל אשכול', fr: null }, cat: 'other',
  lat: 32.76283, lon: 35.01768,
  anchor: 'מרכז קו המתאר במפה הפתוחה — מיקום מקורב; המקור מסומן כלא מדויק',
  anchorH: null, year: null, period: null, wd: 'Q7215732', wp: 'he:מגדל אשכול',
  geoUrl: 'https://www.openstreetmap.org/way/91057495',
  text: 'מגדל אשכול הוא מבנה בולט בקמפוס הכרמל של אוניברסיטת חיפה. חזיתות הבטון שלו שוקמו תוך שמירה על צורתו החיצונית. הסימון החזותי מצביע על חזית המגדל, בנפרד בכל תמונת רחוב.',
  textSrc: 'אוניברסיטת חיפה',
  textUrl: 'https://www.haifa.ac.il/2020/12/08/שיקום-חזיתות-הבטון-של-מגדל-אשכול/',
}];

// Catégorie d'affichage (filtre) à partir du type du calque. Inconnu → 'other'.
export function category(layer, t, name = '') {
  if (!t && /כנסי/.test(name)) return 'christian'; // pas de type dans le calque : le nom dit « église »
  if (t === 'jewish') return 'jewish';
  if (t === 'christian') return 'christian';
  if (t === 'muslim') return 'muslim';
  if (layer === 'antiq' || t === 'tomb') return 'antiquity';
  return 'other';
}
// Année de construction : seulement le champ « הוקם » de l'infobox Wikipédia (fiche-wiki), et seulement si c'est une année nette.
export function builtYear(wk) {
  const f = wk && Array.isArray(wk.f) ? wk.f.find(x => x[0] === 'הוקם') : null;
  if (!f) return null;
  const m = String(f[1]).trim().match(/^(\d{3,4})$/);
  return m ? +m[1] : null;
}
// Période historique (découpage usuel du cours) à partir de l'année. Pas d'année → null.
export function period(year) {
  if (year == null) return null;
  if (year < 638) return 'ancient';
  if (year < 1099) return 'early-muslim';
  if (year < 1291) return 'crusader';
  if (year < 1517) return 'mamluk';
  if (year < 1917) return 'ottoman';
  if (year < 1948) return 'mandate';
  return 'israel';
}

async function json(p) { return JSON.parse(await readFile(pub(p), 'utf8')); }
async function getJSON(u) { const r = await fetch(u, { headers: { 'user-agent': 'moreh-derech-next (panorama robot)' } }); if (!r.ok) throw new Error(r.status + ' ' + u); return r.json(); }
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function onlineHeights(pts) {
  try {
    const j = await getJSON('https://api.opentopodata.org/v1/srtm30m?locations=' + pts.map(p => p.lat.toFixed(5) + ',' + p.lon.toFixed(5)).join('|'));
    return { h: j.results.map(x => x.elevation == null ? null : Math.round(x.elevation)), src: 'SRTM 30 m (NASA), via OpenTopoData' };
  } catch (e) {
    console.log('OpenTopoData indisponible :', e.message); await sleep(500);
    const j = await getJSON('https://api.open-meteo.com/v1/elevation?latitude=' + pts.map(p => p.lat.toFixed(5)).join(',') + '&longitude=' + pts.map(p => p.lon.toFixed(5)).join(','));
    return { h: j.elevation.map(x => Math.round(x)), src: 'Copernicus GLO-90 (ESA), via Open-Meteo' };
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const layers = {};
  for (const l of ['views', 'worship', 'antiq']) layers[l] = new Map((await json(l + '/' + l + '.json')).places.map(p => [p.id, p]));
  const geo = await json('jerusalem3d/geo.json');
  const dem = geo.dem;
  const pick = (layer, id) => { const p = layers[layer].get(id); if (!p) throw new Error('introuvable : ' + layer + ' ' + id); return p; };

  const points = [];
  const vps = VIEWPOINTS.map(v => { const p = pick(v.layer, v.id); const o = { id: v.id, layer: v.layer, name: { he: p.n.he, fr: null }, lat: p.lat, lon: p.lon, look: v.look, eye: 1.6, targets: v.targets.slice() }; points.push(o); return o; });
  const tgs = Object.entries(TARGET_LAYERS).map(([id, layer]) => {
    const p = pick(layer, id);
    const y = builtYear(p.wk);
    const o = { id, layer, name: { he: p.n.he, fr: null }, cat: category(layer, p.t, p.n.he), lat: p.lat, lon: p.lon,
      anchor: id[0] === 'n' ? 'נקודה במפה הפתוחה (OSM)' : 'מרכז קו המתאר במפה הפתוחה (OSM) — לא בהכרח החלק הנראה של המבנה',
      anchorH: null, year: y, period: period(y), wd: p.wd || null, wp: p.wp || null,
      text: p.wk && p.wk.x ? p.wk.x : (p.f && p.f.desc) || null,
      textSrc: p.wk && p.wk.x ? 'ויקיפדיה' + (p.wp ? ' (' + p.wp + ')' : '') : (p.f && p.f.desc ? 'OpenStreetMap' : null) };
    if (id === 'n976504072') {
      o.cat = 'christian';
      o.text = "מנזר יווני־אורתודוקסי פעיל במזרח נחל פרת, המכונה גם מר ג'ריס. בתמונה נראית חזית המנזר הבנויה בצלע המצוק מעל הערוץ.";
      o.textSrc = 'רשות הטבע והגנים';
      o.textUrl = 'https://www.parks.org.il/trip/prat-5/';
    }
    if (id === 'w759977545') {
      o.text = 'מגדל התצפית הוא חלק מאתר ההנצחה לחטיבת הראל בגבעת הרדאר. בתמונה רואים את הנוף מתוך מרפסת המגדל, מתחת למשטח הבטון העליון.';
      o.textSrc = 'המועצה המקומית הר אדר';
      o.textUrl = 'https://www.har-adar.muni.il/53/';
    }
    if (id === 'n933265036') {
      o.text = 'ממבנה הקבורה המיוחס להורדוס נותר חלק מהבסיס הבנוי אבני גזית בהירות. משלחת החפירות חשפה את שרידיו ב־2007 במדרון הצפון־מזרחי של ההר.';
      o.textSrc = 'משלחת חפירות הרודיון — האוניברסיטה העברית בירושלים';
      o.textUrl = 'https://herodium.org/places/9/';
    }
    if (TARGET_DESCRIPTIONS[id]) [o.text, o.textSrc, o.textUrl, o.imageLabelHe] = TARGET_DESCRIPTIONS[id];
    points.push(o); return o;
  });
  for (const target of SOURCED_TARGETS) {
    const row = { ...target };
    tgs.push(row);
    points.push(row);
  }

  // Altitudes
  for (const p of points) { const h = demHeight(dem, p.lat, p.lon); if (h != null) { p.ele = Math.round(h); p.eleSrc = dem.source + ' (Jérusalem 3D)'; } else { p.ele = null; p.eleSrc = null; } }
  const miss = points.filter(p => p.ele == null);
  if (miss.length && ONLINE) {
    const { h, src } = await onlineHeights(miss);
    miss.forEach((p, i) => { if (h[i] != null) { p.ele = h[i]; p.eleSrc = src; } });
  }

  // Masquage par le relief, par paire point de vue → monument
  const byId = new Map(tgs.map(t => [t.id, t]));
  for (const v of vps) {
    v.terrain = {};
    for (const id of v.targets) {
      const t = byId.get(id);
      v.terrain[id] = (v.ele == null || t.ele == null) ? 'unknown' : terrainCheck(dem, { lat: v.lat, lon: v.lon, h: v.ele + v.eye }, { lat: t.lat, lon: t.lon, h: t.ele + (t.anchorH || 0) });
    }
  }

  const out = {
    generatedAt: new Date().toISOString(),
    demo: true,
    method: 'Points de vue : calque תצפיות (OpenStreetMap). Monuments : calques בתי תפילה, עתיקות, תצפיות (OpenStreetMap, Wikidata, Wikipédia). Altitude du sol : relief SRTM (voir eleSrc). Hauteur des bâtiments inconnue. Masquage : relief seulement, pas les bâtiments. Visibilité réelle : jamais vérifiée par ce robot.',
    license: '© OpenStreetMap contributors, ODbL ; Wikidata CC0 ; Wikipédia CC BY-SA ; SRTM (NASA)',
    viewpoints: vps, targets: tgs,
  };
  await mkdir(pub('panorama/'), { recursive: true });
  await writeFile(pub('panorama/panorama.json'), JSON.stringify(out, null, 1) + '\n');
  console.log('points de vue', vps.length, '; monuments', tgs.length, '; sans altitude', points.filter(p => p.ele == null).map(p => p.name.he).join(', ') || 'aucun');
  for (const v of vps) console.log(v.name.he, '→ relief :', Object.entries(v.terrain).map(([id, s]) => byId.get(id).name.he + '=' + s).join(' | '));
}
