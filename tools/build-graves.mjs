// Construit public/graves/graves.json : calque « קברים » de la carte (tombes et tombeaux de saints, toutes religions).
// Source : OpenStreetMap (ODbL) — historic=tomb, et lieux de culte dont le nom dit « tombe » / « maqam ».
// Zone : Israël, territoires palestiniens (Judée-Samarie, où sont Rachel, Makhpéla, Joseph…) et plateau du Golan.
// Religion : le tag OSM « religion » ; sinon déduite du nom (mots-clés), et alors marquée relBy:'name' ; sinon « non précisée ».
// Usage : node tools/build-graves.mjs   (Internet ; exécuté par .github/workflows/graves.yml)
import { writeFile, mkdir } from 'node:fs/promises';
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const NAMERX = 'קבר|מקאם|Tomb|Maqam|Kever|Qabr|مقام|قبر|ضريح';
const q = `[out:json][timeout:240];
(area["ISO3166-1"="IL"][admin_level=2];area["ISO3166-1"="PS"][admin_level=2];)->.a;
(nwr["historic"="tomb"](area.a);nwr["historic"="tomb"](32.55,35.58,33.35,35.92);
 nwr["amenity"="place_of_worship"]["name"~"${NAMERX}"](area.a);nwr["amenity"="place_of_worship"]["name"~"${NAMERX}"](32.55,35.58,33.35,35.92);
 nwr["historic"~"^(memorial|archaeological_site)$"]["name"~"קבר |^Tomb of|Kever |مقام"](area.a););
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
  if (/מקאם|مقام|ضريح|נבי |Nabi |Nebi |Sheikh|Sheik|שייח|שיח'|ש'יח'|Imam|אימאם|אל-/i.test(s)) return 'muslim';
  if (/רבי |רבנו|הרב |ר' |צדיק|אבינו|אמנו|Rabbi|Kever|Tzadik|הנביא|Rav /i.test(s)) return 'jewish';
  return null;
};
const BOX = { s: 29.45, n: 33.36, w: 34.2, e: 35.92 };
const seen = new Map(), out = [], skipped = { noname: 0, cemetery: 0, dup: 0, box: 0 };
for (const el of j.elements) {
  const t = el.tags || {}, lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  if (lat == null || lat < BOX.s || lat > BOX.n || lon < BOX.w || lon > BOX.e) { skipped.box++; continue; }
  const n = { he: t['name:he'] || '', en: t['name:en'] || '', ar: t['name:ar'] || '', fr: t['name:fr'] || '', ru: t['name:ru'] || '', name: t.name || '' };
  if (!n.he && !n.en && !n.name) { skipped.noname++; continue; }
  if (t.landuse === 'cemetery' || t.amenity === 'grave_yard') { skipped.cemetery++; continue; } // cimetières : hors sujet (on veut les tombes nommées)
  const all = Object.values(n).filter(Boolean).join(' | ');
  let rel = REL[t.religion] || null, relBy = rel ? 'tag' : null;
  if (!rel && t.religion) { rel = 'other'; relBy = 'tag'; }
  if (!rel) { rel = byName(all); relBy = rel ? 'name' : null; }
  const key = t.wikidata || (n.he || n.name || n.en).replace(/\s+/g, ' ').trim().toLowerCase();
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
const counts = {}; for (const o of out) counts[o.rel] = (counts[o.rel] || 0) + 1;
await mkdir(new URL('../public/graves/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/graves/graves.json', import.meta.url), JSON.stringify({
  generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL',
  method: 'OpenStreetMap : historic=tomb et lieux de culte nommés « tombe / maqam ». Religion : tag OSM, sinon déduite du nom (relBy=name), sinon non précisée. Cimetières exclus.',
  counts, places: out
}) + '\n');
console.log('tombes', out.length, JSON.stringify(counts), 'écartés', JSON.stringify(skipped));
