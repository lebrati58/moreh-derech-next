// Construit public/worship/worship.json : calque « בתי תפילה » de la carte (lieux de culte et communautés).
// Source : OpenStreetMap (ODbL). Il y a des milliers de synagogues et de mosquées de quartier : on ne garde que les lieux qui comptent pour un guide.
//   • synagogues, églises, mosquées : seulement si OSM les relie à Wikidata / Wikipédia, ou les dit historiques, patrimoniales ou touristiques ;
//   • monastères (amenity=monastery) : tous ;
//   • petites communautés — druzes, bahaïs, samaritains : tous leurs lieux de culte.
// La même règle pour les trois grandes religions ; nom hébreu obligatoire, jamais d'arabe à l'écran.
// Zone : Israël, Judée-Samarie, Golan ; hors zone : Gaza, Jordanie, Liban (tools/geo-zone.mjs).
// Usage : node tools/build-worship.mjs   (Internet ; exécuté par .github/workflows/worship.yml, puis tools/fiche-wiki.mjs worship)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { HE, overpass, elPos } from './geo-zone.mjs';
import { osmFacts } from './osm-facts.mjs';

export const TYPES = ['jewish', 'christian', 'monastery', 'muslim', 'druze', 'bahai', 'samaritan', 'other'];
const SMALL = /^(druze|bahai|samaritan)$/;
// Courant chrétien : étiquette OSM « denomination » → hébreu. Une valeur absente de la table n'est pas affichée (on n'invente pas).
export const DEN = { catholic: 'קתולית', roman_catholic: 'קתולית (לטינית)', greek_orthodox: 'יוונית־אורתודוקסית', orthodox: 'אורתודוקסית', russian_orthodox: 'רוסית־אורתודוקסית', romanian_orthodox: 'רומנית־אורתודוקסית', armenian_apostolic: 'ארמנית', armenian_catholic: 'ארמנית־קתולית', greek_catholic: 'יוונית־קתולית (מלכיתית)', melkite: 'יוונית־קתולית (מלכיתית)', maronite: 'מרונית', coptic_orthodox: 'קופטית', ethiopian_orthodox: 'אתיופית', syriac_orthodox: 'סורית־אורתודוקסית', syriac_catholic: 'סורית־קתולית', anglican: 'אנגליקנית', lutheran: 'לותרנית', protestant: 'פרוטסטנטית', baptist: 'בפטיסטית', presbyterian: 'פרסביטריאנית' };
// Sorte du lieu d'après ses étiquettes.
export function kind(t) {
  const r = t.religion || '';
  if (SMALL.test(r)) return r;
  if ((t.amenity === 'monastery' || t.historic === 'monastery' || t.building === 'monastery') && (!r || r === 'christian')) return 'monastery';
  if (r === 'jewish' || t.historic === 'synagogue') return 'jewish';
  if (r === 'christian' || t.historic === 'church') return 'christian';
  if (r === 'muslim' || t.historic === 'mosque') return 'muslim';
  return 'other';
}
// Le lieu compte-t-il pour un guide ? (règle identique pour toutes les religions)
export function notable(t) {
  if (SMALL.test(t.religion || '') || t.amenity === 'monastery') return true;
  return !!(t.wikidata || t.wikipedia || t.historic || t.heritage || /^(attraction|museum)$/.test(t.tourism || ''));
}
export function toPlace(el, pos) {
  const t = el.tags || {};
  if (!notable(t)) return null;
  const he = t['name:he'] || (HE.test(t.name || '') ? t.name : '');
  if (!he || !HE.test(he) || /[؀-ۿ]/.test(he)) return null;
  const o = { id: el.type[0] + el.id, lat: +pos.lat.toFixed(5), lon: +pos.lon.toFixed(5), n: { he: he.trim() }, t: kind(t) };
  if ((o.t === 'christian' || o.t === 'monastery') && DEN[t.denomination]) o.den = DEN[t.denomination];
  const f = osmFacts(t); if (f) o.f = f;
  if (/^Q\d+$/.test(t.wikidata || '')) o.wd = t.wikidata;
  if (t.wikipedia) o.wp = t.wikipedia;
  if (t['addr:city:he'] || HE.test(t['addr:city'] || '')) o.city = t['addr:city:he'] || t['addr:city'];
  return o;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const POW = 'nwr["amenity"="place_of_worship"]';
  const { elements } = await overpass([
    POW + '["wikidata"]', POW + '["wikipedia"]', POW + '["historic"]', POW + '["heritage"]', POW + '["tourism"~"^(attraction|museum)$"]',
    POW + '["religion"~"^(druze|bahai|samaritan)$"]',
    'nwr["amenity"="monastery"]', 'nwr["historic"~"^(synagogue|church|mosque|monastery)$"]',
  ], { min: 300, label: 'worship' });
  const seen = new Set(), out = [], counts = {}; let skipped = 0;
  for (const el of elements) {
    const pos = elPos(el); if (!pos) continue;
    const id = el.type[0] + el.id; if (seen.has(id)) continue; seen.add(id);
    const o = toPlace(el, pos); if (!o) { skipped++; continue; }
    counts[o.t] = (counts[o.t] || 0) + 1; out.push(o);
  }
  out.sort((a, b) => a.id < b.id ? -1 : 1);
  try { const prev = JSON.parse(await readFile(new URL('../public/worship/worship.json', import.meta.url), 'utf8')); if (out.length < prev.places.length * 0.9) { console.error('::error title=worship::liste incomplète (' + out.length + ' contre ' + prev.places.length + ')'); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
  await mkdir(new URL('../public/worship/', import.meta.url), { recursive: true });
  await writeFile(new URL('../public/worship/worship.json', import.meta.url), JSON.stringify({ generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL', method: 'OpenStreetMap : lieux de culte reliés à Wikidata / Wikipédia ou dits historiques, patrimoniaux ou touristiques ; tous les monastères ; tous les lieux druzes, bahaïs et samaritains. Nom hébreu obligatoire.', counts, places: out }) + '\n');
  console.log('בתי תפילה', out.length, JSON.stringify(counts), '; écartés (sans nom hébreu)', skipped, '; avec courant chrétien', out.filter(o => o.den).length);
  console.log('exemples', out.slice(0, 20).map(o => o.n.he).join(' | '));
}
