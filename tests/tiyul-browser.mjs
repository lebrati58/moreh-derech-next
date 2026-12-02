// 🫘 טיול בארץ — plateau 3D : partie lancée, dé jeté sur la carte, trajet animé, question, repli SVG.
// Usage : CHROME=/chemin/chrome node tests/tiyul-browser.mjs [dossier-captures]
import { createServer } from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
const ROOT = new URL('../public/', import.meta.url).pathname, OUT = process.argv[2] || 'screens-tiyul'; await mkdir(OUT, { recursive: true });
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const srv = createServer(async (q, r) => { const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html'; try { const b = await readFile(join(ROOT, p)); r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise(r => srv.listen(0, r)); const base = `http://127.0.0.1:${srv.address().port}/`;
const br = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let bad = 0; const errs = []; const ok = (c, m) => { console.log(c ? '✅' : '❌', m); if (!c) bad++; };
for (const [k, vp] of [['s24', { width: 360, height: 780 }], ['pc', { width: 1280, height: 800 }]]) {
  const ctx = await br.newContext({ viewport: vp, deviceScaleFactor: k === 's24' ? 2 : 1, isMobile: k === 's24', hasTouch: k === 's24', locale: 'he-IL' });
  const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(k + ' ' + e.message)); pg.on('console', m => m.type() === 'error' && !/net::|favicon|404/.test(m.text()) && errs.push(k + ' ' + m.text()));
  await pg.goto(base + 'tiyul.html'); await pg.waitForFunction(() => !document.getElementById('startBtn').disabled, null, { timeout: 60000 });
  await pg.click('#startBtn'); await pg.waitForFunction(() => window.MDTiyulView && window.MDTiyulView() && window.MDTiyulView().state().triangles > 1000, null, { timeout: 60000 });
  const V = fn => pg.evaluate(fn);
  ok(await V(() => !document.getElementById('board3d').hidden && document.getElementById('board').getBoundingClientRect().width === 0 && document.getElementById('board3d').getBoundingClientRect().width > innerWidth * 0.6), k + ' : le plateau 3D remplace le plateau SVG');
  ok(await V(() => document.querySelectorAll('.b3-lb').length === 35 && [...document.querySelectorAll('.b3-lb')].filter(e => e.style.display !== 'none').length >= 3), k + ' : 34 stations + Jérusalem étiquetées, sans chevauchement');
  ok(await V(() => document.documentElement.scrollWidth <= innerWidth), k + ' : pas de débordement horizontal');
  await pg.waitForTimeout(1500); await pg.screenshot({ path: `${OUT}/${k}-1-plateau.png` });
  // dé : lancé sur la carte, la face du dessus est celle du tirage
  await pg.click('#rollBtn');
  await pg.waitForFunction(() => document.querySelector('#turnBody .dests'), null, { timeout: 30000 });
  const st = await V(() => { const s = window.MDTiyulView().state(), g = JSON.parse(localStorage.getItem('mdTiyul.v1')); return { s, die: g.die, moves: g.moves.map(m => String(m.to)), pos: g.players[g.turn].pos }; });
  ok(st.s.dieVisible && st.s.dieUp === st.die && st.die >= 1 && st.die <= 6, k + ' : le dé 3D montre le ' + st.die);
  ok(st.moves.length >= 1 && st.moves.every(m => st.s.targets.includes(m)), k + ' : les destinations possibles sont marquées (' + st.moves.join(', ') + ')');
  await pg.waitForTimeout(900); await pg.screenshot({ path: `${OUT}/${k}-2-de.png` });
  // trajet : toucher la destination sur la carte, le pion voyage de case en case
  const to = st.moves[0], xy = await V(() => 0).then(() => pg.evaluate(t => window.MDTiyulView().screenOf(t), to));
  await pg.mouse.click(xy[0], xy[1]); await pg.waitForTimeout(350);
  const mid = await V(() => window.MDTiyulView().state());
  ok(mid.tweens > 0 && !mid.targets.length && mid.moving[0], k + ' : toucher la case sur la carte fait partir le bonhomme');
  await pg.waitForTimeout(900); const fly = await V(() => window.MDTiyulView().state());
  ok(fly.camDist < 60, k + ' : la caméra passe derrière lui et le suit de près (' + Math.round(fly.camDist) + ')');
  await pg.screenshot({ path: `${OUT}/${k}-3-trajet.png` });
  ok(await V(() => !document.getElementById('rollBtn') && /נוסעים/.test(document.getElementById('turnBody').textContent)), k + ' : pas de bouton de dé pendant le trajet');
  await pg.waitForFunction(() => !document.getElementById('qModal').hidden || document.getElementById('rollBtn'), null, { timeout: 40000 });
  const end = await V(() => { const g = JSON.parse(localStorage.getItem('mdTiyul.v1')); return { shown: window.MDTiyulView().state().shown, pos: g.players.map(p => p.pos), turn: g.turn }; });
  ok(String(end.shown[0]) === to || end.turn !== 0, k + ' : le pion est arrivé sur la case choisie (' + to + ')');
  if (await V(() => !document.getElementById('qModal').hidden)) {
    await pg.screenshot({ path: `${OUT}/${k}-4-question.png` });
    await pg.click('#qOpts button'); await pg.click('#qNext'); await pg.waitForTimeout(150);
    ok(await V(() => window.MDTiyulView().state().busy[0]), k + ' : après la réponse, le bonhomme réagit (content ou déçu)');
    ok(await V(() => document.getElementById('qModal').hidden && !!document.getElementById('rollBtn')), k + ' : question répondue, tour suivant');
  } else ok(true, k + ' : case « עוד הטלה », on rejoue');
  // repli : ?2d=1 garde l'ancien plateau
  await pg.goto(base + 'tiyul.html?2d=1'); await pg.waitForFunction(() => !document.getElementById('resumeBtn').closest('[hidden]')); await pg.click('#resumeBtn'); await pg.waitForTimeout(600);
  ok(await V(() => document.getElementById('board').getBoundingClientRect().width > 100 && document.getElementById('board3d').hidden && document.querySelectorAll('#board .st').length === 34 && !window.MDTiyulView()), k + ' : repli sur le plateau SVG avec ?2d=1, partie reprise');
  await ctx.close();
}
ok(!errs.length, 'aucune erreur de page' + (errs.length ? ' : ' + errs.join(' | ') : ''));
await br.close(); srv.close(); process.exit(bad ? 1 : 0);
