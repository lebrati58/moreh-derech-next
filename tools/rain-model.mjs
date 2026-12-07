// Modèle d'écoulement du calque 💧 « לאן הולך הגשם » — calcul pur, sans réseau (testé par tests/rain.test.mjs).
// Entrée : un relief sur une grille régulière, des cours d'eau (OpenStreetMap), une zone couverte.
// Sortie : pour chaque case, la direction d'écoulement (D8) et la mer d'arrivée ; la ligne de partage des eaux ; les נחלים nommés.
// Méthode :
//   1. mers = cases à 0 m ou moins reliées à un point connu en mer ; ים המלח = cases sous un niveau donné, dans son cadre ;
//      toute case du bord du cadre est une sortie (« יוצא מגבולות המפה ») : on ne devine jamais la mer d'arrivée au-delà.
//   2. « gravure » des cours d'eau : la case traversée est abaissée de quelques mètres. Sans effet en montagne (la vallée est bien plus
//      profonde), décisif en plaine, là où le relief seul ne dit pas par où l'eau passe.
//   3. comblement des cuvettes (priority-flood, Barnes et al. 2014, variante avec ε) : toute case finit par s'écouler vers une arrivée.
//   4. direction D8 = voisine la plus basse en pente, sur le relief comblé.
// Le fichier produit est lu par public/rain/rain-core.js (navigateur, contrôle, tests).
import { inflateSync } from 'node:zlib';
import { DR, DC, NONE, MED, DEAD, RED, OUT, gridOf, cellAt, cellKm, labelAll, chainOf, encodeFlow, runsOfMask } from '../public/rain/rain-core.js';

// ---------- tas binaire (clé = altitude comblée) ----------
class Heap {
  constructor(key) { this.k = key; this.a = []; }
  get size() { return this.a.length; }
  push(i) { const a = this.a, k = this.k; let n = a.length; a.push(i); while (n > 0) { const p = (n - 1) >> 1; if (k[a[p]] <= k[i]) break; a[n] = a[p]; n = p; } a[n] = i; }
  pop() { const a = this.a, k = this.k, top = a[0], last = a.pop(); const len = a.length; if (len) { let n = 0; for (;;) { let c = 2 * n + 1; if (c >= len) break; if (c + 1 < len && k[a[c + 1]] < k[a[c]]) c++; if (k[a[c]] >= k[last]) break; a[n] = a[c]; n = c; } a[n] = last; } return top; }
}

// ---------- mers : remplissage depuis un point connu en mer, par les cases à `thr` m ou moins ----------
export function nearestLow(g, elev, lat, lon, thr = 0, radius = 12) {
  const i0 = cellAt(g, lat, lon); if (i0 < 0) return -1;
  const r0 = Math.floor(i0 / g.cols), c0 = i0 % g.cols; let best = -1, bd = Infinity;
  for (let r = Math.max(0, r0 - radius); r <= Math.min(g.rows - 1, r0 + radius); r++) for (let c = Math.max(0, c0 - radius); c <= Math.min(g.cols - 1, c0 + radius); c++) {
    const i = r * g.cols + c, d = Math.hypot(r - r0, c - c0); if (elev[i] <= thr && d < bd) { bd = d; best = i; } }
  return best;
}
export function seaFill(g, elev, seeds, thr = 0) {
  const m = new Uint8Array(g.size), q = [];
  for (const s of seeds) if (s >= 0 && elev[s] <= thr && !m[s]) { m[s] = 1; q.push(s); }
  for (let h = 0; h < q.length; h++) { const i = q[h], r = Math.floor(i / g.cols), c = i % g.cols;
    for (let d = 0; d < 8; d += 2) { const rr = r + DR[d], cc = c + DC[d]; if (rr < 0 || cc < 0 || rr >= g.rows || cc >= g.cols) continue; const j = rr * g.cols + cc; if (!m[j] && elev[j] <= thr) { m[j] = 1; q.push(j); } } }
  return m;
}

