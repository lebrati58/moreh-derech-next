// Calque « בתי תפילה » : sorte du lieu, règle « lieu qui compte », et le vrai fichier quand il existe.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { kind, notable, toPlace, TYPES, DEN } from '../tools/build-worship.mjs';
const F = new URL('../public/worship/worship.json', import.meta.url);
const pow = x => ({ amenity: 'place_of_worship', ...x });

test('sorte du lieu', () => {
  assert.equal(kind(pow({ religion: 'jewish' })), 'jewish');
  assert.equal(kind(pow({ religion: 'christian' })), 'christian');
  assert.equal(kind({ amenity: 'monastery', religion: 'christian' }), 'monastery');
  assert.equal(kind(pow({ religion: 'muslim' })), 'muslim');
  assert.equal(kind(pow({ religion: 'druze' })), 'druze');
  assert.equal(kind(pow({ religion: 'bahai' })), 'bahai');
  assert.equal(kind(pow({ religion: 'samaritan' })), 'samaritan');
  assert.equal(kind({ historic: 'synagogue' }), 'jewish');
  assert.equal(kind(pow({})), 'other');
});

test('même règle pour les trois grandes religions ; petites communautés : tout', () => {
  for (const r of ['jewish', 'christian', 'muslim']) {
    assert.equal(notable(pow({ religion: r })), false, r + ' de quartier : écarté');
    assert.equal(notable(pow({ religion: r, wikidata: 'Q1' })), true, r + ' avec Wikidata : gardé');
    assert.equal(notable(pow({ religion: r, historic: 'yes' })), true, r + ' historique : gardé');
  }
  for (const r of ['druze', 'bahai', 'samaritan']) assert.equal(notable(pow({ religion: r })), true);
  assert.equal(notable({ amenity: 'monastery' }), true);
});

test('lieu : nom hébreu obligatoire, courant chrétien seulement s’il est connu', () => {
  const pos = { lat: 31.7784, lon: 35.2297 };
  assert.equal(toPlace({ type: 'way', id: 1, tags: pow({ religion: 'christian', wikidata: 'Q1', name: 'Church' }) }, pos), null);
  assert.equal(toPlace({ type: 'way', id: 2, tags: pow({ religion: 'muslim', wikidata: 'Q1', name: 'مسجد' }) }, pos), null);
  const c = toPlace({ type: 'way', id: 3, tags: pow({ religion: 'christian', denomination: 'armenian_apostolic', wikidata: 'Q1', 'name:he': 'קתדרלת יעקב הקדוש' }) }, pos);
  assert.equal(c.t, 'christian'); assert.equal(c.den, 'ארמנית'); assert.equal(c.wd, 'Q1');
  assert.equal(toPlace({ type: 'way', id: 4, tags: pow({ religion: 'christian', denomination: 'zzz', wikidata: 'Q1', 'name:he': 'כנסייה' }) }, pos).den, undefined);
  assert.equal(toPlace({ type: 'way', id: 5, tags: pow({ religion: 'jewish', denomination: 'orthodox', wikidata: 'Q1', 'name:he': 'בית הכנסת החורבה' }) }, pos).den, undefined, 'le courant n’est affiché que pour les lieux chrétiens');
  for (const v of Object.values(DEN)) assert.match(v, /[א-ת]/);
});

test('worship.json : le vrai fichier', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  assert.match(d.license, /OpenStreetMap/);
  const c = {}; for (const p of d.places) { c[p.t] = (c[p.t] || 0) + 1; assert.ok(TYPES.includes(p.t)); assert.match(p.n.he, /[א-ת]/); assert.doesNotMatch(p.n.he, /[؀-ۿ]/); }
  assert.deepEqual(c, d.counts, 'compteurs par sorte exacts');
  for (const t of ['jewish', 'christian', 'muslim']) assert.ok(c[t] >= 10, 'au moins 10 lieux « ' + t + ' » : ' + (c[t] || 0));
});
