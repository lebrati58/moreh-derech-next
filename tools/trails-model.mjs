// Calque 🥾 « שבילים מסומנים » : calcul SANS réseau (testé par tests/trails.test.mjs).
// Entrée : les itinéraires de randonnée d'OpenStreetMap (relations route=hiking / route=foot, avec la géométrie de leurs chemins).
// Sortie : public/trails/trails.json — pour chaque sentier, la couleur de son marquage, son nom hébreu s'il en a un, sa longueur et son tracé.
// Règles du projet : aucun texte sur la carte (le nom n'apparaît que dans la fiche, et seulement en hébreu) ; zone = tools/geo-zone.mjs ;
// ce sont des données communautaires : le fichier porte verified:false et la fiche le dit.

// Couleurs de marquage des sentiers en Israël (סימון שבילים) : nom hébreu et couleur du trait sur la carte.
export const COLORS = {
  red: { he: 'אדום', c: '#e53935' },
  blue: { he: 'כחול', c: '#2f7df6' },
  green: { he: 'ירוק', c: '#2fa84f' },
  black: { he: 'שחור', c: '#15171c' },
  orange: { he: 'כתום', c: '#ff8c1a' },
  purple: { he: 'סגול', c: '#9c4dcc' },
  yellow: { he: 'צהוב', c: '#f2c200' },
  int: { he: 'שביל ישראל', c: '#ff8c1a' },
  other: { he: 'סימון אחר', c: '#b8c0d8' }
};
const HEX = { '#ff0000': 'red', '#f00': 'red', '#0000ff': 'blue', '#00f': 'blue', '#008000': 'green', '#00ff00': 'green', '#000000': 'black', '#000': 'black', '#ffa500': 'orange', '#800080': 'purple', '#ffff00': 'yellow' };
const norm = v => { v = String(v || '').trim().toLowerCase(); return HEX[v] || v; };
const known = v => v && COLORS[v] && v !== 'int' && v !== 'other';

// שביל ישראל : reconnu par son nom (hébreu ou anglais) ou sa référence.
export function isInt(t = {}) {
  return /שביל ישראל/.test(t['name:he'] || t.name || '') || /israel national trail/i.test((t['name:en'] || '') + ' ' + (t.name || '')) || /^INT$/i.test(t.ref || '');
}
// Couleur du marquage : d'abord la bande du symbole OSM (osmc:symbol « couleur_du_chemin:fond:bande »), puis l'étiquette colour, puis la couleur du chemin.
export function colorOf(t = {}) {
  if (isInt(t)) return 'int';
  const p = String(t['osmc:symbol'] || '').split(':');
  const fg = norm((p[2] || '').split('_')[0]);
  if (known(fg)) return fg;
  if (known(norm(t.colour))) return norm(t.colour);
  if (known(norm(p[0]))) return norm(p[0]);
  return 'other';
}
// Nom hébreu seulement (name:he, sinon name s'il est en hébreu) ; jamais de lettres latines ou arabes.
export function cleanName(t = {}) {
  const n = String(t['name:he'] || (/[א-ת]/.test(t.name || '') ? t.name : '') || '').replace(/[֑-ׇ‎‏]/g, '').replace(/\s+/g, ' ').trim();
  return /[א-ת]/.test(n) && !/[A-Za-z؀-ۿ]/.test(n) && n.length >= 2 && n.length <= 80 ? n : '';
}