// ---------- tracé d'une ligne (cours d'eau) sur la grille : suite de cases voisines, -1 = hors grille ----------
export function rasterWay(g, pts) {
  const out = []; let prev = -2;
  const put = i => { if (i !== prev) { out.push(i); prev = i; } };
  for (let k = 0; k < pts.length; k++) {
    if (k === 0) { put(cellAt(g, pts[0][0], pts[0][1])); continue; }
    const a = pts[k - 1], b = pts[k], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]) / g.dLat, Math.abs(b[1] - a[1]) / g.dLon) * 4));
    for (let s = 1; s <= n; s++) put(cellAt(g, a[0] + (b[0] - a[0]) * s / n, a[1] + (b[1] - a[1]) * s / n));
  }
  return out;
}

// ---------- comblement + directions ----------
// term : 0, ou le code d'arrivée de la case (MED, DEAD, RED, OUT). Les cases du bord sans code deviennent OUT.
export function route(g, elev, term, eps = 1e-3) {
  const N = g.size, filled = new Float64Array(N), seen = new Uint8Array(N), flow = new Uint8Array(N).fill(NONE), heap = new Heap(filled);
  for (let i = 0; i < N; i++) { const r = Math.floor(i / g.cols), c = i % g.cols; let t = term[i]; if (!t && (r === 0 || c === 0 || r === g.rows - 1 || c === g.cols - 1)) t = OUT; if (t) { flow[i] = t; seen[i] = 1; filled[i] = elev[i]; } }
  for (let i = 0; i < N; i++) { if (!seen[i]) continue; const r = Math.floor(i / g.cols), c = i % g.cols;
    for (let d = 0; d < 8; d++) { const rr = r + DR[d], cc = c + DC[d]; if (rr < 0 || cc < 0 || rr >= g.rows || cc >= g.cols) continue; if (flow[rr * g.cols + cc] === NONE) { heap.push(i); break; } } }
  while (heap.size) { const i = heap.pop(), r = Math.floor(i / g.cols), c = i % g.cols, z = filled[i] + eps;
    for (let d = 0; d < 8; d++) { const rr = r + DR[d], cc = c + DC[d]; if (rr < 0 || cc < 0 || rr >= g.rows || cc >= g.cols) continue; const j = rr * g.cols + cc; if (seen[j]) continue;
      seen[j] = 1; filled[j] = elev[j] > z ? elev[j] : z; heap.push(j); } }
  let stuck = 0;
  for (let r = 0; r < g.rows; r++) { const k = cellKm(g, r), dist = DR.map((dr, d) => Math.hypot(DC[d] * k[0], dr * k[1]));
    for (let c = 0; c < g.cols; c++) { const i = r * g.cols + c; if (flow[i] !== NONE) continue; let best = -1, bs = 0;
      for (let d = 0; d < 8; d++) { const rr = r + DR[d], cc = c + DC[d]; if (rr < 0 || cc < 0 || rr >= g.rows || cc >= g.cols) continue; const s = (filled[i] - filled[rr * g.cols + cc]) / dist[d]; if (s > bs) { bs = s; best = d; } }
      if (best < 0) stuck++; else flow[i] = best; } }
  return { flow, filled, stuck };
}

