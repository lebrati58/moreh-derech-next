// « 🥾 שביל ישראל — 5 מלווים », SANS IA (téléphone simulé S24 + ordinateur) : le Shvil raconté par Moreh Derech
// (GPS simulé → km, prochains lieux du cours, quiz du tronçon), accueil, questions-réponses écrites
// à l'avance, apprendre par lieu, coupure réseau, checklist, eau, quiz, carnet avec photo + sauvegarde, pas de
// défilement horizontal, aucune erreur JS, et AUCUN appel à la fonction shvil-agent (simulée ici pour le vérifier).
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = new URL('../public/', import.meta.url).pathname;
const OUT = process.argv[2];
const exe = process.env.CHROME || '/opt/pw-browsers/chromium';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const calls = [];
const server = createServer(async (req, res) => {
  const p = normalize(decodeURIComponent(req.url.split(/[?#]/)[0])).replace(/^\/+/, '') || 'index.html';
  if (p === 'functions/v1/shvil-agent') { // fonction simulée
    let b = ''; for await (const c of req) b += c; const j = JSON.parse(b); calls.push(j);
    res.writeHead(200, { 'content-type': 'application/json' });
    if (j.kind === 'nikud') { // voyelles simulées : un פתח après la première lettre de chaque ligne
      res.end(JSON.stringify({ ok: true, reply: j.text.split('\n').map(l => l.replace(/([\u05D0-\u05EA])/, '$1\u05B7')).join('\n') })); return;
    }
    res.end(JSON.stringify({ ok: true, reply: 'תשובה לבדיקה (' + j.agent + ', ' + j.messages.length + ' הודעות)' })); return;
  }
  try { res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(await readFile(join(ROOT, p))); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const base = 'http://127.0.0.1:' + server.address().port + '/';
let fails = 0;
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) fails++; };
if (OUT) await mkdir(OUT, { recursive: true });
// Petite image PNG valide (1×1) pour la photo du carnet
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');

const browser = await chromium.launch({ executablePath: exe });
for (const [name, vp] of [['s24', { width: 360, height: 780 }], ['desktop', { width: 1280, height: 800 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, serviceWorkers: 'block', acceptDownloads: true });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  page.on('dialog', d => d.accept());
  const noScroll = async w => ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), name + ' : pas de défilement horizontal (' + w + ')');

  await page.goto(base + 'shvil.html'); await page.waitForSelector('.agent');
  ok(await page.locator('.agent').count() === 5, name + ' : 5 agents');
  ok(await page.locator('.sos .nums a[href="tel:101"]').count() === 1, name + ' : 101 cliquable');
  ok(/יש רשת/.test(await page.textContent('#net')), name + ' : état réseau');
  ok(await page.getAttribute('.prefs [data-k=level] [data-v=easy]', 'aria-pressed') === 'true' &&
     await page.getAttribute('.prefs [data-k=score] [data-v=false]', 'aria-pressed') === 'true', name + ' : par défaut débutante, sans points');
  ok(await page.locator('[data-k=nikud]').count() === 0, name + ' : sans IA, pas de réglage ניקוד');
  ok(/בלי בינה מלאכותית/.test(await page.textContent('#app')), name + ' : la page dit qu\'elle est sans IA');
  await noScroll('accueil');
  if (OUT) await page.screenshot({ path: `${OUT}/shvil-${name}-home.png`, fullPage: true });

  // Le Shvil raconté par Moreh Derech : GPS simulé près de Mitzpe Ramon → km, prochains lieux du cours, quiz du tronçon
  await page.click('.hero'); await page.waitForSelector('#gps');
  await ctx.grantPermissions(['geolocation']); await ctx.setGeolocation({ latitude: 30.6086, longitude: 34.8009 });
  await page.click('#gps'); await page.waitForSelector('#where:has-text("דיוק")');
  const kmNow = parseFloat((await page.inputValue('#km')));
  ok(kmNow > 200 && kmNow < 260, name + ' : GPS → km ' + kmNow + ' le long du tracé');
  ok(/על הנתיב או קרוב/.test(await page.textContent('#where')), name + ' : près du tracé');
  const nexts = await page.locator('.nexto').allTextContents();
  ok(nexts.length === 5 && /בעוד/.test(nexts[0]), name + ' : 5 prochains lieux avec la distance');
  ok(await page.locator('#next .stop[open] a.src').count() > 0, name + ' : le prochain lieu montre ses faits avec la source');
  ok(await page.locator('#next .stop[open] a[href^="map.html?f=trails&v="]').count() === 1, name + ' : lien vers la carte');
  await page.fill('#km', '456'); await page.waitForSelector('.nexto:has-text("ערד")');
  ok(await page.locator('#next a[href^="exam.html#/s/negev/"]').count() > 0 && await page.locator('#next a[href="site3d.html?site=arad"]').count() > 0,
     name + ' : Arad → fiche d\'examen et site 3D du cours');
  await noScroll('le Shvil');
  if (OUT) await page.screenshot({ path: `${OUT}/shvil-${name}-route.png`, fullPage: true });
  await page.click('a[href="#/shvil/quiz"]'); await page.waitForSelector('.opt');
  ok(await page.locator('#pf [data-k=level]').count() === 0 && /הקטע הבא/.test(await page.textContent('#sv')), name + ' : quiz du tronçon (sans choix de niveau)');
  await page.click('.opt >> nth=0'); await page.waitForSelector('#nx');
  ok(/מקור/.test(await page.textContent('#exp')), name + ' : quiz du tronçon avec la source');
  await page.reload(); await page.goto(base + 'shvil.html#/shvil'); await page.waitForSelector('#km');
  ok(parseFloat(await page.inputValue('#km')) === 456, name + ' : le km est gardé dans le téléphone');
  await page.goto(base + 'shvil.html'); await page.waitForSelector('.agent');

  // Compagnon « eau » : questions-réponses écrites à l'avance, sans serveur
  await page.click('.agent[href="#/a/water"]'); await page.waitForSelector('.faq details');
  ok(await page.locator('.faq details').count() >= 3, name + ' : questions-réponses présentes');
  ok(await page.locator('textarea').count() === 0, name + ' : plus de chat');
  ok(await page.locator('.faq details[open] a[href*="wikivoyage"]').count() > 0, name + ' : la réponse sur l\'eau cite sa source');
  await page.click('.faq details:nth-child(2) summary');
  ok(/101/.test(await page.textContent('.faq details:nth-child(2)')), name + ' : signes de danger avec le 101');
  await noScroll('questions-réponses');
  if (OUT) await page.screenshot({ path: `${OUT}/shvil-${name}-faq.png`, fullPage: true });

  // Coupure réseau : les réponses restent là
  await ctx.setOffline(true); await page.evaluate(() => dispatchEvent(new Event('offline')));
  ok(/בלי רשת/.test(await page.textContent('#net')), name + ' : état « בלי רשת »');
  await page.click('.faq details:nth-child(4) summary');
  ok(/סינון/.test(await page.textContent('.faq details:nth-child(4)')), name + ' : réponses lisibles hors ligne');
  await ctx.setOffline(false); await page.evaluate(() => dispatchEvent(new Event('online')));

  // Apprendre par lieu : fiches du cours avec la bonne réponse et la source
  await page.goto(base + 'shvil.html#/a/learn'); await page.waitForSelector('.card.learn');
  ok(await page.locator('.chips .chip').count() >= 5, name + ' : plusieurs lieux à choisir');
  await page.click('.chip[data-w="רמון"]'); await page.waitForSelector('.chip[data-w="רמון"][aria-pressed="true"]');
  const cards = await page.locator('.card.learn').allTextContents();
  ok(cards.length > 0 && cards.every(t => /(^|[^\u05D0-\u05EA])[והבלמשכ]{0,2}רמון(?![\u05D0-\u05EA])/.test(t) && /מקור/.test(t)), name + ' : fiches « רמון » (mot entier) avec leur source');
  await noScroll('apprendre');
  if (OUT) await page.screenshot({ path: `${OUT}/shvil-${name}-learn.png`, fullPage: true });

  await page.goto(base + 'shvil.html#/a/water/tool');
  // Outil eau
  await page.click('.tabs button[data-t="tool"]'); await page.waitForSelector('#need');
  await page.click('#reg button[data-v="south"]'); await page.fill('#hours', '8'); await page.fill('#rate', '0.9');
  ok((await page.textContent('#need')).trim() === '7.2 L', name + ' : eau 8 h × 0,9 L = 7,2 L');
  await page.click('#reg button[data-v="north"]'); await page.fill('#rate', '');
  ok((await page.textContent('#need')).trim() === '3 L', name + ' : minimum nord 3 L');
  if (OUT) await page.screenshot({ path: `${OUT}/shvil-${name}-water.png`, fullPage: true });

  // Checklist
  await page.goto(base + 'shvil.html#/a/gear/tool'); await page.waitForSelector('label.item');
  await page.click('label.item >> nth=0'); await page.click('label.item >> nth=2');
  ok(/2 \/ \d+/.test(await page.textContent('#pane h2')), name + ' : checklist 2 cochés');
  await page.reload(); await page.waitForSelector('label.item');
  ok(await page.locator('label.item.done').count() === 2, name + ' : checklist gardée');

  // Carte
  await page.goto(base + 'shvil.html#/a/map/tool'); await page.waitForSelector('.stripes');
  ok(await page.locator('a[href="map.html?f=trails,camp"]').count() === 1, name + ' : lien carte avec sentiers');

  // Quiz : réglages remis à « débutante, sans points, sans ניקוד »
  await page.evaluate(() => localStorage.removeItem('mdl_shvil_prefs'));
  await page.goto(base + 'shvil.html#/a/learn/tool'); await page.waitForSelector('.opt');
  ok(await page.locator('.score').count() === 0, name + ' : sans points, pas de score affiché');
  await page.click('.opt >> nth=1'); await page.waitForSelector('#nx');
  ok(/ענית נכון על \d+ מתוך 1/.test(await page.textContent('#exp')), name + ' : sans points → « ענית נכון על … מתוך … »');
  await page.click('#pf summary'); await page.click('#pf [data-k=score] [data-v=true]'); await page.waitForSelector('.score');
  ok(/⭐ 0 נקודות/.test(await page.textContent('.score')), name + ' : avec points → score affiché');
  await page.click('.opt >> nth=0'); await page.waitForSelector('#nx');
  const won = await page.locator('.opt.ok[data-i="0"]').count() === 1;
  ok((await page.textContent('.score')).includes(won ? '⭐ 10 נקודות' : '⭐ 0 נקודות'), name + ' : score mis à jour tout de suite (' + (won ? '+10' : '0') + ')');
  await page.click('#nx'); await page.waitForSelector('.opt:not(.ok)');
  ok(await page.locator('#pf [data-k=nikud]').count() === 0, name + ' : quiz sans réglage ניקוד');
  ok(await page.locator('.opt').count() === 4, name + ' : quiz 4 réponses');
  await page.click('.opt >> nth=0'); await page.waitForSelector('#nx');
  ok(await page.locator('.opt.ok').count() === 1 && /מקור/.test(await page.textContent('#exp')), name + ' : correction + source');
  if (OUT) await page.screenshot({ path: `${OUT}/shvil-${name}-quiz.png`, fullPage: true });

  // Carnet : entrée avec photo, liste, sauvegarde, suppression
  await page.goto(base + 'shvil.html#/a/journal/tool'); await page.waitForSelector('#save');
  await page.fill('#where', 'הרי אילת'); await page.fill('#note', 'יום ראשון בשביל');
  await page.setInputFiles('#photo', { name: 'p.png', mimeType: 'image/png', buffer: PNG });
  await page.waitForSelector('#prev:not([hidden])');
  await page.fill('#caption', 'זריחה'); await page.click('#save'); await page.waitForSelector('.entry');
  ok(await page.locator('.entry img').count() === 1 && /הרי אילת/.test(await page.textContent('.entry')), name + ' : jour enregistré avec photo');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#backup')]);
  const path = await dl.path(); const html = await readFile(path, 'utf8');
  ok(/הרי אילת/.test(html) && /data:image\/jpeg/.test(html), name + ' : sauvegarde HTML avec la photo');
  await noScroll('carnet');
  if (OUT) await page.screenshot({ path: `${OUT}/shvil-${name}-journal.png`, fullPage: true });
  await page.click('[data-del]'); await page.waitForSelector('#list >> text=עוד אין ימים');
  ok(true, name + ' : suppression');

  ok(calls.length === 0, name + ' : aucun appel à la fonction IA');
  ok(errors.length === 0, name + ' : aucune erreur JS' + (errors.length ? ' — ' + errors.join(' | ') : ''));
  await ctx.close();
}
await browser.close(); server.close();
console.log(fails ? `\n${fails} échec(s)` : '\nTout est vert.');
process.exit(fails ? 1 : 0);
