// Carte : aucun nom en arabe (ni dans une autre langue que l'hébreu) — fond sans noms + noms hébreux de public/labels/labels.json.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const PAGES = ['public/map.html', 'public/parcours.html', 'public/hadracha.html', 'public/mamilla.html', 'public/rtg-sites.html', 'public/rtg-sites-before.html'];
const CODE = ['public/map.html', 'public/parcours-app.js', 'public/hadracha-app.js', 'public/mamilla.html', 'public/rtg-sites.js', 'public/rtg-sites-before.js', 'public/jerusalem3d/app.js'];

test('plus aucune tuile OpenStreetMap standard (elle écrit les noms dans la langue locale)', () => {
  for (const f of CODE) assert.ok(!/tile\.openstreetmap\.org/.test(readFileSync(f, 'utf8')), f + ' charge encore tile.openstreetmap.org');
});
test('chaque page à carte charge he-labels.js', () => {
  for (const f of PAGES) assert.match(readFileSync(f, 'utf8'), /he-labels\.js\?v=\d+/, f);
});
test('le fond choisi est un fond sans noms', () => {
  const src = readFileSync('public/he-labels.js', 'utf8');
  assert.match(src, /World_Imagery|World_Light_Gray_Base/);
  assert.match(src, /md-sat\{filter:brightness/, 'la photo satellite ne doit jamais être inversée en mode nuit');
  // CARTO exige une clé depuis le 25/09/2026 : sans clé, chaque tuile est marquée « API KEY REQUIRED »
  for (const f of ['public/he-labels.js', 'public/jerusalem3d/app.js']) assert.ok(!/basemaps\.cartocdn\.com/.test(readFileSync(f, 'utf8')), f + ' charge encore le fond CARTO sans clé');
});
test('labels.json : hébreu seulement, grandes villes présentes, rangs valides', { skip: !existsSync('public/labels/labels.json') && 'labels.json pas encore construit (robot labels.yml)' }, () => {
  const j = JSON.parse(readFileSync('public/labels/labels.json', 'utf8'));
  assert.ok(j.places.length >= 1200, 'trop peu de noms : ' + j.places.length);
  for (const [lat, lon, name, rank] of j.places) {
    assert.match(name, /^[א-ת0-9 '"׳״()\-־.]+$/, 'nom non hébreu : ' + name);
    assert.ok(!/[؀-ۿ]/.test(name), 'arabe : ' + name);
    assert.ok(lat > 24 && lat < 40 && lon > 26 && lon < 46, 'hors carte : ' + name);
    assert.ok(Number.isInteger(rank) && rank >= 0 && rank <= 5, 'rang : ' + name);
  }
  const names = new Set(j.places.map(p => p[2]));
  for (const n of ['ירושלים', 'חיפה', 'באר שבע', 'חברון', 'שכם', 'אילת', 'טבריה', 'ישראל']) assert.ok(names.has(n), 'manque ' + n);
});