// ---------- zone : intérieur d'un contour (règle pair-impair sur tous les segments, sans avoir à recoller les anneaux) ----------
export function polyMask(g, ways) {
  const rows = Array.from({ length: g.rows }, () => []);
  for (const w of ways) for (let k = 1; k < w.length; k++) {
    let [la1, lo1] = w[k - 1], [la2, lo2] = w[k]; if (la1 === la2) continue; if (la1 > la2) { [la1, lo1, la2, lo2] = [la2, lo2, la1, lo1]; }
    // lignes dont le centre est dans [la1, la2[
    const rTop = Math.max(0, Math.ceil((g.n - la2) / g.dLat - 0.5 + 1e-12)), rBot = Math.min(g.rows - 1, Math.floor((g.n - la1) / g.dLat - 0.5));
    for (let r = rTop; r <= rBot; r++) { const y = g.n - (r + 0.5) * g.dLat; if (y < la1 || y >= la2) continue; rows[r].push(lo1 + (lo2 - lo1) * (y - la1) / (la2 - la1)); }
  }
  const m = new Uint8Array(g.size);
  rows.forEach((xs, r) => { xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) { const c0 = Math.max(0, Math.ceil((xs[k] - g.w) / g.dLon - 0.5)), c1 = Math.min(g.cols - 1, Math.ceil((xs[k + 1] - g.w) / g.dLon - 0.5) - 1); for (let c = c0; c <= c1; c++) m[r * g.cols + c] = 1; } });
  return m;
}
export function boxMask(g, s, w, n, e) { const m = new Uint8Array(g.size); for (let r = 0; r < g.rows; r++) { const la = g.n - (r + 0.5) * g.dLat; if (la <= s || la >= n) continue; for (let c = 0; c < g.cols; c++) { const lo = g.w + (c + 0.5) * g.dLon; if (lo > w && lo < e) m[r * g.cols + c] = 1; } } return m; }

