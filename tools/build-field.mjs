// Construit public/field/field.json : calque « שירותים ומים » de la carte (ce qu'un guide cherche sur le terrain).
// Source : OpenStreetMap (ODbL). Cinq sortes de points :
//   wc     = toilettes publiques (amenity=toilets, sauf privées / réservées aux clients)
//   water  = eau potable (amenity=drinking_water, ou robinet man_made=water_tap + drinking_water=yes)
//   bus    = stationnement d'autocars (amenity=parking avec bus / tourist_bus / coach = designated|yes, ou parking_space=bus)
//   picnic = aires de pique-nique (tourism=picnic_site)
//   shade  = abris d'ombre (amenity=shelter de type picnic_shelter / sun_shelter / gazebo / pavilion ; pas les abribus)
// Un point n'a pas besoin de nom : sans nom hébreu, la carte affiche le nom de sa sorte (« שירותים », « מי שתייה »…).
// Zone : Israël, Judée-Samarie, Golan ; hors zone : Gaza, Jordanie, Liban (tools/geo-zone.mjs).
// Données de la communauté, non vérifiées : la fiche le dit. Usage : node tools/build-field.mjs (Internet ; .github/workflows/field.yml)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { HE, overpass, elPos, region } from './geo-zone.mjs';
import { osmFacts } from './osm-facts.mjs';

export const TYPES = ['wc', 'water', 'bus', 'picnic', 'shade'];
const AR = /[؀-ۿ]/;
const YES = /^(designated|yes)$/;
// Sorte d'un élément OSM d'après ses étiquettes, ou null s'il ne nous concerne pas.
export function kind(t) {
  if (/^(private|no|customers)$/.test(t.access || '')) return null;
  if (t.amenity === 'toilets') return 'wc';
  if (t.amenity === 'drinking_water' || (t.man_made === 'water_tap' && t.drinking_water === 'yes')) return t.drinking_water === 'no' ? null : 'water';
  if (t.amenity === 'parking' && (YES.test(t.bus || '') || YES.test(t.tourist_bus || '') || YES.test(t.coach || '') || t.parking === 'bus')) return 'bus';
  if (t.amenity === 'parking_space' && t.parking_space === 'bus') return 'bus';
  if (t.tourism === 'picnic_site') return 'picnic';
  if (t.amenity === 'shelter' && /^(picnic_shelter|sun_shelter|gazebo|pavilion)$/.test(t.shelter_type || '')) return 'shade';
  return null;
}
// Un point de la carte à partir d'un élément OSM (pos = { lat, lon } déjà contrôlé).
export function toPlace(el, pos) {
  const t = el.tags || {}, k = kind(t); if (!k) return null;
  const o = { id: el.type[0] + el.id, lat: +pos.lat.toFixed(5), lon: +pos.lon.toFixed(5), t: k };
  const he = t['name:he'] || (HE.test(t.name || '') ? t.name : '');
  if (he && !AR.test(he)) o.n = { he: he.trim() };
  const f = osmFacts(t) || {};
  // on ne garde que ce qui sert sur le terrain ; « toilets » / « water » sont redondants avec la sorte du point
  const keep = {}; for (const key of ['fee', 'charge', 'wc', 'oh', 'access', 'op']) if (f[key] !== undefined) keep[key] = f[key];
  if (k !== 'wc' && f.toilets !== undefined) keep.toilets = f.toilets;
  if (k !== 'water' && f.water !== undefined) keep.water = f.water;
  if (Object.keys(keep).length) o.f = keep;
  return o;
}
// Contrôle avant publication : renvoie la liste des erreurs (vide = bon).
export function auditField(d, prev) {
  const E = [], c = d.counts || {}, ids = new Set();
  if (!/OpenStreetMap/.test(d.license || '')) E.push('licence absente');
  if (d.verified !== false) E.push('le fichier doit dire verified:false (données de la communauté)');
  for (const p of d.places) {
    if (!TYPES.includes(p.t)) E.push('sorte inconnue ' + p.id);
    if (!(p.lat > 29.4 && p.lat < 33.4 && p.lon > 34.2 && p.lon < 35.95)) E.push('hors cadre ' + p.id);
    if (p.n && (!HE.test(p.n.he) || AR.test(p.n.he))) E.push('nom non hébreu ' + p.id);
    if (ids.has(p.id)) E.push('doublon ' + p.id); ids.add(p.id);
    if (E.length > 20) break;
  }
  if ((c.wc || 0) < 300) E.push('trop peu de toilettes : ' + (c.wc || 0));
  if ((c.water || 0) < 300) E.push('trop peu de points d’eau : ' + (c.water || 0));
  if ((d.regions?.yesha || 0) < 10) E.push('Judée-Samarie presque vide : ' + (d.regions?.yesha || 0));
  if ((d.regions?.golan || 0) < 5) E.push('Golan presque vide : ' + (d.regions?.golan || 0));
  if (prev && d.places.length < prev.places.length * 0.9) E.push('liste incomplète (' + d.places.length + ' contre ' + prev.places.length + ')');
  return E;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { elements } = await overpass([
    'nwr["amenity"="toilets"]', 'nwr["amenity"="drinking_water"]', 'nwr["man_made"="water_tap"]["drinking_water"="yes"]',
    'nwr["amenity"="parking"]["bus"~"^(designated|yes)$"]', 'nwr["amenity"="parking"]["tourist_bus"~"^(designated|yes)$"]', 'nwr["amenity"="parking"]["coach"~"^(designated|yes)$"]', 'nwr["amenity"="parking"]["parking"="bus"]', 'nwr["amenity"="parking_space"]["parking_space"="bus"]',
    'nwr["tourism"="picnic_site"]', 'nwr["amenity"="shelter"]["shelter_type"~"^(picnic_shelter|sun_shelter|gazebo|pavilion)$"]',
  ], { min: 1000, label: 'field' });
  const seen = new Set(), out = [], counts = {}, regions = {}; let acc = 0, named = 0;
  for (const el of elements) {
    const pos = elPos(el); if (!pos) continue;
    const o = toPlace(el, pos); if (!o || seen.has(o.id)) continue; seen.add(o.id);
    counts[o.t] = (counts[o.t] || 0) + 1; const r = region(o.lat, o.lon); regions[r] = (regions[r] || 0) + 1;
    if (o.f && o.f.wc === 1) acc++; if (o.n) named++;
    out.push(o);
  }
  out.sort((a, b) => a.id < b.id ? -1 : 1);
  const d = { generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL', verified: false,
    method: 'OpenStreetMap : toilettes publiques, eau potable, stationnement d’autocars, aires de pique-nique, abris d’ombre. Données de la communauté, non vérifiées sur place.',
    counts, regions, accCount: acc, places: out };
  let prev = null; try { prev = JSON.parse(await readFile(new URL('../public/field/field.json', import.meta.url), 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  const E = auditField(d, prev);
  if (E.length) { for (const e of E) console.error('::error title=field::' + e); process.exit(1); }
  await mkdir(new URL('../public/field/', import.meta.url), { recursive: true });
  await writeFile(new URL('../public/field/field.json', import.meta.url), JSON.stringify(d) + '\n');
  console.log('שטח', out.length, JSON.stringify(counts), 'régions', JSON.stringify(regions), '; accessibles', acc, '; avec un nom hébreu', named);
}
