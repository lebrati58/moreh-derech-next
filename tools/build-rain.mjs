// Construit public/rain/rain.json : calque 💧 « לאן זורם הגשם » de la carte.
// On touche un point : la carte montre par où l'eau de pluie s'écoule, jusqu'à הים התיכון, ים המלח ou ים סוף, et la ligne de partage des eaux.
// C'est UN MODÈLE CALCULÉ (direction d'écoulement d'après le relief), pas une mesure et pas une donnée vérifiée : le fichier et la fiche le disent.
// Idée reprise de la page « לאן הולך הגשם שלכם? » (yonatanback.com/streams) ; aucune de ses données n'est copiée (pas de licence indiquée) : tout est recalculé ici.
// Sources, toutes ouvertes :
//   - relief : « Terrain Tiles » (Mapzen / Tilezen, Registry of Open Data on AWS), tuiles Terrarium, sans clé.
//     https://registry.opendata.aws/terrain-tiles/ — adresse et format : github.com/tilezen/joerd/blob/master/docs/use-service.md ;
//     attribution exigée : github.com/tilezen/joerd/blob/master/docs/attribution.md (ici SRTM, U.S. Geological Survey ; bathymétrie ETOPO1, NOAA).
//   - cours d'eau, noms (name:he) et limites pour la zone : OpenStreetMap (ODbL), par Overpass.
// Zone couverte = règle du projet (tools/geo-zone.mjs) : Israël, Judée-Samarie, Golan ; hors zone : Gaza, Jordanie, Liban.
// Le calcul lui-même est dans tools/rain-model.mjs (testé sans réseau : tests/rain.test.mjs).
// Usage : node tools/build-rain.mjs   (Internet ; exécuté par .github/workflows/rain.yml — les serveurs de relief ne sont pas joignables depuis l'environnement de travail)
import { writeFile, mkdir } from 'node:fs/promises';
import { appendFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { UA, sleep, HE, ZONES, inBox, inGaza } from './geo-zone.mjs';
import { gridOf, cellAt, centerOf, openRain, MED, DEAD, RED, OUT } from '../public/rain/rain-core.js';
import { FRAME, rainMeta, assemble, decodePng, tileXY, addTile, newAcc, polyMask, boxMask } from './rain-model.mjs';
import { auditRain, reportRain } from './audit-map.mjs';

const fail = m => { console.error('::error title=rain::' + m); process.exit(1); };
const g = gridOf(FRAME);

// ---------- 1. relief ----------
const Z = 11, tileUrl = (x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`;
const [tx0, ty0] = tileXY(g.n, g.w, Z).map(Math.floor), [tx1, ty1] = tileXY(g.s, g.e, Z).map(Math.floor);
const tiles = []; for (let y = ty0; y <= ty1; y++) for (let x = tx0; x <= tx1; x++) tiles.push([x, y]);
console.log(`relief : ${tiles.length} tuiles Terrarium, zoom ${Z} (x ${tx0}–${tx1}, y ${ty0}–${ty1})`);
const acc = newAcc(g); let bytes = 0, done = 0;
async function getTile([x, y]) {
  for (let t = 0; t < 5; t++) {
    try { const r = await fetch(tileUrl(x, y), { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const buf = Buffer.from(await r.arrayBuffer()), png = decodePng(buf);
      if (png.w !== 256 || png.h !== 256) throw new Error(`tuile ${png.w}×${png.h}`);
      addTile(g, acc, Z, x, y, png); bytes += buf.length; if (++done % 100 === 0) console.log('  ', done, 'tuiles'); return; }
    catch (e) { console.log(`tuile ${x}/${y} : ${e.message} (essai ${t + 1})`); await sleep(2000 * (t + 1)); }
  }
  fail(`relief : la tuile ${Z}/${x}/${y} est inaccessible ou illisible — rien n'est publié`);
}
{ const queue = tiles.slice(); await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) await getTile(queue.shift()); })); }
const hyd = acc.min, mean = new Float32Array(g.size); let empty = 0;
for (let i = 0; i < g.size; i++) { if (!acc.n[i]) empty++; else mean[i] = acc.sum[i] / acc.n[i]; }
if (empty) fail(`relief : ${empty} case(s) sans altitude`);
console.log(`relief : ${(bytes / 1048576).toFixed(1)} Mo lus ; altitudes de ${Math.round(hyd.reduce((a, b) => Math.min(a, b), 0))} à ${Math.round(mean.reduce((a, b) => Math.max(a, b), 0))} m`);
// repères de relief : si l'adresse, l'encodage ou le calage des tuiles étaient faux, ces altitudes connues ne tomberaient pas juste
const MARKS = [['ים המלח', 31.5, 35.47, -800, -390], ['הכנרת', 32.82, 35.59, -260, -195], ['ירושלים (העיר העתיקה)', 31.778, 35.235, 620, 860], ['הר מירון', 32.997, 35.413, 950, 1260], ['הים התיכון, au large de תל אביב', 32.08, 34.4, -3000, 0], ['מפרץ אילת', 29.42, 34.93, -2000, 0], ['באר שבע', 31.252, 34.791, 200, 340], ['מצפה רמון', 30.61, 34.801, 700, 950]];
for (const [name, la, lo, lo_, hi] of MARKS) { const v = mean[cellAt(g, la, lo)]; console.log(`  repère ${name} : ${v.toFixed(1)} m`); if (!(v >= lo_ && v <= hi)) fail(`relief : ${name} à ${v.toFixed(1)} m, attendu entre ${lo_} et ${hi} — source de relief non conforme, rien n'est publié`); }

