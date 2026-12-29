// Moreh Derech NEXT — carte d'Israël : frise du temps horizontale des événements.
// Chaque événement est un bloc de la couleur de son époque (mêmes couleurs que Jérusalem 3D et les sites 3D),
// avec l'année et le titre écrits dedans. Le toucher fait voler la carte jusqu'au lieu exact et ouvre une bulle.
// Positions : israel-timeline.json, construit par tools/build-israel-timeline.mjs à partir des lieux déjà vérifiés.
import { eraColor } from './era-timeline.js';

const LANG = (document.documentElement.lang || 'he').slice(0, 2);
const L = {
  he: { empty: 'אין עדיין אירוע מתוארך בקורס לתקופה הזו', quakes: 'רעידות אדמה', kg: 'מסע בני ישראל במפות', battles: 'קרבות', more: 'לפרטים נוספים', src: 'מקור', title: 'ציר הזמן', hide: 'הסתרת ציר הזמן', show: 'ציר הזמן', prev: 'האירוע הקודם', next: 'האירוע הבא', tradition: 'מסורת', d3: '🏛️ בתלת-ממד', tour: '🧭 פתיחת סיור', where: 'מיקום', bce: 'לפנה״ס', ce: 'לסה״נ', c: 'כ-' },
  fr: { empty: 'Pas encore d’événement daté dans le cours pour cette période', quakes: 'Tremblements de terre', kg: 'Le voyage des Hébreux en cartes', battles: 'Batailles', more: 'En savoir plus', src: 'Source', title: 'Frise du temps', hide: 'Masquer la frise', show: 'Frise du temps', prev: 'Événement précédent', next: 'Événement suivant', tradition: 'Tradition', d3: '🏛️ En 3D', tour: '🧭 Ouvrir la sortie', where: 'Position', bce: 'av. J.-C.', ce: 'apr. J.-C.', c: 'vers ' },
  en: { empty: 'No dated event from the course for this period yet', quakes: 'Earthquakes', kg: 'The Hebrews’ journey in maps', battles: 'Battles', more: 'More details', src: 'Source', title: 'Timeline', hide: 'Hide timeline', show: 'Timeline', prev: 'Previous event', next: 'Next event', tradition: 'Tradition', d3: '🏛️ In 3D', tour: '🧭 Open tour', where: 'Position', bce: 'BCE', ce: 'CE', c: 'c. ' },
  ru: { empty: 'В курсе пока нет датированных событий этого периода', quakes: 'Землетрясения', kg: 'Путь евреев на картах', battles: 'Сражения', more: 'Подробнее', src: 'Источник', title: 'Лента времени', hide: 'Скрыть ленту', show: 'Лента времени', prev: 'Предыдущее событие', next: 'Следующее событие', tradition: 'Предание', d3: '🏛️ В 3D', tour: '🧭 Открыть маршрут', where: 'Место', bce: 'до н. э.', ce: 'н. э.', c: 'ок. ' },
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
  { k: 'conquest', era: 'early_islamic', to: 661, y: '638–661', he: 'הכיבוש המוסלמי', fr: 'Conquête musulmane', en: 'Muslim conquest', ru: 'Мусульманское завоевание' },
  { k: 'umayyad', era: 'early_islamic', to: 750, y: '661–750', cap: { he: 'דמשק', fr: 'Damas', en: 'Damascus', ru: 'Дамаск' }, he: 'אומיים', fr: 'Omeyyades', en: 'Umayyads', ru: 'Омейяды' },
  { k: 'abbasid', era: 'early_islamic', to: 969, y: '750–969', cap: { he: 'בגדד', fr: 'Bagdad', en: 'Baghdad', ru: 'Багдад' }, he: 'עבאסים', fr: 'Abbassides', en: 'Abbasids', ru: 'Аббасиды' },
  { k: 'fatimid', era: 'early_islamic', to: 1071, y: '969–1071', cap: { he: 'קהיר', fr: 'Le Caire', en: 'Cairo', ru: 'Каир' }, he: 'פאטימים', fr: 'Fatimides', en: 'Fatimids', ru: 'Фатимиды' },
  { k: 'seljuk', era: 'early_islamic', to: 1099, y: '1071–1098', cap: { he: 'איספהאן', fr: 'Ispahan', en: 'Isfahan', ru: 'Исфахан' }, he: 'סלג׳וקים', fr: 'Seldjoukides', en: 'Seljuks', ru: 'Сельджуки' },
  { k: 'crusader1', era: 'crusader', to: 1187, y: '1099–1187', cap: { he: 'ירושלים', fr: 'Jérusalem', en: 'Jerusalem', ru: 'Иерусалим' }, he: 'צלבנים I', fr: 'Croisés I', en: 'Crusaders I', ru: 'Крестоносцы I' },
  { k: 'ayyubid', era: 'mamluk', to: 1260, y: '1187–1260', cap: { he: 'קהיר', fr: 'Le Caire', en: 'Cairo', ru: 'Каир' }, he: 'איובים', fr: 'Ayyoubides', en: 'Ayyubids', ru: 'Айюбиды' },
  { k: 'crusader2', era: 'crusader', to: 1292, y: '1192–1291', cap: { he: 'עכו', fr: 'Acre', en: 'Acre', ru: 'Акко' }, he: 'צלבנים II', fr: 'Croisés II', en: 'Crusaders II', ru: 'Крестоносцы II' },
  { k: 'mamluk', era: 'mamluk', to: 1518, y: '1260–1516/17', cap: { he: 'קהיר', fr: 'Le Caire', en: 'Cairo', ru: 'Каир' }, he: 'ממלוכים', fr: 'Mamelouks', en: 'Mamluks', ru: 'Мамлюки' }];
