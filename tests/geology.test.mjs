import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const SRC = JSON.parse(readFileSync(new URL('../content/geology/places.src.json', import.meta.url), 'utf8'));
const TYPES = ['magma', 'sed', 'meta', 'tect', 'karst', 'soil', 'coast'];
test('geology : chaque lieu a un type, un titre Wikipédia et des phrases du cours avec leur source', () => {
  const srcIds = new Set(SRC.sources.map(s => s.id)), ids = new Set();
  for (const s of SRC.sources) assert.match(s.url, /^https:\/\/(docs|drive)\.google\.com\//, s.id);
  assert.ok(SRC.places.length >= 30);
  for (const p of SRC.places) {
    assert.ok(!ids.has(p.id), p.id); ids.add(p.id);
    assert.match(p.he, /[א-ת]/, p.id); assert.ok(p.wiki, p.id); assert.ok(TYPES.includes(p.t), p.id + ' ' + p.t);
    assert.ok(!('lat' in p) && !('lon' in p), 'aucune coordonnée saisie à la main : ' + p.id);
    assert.ok(p.facts.length >= 1, p.id);
    for (const f of p.facts) { assert.ok(srcIds.has(f.src), p.id); assert.match(f.text, /[א-ת]/); assert.doesNotMatch(f.text, /[a-zA-Z]{3,}/, 'hébreu seulement : ' + p.id); }
  }
});
test('geology : la Judée-Samarie et le Golan sont dans la liste', () => {
  const ids = SRC.places.map(p => p.id);
  for (const id of ['harei-yehuda', 'shomron', 'midbar-yehuda', 'bikat-hayarden', 'ramat-hagolan']) assert.ok(ids.includes(id), id);
});
const F = new URL('../public/geology/geology.json', import.meta.url);
test('geology.json : lieux dans le cadre, textes identiques à la source', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8')), byId = Object.fromEntries(SRC.places.map(p => [p.id, p]));
  assert.ok(d.places.length >= 25, 'au moins 25 lieux placés (' + d.places.length + ')');
  for (const p of d.places) {
    assert.ok(p.lat > 29.4 && p.lat < 33.45 && p.lon > 34.2 && p.lon < 35.95, p.id);
    assert.deepEqual(p.facts, byId[p.id].facts, p.id); assert.match(p.wp, /^he:/, p.id);
  }
  const has = id => d.places.some(p => p.id === id);
  assert.ok(['harei-yehuda', 'shomron', 'midbar-yehuda', 'bikat-hayarden'].filter(has).length >= 2, 'Judée-Samarie couverte');
  assert.equal(d.places.length + d.unplaced.length, SRC.places.length);
});
