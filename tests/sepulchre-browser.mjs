// ⛪ כנסיית הקבר בתלת-ממד : visite (fiche), jeu complet, atelier de tracé — S24 et ordinateur.
// Usage : CHROME=/chemin/chrome node tests/sepulchre-browser.mjs [dossier-captures]
import { createServer } from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
const ROOT = new URL('../public/', import.meta.url).pathname, OUT = process.argv[2] || 'screens-sepulchre'; await mkdir(OUT, { recursive: true });
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const srv = createServer(async (q, r) => { const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html'; try { const b = await readFile(join(ROOT, p)); r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise(r => srv.listen(0, r)); const base = `http://127.0.0.1:${srv.address().port}/`;
const br = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let bad = 0; const errs = [];
const ok = (c, m) => { console.log(c ? '✅' : '❌', m); if (!c) bad++; };
for (const [k, vp] of [['s24', { width: 360, height: 780 }], ['pc', { width: 1280, height: 800 }]]) {
  const ctx = await br.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: k === 's24', hasTouch: k === 's24', locale: 'he-IL' });
  const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(k + ' ' + e.message)); pg.on('console', m => m.type() === 'error' && !/net::|favicon/.test(m.text()) && errs.push(k + ' ' + m.text()));
  await pg.goto(base + 'sepulchre3d.html?lite=1'); await pg.waitForFunction(() => window.MDSepulchreApp && document.querySelectorAll('.lb').length >= 15); await pg.waitForTimeout(1500);
  ok(await pg.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), k + ' : pas de débordement horizontal');
  ok(await pg.evaluate(() => window.MDSepulchreApp.state().triangles > 20000), k + ' : la scène 3D est dessinée');
  await pg.screenshot({ path: `${OUT}/${k}-1-visite.png` });
  // toucher la rotonde, au centre de son étiquette projetée (vrai clic sur le canevas)
  await pg.click('#btnTop'); await pg.waitForTimeout(2500); // vue de dessus : aucun mur ne cache le sol
  const box = await pg.evaluate(() => window.MDSepulchreApp.screen('katholikon'));
  await pg.mouse.click(box[0], box[1]); await pg.waitForTimeout(300);
  const card = await pg.textContent('#card');
  ok(/קתוליקון/.test(card) && /יוונים אורתודוקסים/.test(card) && /מהקורס/.test(card) && /לא מאומת/.test(card), k + ' : toucher le catholicon ouvre sa fiche (détenteur, fait du cours, avertissement)');
  await pg.click('#btnTop'); await pg.waitForTimeout(1500);
  await pg.screenshot({ path: `${OUT}/${k}-2-fiche.png` });
  await pg.click('#chips button:has-text("ארמנים")'); await pg.waitForTimeout(200);
  ok(await pg.evaluate(() => [...document.querySelectorAll('.lb')].filter(e => e.style.display !== 'none').length === 1), k + ' : filtre par communauté');
  // jeu : 8 manches, réponses justes lues dans l'état
  await pg.click('#tabGame'); await pg.waitForTimeout(300);
  for (let i = 0; i < 8; i++) {
    const r = await pg.evaluate(() => window.MDSepulchreApp.state().game.round);
    if (i === 1) await pg.screenshot({ path: `${OUT}/${k}-3-jeu.png` });
    if (r.kind === 'where') await pg.evaluate(id => window.MDSepulchreApp.pick(id), i === 0 ? 'khankah' : r.zone);
    else await pg.click(`#game .opts button[data-o="${r.answer}"]`);
    await pg.click('#game .big'); await pg.waitForTimeout(120);
  }
  const end = await pg.textContent('#game'); const first = await pg.evaluate(() => window.MDSepulchreApp.state().game.rounds[0].zone);
  ok(new RegExp((first === 'khankah' ? 8 : 7) + ' מתוך 8').test(end), k + ' : partie terminée, score exact (' + end.match(/\d מתוך 8/) + ')');
  await pg.screenshot({ path: `${OUT}/${k}-4-fin.png` });
  // atelier : tracer un triangle, l'enregistrer, le retrouver dans la visite
  await pg.click('#tabWs'); await pg.fill('#wsName', 'בדיקה'); await pg.selectOption('#wsCat', 'cop'); await pg.click('#wsDraw');
  const sv = await (await pg.$('#wsSvg')).boundingBox();
  for (const [fx, fy] of [[0.7, 0.05], [0.9, 0.05], [0.8, 0.12]]) await pg.mouse.click(sv.x + sv.width * fx, sv.y + sv.height * fy);
  await pg.click('#wsFinish'); await pg.screenshot({ path: `${OUT}/${k}-5-atelier.png` });
  ok(/נשמרה/.test(await pg.textContent('#wsStatus')) && await pg.evaluate(() => JSON.parse(localStorage.getItem('md.sepulchre.mine.v2')).length === 1), k + ' : tracé enregistré sur l’appareil');
  await pg.click('#tabTour'); await pg.waitForTimeout(300);
  ok(await pg.evaluate(() => [...document.querySelectorAll('.lb.mine')].some(e => /בדיקה/.test(e.textContent)) && [...document.querySelectorAll('#chips button')].some(b => /קופטים/.test(b.textContent))), k + ' : le tracé apparaît dans la visite 3D');
  await ctx.close();
}
ok(!errs.length, 'aucune erreur de page' + (errs.length ? ' : ' + errs.join(' | ') : ''));
await br.close(); srv.close(); process.exit(bad ? 1 : 0);
