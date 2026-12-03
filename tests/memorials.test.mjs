import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { MEMORIAL_TYPES } from '../tools/audit-map.mjs';
const F = new URL('../public/memorials/memorials.json', import.meta.url);
test('memorials.json : אנדרטאות nommées en hébreu, dans le cadre, typées, sans doublon', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  assert.match(d.license, /OpenStreetMap/);
  assert.ok(d.places.length >= 150, 'au moins 150 lieux (' + d.places.length + ')');
  const ids = new Set(), c = {};
  for (const p of d.places) {
    assert.match(p.n.he || '', /[א-ת]/, p.id);
    assert.doesNotMatch(p.n.he, /[؀-ۿ]/, p.id + ' : lettres arabes dans le nom');
    assert.ok(p.lat > 29.4 && p.lat < 33.4 && p.lon > 34.2 && p.lon < 35.95, p.id);
    assert.ok(MEMORIAL_TYPES.includes(p.t), p.id + ' ' + p.t); c[p.t] = (c[p.t] || 0) + 1;
    if (p.ins) assert.match(p.ins, /[א-ת]/, p.id + ' : inscription en hébreu');
    assert.ok(!ids.has(p.id), p.id); ids.add(p.id);
  }
  assert.deepEqual(c, d.counts, 'compteurs par type');
});
