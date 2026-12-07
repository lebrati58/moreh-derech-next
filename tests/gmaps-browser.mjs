// Bouton « מפת גוגל » de la carte, sur téléphone simulé. Google n'est PAS joint : son script et le calque sont remplacés par des doublures.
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
const state = page => page.evaluate(() => { let tiles = 0, grid = 0; window.MDMap.eachLayer(l => { if (l instanceof L.TileLayer) tiles++; else if (l instanceof L.GridLayer) grid++; }); const b = document.getElementById('gmapBtn'); return { tiles, grid, hidden: b.hidden || getComputedStyle(b).display === 'none', pressed: b.getAttribute('aria-pressed'), label: b.getAttribute('aria-label'), stored: localStorage.getItem('mdl_map_google'), mutants: window.__mutants, labels: !!document.querySelector('.leaflet-mdHeLabels-pane') }; });

{ // 1. sans clé : rien ne change
  const { page, calls, ctx } = await open({});
  const s = await state(page);
  ok(s.hidden, 'sans clé : bouton caché'); ok(s.tiles === 1 && s.grid === 0, 'sans clé : fond habituel seul'); ok(calls.length === 0, 'sans clé : aucun appel à Google');
  await page.screenshot({ path: `${OUT}/sans-cle.png` }); await ctx.close();
}
{ // 2. avec clé : éteint par défaut, puis bascule
  const { page, calls, ctx } = await open({ key: 'FAKE_key-0123456789abcdefghij' });
  let s = await state(page);
  ok(!s.hidden && s.pressed === 'false', 'avec clé : bouton visible, éteint'); ok(calls.length === 0, 'avec clé, bouton éteint : aucun appel à Google');
  await page.waitForTimeout(500); // fin de l'animation des boutons
  const box = await page.locator('#gmapBtn').boundingBox(), lb = await page.locator('#lightBtn').boundingBox();
  ok(box && lb && Math.abs(box.y - lb.y) < 2 && box.x + box.width <= lb.x, 'le bouton est à côté du bouton ☀️, sans le recouvrir');
  const top = await page.evaluate(() => { const r = document.getElementById('gmapBtn').getBoundingClientRect(); const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e && e.id; });
  ok(top === 'gmapBtn', 'rien ne recouvre le bouton (🔊, compteur…)');
  await page.screenshot({ path: `${OUT}/avec-cle.png` });
  await page.click('#gmapBtn'); await page.waitForFunction(() => document.getElementById('gmapBtn').getAttribute('aria-pressed') === 'true');
  s = await state(page);
  ok(calls.length === 1 && /language=iw/.test(calls[0]) && /region=IL/.test(calls[0]) && /key=FAKE_key/.test(calls[0]), 'un seul appel à Google, en hébreu');
  ok(s.tiles === 0 && s.grid === 1, 'fond Google à la place du fond habituel'); ok(s.labels, 'les noms en hébreu de l’application restent');
  ok(s.mutants.length === 1 && s.mutants[0].styles.some(x => x.elementType === 'labels' && x.stylers[0].visibility === 'off'), 'textes de Google masqués');
  ok(s.mutants[0].styles.length > 3, 'mode nuit : style sombre'); ok(s.stored === '1', 'choix mémorisé');
  await page.click('#lightBtn'); await page.waitForFunction(() => window.__mutants.length === 2);
  s = await state(page); ok(s.mutants[1].styles.length === 3 && s.grid === 1, 'mode clair : style clair, un seul fond Google');
  await page.reload(); await page.waitForFunction(() => window.MDMap && document.getElementById('gmapBtn').getAttribute('aria-pressed') === 'true');
  ok(true, 'après rechargement : fond Google rallumé tout seul');
  await page.click('#gmapBtn'); s = await state(page);
  ok(s.tiles === 1 && s.grid === 0 && s.pressed === 'false' && s.stored === '0', 'second appui : retour au fond habituel');
  await ctx.close();
}
for (const api of ['down', 'refused']) { // 3. Google en panne ou clé refusée
  const { page, ctx } = await open({ key: 'FAKE_key-0123456789abcdefghij', api });
  await page.click('#gmapBtn'); await page.waitForTimeout(600);
  await page.waitForFunction(() => !document.getElementById('gmapBtn').disabled);
  const s = await state(page);
  ok(s.tiles === 1 && s.grid === 0 && s.pressed === 'false' && s.stored === '0', `Google ${api === 'down' ? 'injoignable' : 'refuse la clé'} : retour au fond habituel`);
  ok(/לא זמינה/.test(s.label), 'le bouton dit que la carte Google n’est pas disponible');
  await ctx.close();
}
await browser.close(); server.close();
if (errors.length) { console.error('\n' + errors.length + ' échec(s)\n' + errors.join('\n')); process.exit(1); }
console.log('\nTout est vert.');
