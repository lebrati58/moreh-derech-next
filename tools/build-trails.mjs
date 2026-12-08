// Construit public/trails/trails.json : calque 🥾 « שבילים מסומנים » de la carte.
// Source : OpenStreetMap (ODbL), itinéraires de randonnée balisés (relations route=hiking / route=foot), par Overpass.
// Ce n'est PAS la carte officielle « סימון שבילים » de la החברה להגנת הטבע (payante, non réutilisable) : ce sont les données
// des bénévoles d'OpenStreetMap, et la fiche le dit. Calcul : tools/trails-model.mjs (testé sans réseau : tests/trails.test.mjs).
// Zone = règle du projet (tools/geo-zone.mjs) : Israël, Judée-Samarie, Golan ; hors zone : Gaza, Jordanie, Liban, Syrie.
// Usage : node tools/build-trails.mjs   (Internet ; exécuté par .github/workflows/trails.yml — Overpass n'est pas joignable depuis l'environnement de travail)
import { writeFile, mkdir } from 'node:fs/promises';
import { appendFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { UA, sleep, ZONES, inZone, eastOfBorder } from './geo-zone.mjs';
import { assemble, auditTrails, COLORS } from './trails-model.mjs';

const fail = m => { console.error('::error title=trails::' + m); process.exit(1); };
// Dans la zone, et pas de l'autre côté du Jourdain / de la mer Morte / de la Arava (tracé approché, ± 1,5 km).
// Le Liban et la Syrie sont écartés par la requête elle-même (zone « Israël » d'OSM + cadres Judée-Samarie et Golan).
const ok = (lat, lon) => inZone(lat, lon) && !eastOfBorder(lat, lon);

const Q = `[out:json][timeout:900][maxsize:1073741824];
area["ISO3166-1"="IL"][admin_level=2]->.il;
(
 relation["type"="route"]["route"~"^(hiking|foot)$"](area.il);
 relation["type"="route"]["route"~"^(hiking|foot)$"](${ZONES.yesha});
 relation["type"="route"]["route"~"^(hiking|foot)$"](${ZONES.golan});
)->.all;
.all out tags geom;`;
const ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'];
async function overpass(q) {
  for (let round = 0; round < 5; round++) { if (round) { console.log('pause avant un nouveau tour', round * 45, 's'); await sleep(round * 45000); } for (const ep of ENDPOINTS) {
    try { const r = await fetch(ep, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q), signal: AbortSignal.timeout(950000) });
      if (!r.ok) { console.log('HTTP', r.status, ep); await sleep(8000); continue; }
      const t = await r.json(), el = (t.elements || []).filter(e => e.type === 'relation');
      if (t.remark || el.length < 100) { console.log('réponse incomplète', ep, el.length, t.remark || ''); await sleep(4000); continue; }
      console.log('OK', ep, el.length, 'itinéraires'); return el; }
    catch (e) { console.log(ep, e.message); await sleep(8000); }
  } }
  fail('Overpass indisponible : données gardées');
}

const rels = await overpass(Q);
const data = assemble(rels, { ok, generated: new Date().toISOString().slice(0, 10) });
const bad = auditTrails(data, { ok });
const sum = Object.entries(data.colors).map(([k, v]) => `${COLORS[k].he} ${v.n} (${Math.round(v.km)} km)`).join(' · ');
const named = data.trails.filter(t => t.n).length;
const text = JSON.stringify(data).replace(/,"trails":\[/, ',\n"trails":[\n').replace(/\},\{"id"/g, '},\n{"id"') + '\n';
const gz = gzipSync(text).length;
console.log(`${data.count} sentiers (${named} avec un nom hébreu) · ${sum}`);
console.log(`fichier ${(text.length / 1e6).toFixed(2)} Mo, ${Math.round(gz / 1024)} Ko compressé`);
if (gz > 1200 * 1024) bad.push(`fichier trop lourd : ${Math.round(gz / 1024)} Ko compressé (plafond 1200)`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## 🥾 שבילים מסומנים\n\n${data.count} sentiers, ${named} nommés · ${sum}\n\nFichier ${Math.round(gz / 1024)} Ko compressé.\n\n${bad.length ? '### ❌ Refusé\n\n' + bad.map(b => '- ' + b).join('\n') : '✅ Contrôle passé'}\n`);
if (bad.length) { bad.forEach(b => console.error('::error title=trails::' + b)); process.exit(1); }
await mkdir(new URL('../public/trails/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/trails/trails.json', import.meta.url), text);
console.log('écrit : public/trails/trails.json');
