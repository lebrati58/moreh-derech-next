// Construit public/views/views.json : calque « תצפיות » de la carte (points de vue).
// Source : OpenStreetMap (ODbL), tourism=viewpoint. Seulement ceux qui ont un nom en hébreu (la carte est en hébreu, et un point de vue sans nom n'aide pas le guide).
// Pour chaque point : altitude, accessibilité, description (tools/osm-facts.mjs) et la direction du regard quand OSM la donne (étiquette « direction »).
// Zone : Israël, Judée-Samarie, Golan ; hors zone : Gaza, Jordanie, Liban (tools/geo-zone.mjs).
// Usage : node tools/build-views.mjs   (Internet ; exécuté par .github/workflows/views.yml, puis tools/fiche-wiki.mjs views)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { HE, overpass, elPos } from './geo-zone.mjs';
import { osmFacts } from './osm-facts.mjs';

const WIND = ['צפון', 'צפון־מזרח', 'מזרח', 'דרום־מזרח', 'דרום', 'דרום־מערב', 'מערב', 'צפון־מערב'];
const CARD = { N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5, S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5 };
const deg = s => { s = String(s).trim().toUpperCase(); if (s in CARD) return CARD[s]; if (/^\d{1,3}(\.\d+)?$/.test(s) && +s <= 360) return +s % 360; return null; };
const wind = d => WIND[Math.round(d / 45) % 8];
// Étiquette OSM « direction » → texte hébreu, ou '' si on ne la comprend pas.
// « 90 » ou « E » → מזרח ; « 45-135 » → milieu de l'arc, dans le sens des aiguilles ; « 0-360 » → vue sur tout l'horizon.
export function viewDir(v) {
  if (!v) return '';
  const parts = String(v).split(';')[0].split('-').map(deg);
  if (parts.some(x => x === null) || parts.length > 2) return '';
  if (parts.length === 1) return 'לכיוון ' + wind(parts[0]);
  const raw = String(v).split(';')[0].split('-').map(s => s.trim());
  const span = (parts[1] - parts[0] + 360) % 360 || (raw[0] !== raw[1] ? 360 : 0);
  if (span >= 300) return 'מבט היקפי, לכל הכיוונים';
  return 'לכיוון ' + wind((parts[0] + span / 2) % 360);
}
export function toPlace(el, pos) {
  const t = el.tags || {};
  const he = t['name:he'] || (HE.test(t.name || '') ? t.name : '');
  if (!he || !HE.test(he) || /[؀-ۿ]/.test(he)) return null;
  const o = { id: el.type[0] + el.id, lat: +pos.lat.toFixed(5), lon: +pos.lon.toFixed(5), n: { he: he.trim() } };
  const dir = viewDir(t.direction); if (dir) o.dir = dir;
  const f = osmFacts(t); if (f) o.f = f;
  if (/^Q\d+$/.test(t.wikidata || '')) o.wd = t.wikidata;
  if (t.wikipedia) o.wp = t.wikipedia;
  if (t['addr:city:he'] || HE.test(t['addr:city'] || '')) o.city = t['addr:city:he'] || t['addr:city'];
  return o;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { elements } = await overpass(['nwr["tourism"="viewpoint"]'], { min: 300, label: 'views' });
  const seen = new Set(), out = []; let skipped = 0;
  for (const el of elements) {
    const pos = elPos(el); if (!pos) continue;
    const id = el.type[0] + el.id; if (seen.has(id)) continue; seen.add(id);
    const o = toPlace(el, pos); if (!o) { skipped++; continue; }
    out.push(o);
  }
  out.sort((a, b) => a.id < b.id ? -1 : 1);
  try { const prev = JSON.parse(await readFile(new URL('../public/views/views.json', import.meta.url), 'utf8')); if (out.length < prev.places.length * 0.9) { console.error('::error title=views::liste incomplète (' + out.length + ' contre ' + prev.places.length + ')'); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
  await mkdir(new URL('../public/views/', import.meta.url), { recursive: true });
  await writeFile(new URL('../public/views/views.json', import.meta.url), JSON.stringify({ generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL', method: 'OpenStreetMap : tourism=viewpoint, seulement avec un nom hébreu.', places: out }) + '\n');
  console.log('תצפיות', out.length, '; sans nom hébreu', skipped, '; avec direction', out.filter(o => o.dir).length, '; avec altitude', out.filter(o => o.f && o.f.ele != null).length);
  console.log('exemples', out.slice(0, 20).map(o => o.n.he).join(' | '));
}
