import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const file = (path) => readFileSync(new URL('../public/' + path, import.meta.url), 'utf8');
const geo = vm.runInNewContext(
  file('siour/core.js') + '\n;({position, snap, paths, clipped, writeGPX, meters, clock})',
);
const points = [
  [30.826, 34.76, 0, 0],
  [30.826, 34.761, 5, 0],
  [30.826, 34.762, 45, 0],
  [30.826, 34.763, 48, 1],
];
test('Liens du carnet et données locales', () => {
  const html = file('siour/index.html');
  assert.match(file('index.html'), /href="siour\/index.html"/);
  assert.ok(!/chatgpt\.|openai\./i.test(html + file('siour/app.js')));
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) assert.ok(file('siour/' + url).length);
  assert.ok(file('siour/siour.mp3').length > 1000);
});
test('À chaque position correspond une seconde du cours', () => {
  const p = geo.position(points, 2.5);
  assert.ok(Math.abs(p[1] - 34.7605) < 1e-6);
  assert.ok(Math.abs(geo.snap(points, p) - 2.5) < 1e-6);
  assert.equal(geo.clipped(points, 2.5).length, 2);
  assert.equal(geo.clock(3605), '1:00:05');
});
test('Les trous GPS et les segments distincts restent séparés', () => {
  for (const t of [-1, 8, 46, 53]) assert.equal(geo.position(points, t), null);
  assert.equal(geo.paths(points).length, 3);
  assert.match(geo.writeGPX({ start: 0, pts: points }), /1970-01-01T00:00:05.000Z/);
});
test('Route 40 · les six étapes sont accessibles dès le départ', () => {
  const { demo, pts } = vm.runInNewContext(
    file('siour/data.js') + '\n' + file('siour/core.js') + '\n;({demo:DATA.demo,pts:sample(DATA.demo)})',
  );
  const names = ['Beer-Sheva', 'Tlalim', 'Sdé Boker', 'Ein Avdat', 'Avdat', 'Mitspe Ramon'];
  assert.deepEqual(
    Array.from(demo, (place) => place[2]),
    names,
  );
  names.forEach((_, i) => {
    const pos = geo.position(pts, 6 * i);
    assert.equal(geo.meters(pos, demo[i]), 0);
  });
  const app = file('siour/app.js');
  assert.match(app, /\ndemo\(\);\s*recovery\(\);\s*$/);
  assert.match(file('siour/index.html'), /id="restart"/);
  assert.doesNotMatch(app, /audio\.currentTime\s*=\s*18\b|value="Ein Avdat/);
});
