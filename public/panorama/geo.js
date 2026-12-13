// פנורמה חיה — calculs purs (sans DOM), partagés par la page, le robot de données et les tests.
// Repère du monde : local ENU (x = Est, y = Nord, z = Haut) centré sur le point de vue.
// Orientation du téléphone : convention W3C DeviceOrientation, R = Rz(alpha)·Rx(beta)·Ry(gamma) (téléphone → monde).
// La caméra arrière regarde le long de −Z du téléphone ; l'écran : X à droite, Y en haut (portrait).
export const R_EARTH = 6371008.8;
export const REFRACTION = 0.13;
const D = Math.PI / 180;

// --- Géographie -------------------------------------------------------------
export function enu(vp, t) {
  const n = (t.lat - vp.lat) * D * R_EARTH;
  const e = (t.lon - vp.lon) * D * R_EARTH * Math.cos(vp.lat * D);
  const d = Math.hypot(e, n);
  const drop = d * d / (2 * R_EARTH) * (1 - REFRACTION); // courbure de la Terre, corrigée de la réfraction
  const u = (t.h ?? 0) - (vp.h ?? 0) - drop;
  return { e, n, u, d };
}
export function azEl(vp, t) {
  const { e, n, u, d } = enu(vp, t);
  return { az: (Math.atan2(e, n) / D + 360) % 360, el: Math.atan2(u, d) / D, dist: Math.hypot(d, u) };
}
export function dirFromAzEl(az, el) { return [Math.cos(el * D) * Math.sin(az * D), Math.cos(el * D) * Math.cos(az * D), Math.sin(el * D)]; }
export function azElFromDir(v) { return { az: (Math.atan2(v[0], v[1]) / D + 360) % 360, el: Math.atan2(v[2], Math.hypot(v[0], v[1])) / D }; }
export const WINDS = ['צפון', 'צפון־מזרח', 'מזרח', 'דרום־מזרח', 'דרום', 'דרום־מערב', 'מערב', 'צפון־מערב'];
export const windName = az => WINDS[Math.round(((az % 360) + 360) % 360 / 45) % 8];

// Relief en grille (format de public/jerusalem3d/geo.json → dem) : interpolation bilinéaire ; null hors de la zone.
export function demHeight(dem, lat, lon) {
  if (!dem) return null;
  const r = (dem.north - lat) / dem.stepLat, c = (lon - dem.west) / dem.stepLon;
  if (r < 0 || c < 0 || r > dem.rows - 1 || c > dem.cols - 1) return null;
  const r0 = Math.floor(r), c0 = Math.floor(c), r1 = Math.min(r0 + 1, dem.rows - 1), c1 = Math.min(c0 + 1, dem.cols - 1);
  const H = (i, j) => dem.heights[i * dem.cols + j];
  const vals = [H(r0, c0), H(r0, c1), H(r1, c0), H(r1, c1)];
  if (vals.some(v => v == null)) return null;
  const fr = r - r0, fc = c - c0;
  return (vals[0] * (1 - fc) + vals[1] * fc) * (1 - fr) + (vals[2] * (1 - fc) + vals[3] * fc) * fr;
}
// Ligne de vue au-dessus du RELIEF seulement (les bâtiments ne sont pas dans le modèle).
// 'blocked' si le sol dépasse la ligne de plus de `tol` mètres ; 'unknown' si le relief ne couvre pas tout le trajet.
export function terrainCheck(dem, a, b, { step = 15, margin = 40, tol = 3 } = {}) {
  const { d } = enu(a, b);
  if (d < 2 * margin) return 'clear';
  const n = Math.ceil(d / step);
  for (let i = 1; i < n; i++) {
    const s = i / n, dist = s * d;
    if (dist < margin || d - dist < margin) continue;
    const lat = a.lat + (b.lat - a.lat) * s, lon = a.lon + (b.lon - a.lon) * s;
    const g = demHeight(dem, lat, lon);
    if (g == null) return 'unknown';
    const line = a.h + (b.h - a.h) * s - dist * (d - dist) / (2 * R_EARTH) * (1 - REFRACTION);
    if (g > line + tol) return 'blocked';
  }
  return 'clear';
}

