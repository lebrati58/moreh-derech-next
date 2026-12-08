// Bouton 🛰️ « סוג מפה » (לוויין / מפה פשוטה / מפת גוגל) de la carte, sur téléphone simulé. Google n'est PAS joint : son script et le calque sont remplacés par des doublures.
// Ce test vérifie NOTRE logique (bouton, bascule, retour au fond habituel, noms hébreux conservés), pas le rendu réel de Google.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
const ROOT = new URL('../public/', import.meta.url).pathname;
const OUT = process.argv[2] || 'screens-gmaps';
const exe = process.env.CHROME || '/opt/pw-browsers/chromium';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  if (req.method === 'POST') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(/access_/.test(req.url) ? '{"required":false,"ok":false}' : '{"documents":[],"routes":[]}'); }
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  try { const body = await readFile(join(ROOT, path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: exe });
const errors = [];
const ok = (c, m) => { if (!c) { errors.push(m); console.log('❌', m); } else console.log('✅', m); };

async function open({ key, api }) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'he-IL', serviceWorkers: 'block' }); // sans service worker : sinon il sert le vrai gmaps-key.js (vide) à la place de la doublure
  const page = await ctx.newPage(); const calls = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await page.route(/arcgisonline|openstreetmap|cartocdn/, r => r.abort());
  if (key) await page.route(/gmaps-key\.js/, r => r.fulfill({ contentType: 'text/javascript', body: `window.MDL_GMAPS_KEY=${JSON.stringify(key)};` }));
  await page.route(/maps\.googleapis\.com/, r => {
    calls.push(r.request().url());
    if (api === 'down') return r.abort();
    r.fulfill({ contentType: 'text/javascript', body: 'window.google={maps:{Map:function(){}}};' + (api === 'refused' ? 'setTimeout(function(){window.gm_authFailure();},50);' : '') + '__mdGmapsReady();' });
  });
  // doublure du calque Google : un calque Leaflet vide qui garde ses options
  await page.addInitScript(() => { window.__mutants = []; document.addEventListener('DOMContentLoaded', () => { if (window.L && L.gridLayer) L.gridLayer.googleMutant = o => { const l = L.gridLayer(); l.__o = o; window.__mutants.push(o); return l; }; }); });
  await page.goto(base + 'map.html?mode=guided'); await page.waitForFunction(() => window.MDMap && window.MDMap._loaded);
  return { page, calls, ctx };
}
const state = page => page.evaluate(() => { let tiles = 0, grid = 0, url = ''; window.MDMap.eachLayer(l => { if (l instanceof L.TileLayer) { tiles++; url = l._url; } else if (l instanceof L.GridLayer) grid++; });
  const g = document.querySelector('#basePick [data-base=google]'), cur = document.querySelector('#basePick [aria-pressed=true]');
  return { tiles, grid, url, gHidden: g.hidden, cur: cur && cur.dataset.base, icon: document.getElementById('baseBtn').textContent, gTitle: g.title, stored: localStorage.getItem('mdl_map_google'), base: localStorage.getItem('mdl_map_base'), mutants: window.__mutants, labels: !!document.querySelector('.leaflet-mdHeLabels-pane') }; });
const pick = async (page, k) => { if (await page.locator('#basePick').isHidden()) await page.click('#baseBtn'); await page.click(`#basePick [data-base=${k}]`); };

