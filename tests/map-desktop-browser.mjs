// Carte sur ordinateur : colonne de commandes à droite, carte entière à côté, rien de coupé.
// Usage : CHROME=/chemin/chrome node tests/map-desktop-browser.mjs [dossier-captures]
import { createServer } from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
const ROOT = new URL('../public/', import.meta.url).pathname, OUT = process.argv[2] || 'screens-map-desktop'; await mkdir(OUT, { recursive: true });
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const srv = createServer(async (q, r) => { const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^\/+/, ''); try { const b = await readFile(join(ROOT, p)); r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise(r => srv.listen(0, r)); const base = `http://127.0.0.1:${srv.address().port}/`;
const br = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--no-sandbox'] });
let bad = 0; const ok = (c, m) => { console.log(c ? '✅' : '❌', m); if (!c) bad++; };
const box = (pg, sel) => pg.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }, sel);
for (const [w, h] of [[1288, 560], [1920, 950], [1000, 700]]) {
  const k = w + 'x' + h, desk = w >= 1100;
  const pg = await (await br.newContext({ viewport: { width: w, height: h }, locale: 'he-IL' })).newPage();
  await pg.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await pg.goto(base + 'map.html'); await pg.waitForFunction(() => window.MDMapLayers && document.querySelectorAll('.leaflet-marker-icon').length > 3); await pg.waitForTimeout(900);
  await pg.locator('#layers [data-layer="tanakh"], #layers button:has-text("תנ״ך")').first().click(); await pg.waitForTimeout(900);
  const top = await box(pg, '#top'), map = await box(pg, '#map');
  if (desk) {
    ok(Math.abs(top.w - 440) < 2 && top.r === w && top.h === h, k + ' : colonne de commandes à droite, sur toute la hauteur');
    ok(map.l === 0 && Math.abs(map.r - (w - 440)) < 2 && map.h === h, k + ' : la carte occupe tout le reste, sans rien dessus en haut');
    ok(await pg.evaluate(() => { const l = document.querySelector('#layers'); return l.scrollWidth <= l.clientWidth + 1 && [...l.children].every(b => b.getBoundingClientRect().left >= innerWidth - 440); }), k + ' : tous les calques visibles dans la colonne, sans défilement caché');
    const marks = await pg.evaluate(() => [...document.querySelectorAll('.leaflet-marker-icon')].map(m => m.getBoundingClientRect()).filter(r => r.width).map(r => [r.left, r.top, r.right, r.bottom]));
    const itl = await pg.evaluate(() => { const e = document.querySelector('.itl'); return e && !e.hidden && getComputedStyle(e).display !== 'none' ? e.getBoundingClientRect().top : innerHeight; });
    ok(marks.length > 3 && marks.every(m => m[0] >= 0 && m[2] <= w - 440 && m[1] >= 0 && m[3] <= itl + 2), k + ' : tous les repères d’Israël tiennent dans la carte (' + marks.length + '), ni sous la colonne ni sous la frise');
    ok(await pg.evaluate(() => { const e = document.querySelector('.itl'); return !e || e.getBoundingClientRect().right <= innerWidth - 440 + 1; }), k + ' : la frise reste sous la carte');
  } else ok(top.w === w && map.w === w, k + ' : fenêtre étroite — disposition d’avant conservée');
  ok(await pg.evaluate(() => document.querySelector('#sheet').getBoundingClientRect().top >= innerHeight), k + ' : la fiche fermée ne dépasse plus en bas');
  ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight), k + ' : pas de débordement');
  await pg.screenshot({ path: `${OUT}/${k}-1.png` });
  if (desk) { // ouvrir une fiche : elle se pose sur la colonne, pas sur la carte
    await pg.evaluate(() => { const t = [...document.querySelectorAll('#list [data-tour], [data-tour]')][0]; window.MDOpenTour(t ? t.dataset.tour : 'road67'); }); await pg.waitForTimeout(1200);
    const sh = await box(pg, '#sheet');
    ok(sh.t < h && sh.l >= w - 440 - 1 && sh.r <= w, k + ' : la fiche ouverte se pose dans la colonne');
    await pg.screenshot({ path: `${OUT}/${k}-2-fiche.png` });
  }
  await pg.close();
}
await br.close(); srv.close(); process.exit(bad ? 1 : 0);