// ---------- 2. OpenStreetMap : cours d'eau, puis limites ----------
const ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'];
async function overpass(q, { min = 1, label }) {
  for (let round = 0; round < 5; round++) { if (round) { console.log('pause avant un nouveau tour', round * 45, 's'); await sleep(round * 45000); } for (const ep of ENDPOINTS) {
    try { const r = await fetch(ep, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q), signal: AbortSignal.timeout(330000) });
      if (!r.ok) { console.log('HTTP', r.status, ep); await sleep(8000); continue; }
      const t = await r.json(), el = t.elements || [];
      if (t.remark || el.length < min) { console.log('réponse incomplète', ep, el.length, t.remark || ''); await sleep(4000); continue; }
      console.log('OK', label, ep, el.length, 'éléments'); return el; }
    catch (e) { console.log(ep, e.message); await sleep(8000); }
  } }
  fail(`Overpass indisponible (${label}) : données gardées`);
}
const cleanName = t => { let n = String(t['name:he'] || (HE.test(t.name || '') ? t.name : '') || '').replace(/[֑-ׇ‎‏]/g, '').replace(/\s+/g, ' ').trim(); return HE.test(n) && !/[A-Za-z؀-ۿ]/.test(n) && n.length >= 3 && n.length <= 60 && !/^(נחל|ואדי|נהר|ערוץ|תעלה|תעלת ניקוז|יובל)$/.test(n) ? n : ''; };
const waysById = new Map(), BANDS = 6;
for (let b = 0; b < BANDS; b++) { const s = g.s + (g.n - g.s) * b / BANDS, n = g.s + (g.n - g.s) * (b + 1) / BANDS;
  const el = await overpass(`[out:json][timeout:300];way["waterway"~"^(river|stream|wadi)$"](${s.toFixed(4)},${g.w},${n.toFixed(4)},${g.e});out tags geom;`, { label: `cours d'eau ${b + 1}/${BANDS}` });
  for (const e of el) if (e.type === 'way' && Array.isArray(e.geometry) && e.geometry.length > 1 && !waysById.has(e.id)) waysById.set(e.id, { name: cleanName(e.tags || {}), kind: e.tags?.waterway === 'river' ? 'river' : 'stream', pts: e.geometry.filter(Boolean).map(p => [p.lat, p.lon]) });
  await sleep(3000); }
const ways = [...waysById.entries()].sort((a, b) => a[0] - b[0]).map(x => x[1]);
console.log(`cours d'eau : ${ways.length} tracés, dont ${ways.filter(w => w.name).length} avec un nom hébreu, ${ways.filter(w => w.kind === 'river').length} fleuves`);
if (ways.length < 3000) fail(`cours d'eau : ${ways.length} tracés seulement — réponse OpenStreetMap incomplète`);

const rels = await overpass('[out:json][timeout:300];relation["ISO3166-1"~"^(IL|JO|LB)$"]["admin_level"="2"]["boundary"="administrative"];out geom;', { min: 3, label: 'limites' });
const border = {}; for (const r of rels) { const k = r.tags?.['ISO3166-1']; if (!k) continue; (border[k] ||= []).push(...(r.members || []).filter(m => m.type === 'way' && Array.isArray(m.geometry) && m.geometry.length > 1).map(m => m.geometry.filter(Boolean).map(p => [p.lat, p.lon]))); }
for (const k of ['IL', 'JO', 'LB']) { if (!border[k]?.length) fail('limites : contour absent pour ' + k); console.log(`limites ${k} : ${border[k].length} tronçons`); }
// règle de zone du projet : zone « Israël » d'OSM + cadres Judée-Samarie et Golan, moins la Jordanie et le Liban, moins Gaza
const box = k => { const [s, w, n, e] = ZONES[k].split(',').map(Number); return boxMask(g, s, w, n, e); };
const il = polyMask(g, border.IL), jo = polyMask(g, border.JO), lb = polyMask(g, border.LB), yesha = box('yesha'), golan = box('golan'), zone = new Uint8Array(g.size);
for (let i = 0; i < g.size; i++) { if (!(il[i] || yesha[i] || golan[i]) || jo[i] || lb[i]) continue; const [la, lo] = centerOf(g, i); if (inBox(la, lo) && !inGaza(la, lo)) zone[i] = 1; }

