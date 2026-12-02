// Construit public/swim/swim.json : calque « רחצה » (où se baigner) de la carte.
// Source : OpenStreetMap (ODbL) : plages (natural=beach, leisure=beach_resort), lieux de baignade (leisure=bathing_place),
// toutes les sources nommées (baignade confirmée ou non : champ bath), vasques et bassins naturels nommés (natural=water « בריכת / גב… »), piscines ouvertes au public et parcs aquatiques.
// Type (filtre) : ים (Méditerranée, mer Rouge), כנרת, ים המלח, מעיינות, בריכות ; d'après l'étiquette et la position.
// Seulement les lieux qui ont un nom hébreu. Zone : Israël, Judée-Samarie, Golan.
// Usage : node tools/build-swim.mjs   (Internet ; exécuté par .github/workflows/swim.yml)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const BOX = { s: 29.45, n: 33.36, w: 34.2, e: 35.92 };
const HE = /[א-ת]/;
// Judée-Samarie : demandée aussi par ses coordonnées (31.34,34.88,32.56,35.56), car la zone OSM « PS » ne renvoie rien.
const q = `[out:json][timeout:240];
(area["ISO3166-1"="IL"][admin_level=2];area["ISO3166-1"="PS"][admin_level=2];)->.a;
(nwr["natural"="beach"]["name"](area.a);nwr["natural"="beach"]["name"](31.34,34.88,32.56,35.56);
 nwr["leisure"="beach_resort"](area.a);nwr["leisure"="beach_resort"](31.34,34.88,32.56,35.56);
 nwr["leisure"="bathing_place"](area.a);nwr["leisure"="bathing_place"](31.34,34.88,32.56,35.56);
 nwr["natural"="spring"]["swimming"="yes"](area.a);nwr["natural"="spring"]["swimming"="yes"](31.34,34.88,32.56,35.56);
 nwr["natural"="spring"]["bathing"="yes"](area.a);nwr["natural"="spring"]["bathing"="yes"](31.34,34.88,32.56,35.56);
 nwr["natural"="spring"]["name"](area.a);nwr["natural"="spring"]["name"](31.34,34.88,32.56,35.56);
 nwr["natural"="water"]["name"~"בריכת|בריכה|גב |גבי |גבים|גב$|מקווה|טבילה"](area.a);nwr["natural"="water"]["name"~"בריכת|בריכה|גב |גבי |גבים|גב$|מקווה|טבילה"](31.34,34.88,32.56,35.56);
 nwr["natural"="spring"]["name"](32.55,35.58,33.35,35.92);
 nwr["leisure"="water_park"](area.a);nwr["leisure"="water_park"](31.34,34.88,32.56,35.56);
 nwr["leisure"="swimming_pool"]["access"~"^(yes|public|customers|permissive)$"]["name"](area.a);nwr["leisure"="swimming_pool"]["access"~"^(yes|public|customers|permissive)$"]["name"](31.34,34.88,32.56,35.56);
 nwr["leisure"="sports_centre"]["sport"~"swimming"]["name"](area.a);nwr["leisure"="sports_centre"]["sport"~"swimming"]["name"](31.34,34.88,32.56,35.56);
 nwr["natural"="beach"]["name"](32.55,35.58,33.35,35.92);
 nwr["leisure"="bathing_place"](32.55,35.58,33.35,35.92);
 nwr["natural"="spring"]["swimming"="yes"](32.55,35.58,33.35,35.92););
out center tags;`;
let j = null;
for (let round = 0; round < 4 && !j; round++) for (const ep of ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter']) {
  try {
    const r = await fetch(ep, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) });
    if (!r.ok) { console.log('HTTP', r.status, ep); await sleep(8000); continue; }
    const t = await r.json(); if (!t.remark && (t.elements || []).length > 30) { j = t; console.log('OK', ep, t.elements.length); break; }
    console.log('trop peu / remarque', ep, (t.elements || []).length, t.remark || '');
  } catch (e) { console.log(ep, e.message); await sleep(8000); }
}
if (!j) { console.error('Overpass indisponible'); process.exit(1); }
const inB = (lat, lon, s, n, w, e) => lat >= s && lat <= n && lon >= w && lon <= e;
const kind = (t, lat, lon) => {
  if (t.leisure === 'swimming_pool' || t.leisure === 'water_park' || t.leisure === 'sports_centre') return 'pool';
  if (t.natural === 'spring' || t.natural === 'water') return 'spring';
  if (inB(lat, lon, 32.68, 32.93, 35.5, 35.67)) return 'kinneret';
  if (inB(lat, lon, 30.9, 31.8, 35.33, 35.6)) return 'deadsea';
  if (lon < 34.98 || lat < 29.62) return 'sea';
  if (t.leisure === 'bathing_place' || /עין|מעיין|בריכת|גב |נחל/.test(t.name || '')) return 'spring';
  return 'other';
};
const telIL = v => { const d = String(v || '').split(/[;,]/)[0].replace(/[^\d+]/g, ''); if (d.length < 7) return null; const loc = d.startsWith('+972') ? '0' + d.slice(4) : d.startsWith('972') ? '0' + d.slice(3) : d; return { tel: d.startsWith('0') ? '+972' + d.slice(1) : d, show: loc.replace(/^(0(?:5\d|7\d))(\d{3})(\d{4})$/, '$1-$2-$3').replace(/^(0[2-489])(\d{3})(\d{4})$/, '$1-$2-$3') }; };
const nk = v => String(v || '').replace(/["'׳״\-־]/g, ' ').replace(/\s+/g, ' ').trim();
const out = [], seen = new Set(); let noHe = 0;
for (const el of j.elements) {
  const t = el.tags || {}, lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  if (lat == null || lat < BOX.s || lat > BOX.n || lon < BOX.w || lon > BOX.e) continue;
  const id = el.type[0] + el.id; if (seen.has(id)) continue; seen.add(id);
  const he = t['name:he'] || (HE.test(t.name || '') ? t.name : '');
  if (!he) { noHe++; continue; }
  const o = { id, lat: +lat.toFixed(5), lon: +lon.toFixed(5), n: { he }, t: kind(t, lat, lon) };
  // sources et vasques : baignade confirmée seulement par swimming/bathing=yes, leisure=bathing_place, ou un nom de bassin
  if (o.t === 'spring') o.bath = t.swimming === 'yes' || t.bathing === 'yes' || t.leisure === 'bathing_place' || /בריכת|בריכה|גב |גבי |גבים|מקווה|טבילה/.test(he) ? 1 : 0;
  if (t.natural === 'water') o.pool = 1;
  if (t.supervised === 'yes' || t.lifeguard === 'yes' || t.leisure === 'beach_resort') o.guard = 1;
  if (t.supervised === 'no' || t.lifeguard === 'no') o.guard = 0;
  if (t.fee === 'yes') o.fee = 1; else if (t.fee === 'no') o.fee = 0;
  if (t.female === 'yes' || /נפרד|נשים/.test(he)) o.sep = 1;
  if (t.dog === 'yes') o.dog = 1;
  const ph = telIL(t.phone || t['contact:phone']); if (ph) o.phone = ph;
  const web = t.website || t['contact:website']; if (web && /^https?:\/\//.test(web)) o.web = web;
  if (t.wikidata) o.wd = t.wikidata;
  if (t.wikipedia) o.wp = t.wikipedia;
  // une même plage est souvent une surface + un point : même nom à moins de 600 m → un seul
  if (out.some(x => nk(x.n.he) === nk(he) && Math.hypot((x.lat - o.lat) * 111000, (x.lon - o.lon) * 94000) < 600)) continue;
  out.push(o);
}
const counts = {}; for (const o of out) counts[o.t] = (counts[o.t] || 0) + 1;
try { const prev = JSON.parse(await readFile(new URL('../public/swim/swim.json', import.meta.url), 'utf8')); if (out.length < prev.places.length * 0.93) { console.error('::error title=swim::liste incomplète (' + out.length + ' contre ' + prev.places.length + ')'); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
await mkdir(new URL('../public/swim/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/swim/swim.json', import.meta.url), JSON.stringify({ generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL', method: 'OpenStreetMap : plages, lieux de baignade, sources (swimming/bathing=yes), piscines publiques, parcs aquatiques. Type d’après l’étiquette et la position. Seulement avec un nom hébreu.', counts, places: out }) + '\n');
console.log('רחצה', out.length, JSON.stringify(counts), '; sans nom hébreu', noHe, '; avec מציל', out.filter(o => o.guard === 1).length, '; sources où la baignade est confirmée', out.filter(o => o.bath === 1).length, '/', out.filter(o => o.t === 'spring').length);
console.log('exemples', out.filter(o => o.t !== 'pool').slice(0, 25).map(o => o.n.he).join(' | '));