const subOf = e => (SUBS.find(x => x.era === e.era && e.year < x.to) || SUBS.filter(x => x.era === e.era).pop()).k;
const keyOf = e => bigOf(e.era) === 3 ? subOf(e) : e.era;
const keyBig = k => { const x = SUBS.find(s => s.k === k); return x ? 3 : bigOf(k); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// références « 4.1–83 », « 15.331–341 » : gardées de gauche à droite dans un texte hébreu
const num = h => h.replace(/\d+(?:[.:]\d+)*(?:[–-]\d+(?:[.:]\d+)*)?/g, m => /[.:–-]/.test(m) ? `<bdi dir="ltr">${m}</bdi>` : m);
export const yearLabel = e => e.label ? tx(e.label) : (e.circa ? L.c : '') + (e.year < 0 ? `${-e.year} ${L.bce}` : e.year < 1000 ? `${e.year} ${L.ce}` : String(e.year));

// date courte d'une carte : « ימי תלמי השני (285–246 לפנה״ס) » → « 285–246 לפנה״ס »
const shortYear = e => { const y = yearLabel(e), m = y.match(/\(([^)]*\d[^)]*)\)/); return m ? m[1] : y.replace(/\s*\([^)]*\)/, ''); };
// étendue des événements affichés : « 332–167 לפנה״ס »
const spanOf = l => { if (!l.length) return ''; const a = l[0], z = l[l.length - 1]; if (l.length === 1 || a.year === z.year) return shortYear(a);
  const n = y => y < 0 ? `${-y} ${L.bce}` : y < 1000 ? `${y} ${L.ce}` : String(y);
  return a.year < 0 && z.year < 0 ? `${-a.year}–${-z.year} ${L.bce}` : a.year > 0 && (z.year < 1000 || a.year >= 1000) ? `${a.year}–${n(z.year)}` : `${n(a.year)} – ${n(z.year)}`; };