{ // 1. sans clé : choix לוויין / מפה פשוטה seulement, aucun appel à Google
  const { page, calls, ctx } = await open({});
  let s = await state(page);
  ok(s.gHidden, 'sans clé : pas de choix « מפת גוגל »'); ok(s.tiles === 1 && s.grid === 0 && /World_Imagery/.test(s.url), 'par défaut : vue satellite');
  ok(s.cur === 'sat' && s.icon === '🛰️', 'le bouton montre le fond choisi');
  await page.waitForTimeout(500);
  const box = await page.locator('#baseBtn').boundingBox(), lb = await page.locator('#lightBtn').boundingBox();
  ok(box && lb && Math.abs(box.y - lb.y) < 2 && box.x + box.width <= lb.x, 'le bouton est à côté du bouton ☀️, sans le recouvrir');
  const top = await page.evaluate(() => { const r = document.getElementById('baseBtn').getBoundingClientRect(); const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e && e.id; });
  ok(top === 'baseBtn', 'rien ne recouvre le bouton (🔊, compteur…)');
  await page.click('#baseBtn');
  ok(await page.locator('#basePick').isVisible() && (await page.getAttribute('#baseBtn', 'aria-expanded')) === 'true', 'appui : le choix s’ouvre');
  const pb = await page.locator('#basePick').boundingBox();
  ok(pb && pb.x >= 0 && pb.x + pb.width <= 390 && pb.y >= 0, 'le choix tient dans l’écran (390 px)');
  const topPick = await page.evaluate(() => { const b = document.querySelector('#basePick [data-base=gray]').getBoundingClientRect(); const e = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return !!(e && e.closest('#basePick')); });
  ok(topPick, 'rien ne recouvre le choix');
  await page.screenshot({ path: `${OUT}/choix-sans-cle.png` });
  await page.click('#basePick [data-base=gray]'); s = await state(page);
  ok(s.tiles === 1 && /World_Light_Gray_Base/.test(s.url) && s.cur === 'gray' && s.icon === '🗺️' && s.base === 'gray', 'מפה פשוטה : fond gris, mémorisé');
  ok(await page.locator('#basePick').isHidden(), 'le choix se referme après un appui'); ok(s.labels, 'les noms en hébreu restent');
  await page.reload(); await page.waitForFunction(() => window.MDMap && window.MDMap._loaded); s = await state(page);
  ok(s.tiles === 1 && /World_Light_Gray_Base/.test(s.url) && s.cur === 'gray', 'après rechargement : toujours le fond gris');
  await pick(page, 'sat'); s = await state(page); ok(s.tiles === 1 && /World_Imagery/.test(s.url) && s.base === 'sat', 'retour à la vue satellite');
  await page.click('#baseBtn'); await page.mouse.click(250, 300); ok(await page.locator('#basePick').isHidden(), 'toucher la carte referme le choix');
  ok(calls.length === 0, 'sans clé : aucun appel à Google'); await ctx.close();
}
{ // 2. avec clé : choix Google, éteint par défaut
  const { page, calls, ctx } = await open({ key: 'FAKE_key-0123456789abcdefghij' });
  let s = await state(page);
  ok(!s.gHidden && s.cur === 'sat', 'avec clé : « מפת גוגל » proposé, satellite choisi'); ok(calls.length === 0, 'avec clé, Google pas choisi : aucun appel à Google');
  await page.click('#baseBtn'); await page.waitForTimeout(400);
  const free = await page.evaluate(() => [...document.querySelectorAll('#basePick button')].every(b => { const r = b.getBoundingClientRect(); return [[.15, .5], [.5, .5], [.85, .5]].every(([fx, fy]) => { const e = document.elementFromPoint(r.x + r.width * fx, r.y + r.height * fy); return e && b.contains(e); }); }));
  ok(free, 'rien ne recouvre les trois choix (ni 🔊, ni épingle)');
  await page.screenshot({ path: `${OUT}/choix-avec-cle.png` });
  await page.click('#basePick [data-base=google]'); await page.waitForFunction(() => document.querySelector('#basePick [data-base=google]').getAttribute('aria-pressed') === 'true');
  s = await state(page);
  ok(calls.length === 1 && /language=iw/.test(calls[0]) && /region=IL/.test(calls[0]) && /key=FAKE_key/.test(calls[0]), 'un seul appel à Google, en hébreu');
  ok(s.tiles === 0 && s.grid === 1 && s.icon === '🌍', 'fond Google à la place du fond habituel'); ok(s.labels, 'les noms en hébreu de l’application restent');
  ok(s.mutants.length === 1 && s.mutants[0].styles.some(x => x.elementType === 'labels' && x.stylers[0].visibility === 'off'), 'textes de Google masqués');
  ok(s.mutants[0].styles.length > 3, 'mode nuit : style sombre'); ok(s.stored === '1', 'choix mémorisé');
  await page.click('#lightBtn'); await page.waitForFunction(() => window.__mutants.length === 2);
  s = await state(page); ok(s.mutants[1].styles.length === 3 && s.grid === 1, 'mode clair : style clair, un seul fond Google');
  await page.reload(); await page.waitForFunction(() => window.MDMap && document.querySelector('#basePick [data-base=google]').getAttribute('aria-pressed') === 'true');
  ok(true, 'après rechargement : fond Google rallumé tout seul');
  await pick(page, 'gray'); s = await state(page);
  ok(s.tiles === 1 && s.grid === 0 && /World_Light_Gray_Base/.test(s.url) && s.cur === 'gray' && s.stored === '0', 'Google → מפה פשוטה : fond gris seul');
  await pick(page, 'google'); await page.waitForFunction(() => document.querySelector('#basePick [data-base=google]').getAttribute('aria-pressed') === 'true');
  await pick(page, 'sat'); s = await state(page);
  ok(s.tiles === 1 && s.grid === 0 && /World_Imagery/.test(s.url) && s.cur === 'sat', 'Google → לוויין : satellite seul');
  await ctx.close();
}
for (const api of ['down', 'refused']) { // 3. Google en panne ou clé refusée
  const { page, ctx } = await open({ key: 'FAKE_key-0123456789abcdefghij', api });
  await pick(page, 'google'); await page.waitForTimeout(600);
  await page.waitForFunction(() => !window.MDGmapsCtl.isBusy());
  const s = await state(page);
  ok(s.tiles === 1 && s.grid === 0 && s.cur === 'sat' && s.stored === '0', `Google ${api === 'down' ? 'injoignable' : 'refuse la clé'} : retour au fond habituel`);
  ok(/לא זמינה/.test(s.gTitle), 'le choix dit que la carte Google n’est pas disponible');
  await ctx.close();
}
await browser.close(); server.close();
if (errors.length) { console.error('\n' + errors.length + ' échec(s)\n' + errors.join('\n')); process.exit(1); }
console.log('\nTout est vert.');
