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
import { assemble, auditTrails, COLORS, decode } from './trails-model.mjs';
import { buildGraph, auditGraph, components, nav } from './trails-graph.mjs';

const fail = m => { console.error('::error title=trails::' + m); process.exit(1); };
// Dans la zone, et pas de l'autre côté du Jourdain / de la mer Morte / de la Arava (tracé approché, ± 1,5 km).
// Le Liban et la Syrie sont écartés par la requête elle-même (zone « Israël » d'OSM + cadres Judée-Samarie et Golan).
const ok = (lat, lon) => inZone(lat, lon) && !eastOfBorder(lat, lon);

const Q = `[out:json][timeout:300];
area["ISO3166-1"="IL"][admin_level=2]->.il;
(
 relation["type"="route"]["route"~"^(hiking|foot)$"](area.il);
 relation["type"="route"]["route"~"^(hiking|foot)$"](${ZONES.yesha});
 relation["type"="route"]["route"~"^(hiking|foot)$"](${ZONES.golan});
)->.all;
.all out body;`;
// 2026-12-08 : « out geom » d'un seul coup (≈ 2 000 itinéraires avec leur géométrie) est refusé par tous les serveurs (502, 504) :
// on demande d'abord les itinéraires (étiquettes + liste de leurs chemins), puis la géométrie des chemins par paquets.
const wayQ = ids => `[out:json][timeout:300];way(id:${ids.join(',')});out geom;`;
const ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'];
async function overpass(q, { min = 1, type = 'relation', label = '' } = {}) {
  for (let round = 0; round < 5; round++) { if (round) { console.log('pause avant un nouveau tour', round * 45, 's'); await sleep(round * 45000); } for (const ep of ENDPOINTS) {
    try { const r = await fetch(ep, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q), signal: AbortSignal.timeout(330000) });
      const raw = await r.text();
      if (!r.ok || raw[0] !== '{') { console.log('HTTP', r.status, ep, raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 220)); await sleep(8000); continue; }
      const t = JSON.parse(raw), el = (t.elements || []).filter(e => e.type === type);
      if (t.remark || el.length < min) { console.log('réponse incomplète', ep, el.length, t.remark || ''); await sleep(4000); continue; }
      console.log('OK', label, ep, el.length, type === 'relation' ? 'itinéraires' : 'chemins'); return el; }
    catch (e) { console.log(ep, e.message); await sleep(8000); }
  } }
  fail('Overpass indisponible : données gardées');
}

const rels = await overpass(Q, { min: 100, label: 'itinéraires' });
const ids = [...new Set(rels.flatMap(r => (r.members || []).filter(m => m.type === 'way').map(m => m.ref)))];
console.log(ids.length, 'chemins à demander');
const geom = new Map(), CH = 2500;
for (let i = 0; i < ids.length; i += CH) {
  const part = ids.slice(i, i + CH), ways = await overpass(wayQ(part), { min: Math.floor(part.length * 0.9), type: 'way', label: `chemins ${i / CH + 1}/${Math.ceil(ids.length / CH)}` });
  for (const w of ways) if (Array.isArray(w.geometry)) geom.set(w.id, { g: w.geometry, n: w.nodes });
  await sleep(2000);
}
const missing = ids.filter(id => !geom.has(id)).length;
console.log(geom.size, 'chemins reçus,', missing, 'manquants');
if (missing > ids.length * 0.05) fail(`${missing} chemins sans géométrie sur ${ids.length}`);
for (const r of rels) for (const m of r.members || []) if (m.type === 'way') { const w = geom.get(m.ref); m.geometry = w && w.g; m.nodes = w && w.n; }
const data = assemble(rels, { ok, generated: new Date().toISOString().slice(0, 10) });
const bad = auditTrails(data, { ok });
const sum = Object.entries(data.colors).map(([k, v]) => `${COLORS[k].he} ${v.n} (${Math.round(v.km)} km)`).join(' · ');
const named = data.trails.filter(t => t.n).length;
const text = JSON.stringify(data).replace(/,"trails":\[/, ',\n"trails":[\n').replace(/\},\{"id"/g, '},\n{"id"') + '\n';
const gz = gzipSync(text).length;
console.log(`${data.count} sentiers (${named} avec un nom hébreu) · ${sum}`);
console.log(`fichier ${(text.length / 1e6).toFixed(2)} Mo, ${Math.round(gz / 1024)} Ko compressé`);
if (gz > 1200 * 1024) bad.push(`fichier trop lourd : ${Math.round(gz / 1024)} Ko compressé (plafond 1200)`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## 🥾 שבילים מסומנים\n\n${data.count} sentiers, ${named} nommés · ${sum}\n\nFichier ${Math.round(gz / 1024)} Ko compressé.\n`);
// 🧭 Réseau de navigation (carrefours et tronçons) : public/trails/graph.json
const graph = buildGraph(rels, data.trails, { ok, generated: data.generated });
// Trajet témoin : deux points de שביל ישראל distants d'environ 30 km le long du sentier ; le trajet par le réseau doit exister
// et ne pas dépasser 1,5 fois cette distance (sinon le réseau est mal raccordé).
const sentinels = [];
{ const line = data.trails.filter(t => t.c === 'int').flatMap(t => t.l.map(decode)).sort((a, b) => b.length - a.length)[0] || [];
  let acc = 0, a = null;
  for (let i = 1; i < line.length; i++) { acc += nav.dist(line[i - 1][0], line[i - 1][1], line[i][0], line[i][1]);
    if (!a && acc > 5000) { a = line[i]; acc = 0; } else if (a && acc > 30000) { sentinels.push([a, line[i], Math.round(acc * 1.5 / 1000), 'שביל ישראל ≈ ' + Math.round(acc / 1000) + ' ק״מ']); break; } } }
if (!sentinels.length) bad.push('aucun tronçon de שביל ישראל assez long pour le trajet témoin');
bad.push(...auditGraph(graph, { ok, sentinels }).map(b => 'réseau : ' + b));
const gtext = JSON.stringify(graph).replace(/,"e":\[/, ',\n"e":[\n').replace(/\],\[(\d+),(\d+),(\d+),\[/g, '],\n[$1,$2,$3,[') + '\n';
const ggz = gzipSync(gtext).length, comp = components(nav.load(graph)), gkm = comp.reduce((x, y) => x + y, 0);
const gsum = `${graph.e.length} tronçons, ${graph.joins} jonctions, plus grand morceau ${Math.round(comp[0])} km sur ${Math.round(gkm)} (${Math.round(comp[0] / gkm * 100)} %)`;
console.log('réseau :', gsum, `· ${Math.round(ggz / 1024)} Ko compressé`);
if (ggz > 1500 * 1024) bad.push(`réseau trop lourd : ${Math.round(ggz / 1024)} Ko compressé (plafond 1500)`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\n## 🧭 רשת ניווט\n\n${gsum} · ${Math.round(ggz / 1024)} Ko compressé\n\n${sentinels.map(s => '- trajet témoin : ' + s[3]).join('\n')}\n\n${bad.length ? '### ❌ Refusé\n\n' + bad.map(b => '- ' + b).join('\n') : '✅ Contrôle passé'}\n`);
if (bad.length) { bad.forEach(b => console.error('::error title=trails::' + b)); process.exit(1); }
await mkdir(new URL('../public/trails/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/trails/trails.json', import.meta.url), text);
await writeFile(new URL('../public/trails/graph.json', import.meta.url), gtext);
console.log('écrit : public/trails/trails.json, public/trails/graph.json');
