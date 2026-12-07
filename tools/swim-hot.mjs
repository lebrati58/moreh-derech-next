// Fusionne content/swim-hot.json (sources chaudes : fiches écrites à la main, sourcées) dans le calque רחצה.
// Appelé par tools/build-swim.mjs après la lecture d'OpenStreetMap, pour que la mention ♨️ survive à chaque régénération.
// Seul : node tools/swim-hot.mjs            → refusionne dans le public/swim/swim.json existant (hors ligne)
//        node tools/swim-hot.mjs --resolve  → précise aussi les positions « approx » avec OpenStreetMap (Internet)
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const nk = v => String(v || '').replace(/["'׳״\-־–()]/g, ' ').replace(/\s+/g, ' ').trim();
const FICHE = ['hot', 'temp', 'water', 'know', 'best', 'cost', 'hours', 'access', 'warn', 'src', 'city', 'approx'];
export const loadHot = async () => JSON.parse(await readFile(new URL('../content/swim-hot.json', import.meta.url), 'utf8'));
const telIL = v => { const d = String(v).replace(/[^\d]/g, ''); return { tel: '+972' + d.slice(1), show: v }; };

// Position : cherche le nom dans OpenStreetMap (Nominatim), seulement à moins de ~6 km de la position approximative.
export async function resolveHot(hot) {
  let ok = 0, ko = 0;
  for (const h of hot.places) {
    if (!h.approx || !h.q) continue;
    let hit = null;
    for (const q of h.q) {
      try {
        const vb = [h.lon - 0.07, h.lat + 0.055, h.lon + 0.07, h.lat - 0.055].join(',');
        const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&bounded=1&accept-language=he&viewbox=' + vb + '&q=' + encodeURIComponent(q), { headers: { 'User-Agent': UA } });
        await sleep(1300);
        if (!r.ok) continue;
        const j = await r.json();
        if (j[0] && isFinite(+j[0].lat)) { hit = j[0]; break; }
      } catch { await sleep(1300); }
    }
    if (hit) { h.lat = +(+hit.lat).toFixed(5); h.lon = +(+hit.lon).toFixed(5); delete h.approx; ok++; } else ko++;
  }
  console.log('♨️ positions précisées par OpenStreetMap', ok, '; restées approximatives', ko);
  return hot;
}

// Fusion : enrichit le lieu OSM indiqué (osm) ou un lieu de même nom à moins de 600 m ; sinon ajoute la fiche.
export function mergeHot(places, hot) {
  const out = places.filter(p => !String(p.id).startsWith('hot-')).map(p => { const c = { ...p }; for (const k of FICHE) if (k !== 'city') delete c[k]; return c; });
  for (const h of hot.places) {
    let p = (h.osm && out.find(x => x.id === h.osm)) || out.find(x => nk(x.n.he) === nk(h.n.he) && Math.hypot((x.lat - h.lat) * 111000, (x.lon - h.lon) * 94000) < 600);
    if (!p) { p = { id: h.id, lat: h.lat, lon: h.lon, n: { he: h.n.he }, t: h.t }; out.push(p); }
    else { p.n = { he: h.n.he }; p.t = h.t; }
    for (const k of FICHE) if (h[k] != null) p[k] = h[k];
    for (const k of ['fee', 'sep', 'guard', 'web']) if (h[k] != null) p[k] = h[k];
    if (h.phone) p.phone = telIL(h.phone);
    // bath : 0 dans la fiche = on ne s'y baigne pas (eau brûlante) : le lieu reste sur la carte pour le guide, sans dire « רחצה »
    if (p.t === 'spring') p.bath = h.bath === 0 ? 0 : 1;
  }
  return out;
}
export const countsOf = places => { const c = {}; for (const o of places) c[o.t] = (c[o.t] || 0) + 1; return c; };
export const hotCount = places => places.filter(o => o.hot).length;

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const F = new URL('../public/swim/swim.json', import.meta.url);
  const d = JSON.parse(await readFile(F, 'utf8'));
  let hot = await loadHot();
  if (process.argv.includes('--resolve')) hot = await resolveHot(hot);
  d.places = mergeHot(d.places, hot); d.counts = countsOf(d.places); d.hotCount = hotCount(d.places); d.hotChecked = hot.checked;
  await writeFile(F, JSON.stringify(d) + '\n');
  console.log('♨️', d.hotCount, 'lieux chauds sur', d.places.length);
}
