// Robot « noms de lieux en hébreu » : construit public/labels/labels.json pour public/he-labels.js.
// Règle de Lionel (2026-12-07) : la carte n'écrit aucun nom en arabe ; tout est en hébreu, localités palestiniennes comprises.
// Source des noms, dans l'ordre : 1. tools/labels-names.json (saisie à la main, avec sa source) · 2. étiquette « name:he » d'OpenStreetMap ·
// 3. étiquette « name » si elle est déjà en hébreu · 4. libellé hébreu de Wikidata (quand le lieu OSM porte un identifiant Wikidata).
// Rien n'est translittéré par le robot : un lieu sans nom hébreu connu n'est pas écrit, et il est listé dans le rapport.
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { UA, sleep } from './geo-zone.mjs';

const OUT = 'public/labels/labels.json';
const HE_ONLY = /^[א-ת0-9 '"׳״()\-־.]+$/, HAS_HE = /[א-ת]/;
const clean = v => String(v || '').replace(/[֑-ׇ‎‏]/g, '').replace(/\s+/g, ' ').trim();
const he = v => { v = clean(v); return v && HAS_HE.test(v) && HE_ONLY.test(v) && v.length <= 32 ? v : ''; };

// Pays voisins visibles sur la carte : nom hébreu et point d'écriture approché (simple repère, pas une frontière).
const COUNTRIES = [[31.35, 34.9, 'ישראל'], [31.2, 36.6, 'ירדן'], [33.9, 35.85, 'לבנון'], [34.6, 38.2, 'סוריה'], [29.6, 33.2, 'מצרים'], [35.0, 33.2, 'קפריסין'], [27.0, 38.5, 'ערב הסעודית'], [38.4, 35.0, 'טורקיה'], [33.0, 43.0, 'עיראק']];

// Zone détaillée (Israël, Judée-Samarie, Golan, Gaza, abords) · villes des pays voisins · grandes villes de toute la carte.
const QUERY = `[out:json][timeout:240];
(
  node["place"~"^(city|town|village|hamlet|suburb|neighbourhood)$"](29.3,34.1,33.5,36.0);
  node["place"~"^(city|town)$"](27.5,31.5,35.5,38.5);
  node["place"="city"](24,26,40,46);
);
out;`;
const ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'];
async function overpass() {
  for (let round = 0; round < 5; round++) {
    if (round) { console.log('pause avant un nouveau tour', round * 45, 's'); await sleep(round * 45000); }
    for (const ep of ENDPOINTS) {
      try {
        const r = await fetch(ep, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(QUERY), signal: AbortSignal.timeout(260000) });
        if (!r.ok) { console.log('HTTP', r.status, ep); await sleep(8000); continue; }
        const t = await r.json(), els = t.elements || [];
        if (t.remark || els.length < 1500) { console.log('réponse incomplète', ep, els.length, t.remark || ''); await sleep(4000); continue; }
        console.log('OK', ep, els.length, 'lieux'); return els;
      } catch (e) { console.log(ep, e.message); await sleep(8000); }
    }
  }
  console.error('::error title=labels::Overpass indisponible : données gardées'); process.exit(1);
}
// Libellés hébreux de Wikidata, par paquets de 50 ; une panne de Wikidata ne bloque pas le robot (ces lieux restent sans nom).
async function wikidataHe(ids) {
  const out = {};
  for (let i = 0; i < ids.length; i += 50) {
    const u = 'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels&languages=he&ids=' + ids.slice(i, i + 50).join('|');
    try { const r = await fetch(u, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(30000) }); const j = await r.json(); for (const [q, e] of Object.entries(j.entities || {})) { const v = he(e.labels?.he?.value); if (v) out[q] = v; } }
    catch (e) { console.log('wikidata', e.message); }
    await sleep(400);
  }
  return out;
}

