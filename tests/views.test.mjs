// Calque « תצפיות » : direction du regard, tri des points, et le vrai fichier quand il existe.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { viewDir, toPlace } from '../tools/build-views.mjs';
const F = new URL('../public/views/views.json', import.meta.url);

test('direction du regard : étiquette OSM → hébreu', () => {
  assert.equal(viewDir('E'), 'לכיוון מזרח');
  assert.equal(viewDir('90'), 'לכיוון מזרח');
  assert.equal(viewDir('NW'), 'לכיוון צפון־מערב');
  assert.equal(viewDir('350'), 'לכיוון צפון');
  assert.equal(viewDir('45-135'), 'לכיוון מזרח');
  assert.equal(viewDir('315-45'), 'לכיוון צפון', 'arc qui passe par le nord');
  assert.equal(viewDir('0-360'), 'מבט היקפי, לכל הכיוונים');
  assert.equal(viewDir('forward'), '', 'valeur incomprise : rien, on n’invente pas');
  assert.equal(viewDir(''), '');
});

test('point : nom hébreu obligatoire, jamais d’arabe', () => {
  const pos = { lat: 31.7781, lon: 35.2454 };
  assert.equal(toPlace({ type: 'node', id: 1, tags: { tourism: 'viewpoint', name: 'Lookout' } }, pos), null);
  assert.equal(toPlace({ type: 'node', id: 2, tags: { tourism: 'viewpoint', name: 'مطل' } }, pos), null);
  assert.equal(toPlace({ type: 'node', id: 4, tags: { tourism: 'viewpoint', 'name:he': '384' } }, pos), null, 'un numéro n’est pas un nom');
  const p = toPlace({ type: 'node', id: 3, tags: { tourism: 'viewpoint', name: 'Lookout', 'name:he': 'מצפה הר הזיתים', direction: 'W', ele: '800', wikidata: 'Q1' } }, pos);
  assert.equal(p.n.he, 'מצפה הר הזיתים'); assert.equal(p.dir, 'לכיוון מערב'); assert.equal(p.f.ele, 800); assert.equal(p.wd, 'Q1');
});

test('views.json : le vrai fichier', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  assert.match(d.license, /OpenStreetMap/);
  assert.ok(d.places.length >= 150, 'au moins 150 points de vue : ' + d.places.length);
  for (const p of d.places) { assert.match(p.n.he, /[א-ת]/); assert.doesNotMatch(p.n.he, /[؀-ۿ]/); if (p.dir) assert.match(p.dir, /^(לכיוון |מבט היקפי)/); }
});