const CSS = `
.itl{position:fixed;z-index:950;inset-inline:0;bottom:0;box-sizing:border-box;padding:9px 0 calc(9px + env(safe-area-inset-bottom,0px));background:#0d1536;border-top:1px solid #ffffff24;border-radius:20px 20px 0 0;box-shadow:0 -10px 30px #0007;display:flex;flex-direction:column;gap:8px;color:#fff;--c:#8090b0}
.itl[hidden]{display:none}
body.list-view .itl,body.itl-sheet .itl{display:none}
.itl .hd{display:flex;align-items:center;gap:5px;padding:0 12px}
.itl .now{flex:1;min-width:0;line-height:1.15}
.itl .now b{display:block;font-size:15px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.itl .now span{display:block;font-size:11.5px;font-weight:700;color:#aebbe6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.itl .nav{all:unset;box-sizing:border-box;flex:none;width:34px;height:34px;border-radius:10px;background:#ffffff14;color:#fff;display:grid;place-items:center;font-size:15px;font-weight:900;line-height:1;cursor:pointer;-webkit-tap-highlight-color:transparent}
.itl .nav.ar{font-size:21px;background:#ffffff26}
.itl .nav:active{background:#ffffff38}
.itl .nav.bt[aria-pressed=true]{background:#fff;color:#0d1536}
.itl .nav.hide{background:none;color:#aebbe6}
.itl .tools{display:flex;gap:5px;margin-inline-start:3px}
@media(max-width:380px){.itl .hd,.itl .tools{gap:3px}.itl .nav{width:30px}}
.itl .strip{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity;scroll-padding:0 12px;padding:2px 12px}
.itl .strip::-webkit-scrollbar{display:none}
.itl .ev{all:unset;box-sizing:border-box;flex:none;width:152px;min-height:66px;padding:8px 13px 8px 9px;border-radius:13px;background:#1b2653;position:relative;overflow:hidden;cursor:pointer;scroll-snap-align:center;-webkit-tap-highlight-color:transparent;transition:background .15s,box-shadow .15s}
[dir=ltr] .itl .ev{padding:8px 9px 8px 13px}
.itl .ev::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;width:4px;background:var(--c)}
.itl .bar{display:flex;flex-direction:column;gap:3px}
.itl .bar b{font-size:12px;font-weight:900;line-height:1.2;color:color-mix(in srgb,var(--c) 58%,#fff);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.itl .bar>span{font-size:13px;font-weight:700;line-height:1.25;color:#fff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.itl .ev[aria-pressed=true]{background:color-mix(in srgb,var(--c) 34%,#1b2653);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--c) 65%,#fff)}
.itl .ev.off{display:none}
@media(min-width:900px){.itl .ev{width:190px}.itl .bar b{font-size:13px}.itl .bar>span{font-size:14px}}
.itl .ev-empty{align-self:center;padding:22px 4px;font-size:13px;font-weight:700;color:#aebbe6;white-space:normal}
.itl .ev-empty[hidden]{display:none}
.itl .itl-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:1px 12px}.itl .itl-chips::-webkit-scrollbar{display:none}
.itl .itl-chips button{all:unset;box-sizing:border-box;flex:none;cursor:pointer;min-height:32px;padding:5px 12px;border-radius:999px;font-size:13px;font-weight:800;line-height:1.2;color:#d5dcf6;border:1px solid #ffffff2e;-webkit-tap-highlight-color:transparent}
.itl .itl-chips button::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--c);margin-inline-end:6px;vertical-align:1px}
.itl .itl-chips button small{font-size:11px;font-weight:700;opacity:.65;margin-inline-start:2px}
.itl .itl-chips button i{display:block;font-style:normal;font-size:10.5px;font-weight:700;opacity:.75}
.itl .itl-chips button.none{border-style:dashed;color:#97a4d0}
.itl .itl-chips button[aria-pressed=true]{background:color-mix(in srgb,var(--c) 34%,#1b2653);border-color:color-mix(in srgb,var(--c) 65%,#fff);color:#fff}
.itl .itl-chips.swap{animation:itlswap .25s ease-out}@keyframes itlswap{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
.itl .big{display:flex;margin:0 12px;padding:3px;border-radius:13px;background:#ffffff12}
.itl .big button{all:unset;box-sizing:border-box;flex:1 1 0;min-width:0;min-height:38px;display:grid;place-items:center;cursor:pointer;text-align:center;padding:3px 2px;border-radius:10px;font-size:11.5px;font-weight:800;line-height:1.15;color:#b9c5ec;-webkit-tap-highlight-color:transparent}
.itl .big button[aria-pressed=true]{background:#fff;color:#0d1536}
.itl button:focus-visible{outline:3px solid #ffd878;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.itl .itl-chips.swap{animation:none}}
.itl-pop details{margin:4px 0 6px}.itl-pop summary{cursor:pointer;font-weight:900;font-size:13.5px;color:#9fc1ff}.itl-pop details p{margin:6px 0 0}
.itl-pop .src{display:block;font-size:12px;line-height:1.45;margin:2px 0 8px;color:#aebbe6}
.itl-pop .leaflet-popup-content-wrapper{background:#121b42;color:#fff;border-radius:18px;border:1px solid #ffffff2e;box-shadow:0 12px 34px #000a}.itl-pop .leaflet-popup-tip{background:#121b42}
.itl-pop a.leaflet-popup-close-button{color:#d5dcf6;width:34px;height:34px;font-size:22px;line-height:34px}[dir=rtl] .itl-pop a.leaflet-popup-close-button{right:auto;left:0}
body.itl-pop-on .map-fab,body.itl-pop-on .count-pill,body.itl-pop-on #basePick{visibility:hidden}
body.itl-pop-on.itl-on .cf-fab{bottom:calc(var(--itl-h,0px) + 12px + var(--safe-b,0px))!important}
.itl-open{position:fixed;z-index:950;inset-inline-start:72px;bottom:calc(20px + env(safe-area-inset-bottom,0px));border:1px solid #ffffff40;background:#0b1230e6;color:#fff;border-radius:999px;padding:9px 14px;font-size:13px;font-weight:900}
body.list-view .itl-open,body.itl-sheet .itl-open{display:none}
body.itl-on .map-fab{bottom:calc(var(--itl-h,0px) + 12px + var(--safe-b,0px))}
body.itl-on .count-pill{bottom:calc(var(--itl-h,0px) + 16px + var(--safe-b,0px))}
body.itl-on .leaflet-bottom{bottom:var(--itl-h,0px)}
.qk{display:inline-block;width:1.45em;height:.8em;vertical-align:-1px;margin-inline-end:3px;color:#ff6b4a;filter:drop-shadow(0 0 1px #fff)}
.itl .nav .qk{width:22px;height:13px;margin:0;color:#ff9a80;filter:none}.itl .nav[aria-pressed=true] .qk{color:#d8432a}
.itl-pulse.quake{position:relative;background:#ff6b4a;animation:none}
.itl-pulse.quake::before,.itl-pulse.quake::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:3px solid #ff6b4a;animation:itlq 1.8s ease-out infinite}
.itl-pulse.quake::after{animation-delay:.9s}
@keyframes itlq{from{transform:scale(1);opacity:.9}to{transform:scale(3.2);opacity:0}}
@media (prefers-reduced-motion:reduce){.itl-pulse.quake::before,.itl-pulse.quake::after{animation:none}}
.itl-pulse{width:22px;height:22px;border-radius:50%;background:var(--c);border:3px solid #fff;box-shadow:0 0 0 0 var(--c);animation:itlp 1.6s infinite}
@keyframes itlp{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--c) 70%,transparent)}100%{box-shadow:0 0 0 22px transparent}}
.itl-pop .leaflet-popup-content{margin:12px 14px;min-width:200px;max-width:260px;direction:${LANG === 'he' ? 'rtl' : 'ltr'};text-align:start}
.itl-pop h3{margin:8px 0 4px;font-size:17px;line-height:1.25}.itl-pop .y{display:inline-block;font-size:12px;font-weight:900;padding:3px 9px;border-radius:999px;background:var(--c);color:var(--ink)}
.itl-pop .tr{display:inline-block;margin-inline-start:6px;font-size:11.5px;font-weight:900;padding:3px 8px;border-radius:999px;background:#5a3b00;color:#ffd98a}
.itl-pop p{margin:6px 0;font-size:13.5px;line-height:1.5}.itl-pop .acts{display:flex;gap:6px;flex-wrap:wrap}
.itl-pop .acts a,.itl-pop .acts button{font:inherit;font-size:13px;font-weight:900;border-radius:10px;padding:6px 10px;border:0;background:#fff;color:#0d1536;text-decoration:none;cursor:pointer}
.itl-pop small{display:block;margin-top:8px;font-size:11px;color:#aebbe6}.itl-pop small a{color:#9fc1ff}
`;

