// Fond Google Maps de la carte : la clé ne doit jamais être dans le dépôt, et sans clé rien ne change.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdtemp, mkdir, cp } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const run = promisify(execFile);
const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');

test('aucune clé Google dans le dépôt', async () => {
  const keyFile = await read('public/gmaps-key.js');
  assert.match(keyFile, /window\.MDL_GMAPS_KEY = '';/);
  for (const f of ['public/gmaps-key.js', 'public/gmaps-base.js', 'public/map.html', '.github/workflows/pages.yml'])
    assert.doesNotMatch(await read(f), /AIza[0-9A-Za-z_-]{20,}/, f + ' contient une clé');
});

test('le déploiement pose la clé depuis le secret, juste avant la publication', async () => {
  const wf = await read('.github/workflows/pages.yml');
  assert.match(wf, /GOOGLE_MAPS_API_KEY: \$\{\{ secrets\.GOOGLE_MAPS_API_KEY \}\}/);
  assert.ok(wf.indexOf('write-gmaps-key.mjs') < wf.indexOf('upload-pages-artifact'), 'la clé doit être écrite avant l’envoi du site');
  assert.ok(wf.indexOf('write-gmaps-key.mjs') > wf.indexOf('  deploy:'), 'la clé ne doit pas être écrite dans le job de tests');
});

test('write-gmaps-key : clé valide écrite, clé absente ou bizarre → vide', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gmk-'));
  await mkdir(join(dir, 'tools')); await mkdir(join(dir, 'public'));
  await cp(new URL('../tools/write-gmaps-key.mjs', import.meta.url), join(dir, 'tools/write-gmaps-key.mjs'));
  const go = async v => { await run('node', [join(dir, 'tools/write-gmaps-key.mjs')], { env: { ...process.env, GOOGLE_MAPS_API_KEY: v } }); return readFile(join(dir, 'public/gmaps-key.js'), 'utf8'); };
  assert.equal(await go('FAKE_key-0123456789abcdefghij'), 'window.MDL_GMAPS_KEY = "FAKE_key-0123456789abcdefghij";\n');
  assert.equal(await go(''), 'window.MDL_GMAPS_KEY = "";\n');
  assert.equal(await go('x";alert(1);//aaaaaaaaaaaaaaaaaaaa'), 'window.MDL_GMAPS_KEY = "";\n');
});

test('tous les textes de Google sont masqués (règle : aucun mot en arabe sur la carte)', async () => {
  const js = await read('public/gmaps-base.js');
  assert.match(js, /elementType: 'labels', stylers: \[\{ visibility: 'off' \}\]/);
  assert.doesNotMatch(js, /mapId/, 'un mapId désactiverait les styles locaux, donc le masquage des textes');
  assert.match(js, /styles: type === 'roadmap' && !light \? DARK\.concat\(NO_TEXT\) : NO_TEXT/);
});

test('la carte charge les fichiers dans le bon ordre et le choix Google est caché par défaut', async () => {
  const html = await read('public/map.html');
  const i = s => html.indexOf(s);
  for (const f of ['map', 'parcours', 'hadracha', 'rtg-sites', 'mamilla']) {
    const h = await read(`public/${f}.html`), j = s => h.indexOf(s);
    assert.ok(j('vendor/leaflet/leaflet.js') < j('gmaps-key.js') && j('gmaps-key.js') < j('Leaflet.GoogleMutant.js') && j('Leaflet.GoogleMutant.js') < j('gmaps-base.js') && j('gmaps-base.js') < j('map-base-pick.js'), f);
  }
  // les choix Google sont cachés tant que gmaps-base.js n'a pas trouvé de clé
  assert.match(await read('public/map-base-pick.js'), /\(GTYPE\[k\] \? ' hidden' : ''\)/);
});
