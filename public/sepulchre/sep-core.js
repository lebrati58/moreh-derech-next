// כנסיית הקבר — logique pure (sans DOM) : géométrie des zones, manches du jeu, géoréférencement affine.
// Chargé par sepulchre3d.html et par tests/sepulchre.test.mjs.
(function (root) {
  'use strict';
  function rng(seed) { // mulberry32 sur une graine texte
    let h = 1779033703 ^ String(seed).length;
    for (const ch of String(seed)) { h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
    return function () { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  }
  function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // Contour d'une zone en pixels de la photo (un cercle devient un polygone régulier).
  function points(z) {
    if (z.circle) { const c = z.circle, out = []; for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2; out.push([c[0] + Math.cos(a) * c[2], c[1] + Math.sin(a) * c[2]]); } return out; }
    return z.pts.map(function (p) { return [p[0], p[1]]; });
  }
  function centroid(pts) { let x = 0, y = 0; for (const p of pts) { x += p[0]; y += p[1]; } return [x / pts.length, y / pts.length]; }
  function inside(pt, pts) {
    let c = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const a = pts[i], b = pts[j];
      if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  function validZone(z, size, holders) {
    const pts = z.circle || z.pts ? points(z) : [];
    return !!z.he && pts.length >= 3 && holders.some(function (h) { return h.id === z.holder; }) &&
      pts.every(function (p) { return p[0] >= 0 && p[0] <= size[0] && p[1] >= 0 && p[1] <= size[1]; });
  }
  // Manches : « where » (toucher le lieu) et « who » (à qui est-ce, d'après la carte), en alternance.
  function makeRounds(zones, holders, seed, n) {
    const r = rng(seed), used = {};
    for (const z of zones) used[z.holder] = true;
    const real = holders.filter(function (h) { return used[h.id]; });
    const pool = shuffle(holders.filter(function (h) { return h.id !== 'prv' && h.id !== 'old'; }), r);
    let order = [];
    while (order.length < n) order = order.concat(shuffle(zones, r));
    return order.slice(0, n).map(function (z, i) {
      if (i % 2 === 0) return { kind: 'where', zone: z.id };
      const wrong = shuffle(real.filter(function (h) { return h.id !== z.holder; }), r)
        .concat(pool.filter(function (h) { return h.id !== z.holder && !used[h.id]; })).slice(0, 3);
      return { kind: 'who', zone: z.id, answer: z.holder, options: shuffle(wrong.map(function (h) { return h.id; }).concat([z.holder]), r) };
    });
  }
  // Transformation affine à partir de 3 repères (pixels) et de leurs coordonnées [lon, lat]. null si alignés ou invalides.
  function affine(refs, coords) {
    if (!refs || refs.length !== 3 || !coords || coords.length !== 3) return null;
    if (coords.some(function (c) { return !isFinite(c[0]) || !isFinite(c[1]) || Math.abs(c[0]) > 180 || Math.abs(c[1]) > 90; })) return null;
    const a = refs[0][0], b = refs[0][1], c = refs[1][0], d = refs[1][1], e = refs[2][0], f = refs[2][1];
    const det = (c - a) * (f - b) - (e - a) * (d - b);
    if (Math.abs(det) < 1e-6 * (Math.abs((c - a) * (f - b)) + Math.abs((e - a) * (d - b))) || det === 0) return null;
    return function (p) {
      const u = ((p[0] - a) * (f - b) - (p[1] - b) * (e - a)) / det, w = ((c - a) * (p[1] - b) - (d - b) * (p[0] - a)) / det;
      return [0, 1].map(function (k) { return coords[0][k] + u * (coords[1][k] - coords[0][k]) + w * (coords[2][k] - coords[0][k]); });
    };
  }
  function toGeoJSON(zones, holders, tr) {
    return { type: 'FeatureCollection', features: zones.map(function (z) {
      const pts = points(z), h = holders.find(function (x) { return x.id === z.holder; }) || {};
      return { type: 'Feature', properties: { name: z.he, holder: h.he || '', color: h.color || '', verified: false, georeferencing: 'affine approximatif' },
        geometry: { type: 'Polygon', coordinates: [pts.concat([pts[0]]).map(tr)] } };
    }) };
  }
  root.MDSepulchre = { rng: rng, shuffle: shuffle, points: points, centroid: centroid, inside: inside, validZone: validZone, makeRounds: makeRounds, affine: affine, toGeoJSON: toGeoJSON };
})(typeof globalThis !== 'undefined' ? globalThis : this);
