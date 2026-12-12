// 🧭 Navigation par les sentiers balisés (calque 🥾 de la carte) — calcul SANS réseau, utilisé tel quel par la carte et par les tests Node.
// Entrée : public/trails/graph.json (fabriqué par tools/trails-graph.mjs) : carrefours (nœuds) et tronçons de sentier entre deux carrefours.
// Ce que fait ce module :
//  * snap    : le point du réseau le plus proche d'une position (sur un tronçon, pas seulement à un carrefour) ;
//  * route   : le chemin le plus court PAR LES SENTIERS entre deux positions (Dijkstra, tas binaire) ;
//  * steps   : l'itinéraire découpé en étapes « suivez le marquage X sur N km » ;
//  * progress: où en est le marcheur sur l'itinéraire, et s'il s'en est écarté.
// Données communautaires (OpenStreetMap) : le résultat n'est jamais présenté comme vérifié.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MDTrailsNav = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const D2R = Math.PI / 180, KY = 111195; // mètres par degré de latitude

  // Distance en mètres (assez précise à l'échelle d'Israël)
  function dist(a0, o0, a1, o1) { const kx = KY * Math.cos((a0 + a1) / 2 * D2R); return Math.hypot((a1 - a0) * KY, (o1 - o0) * kx); }
  function lenM(pts) { let m = 0; for (let i = 1; i < pts.length; i++) m += dist(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]); return m; }
  // Projection du point P sur le segment AB : fraction u (0..1) et distance en mètres
  function proj(la, lo, A, B) {
    const kx = KY * Math.cos(la * D2R);
    const ax = (A[1] - lo) * kx, ay = (A[0] - la) * KY, bx = (B[1] - lo) * kx, by = (B[0] - la) * KY;
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
    const u = L2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / L2)) : 0;
    return { u, d: Math.hypot(ax + u * dx, ay + u * dy) };
  }
  // Tracés compacts : [Δlat, Δlon, …] en cent-millièmes de degré à partir d'un point de départ
  function decodeFrom(base, a) {
    const out = []; let y = Math.round(base[0] * 1e5), x = Math.round(base[1] * 1e5);
    for (let i = 0; i + 1 < (a || []).length; i += 2) { y += a[i]; x += a[i + 1]; out.push([y / 1e5, x / 1e5]); }
    return out;
  }
  function encodeFrom(base, pts) {
    const out = []; let py = Math.round(base[0] * 1e5), px = Math.round(base[1] * 1e5);
    for (const p of pts) { const y = Math.round(p[0] * 1e5), x = Math.round(p[1] * 1e5); out.push(y - py, x - px); py = y; px = x; }
    return out;
  }

  // ------------------------------------------------------------------ Chargement du réseau
  // graph.json : { t:[[idSentier, couleur, nom]], n:[Δlat, Δlon, …] (carrefours, depuis [0,0]), e:[[a, b, mètres, [sentiers], tracé intérieur]] }
  // Un tronçon sans sentier (liste vide) est une « jonction » : deux bouts de sentier à moins de quelques mètres, reliés par le robot.
  const CELL = 0.01; // grille de recherche : ≈ 1 km
  function load(g) {
    const nodes = decodeFrom([0, 0], g.n), N = nodes.length;
    const edges = g.e.map(([a, b, m, t, gi]) => ({ a, b, m, t: t || [], pts: [nodes[a], ...decodeFrom(nodes[a], gi), nodes[b]] }));
    const adj = Array.from({ length: N }, () => []);
    edges.forEach((e, i) => { adj[e.a].push(i); adj[e.b].push(i); });
    const grid = new Map();
    edges.forEach((e, ei) => {
      for (let s = 1; s < e.pts.length; s++) {
        const [a0, o0] = e.pts[s - 1], [a1, o1] = e.pts[s];
        for (let y = Math.floor(Math.min(a0, a1) / CELL); y <= Math.floor(Math.max(a0, a1) / CELL); y++)
          for (let x = Math.floor(Math.min(o0, o1) / CELL); x <= Math.floor(Math.max(o0, o1) / CELL); x++) {
            const k = y * 100000 + x; let c = grid.get(k); if (!c) grid.set(k, c = []); c.push(ei, s);
          }
      }
    });
    const trails = new Map((g.t || []).map(([id, c, n], i) => [i, { id, c, n: n || '' }]));
    return { nodes, edges, adj, grid, trails, generated: g.generated || '' };
  }

  // ------------------------------------------------------------------ Accrochage au réseau
  // Renvoie le point du réseau le plus proche à moins de maxM mètres : { e, s (segment), u, d (mètres), lat, lon, along (mètres depuis e.a) }
  function snap(G, la, lo, maxM = 3000) {
    const r = Math.ceil(maxM / (KY * CELL * Math.cos(la * D2R))) + 1, cy = Math.floor(la / CELL), cx = Math.floor(lo / CELL);
    let best = null; const seen = new Set();
    for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
      const c = G.grid.get(y * 100000 + x); if (!c) continue;
      for (let i = 0; i < c.length; i += 2) {
        const ei = c[i], s = c[i + 1], key = ei * 4096 + s; if (seen.has(key)) continue; seen.add(key);
        const e = G.edges[ei], p = proj(la, lo, e.pts[s - 1], e.pts[s]);
        if (p.d <= maxM && (!best || p.d < best.d)) best = { e: ei, s, u: p.u, d: p.d };
      }
    }
    if (!best) return null;
    const e = G.edges[best.e], A = e.pts[best.s - 1], B = e.pts[best.s];
    best.lat = A[0] + (B[0] - A[0]) * best.u; best.lon = A[1] + (B[1] - A[1]) * best.u;
    // Distance le long du tronçon, mise à l'échelle de sa longueur réelle (le tracé est simplifié)
    const geo = lenM(e.pts), before = lenM(e.pts.slice(0, best.s)) + dist(A[0], A[1], best.lat, best.lon);
    best.along = geo ? before * e.m / geo : 0;
    return best;
  }
  // Morceau du tracé d'un tronçon entre deux positions « along » (en mètres depuis e.a), dans le sens demandé
  function cut(e, from, to) {
    const geo = lenM(e.pts), k = geo ? e.m / geo : 1, lo = Math.min(from, to), hi = Math.max(from, to);
    const out = []; let acc = 0;
    const at = (A, B, m) => { const seg = dist(A[0], A[1], B[0], B[1]) * k, u = seg ? (m - acc) / seg : 0; return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]; };
    for (let i = 1; i < e.pts.length; i++) {
      const A = e.pts[i - 1], B = e.pts[i], seg = dist(A[0], A[1], B[0], B[1]) * k;
      if (acc + seg >= lo && !out.length) out.push(at(A, B, lo));
      if (out.length && acc + seg < hi) out.push(B);
      if (acc + seg >= hi) { if (!out.length) out.push(at(A, B, lo)); out.push(at(A, B, hi)); break; }
      acc += seg;
    }
    if (out.length < 2) out.push(out[0] || e.pts[0]);
    return from <= to ? out : out.reverse();
  }

  // ------------------------------------------------------------------ Plus court chemin
  function heapPush(h, x) { h.push(x); let i = h.length - 1; while (i) { const p = (i - 1) >> 1; if (h[p][0] <= h[i][0]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } }
  function heapPop(h) {
    const top = h[0], last = h.pop();
    if (h.length) { h[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < h.length && h[l][0] < h[m][0]) m = l; if (r < h.length && h[r][0] < h[m][0]) m = r; if (m === i) break; [h[m], h[i]] = [h[i], h[m]]; i = m; } }
    return top;
  }
  // Chemin le plus court entre deux positions. Résultat :
  //  { ok:true, m (mètres sur les sentiers), off:[mètres hors sentier au départ, à l'arrivée], legs:[{pts, m, t:[sentiers], gap}], steps, pts }
  //  { ok:false, why:'far' (pas de sentier à moins de maxM) | 'none' (les deux sentiers ne se rejoignent pas) }
  function route(G, from, to, { maxM = 3000 } = {}) {
    const S = snap(G, from[0], from[1], maxM), T = snap(G, to[0], to[1], maxM);
    if (!S || !T) return { ok: false, why: 'far', start: !S, end: !T };
    const N = G.nodes.length, s = N, t = N + 1; // deux nœuds virtuels : le départ et l'arrivée accrochés au réseau
    const eS = G.edges[S.e], eT = G.edges[T.e];
    const extra = new Map([[s, []], [t, []], [eS.a, []], [eS.b, []], [eT.a, []], [eT.b, []]]);
    const link = (x, y, m, kind) => { extra.get(x).push({ to: y, m, kind }); extra.get(y).push({ to: x, m, kind }); };
    link(s, eS.a, S.along, 'S'); link(s, eS.b, eS.m - S.along, 'S');
    link(t, eT.a, T.along, 'T'); link(t, eT.b, eT.m - T.along, 'T');
    if (S.e === T.e) link(s, t, Math.abs(S.along - T.along), 'ST');
    const best = new Float64Array(N + 2).fill(Infinity), prev = new Int32Array(N + 2).fill(-1), how = new Array(N + 2);
    const h = [[0, s]]; best[s] = 0;
    while (h.length) {
      const [d, u] = heapPop(h);
      if (d > best[u]) continue;
      if (u === t) break;
      const go = (v, m, via) => { const nd = d + m; if (nd < best[v]) { best[v] = nd; prev[v] = u; how[v] = via; heapPush(h, [nd, v]); } };
      if (u < N) for (const ei of G.adj[u]) { const e = G.edges[ei]; go(e.a === u ? e.b : e.a, e.m, { ei }); }
      for (const x of extra.get(u) || []) go(x.to, x.m, { kind: x.kind });
    }
    if (best[t] === Infinity) return { ok: false, why: 'none' };
    // Remonte le chemin et construit les tronçons (legs) dans le sens de la marche
    const chainN = []; for (let v = t; v !== -1; v = prev[v]) chainN.push(v); chainN.reverse();
    const legs = [];
    for (let i = 1; i < chainN.length; i++) {
      const u = chainN[i - 1], v = chainN[i], via = how[v];
      if (via.ei !== undefined) {
        const e = G.edges[via.ei], pts = e.a === u ? e.pts.slice() : e.pts.slice().reverse();
        legs.push({ pts, m: e.m, t: e.t, gap: !e.t.length });
      } else {
        const sn = via.kind === 'T' ? T : S, e = G.edges[sn.e];
        let a, b;
        if (via.kind === 'ST') { a = S.along; b = T.along; }
        else { const end = (u === e.a || v === e.a) ? 0 : e.m; a = (u === s || u === t) ? sn.along : end; b = (v === s || v === t) ? sn.along : end; }
        if (Math.abs(a - b) < 0.5) continue;
        legs.push({ pts: cut(e, a, b), m: Math.abs(a - b), t: e.t, gap: !e.t.length });
      }
    }
    const pts = [];
    for (const l of legs) for (const p of l.pts) { const q = pts[pts.length - 1]; if (!q || q[0] !== p[0] || q[1] !== p[1]) pts.push(p); }
    if (!pts.length) pts.push([S.lat, S.lon]);
    return { ok: true, m: best[t], off: [S.d, T.d], from: [S.lat, S.lon], to: [T.lat, T.lon], legs, pts, steps: steps(G, legs) };
  }

  // ------------------------------------------------------------------ Étapes
  // On suit le même sentier le plus longtemps possible (un tronçon peut appartenir à plusieurs sentiers : on garde celui qui dure).
  function steps(G, legs) {
    const out = []; let i = 0;
    while (i < legs.length) {
      if (legs[i].gap || !legs[i].t.length) { let m = 0; while (i < legs.length && (legs[i].gap || !legs[i].t.length)) m += legs[i++].m; out.push({ gap: true, m }); continue; }
      let bestT = legs[i].t[0], bestJ = i;
      for (const ti of legs[i].t) { let j = i; while (j + 1 < legs.length && legs[j + 1].t.includes(ti)) j++; if (j > bestJ || (j === bestJ && rank(G, ti) < rank(G, bestT))) { bestJ = j; bestT = ti; } }
      let m = 0; for (let k = i; k <= bestJ; k++) m += legs[k].m;
      const tr = G.trails.get(bestT) || { c: 'other', n: '' };
      const last = out[out.length - 1];
      // deux étapes de suite sur le même marquage et le même nom : on les fusionne
      if (last && !last.gap && last.c === tr.c && last.n === tr.n) last.m += m;
      else out.push({ t: bestT, id: tr.id, c: tr.c, n: tr.n, m });
      i = bestJ + 1;
    }
    return out;
  }
  // À longueur égale, on préfère annoncer שביל ישראל, puis un sentier qui a un nom
  function rank(G, ti) { const t = G.trails.get(ti) || {}; return (t.c === 'int' ? 0 : 2) + (t.n ? 0 : 1); }

  // ------------------------------------------------------------------ Suivi pendant la marche
  // Où est le marcheur sur l'itinéraire : { off (mètres de l'itinéraire), done, left (mètres restants), i (segment) }
  function progress(R, la, lo) {
    const P = R.pts; if (!P || P.length < 2) return { off: P && P[0] ? dist(la, lo, P[0][0], P[0][1]) : Infinity, done: 0, left: 0, i: 0 };
    if (!R._cum) { R._cum = [0]; for (let i = 1; i < P.length; i++) R._cum.push(R._cum[i - 1] + dist(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1])); }
    const cum = R._cum, total = cum[cum.length - 1]; let best = null;
    for (let i = 1; i < P.length; i++) { const p = proj(la, lo, P[i - 1], P[i]); if (!best || p.d < best.d) best = { d: p.d, i, at: cum[i - 1] + p.u * (cum[i] - cum[i - 1]) }; }
    const k = total ? R.m / total : 1; // longueurs réelles (le tracé est simplifié)
    return { off: best.d, done: best.at * k, left: Math.max(0, (total - best.at) * k), i: best.i };
  }
  // Temps de marche : 4 km/h sur le plat (le relief n'est pas pris en compte), arrondi à 5 minutes
  function walkMin(m) { return Math.max(5, Math.round(m / 4000 * 60 / 5) * 5); }

  return { dist, lenM, proj, load, snap, route, steps, progress, walkMin, decodeFrom, encodeFrom, cut };
});
