// Construit public/coffee/coffee.json : calque « עגלות קפה » de la carte.
// Source : OpenStreetMap (ODbL). Une « עגלת קפה » = café ambulant / en plein air : amenity=cafe avec street_vendor / mobile / kiosk,
// ou dont le nom dit עגלה / עגלת / קרוואן / food truck / coffee cart ; et les kiosques à café (shop=kiosk + cuisine=coffee).
// Seulement ceux qui ont un nom (l'hébreu de préférence). Zone : Israël, Judée-Samarie, Golan.
// Usage : node tools/build-coffee.mjs   (Internet ; exécuté par .github/workflows/coffee.yml)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const BOX = { s: 29.45, n: 33.36, w: 34.2, e: 35.92 };
const HE = /[א-ת]/;
const NAME = 'עגלת|עגלה|עגלות|קרוואן|טראק|קיוסק|Coffee ?Cart|Food ?Truck|Caravan|Kiosk';
// Judée-Samarie : demandée aussi par ses coordonnées (31.34,34.88,32.56,35.56), car la zone OSM « PS » ne renvoie rien.
const q = `[out:json][timeout:240];
(area["ISO3166-1"="IL"][admin_level=2];area["ISO3166-1"="PS"][admin_level=2];)->.a;
(nwr["amenity"="cafe"]["street_vendor"="yes"](area.a);nwr["amenity"="cafe"]["street_vendor"="yes"](31.34,34.88,32.56,35.56);
 nwr["amenity"="cafe"]["mobile"="yes"](area.a);nwr["amenity"="cafe"]["mobile"="yes"](31.34,34.88,32.56,35.56);
 nwr["amenity"="cafe"]["kiosk"="yes"](area.a);nwr["amenity"="cafe"]["kiosk"="yes"](31.34,34.88,32.56,35.56);
 nwr["amenity"="cafe"]["name"~"${NAME}",i](area.a);nwr["amenity"="cafe"]["name"~"${NAME}",i](31.34,34.88,32.56,35.56);
 nwr["amenity"="cafe"]["name:he"~"${NAME}",i](area.a);nwr["amenity"="cafe"]["name:he"~"${NAME}",i](31.34,34.88,32.56,35.56);
 nwr["shop"="kiosk"]["cuisine"~"coffee"](area.a);nwr["shop"="kiosk"]["cuisine"~"coffee"](31.34,34.88,32.56,35.56);
 nwr["amenity"="cafe"]["street_vendor"="yes"](32.55,35.58,33.35,35.92);
 nwr["amenity"="cafe"]["name"~"${NAME}",i](32.55,35.58,33.35,35.92););
out center tags;`;
let j = null;
for (let round = 0; round < 4 && !j; round++) for (const ep of ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter']) {
  try {
    const r = await fetch(ep, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) });
    if (!r.ok) { console.log('HTTP', r.status, ep); await sleep(8000); continue; }
    const t = await r.json(); if (!t.remark) { j = t; console.log('OK', ep, (t.elements || []).length); break; }
    console.log('remarque', ep, t.remark);
  } catch (e) { console.log(ep, e.message); await sleep(8000); }
}
if (!j) { console.error('Overpass indisponible'); process.exit(1); }
const telIL = v => { const d = String(v || '').split(/[;,]/)[0].replace(/[^\d+]/g, ''); if (d.length < 7) return null; const loc = d.startsWith('+972') ? '0' + d.slice(4) : d.startsWith('972') ? '0' + d.slice(3) : d; return { tel: d.startsWith('0') ? '+972' + d.slice(1) : d, show: loc.replace(/^(0(?:5\d|7\d))(\d{3})(\d{4})$/, '$1-$2-$3').replace(/^(0[2-489])(\d{3})(\d{4})$/, '$1-$2-$3') }; };
const seen = new Set(), out = []; let noName = 0, noHe = 0;
for (const el of j.elements) {
  const t = el.tags || {}, lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  if (lat == null || lat < BOX.s || lat > BOX.n || lon < BOX.w || lon > BOX.e) continue;
  const id = el.type[0] + el.id; if (seen.has(id)) continue; seen.add(id);
  const he = t['name:he'] || (HE.test(t.name || '') ? t.name : '');
  if (!t.name && !he) { noName++; continue; }
  if (!he) { noHe++; continue; } // la carte est en hébreu
  const o = { id, lat: +lat.toFixed(5), lon: +lon.toFixed(5), n: { he } };
  if (t.opening_hours) o.ohRaw = t.opening_hours;
  const ph = telIL(t.phone || t['contact:phone'] || t['contact:mobile']); if (ph) o.phone = ph;
  const web = t.website || t['contact:website'] || t['contact:facebook'] || t['contact:instagram']; if (web && /^https?:\/\//.test(web)) o.web = web;
  if (t['diet:kosher'] === 'yes' || t.kosher === 'yes') o.kosher = 1;
  if (t['addr:city:he'] || HE.test(t['addr:city'] || '')) o.city = t['addr:city:he'] || t['addr:city'];
  out.push(o);
}
try { const prev = JSON.parse(await readFile(new URL('../public/coffee/coffee.json', import.meta.url), 'utf8')); if (out.length < prev.places.length * 0.9) { console.error('::error title=coffee::liste incomplète (' + out.length + ' contre ' + prev.places.length + ')'); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
await mkdir(new URL('../public/coffee/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/coffee/coffee.json', import.meta.url), JSON.stringify({ generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL', method: 'OpenStreetMap : amenity=cafe ambulant (street_vendor/mobile/kiosk ou nom « עגלת / עגלה / קרוואן… ») et kiosques à café ; seulement avec un nom hébreu.', places: out }) + '\n');
console.log('עגלות קפה', out.length, '; sans nom', noName, '; sans nom hébreu', noHe);
console.log('exemples', out.slice(0, 25).map(o => o.n.he).join(' | '));
