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
    assert.ok(p.rel === 'unknown' || ['tag', 'name', 'wikidata', 'wikipedia', 'check'].includes(p.relBy), p.id + ' : origine de la religion');
    assert.match(p.n.he || '', /[א-ת]/, p.id + ' : nom en hébreu (la carte est en hébreu)');
    assert.ok(p.lat > 29.4 && p.lat < 33.4 && p.lon > 34.2 && p.lon < 35.95, p.id);
    assert.ok(!ids.has(p.id), p.id); ids.add(p.id);
  }
});

test('graves.json : hiloula / date de décès hébraïque bien formée', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  const withH = d.places.filter(p => p.h);
  assert.ok(withH.length >= 30, 'au moins 30 dates (' + withH.length + ')');
  for (const p of withH) {
    assert.equal(p.rel, 'jewish', p.id);
    assert.ok(Number.isInteger(p.h.d) && p.h.d >= 1 && p.h.d <= 30, p.id);
    assert.ok(['tishrei', 'cheshvan', 'kislev', 'tevet', 'shevat', 'adar', 'adar1', 'adar2', 'nisan', 'iyar', 'sivan', 'tamuz', 'av', 'elul'].includes(p.h.m), p.id);
    assert.ok(['h', 'y'].includes(p.h.k), p.id);
    assert.match(p.h.he, /^[א-ת׳״]+ ב[א-ת]/, p.id);
  }
  const rashbi = d.places.find(p => p.id === 'w493703983');
  assert.equal(rashbi.h.he, 'י״ח באייר');
});

test('graves.json : fiche « מי היה » bien formée (si construite)', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  for (const p of d.places.filter(p => p.bio)) {
    assert.equal(p.rel, 'jewish', p.id);
    assert.ok(p.bio.t && ['person', 'site'].includes(p.bio.k), p.id);
    assert.ok(p.bio.d || p.bio.x, p.id);
    if (p.bio.x) assert.ok(p.bio.x.length <= 430, p.id + ' : extrait court');
  }
});
