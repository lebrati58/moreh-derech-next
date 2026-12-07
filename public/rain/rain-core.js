// Calque 💧 « לאן הולך הגשם » : lecture du modèle d'écoulement (public/rain/rain.json).
// Module commun au navigateur (map.html), au robot (tools/build-rain.mjs), au contrôle (tools/audit-map.mjs) et aux tests.
// Aucune donnée ici : seulement la grille, le décodage, le suivi d'une goutte et les noms des נחלים rencontrés.
//
// Grille : lignes du nord vers le sud, colonnes de l'ouest vers l'est, pas régulier en degrés.
// Une case porte un code : 0–7 = direction d'écoulement (D8), 8 = non calculé, 9–12 = arrivée.
// Dans le fichier, une case = un caractère : '0'–'7', '.', 'M' (הים התיכון), 'D' (ים המלח), 'R' (ים סוף), 'X' (sort du cadre calculé).

export const DR = [-1, -1, 0, 1, 1, 1, 0, -1];   // N, NE, E, SE, S, SO, O, NO
export const DC = [0, 1, 1, 1, 0, -1, -1, -1];
export const NONE = 8, MED = 9, DEAD = 10, RED = 11, OUT = 12;
export const ENDS = { M: MED, D: DEAD, R: RED, X: OUT };
const CH = '01234567.MDRX';
export const endLetter = code => (code >= MED && code <= OUT ? CH[code] : '');

export function gridOf(m) {
  const g = { s: +m.s, n: +m.n, w: +m.w, e: +m.e, rows: m.rows | 0, cols: m.cols | 0 };
  if (!(g.n > g.s && g.e > g.w && g.rows > 1 && g.cols > 1)) throw new Error('grille invalide');
  g.dLat = (g.n - g.s) / g.rows; g.dLon = (g.e - g.w) / g.cols; g.size = g.rows * g.cols;
  return g;
}
export const cellAt = (g, lat, lon) => {
  if (!(lat > g.s && lat < g.n && lon > g.w && lon < g.e)) return -1;
  const r = Math.min(g.rows - 1, Math.floor((g.n - lat) / g.dLat)), c = Math.min(g.cols - 1, Math.floor((lon - g.w) / g.dLon));
  return r * g.cols + c;
};
export const centerOf = (g, i) => { const r = Math.floor(i / g.cols), c = i - r * g.cols; return [g.n - (r + 0.5) * g.dLat, g.w + (c + 0.5) * g.dLon]; };
// taille d'une case en km, à la ligne r (les méridiens se resserrent vers le nord)
export const cellKm = (g, r) => { const lat = g.n - (r + 0.5) * g.dLat; return [g.dLon * 111.32 * Math.cos(lat * Math.PI / 180), g.dLat * 110.57]; };
export const stepKm = (g, r, d) => { const k = cellKm(g, r); return Math.hypot(DC[d] * k[0], DR[d] * k[1]); };
export const onEdge = (g, i) => { const r = Math.floor(i / g.cols), c = i - r * g.cols; return r === 0 || c === 0 || r === g.rows - 1 || c === g.cols - 1; };
// par quel côté du cadre le trajet sort (case d'arrivée 'X')
export const exitSide = (g, i) => { const r = Math.floor(i / g.cols), c = i - r * g.cols; return c === 0 ? 'w' : c === g.cols - 1 ? 'e' : r === 0 ? 'n' : r === g.rows - 1 ? 's' : ''; };

export function decodeFlow(str, size) {
  if (typeof str !== 'string' || (size != null && str.length !== size)) throw new Error('grille de directions absente ou de mauvaise taille');
  const f = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); f[i] = c >= 48 && c <= 55 ? c - 48 : c === 77 ? MED : c === 68 ? DEAD : c === 82 ? RED : c === 88 ? OUT : NONE; }
  return f;
}
export function encodeFlow(flow) { const a = new Array(flow.length); for (let i = 0; i < flow.length; i++) a[i] = CH[flow[i]] || '.'; return a.join(''); }

// Arrivée de chaque case (0 = inconnue, sinon MED / DEAD / RED / OUT). Une boucle ou une sortie de grille donne 0 : `bad` les compte.
export function labelAll(g, flow) {
  const lab = new Uint8Array(g.size), state = new Uint8Array(g.size), stack = [];
  let bad = 0;
  for (let i0 = 0; i0 < g.size; i0++) {
    if (state[i0] || flow[i0] === NONE) continue;
    let i = i0, res = 0; stack.length = 0;
    for (;;) {
      const f = flow[i];
      if (f >= MED) { res = f; state[i] = 2; lab[i] = f; break; }
      if (f === NONE || state[i] === 1) { res = 0; break; }          // case non calculée, ou boucle
      if (state[i] === 2) { res = lab[i]; break; }
      state[i] = 1; stack.push(i);
      const r = Math.floor(i / g.cols) + DR[f], c = i % g.cols + DC[f];
      if (r < 0 || c < 0 || r >= g.rows || c >= g.cols) { res = 0; break; }
      i = r * g.cols + c;
    }
    if (!res) bad += stack.length;
    for (let k = 0; k < stack.length; k++) { state[stack[k]] = 2; lab[stack[k]] = res; }
  }
  return { label: lab, bad };
}

