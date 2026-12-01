import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const F = new URL('../public/museums/museums.json', import.meta.url);
const TYPES = ['history', 'archaeology', 'art', 'military', 'holocaust', 'science', 'nature', 'children', 'transport', 'religion', 'other'];
test('museums.json : musées nommés en hébreu, type pour chacun, dans le cadre, sans doublon', { skip: !existsSync(F) && 'pas encore construit (workflow museums.yml)' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  assert.match(d.license, /OpenStreetMap/);
  assert.ok(d.places.length >= 100, 'au moins 100 musées (' + d.places.length + ')');
  const ids = new Set();
  for (const p of d.places) {
    assert.ok(TYPES.includes(p.t), p.id + ' ' + p.t);
    assert.ok(p.t === 'other' || ['tag', 'name', 'wikidata'].includes(p.tBy), p.id + ' : origine du type');
    assert.match(p.n.he || '', /[א-ת]/, p.id + ' : nom en hébreu');
    assert.ok(p.lat > 29.4 && p.lat < 33.4 && p.lon > 34.2 && p.lon < 35.95, p.id);
    if (p.web) assert.match(p.web, /^https?:\/\//, p.id);
    if (p.phone) assert.match(p.phone.tel, /^\+?\d{7,}$/, p.id);
    if (p.ohBy) assert.ok(p.ohBy === 'web' && /^https?:/.test(p.ohUrl) && /^\d{4}-\d\d-\d\d$/.test(p.ohDate), p.id + ' : source des horaires');
    if (p.oh) { assert.equal(p.oh.days.length, 7, p.id); for (const d of p.oh.days) for (const [a, b] of d) assert.ok(/^\d\d:\d\d$/.test(a) && /^\d\d:\d\d$/.test(b), p.id); }
    assert.ok(!ids.has(p.id), p.id); ids.add(p.id);
  }
  assert.ok(d.counts.art >= 5 && d.counts.history >= 10, JSON.stringify(d.counts));
});
