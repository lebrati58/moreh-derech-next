// « 🫘 טיול בארץ » : plateau, catégories, déplacements, pois chiches, ⭐, Jérusalem.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
const json = async p => JSON.parse(await read(p));

const ctx = { Math, JSON, Object, Array, Date, String, Number, isFinite };
vm.createContext(ctx);
vm.runInContext(await read('public/history-data.js'), ctx);
vm.runInContext(await read('public/campus/campus-core.js'), ctx);
vm.runInContext(await read('public/tiyul/tiyul-core.js'), ctx);
const C = ctx.MDCampus, T = ctx.MDTiyul;
const BANK = C.buildBank({ tours: await json('public/guided-quiz.json'), arch: await json('public/architecture/data.json'),
  catalog: await json('public/siyurim-catalog.json'), lessons: await json('public/campus/lessons.json') });
const BY = T.splitBank(BANK);

test('banque : chaque catégorie a assez de questions de chaque niveau', () => {
  for (const c of T.CATS) {
    assert.ok(BY[c.id].length >= 90, c.id + ' ' + BY[c.id].length);
    for (const lv of [1, 2, 3]) assert.ok(BY[c.id].filter(q => q.level === lv).length >= 10, c.id + ' niveau ' + lv);
  }
  assert.ok(BY.T.length >= 1000, 'סיורים ' + BY.T.length);
});

test('plateau : 6 ⭐ (une par catégorie), 2 שערים, sites uniques, dans le cadre', () => {
  const keys = T.STATIONS.filter(s => s.key).map(s => s.cat).sort();
  assert.deepEqual([...keys], [...T.CATS.map(c => c.id)].sort());
  assert.equal(T.STATIONS.filter(s => s.gate).length, 2);
  assert.equal(new Set(T.STATIONS.map(s => s.he)).size, T.STATIONS.length);
  for (const s of T.STATIONS) { const p = T.project(s.lon, s.lat, 300); assert.ok(p.x > 0 && p.x < 300 && p.y > 0 && p.y < p.H, s.he); }
  for (const c of T.CATS) assert.ok(T.STATIONS.filter(s => s.cat === c.id).length >= 3, c.id);
});

test('déplacements : avant / arrière, Jérusalem seulement quand le joueur y a droit', () => {
  const g = T.newGame({ players: [{ name: 'א' }, { name: 'ב' }], seed: 's1', length: 'short' });
  const d = [...T.destinations(g, 3).map(m => m.to)];
  assert.deepEqual(d, [3, T.STATIONS.length - 3]);
  const p = g.players[0]; p.pos = 30; // לכיש… שער הגיא est 2 cases plus loin
  assert.ok(!T.destinations(g, 3).some(m => m.to === 'J'));
  p.beans = 8; p.stars = { N: 1, A: 1 };
  assert.ok(T.destinations(g, 3).some(m => m.to === 'J'), 'passe par שער הגיא');
});

test('une partie : bonne réponse = 🫘 et on rejoue, ⭐ sur une תחנת מפתח, finale à Jérusalem', () => {
  const g = T.newGame({ players: [{ name: 'דנה' }, { name: 'יוסי' }], seed: 's2', length: 'short' });
  const p = g.players[0];
  // case ordinaire
  g.phase = 'move'; g.moves = [{ to: 1, dir: 1 }];
  const r = T.move(g, BY, 1);
  assert.equal(r.type, 'question'); assert.equal(r.q.cat, 'S'); assert.equal(r.q.options.length, 4);
  const res = T.answer(g, r.q.correct);
  assert.ok(res.ok); assert.equal(p.beans, 1); assert.ok(res.again);
  T.next(g); assert.equal(g.turn, 0); assert.equal(g.phase, 'roll');
  // ⭐ נחל מערות
  g.phase = 'move'; g.moves = [{ to: 3, dir: 1 }];
  const r2 = T.move(g, BY, 3);
  assert.ok(r2.q.key); assert.ok(r2.q.level >= 2);
  const res2 = T.answer(g, r2.q.correct);
  assert.equal(res2.star, 'A'); assert.equal(p.beans, 3);
  T.next(g);
  // mauvaise réponse : au joueur suivant
  g.phase = 'move'; g.moves = [{ to: 4 + 2, dir: 1 }];
  const r3 = T.move(g, BY, 6);
  T.answer(g, (r3.q.correct + 1) % 4); T.next(g);
  assert.equal(g.turn, 1); assert.equal(g.extra, 0);
  // finale
  g.turn = 0; p.beans = 8; p.stars = { A: 1, S: 1 }; p.pos = 32; g.phase = 'roll';
  T.roll(g);
  assert.ok(g.moves.some(m => m.to === 'J'));
  assert.equal(T.move(g, BY, 'J').type, 'final-choose');
  const fq = T.finalQuestion(g, BY, 'N');
  assert.ok(fq.final); assert.equal(fq.level, 3);
  const fr = T.answer(g, fq.correct);
  assert.ok(fr.win); assert.equal(g.phase, 'over'); assert.equal(T.ranking(g)[0].id, p.id);
});