function waitMap() { return new Promise(r => { const t = setInterval(() => { if (window.MDMap && window.L) { clearInterval(t); r(window.MDMap); } }, 100); }); }

async function start() {
  const [data, map] = await Promise.all([fetch('israel-timeline.json', { cache: 'no-cache' }).then(r => r.json()), waitMap()]);
  const E = data.events, Lf = window.L;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const bar = document.createElement('section'); bar.className = 'itl'; bar.id = 'itl'; bar.setAttribute('aria-label', L.title);
  const btn = (id, cls, label, html, pressed) => `<button type="button" class="nav ${cls}" id="${id}"${pressed ? ' aria-pressed="false"' : ''} title="${esc(label)}" aria-label="${esc(label)}">${html}</button>`;
  bar.innerHTML = `<div class="hd"><div class="now" id="itlNow"></div>${btn('itlPrev', 'ar', L.prev, '‹')}${btn('itlNext', 'ar', L.next, '›')}<span class="tools">${btn('itlKg', 'bt', L.kg, '🗺️')}${btn('itlQuakes', 'bt', L.quakes, QK, true)}${btn('itlBattles', 'bt', L.battles, '⚔️', true)}${btn('itlHide', 'hide', L.hide, '✕')}</span></div><div class="strip" id="itlStrip" role="group">` +
    E.map((e, i) => `<button type="button" class="ev" data-i="${i}" data-id="${esc(e.id)}" aria-pressed="false" title="${esc(tx(e.title))}" style="--c:${eraColor(e.era).c}"><span class="bar"><b>${e.battle ? '⚔️ ' : ''}${e.quake ? QK : ''}${e.kind === 'tradition' ? `<span role="img" aria-label="${esc(L.tradition)}">📜</span> ` : ''}${esc(shortYear(e))}</b><span>${esc(tx(e.title))}</span></span></button>`).join('') +
    `</div><div class="itl-chips" id="itlPer" role="group" aria-label="${esc(L.title)}"></div><div class="big" id="itlBig" role="group"></div>`;
  document.body.appendChild(bar);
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
  // fiche ouverte : les boutons de la carte s'effacent pour ne pas la recouvrir
  const isPop = ev => ev.popup.options.className === 'itl-pop';
  map.on('popupopen', ev => { if (isPop(ev)) document.body.classList.add('itl-pop-on'); });
  map.on('popupclose', ev => { if (isPop(ev)) document.body.classList.remove('itl-pop-on'); });
  let cur = -1, selEra = keyOf(E[0]), battleOnly = false, quakeOnly = false;
  const vis = i => (!battleOnly || E[i].battle) && (!quakeOnly || E[i].quake);
  // les 3 étages : grande ère → époque → événements de l'époque
  function levels(swap) {
    const bi = keyBig(selEra), eras = bi === 3 ? SUBS.map(x => x.k) : BIG[bi].eras.filter(k => E.some(e => e.era === k));
    $('itlBig').innerHTML = BIG.map((b, k) => `<button type="button" data-b="${k}" aria-pressed="${k === bi}">${esc(tx(b.name))}</button>`).join('');
    const sel = SUBS.find(x => x.k === selEra); // en-tête : époque choisie et ses dates
    $('itlNow').innerHTML = `<b>${esc(sel ? tx(sel) : ERA[selEra] || selEra)}</b><span>${esc(sel ? sel.y : spanOf(E.filter((e, j) => keyOf(e) === selEra && vis(j))))}</span>`;
    const per = $('itlPer'); per.innerHTML = eras.map(k => { const sb = SUBS.find(x => x.k === k), c = eraColor(sb ? sb.era : k), n = E.filter((e, j) => keyOf(e) === k && vis(j)).length;
      return `<button type="button" data-e="${k}" aria-pressed="${k === selEra}" class="${n ? '' : 'none'}" style="--c:${c.c}"${sb ? ` title="${esc(tx(sb) + ' · ' + sb.y + (sb.cap ? ' · ' + tx(sb.cap) : ''))}"` : ''}>${esc(sb ? tx(sb) : (ERA[k] || k))} <small>${n}</small>${sb ? `<i>${esc(sb.y)}${sb.cap ? ' · ' + esc(tx(sb.cap)) : ''}</i>` : ''}</button>`; }).join('');
    if (swap && !matchMedia('(prefers-reduced-motion: reduce)').matches) { per.classList.remove('swap'); void per.offsetWidth; per.classList.add('swap'); }
    strip.querySelectorAll('.ev').forEach((b, k) => b.classList.toggle('off', keyOf(E[k]) !== selEra || !vis(k)));
    let em = strip.querySelector('.ev-empty'); if (!em) { em = document.createElement('span'); em.className = 'ev-empty'; strip.appendChild(em); }
    em.textContent = E.some((e, k) => keyOf(e) === selEra && vis(k)) ? '' : L.empty; em.hidden = !em.textContent;
    const chip = per.querySelector('[aria-pressed=true]'); if (chip) chip.scrollIntoView({ block: 'nearest', inline: 'center' });
    strip.scrollLeft = 0; const on = strip.querySelector('.ev[aria-pressed=true]:not(.off)'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
    sync();
  }
  $('itlBig').addEventListener('click', ev => { const b = ev.target.closest('[data-b]'); if (!b) return; const first = E.find(e => bigOf(e.era) === +b.dataset.b), k = first && keyOf(first); if (k && k !== selEra) { selEra = k; levels(true); } });
  $('itlPer').addEventListener('click', ev => { const b = ev.target.closest('[data-e]'); if (b && b.dataset.e !== selEra) { selEra = b.dataset.e; levels(); } });
  function select(i, fly = true) {
    if (i < 0 || i >= E.length) return; cur = i; const e = E[i], p = eraColor(e.era);
    if (keyOf(e) !== selEra) { const sw = bigOf(e.era) !== keyBig(selEra); selEra = keyOf(e); levels(sw); }
    strip.querySelectorAll('.ev').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    const btn = strip.querySelector(`[data-i="${i}"]`); if (btn) btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    layer.clearLayers();
    const ll = [e.lat, e.lon], zoom = e.at.startsWith('j3d:') ? 16 : 13;
    Lf.marker(ll, { icon: Lf.divIcon({ className: '', html: `<div class="itl-pulse${e.quake ? ' quake' : ''}" style="--c:${p.c}"></div>`, iconSize: [22, 22], iconAnchor: [11, 11] }), keyboard: false }).addTo(layer);
    const tour = e.at.startsWith('stop:') ? e.at.split(':')[1] : null;
    const html = `<div style="--c:${p.c};--ink:${p.ink}"><span class="y">${esc(yearLabel(e))}</span>${e.kind === 'tradition' ? `<span class="tr">${esc(L.tradition)}</span>` : ''}<h3>${e.battle ? '⚔️ ' : ''}${e.quake ? QK + ' ' : ''}${esc(tx(e.title))}</h3><p>${esc(tx(e.text))}</p>${e.more ? `<details><summary>${esc(L.more)}</summary><p>${num(esc(tx(e.more)))}</p></details>` : ''}${e.src ? `<span class="src">📜 ${esc(L.src)}: ${num(esc(tx(e.src)))}</span>` : ''}
      <div class="acts">${e.link ? `<a href="${esc(e.link)}">${esc(L.d3)}</a>` : ''}${tour && window.MDOpenTour ? `<button type="button" data-tour="${esc(tour)}">${esc(L.tour)} ${esc(tour)}</button>` : ''}</div>
      <small>${esc(L.where)}${LANG === 'fr' ? ' ' : ''}: ${e.qid ? `<a href="https://www.wikidata.org/wiki/${esc(e.qid)}" target="_blank" rel="noopener">Wikidata ${esc(e.qid)}</a>` : esc(e.from)}</small></div>`;
    const pop = Lf.popup({ className: 'itl-pop', maxHeight: Math.round(innerHeight * 0.45), autoPanPaddingTopLeft: [12, (document.getElementById('top')?.offsetHeight || 120) + 10], autoPanPaddingBottomRight: [12, (bar.hidden ? 0 : bar.offsetHeight) + 10], offset: [0, -8] }).setLatLng(ll).setContent(html);
    const openPop = () => { pop.openOn(map); const b = pop.getElement()?.querySelector('[data-tour]'); if (b) b.onclick = () => { map.closePopup(); window.MDOpenTour(b.dataset.tour); }; };
    if (fly) { map.once('moveend', openPop); map.flyTo(ll, zoom, { duration: 1.1 }); } else openPop();
    const u = new URL(location.href); u.searchParams.set('event', e.id); history.replaceState(history.state, '', u);
  }
  strip.addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (b) select(Number(b.dataset.i)); });
  const step = d => { let i = cur < 0 ? (d > 0 ? -1 : E.length) : cur; do { i += d; } while (i >= 0 && i < E.length && !vis(i)); if (i >= 0 && i < E.length) select(i); };
  $('itlPrev').onclick = () => step(-1); $('itlNext').onclick = () => step(1);
  $('itlKg').onclick = () => { if (!window.MDKingdoms) return; const y = cur >= 0 ? E[cur].year : null; const o = y != null && y < -500 ? { year: y } : {}; if (window.MDKingdomsMap) MDKingdomsMap.toggle(o); else MDKingdoms.open(o); };
  $('itlQuakes').onclick = () => {
    quakeOnly = !quakeOnly; battleOnly = false; $('itlQuakes').setAttribute('aria-pressed', String(quakeOnly)); $('itlBattles').setAttribute('aria-pressed', 'false');
    if (quakeOnly && !E.some((e, k) => keyOf(e) === selEra && vis(k))) { const k = E.findIndex((e, j) => vis(j)); if (k >= 0) { selEra = keyOf(E[k]); } }
    levels(true);
    if (cur >= 0 && !vis(cur)) step(1);
  };
  $('itlBattles').onclick = () => {
    battleOnly = !battleOnly; quakeOnly = false; $('itlBattles').setAttribute('aria-pressed', String(battleOnly)); $('itlQuakes').setAttribute('aria-pressed', 'false');
    levels();
    if (cur >= 0 && !vis(cur)) step(1);
  };
  levels();
  const want = new URLSearchParams(location.search).get('event'), wi = E.findIndex(e => e.id === want);
  if (wi >= 0) { show(true); setTimeout(() => select(wi), 600); }
  window.MDTimeline = { keyOf, get quakeOnly() { return quakeOnly; }, events: E, select, bigOf, get era() { return selEra; }, get current() { return cur; }, get battleOnly() { return battleOnly; } };
}
start().catch(e => console.error('frise', e));
