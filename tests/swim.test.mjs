import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const F = new URL('../public/swim/swim.json', import.meta.url);
test('swim.json : lieux nommés en hébreu, dans le cadre, sans doublon', { skip: !existsSync(F) && 'pas encore construit' }, () => {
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
test('swim.json : sources chaudes (♨️) fusionnées depuis content/swim-hot.json, avec fiche et sources', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  const hot = JSON.parse(readFileSync(new URL('../content/swim-hot.json', import.meta.url), 'utf8'));
  const got = d.places.filter(p => p.hot);
  assert.equal(got.length, hot.places.length, 'toutes les fiches chaudes sont dans le calque');
  assert.equal(d.hotCount, got.length);
  for (const h of hot.places) {
    const p = d.places.find(x => x.id === (h.osm || h.id)) || d.places.find(x => x.id === h.id);
    assert.ok(p && p.hot === h.hot, h.id);
    assert.ok([1, 2].includes(p.hot), h.id);
    assert.match(p.temp || '', /[א-ת]/, h.id + ' température');
    assert.match(p.water || '', /[א-ת]/, h.id + ' eau');
    assert.ok(p.src.length >= 2, h.id + ' au moins 2 sources');
    for (const s of p.src) assert.match(s.u, /^https:\/\//, h.id);
    for (const s of p.src) assert.doesNotMatch(s.t, /[a-zA-Z]{3,}/, h.id + ' source en hébreu');
    for (const k of ['temp', 'water', 'know', 'best', 'cost', 'hours', 'access', 'warn', 'city']) if (p[k]) assert.doesNotMatch(p[k], /[a-zA-Z]{3,}/, h.id + ' ' + k + ' : hébreu seulement');
  }
});