// --- Matrices 3×3 (ligne par ligne) -----------------------------------------
export const mul = (A, B) => { const C = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]; return C; };
export const apply = (A, v) => [A[0] * v[0] + A[1] * v[1] + A[2] * v[2], A[3] * v[0] + A[4] * v[1] + A[5] * v[2], A[6] * v[0] + A[7] * v[1] + A[8] * v[2]];
export const applyT = (A, v) => [A[0] * v[0] + A[3] * v[1] + A[6] * v[2], A[1] * v[0] + A[4] * v[1] + A[7] * v[2], A[2] * v[0] + A[5] * v[1] + A[8] * v[2]];
export function rotZ(deg) { const c = Math.cos(deg * D), s = Math.sin(deg * D); return [c, -s, 0, s, c, 0, 0, 0, 1]; }
export function rotAxis(ax, deg) {
  const [x, y, z] = ax, c = Math.cos(deg * D), s = Math.sin(deg * D), t = 1 - c;
  return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c];
}
// W3C : matrice de rotation téléphone → monde à partir d'alpha, beta, gamma (degrés).
export function eulerToMatrix(alpha, beta, gamma) {
  const cA = Math.cos(alpha * D), sA = Math.sin(alpha * D), cB = Math.cos(beta * D), sB = Math.sin(beta * D), cG = Math.cos(gamma * D), sG = Math.sin(gamma * D);
  return [cA * cG - sA * sB * sG, -cB * sA, cA * sG + cG * sA * sB,
    cG * sA + cA * sB * sG, cA * cB, sA * sG - cA * cG * sB,
    -cB * sG, sB, cB * cG];
}
export const forwardAz = R => azElFromDir(apply(R, [0, 0, -1])).az;

// --- Caméra -----------------------------------------------------------------
// cam = { w, h, f, angle } : taille de la vue (px CSS), focale en px, angle de l'écran (screen.orientation.angle).
// corr = { yaw, pitch, roll } : corrections de calibration (degrés).
export function cameraMatrix(Rdev, corr, angle = 0) {
  const a = angle * D, sx = [Math.cos(a), Math.sin(a), 0]; // axe « droite de l'écran » dans le repère du téléphone
  return mul(mul(rotZ(corr.yaw || 0), Rdev), mul(rotAxis(sx, corr.pitch || 0), rotZ(corr.roll || 0)));
}
export function project(Rc, w, cam) {
  const v = applyT(Rc, w), a = (cam.angle || 0) * D;
  const xs = v[0] * Math.cos(a) + v[1] * Math.sin(a), ys = -v[0] * Math.sin(a) + v[1] * Math.cos(a), depth = -v[2];
  if (depth <= 1e-6) return null;
  return { x: cam.w / 2 + cam.f * xs / depth, y: cam.h / 2 - cam.f * ys / depth, depth };
}
export function unproject(Rc, px, py, cam) {
  const a = (cam.angle || 0) * D, xs = (px - cam.w / 2) / cam.f, ys = -(py - cam.h / 2) / cam.f;
  const v = [xs * Math.cos(a) - ys * Math.sin(a), xs * Math.sin(a) + ys * Math.cos(a), -1];
  const w = apply(Rc, v), n = Math.hypot(...w);
  return [w[0] / n, w[1] / n, w[2] / n];
}
export const angleBetween = (a, b) => Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (Math.hypot(...a) * Math.hypot(...b))))) / D;
export const focalFromFov = (px, fovDeg) => (px / 2) / Math.tan(fovDeg * D / 2);
export const fovFromFocal = (px, f) => 2 * Math.atan((px / 2) / f) / D;

// Direction de visée de la caméra selon la boussole → correction de lacet initiale (estimation, ±10–20° en pratique).
export const yawFromHeading = (Rdev, heading) => (((forwardAz(Rdev) - heading) % 360) + 540) % 360 - 180;

