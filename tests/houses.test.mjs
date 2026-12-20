import test from 'node:test';
import assert from 'node:assert/strict';
import { placeHouses, FILL, MAX_HOUSES, inside } from '../public/jerusalem3d/houses.js';
const SQ = [[0, 0], [600, 0], [600, 400], [0, 400]], HOLE = [[200, 100], [320, 100], [320, 220], [200, 220]];
test('maisons : déterministe, dans l’enceinte, hors des zones réservées, plafonné', () => {
  const a = placeHouses(SQ, [HOLE], { period: 5, ground: (x) => x * 0.04 }), b = placeHouses(SQ, [HOLE], { period: 5, ground: (x) => x * 0.04 });
  assert.ok(a.n > 1000 && a.n <= MAX_HOUSES, 'nombre plausible : ' + a.n);
  assert.deepEqual([...a.data], [...b.data], 'même période = même ville');
  for (let i = 0; i < a.n; i++) {
    const [x, y, z, w, h, d] = a.data.slice(i * 8, i * 8 + 6);
    assert.ok(inside([x, z], SQ), 'dans l’enceinte'); assert.ok(!inside([x, z], HOLE), 'hors de la zone réservée');
    assert.ok(w > 3 && w < 12 && d > 3 && d < 12 && h > 2 && h < 40, 'taille plausible'); assert.ok(Number.isFinite(y));
  }
});
test('maisons : plus denses quand la période est plus peuplée, vide sans enceinte', () => {
  assert.ok(placeHouses(SQ, [], { period: 12 }).n > placeHouses(SQ, [], { period: 1 }).n);
  assert.equal(placeHouses([], [], { period: 5 }).n, 0);
  assert.ok(Object.keys(FILL).length === 12);
});
