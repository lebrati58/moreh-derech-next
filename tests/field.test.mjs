// Calque « שירותים ומים » : tri des étiquettes OpenStreetMap, contrôle du fichier, et le vrai fichier quand il existe.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { kind, toPlace, auditField, TYPES } from '../tools/build-field.mjs';
const F = new URL('../public/field/field.json', import.meta.url);

test('sorte d’un point d’après ses étiquettes', () => {
  assert.equal(kind({ amenity: 'toilets' }), 'wc');
  assert.equal(kind({ amenity: 'toilets', access: 'customers' }), null, 'toilettes réservées aux clients : écartées');
  assert.equal(kind({ amenity: 'toilets', access: 'private' }), null);
  assert.equal(kind({ amenity: 'drinking_water' }), 'water');
  assert.equal(kind({ man_made: 'water_tap', drinking_water: 'yes' }), 'water');
  assert.equal(kind({ man_made: 'water_tap' }), null, 'robinet sans « eau potable » : écarté');
  assert.equal(kind({ amenity: 'parking', bus: 'designated' }), 'bus');
  assert.equal(kind({ amenity: 'parking', tourist_bus: 'yes' }), 'bus');
  assert.equal(kind({ amenity: 'parking' }), null, 'parking ordinaire : écarté');
  assert.equal(kind({ tourism: 'picnic_site' }), 'picnic');
  assert.equal(kind({ amenity: 'shelter', shelter_type: 'picnic_shelter' }), 'shade');
  assert.equal(kind({ amenity: 'shelter', shelter_type: 'public_transport' }), null, 'abribus : écarté');
});

test('point : nom hébreu seulement, faits utiles', () => {
  const p = toPlace({ type: 'node', id: 7, tags: { amenity: 'toilets', name: 'Toilets', wheelchair: 'yes', fee: 'no' } }, { lat: 31.5, lon: 35.1 });
  assert.deepEqual(p, { id: 'n7', lat: 31.5, lon: 35.1, t: 'wc', f: { fee: 0, wc: 1 } });
  assert.equal(toPlace({ type: 'way', id: 8, tags: { tourism: 'picnic_site', name: 'חניון האלה' } }, { lat: 31.7, lon: 34.95 }).n.he, 'חניון האלה');
  assert.equal(toPlace({ type: 'node', id: 9, tags: { amenity: 'toilets', name: 'حمام' } }, { lat: 31.9, lon: 35.2 }).n, undefined, 'nom en arabe : pas affiché');
});

const sample = () => ({ license: '© OpenStreetMap contributors, ODbL', verified: false, counts: { wc: 400, water: 400 }, regions: { yesha: 20, golan: 9 }, places: [{ id: 'n1', lat: 31.5, lon: 35.1, t: 'wc' }] });
test('contrôle : refuse un fichier douteux', () => {
  assert.deepEqual(auditField(sample()), []);
  let d = sample(); d.verified = true; assert.ok(auditField(d).length, 'ne doit jamais se dire vérifié');
  d = sample(); d.counts.wc = 12; assert.ok(auditField(d).some(e => /toilettes/.test(e)));
  d = sample(); d.regions.yesha = 0; assert.ok(auditField(d).some(e => /Judée-Samarie/.test(e)));
  d = sample(); d.places.push({ id: 'n2', lat: 31.5, lon: 34.4, t: 'wc', n: { he: 'حمام' } }); assert.ok(auditField(d).some(e => /hébreu/.test(e)));
  d = sample(); d.places.push({ id: 'n1', lat: 31.5, lon: 35.1, t: 'wc' }); assert.ok(auditField(d).some(e => /doublon/.test(e)));
  d = sample(); assert.ok(auditField(d, { places: new Array(50) }).some(e => /incomplète/.test(e)));
});

test('field.json : le vrai fichier passe le contrôle', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  assert.deepEqual(auditField(d), []);
  const c = {}; for (const p of d.places) c[p.t] = (c[p.t] || 0) + 1;
  assert.deepEqual(c, d.counts, 'compteurs par sorte exacts');
  assert.equal(d.places.filter(p => p.f && p.f.wc === 1).length, d.accCount);
  assert.ok(Object.keys(c).every(t => TYPES.includes(t)));
});