test('pas de question répétée dans une partie', () => {
  const g = T.newGame({ players: [{ name: 'א' }], seed: 's3' });
  const seen = new Set();
  for (let i = 0; i < 60; i++) { const q = T.pickQuestion(g, BY, 'B'); assert.ok(!seen.has(q.id)); seen.add(q.id); }
});

test('🎲 עוד הטלה : pas de question, on relance', () => {
  const g = T.newGame({ players: [{ name: 'א' }, { name: 'ב' }], seed: 's4' });
  g.phase = 'move'; g.moves = [{ to: 4, dir: 1 }];
  assert.equal(T.move(g, BY, 4).type, 'roll-again'); assert.equal(g.phase, 'roll'); assert.equal(g.turn, 0);
});

test('site séparé (Vercel tiyul-baarets) : le build fabrique index.html + manifeste', async () => {
  const { execFileSync } = await import('node:child_process');
  execFileSync(process.execPath, [new URL('../sites/tiyul/build.mjs', import.meta.url).pathname], { stdio: 'pipe' });
  const html = await read('sites/tiyul/dist/index.html');
  assert.ok(html.includes('tiyul/tiyul-app.js') && html.includes('icon.svg') && !html.includes('href="index.html"'));
  const man = await json('sites/tiyul/dist/manifest.webmanifest');
  assert.equal(man.name, 'טיול בארץ');
  for (const f of ['campus/lessons.json', 'guided-quiz.json', 'architecture/data.json', 'siyurim-catalog.json', 'campus/campus-core.js', 'campus/campus-net.js', 'config.js', 'vendor/supabase/supabase.js', 'vendor/qrcode.js'])
    assert.ok((await read('sites/tiyul/dist/' + f)).length > 100, f);
});

test('en ligne : actions, droits et vue sans la bonne réponse', () => {
  const g = T.newGame({ players: [{ name: 'א', uid: 'u1' }, { name: 'ב', uid: 'u2' }], seed: 's5' });
  assert.ok(T.allowed(g, 'u1', { type: 'roll' }));
  assert.ok(!T.allowed(g, 'u2', { type: 'roll' }));
  assert.ok(T.allowed(g, 'u2', { type: 'skip' }, true) && !T.allowed(g, 'u2', { type: 'skip' }, false));
  assert.ok(T.apply(g, BY, { type: 'roll' }));
  const to = g.moves[0].to;
  assert.ok(T.apply(g, BY, { type: 'move', v: to }));
  assert.equal(g.lastMove.path.length, g.die); assert.equal(g.lastMove.path[g.die - 1], to);
  if (g.phase === 'question') {
    const v = T.view(g);
    assert.equal(v.q.correct, undefined); assert.equal(v.used, undefined);
    assert.ok(T.apply(g, BY, { type: 'answer', v: g.q.correct }));
    assert.equal(T.view(g).q.correct, g.q.correct);
    assert.ok(T.apply(g, BY, { type: 'next' }));
  }
  // catégorie finale : choisie par un autre joueur
  g.phase = 'final-choose'; g.turn = 0;
  assert.ok(T.allowed(g, 'u2', { type: 'final' }) && !T.allowed(g, 'u1', { type: 'final' }));
  assert.ok(T.apply(g, BY, { type: 'skip' })); assert.equal(g.turn, 1);
  assert.deepEqual([...T.movePath(33, -1, 3, 'J')], [32, 'J']);
  assert.deepEqual([...T.movePath(30, 1, 4, 'J')], [31, 32, 'J']);
});
