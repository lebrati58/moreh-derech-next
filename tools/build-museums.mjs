// Construit public/museums/museums.json : calque « מוזיאונים » de la carte.
// Sources : OpenStreetMap (ODbL) — tourism=museum ; Wikidata (CC0) — musées (Q33506 et sous-classes) avec coordonnées.
// Zone : Israël, Judée-Samarie, Golan. Seuls les musées qui ont un nom en hébreu sont gardés (la carte est en hébreu).
// Type (filtre) : étiquette OSM « museum= », sinon déduit du nom (marqué tBy:'name'), sinon « אחר ».
// Usage : node tools/build-museums.mjs   (Internet ; exécuté par .github/workflows/museums.yml)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const BOX = { s: 29.45, n: 33.36, w: 34.2, e: 35.92 };
const HE = /[א-ת]/;
const nk = v => String(v || '').replace(/[֑-ׇ]/g, '').replace(/[.,;:'"׳״()\-־–—]/g, ' ').replace(/^(ה?מוזיאון|museum|the)\s+/i, '').replace(/\s+/g, ' ').trim().toLowerCase();
const dist = (a, b) => Math.hypot((a.lat - b.lat) * 111000, (a.lon - b.lon) * 94000);

// ---------- heures d'ouverture : syntaxe OSM simple → par jour (0 = dimanche … 6 = samedi) ----------
// Renvoie { days: [[[ouverture, fermeture]…] | [] (fermé)] ×7, ph } ou null si la règle est trop complexe (dates, mois, semaines…).
const DOW = { Su: 0, Mo: 1, Tu: 2, We: 3, Th: 4, Fr: 5, Sa: 6 };
const parseOH = raw => {
  if (!raw) return null; raw = raw.trim();
  if (raw === '24/7') return { days: Array.from({ length: 7 }, () => [['00:00', '24:00']]) };
  const days = Array.from({ length: 7 }, () => []); let ph = null, any = false;
  for (let rule of raw.split(';').map(r => r.trim()).filter(Boolean)) {
    rule = rule.replace(/\s*,\s*/g, ',').replace(/\s+/g, ' ');
    let m = /^((?:PH|SH)(?:,(?:PH|SH))*) ?(off|closed)?$/i.exec(rule); if (m) { ph = 'off'; continue; }
    m = /^((?:PH|SH) )?(.*)$/.exec(rule); if (m[1]) continue; // horaires de jours fériés : ignorés
    m = /^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?)(?:,(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?)*)?(?: ?(.*))?$/.exec(rule);
    if (!m) return null;
    const ds = new Set();
    if (m[1]) for (const part of m[1].split(',')) { if (part === 'PH') continue; const [a, b] = part.split('-'); if (!b) ds.add(DOW[a]); else for (let d = DOW[a], k = 0; k < 7; d = (d + 1) % 7, k++) { ds.add(d); if (d === DOW[b]) break; } }
    else for (let d = 0; d < 7; d++) ds.add(d);
    const t = (m[2] || '').trim();
    let iv;
    if (/^(off|closed)$/i.test(t)) iv = [];
    else { iv = []; for (const x of t.split(',')) { const r = /^(\d{1,2}):(\d{2}) ?- ?(\d{1,2}):(\d{2})\+?$/.exec(x.trim()); if (!r) return null; iv.push([r[1].padStart(2, '0') + ':' + r[2], r[3].padStart(2, '0') + ':' + r[4]]); } }
    for (const d of ds) days[d] = iv; any = true;
  }
  return any ? { days, ...(ph ? { ph } : {}) } : null;
};
const telIL = v => { const d = String(v || '').split(/[;,]/)[0].replace(/[^\d+]/g, ''); if (d.length < 7) return null; const loc = d.startsWith('+972') ? '0' + d.slice(4) : d.startsWith('972') ? '0' + d.slice(3) : d; return { tel: d.startsWith('0') ? '+972' + d.slice(1) : d, show: loc.replace(/^(0(?:5\d|7\d))(\d{3})(\d{4})$/, '$1-$2-$3').replace(/^(0[2-489])(\d{3})(\d{4})$/, '$1-$2-$3').replace(/^(1[57]00)(\d{3})(\d{3})$/, '$1-$2-$3') }; };

// ---------- OpenStreetMap ----------
// Judée-Samarie : demandée aussi par ses coordonnées (31.34,34.88,32.56,35.56), car la zone OSM « PS » ne renvoie rien.
const q = `[out:json][timeout:240];
(area["ISO3166-1"="IL"][admin_level=2];area["ISO3166-1"="PS"][admin_level=2];)->.a;
(nwr["tourism"="museum"](area.a);nwr["tourism"="museum"](31.34,34.88,32.56,35.56);nwr["tourism"="museum"](32.55,35.58,33.35,35.92););
out center tags;`;
let j = null;
for (let round = 0; round < 4 && !j; round++) for (const ep of ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter']) {
  try {
    const r = await fetch(ep, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) });
    if (!r.ok) { console.log('HTTP', r.status, ep); await sleep(8000); continue; }
    const t = await r.json(); if ((t.elements || []).length > 50) { j = t; console.log('OK', ep, t.elements.length); break; }
    console.log('trop peu', ep, (t.elements || []).length, t.remark || '');
  } catch (e) { console.log(ep, e.message); await sleep(8000); }
}
if (!j) { console.error('Overpass indisponible'); process.exit(1); }

