// Calque « קברים » : tombes nommées d'OpenStreetMap, religion indiquée (ou « non précisée ») pour chacune.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const F = new URL('../public/graves/graves.json', import.meta.url);
test('graves.json : tombes nommées, religion pour chacune, dans le cadre, sans doublon', { skip: !existsSync(F) && 'pas encore construit (workflow graves.yml)' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  assert.match(d.license, /OpenStreetMap/);
  assert.ok(d.places.length >= 250, 'au moins 100 tombes (' + d.places.length + ')');
  assert.ok(d.counts.jewish >= 20 && d.counts.muslim >= 20 && d.counts.christian >= 3, JSON.stringify(d.counts));
  const ids = new Set();
  for (const p of d.places) {
    assert.ok(['jewish', 'muslim', 'christian', 'druze', 'bahai', 'samaritan', 'other', 'unknown'].includes(p.rel), p.id + ' ' + p.rel);
    assert.ok(p.rel === 'unknown' || ['tag', 'name', 'wikidata'].includes(p.relBy), p.id + ' : origine de la religion');
    assert.ok(p.n.he || p.n.en || p.n.name || p.n.ar, p.id + ' : nom');
    assert.ok(p.lat > 29.4 && p.lat < 33.4 && p.lon > 34.2 && p.lon < 35.95, p.id);
    assert.ok(!ids.has(p.id), p.id); ids.add(p.id);
  }
});