// ---------- 3. calcul ----------
const t0 = Date.now();
const M = assemble({ grid: FRAME, hyd, sea: mean, zone, ways,
  seeds: { M: [[32.5, 34.2], [33.0, 34.6], [31.6, 34.1]], R: [[29.42, 34.93]] },
  dead: { below: -400, s: 30.85, n: 31.85, w: 35.3, e: 35.7 } });
const data = Object.assign(rainMeta(new Date().toISOString().slice(0, 10)), M.data);
Object.assign(data.stats, { tiles: tiles.length, zoom: Z, ways: ways.length, waysNamed: ways.filter(w => w.name).length });
console.log(`calcul : ${((Date.now() - t0) / 1000).toFixed(1)} s ; ${data.stats.burned} cases gravées ; ${data.streams.length} נחלים nommés ; ligne de partage : ${data.divide.length} tronçon(s)`);
console.log('surface de la zone par arrivée (km²) :', JSON.stringify(data.stats.km2), '; cases de mer :', JSON.stringify(data.stats.seaCells));
{ const km2 = 0.277 * 0.285, d = data.stats.seaCells.D * km2, r = data.stats.seaCells.R * km2;
  if (d < 300 || d > 1300) fail(`ים המלח : ${Math.round(d)} km² sous −400 m, attendu 300 à 1300 — relief inattendu`);
  if (r < 30 || r > 700) fail(`ים סוף : ${Math.round(r)} km² de mer dans le cadre, attendu 30 à 700`);
  if (!data.stats.seaCells.M) fail('הים התיכון introuvable'); }

// aperçu dans le journal : une lettre par bloc de la zone (M, D, R, X), pour juger d'un coup d'œil sans ouvrir la carte
const preview = []; { const br = 28, bc = 9, ch = { [MED]: 'M', [DEAD]: 'D', [RED]: 'R', [OUT]: 'x' };
  for (let r = 0; r < g.rows; r += br) { let line = ''; for (let c = 0; c < g.cols; c += bc) { const n = {}; let best = ' ', bn = 0; for (let rr = r; rr < Math.min(g.rows, r + br); rr++) for (let cc = c; cc < Math.min(g.cols, c + bc); cc++) { const i = rr * g.cols + cc; if (!M.zone[i]) continue; const k = ch[M.label[i]]; n[k] = (n[k] || 0) + 1; if (n[k] > bn) { bn = n[k]; best = k; } } line += bn > br * bc / 4 ? best : ' '; } preview.push(line.replace(/\s+$/, '')); } }
console.log(preview.filter((l, i, a) => l || (a[i - 1] && a[i + 1])).join('\n'));

// ---------- 4. écriture, puis contrôle (le même que tools/audit-map.mjs --layer=rain) ----------
const text = '{\n' + Object.keys(data).map(k => JSON.stringify(k) + ': ' + JSON.stringify(data[k])).join(',\n') + '\n}\n';
await mkdir(new URL('../public/rain/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/rain/rain.json', import.meta.url), text);
const gz = gzipSync(text).length;
console.log(`public/rain/rain.json : ${(text.length / 1024).toFixed(0)} Ko, ${(gz / 1024).toFixed(0)} Ko compressé`);
const check = auditRain(JSON.parse(text)), md = reportRain(check);
console.log(md);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, '## 💧 לאן זורם הגשם — construction\n\n```\n' + preview.filter(Boolean).join('\n') + '\n```\n' + md);
if (openRain(JSON.parse(text)).bad) fail('trajets en boucle dans le fichier produit');
if (check.errors.length) { for (const e of check.errors.slice(0, 12)) console.error(`::error title=rain::[${e.c}] ${e.m}`); process.exit(1); }
console.log(`✅ rain : zone ${check.stats['surface couverte (km²)']} km² · הים התיכון ${check.stats['הים התיכון']} · ים המלח ${check.stats['ים המלח']} · ים סוף ${check.stats['ים סוף']} · sortie ${check.stats['sortie du cadre']} · ${gz >> 10} Ko compressé`);