// Trajet d'une goutte depuis la case i : liste des cases, arrivée (0 si le trajet se perd), longueur en km (de centre de case en centre de case).
export function trace(g, flow, i, max = 20000) {
  const cells = []; let km = 0, end = 0;
  if (i < 0 || i >= g.size) return { cells, end, km };
  for (let n = 0; n < max; n++) {
    const f = flow[i]; cells.push(i);
    if (f >= MED) { end = f; break; }
    if (f === NONE) break;
    const r0 = Math.floor(i / g.cols), r = r0 + DR[f], c = i % g.cols + DC[f];
    if (r < 0 || c < 0 || r >= g.rows || c >= g.cols) break;
    km += stepKm(g, r0, f); i = r * g.cols + c;
  }
  return { cells, end, km };
}

// ---------- נחלים : chaque tracé est une suite de cases voisines = case de départ + un chiffre (0–7) par pas ----------
export function chainOf(g, cells) {
  const runs = []; let start = -1, s = '', prev = -1;
  const flush = () => { if (start >= 0) runs.push([start, s]); start = -1; s = ''; };
  for (const i of cells) {
    if (i < 0) { flush(); prev = -1; continue; }
    if (i === prev) continue;
    if (prev >= 0) {
      const dr = Math.floor(i / g.cols) - Math.floor(prev / g.cols), dc = i % g.cols - prev % g.cols;
      let d = -1; for (let k = 0; k < 8; k++) if (DR[k] === dr && DC[k] === dc) d = k;
      if (d < 0) { flush(); start = i; } else s += d;
    } else start = i;
    prev = i;
  }
  flush();
  return runs;
}
export function unchain(g, run) {
  let i = run[0]; const out = [i], s = run[1] || '';
  for (let k = 0; k < s.length; k++) {
    const d = s.charCodeAt(k) - 48, r = Math.floor(i / g.cols) + DR[d], c = i % g.cols + DC[d];
    if (!(d >= 0 && d < 8) || r < 0 || c < 0 || r >= g.rows || c >= g.cols) break;
    i = r * g.cols + c; out.push(i);
  }
  return out;
}
// nom du נחל qui passe dans chaque case (0 = aucun, sinon numéro du נחל + 1). Un fleuve (k = 'river') l'emporte sur un נחל dans la même case.
export function nameIndex(g, streams) {
  const at = new Uint16Array(g.size), river = new Uint8Array(g.size);
  (streams || []).forEach((st, n) => { if (n >= 65534) return; const isR = st.k === 'river' ? 1 : 0;
    for (const run of st.r || []) for (const i of unchain(g, run)) if (!at[i] || (isR && !river[i])) { at[i] = n + 1; river[i] = isR; } });
  return at;
}
// Noms rencontrés le long du trajet, dans l'ordre, de l'amont vers l'aval. Un nom compte s'il est suivi sur au moins `min` cases
// (une case isolée = le trajet a seulement frôlé un confluent).
export function namesAlong(cells, at, streams, min = 3) {
  const count = new Map(), first = new Map();
  cells.forEach((i, k) => { const n = at[i]; if (!n) return; count.set(n, (count.get(n) || 0) + 1); if (!first.has(n)) first.set(n, k); });
  return [...count.keys()].filter(n => count.get(n) >= min).sort((a, b) => first.get(a) - first.get(b)).map(n => streams[n - 1].n).filter((v, k, a) => a.indexOf(v) === k);
}

// ---------- zone couverte : par ligne, des intervalles [début, fin[ de colonnes ----------
export function runsOfMask(g, mask) {
  const out = [];
  for (let r = 0; r < g.rows; r++) { const row = []; let c = 0;
    while (c < g.cols) { if (mask[r * g.cols + c]) { const a = c; while (c < g.cols && mask[r * g.cols + c]) c++; row.push(a, c); } else c++; }
    out.push(row); }
  return out;
}
export function maskOfRuns(g, runs) {
  const m = new Uint8Array(g.size);
  if (!Array.isArray(runs) || runs.length !== g.rows) throw new Error('zone absente ou de mauvaise taille');
  runs.forEach((row, r) => { for (let k = 0; k + 1 < row.length; k += 2) for (let c = Math.max(0, row[k]); c < Math.min(g.cols, row[k + 1]); c++) m[r * g.cols + c] = 1; });
  return m;
}

// Lecture complète du fichier : grille, directions, arrivée de chaque case, zone, noms.
export function openRain(data) {
  const g = gridOf(data.grid), flow = decodeFlow(data.flow, g.size), L = labelAll(g, flow);
  return { g, flow, label: L.label, bad: L.bad, zone: maskOfRuns(g, data.zone), streams: data.streams || [], names: nameIndex(g, data.streams) };
}
// Ce que la carte affiche pour un point touché. null = hors de la zone couverte.
export function dropAt(R, lat, lon) {
  const i = cellAt(R.g, lat, lon);
  if (i < 0 || !R.zone[i] || R.flow[i] === NONE) return null;
  const t = trace(R.g, R.flow, i);
  if (!t.end) return null;
  const pts = t.cells.map(c => centerOf(R.g, c)); pts[0] = [lat, lon];
  return { cell: i, end: endLetter(t.end), side: t.end === OUT ? exitSide(R.g, t.cells[t.cells.length - 1]) : '', km: t.km, cells: t.cells, pts, names: namesAlong(t.cells, R.names, R.streams) };
}
