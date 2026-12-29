// Moreh Derech NEXT — carte d'Israël : frise du temps horizontale des événements.
// Chaque événement est un bloc de la couleur de son époque (mêmes couleurs que Jérusalem 3D et les sites 3D),
// avec l'année et le titre écrits dedans. Le toucher fait voler la carte jusqu'au lieu exact et ouvre une bulle.
// Positions : israel-timeline.json, construit par tools/build-israel-timeline.mjs à partir des lieux déjà vérifiés.
import { eraColor as baseEraColor } from './era-timeline.js';

// WCAG contrast for compact mobile labels; preserve the historical era color.
const luminance = color => {
  const [r,g,b] = color.slice(1).match(/../g).map(x => parseInt(x,16)/255).map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4);
  return .2126*r + .7152*g + .0722*b;
};
const eraColor = era => {
  const { c } = baseEraColor(era), l = luminance(c), dark = '#101426', dl = luminance(dark);
  return {c, ink: (l+.05)/(dl+.05) >= 1.05/(l+.05) ? dark : '#fff'};
};

const LANG = (document.documentElement.lang || 'he').slice(0, 2);
const L = {
  he: { exam: 'למבחן', examOnly: 'תאריכי מפתח למבחן בלבד', examEmpty: 'אין תאריכי מפתח בתקופה זו', empty: 'אין עדיין אירוע מתוארך בקורס לתקופה הזו', quakes: 'רעידות אדמה', kg: 'מסע בני ישראל במפות', battles: 'קרבות', more: 'לפרטים נוספים', src: 'מקור', title: 'ציר הזמן', hide: 'הסתרת ציר הזמן', show: 'ציר הזמן', prev: 'האירוע הקודם', next: 'האירוע הבא', tradition: 'מסורת', d3: '🏛️ בתלת-ממד', tour: '🧭 פתיחת סיור', where: 'מיקום', bce: 'לפנה״ס', ce: 'לסה״נ', c: 'כ-' },
  fr: { exam: 'Examen', examOnly: 'Dates prioritaires pour l’examen uniquement', examEmpty: 'Aucune date prioritaire dans cette période', empty: 'Pas encore d’événement daté dans le cours pour cette période', quakes: 'Tremblements de terre', kg: 'Le voyage des Hébreux en cartes', battles: 'Batailles', more: 'En savoir plus', src: 'Source', title: 'Frise du temps', hide: 'Masquer la frise', show: 'Frise du temps', prev: 'Événement précédent', next: 'Événement suivant', tradition: 'Tradition', d3: '🏛️ En 3D', tour: '🧭 Ouvrir la sortie', where: 'Position', bce: 'av. J.‑C.', ce: 'apr. J.‑C.', c: 'vers ' },
  en: { exam: 'Exam', examOnly: 'Exam priority dates only', examEmpty: 'No priority dates in this period', empty: 'No dated event from the course for this period yet', quakes: 'Earthquakes', kg: 'The Hebrews’ journey in maps', battles: 'Battles', more: 'More details', src: 'Source', title: 'Timeline', hide: 'Hide timeline', show: 'Timeline', prev: 'Previous event', next: 'Next event', tradition: 'Tradition', d3: '🏛️ In 3D', tour: '🧭 Open tour', where: 'Position', bce: 'BCE', ce: 'CE', c: 'c. ' },
  ru: { exam: 'Экзамен', examOnly: 'Только ключевые даты экзамена', examEmpty: 'Нет ключевых дат в этом периоде', empty: 'В курсе пока нет датированных событий этого периода', quakes: 'Землетрясения', kg: 'Путь евреев на картах', battles: 'Сражения', more: 'Подробнее', src: 'Источник', title: 'Лента времени', hide: 'Скрыть ленту', show: 'Лента времени', prev: 'Предыдущее событие', next: 'Следующее событие', tradition: 'Предание', d3: '🏛️ В 3D', tour: '🧭 Открыть маршрут', where: 'Место', bce: 'до н. э.', ce: 'н. э.', c: 'ок. ' },
}[LANG] || {};
const ERA = {
  he: { hasmonean: 'החשמונאים', canaanite: 'כנען', iron: 'ימי המקרא', persian: 'פרס', hellenistic: 'יוון', herodian: 'הורדוס', roman: 'רומא', byzantine: 'ביזנטיון', early_islamic: 'האסלאם הקדום', crusader: 'הצלבנים', mamluk: 'האיובים והממלוכים', ottoman: 'העות׳מאנים', mandate: 'המנדט', israel: 'מדינת ישראל' },
  fr: { hasmonean: 'Hasmonéens', canaanite: 'Canaan', iron: 'Époque biblique', persian: 'Perses', hellenistic: 'Grecs', herodian: 'Hérode', roman: 'Rome', byzantine: 'Byzance', early_islamic: 'Premiers temps de l’islam', crusader: 'Croisés', mamluk: 'Ayyoubides et Mamelouks', ottoman: 'Ottomans', mandate: 'Mandat', israel: 'État d’Israël' },
  en: { hasmonean: 'Hasmoneans', canaanite: 'Canaan', iron: 'Biblical period', persian: 'Persia', hellenistic: 'Greeks', herodian: 'Herod', roman: 'Rome', byzantine: 'Byzantium', early_islamic: 'Early Islam', crusader: 'Crusaders', mamluk: 'Ayyubids and Mamluks', ottoman: 'Ottomans', mandate: 'Mandate', israel: 'State of Israel' },
  ru: { hasmonean: 'Хасмонеи', canaanite: 'Ханаан', iron: 'Библейская эпоха', persian: 'Персия', hellenistic: 'Греки', herodian: 'Ирод', roman: 'Рим', byzantine: 'Византия', early_islamic: 'Ранний ислам', crusader: 'Крестоносцы', mamluk: 'Айюбиды и мамлюки', ottoman: 'Османы', mandate: 'Мандат', israel: 'Государство Израиль' },
}[LANG] || {};
const tx = o => (o && (o[LANG] || o.he)) || '';
// Frise à 3 étages : grandes ères (en bas) → époques → événements (en haut).
const BIG = [
  { eras: ['canaanite', 'iron'], name: { he: 'ימי המקרא', fr: 'Temps bibliques', en: 'Biblical times', ru: 'Библейские времена' } },
  { eras: ['persian', 'hellenistic', 'hasmonean', 'herodian'], name: { he: 'בית שני', fr: 'Second Temple', en: 'Second Temple', ru: 'Второй Храм' } },
  { eras: ['roman', 'byzantine'], name: { he: 'רומא וביזנטיון', fr: 'Rome et Byzance', en: 'Rome and Byzantium', ru: 'Рим и Византия' } },
  { eras: ['early_islamic', 'crusader', 'mamluk'], name: { he: 'אסלאם וצלבנים', fr: 'Islam et croisades', en: 'Islam and Crusades', ru: 'Ислам и крестоносцы' } },
  { eras: ['ottoman', 'mandate', 'israel'], name: { he: 'העות׳מאנים ועד היום', fr: 'Des Ottomans à aujourd’hui', en: 'Ottomans to today', ru: 'От османов до наших дней' } }];
