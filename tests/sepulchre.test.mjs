// « ⛪ כנסיית הקבר בתלת-ממד » : données des zones, manches du jeu, géoréférencement, intégration.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
const ctx = { Math, JSON, Object, Array, String, Number, isFinite };
vm.createContext(ctx);
vm.runInContext(await read('public/sepulchre/sep-core.js'), ctx);
const S = ctx.MDSepulchre, D = JSON.parse(await read('public/sepulchre/zones.json'));

test('zones : valides, dans le cadre de la photo, noms et identifiants uniques', () => {
  assert.ok(D.zones.length >= 15);
  assert.ok(new Set(D.zones.map(z => z.holder)).size >= 9, 'au moins 9 détenteurs');
  assert.ok(/^https:\/\/commons\.wikimedia\.org\//.test(D.source.url));
  assert.equal(new Set(D.zones.map(z => z.id)).size, D.zones.length);
  assert.equal(new Set(D.zones.map(z => z.he)).size, D.zones.length);
  for (const z of D.zones) assert.ok(S.validZone(z, D.size, D.holders), z.id);
  assert.equal(S.validZone({ he: 'x', holder: 'grk', pts: [[0, 0], [9000, 0], [5, 5]] }, D.size, D.holders), false);
  assert.equal(S.validZone({ he: 'x', holder: 'nope', pts: [[0, 0], [9, 0], [5, 5]] }, D.size, D.holders), false);
});

test('zones : aucune ne recouvre le centre d’une autre', () => {
  for (const a of D.zones) for (const b of D.zones) if (a !== b) assert.equal(S.inside(S.centroid(S.points(a)), S.points(b)), false, a.id + ' dans ' + b.id);
});

test('faits : chacun a un texte, un document du cours et un lien Drive ; avertissement présent', () => {
  for (const z of D.zones) for (const f of z.facts) {
    assert.ok(f.he.length > 15 && f.doc && /^https:\/\/drive\.google\.com\//.test(f.url), z.id);
    assert.ok(!/\d/.test(f.doc), 'סיור désigné par son thème, pas par son numéro');
  }
  assert.ok(/לא מאומת/.test(D.source.warning));
});

test('jeu : manches alternées, 4 choix uniques dont la bonne réponse, même graine = même partie', () => {
  const r = S.makeRounds(D.zones, D.holders, 'g1', 8);
  assert.equal(r.length, 8);
  r.forEach((x, i) => {
    assert.equal(x.kind, i % 2 ? 'who' : 'where');
    const z = D.zones.find(q => q.id === x.zone); assert.ok(z);
    if (x.kind === 'who') { assert.equal(x.options.length, 4); assert.equal(new Set(x.options).size, 4); assert.ok(x.options.includes(z.holder)); assert.equal(x.answer, z.holder); }
  });
  assert.equal(JSON.stringify(S.makeRounds(D.zones, D.holders, 'g1', 8)), JSON.stringify(r));
  assert.notEqual(JSON.stringify(S.makeRounds(D.zones, D.holders, 'g2', 8)), JSON.stringify(r));
});

test('géoréférencement : affine exacte sur les repères, refus si alignés ou invalides', () => {
  const tr = S.affine([[0, 0], [100, 0], [0, 100]], [[35.2, 31.78], [35.21, 31.78], [35.2, 31.77]]);
  const p = tr([50, 50]);
  assert.ok(Math.abs(p[0] - 35.205) < 1e-9 && Math.abs(p[1] - 31.775) < 1e-9);
  assert.equal(S.affine([[0, 0], [50, 50], [100, 100]], [[35, 31], [35, 31], [35, 31]]), null);
  assert.equal(S.affine([[0, 0], [100, 0], [0, 100]], [[NaN, 31], [35, 31], [35, 31]]), null);
  const g = S.toGeoJSON(D.zones, D.holders, tr);
  assert.equal(g.features.length, D.zones.length);
  assert.equal(g.features[0].properties.verified, false);
});

test('intégration : page en hébreu, carte d’accueil en 4 langues, fichiers dans le cache hors-ligne', async () => {
  const html = await read('public/sepulchre3d.html');
  assert.ok(html.includes('lang="he" dir="rtl"') && html.includes('sepulchre/sep-app.js?v=2'));
  const visible = html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<[^>]+>/g, ' ');
  assert.equal(/[A-Za-zÀ-ÿ]{3,}/.test(visible), false, 'une seule langue par écran');
  const idx = await read('public/index.html');
  assert.ok(idx.includes('href="sepulchre3d.html"') && (idx.match(/sepTitle:/g) || []).length === 4);
  const sw = await read('public/sw.js');
  for (const f of ['./sepulchre3d.html', './sepulchre/sep-core.js?v=2', './sepulchre/sep-app.js?v=2', './sepulchre/zones.json', './sepulchre/plan-1863.jpg']) assert.ok(sw.includes("'" + f + "'"), f);
});
