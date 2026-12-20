// Moreh Derech NEXT — Jérusalem 3D : maisons de la ville (ILLUSTRATION).
// Aucune maison n'est un fait attesté : on remplit l'enveloppe des murailles de la période avec des volumes simples,
// en laissant des ruelles, en évitant l'esplanade et les monuments. Tirage déterministe (même période = même ville).
// Module pur (sans three.js) pour pouvoir être testé sous Node : placeHouses() renvoie des nombres.

// densité de remplissage par période (1 = Cité de David cananéenne … 12 = aujourd'hui) : part des parcelles bâties
export const FILL = { 1: 0.55, 2: 0.62, 3: 0.6, 4: 0.78, 5: 0.82, 6: 0.74, 7: 0.8, 8: 0.82, 9: 0.84, 10: 0.88, 11: 0.92, 12: 0.94 };
// hauteur typique (m) : maisons basses dans l'Antiquité, un peu plus hautes ensuite
export const HEIGHT = { 1: [2.6, 4.0], 2: [2.8, 4.4], 3: [2.8, 4.4], 4: [3.4, 6.2], 5: [3.4, 6.2], 6: [3.4, 6.0], 7: [3.4, 6.0], 8: [3.6, 6.4], 9: [3.8, 6.8], 10: [3.8, 7.0], 11: [4.0, 7.6], 12: [4.2, 8.2] };
export const MAX_HOUSES = 14000;

// générateur pseudo-aléatoire déterministe (mulberry32)
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export const inside = ([x, z], R) => { let c = false; for (let i = 0, k = R.length - 1; i < R.length; k = i++) { const [xi, zi] = R[i], [xk, zk] = R[k]; if ((zi > z) !== (zk > z) && x < (xk - xi) * (z - zi) / (zk - zi) + xi) c = !c; } return c; };
// un point est « bien dans » un polygone s'il y est avec une marge (4 points décalés de m mètres)
const wellInside = (p, R, m) => inside(p, R) && inside([p[0] + m, p[1]], R) && inside([p[0] - m, p[1]], R) && inside([p[0], p[1] + m], R) && inside([p[0], p[1] - m], R);
const nearIn = (p, R, m) => inside(p, R) || inside([p[0] + m, p[1]], R) || inside([p[0] - m, p[1]], R) || inside([p[0], p[1] + m], R) || inside([p[0], p[1] - m], R);

// poly : enveloppe de la ville [[x,z],…] ; excl : polygones à laisser libres ; opt : { period, spacing, seed, ground(x,z) }
// renvoie { n, data } avec data = Float32Array de n × 8 : x, y (centre), z, largeur, hauteur, profondeur, rotation (rad), teinte (0..1)
export function placeHouses(poly, excl, opt) {
  const { period = 5, spacing = 10, seed = 7, ground = () => 0 } = opt || {};
  if (!poly || poly.length < 3) return { n: 0, data: new Float32Array(0) };
  const xs = poly.map(p => p[0]), zs = poly.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const R = rng(seed * 131 + period), fill = FILL[period] ?? 0.8, [h0, h1] = HEIGHT[period] ?? [3.4, 6];
  const out = [];
  for (let gz = z0; gz < z1; gz += spacing) for (let gx = x0; gx < x1; gx += spacing) {
    const x = gx + spacing * (0.5 + (R() - 0.5) * 0.5), z = gz + spacing * (0.5 + (R() - 0.5) * 0.5);
    if (R() > fill) continue;
    if (!wellInside([x, z], poly, 7)) continue;
    if (excl.some(E => nearIn([x, z], E, 7))) continue;
    // orientation : pâtés d'environ 70 m qui partagent un même angle, avec un léger bruit
    const bx = Math.floor(x / 70), bz = Math.floor(z / 70), bh = rng(bx * 73856093 ^ bz * 19349663 ^ seed)();
    const rot = (bh - 0.5) * 1.1 + (R() - 0.5) * 0.12;
    const w = spacing * (0.55 + R() * 0.25), d = spacing * (0.55 + R() * 0.25), h = h0 + R() * (h1 - h0);
    // la maison suit la pente : on pose le volume sur le point le plus bas de ses 4 coins et on le prolonge vers le haut
    const c = Math.cos(rot), s = Math.sin(rot); let lo = Infinity, hi = -Infinity;
    for (const [ax, az] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const px = x + (ax * w / 2) * c - (az * d / 2) * s, pz = z + (ax * w / 2) * s + (az * d / 2) * c, g = ground(px, pz); if (g < lo) lo = g; if (g > hi) hi = g; }
    const H = h + (hi - lo);
    out.push(x, lo - 0.3 + H / 2, z, w, H, d, rot, R());
    if (out.length / 8 >= MAX_HOUSES) break;
  }
  return { n: out.length / 8, data: Float32Array.from(out) };
}