// icône « sismographe » des tremblements de terre (dessinée, pas un émoji : identique sur tous les téléphones)
const QK = '<svg class="qk" viewBox="0 0 26 14" aria-hidden="true"><path d="M1 7h5l2-6 3 12 3-10 2 7 2-3h7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const bigOf = era => Math.max(0, BIG.findIndex(b => b.eras.includes(era)));
// « אסלאם וצלבנים » découpé par dynastie, d'après le tableau du cours (שיעור 32–33, ד״ר אייל מירון)
const SUBS = [
  { k: 'conquest', era: 'early_islamic', to: 661, y: '634–661', he: 'הכיבוש המוסלמי', fr: 'Conquête musulmane', en: 'Muslim conquest', ru: 'Мусульманское завоевание' },
  { k: 'umayyad', era: 'early_islamic', to: 750, y: '661–750', cap: { he: 'דמשק', fr: 'Damas', en: 'Damascus', ru: 'Дамаск' }, he: 'אומיים', fr: 'Omeyyades', en: 'Umayyads', ru: 'Омейяды' },
  { k: 'abbasid', era: 'early_islamic', to: 969, y: '750–969', cap: { he: 'בגדד', fr: 'Bagdad', en: 'Baghdad', ru: 'Багдад' }, he: 'עבאסים', fr: 'Abbassides', en: 'Abbasids', ru: 'Аббасиды' },
  { k: 'fatimid', era: 'early_islamic', to: 1071, y: '969–1071', cap: { he: 'קהיר', fr: 'Le Caire', en: 'Cairo', ru: 'Каир' }, he: 'פאטימים', fr: 'Fatimides', en: 'Fatimids', ru: 'Фатимиды' },
  { k: 'seljuk', era: 'early_islamic', to: 1099, y: '1071–1098', cap: { he: 'איספהאן', fr: 'Ispahan', en: 'Isfahan', ru: 'Исфахан' }, he: 'סלג׳וקים', fr: 'Seldjoukides', en: 'Seljuks', ru: 'Сельджуки' },
  { k: 'crusader1', era: 'crusader', to: 1187, y: '1099–1187', cap: { he: 'ירושלים', fr: 'Jérusalem', en: 'Jerusalem', ru: 'Иерусалим' }, he: 'צלבנים I', fr: 'Croisés I', en: 'Crusaders I', ru: 'Крестоносцы I' },
  { k: 'ayyubid', era: 'mamluk', to: 1260, y: '1187–1260', cap: { he: 'קהיר', fr: 'Le Caire', en: 'Cairo', ru: 'Каир' }, he: 'איובים', fr: 'Ayyoubides', en: 'Ayyubids', ru: 'Айюбиды' },
  { k: 'crusader2', era: 'crusader', to: 1292, y: '1191–1291', cap: { he: 'עכו', fr: 'Acre', en: 'Acre', ru: 'Акко' }, he: 'צלבנים II', fr: 'Croisés II', en: 'Crusaders II', ru: 'Крестоносцы II' },
  { k: 'mamluk', era: 'mamluk', to: 1518, y: '1260–1516/17', cap: { he: 'קהיר', fr: 'Le Caire', en: 'Cairo', ru: 'Каир' }, he: 'ממלוכים', fr: 'Mamelouks', en: 'Mamluks', ru: 'Мамлюки' }];