// --- Calibration ------------------------------------------------------------
// pairs = [{ px, py, dir, R? }] : où l'utilisateur voit le monument à l'écran, la direction calculée du monument, et l'orientation du téléphone à ce moment-là (R, sinon Rdev).
// keys : paramètres à ajuster parmi 'yaw', 'pitch', 'roll', 'f'. Moindres carrés (Gauss-Newton amorti, dérivées numériques).
export function calibrate(Rdev, cam, corr, pairs, keys) {
  const p = { yaw: corr.yaw || 0, pitch: corr.pitch || 0, roll: corr.roll || 0, f: cam.f };
  const res = q => { const c = { ...cam, f: q.f }; const r = [];
    for (const k of pairs) { const s = project(cameraMatrix(k.R || Rdev, q, cam.angle), k.dir, c); if (!s) { r.push(1e4, 1e4); continue; } r.push(s.x - k.px, s.y - k.py); } return r; };
  let lambda = 1e-3, r = res(p), cost = r.reduce((s, x) => s + x * x, 0);
  for (let it = 0; it < 60 && cost > 1e-8; it++) {
    const J = keys.map(k => { const h = k === 'f' ? p.f * 1e-4 : 1e-4; const q = { ...p, [k]: p[k] + h }; return res(q).map((x, i) => (x - r[i]) / h); });
    const n = keys.length, A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => J[i].reduce((s, x, m) => s + x * J[j][m], 0))), g = J.map(col => col.reduce((s, x, m) => s + x * r[m], 0));
    let improved = false;
    for (let tries = 0; tries < 8 && !improved; tries++) {
      const M = A.map((row, i) => row.map((x, j) => x + (i === j ? lambda * (x || 1) : 0)));
      const step = solveLin(M, g.map(x => -x)); if (!step) { lambda *= 10; continue; }
      const q = { ...p }; keys.forEach((k, i) => { q[k] += step[i]; });
      if (q.f <= 50) { lambda *= 10; continue; }
      const r2 = res(q), c2 = r2.reduce((s, x) => s + x * x, 0);
      if (c2 < cost) { Object.assign(p, q); r = r2; cost = c2; lambda = Math.max(lambda / 10, 1e-9); improved = true; } else lambda *= 10;
    }
    if (!improved) break;
  }
  return { corr: { yaw: p.yaw, pitch: p.pitch, roll: p.roll }, f: p.f, rmsPx: Math.sqrt(cost / Math.max(1, r.length)) };
}
function solveLin(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let piv = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    if (Math.abs(M[piv][c]) < 1e-12) return null;
    [M[c], M[piv]] = [M[piv], M[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const k = M[r][c] / M[c][c]; for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}

// Erreur angulaire attendue (degrés) due à une erreur de position `posErr` (m) sur un monument à `dist` (m).
export const parallaxError = (posErr, dist) => Math.atan2(posErr, dist) / D;

// --- Placement des étiquettes ---------------------------------------------
// items = [{ id, x, y, w, h, prio }] (x, y = point visé à l'écran). Les étiquettes montent au-dessus du point,
// sans se chevaucher ; au plus `max` étiquettes, par priorité. Retourne [{ id, lx, ly }] (coin haut-gauche).
export function layoutLabels(items, { max = 8, top = 70, gap = 6, minRise = 46, width = 1e9 } = {}) {
  const placed = [], out = [];
  const ordered = items.filter(i => i.x > -40 && i.x < width + 40).sort((a, b) => b.prio - a.prio).slice(0, max);
  for (const it of ordered) {
    let lx = Math.max(4, Math.min(width - it.w - 4, it.x - it.w / 2));
    let ly = Math.max(top, it.y - minRise - it.h);
    for (let guard = 0; guard < 40; guard++) {
      const hit = placed.find(p => lx < p.lx + p.w + gap && lx + it.w + gap > p.lx && ly < p.ly + p.h + gap && ly + it.h + gap > p.ly);
      if (!hit) break;
      ly = hit.ly - it.h - gap;
      if (ly < top) { ly = Math.max(top, it.y - minRise - it.h); lx = hit.lx + hit.w + gap; if (lx + it.w > width - 4) lx = hit.lx - it.w - gap; }
    }
    const box = { id: it.id, lx, ly, w: it.w, h: it.h };
    placed.push(box); out.push(box);
  }
  return out;
}
