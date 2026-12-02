import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const F = new URL('../public/coffee/coffee.json', import.meta.url);
test('coffee.json : lieux nommés en hébreu, dans le cadre, sans doublon', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  assert.match(d.license, /OpenStreetMap/);
  assert.ok(d.places.length >= 5, 'au moins 5 lieux (' + d.places.length + ')');
  const ids = new Set();
  for (const p of d.places) {
    assert.match(p.n.he || '', /[א-ת]/, p.id);
    assert.ok(p.lat > 29.4 && p.lat < 33.4 && p.lon > 34.2 && p.lon < 35.95, p.id);
    if (p.t) assert.ok(['sea', 'kinneret', 'deadsea', 'spring', 'pool', 'other'].includes(p.t), p.id + ' ' + p.t);
    if (p.web) assert.match(p.web, /^https?:\/\//, p.id);
    assert.ok(!ids.has(p.id), p.id); ids.add(p.id);
  }
});
