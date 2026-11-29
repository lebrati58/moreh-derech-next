// « מסע בני ישראל » : données de la carte (kingdoms/hebrews.json) — structure, sources, géométrie.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const D = JSON.parse(readFileSync(new URL('../public/kingdoms/hebrews.json', import.meta.url), 'utf8'));
const LANGS = ['he', 'fr', 'en', 'ru'];
test('étapes : des patriarches à 586, dans l’ordre, 4 ères', () => {
  assert.equal(D.eras.length, 4);
  assert.equal(D.steps[0].id, 'abraham'); assert.equal(D.steps.at(-1).id, 'destruction');
  for (let i = 1; i < D.steps.length; i++) { assert.ok(D.steps[i].year >= D.steps[i - 1].year, D.steps[i].id); assert.ok(D.steps[i].era >= D.steps[i - 1].era); }
  for (const e of [0, 1, 2, 3]) assert.ok(D.steps.some(s => s.era === e), 'ère ' + e);
  assert.deepEqual(D.steps.filter(s => s.era === 3).map(s => s.id), ['saul', 'david', 'solomon', 'split', 'omri', 'jeroboam2', 'tiglath', 'fall', 'sennacherib', 'destruction']);
});
test('chaque étape : 4 langues, sources liées, nature (récit biblique / histoire)', () => {
  for (const s of D.steps) {
    for (const k of ['title', 'text', 'yt']) for (const l of LANGS) assert.ok(s[k][l] && s[k][l].length > 2, `${s.id}.${k}.${l}`);
    assert.ok(s.src.length >= 1 && s.src.every(x => /^https:\/\/(www\.sefaria\.org|drive\.google\.com|docs\.google\.com)\//.test(x.url)), s.id + ' sources');
    assert.ok(['trad', 'hist'].includes(s.kind), s.id);
    if (s.era < 3) assert.equal(s.kind, 'trad', s.id + ' : la Torah et les Prophètes premiers sont présentés comme récit biblique');
    for (const h of s.hazal || []) assert.match(h.url, /^https:\/\/www\.sefaria\.org\//);
  }
  assert.ok(D.steps.filter(s => s.hazal).length >= 6, 'sources de חז״ל');
});
test('géométrie : régions connues, lieux et parcours dans le cadre de la carte', () => {
  for (const s of D.steps) {
    const [S, W, N, E] = s.view, inside = ([la, lo]) => la >= S - 0.3 && la <= N + 0.3 && lo >= W - 0.3 && lo <= E + 0.3;
    for (const p of s.pol) { assert.ok(p.r.every(r => D.regions[r]), s.id + ' ' + p.k); assert.match(p.c, /^#[0-9a-f]{6}$/); for (const l of LANGS) assert.ok(p.name[l], s.id + ' ' + p.k + ' ' + l); }
    for (const r of s.routes) { assert.ok(r.pts.length >= 2); r.pts.forEach(q => assert.ok(inside(q), `${s.id} parcours ${q}`)); }
    for (const c of s.caps) assert.ok(inside([c.lat, c.lon]), `${s.id} ${c.name.he}`);
  }
  assert.ok(D.steps.filter(s => s.routes.length).length >= 6, 'parcours tracés');
});
test('incertitudes écrites : mont Sinaï et passage de la mer', () => {
  const ex = D.steps.find(s => s.id === 'exodus');
  assert.match(ex.text.he, /אינם ידועים/); assert.ok(ex.caps.some(c => /המסורת/.test(c.name.he)));
});
test('rois : villes repères et étape de Jéroboam II', () => {
  assert.ok(D.cities.length >= 20); D.cities.forEach(c => assert.ok(c.name.he && c.lat > 29 && c.lat < 34 && c.lon > 34 && c.lon < 37));
  const j = D.steps.find(s => s.id === 'jeroboam2'); assert.ok(j.src.some(x => /II_Kings\.14\.25/.test(x.url)) && j.src.some(x => /II_Chronicles\.26/.test(x.url)));
  assert.ok(j.view[2] >= 35.1, 'cadre jusqu’à Hamath');
});
test('rois un par un : 42 rois, durée de règne et verset pour chacun', () => {
  assert.equal(D.kings.length, 42);
  assert.equal(D.kings.filter(k => k.k === 'judah').length, 20); assert.equal(D.kings.filter(k => k.k === 'israel').length, 19);
  assert.deepEqual([D.kings[0].id, D.kings.at(-1).id], ['saul', 'zedekiah']);
  assert.equal(new Set(D.kings.map(k => k.id)).size, 42);
  for (const k of D.kings) {
    assert.ok(D.states[k.state], k.id + ' état'); assert.ok(k.src.length >= 1 && k.src.every(x => /sefaria\.org/.test(x.url)), k.id);
    for (const l of ['he', 'fr', 'en']) { assert.ok(k.name[l] && k.fact[l] && k.yrs[l], k.id + ' ' + l); }
    k.places.forEach(p => assert.ok(p.lat > 29 && p.lat < 35.5 && p.lon > 34 && p.lon < 37, k.id));
  }
});
