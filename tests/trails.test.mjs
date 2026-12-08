// Calque 🥾 שבילים מסומנים : calcul sans réseau (tools/trails-model.mjs) et, s'il existe, le vrai fichier du robot.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { colorOf, isInt, cleanName, chain, simplify, clip, encode, decode, lenKm, assemble, auditTrails, COLORS } from '../tools/trails-model.mjs';
import { inZone, eastOfBorder } from '../tools/geo-zone.mjs';

test('couleur du marquage : bande du symbole, puis colour, puis couleur du chemin', () => {
  assert.equal(colorOf({ 'osmc:symbol': 'red:white:red_stripe' }), 'red');
  assert.equal(colorOf({ 'osmc:symbol': 'blue:white:blue_bar' }), 'blue');
  assert.equal(colorOf({ 'osmc:symbol': 'black:white:green_stripe' }), 'green', 'la bande compte plus que la couleur du chemin');
  assert.equal(colorOf({ colour: 'Black' }), 'black');
  assert.equal(colorOf({ colour: '#FF0000' }), 'red');
  assert.equal(colorOf({ 'osmc:symbol': 'purple:white' }), 'purple');
  assert.equal(colorOf({ 'osmc:symbol': 'white:white:white_stripe' }), 'other');
  assert.equal(colorOf({}), 'other');
});
test('שביל ישראל reconnu par le nom ou la référence', () => {
  for (const t of [{ name: 'שביל ישראל' }, { 'name:he': 'שביל ישראל - מקטע 12' }, { 'name:en': 'Israel National Trail' }, { ref: 'INT' }]) { assert.ok(isInt(t)); assert.equal(colorOf({ ...t, 'osmc:symbol': 'red:white:red_stripe' }), 'int'); }
  assert.ok(!isInt({ name: 'שביל הגולן' }));
});
test('noms : hébreu seulement, jamais d’arabe ni de latin', () => {
  assert.equal(cleanName({ name: 'שביל הגולן' }), 'שביל הגולן');
  assert.equal(cleanName({ name: 'Golan Trail', 'name:he': 'שביל הגולן' }), 'שביל הגולן');
  assert.equal(cleanName({ name: 'Golan Trail' }), '');
  assert.equal(cleanName({ name: 'درب' }), '');
  assert.equal(cleanName({ name: 'שביל Red' }), '');
});
test('chaînage des chemins, dans les deux sens', () => {
  const A = [[0, 0], [0, 1]], B = [[0, 2], [0, 1]], C = [[0, 2], [0, 3]];
  assert.deepEqual(chain([A, B, C]), [[[0, 0], [0, 1], [0, 2], [0, 3]]]);
  assert.deepEqual(chain([[[0, 1], [0, 0]], [[0, 1], [0, 2]]]), [[[0, 0], [0, 1], [0, 2]]], 'le premier chemin peut être à l’envers');
  assert.equal(chain([A, [[5, 5], [5, 6]]]).length, 2, 'deux morceaux séparés');
});
test('simplification, découpe à la zone, encodage', () => {
  const line = Array.from({ length: 101 }, (_, i) => [31 + i * 0.0001, 35 + (i % 2) * 0.000001]);
  const s = simplify(line); assert.equal(s.length, 2); assert.deepEqual(s[0], line[0]); assert.deepEqual(s[1], line[100]);
  const zig = [[0, 0], [0.001, 0.0005], [0, 0.001]]; assert.equal(simplify(zig).length, 3, 'un vrai virage est gardé');
  assert.deepEqual(clip([[0, 0], [0, 1], [9, 9], [0, 2], [0, 3], [0, 4]], (la) => la < 5), [[[0, 0], [0, 1]], [[0, 2], [0, 3], [0, 4]]]);
  const pts = [[31.77812, 35.23541], [31.77901, 35.23422], [31.78]];
  pts.pop(); assert.deepEqual(decode(encode(pts)), pts);
  assert.ok(Math.abs(lenKm([[31, 35], [31.1, 35]]) - 11.12) < 0.05);
});
test('assemble : couleurs, zone, rôles écartés, שביל ישראל dessiné en dernier', () => {
  const geo = pts => pts.map(([lat, lon]) => ({ lat, lon }));
  const rel = (id, tags, ...ways) => ({ type: 'relation', id, tags: { type: 'route', route: 'hiking', ...tags }, members: ways.map(w => ({ type: 'way', role: w.role || '', geometry: geo(w.g || w) })) });
  const d = assemble([
    rel(1, { name: 'שביל ישראל' }, [[31.0, 34.9], [31.1, 34.9]]),
    rel(2, { 'osmc:symbol': 'red:white:red_stripe', name: 'Red trail' }, [[32.0, 35.0], [32.02, 35.0]], { role: 'alternative', g: [[32.5, 35.0], [32.6, 35.0]] }),
    rel(3, { 'osmc:symbol': 'blue:white:blue_stripe', 'name:he': 'נחל עמוד' }, [[32.9, 35.4], [32.9, 35.42]]),
    rel(4, { 'osmc:symbol': 'green:white:green_stripe' }, [[31.5, 34.4], [31.45, 34.38]]), // Gaza : écarté
    rel(5, { route: 'bicycle', colour: 'red' }, [[32, 35], [32.1, 35]]),
    rel(6, { colour: 'black', state: 'proposed' }, [[32, 35], [32.1, 35]]),
    rel(7, { colour: 'yellow', name: 'שביל גולני' }, [[29.6, 34.95], [33.2, 35.6]]), // 450 km : erreur d'OSM, écartée
  ], { ok: (la, lo) => inZone(la, lo) && !eastOfBorder(la, lo) });
  assert.deepEqual(d.trails.map(t => t.id), [3, 2, 1]);
  assert.equal(d.trails[2].c, 'int'); assert.equal(d.trails[1].n, '', 'nom anglais → pas de nom'); assert.equal(d.trails[0].n, 'נחל עמוד');
  assert.ok(Math.abs(d.trails[1].km - 2.2) < 0.1, 'la variante (role=alternative) n’est pas comptée');
  assert.equal(d.verified, false); assert.equal(d.colors.red.n, 1);
  assert.deepEqual(d.excluded.map(x => x.id), [7], 'un sentier de plus de 400 km (hors שביל ישראל) est écarté et noté');
});
test('contrôle : refuse un fichier trop maigre ou avec un nom étranger', () => {
  const t = c => ({ id: 1, c, n: '', km: 5, l: [encode([[32, 35], [32.01, 35]])] });
  const good = { verified: false, trails: [...['red', 'blue', 'green', 'black'].flatMap(c => Array(20).fill(0).map(() => t(c))), { ...t('int'), km: 1000 }] };
  assert.deepEqual(auditTrails(good, { minTrails: 50 }), []);
  assert.ok(auditTrails({ ...good, verified: true }, { minTrails: 50 }).length);
  assert.ok(auditTrails({ ...good, trails: good.trails.concat({ ...t('red'), n: 'Red' }) }, { minTrails: 50 }).some(b => /hébreu/.test(b)));
  assert.ok(auditTrails({ ...good, trails: good.trails.filter(x => x.c !== 'int') }, { minTrails: 50 }).some(b => /שביל ישראל/.test(b)));
  assert.ok(auditTrails(good, { minTrails: 50, ok: () => false }).some(b => /hors zone/.test(b)));
});
const FILE = new URL('../public/trails/trails.json', import.meta.url);
test('vrai fichier du robot', { skip: !existsSync(FILE) && 'trails.json pas encore construit (robot trails.yml)' }, () => {
  const d = JSON.parse(readFileSync(FILE, 'utf8'));
  assert.deepEqual(auditTrails(d, { ok: (la, lo) => inZone(la, lo) && !eastOfBorder(la, lo) }), []);
  for (const k of Object.keys(d.colors)) assert.ok(COLORS[k], k);
});
