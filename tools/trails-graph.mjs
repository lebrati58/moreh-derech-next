// 🧭 Réseau des sentiers pour la navigation : calcul SANS réseau (testé par tests/trails-nav.test.mjs).
// Entrée : les mêmes relations OSM que le calque 🥾 (tools/trails-model.mjs), avec pour chaque chemin ses nœuds (ids) et sa géométrie,
// et la liste des sentiers gardés par assemble() (seuls eux entrent dans le réseau : mêmes règles de zone, de rôles et d'exclusion).
// Sortie : public/trails/graph.json, lu par public/trails-nav.js :
//   { t:[[idSentier, couleur, nom]], n:[Δlat, Δlon, …] carrefours, e:[[a, b, mètres, [sentiers], tracé intérieur depuis a]] }
// Un carrefour = un nœud OSM partagé par deux chemins, ou le bout d'un chemin. Un tronçon = le sentier entre deux carrefours.
// « Jonctions » : un bout de sentier sans suite, à moins de joinM mètres d'un autre carrefour, y est relié par un trait droit
// (tronçon sans sentier, montré comme tel à l'élève). Données communautaires : verified:false.
import { simplify, lenKm, COLORS } from './trails-model.mjs';
import { readFileSync } from 'node:fs';
// public/trails-nav.js est un script navigateur (UMD) : on l'évalue tel quel, comme la carte le fait
export const nav = (() => { const self = {}; new Function('self', readFileSync(new URL('../public/trails-nav.js', import.meta.url), 'utf8'))(self); return self.MDTrailsNav; })();

const SKIP_ROLE = /^(alternative|excursion|approach|connection)$/;

export function buildGraph(relations, trails, { ok = () => true, tol = 0.00008, joinM = 25, generated = '' } = {}) {
  const tIdx = new Map(trails.map((t, i) => [t.id, i]));
  // 1. Les chemins des sentiers gardés (un chemin partagé par deux sentiers n'est compté qu'une fois, avec les deux sentiers)
  const ways = new Map();
  for (const r of relations) {
    const ti = tIdx.get(r && r.id); if (ti === undefined) continue;
    for (const m of r.members || []) {
      if (m.type !== 'way' || SKIP_ROLE.test(m.role || '') || !Array.isArray(m.geometry) || !Array.isArray(m.nodes)) continue;
      if (m.nodes.length < 2 || m.nodes.length !== m.geometry.length || m.geometry.some(g => !g)) continue;
      let w = ways.get(m.ref);
      if (!w) ways.set(m.ref, w = { nodes: m.nodes, pts: m.geometry.map(g => [g.lat, g.lon]), t: new Set() });
      w.t.add(ti);
    }
  }
  // 2. Carrefours : nœuds vus plus d'une fois (deux chemins, ou une boucle) et bouts de chemin
  const seen = new Map();
  for (const w of ways.values()) for (const n of w.nodes) seen.set(n, (seen.get(n) || 0) + 1);
  const isJ = (w, i) => i === 0 || i === w.nodes.length - 1 || seen.get(w.nodes[i]) > 1;
  // 3. Tronçons entre carrefours, coupés là où ils sortent de la zone
  const raw = [];
  for (const w of ways.values()) {
    const t = [...w.t].sort((a, b) => a - b);
    let s = 0;
    for (let i = 1; i < w.nodes.length; i++) {
      if (!isJ(w, i)) continue;
      let cur = [];
      const flush = () => { if (cur.length > 1) raw.push({ a: w.nodes[cur[0]], b: w.nodes[cur[cur.length - 1]], pts: cur.map(k => w.pts[k]), t }); cur = []; };
      for (let k = s; k <= i; k++) { if (ok(w.pts[k][0], w.pts[k][1])) cur.push(k); else flush(); }
      flush(); s = i;
    }
  }
  // 4. Numérotation des carrefours utilisés
  const id = new Map(), nodes = [];
  const nid = (osm, p) => { let i = id.get(osm); if (i === undefined) { id.set(osm, i = nodes.length); nodes.push([Math.round(p[0] * 1e5) / 1e5, Math.round(p[1] * 1e5) / 1e5]); } return i; };
  const edges = [];
  for (const r of raw) {
    if (r.a === r.b) continue; // boucle fermée sur elle-même : inutile pour un trajet
    const a = nid(r.a, r.pts[0]), b = nid(r.b, r.pts[r.pts.length - 1]);
    edges.push({ a, b, m: Math.max(1, Math.round(lenKm(r.pts) * 1000)), t: r.t, pts: simplify(r.pts, tol) });
  }
  // 5. Jonctions : bout de sentier isolé → carrefour le plus proche (hors du même tronçon) à moins de joinM mètres
  const deg = new Array(nodes.length).fill(0), nb = Array.from({ length: nodes.length }, () => new Set());
  for (const e of edges) { deg[e.a]++; deg[e.b]++; nb[e.a].add(e.b); nb[e.b].add(e.a); }
  const C = 0.0005, cell = new Map(), key = (y, x) => y * 1000000 + x;
  nodes.forEach((p, i) => { const k = key(Math.floor(p[0] / C), Math.floor(p[1] / C)); let c = cell.get(k); if (!c) cell.set(k, c = []); c.push(i); });
  let joins = 0;
  const done = new Set();
  nodes.forEach((p, i) => {
    if (deg[i] !== 1) return;
    const cy = Math.floor(p[0] / C), cx = Math.floor(p[1] / C); let best = -1, bd = joinM;
    for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) for (const j of cell.get(key(y, x)) || []) {
      if (j === i || nb[i].has(j)) continue;
      const d = nav.dist(p[0], p[1], nodes[j][0], nodes[j][1]); if (d < bd) { bd = d; best = j; }
    }
    if (best < 0) return;
    const k = Math.min(i, best) + ':' + Math.max(i, best); if (done.has(k)) return; done.add(k);
    edges.push({ a: i, b: best, m: Math.max(1, Math.round(bd)), t: [], pts: [nodes[i], nodes[best]] }); joins++;
  });
  // 6. Fichier compact
  let py = 0, px = 0; const n = [];
  for (const p of nodes) { const y = Math.round(p[0] * 1e5), x = Math.round(p[1] * 1e5); n.push(y - py, x - px); py = y; px = x; }
  const e = edges.map(x => [x.a, x.b, x.m, x.t, nav.encodeFrom(nodes[x.a], x.pts.slice(1, -1))]);
  return {
    title: 'רשת השבילים לניווט', source: 'OpenStreetMap', license: 'ODbL', attribution: '© תורמי OpenStreetMap (ODbL)',
    verified: false, generated, joins,
    t: trails.map(t => [t.id, t.c, t.n || '']), n, e
  };
}

