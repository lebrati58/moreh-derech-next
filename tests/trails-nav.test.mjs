// 🧭 Navigation par les sentiers : réseau des carrefours (tools/trails-graph.mjs) et calcul d'itinéraire (public/trails-nav.js),
// sur un petit réseau inventé en Galilée — et, s'il existe, le vrai réseau fabriqué par le robot.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { assemble } from '../tools/trails-model.mjs';
import { buildGraph, auditGraph, components, nav } from '../tools/trails-graph.mjs';
import { inZone, eastOfBorder } from '../tools/geo-zone.mjs';

const ok = (la, lo) => inZone(la, lo) && !eastOfBorder(la, lo);
// Carrefours du réseau d'essai
const P = {
  1: [32.90, 35.40], 2: [32.90, 35.42], 3: [32.90, 35.44],
  4: [32.915, 35.42], 5: [32.93, 35.42], 6: [32.92, 35.44],
  7: [32.92009, 35.44], 8: [32.94, 35.44], // 7 : à 10 m de 6, sans nœud commun (bout de sentier isolé)
  9: [31.50, 35.00], 10: [31.52, 35.00] // sentier à part, loin de tout
};
const way = (ref, ...ids) => ({ type: 'way', ref, role: '', nodes: ids, geometry: ids.map(i => ({ lat: P[i][0], lon: P[i][1] })) });
const rel = (id, tags, ...ways) => ({ type: 'relation', id, tags: { type: 'route', route: 'hiking', ...tags }, members: ways });
const RELS = [
  rel(10, { 'osmc:symbol': 'red:white:red_stripe', 'name:he': 'שביל האדום' }, way(100, 1, 2, 3)),
  rel(50, { name: 'שביל ישראל' }, way(100, 1, 2, 3)),
  rel(20, { 'osmc:symbol': 'blue:white:blue_stripe' }, way(200, 2, 4, 5)),
  rel(30, { 'osmc:symbol': 'green:white:green_stripe', 'name:he': 'נחל הירוק' }, way(300, 5, 6), way(301, 6, 3)),
  rel(40, { 'osmc:symbol': 'black:white:black_stripe' }, way(400, 7, 8)),
  rel(70, { 'osmc:symbol': 'red:white:red_stripe' }, way(700, 9, 10))
];
const trails = assemble(RELS, { ok }).trails;
const g = buildGraph(RELS, trails, { ok, generated: '2026-12-08' });
const G = nav.load(JSON.parse(JSON.stringify(g)));
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg} : ${a} au lieu de ${b} ± ${tol}`);

test('réseau : carrefours aux croisements et aux bouts, chemins partagés comptés une fois', () => {
  assert.equal(g.verified, false);
  // carrefours : 1, 2, 3, 5, 6, 7, 8, 9, 10 (4 n'est qu'un point de passage)
  assert.equal(G.nodes.length, 9);
  const real = g.e.filter(e => e[3].length);
  assert.equal(real.length, 7, '1-2, 2-3, 2-5, 5-6, 6-3, 7-8, 9-10');
  const shared = real.filter(e => e[3].length === 2);
  assert.equal(shared.length, 2, 'le chemin 100 (אדום + שביל ישראל) est coupé au carrefour 2 et porte les deux sentiers');
  assert.equal(g.joins, 1, 'le bout isolé 7 est relié au carrefour 6 (10 m)');
  const j = g.e.find(e => !e[3].length); near(j[2], 10, 1, 'longueur de la jonction');
  assert.deepEqual(components(G).length, 2, 'deux morceaux : la Galilée et le sentier à part');
});

test('itinéraire le plus court par les sentiers, étapes par marquage', () => {
  const r = nav.route(G, [32.9001, 35.4001], [32.9399, 35.4401]);
  assert.ok(r.ok);
  near(r.m, 1868 * 2 + 2224 + 10 + 2214, 60, 'mètres : 1→2→3 puis 3→6, jonction, 7→8 (et pas par 2→5)');
  assert.deepEqual(r.steps.map(s => s.gap ? 'gap' : s.c), ['int', 'green', 'gap', 'black'], 'à longueur égale on annonce שביל ישראל');
  assert.equal(r.steps[1].n, 'נחל הירוק');
  near(r.steps[0].m, 3736, 30, 'première étape : 1→3');
  assert.ok(r.off[0] < 20 && r.off[1] < 20, 'départ et arrivée accrochés au sentier');
  assert.deepEqual(r.pts[0].map(x => Math.round(x * 1e3)), [32900, 35400]);
  assert.deepEqual(r.pts[r.pts.length - 1].map(x => Math.round(x * 1e3)), [32940, 35440]);
  // dans l'autre sens : même longueur
  near(nav.route(G, [32.9399, 35.4401], [32.9001, 35.4001]).m, r.m, 1, 'sens inverse');
});

test('départ et arrivée sur le même tronçon, au milieu d’un tronçon', () => {
  const r = nav.route(G, [32.9003, 35.405], [32.9003, 35.415]);
  assert.ok(r.ok); near(r.m, 934, 15, 'mètres entre les deux points du tronçon 1-2');
  assert.equal(r.steps.length, 1);
  const r2 = nav.route(G, [32.9, 35.41], [32.915, 35.4402]);
  near(r2.m, 934 + 1868 + 2224 * 0.75, 60, 'du milieu de 1-2 aux trois quarts de 3-6');
});

test('pas de sentier à proximité, ou deux sentiers qui ne se rejoignent pas', () => {
  const far = nav.route(G, [33.2, 35.6], [32.9, 35.4]);
  assert.deepEqual([far.ok, far.why, far.start], [false, 'far', true]);
  const none = nav.route(G, [32.9, 35.4], [31.51, 35.0]);
  assert.deepEqual([none.ok, none.why], [false, 'none']);
});

test('suivi de la marche : distance restante, écart à l’itinéraire', () => {
  const r = nav.route(G, [32.9, 35.4], [32.9, 35.44]);
  const mid = nav.progress(r, 32.9, 35.42);
  near(mid.off, 0, 1, 'sur le sentier'); near(mid.left, 1868, 20, 'reste la moitié'); near(mid.done, 1868, 20, 'moitié faite');
  near(nav.progress(r, 32.9018, 35.42).off, 200, 5, 'à 200 m au nord du sentier');
  assert.equal(nav.walkMin(4000), 60); assert.equal(nav.walkMin(100), 5);
});

test('contrôle du réseau : zone, sentiers connus, trajet témoin', () => {
  assert.deepEqual(auditGraph(g, { ok, minEdges: 5, minMainShare: 0.5, sentinels: [[[32.9, 35.4], [32.94, 35.44], 9, 'essai']] }), []);
  assert.match(auditGraph(g, { ok, minEdges: 5, sentinels: [[[32.9, 35.4], [32.94, 35.44], 5, 'essai']] }).join(), /trop long/);
  assert.match(auditGraph(g, { ok, minEdges: 5, sentinels: [[[32.9, 35.4], [31.51, 35.0], 500, 'essai']] }).join(), /impossible/);
  assert.match(auditGraph({ ...g, verified: true }, { ok, minEdges: 5 }).join(), /verified/);
  assert.match(auditGraph(g, { ok, minEdges: 500 }).join(), /trop peu/);
  // un sentier hors zone n'entre pas dans le réseau
  const gaza = [rel(80, { colour: 'green' }, { type: 'way', ref: 800, role: '', nodes: [1, 2], geometry: [{ lat: 31.5, lon: 34.4 }, { lat: 31.45, lon: 34.38 }] })];
  assert.equal(buildGraph(gaza, [{ id: 80, c: 'green', n: '' }], { ok }).e.length, 0);
});

// Le vrai réseau du robot (s'il a déjà tourné)
const REAL = new URL('../public/trails/graph.json', import.meta.url);
test('vrai réseau des sentiers (public/trails/graph.json)', { skip: !existsSync(REAL) && 'pas encore fabriqué par le robot' }, () => {
  const real = JSON.parse(readFileSync(REAL, 'utf8'));
  assert.deepEqual(auditGraph(real, { ok }), []);
  const ids = new Set(JSON.parse(readFileSync(new URL('../public/trails/trails.json', import.meta.url), 'utf8')).trails.map(t => t.id));
  assert.ok(real.t.every(t => ids.has(t[0])), 'chaque sentier du réseau est dans le calque 🥾');
});