// type : étiquette OSM museum=* → catégorie du filtre
const OSMT = { history: 'history', local: 'history', heritage: 'history', archaeological: 'archaeology', art: 'art', military: 'military', war: 'military', science: 'science', technology: 'science', natural_history: 'nature', nature: 'nature', children: 'children', railway: 'transport', transport: 'transport', aviation: 'transport', maritime: 'transport', holocaust: 'holocaust', religion: 'religion', ethnography: 'history', open_air: 'history' };
const byName = s => {
  if (/שואה|יד ושם|לוחמי הגטאות|טרזין|שם עולם|holocaust/i.test(s)) return 'holocaust';
  if (/גולני|גבעתי|התותחן|יד לבנים|ווטרנים|מעוז מול|המים והביטחון|חללי|צבא|צה"ל|צה״ל|military|army|חיל ה|ההגנה|פלמ"ח|פלמ״ח|אצ"ל|אצ״ל|לח"י|לח״י|מעפילים|שריון|גבורה|מחתרות|הגדודים/i.test(s)) return 'military';
  if (/אמנות|אמנים|אומנים|art\b|gallery|גלריה|פיסול|פסלים|באוהאוס|דאדא|צילום|בצלאל|טיכו|רובינשטיין|מאנה-כץ|אילנה גור|ליבלינג|ינקו|אדריכלות|עיצוב|מוזיקה|תיבות נגינה|זכוכית|מזגגה/i.test(s)) return 'art';
  if (/ארכאולוג|archaeolog|עתיקות|האדם הקדמון|הרודיאני|ירמוכית|הכיכר הרומית|אוצרות בחומה|מערת צדקיהו|היכל הספר|אולמות האבירים/i.test(s)) return 'archaeology';
  if (/מדע|science|technolog|טכנולוג|מדעטק|טכנודע|מחשב|גיאולוג|השאיבה/i.test(s)) return 'science';
  if (/טבע|nature|natural history|זואולוג|האדם והחי|אקולוגי/i.test(s)) return 'nature';
  if (/ילדים|children|הראשון שלי|בובות/i.test(s)) return 'children';
  if (/רכבת|railway|תחבורה|transport|רכב|תעופה|aviation|ימי|maritime|ספינ|אגד|טרקטורים|אופניים|המוטור/i.test(s)) return 'transport';
  if (/מורשת|heritage/i.test(s)) return 'history';
  if (/תנ"ך|תנ״ך|מקרא|bible|תורה|כנסיי|church|islamic|אסלאם|יהדות|המקדש|שומרונ|ארמני|היכל שלמה|הרב /i.test(s)) return 'religion';
  if (/היסטור|history|מורשת|heritage|ראשונים|מייסדים|עלי[יה]|הישוב|היישוב|founders|^(מוזיאון )?בית |צריף|מושבה|קיבוץ|חומה ומגדל|היכל העצמאות|הכנסת|מוזיאון העיר|ארץ ישראל|ארץ יהודה|מגדל דוד|תל חי|ביל"ויים|ביל״ויים|פרדסאות|איכרים|התיישבות|אדם ועמלו|נחלת|אחוזת|הבית המשותף|הקואופרציה|משטרת|מצודת|קישלה|חמאם|מועצת העם|שרשרת הדורות|הדפוס|מגדל הרואה|גוש קטיף|ניל"י|ניל״י|מחנה עתלית|סליק|טחנת|הרצל|ז.בוטינסקי|רבין|דוידסון|הבית השרוף|החצר הישנה|כפר סבא|כפר תבור|מוזיאון ערד|ג.וערה|זכרון ספרד|הרעות/i.test(s)) return 'history';
  return null;
};
// archives, cinémathèques et bibliothèques ne sont pas des musées (Wikidata les classe parfois ainsi)
const NOTMUS = /סינמטק|ארכיון|ספרי[יה] לקולנוע|שירות הסרטים|מדיטק|cinematheque|archive/i;
const seen = new Map(), out = []; let noHe = 0;
for (const el of j.elements) {
  const t = el.tags || {}, lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  if (lat == null || lat < BOX.s || lat > BOX.n || lon < BOX.w || lon > BOX.e) continue;
  const n = { he: t['name:he'] || (HE.test(t.name || '') ? t.name : ''), en: t['name:en'] || '', name: t.name || '' };
  const all = [n.he, n.en, n.name].filter(Boolean).join(' | ');
  if (!all) continue;
  let ty = OSMT[t.museum] || null, tBy = ty ? 'tag' : null; if (!ty) { ty = byName(all); tBy = ty ? 'name' : null; }
  const o = { id: el.type[0] + el.id, lat: +lat.toFixed(5), lon: +lon.toFixed(5), n: Object.fromEntries(Object.entries(n).filter(([, v]) => v)), t: ty || 'other' };
  if (tBy) o.tBy = tBy;
  const web = t.website || t['contact:website'] || t.url; if (web && /^https?:\/\//.test(web)) o.web = web;
  if (t.wikidata) o.wd = t.wikidata;
  if (t.wikipedia) o.wp = t.wikipedia;
  const ph = telIL(t.phone || t['contact:phone'] || t['contact:mobile']); if (ph) o.phone = ph;
  if (t.opening_hours) { const oh = parseOH(t.opening_hours); if (oh) o.oh = oh; else o.ohx = 1; }
  const city = t['addr:city:he'] || (HE.test(t['addr:city'] || '') ? t['addr:city'] : ''); if (city) o.city = city;
  const key = t.wikidata || nk(n.he || n.name || n.en);
  const prev = seen.get(key); if (prev && dist(prev, o) < 400) continue;
  seen.set(key, o); out.push(o);
}

// ---------- Wikidata : noms hébreux, articles, et musées absents d'OSM ----------
const sparql = `SELECT ?item ?coord ?he ?en ?art ?type ?web ?tel WHERE {
  SERVICE wikibase:box { ?item wdt:P625 ?coord . bd:serviceParam wikibase:cornerSouthWest "Point(34.2 29.45)"^^geo:wktLiteral . bd:serviceParam wikibase:cornerNorthEast "Point(35.92 33.36)"^^geo:wktLiteral . }
  ?item wdt:P31/wdt:P279* wd:Q33506 .
  ?item wdt:P17 ?c . FILTER(?c IN (wd:Q801, wd:Q219060, wd:Q407199))
  FILTER NOT EXISTS { ?item wdt:P576 [] }
  OPTIONAL { ?item rdfs:label ?he FILTER(LANG(?he) = "he") }
  OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en) = "en") }
  OPTIONAL { ?art schema:about ?item ; schema:isPartOf <https://he.wikipedia.org/> }
  OPTIONAL { ?item wdt:P31 ?type }
  OPTIONAL { ?item wdt:P856 ?web }
  OPTIONAL { ?item wdt:P1329 ?tel }
}`;
let W = null;
for (let i = 0; i < 3 && !W; i++) { try { const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(sparql), { headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' } }); if (r.ok) W = await r.json(); else { console.log('Wikidata HTTP', r.status); await sleep(10000); } } catch (e) { console.log('Wikidata', e.message); await sleep(10000); } }
// types Wikidata courants → catégorie
const WDT = { Q207694: 'art', Q1007870: 'art', Q3329412: 'archaeology', Q588140: 'science', Q1595639: 'nature', Q2516357: 'transport', Q1863818: 'transport', Q15206070: 'transport', Q1788742: 'children', Q17431399: 'history', Q16735822: 'history', Q2772772: 'military', Q15243209: 'history', Q756102: 'history', Q2087181: 'history', Q10624527: 'history', Q1060829: 'history', Q24699794: 'history', Q2398990: 'holocaust', Q1329623: 'religion' };
let wAdded = 0, wEnriched = 0;
if (W) {
  const items = new Map();
  for (const b of W.results.bindings) {
    const qid = b.item.value.split('/').pop(), m = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(b.coord.value); if (!m) continue;
    const it = items.get(qid) || { qid, lat: +m[2], lon: +m[1], he: b.he?.value || '', en: b.en?.value || '', art: b.art ? decodeURIComponent(b.art.value.split('/wiki/').pop()).replace(/_/g, ' ') : '', types: new Set() };
    if (b.type) it.types.add(b.type.value.split('/').pop()); if (b.web && !it.web) it.web = b.web.value; if (b.tel && !it.tel) it.tel = b.tel.value; items.set(qid, it);
  }
  for (const it of items.values()) {
    const wty = [...it.types].map(t => WDT[t]).find(Boolean);
    const o = out.find(x => x.wd === it.qid) || out.find(x => dist(x, it) < 300 && [x.n.he, x.n.en, x.n.name].some(v => v && (nk(v) === nk(it.he) || nk(v) === nk(it.en))));
    if (o) {
      if (!o.wd) o.wd = it.qid;
      if (!HE.test(o.n.he || '') && it.he) { o.n.he = it.he; wEnriched++; }
      if (!o.wp && it.art) o.wp = 'he:' + it.art;
      if (!o.web && it.web) o.web = it.web;
      if (!o.phone && it.tel) { const ph = telIL(it.tel); if (ph) o.phone = ph; }
      if (o.t === 'other' && wty) { o.t = wty; o.tBy = 'wikidata'; }
      continue;
    }
    if (!it.he) continue;
    let ty = wty, tBy = wty ? 'wikidata' : null; if (!ty) { ty = byName(it.he + ' | ' + it.en); tBy = ty ? 'name' : null; }
    const w = { id: 'q' + it.qid.slice(1), lat: +it.lat.toFixed(5), lon: +it.lon.toFixed(5), n: Object.fromEntries(Object.entries({ he: it.he, en: it.en }).filter(([, v]) => v)), t: ty || 'other', wd: it.qid, src: 'wikidata' };
    if (tBy) w.tBy = tBy;
    if (it.art) w.wp = 'he:' + it.art;
    if (it.web) w.web = it.web;
    if (it.tel) { const ph = telIL(it.tel); if (ph) w.phone = ph; }
    out.push(w); wAdded++;
  }
  console.log('Wikidata :', items.size, 'musées ; noms hébreux ajoutés', wEnriched, '; musées ajoutés', wAdded);
} else console.log('::warning title=museums::Wikidata indisponible');

// type encore inconnu : on essaie le nom ; doublons OSM / Wikidata au nom identique ; hors sujet
for (const o of out) if (o.t === 'other') { const t = byName([o.n.he, o.n.en, o.n.name].filter(Boolean).join(' | ')); if (t) { o.t = t; o.tBy = 'name'; } }
const ded = [];
for (const o of out) { const k = nk(o.n.he || o.n.name || o.n.en); const d = ded.find(x => { const kx = nk(x.n.he || x.n.name || x.n.en); return k && kx && ((kx === k && dist(x, o) < 2000) || ((kx.startsWith(k + ' ') || k.startsWith(kx + ' ')) && dist(x, o) < 300)); }); if (d) { if (!d.wd && o.wd) d.wd = o.wd; if (!d.wp && o.wp) d.wp = o.wp; if (d.t === 'other' && o.t !== 'other') { d.t = o.t; d.tBy = o.tBy; } for (const f of ['web', 'phone', 'oh', 'city']) if (!d[f] && o[f]) d[f] = o[f]; if (d.oh) delete d.ohx; continue; } ded.push(o); }
// la carte est en hébreu : on ne garde que les musées qui ont un nom hébreu
const keep = ded.filter(o => HE.test(o.n.he || '') && !NOTMUS.test([o.n.he, o.n.en, o.n.name].join(' '))); noHe = out.length - keep.length;
const counts = {}; for (const o of keep) counts[o.t] = (counts[o.t] || 0) + 1;
// sécurité : un serveur Overpass renvoie parfois une liste incomplète ; on ne remplace pas les données par bien moins
try { const prev = JSON.parse(await readFile(new URL('../public/museums/museums.json', import.meta.url), 'utf8')); if (keep.length < prev.places.length * 0.95) { console.error('::error title=museums::liste incomplète (' + keep.length + ' contre ' + prev.places.length + ') : données gardées'); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
await mkdir(new URL('../public/museums/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/museums/museums.json', import.meta.url), JSON.stringify({
  generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL ; Wikidata CC0',
  method: 'OpenStreetMap tourism=museum + Wikidata (Q33506). Type : étiquette OSM museum=, sinon Wikidata, sinon déduit du nom (tBy=name). Seuls les musées avec un nom hébreu.',
  counts, places: keep
}) + '\n');
console.log('musées', keep.length, JSON.stringify(counts), '; sans nom hébreu (écartés)', noHe, '; horaires', keep.filter(o => o.oh).length, '(+', keep.filter(o => o.ohx).length, 'complexes) ; téléphone', keep.filter(o => o.phone).length, '; site', keep.filter(o => o.web).length);