// ---------- ligne de partage des eaux : arêtes entre deux cases de la zone qui n'ont pas la même mer d'arrivée ----------
const dpSimplify = (pts, tol) => { if (pts.length < 3) return pts; const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const st = [[0, pts.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let md = 0, mi = -1; const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1e-12;
    for (let i = a + 1; i < b; i++) { const d = dx === 0 && dy === 0 ? Math.hypot(pts[i][0] - ax, pts[i][1] - ay) : Math.abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / L; if (d > md) { md = d; mi = i; } }
    if (md > tol && mi > 0) { keep[mi] = 1; st.push([a, mi], [mi, b]); } }
  return pts.filter((_, i) => keep[i]); };
export function divideLines(g, label, zone, { tol = 0.7, minEdges = 8 } = {}) {
  const W = g.cols + 1, adj = new Map(), sea = v => v === MED || v === DEAD || v === RED;
  const link = (a, b) => { (adj.get(a) || adj.set(a, []).get(a)).push(b); (adj.get(b) || adj.set(b, []).get(b)).push(a); };
  for (let r = 0; r < g.rows; r++) for (let c = 0; c < g.cols; c++) { const i = r * g.cols + c; if (!zone[i] || !sea(label[i])) continue;
    if (c + 1 < g.cols) { const j = i + 1; if (zone[j] && sea(label[j]) && label[j] !== label[i]) link(r * W + c + 1, (r + 1) * W + c + 1); }
    if (r + 1 < g.rows) { const j = i + g.cols; if (zone[j] && sea(label[j]) && label[j] !== label[i]) link((r + 1) * W + c, (r + 1) * W + c + 1); } }
  const used = new Set(), key = (a, b) => a < b ? a * 4294967296 + b : b * 4294967296 + a, lines = [];
  const walk = (a, b) => { const path = [a, b]; used.add(key(a, b)); let prev = a, cur = b;
    for (;;) { const nb = adj.get(cur); if (nb.length !== 2) break; const nx = nb[0] === prev ? nb[1] : nb[0]; if (used.has(key(cur, nx))) break; used.add(key(cur, nx)); path.push(nx); prev = cur; cur = nx; }
    return path; };
  for (const [a, nb] of adj) if (nb.length !== 2) for (const b of nb) if (!used.has(key(a, b))) lines.push(walk(a, b));
  for (const [a, nb] of adj) for (const b of nb) if (!used.has(key(a, b))) lines.push(walk(a, b));     // boucles fermées
  return lines.filter(p => p.length > minEdges).map(p => dpSimplify(p.map(n => [Math.floor(n / W), n % W]), tol).map(([r, c]) => [+(g.n - r * g.dLat).toFixed(4), +(g.w + c * g.dLon).toFixed(4)]));
}

// ---------- assemblage ----------
// o.grid {s,n,w,e,rows,cols} ; o.hyd : relief pour l'écoulement ; o.sea : relief pour reconnaître la mer (par défaut o.hyd) ;
// o.seeds {M:[[lat,lon]…], R:[…]} ; o.dead {below, s,n,w,e} ou null ; o.ways [{name, kind:'river'|'stream', pts:[[lat,lon]…]}] ;
// o.zone : masque (Uint8Array) de la zone couverte, ou null = tout le cadre ; o.burn {river, stream} en mètres.
export function assemble(o) {
  const g = gridOf(o.grid), N = g.size, hyd = Float64Array.from(o.hyd), seaEl = o.sea || o.hyd, burn = Object.assign({ river: 20, stream: 10 }, o.burn || {});
  if (hyd.length !== N || seaEl.length !== N) throw new Error('relief de mauvaise taille');
  const term = new Uint8Array(N), notes = {};
  for (const [k, code] of [['M', MED], ['R', RED]]) {
    const seeds = ((o.seeds || {})[k] || []).map(p => nearestLow(g, seaEl, p[0], p[1], 0));
    if ((o.seeds || {})[k] && seeds.some(s => s < 0)) throw new Error('mer introuvable près du point de repère ' + k);
    const m = seaFill(g, seaEl, seeds, 0); let n = 0; for (let i = 0; i < N; i++) if (m[i]) { if (term[i] && term[i] !== code) throw new Error('les deux mers se touchent : relief ou repères faux'); term[i] = code; n++; }
    notes['sea' + k] = n;
  }
  if (o.dead) { let n = 0; for (let r = 0; r < g.rows; r++) { const la = g.n - (r + 0.5) * g.dLat; if (la < o.dead.s || la > o.dead.n) continue; for (let c = 0; c < g.cols; c++) { const lo = g.w + (c + 0.5) * g.dLon, i = r * g.cols + c; if (lo < o.dead.w || lo > o.dead.e || term[i]) continue; if (hyd[i] < o.dead.below) { term[i] = DEAD; n++; } } } notes.dead = n; }
  // gravure des cours d'eau (une seule fois par case, la plus forte l'emporte)
  const depth = new Float32Array(N), ways = (o.ways || []).map(w => ({ name: w.name || '', kind: w.kind === 'river' ? 'river' : 'stream', cells: rasterWay(g, w.pts) }));
  for (const w of ways) { const d = burn[w.kind]; for (const i of w.cells) if (i >= 0 && !term[i] && depth[i] < d) depth[i] = d; }
  let burned = 0; for (let i = 0; i < N; i++) if (depth[i]) { hyd[i] -= depth[i]; burned++; }
  const R = route(g, hyd, term), L = labelAll(g, R.flow);
  if (R.stuck || L.bad) throw new Error(`écoulement incomplet : ${R.stuck} case(s) sans pente, ${L.bad} case(s) sans arrivée`);
  // zone couverte = zone demandée, hors mer ouverte
  const zone = new Uint8Array(N); for (let i = 0; i < N; i++) zone[i] = (o.zone ? o.zone[i] : 1) && term[i] !== MED && term[i] !== RED ? 1 : 0;
  // on ne livre que les cases utiles : la zone, et tout ce qui est en aval d'elle
  const keep = new Uint8Array(N);
  for (let i0 = 0; i0 < N; i0++) { if (!zone[i0]) continue; let i = i0; while (!keep[i]) { keep[i] = 1; const f = R.flow[i]; if (f >= MED) break; i = (Math.floor(i / g.cols) + DR[f]) * g.cols + i % g.cols + DC[f]; } }
  const flow = new Uint8Array(N).fill(NONE); for (let i = 0; i < N; i++) if (keep[i]) flow[i] = R.flow[i];
  // נחלים nommés : regroupés par nom, les plus longs d'abord (en cas de case commune, le plus long l'emporte)
  const byName = new Map();
  for (const w of ways) { if (!w.name) continue; const cells = w.cells.map(i => (i >= 0 && keep[i] && !(term[i] === MED || term[i] === RED) ? i : -1)), runs = chainOf(g, cells); if (!runs.length) continue;
    const e = byName.get(w.name) || byName.set(w.name, { n: w.name, k: 'stream', r: [], len: 0 }).get(w.name); if (w.kind === 'river') e.k = 'river'; for (const run of runs) { e.r.push(run); e.len += run[1].length + 1; } }
  const streams = [...byName.values()].filter(e => e.len >= 2).sort((a, b) => b.len - a.len || (a.n < b.n ? -1 : 1)).slice(0, 65000).map(e => (e.k === 'river' ? { n: e.n, k: 'river', r: e.r } : { n: e.n, r: e.r }));
  const km2 = { M: 0, D: 0, R: 0, X: 0 }, cells = { M: 0, D: 0, R: 0, X: 0 }, key = { [MED]: 'M', [DEAD]: 'D', [RED]: 'R', [OUT]: 'X' };
  for (let r = 0; r < g.rows; r++) { const k = cellKm(g, r), a = k[0] * k[1]; for (let c = 0; c < g.cols; c++) { const i = r * g.cols + c; if (zone[i]) { km2[key[L.label[i]]] += a; cells[key[L.label[i]]]++; } } }
  for (const k of Object.keys(km2)) km2[k] = Math.round(km2[k]);
  const mid = cellKm(g, g.rows >> 1);
  const data = {
    grid: { s: g.s, n: g.n, w: g.w, e: g.e, rows: g.rows, cols: g.cols, cellM: [Math.round(mid[0] * 1000), Math.round(mid[1] * 1000)] },
    flow: encodeFlow(flow), zone: runsOfMask(g, zone), streams, divide: divideLines(g, L.label, zone, o.divide),
    stats: { km2, cells, burned, named: streams.length, seaCells: { M: notes.seaM || 0, R: notes.seaR || 0, D: notes.dead || 0 } },
  };
  return { data, g, label: L.label, zone, term, filled: R.filled };
}

// ---------- relief : tuiles « Terrarium » (PNG 8 bits RVB ou RVBA, non entrelacé) ----------
export function decodePng(buf) {
  if (buf.length < 33 || buf.readUInt32BE(0) !== 0x89504e47 || buf.readUInt32BE(4) !== 0x0d0a1a0a) throw new Error('pas un PNG');
  let p = 8, w = 0, h = 0, bd = 0, ct = 0, il = 0; const idat = [];
  while (p + 8 <= buf.length) { const len = buf.readUInt32BE(p), type = buf.toString('latin1', p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + len);
    if (type === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); bd = d[8]; ct = d[9]; il = d[12]; } else if (type === 'IDAT') idat.push(d); else if (type === 'IEND') break; p += 12 + len; }
  if (bd !== 8 || (ct !== 2 && ct !== 6) || il !== 0 || !w || !h) throw new Error(`PNG non pris en charge (profondeur ${bd}, type ${ct}, entrelacement ${il})`);
  const bpp = ct === 2 ? 3 : 4, stride = w * bpp, raw = inflateSync(Buffer.concat(idat)), out = Buffer.alloc(h * stride);
  if (raw.length < h * (stride + 1)) throw new Error('PNG tronqué');
  for (let y = 0; y < h; y++) { const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, dst = y * stride;
    for (let x = 0; x < stride; x++) { const a = x >= bpp ? out[dst + x - bpp] : 0, b = y ? out[dst + x - stride] : 0, c = y && x >= bpp ? out[dst + x - stride - bpp] : 0; let v = raw[src + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1; else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; } else if (f !== 0) throw new Error('filtre PNG inconnu');
      out[dst + x] = v & 255; } }
  return { w, h, bpp, data: out };
}
// Encodage Terrarium (documentation Mapzen / Tilezen) : altitude en mètres = (rouge × 256 + vert + bleu / 256) − 32768
export const terrarium = (r, g, b) => r * 256 + g + b / 256 - 32768;
export const tileXY = (lat, lon, z) => { const n = 2 ** z, la = lat * Math.PI / 180; return [(lon + 180) / 360 * n, (1 - Math.asinh(Math.tan(la)) / Math.PI) / 2 * n]; };
export const tileLat = (y, z) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / 2 ** z))) * 180 / Math.PI;
// Range les pixels d'une tuile dans la grille : minimum (fond de vallée, pour l'écoulement), somme et nombre (moyenne, pour reconnaître la mer).
export function addTile(g, acc, z, tx, ty, png) {
  const n = 2 ** z, { w, h, bpp, data } = png;
  for (let py = 0; py < h; py++) { const lat = tileLat(ty + (py + 0.5) / h, z); if (lat <= g.s || lat >= g.n) continue; const r = Math.min(g.rows - 1, Math.floor((g.n - lat) / g.dLat));
    for (let px = 0; px < w; px++) { const lon = (tx + (px + 0.5) / w) / n * 360 - 180; if (lon <= g.w || lon >= g.e) continue; const c = Math.min(g.cols - 1, Math.floor((lon - g.w) / g.dLon)), i = r * g.cols + c, o = (py * w + px) * bpp, v = terrarium(data[o], data[o + 1], data[o + 2]);
      if (v < acc.min[i]) acc.min[i] = v; acc.sum[i] += v; acc.n[i]++; } }
}
export const newAcc = g => ({ min: new Float32Array(g.size).fill(Infinity), sum: new Float64Array(g.size), n: new Uint16Array(g.size) });

