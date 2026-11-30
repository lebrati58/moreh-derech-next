// Construit public/graves/graves.json : calque « קברים » de la carte (tombes et tombeaux de saints, toutes religions).
// Source : OpenStreetMap (ODbL) — historic=tomb, et lieux de culte dont le nom dit « tombe » / « maqam ».
// Zone : Israël, territoires palestiniens (Judée-Samarie, où sont Rachel, Makhpéla, Joseph…) et plateau du Golan.
// Religion : le tag OSM « religion » ; sinon déduite du nom (mots-clés), et alors marquée relBy:'name' ; sinon « non précisée ».
// Usage : node tools/build-graves.mjs   (Internet ; exécuté par .github/workflows/graves.yml)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const NAMERX = 'קבר|מקאם|Tomb|Maqam|Kever|Qabr|مقام|قبر|ضريح';
// noms qui désignent une tombe, quelle que soit l'étiquette OSM (beaucoup de קברי צדיקים et de maqams ne sont pas « historic=tomb »)
const STARTRX = '^(קבר |קברי |ציון |מקאם |נבי |נבי-|Tomb of|Tombs of|Kever |Kivrei |Maqam |Nabi |Nebi |مقام |ضريح |قبر )';
const q = `[out:json][timeout:240];
(area["ISO3166-1"="IL"][admin_level=2];area["ISO3166-1"="PS"][admin_level=2];)->.a;
(nwr["historic"="tomb"](area.a);nwr["historic"="tomb"](32.55,35.58,33.35,35.92);
 nwr["amenity"="place_of_worship"]["name"~"${NAMERX}"](area.a);nwr["amenity"="place_of_worship"]["name"~"${NAMERX}"](32.55,35.58,33.35,35.92);
 nwr["historic"~"^(memorial|archaeological_site)$"]["name"~"קבר |^Tomb of|Kever |مقام"](area.a);
nwr["name"~"${STARTRX}"](area.a);nwr["name:he"~"^(קבר |קברי |ציון |מקאם |נבי )"](area.a);nwr["name"~"${STARTRX}"](32.55,35.58,33.35,35.92);
);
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

const REL = { jewish: 'jewish', muslim: 'muslim', christian: 'christian', druze: 'druze', bahai: 'bahai', samaritan: 'samaritan' };
// déduction par le nom (seulement si le tag religion manque) : prudente, et signalée dans la fiche
const byName = s => {
  if (/(^|\s)(St\.?|Saint|Sainte|Santa|הקדוש|הקדושה|כנסיית|Church|Chapel|Abbot|Bishop)(\s|$)/i.test(s)) return 'christian';
  if (/מקאם|مقام|ضريح|الشيخ|الشيخة|النبي|الولي|سيدنا|الإمام|נבי |Nabi |Nebi |Sheikh|Sheik|שייח|שיח['׳]|^שיח |\| שיח |ש['׳]יח['׳]|Imam|אימאם|אל-|א־| א-[א-ת]/i.test(s)) return 'muslim';
  if (/القديس|القديسة|كنيسة|دير /.test(s)) return 'christian';
  if (/רבי |רבנו|הרב |ר' |צדיק|אבינו|אמנו|Rabbi|Kever|Tzadik|הנביא|Rav /i.test(s)) return 'jewish';
  // « קבר / קברי / ציון … » en hébreu, sans indice musulman ou chrétien : tombe juive (déduction signalée « לפי השם »)
  if (/(^|\| )(קבר|קברי|ציון|ציונו של|מערת קבורת) [א-ת]/.test(s)) return 'jewish';
  return null;
};
const BOX = { s: 29.45, n: 33.36, w: 34.2, e: 35.92 };
const nk = v => String(v || '').replace(/[\u0591-\u05C7]/g, '').replace(/[.,;:'"׳״()\-־–—]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const seen = new Map(), out = [], skipped = { noname: 0, cemetery: 0, dup: 0, box: 0 };
for (const el of j.elements) {
  const t = el.tags || {}, lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  if (lat == null || lat < BOX.s || lat > BOX.n || lon < BOX.w || lon > BOX.e) { skipped.box++; continue; }
  const n = { he: t['name:he'] || '', en: t['name:en'] || '', ar: t['name:ar'] || '', fr: t['name:fr'] || '', ru: t['name:ru'] || '', name: t.name || '' };
  if (!n.he && !n.en && !n.name && !n.ar) { skipped.noname++; continue; }
  if (t.landuse === 'cemetery' || t.amenity === 'grave_yard') { skipped.cemetery++; continue; }
  const nm0 = n.he || n.name || n.en;
  if (/^ציון /.test(nm0) && !/קבר|צדיק|רבי|הרב/.test(nm0) && t.historic !== 'tomb') { skipped.memorial = (skipped.memorial || 0) + 1; continue; } // « ציון » seul = souvent un mémorial // cimetières : hors sujet (on veut les tombes nommées)
  const all = Object.values(n).filter(Boolean).join(' | ');
  let rel = REL[t.religion] || null, relBy = rel ? 'tag' : null;
  if (!rel && t.religion) { rel = 'other'; relBy = 'tag'; }
  if (!rel) { rel = byName(all); relBy = rel ? 'name' : null; }
  const key = t.wikidata || nk(n.he || n.name || n.en || n.ar);
  const prev = seen.get(key);
  if (prev && Math.hypot((prev.lat - lat) * 111000, (prev.lon - lon) * 94000) < 300) { skipped.dup++; if (!prev.rel && rel) { prev.rel = rel; prev.relBy = relBy; } continue; }
  const o = { id: el.type[0] + el.id, lat: +lat.toFixed(5), lon: +lon.toFixed(5), n: Object.fromEntries(Object.entries(n).filter(([, v]) => v)), rel: rel || 'unknown' };
  if (relBy) o.relBy = relBy;
  if (t.tomb) o.tomb = t.tomb;
  if (t.denomination) o.denom = t.denomination;
  if (t.wikidata) o.wd = t.wikidata;
  if (t.wikipedia) o.wp = t.wikipedia;
  seen.set(key, o); out.push(o);
}
// ---------- complément Wikidata : tombeaux, mausolées, maqams ----------
const WREL = { Q9268: 'jewish', Q432: 'muslim', Q483654: 'muslim', Q9585: 'muslim', Q5043: 'christian', Q9592: 'christian', Q1841: 'christian', Q35032: 'christian', Q101849: 'christian', Q178169: 'druze', Q211077: 'druze', Q1424: 'samaritan', Q205418: 'samaritan', Q81050: 'bahai' };
const sparql = `SELECT ?item ?coord ?rel ?prel ?he ?en ?ar WHERE {
  { ?item wdt:P31/wdt:P279* wd:Q381885 } UNION { ?item wdt:P31/wdt:P279* wd:Q162875 }
  FILTER NOT EXISTS { ?item wdt:P31 wd:Q321053 } FILTER NOT EXISTS { ?item wdt:P31 wd:Q5003624 } FILTER NOT EXISTS { ?item wdt:P31 wd:Q575759 }
  SERVICE wikibase:box { ?item wdt:P625 ?coord . bd:serviceParam wikibase:cornerSouthWest "Point(34.2 29.45)"^^geo:wktLiteral . bd:serviceParam wikibase:cornerNorthEast "Point(35.92 33.36)"^^geo:wktLiteral . }
  ?item wdt:P17 ?c . FILTER(?c IN (wd:Q801, wd:Q219060, wd:Q407199, wd:Q36678, wd:Q39760) || ?c = wd:Q858)
  OPTIONAL { ?item wdt:P140 ?rel }
  OPTIONAL { ?person wdt:P119 ?item . ?person wdt:P140 ?prel }
  OPTIONAL { ?item rdfs:label ?he FILTER(LANG(?he) = "he") } OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en) = "en") } OPTIONAL { ?item rdfs:label ?ar FILTER(LANG(?ar) = "ar") }
}`;
let W = null;
for (let i = 0; i < 3 && !W; i++) {
  try { const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(sparql), { headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' } }); if (r.ok) W = await r.json(); else { console.log('Wikidata HTTP', r.status); await sleep(10000); } } catch (e) { console.log('Wikidata', e.message); await sleep(10000); }
}
const byWd = new Map(out.filter(o => o.wd).map(o => [o.wd, o]));
let wAdded = 0, wEnriched = 0;
if (W) {
  const items = new Map();
  for (const b of W.results.bindings) {
    const qid = b.item.value.split('/').pop(), m = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(b.coord.value); if (!m) continue;
    const lon = +m[1], lat = +m[2];
    // Syrie (Q858) : seulement le Golan
    const it = items.get(qid) || { qid, lat, lon, he: '', en: '', ar: '', rels: new Set() };
    if (b.he) it.he = b.he.value; if (b.en) it.en = b.en.value; if (b.ar) it.ar = b.ar.value;
    if (b.rel) { const r = WREL[b.rel.value.split('/').pop()]; if (r) it.rels.add(r); }
    if (b.prel) { const r = WREL[b.prel.value.split('/').pop()]; if (r) (it.prels || (it.prels = new Set())).add(r); } // religion de la personne inhumée (P119)
    items.set(qid, it);
  }
  for (const it of items.values()) {
    if (it.lon > 35.58 && it.lat > 32.55 && it.lat < 33.36) { /* Golan : gardé */ } else if (it.lon > 35.58 && it.lat > 32.55) continue;
    const rel = it.rels.size === 1 ? [...it.rels][0] : (!it.rels.size && it.prels && it.prels.size === 1 ? [...it.prels][0] : null);
    const o = byWd.get(it.qid);
    if (o) { if (o.rel === 'unknown' && rel) { o.rel = rel; o.relBy = 'wikidata'; wEnriched++; } if (!o.n.he && it.he) o.n.he = it.he; continue; }
    const name = it.he || it.en || it.ar; if (!name || /^Q\d+$/.test(name)) continue;
    if (/אנדרט|^יד |הנצחה|הזיכרון|^גבעת|^מצפה|^גן |^בקעת|Memorial|Monument|نصب/i.test(name)) continue; // mémoriaux et lieux : pas des tombes
    // même tombe déjà venue d'OSM (même nom, à moins de 300 m)
    const near = out.find(x => Math.hypot((x.lat - it.lat) * 111000, (x.lon - it.lon) * 94000) < 400 && [x.n.he, x.n.en, x.n.name].some(v => v && (nk(v) === nk(it.he) || nk(v) === nk(it.en))));
    if (near) { if (!near.wd) near.wd = it.qid; if (near.rel === 'unknown' && rel) { near.rel = rel; near.relBy = 'wikidata'; wEnriched++; } continue; }
    let r2 = rel, by = rel ? 'wikidata' : null; if (!r2) { r2 = byName([it.he, it.en, it.ar].join(' | ')); by = r2 ? 'name' : null; }
    const w = { id: 'q' + it.qid.slice(1), lat: +it.lat.toFixed(5), lon: +it.lon.toFixed(5), n: Object.fromEntries(Object.entries({ he: it.he, en: it.en, ar: it.ar }).filter(([, v]) => v)), rel: r2 || 'unknown', wd: it.qid, src: 'wikidata' };
    if (by) w.relBy = by;
    out.push(w); wAdded++;
  }
  console.log('Wikidata', items.size, 'éléments ; ajoutés', wAdded, '; religion complétée', wEnriched);
} else console.log('::warning title=graves::Wikidata indisponible — OSM seul');
// hiloula / date de décès (calendrier hébreu) : tools/graves-hiloula.json, par id
const HIL = JSON.parse(await readFile(new URL('./graves-hiloula.json', import.meta.url), 'utf8')); delete HIL._doc;
const HM = { tishrei: 'תשרי', cheshvan: 'חשוון', kislev: 'כסלו', tevet: 'טבת', shevat: 'שבט', adar: 'אדר', adar1: 'אדר א׳', adar2: 'אדר ב׳', nisan: 'ניסן', iyar: 'אייר', sivan: 'סיוון', tamuz: 'תמוז', av: 'אב', elul: 'אלול' };
const gem = n => { if (n === 15) return 'ט״ו'; if (n === 16) return 'ט״ז'; const s = (n >= 30 ? 'ל' : n >= 20 ? 'כ' : n >= 10 ? 'י' : '') + (n % 10 ? 'אבגדהוזחט'[n % 10 - 1] : ''); return s.length > 1 ? s.slice(0, -1) + '״' + s.slice(-1) : s + '׳'; };
for (const o of out) { const h = HIL[o.id]; if (h) o.h = { ...h, he: gem(h.d) + ' ב' + HM[h.m] }; }
const lost = Object.keys(HIL).filter(id => !out.some(o => o.id === id)); if (lost.length) console.log('hiloula sans tombe (id changé ?)', lost.join(' '));
const counts = {}; for (const o of out) counts[o.rel] = (counts[o.rel] || 0) + 1;
await mkdir(new URL('../public/graves/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/graves/graves.json', import.meta.url), JSON.stringify({
  generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL ; Wikidata CC0',
  method: 'OpenStreetMap (historic=tomb, lieux nommés « קבר / מקאם / Tomb of… ») + Wikidata (tombeaux, mausolées, maqams). Religion : tag OSM ou Wikidata (P140), sinon déduite du nom (relBy=name), sinon non précisée. Cimetières exclus.',
  counts, places: out
}) + '\n');
console.log('tombes', out.length, JSON.stringify(counts), 'écartés', JSON.stringify(skipped));
