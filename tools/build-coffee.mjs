// Construit public/coffee/coffee.json : calque « עגלות קפה » de la carte.
// Source : OpenStreetMap (ODbL). Une « עגלת קפה » = café ambulant / en plein air : amenity=cafe avec street_vendor / mobile / kiosk,
// ou dont le nom dit עגלה / עגלת / קרוואן / food truck / coffee cart ; et les kiosques à café (shop=kiosk + cuisine=coffee).
// Seulement ceux qui ont un nom (l'hébreu de préférence). Zone : Israël, Judée-Samarie, Golan ; hors zone : Gaza, Jordanie, Liban (tools/geo-zone.mjs).
// Usage : node tools/build-coffee.mjs   (Internet ; exécuté par .github/workflows/coffee.yml)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { HE, overpass, elPos } from './geo-zone.mjs';
import { osmFacts } from './osm-facts.mjs';
const NAME = 'עגלת|עגלה|עגלות|קרוואן|טראק|קיוסק|Coffee ?Cart|Food ?Truck|Caravan|Kiosk';
const { elements, abroad } = await overpass([
  'nwr["amenity"="cafe"]["street_vendor"="yes"]',
  'nwr["amenity"="cafe"]["mobile"="yes"]',
  'nwr["amenity"="cafe"]["kiosk"="yes"]',
  `nwr["amenity"="cafe"]["name"~"${NAME}",i]`,
  `nwr["amenity"="cafe"]["name:he"~"${NAME}",i]`,
  'nwr["shop"="kiosk"]["cuisine"~"coffee"]',
], { min: 5, label: 'coffee' });
const j = { elements };
const telIL = v => { const d = String(v || '').split(/[;,]/)[0].replace(/[^\d+]/g, ''); if (d.length < 7) return null; const loc = d.startsWith('+972') ? '0' + d.slice(4) : d.startsWith('972') ? '0' + d.slice(3) : d; return { tel: d.startsWith('0') ? '+972' + d.slice(1) : d, show: loc.replace(/^(0(?:5\d|7\d))(\d{3})(\d{4})$/, '$1-$2-$3').replace(/^(0[2-489])(\d{3})(\d{4})$/, '$1-$2-$3') }; };
const seen = new Set(), out = []; let noName = 0, noHe = 0;
for (const el of j.elements) {
  const t = el.tags || {}, pos = elPos(el); if (!pos) continue;
  const { lat, lon } = pos;
  const id = el.type[0] + el.id; if (seen.has(id)) continue; seen.add(id);
  const he = t['name:he'] || (HE.test(t.name || '') ? t.name : '');
  if (!t.name && !he) { noName++; continue; }
  if (!he) { noHe++; continue; } // la carte est en hébreu
  const o = { id, lat: +lat.toFixed(5), lon: +lon.toFixed(5), n: { he } };
  if (t.opening_hours) o.ohRaw = t.opening_hours;
  const ph = telIL(t.phone || t['contact:phone'] || t['contact:mobile']); if (ph) o.phone = ph;
  const web = t.website || t['contact:website'] || t['contact:facebook'] || t['contact:instagram']; if (web && /^https?:\/\//.test(web)) o.web = web;
  if (t['diet:kosher'] === 'yes' || t.kosher === 'yes') o.kosher = 1;
  { const f = osmFacts(t); if (f) o.f = f; }
  if (t['addr:city:he'] || HE.test(t['addr:city'] || '')) o.city = t['addr:city:he'] || t['addr:city'];
  out.push(o);
}
try { const prev = JSON.parse(await readFile(new URL('../public/coffee/coffee.json', import.meta.url), 'utf8')); if (out.length < prev.places.length * 0.9) { console.error('::error title=coffee::liste incomplète (' + out.length + ' contre ' + prev.places.length + ')'); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
await mkdir(new URL('../public/coffee/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/coffee/coffee.json', import.meta.url), JSON.stringify({ generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL', method: 'OpenStreetMap : amenity=cafe ambulant (street_vendor/mobile/kiosk ou nom « עגלת / עגלה / קרוואן… ») et kiosques à café ; seulement avec un nom hébreu.', places: out }) + '\n');
console.log('עגלות קפה', out.length, '; sans nom', noName, '; sans nom hébreu', noHe);
console.log('exemples', out.slice(0, 25).map(o => o.n.he).join(' | '));