// Composantes connexes (union-find) : taille en km de chacune, la plus grande d'abord
export function components(G) {
  const p = G.nodes.map((_, i) => i), f = x => { while (p[x] !== x) x = p[x] = p[p[x]]; return x; };
  for (const e of G.edges) p[f(e.a)] = f(e.b);
  const km = new Map();
  for (const e of G.edges) { const r = f(e.a); km.set(r, (km.get(r) || 0) + e.m / 1000); }
  return [...km.values()].sort((a, b) => b - a);
}

// Contrôle du réseau : renvoie la liste des problèmes (vide = bon). sentinels : trajets connus [[départ], [arrivée], kmMax]
export function auditGraph(g, { ok = () => true, minEdges = 2000, minMainShare = 0.25, sentinels = [] } = {}) {
  const bad = [];
  if (!g || !Array.isArray(g.e) || !Array.isArray(g.n)) return ['fichier illisible'];
  if (g.verified !== false) bad.push('le réseau doit dire verified:false (données communautaires)');
  if (g.e.length < minEdges) bad.push(`trop peu de tronçons : ${g.e.length} (minimum ${minEdges})`);
  const G = nav.load(g);
  let out = 0; for (const [la, lo] of G.nodes) if (!ok(la, lo)) out++;
  if (out) bad.push(`${out} carrefours hors zone`);
  for (const e of g.e) for (const ti of e[3]) if (!g.t[ti] || !COLORS[g.t[ti][1]]) { bad.push('tronçon relié à un sentier inconnu'); break; }
  const comp = components(G), total = comp.reduce((s, x) => s + x, 0);
  if (total && comp[0] / total < minMainShare) bad.push(`réseau trop morcelé : le plus grand morceau fait ${Math.round(comp[0])} km sur ${Math.round(total)}`);
  for (const [a, b, kmMax, label] of sentinels) {
    const r = nav.route(G, a, b, { maxM: 1500 });
    if (!r.ok) bad.push(`trajet témoin impossible : ${label} (${r.why})`);
    else if (r.m / 1000 > kmMax) bad.push(`trajet témoin trop long : ${label} = ${(r.m / 1000).toFixed(1)} km (maximum ${kmMax})`);
  }
  return bad;
}