const subOf = e => (SUBS.find(x => x.era === e.era && e.year < x.to) || SUBS.filter(x => x.era === e.era).pop()).k;
const keyOf = e => bigOf(e.era) === 3 ? subOf(e) : e.era;
const keyBig = k => { const x = SUBS.find(s => s.k === k); return x ? 3 : bigOf(k); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// références « 4.1–83 », « 15.331–341 » : gardées de gauche à droite dans un texte hébreu
const num = h => h.replace(/\d+(?:[.:]\d+)*(?:[–-]\d+(?:[.:]\d+)*)?/g, m => /[.:–-]/.test(m) ? `<bdi dir="ltr">${m}</bdi>` : m);
export const yearLabel = e => e.label ? tx(e.label) : (e.circa ? L.c : '') + (e.year < 0 ? `${-e.year} ${L.bce}` : e.year < 1000 ? `${e.year} ${L.ce}` : String(e.year));

const CSS = `
.itl{position:fixed;z-index:950;inset-inline:0;bottom:0;padding:6px 0 calc(8px + env(safe-area-inset-bottom,0px));background:linear-gradient(#0b123000,#0b1230f2 30%);display:flex;align-items:flex-end;gap:6px}
.itl[hidden]{display:none}
body.list-view .itl,body.itl-sheet .itl{display:none}
.itl .nav{flex:none;width:40px;height:52px;margin-bottom:16px;border-radius:13px;border:1px solid #ffffff40;background:#1d2a56;color:#fff;font-size:26px;font-weight:900;line-height:1}
.itl .nav:first-child{margin-inline-start:8px}
.itl .strip{flex:1;min-width:0;display:flex;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity;padding:16px 4px 2px}
.itl .strip::-webkit-scrollbar{display:none}
.itl .ev{all:unset;box-sizing:border-box;flex:none;width:118px;display:flex;flex-direction:column;cursor:pointer;scroll-snap-align:center;position:relative;-webkit-tap-highlight-color:transparent}
.itl .era{height:14px;font-size:10.5px;font-weight:900;color:var(--c);white-space:nowrap;overflow:visible;padding-inline-start:4px;margin-bottom:2px}
.itl .bar{height:52px;padding:5px 8px;background:var(--c);color:var(--ink);border-inline-end:2px solid #0b1230;display:flex;flex-direction:column;justify-content:center;overflow:hidden;transition:transform .15s,box-shadow .15s}
.itl .bar b{font-size:12.5px;font-weight:900;line-height:1.15;display:flex;align-items:baseline;gap:4px;min-width:0}.itl .event-date{min-width:0;overflow-wrap:normal;white-space:normal}.itl .priority-star{flex:none;font-size:15px;line-height:1}.itl .ev.essential .bar{box-shadow:inset 0 4px 0 #ffe277}.itl .ev.essential .priority-star{background:#382800;color:#ffe277;border-radius:4px;padding:1px 3px}.itl .ev.essential[aria-pressed=true] .bar{box-shadow:inset 0 4px 0 #ffe277,0 0 0 3px #fff,0 8px 18px #000a}
.itl .bar .event-title{font-size:11px;font-weight:800;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.itl .ev:first-child .bar{border-start-start-radius:12px;border-end-start-radius:12px}
.itl .ev:last-child .bar{border-start-end-radius:12px;border-end-end-radius:12px;border-inline-end:0}
.itl .ev.trad .bar{background-image:repeating-linear-gradient(135deg,#0b123059 0 5px,transparent 5px 10px);background-size:100% 6px;background-repeat:no-repeat;background-position:bottom}
@media(min-width:900px){.itl .ev{width:150px}.itl .bar{height:60px}.itl .bar b{font-size:14.5px}.itl .bar .event-title{font-size:12.5px}.itl .era{font-size:12px;height:16px}}
.itl .ev[aria-pressed=true] .bar{transform:translateY(-6px);box-shadow:0 0 0 3px #fff,0 8px 18px #000a;border-radius:10px;z-index:1;position:relative}
.itl .ev[aria-pressed=true]::before{content:"";position:absolute;top:-6px;left:50%;transform:translateX(-50%);border:7px solid transparent;border-top-color:#fff;z-index:2}
.itl .ev:focus-visible .bar{outline:3px solid #fff;outline-offset:2px}
.itl .ev.off{display:none}
.itl .nav.bt{width:auto;padding:0 9px;font-size:13px;font-weight:900}.itl .nav.bt[aria-pressed=true]{background:#c8333a;border-color:#fff}
.itl-pop details{margin:4px 0 6px}.itl-pop summary{cursor:pointer;font-weight:900;font-size:13px;color:#2a4fa8}.itl-pop details p{margin:6px 0 0}
.itl-pop .src{display:block;font-size:12px;margin:2px 0 6px;opacity:.85}
.itl{flex-wrap:wrap}
.itl .lv{flex:0 0 100%;display:flex;gap:4px;padding:0 8px;box-sizing:border-box}
.itl .lv.per{gap:6px;align-items:center;padding-top:4px}
.itl .lv.per .itl-chips{flex:1 1 0;width:0;min-width:0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.itl .lv.per .itl-chips::-webkit-scrollbar{display:none}
.itl .lv.per .tools{flex:none;display:flex;gap:3px}.itl .lv.per .tools .nav{width:31px;height:32px;margin:0;font-size:14px;padding:0;border-radius:9px}
.itl .lv.per .itl-chips button{all:unset;flex:none;cursor:pointer;padding:5px 12px;border-radius:999px;font-size:12.5px;font-weight:900;background:color-mix(in srgb,var(--c) 30%,#121b3f);color:#fff;border:1px solid color-mix(in srgb,var(--c) 70%,transparent)}
.itl .lv.per .itl-chips button i{display:block;font-style:normal;font-size:9.5px;font-weight:800;opacity:.85;line-height:1.1}
.itl .lv.per .itl-chips button.none{opacity:.55;border-style:dashed}
.itl .ev-empty{align-self:center;padding:10px 14px;font-size:12.5px;font-weight:800;color:#c9d1ee;white-space:normal}
.itl .ev-empty[hidden]{display:none}
.itl .lv.per .itl-chips button[aria-pressed=true]{background:var(--c);color:var(--ink);box-shadow:0 0 0 2px #fff}
.itl .lv.per .itl-chips.swap{animation:itlswap .35s ease-out}@keyframes itlswap{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.itl .lv.big{padding-top:5px}
.itl .lv.big button{all:unset;box-sizing:border-box;flex:1 1 0;min-width:0;cursor:pointer;text-align:center;padding:6px 3px;border-radius:10px;font-size:11px;font-weight:900;line-height:1.15;color:#f3f5ff;background:linear-gradient(90deg,color-mix(in srgb,var(--a) 35%,#141d3d),color-mix(in srgb,var(--b) 35%,#141d3d));border-top:3px solid var(--a);transition:box-shadow .2s}
[dir=rtl] .itl .lv.big button{background:linear-gradient(270deg,color-mix(in srgb,var(--a) 35%,#141d3d),color-mix(in srgb,var(--b) 35%,#141d3d))}
.itl .lv.big button[aria-pressed=true]{background:linear-gradient(120deg,color-mix(in srgb,var(--a) 48%,#0b1230),color-mix(in srgb,var(--b) 48%,#0b1230));box-shadow:0 0 0 2px #fff}
.itl .lv button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.itl .lv.per .tools #itlExam{width:auto;padding:0 8px;white-space:nowrap;color:#ffe277;font-size:12px;border-color:#ffe27788;background:#3a2d13}
.itl .lv.per .tools #itlExam[aria-pressed=true]{background:#ffe277;color:#342400;border-color:#fff}
.itl .ev .era{display:none}.itl .strip{padding-top:8px}
@media(max-width:600px){
  .itl{gap:4px;padding-top:3px;background:#0b1230f5}
  .itl .strip{padding:5px 2px 3px;align-items:stretch}
  .itl .nav{width:44px;height:46px;margin-bottom:12px}
  .itl .nav:first-child{margin-inline-start:5px}
  .itl .ev{width:146px}
  .itl .bar{height:72px;padding:7px 8px;box-sizing:border-box}
  .itl .bar b{font-size:13px;line-height:1.15}
  .itl .bar .event-title{font-size:12px;line-height:1.15}
  .itl .lv{padding-inline:6px}
  .itl .lv.per{flex-wrap:wrap;gap:4px;padding-top:1px}
  .itl .lv.per .itl-chips{flex:0 0 100%;width:100%;min-width:0;padding:3px 2px;box-sizing:border-box}
  .itl .lv.per .itl-chips button{min-height:32px;padding:5px 10px;box-sizing:border-box;font-size:12px}
  .itl .lv.per .tools{flex:1 1 100%;justify-content:space-between;gap:4px}
  .itl .lv.per .tools .nav{width:44px;height:44px;border-radius:10px}
  .itl .lv.per .tools #itlExam{min-width:76px;flex:1;max-width:150px;font-size:13px}
  .itl .lv.big{padding-top:1px;gap:3px}
  .itl .lv.big button{min-height:44px;font-size:10.5px;padding:4px 2px;overflow-wrap:normal}
}
@media (prefers-reduced-motion:reduce){.itl .lv.per .itl-chips.swap{animation:none}}
.itl .nav.hide{width:30px;font-size:15px;background:#0b1230;margin-inline-end:8px}
.itl-open{position:fixed;z-index:950;inset-inline-start:72px;bottom:calc(20px + env(safe-area-inset-bottom,0px));border:1px solid #ffffff40;background:#0b1230e6;color:#fff;border-radius:999px;padding:9px 14px;font-size:13px;font-weight:900}
body.list-view .itl-open,body.itl-sheet .itl-open{display:none}
body.itl-on .map-fab{bottom:calc(var(--itl-h,0px) + 12px + var(--safe-b,0px))}
body.itl-on .count-pill{bottom:calc(var(--itl-h,0px) + 16px + var(--safe-b,0px))}
body.itl-on .leaflet-bottom{bottom:var(--itl-h,0px)}
.qk{display:inline-block;width:1.45em;height:.8em;vertical-align:-1px;margin-inline-end:3px;color:#ff6b4a;filter:drop-shadow(0 0 1px #fff)}
.itl .nav .qk{width:22px;height:13px;margin:0;color:#ffb199;filter:none}.itl .nav[aria-pressed=true] .qk{color:#fff}
.itl-pulse.quake{position:relative;background:#ff6b4a;animation:none}
.itl-pulse.quake::before,.itl-pulse.quake::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:3px solid #ff6b4a;animation:itlq 1.8s ease-out infinite}
.itl-pulse.quake::after{animation-delay:.9s}
@keyframes itlq{from{transform:scale(1);opacity:.9}to{transform:scale(3.2);opacity:0}}
@media (prefers-reduced-motion:reduce){.itl-pulse.quake::before,.itl-pulse.quake::after{animation:none}}
.itl-pulse{width:22px;height:22px;border-radius:50%;background:var(--c);border:3px solid #fff;box-shadow:0 0 0 0 var(--c);animation:itlp 1.6s infinite}
@keyframes itlp{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--c) 70%,transparent)}100%{box-shadow:0 0 0 22px transparent}}
.itl-pop .leaflet-popup-content{margin:12px 14px;min-width:200px;max-width:260px;direction:${LANG === 'he' ? 'rtl' : 'ltr'};text-align:start}
.itl-pop h3{margin:2px 0 4px;font-size:16px;line-height:1.25}.itl-pop .y{display:inline-block;font-size:12px;font-weight:900;padding:3px 9px;border-radius:999px;background:var(--c);color:var(--ink)}
.itl-pop .exam-badge{display:inline-block;margin-inline-start:6px;padding:3px 8px;border:1px solid #c28b00;border-radius:999px;background:#fff0b5;color:#4a3200;font-size:11.5px;font-weight:900}.itl-pop .tr{display:inline-block;margin-inline-start:6px;font-size:11.5px;font-weight:900;padding:3px 8px;border-radius:999px;background:#5a3b00;color:#ffd98a}
.itl-pop p{margin:6px 0;font-size:13.5px;line-height:1.5}.itl-pop .acts{display:flex;gap:6px;flex-wrap:wrap}
.itl-pop .acts a,.itl-pop .acts button{font:inherit;font-size:13px;font-weight:900;border-radius:10px;padding:6px 10px;border:0;background:#1d2a56;color:#fff;text-decoration:none;cursor:pointer}
.itl-pop small{display:block;margin-top:6px;font-size:11px;opacity:.7}
`;

function waitMap() { return new Promise(r => { const t = setInterval(() => { if (window.MDMap && window.L) { clearInterval(t); r(window.MDMap); } }, 100); }); }

async function start() {
  const [data, map] = await Promise.all([fetch('israel-timeline.json', { cache: 'no-cache' }).then(r => r.json()), waitMap()]);
  const E = data.events, Lf = window.L;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const bar = document.createElement('section'); bar.className = 'itl'; bar.id = 'itl'; bar.setAttribute('aria-label', L.title);
  let prevEra = null;
  bar.innerHTML = `<button type="button" class="nav" id="itlPrev" aria-label="${esc(L.prev)}">‹</button><div class="strip" id="itlStrip" role="group">` +
    E.map((e, i) => { const p = eraColor(e.era), first = e.era !== prevEra; prevEra = e.era;
      return `<button type="button" class="ev${e.kind === 'tradition' ? ' trad' : ''}${e.examPriority ? ' essential' : ''}" data-i="${i}" data-id="${esc(e.id)}" aria-pressed="false" aria-label="${esc(yearLabel(e) + ' · ' + tx(e.title) + (e.examPriority ? ' · ' + L.exam : ''))}" style="--c:${p.c};--ink:${p.ink}"><span class="era">${first ? esc(ERA[e.era] || '') : ''}</span><span class="bar"><b>${e.examPriority ? '<span class="priority-star" aria-hidden="true">★</span>' : ''}<span class="event-date">${e.battle ? '⚔️ ' : ''}${e.quake ? QK : ''}${esc(yearLabel(e))}</span></b><span class="event-title">${esc(tx(e.title))}</span></span></button>`; }).join('') +
    `</div><button type="button" class="nav" id="itlNext" aria-label="${esc(L.next)}">›</button><button type="button" class="nav bt" id="itlExam" aria-pressed="false" title="${esc(L.examOnly)}" aria-label="${esc(L.examOnly)}">★ ${esc(L.exam)}</button><button type="button" class="nav bt" id="itlKg" title="${esc(L.kg)}" aria-label="${esc(L.kg)}">🗺️</button><button type="button" class="nav bt" id="itlQuakes" aria-pressed="false" title="${esc(L.quakes)}" aria-label="${esc(L.quakes)}">${QK}</button><button type="button" class="nav bt" id="itlBattles" aria-pressed="false" title="${esc(L.battles)}">⚔️</button><button type="button" class="nav hide" id="itlHide" aria-label="${esc(L.hide)}" title="${esc(L.hide)}">✕</button>` +
    `<div class="lv per"><div class="itl-chips" id="itlPer" role="group" aria-label="${esc(L.title)}"></div><span class="tools" id="itlTools"></span></div><div class="lv big" id="itlBig" role="group"></div>`;
  document.body.appendChild(bar);
  ['itlExam', 'itlKg', 'itlQuakes', 'itlBattles', 'itlHide'].forEach(id => bar.querySelector('#itlTools').appendChild(bar.querySelector('#' + id))); // outils sur la ligne des époques : plus de place pour les événements
  const openBtn = document.createElement('button'); openBtn.type = 'button'; openBtn.className = 'itl-open'; openBtn.textContent = '⏳ ' + L.show; openBtn.hidden = true; document.body.appendChild(openBtn);
  const $ = id => document.getElementById(id), strip = $('itlStrip');
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  // place libre : boutons de la carte remontés au-dessus de la frise ; frise masquée quand la fiche d'un סיור est ouverte
  const sync = () => {
    const sheet = $('sheet'), sheetOpen = !!(sheet && (sheet.classList.contains('peek') || sheet.classList.contains('full')));
    document.body.classList.toggle('itl-sheet', sheetOpen);
    const on = !bar.hidden && !sheetOpen && !document.body.classList.contains('list-view');
    document.body.classList.toggle('itl-on', on);
    document.documentElement.style.setProperty('--itl-h', on ? bar.offsetHeight + 'px' : '0px');
  };
  const show = v => { bar.hidden = !v; openBtn.hidden = v; store.set('mdl_itl', v ? '1' : '0'); sync(); };
  if ($('sheet')) new MutationObserver(sync).observe($('sheet'), { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', sync);
  $('itlHide').onclick = () => show(false); openBtn.onclick = () => show(true);
  show(store.get('mdl_itl') !== '0');

  const layer = Lf.layerGroup().addTo(map);
  let cur = -1, selEra = keyOf(E[0]), battleOnly = false, quakeOnly = false, examOnly = false;
  const secondaryActive = () => cur >= 0 && E[cur].timelineSecondary;
  const vis = i => (!examOnly || E[i].examPriority) && (!battleOnly || E[i].battle) && (!quakeOnly || E[i].quake) &&
    (battleOnly || quakeOnly || (secondaryActive() ? E[i].id !== 'scythopolis_founded' : !E[i].timelineSecondary));
  // les 3 étages : grande ère → époque → événements de l'époque
  function levels(swap) {
    const bi = keyBig(selEra), eras = bi === 3 ? SUBS.map(x => x.k) : BIG[bi].eras.filter(k => E.some(e => e.era === k));
    $('itlBig').innerHTML = BIG.map((b, k) => { const a = eraColor(b.eras[0]), z = eraColor(b.eras[b.eras.length - 1]); return `<button type="button" data-b="${k}" aria-pressed="${k === bi}" style="--a:${a.c};--b:${z.c};--ink:${a.ink}">${esc(tx(b.name))}</button>`; }).join('');
    const per = $('itlPer'); per.innerHTML = eras.map(k => { const sb = SUBS.find(x => x.k === k), c = eraColor(sb ? sb.era : k), n = E.filter((e, j) => keyOf(e) === k && vis(j)).length;
      return `<button type="button" data-e="${k}" aria-pressed="${k === selEra}" class="${n ? '' : 'none'}" style="--c:${c.c};--ink:${c.ink}"${sb ? ` title="${esc(tx(sb) + ' · ' + sb.y + (sb.cap ? ' · ' + tx(sb.cap) : ''))}"` : ''}>${esc(sb ? tx(sb) : (ERA[k] || k))} <small>${n}</small>${sb ? `<i>${esc(sb.y)}${sb.cap ? ' · ' + esc(tx(sb.cap)) : ''}</i>` : ''}</button>`; }).join('');
    const activeChip = per.querySelector('[aria-pressed=true]'); if (activeChip) activeChip.scrollIntoView({block:'nearest', inline:'nearest'});
    if (swap && !matchMedia('(prefers-reduced-motion: reduce)').matches) { per.classList.remove('swap'); void per.offsetWidth; per.classList.add('swap'); }
    strip.querySelectorAll('.ev').forEach((b, k) => b.classList.toggle('off', keyOf(E[k]) !== selEra || !vis(k)));
    let em = strip.querySelector('.ev-empty'); if (!em) { em = document.createElement('span'); em.className = 'ev-empty'; strip.appendChild(em); }
    em.textContent = E.some((e, k) => keyOf(e) === selEra && vis(k)) ? '' : (examOnly ? L.examEmpty : L.empty); em.hidden = !em.textContent;
    strip.scrollLeft = 0; const on = strip.querySelector('.ev[aria-pressed=true]:not(.off)'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
    sync();
  }
  $('itlBig').addEventListener('click', ev => { const b = ev.target.closest('[data-b]'); if (!b) return; const first = E.find(e => bigOf(e.era) === +b.dataset.b), k = first && keyOf(first); if (k && k !== selEra) { selEra = k; levels(true); } });
  $('itlPer').addEventListener('click', ev => { const b = ev.target.closest('[data-e]'); if (b && b.dataset.e !== selEra) { selEra = b.dataset.e; levels(); } });
  function select(i, fly = true) {
    if (i < 0 || i >= E.length) return; const hadSecondary = secondaryActive(); cur = i; const e = E[i], p = eraColor(e.era);
    if (keyOf(e) !== selEra) { const sw = bigOf(e.era) !== keyBig(selEra); selEra = keyOf(e); levels(sw); }
    else if (hadSecondary !== secondaryActive()) levels();
    strip.querySelectorAll('.ev').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    const btn = strip.querySelector(`[data-i="${i}"]`); if (btn) btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    layer.clearLayers();
    const ll = [e.lat, e.lon], zoom = e.at.startsWith('j3d:') ? 16 : 13;
    Lf.marker(ll, { icon: Lf.divIcon({ className: '', html: `<div class="itl-pulse${e.quake ? ' quake' : ''}" style="--c:${p.c}"></div>`, iconSize: [22, 22], iconAnchor: [11, 11] }), keyboard: false }).addTo(layer);
    const tour = e.at.startsWith('stop:') ? e.at.split(':')[1] : null;
    const html = `<div style="--c:${p.c};--ink:${p.ink}"><span class="y">${esc(yearLabel(e))}</span>${e.examPriority ? `<span class="exam-badge">★ ${esc(L.exam)}</span>` : ''}${e.kind === 'tradition' ? `<span class="tr">${esc(L.tradition)}</span>` : ''}<h3>${e.battle ? '⚔️ ' : ''}${e.quake ? QK + ' ' : ''}${esc(tx(e.title))}</h3><p>${esc(tx(e.text))}</p>${e.more ? `<details><summary>${esc(L.more)}</summary><p>${num(esc(tx(e.more)))}</p></details>` : ''}${e.src ? `<span class="src">📜 ${esc(L.src)}: ${num(esc(tx(e.src)))}</span>` : ''}
      <div class="acts">${e.link ? `<a href="${esc(e.link)}">${esc(L.d3)}</a>` : ''}${tour && window.MDOpenTour ? `<button type="button" data-tour="${esc(tour)}">${esc(L.tour)} ${esc(tour)}</button>` : ''}</div>
      <small>${esc(L.where)} : ${e.qid ? `<a href="https://www.wikidata.org/wiki/${esc(e.qid)}" target="_blank" rel="noopener">Wikidata ${esc(e.qid)}</a>` : esc(e.from)}</small></div>`;
    const pop = Lf.popup({ className: 'itl-pop', maxHeight: Math.round(innerHeight * 0.45), autoPanPaddingTopLeft: [12, (document.getElementById('top')?.offsetHeight || 120) + 10], autoPanPaddingBottomRight: [12, (bar.hidden ? 0 : bar.offsetHeight) + 10], offset: [0, -8] }).setLatLng(ll).setContent(html);
    const openPop = () => { pop.openOn(map); const b = pop.getElement()?.querySelector('[data-tour]'); if (b) b.onclick = () => { map.closePopup(); window.MDOpenTour(b.dataset.tour); }; };
    if (fly) { map.once('moveend', openPop); map.flyTo(ll, zoom, { duration: 1.1 }); } else openPop();
    const u = new URL(location.href); u.searchParams.set('event', e.id); history.replaceState(history.state, '', u);
  }
  strip.addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (b) select(Number(b.dataset.i)); });
  const step = d => { let i = cur < 0 ? (d > 0 ? -1 : E.length) : cur; do { i += d; } while (i >= 0 && i < E.length && !vis(i)); if (i >= 0 && i < E.length) select(i); };
  $('itlPrev').onclick = () => step(-1); $('itlNext').onclick = () => step(1);
  $('itlKg').onclick = () => { if (!window.MDKingdoms) return; const y = cur >= 0 ? E[cur].year : null; const o = y != null && y < -500 ? { year: y } : {}; if (window.MDKingdomsMap) MDKingdomsMap.toggle(o); else MDKingdoms.open(o); };
  $('itlExam').onclick = () => {
    examOnly = !examOnly; quakeOnly = false; battleOnly = false;
    $('itlExam').setAttribute('aria-pressed', String(examOnly));
    $('itlQuakes').setAttribute('aria-pressed', 'false'); $('itlBattles').setAttribute('aria-pressed', 'false');
    if (examOnly && cur >= 0 && !E[cur].examPriority) { cur = -1; layer.clearLayers(); map.closePopup(); strip.querySelectorAll('.ev[aria-pressed=true]').forEach(b => b.setAttribute('aria-pressed','false')); }
    levels();
  };
  $('itlQuakes').onclick = () => {
    examOnly = false; $('itlExam').setAttribute('aria-pressed', 'false');
    quakeOnly = !quakeOnly; battleOnly = false; $('itlQuakes').setAttribute('aria-pressed', String(quakeOnly)); $('itlBattles').setAttribute('aria-pressed', 'false');
    if (quakeOnly && !E.some((e, k) => keyOf(e) === selEra && vis(k))) { const k = E.findIndex((e, j) => vis(j)); if (k >= 0) { selEra = keyOf(E[k]); } }
    levels(true);
    if (cur >= 0 && !vis(cur)) step(1);
  };
  $('itlBattles').onclick = () => {
    examOnly = false; $('itlExam').setAttribute('aria-pressed', 'false');
    battleOnly = !battleOnly; quakeOnly = false; $('itlBattles').setAttribute('aria-pressed', String(battleOnly)); $('itlQuakes').setAttribute('aria-pressed', 'false');
    levels();
    if (cur >= 0 && !vis(cur)) step(1);
  };
  levels();
  const want = new URLSearchParams(location.search).get('event'), wi = E.findIndex(e => e.id === want);
  if (wi >= 0) { show(true); setTimeout(() => select(wi), 600); }
  window.MDTimeline = { keyOf, get examOnly() { return examOnly; }, get quakeOnly() { return quakeOnly; }, events: E, select, bigOf, get era() { return selEra; }, get current() { return cur; }, get battleOnly() { return battleOnly; } };
}
start().catch(e => console.error('frise', e));