// ---------- cadre calculé et mentions ----------
// Plus large que la zone du projet : il faut suivre l'eau jusqu'à la mer (Liban au nord, Sinaï et אל-עריש à l'ouest, Yarmouk à l'est, golfe d'Eilat au sud).
// Cases de 0,0025° × 0,003° ≈ 277 m × 285 m.
export const FRAME = { s: 29.3, n: 33.5, w: 33.7, e: 36.052, rows: 1680, cols: 784 };
export const rainMeta = date => ({
  v: 1, generated: date, model: 'computed', verified: false,
  note: 'Modèle calculé automatiquement : il montre la direction d’écoulement de l’eau de pluie d’après le relief, pas la quantité d’eau (la plupart des נחלים sont à sec presque toute l’année). Ce n’est pas une donnée vérifiée sur le terrain.',
  method: 'Relief ramené à une grille d’environ 280 m (minimum par case) ; mers = cases à 0 m ou moins reliées au large ; ים המלח = cases sous −400 m ; cours d’eau OpenStreetMap gravés (10 m, 20 m pour un fleuve) ; comblement des cuvettes (priority-flood) ; directions D8. Le bord du cadre est une sortie : la mer d’arrivée n’y est jamais devinée.',
  license: 'Cours d’eau, noms et limites : © les contributeurs d’OpenStreetMap, ODbL 1.0. Relief : Terrain Tiles (Mapzen / Tilezen, Registry of Open Data on AWS) ; sur cette région, SRTM (U.S. Geological Survey, domaine public) et bathymétrie ETOPO1 (NOAA).',
  attribution: ['© OpenStreetMap contributors', 'United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.', 'Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration', 'Terrain Tiles: Mapzen / Tilezen, hosted by the Registry of Open Data on AWS'],
  sources: [
    { name: 'Terrain Tiles (tuiles Terrarium)', url: 'https://registry.opendata.aws/terrain-tiles/', doc: 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md', use: 'relief' },
    { name: 'OpenStreetMap', url: 'https://www.openstreetmap.org/copyright', use: 'cours d’eau (waterway = river, stream, wadi), noms en hébreu, limites pour la zone couverte' },
  ],
});