const same = (a, b) => a[0] === b[0] && a[1] === b[1];
// Met bout à bout les chemins d'un itinéraire quand leurs extrémités se touchent (dans un sens ou dans l'autre).
export function chain(ways) {
  const out = []; let single = false; // single : la chaîne en cours n'a encore qu'un chemin (on peut alors la retourner)
  for (const w of ways) {
    if (!w || w.length < 2) continue;
    const last = out[out.length - 1];
    if (last && single && !same(last[last.length - 1], w[0]) && !same(last[last.length - 1], w[w.length - 1]) && (same(last[0], w[0]) || same(last[0], w[w.length - 1]))) last.reverse();
    if (last && same(last[last.length - 1], w[0])) { last.push(...w.slice(1)); single = false; }
    else if (last && same(last[last.length - 1], w[w.length - 1])) { last.push(...w.slice(0, -1).reverse()); single = false; }
    else { out.push(w.slice()); single = true; }
  }
  return out;
}
// Simplification de Douglas-Peucker (tolérance en degrés ; 0,00008° ≈ 8 m).
export function simplify(pts, tol = 0.00008) {
  if (pts.length < 3) return pts.slice();
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const st = [[0, pts.length - 1]];
  while (st.length) {
    const [a, b] = st.pop(); let md = 0, mi = -1;
    const [ay, ax] = pts[a], [by, bx] = pts[b], dy = by - ay, dx = bx - ax, L2 = dy * dy + dx * dx;
    for (let i = a + 1; i < b; i++) {
      const [py, px] = pts[i]; let d;
      if (!L2) d = Math.hypot(py - ay, px - ax);
      else { const u = Math.max(0, Math.min(1, ((py - ay) * dy + (px - ax) * dx) / L2)); d = Math.hypot(py - ay - u * dy, px - ax - u * dx); }
      if (d > md) { md = d; mi = i; }
    }
    if (md > tol && mi > 0) { keep[mi] = 1; st.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
// Coupe un tracé là où il sort de la zone (ok(lat, lon) faux) : on garde seulement les morceaux dans la zone.
export function clip(pts, ok) {
  const out = []; let cur = [];
  for (const p of pts) { if (ok(p[0], p[1])) cur.push(p); else { if (cur.length > 1) out.push(cur); cur = []; } }
  if (cur.length > 1) out.push(cur);
  return out;
}
export function lenKm(pts) {
  let m = 0;
  for (let i = 1; i < pts.length; i++) { const la = (pts[i][0] + pts[i - 1][0]) / 2 * Math.PI / 180; m += Math.hypot((pts[i][0] - pts[i - 1][0]) * 111.2, (pts[i][1] - pts[i - 1][1]) * 111.2 * Math.cos(la)); }
  return m;
}
// Tracé compact : [lat0, lon0, Δlat, Δlon, …] en cent-millièmes de degré (≈ 1 m).
export function encode(pts) {
  const out = []; let py = 0, px = 0;
  pts.forEach((p, i) => { const y = Math.round(p[0] * 1e5), x = Math.round(p[1] * 1e5); out.push(i ? y - py : y, i ? x - px : x); py = y; px = x; });
  return out;
}
export function decode(a) {
  const out = []; let y = 0, x = 0;
  for (let i = 0; i + 1 < a.length; i += 2) { y += a[i]; x += a[i + 1]; out.push([y / 1e5, x / 1e5]); }
  return out;
}

// relations : éléments Overpass (type relation, avec tags et members[].geometry) ; ok(lat, lon) : dans la zone ?
// maxKm : un sentier plus long (hors שביל ישראל) est une erreur de saisie dans OSM — constaté le 2026-12-08 : « שביל גולני » (≈ 70 km en Galilée)
// y fait 1 129 km, d'Eilat à Metula. Il est écarté et noté dans le fichier (excluded), jamais montré à l'élève.
export function assemble(relations, { ok = () => true, tol = 0.00008, minKm = 0.3, maxKm = 400, generated = '' } = {}) {
  const trails = [], seen = new Set(), excluded = [];
  for (const r of relations) {
    if (!r || r.type !== 'relation' || seen.has(r.id)) continue; seen.add(r.id);
    const t = r.tags || {};
    if (!/^(hiking|foot)$/.test(t.route || '') || /^(disused|abandoned|proposed)$/.test(t.state || '')) continue;
    const ways = (r.members || []).filter(m => m.type === 'way' && Array.isArray(m.geometry) && m.geometry.length > 1 && !/^(alternative|excursion|approach|connection)$/.test(m.role || ''))
      .map(m => m.geometry.filter(Boolean).map(g => [g.lat, g.lon]));
    const lines = []; let km = 0;
    for (const ch of chain(ways)) for (const part of clip(simplify(ch, tol), ok)) { const k = lenKm(part); if (k < 0.05) continue; lines.push(part); km += k; }
    if (!lines.length || km < minKm) continue;
    if (km > maxKm && colorOf(t) !== 'int') { excluded.push({ id: r.id, n: cleanName(t), km: Math.round(km), why: 'trop long : erreur probable dans OSM' }); continue; }
    trails.push({ id: r.id, c: colorOf(t), n: cleanName(t), km: Math.round(km * 10) / 10, l: lines.map(encode) });
  }
  // שביל ישראל en dernier : dessiné par-dessus les autres
  trails.sort((a, b) => (a.c === 'int') - (b.c === 'int') || a.c.localeCompare(b.c) || a.id - b.id);
  const colors = {};
  for (const tr of trails) { const c = colors[tr.c] ||= { n: 0, km: 0 }; c.n++; c.km = Math.round((c.km + tr.km) * 10) / 10; }
  return {
    title: 'שבילים מסומנים', source: 'OpenStreetMap', license: 'ODbL', attribution: '© תורמי OpenStreetMap (ODbL)',
    verified: false, generated, count: trails.length, colors, excluded, trails
  };
}

// Contrôle du fichier : renvoie la liste des problèmes (vide = bon).
export function auditTrails(d, { ok = () => true, minTrails = 200, minIntKm = 700, minPerColor = 20 } = {}) {
  const bad = [];
  if (!d || !Array.isArray(d.trails)) return ['fichier illisible'];
  if (d.verified !== false) bad.push('le fichier doit dire verified:false (données communautaires)');
  if (d.trails.length < minTrails) bad.push(`trop peu de sentiers : ${d.trails.length} (minimum ${minTrails})`);
  const intKm = d.trails.filter(t => t.c === 'int').reduce((s, t) => s + t.km, 0);
  if (intKm < minIntKm) bad.push(`שביל ישראל trop court : ${Math.round(intKm)} km (minimum ${minIntKm})`);
  for (const c of ['red', 'blue', 'green', 'black']) { const n = d.trails.filter(t => t.c === c).length; if (n < minPerColor) bad.push(`marquage ${COLORS[c].he} : ${n} sentiers (minimum ${minPerColor})`); }
  let out = 0;
  for (const t of d.trails) {
    if (t.c !== 'int' && t.km > 400) bad.push(`sentier invraisemblable (${t.km} km) : ${t.n || t.id}`);
    if (!COLORS[t.c]) bad.push(`couleur inconnue : ${t.c}`);
    if (t.n && (!/[א-ת]/.test(t.n) || /[A-Za-z؀-ۿ]/.test(t.n))) bad.push(`nom pas en hébreu : ${t.n}`);
    for (const l of t.l) for (const [la, lo] of decode(l)) if (!ok(la, lo)) out++;
  }
  if (out) bad.push(`${out} points hors zone`);
  return bad;
}