const manual = existsSync('tools/labels-names.json') ? JSON.parse(readFileSync('tools/labels-names.json', 'utf8')).names || {} : {};
const els = (await overpass()).filter(e => e.type === 'node' && e.tags?.place && e.lat != null);
const local = e => e.lat > 29.3 && e.lat < 33.5 && e.lon > 34.1 && e.lon < 36.0;
const nameOf = e => he(manual['node/' + e.id]?.he) || he(e.tags['name:he']) || he(e.tags.name);
const need = [...new Set(els.filter(e => !nameOf(e) && /^Q\d+$/.test(e.tags.wikidata || '')).map(e => e.tags.wikidata))];
console.log('sans nom hébreu dans OSM, avec identifiant Wikidata :', need.length);
const wd = await wikidataHe(need);

const rankOf = (t, pop) => t.place === 'city' ? (pop >= 100000 || t.capital === 'yes' || t.capital === '2' ? 1 : 2) : t.place === 'town' ? 3 : t.place === 'village' ? 4 : 5;
const places = [], missing = [], src = { osm: 0, wikidata: 0, manual: 0 };
for (const e of els) {
  const t = e.tags, pop = parseInt(String(t.population || '').replace(/[^\d]/g, ''), 10) || 0, rank = rankOf(t, pop);
  let name = he(manual['node/' + e.id]?.he), from = 'manual';
  if (!name) { name = he(t['name:he']) || he(t.name); from = 'osm'; }
  if (!name && wd[t.wikidata]) { name = wd[t.wikidata]; from = 'wikidata'; }
  if (!name) { if (local(e) && rank <= 4) missing.push({ id: 'node/' + e.id, place: t.place, pop, lat: +e.lat.toFixed(4), lon: +e.lon.toFixed(4), wikidata: t.wikidata || '' }); continue; }
  src[from]++; places.push({ lat: +e.lat.toFixed(4), lon: +e.lon.toFixed(4), name, rank, pop });
}
// tri : rang, puis population ; doublons (même nom à moins de ~600 m) retirés
places.sort((a, b) => a.rank - b.rank || b.pop - a.pop || a.name.localeCompare(b.name, 'he'));
const seen = [], uniq = [];
for (const p of places) { if (seen.some(q => q.name === p.name && Math.hypot((q.lat - p.lat) * 111, (q.lon - p.lon) * 94) < 0.6)) continue; seen.push(p); uniq.push(p); }
const rows = COUNTRIES.map(c => [c[0], c[1], c[2], 0]).concat(uniq.map(p => [p.lat, p.lon, p.name, p.rank]));

// garde-fous : assez de lieux, les grandes villes sont là, aucun caractère hors hébreu
const names = new Set(rows.map(r => r[2]));
const must = ['ירושלים', 'חיפה', 'באר שבע', 'חברון', 'שכם', 'אילת', 'טבריה'];
const bad = rows.filter(r => !HE_ONLY.test(r[2]));
if (rows.length < 1200 || must.some(m => !names.has(m)) || bad.length) { console.error('::error title=labels::contrôle refusé', rows.length, must.filter(m => !names.has(m)), bad.slice(0, 5)); process.exit(1); }

mkdirSync('public/labels', { recursive: true });
writeFileSync(OUT, JSON.stringify({ v: 1, source: 'OpenStreetMap (name:he) · Wikidata (libellé hébreu)', count: rows.length, places: rows }).replace(/\],\[/g, '],\n['));
const byRank = rows.reduce((a, r) => (a[r[3]] = (a[r[3]] || 0) + 1, a), {});
console.log('noms écrits :', rows.length, JSON.stringify(byRank), '· sources', JSON.stringify(src));
console.log('lieux de la zone sans nom hébreu connu (non écrits) :', missing.length, '· dont villes :', missing.filter(m => m.place === 'city' || m.place === 'town').length);
for (const m of missing.filter(m => m.place === 'city' || m.place === 'town').slice(0, 60)) console.log('  à compléter dans tools/labels-names.json :', m.id, m.place, m.lat, m.lon, m.wikidata);
