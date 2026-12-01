// Construit public/museums/museums.json : calque « מוזיאונים » de la carte.
// Sources : OpenStreetMap (ODbL) — tourism=museum ; Wikidata (CC0) — musées (Q33506 et sous-classes) avec coordonnées.
// Zone : Israël, Judée-Samarie, Golan. Seuls les musées qui ont un nom en hébreu sont gardés (la carte est en hébreu).
// Type (filtre) : étiquette OSM « museum= », sinon déduit du nom (marqué tBy:'name'), sinon « אחר ».
// Usage : node tools/build-museums.mjs   (Internet ; exécuté par .github/workflows/museums.yml)
import { writeFile, mkdir } from 'node:fs/promises';
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const BOX = { s: 29.45, n: 33.36, w: 34.2, e: 35.92 };
const HE = /[א-ת]/;
const nk = v => String(v || '').replace(/[֑-ׇ]/g, '').replace(/[.,;:'"׳״()\-־–—]/g, ' ').replace(/^(ה?מוזיאון|museum|the)\s+/i, '').replace(/\s+/g, ' ').trim().toLowerCase();
const dist = (a, b) => Math.hypot((a.lat - b.lat) * 111000, (a.lon - b.lon) * 94000);

// ---------- OpenStreetMap ----------
const q = `[out:json][timeout:240];
(area["ISO3166-1"="IL"][admin_level=2];area["ISO3166-1"="PS"][admin_level=2];)->.a;
(nwr["tourism"="museum"](area.a);nwr["tourism"="museum"](32.55,35.58,33.35,35.92););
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
  if (/שואה|יד ושם|לוחמי הגטאות|holocaust/i.test(s)) return 'holocaust';
  if (/אמנות|אמנים|art\b|gallery|גלריה/i.test(s)) return 'art';
  if (/ארכאולוג|archaeolog|עתיקות/i.test(s)) return 'archaeology';
  if (/מדע|science|technolog|טכנולוג|מדעטק/i.test(s)) return 'science';
  if (/טבע|nature|natural history|זואולוג/i.test(s)) return 'nature';
  if (/ילדים|children/i.test(s)) return 'children';
  if (/צבא|צה"ל|צה״ל|military|army|חיל ה|הגנה|פלמ"ח|פלמ״ח|אצ"ל|אצ״ל|לח"י|לח״י|מעפילים|שריון|גבורה|מחתרות/i.test(s)) return 'military';
  if (/רכבת|railway|תחבורה|transport|רכב|תעופה|aviation|ימי|maritime|ספינ/i.test(s)) return 'transport';
  if (/תנ"ך|תנ״ך|מקרא|bible|תורה|כנסיי|church|islamic|אסלאם|יהדות/i.test(s)) return 'religion';
  if (/היסטור|history|מורשת|heritage|ראשונים|מייסדים|עלייה|הישוב|היישוב|founders/i.test(s)) return 'history';
  return null;
};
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
  const city = t['addr:city:he'] || (HE.test(t['addr:city'] || '') ? t['addr:city'] : ''); if (city) o.city = city;
  const key = t.wikidata || nk(n.he || n.name || n.en);
  const prev = seen.get(key); if (prev && dist(prev, o) < 400) continue;
  seen.set(key, o); out.push(o);
}

// ---------- Wikidata : noms hébreux, articles, et musées absents d'OSM ----------
const sparql = `SELECT ?item ?coord ?he ?en ?art ?type WHERE {
  SERVICE wikibase:box { ?item wdt:P625 ?coord . bd:serviceParam wikibase:cornerSouthWest "Point(34.2 29.45)"^^geo:wktLiteral . bd:serviceParam wikibase:cornerNorthEast "Point(35.92 33.36)"^^geo:wktLiteral . }
  ?item wdt:P31/wdt:P279* wd:Q33506 .
  ?item wdt:P17 ?c . FILTER(?c IN (wd:Q801, wd:Q219060, wd:Q407199))
  FILTER NOT EXISTS { ?item wdt:P576 [] }
  OPTIONAL { ?item rdfs:label ?he FILTER(LANG(?he) = "he") }
  OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en) = "en") }
  OPTIONAL { ?art schema:about ?item ; schema:isPartOf <https://he.wikipedia.org/> }
  OPTIONAL { ?item wdt:P31 ?type }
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
    if (b.type) it.types.add(b.type.value.split('/').pop()); items.set(qid, it);
  }
  for (const it of items.values()) {
    const wty = [...it.types].map(t => WDT[t]).find(Boolean);
    const o = out.find(x => x.wd === it.qid) || out.find(x => dist(x, it) < 300 && [x.n.he, x.n.en, x.n.name].some(v => v && (nk(v) === nk(it.he) || nk(v) === nk(it.en))));
    if (o) {
      if (!o.wd) o.wd = it.qid;
      if (!HE.test(o.n.he || '') && it.he) { o.n.he = it.he; wEnriched++; }
      if (!o.wp && it.art) o.wp = 'he:' + it.art;
      if (o.t === 'other' && wty) { o.t = wty; o.tBy = 'wikidata'; }
      continue;
    }
    if (!it.he) continue;
    let ty = wty, tBy = wty ? 'wikidata' : null; if (!ty) { ty = byName(it.he + ' | ' + it.en); tBy = ty ? 'name' : null; }
    const w = { id: 'q' + it.qid.slice(1), lat: +it.lat.toFixed(5), lon: +it.lon.toFixed(5), n: Object.fromEntries(Object.entries({ he: it.he, en: it.en }).filter(([, v]) => v)), t: ty || 'other', wd: it.qid, src: 'wikidata' };
    if (tBy) w.tBy = tBy;
    if (it.art) w.wp = 'he:' + it.art;
    out.push(w); wAdded++;
  }
  console.log('Wikidata :', items.size, 'musées ; noms hébreux ajoutés', wEnriched, '; musées ajoutés', wAdded);
} else console.log('::warning title=museums::Wikidata indisponible');

// la carte est en hébreu : on ne garde que les musées qui ont un nom hébreu
const keep = out.filter(o => HE.test(o.n.he || '')); noHe = out.length - keep.length;
const counts = {}; for (const o of keep) counts[o.t] = (counts[o.t] || 0) + 1;
await mkdir(new URL('../public/museums/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/museums/museums.json', import.meta.url), JSON.stringify({
  generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL ; Wikidata CC0',
  method: 'OpenStreetMap tourism=museum + Wikidata (Q33506). Type : étiquette OSM museum=, sinon Wikidata, sinon déduit du nom (tBy=name). Seuls les musées avec un nom hébreu.',
  counts, places: keep
}) + '\n');
console.log('musées', keep.length, JSON.stringify(counts), '; sans nom hébreu (écartés)', noHe);
