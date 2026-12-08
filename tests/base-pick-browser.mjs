// Bouton 🛰️ « סוג מפה » des petites cartes (מסלולים, הדרכה, רט״ג, ממילא), sur téléphone simulé 390 px.
// Aucune tuile n'est jointe (Esri et Google bloqués, Google remplacé par une doublure) : on vérifie NOTRE logique, pas le rendu réel.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
const ROOT = new URL('../public/', import.meta.url).pathname;
const OUT = process.argv[2] || 'screens-base-pick';
const exe = process.env.CHROME || '/opt/pw-browsers/chromium';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' };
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
const PAGES = [
  ['מסלולים', 'parcours.html#/t/road67'],
  ['הדרכה', 'hadracha.html?preview=1#/r/savidor-jerusalem?dir=fwd&mode=study'],
  ['רט״ג', 'rtg-sites.html'],
  ['ממילא', 'mamilla.html'],
];
async function open(url, { key } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'he-IL', serviceWorkers: 'block' });
  const page = await ctx.newPage(); const calls = [];
  page.on('pageerror', e => errors.push(url + ' pageerror: ' + e.message));
  await page.route(/arcgisonline|openstreetmap|cartocdn|router\.project-osrm/, r => r.abort());
  if (key) await page.route(/gmaps-key\.js/, r => r.fulfill({ contentType: 'text/javascript', body: `window.MDL_GMAPS_KEY=${JSON.stringify(key)};` }));
  await page.route(/maps\.googleapis\.com/, r => { calls.push(r.request().url()); r.fulfill({ contentType: 'text/javascript', body: 'window.google={maps:{Map:function(){}}};__mdGmapsReady();' }); });
  await page.addInitScript(() => { window.__mutants = []; window.__mutantOpts = window.__mutants; document.addEventListener('DOMContentLoaded', () => { if (window.L && L.gridLayer) L.gridLayer.googleMutant = o => { const l = L.gridLayer(); l.__o = o; window.__mutants.push(o); return l; }; }); });
  await page.goto(base + url); await page.waitForSelector('#map .md-bp-btn', { state: 'attached', timeout: 15000 });
  await page.locator('#map').scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
  return { page, ctx, calls };
}
const state = page => page.evaluate(() => {
  const m = document.getElementById('map'), srcs = [...m.querySelectorAll('img.leaflet-tile')].map(i => i.src);
  const cur = m.querySelector('.md-bp-pan [aria-pressed=true]');
  return { relief: srcs.some(s => /World_Terrain_Base/.test(s)), sat: srcs.some(s => /World_Imagery/.test(s)), gray: srcs.some(s => /World_Light_Gray_Base/.test(s)), cur: cur && cur.dataset.base, icon: m.querySelector('.md-bp-btn').textContent,
    gHidden: m.querySelector('[data-base=google]').hidden, google: m.classList.contains('leaflet-container') && document.body.classList.contains('map-google'), mutants: window.__mutants.length,
    base: localStorage.getItem('mdl_map_base'), labels: !!m.querySelector('.leaflet-mdHeLabels-pane') };
});
const inside = (a, b) => a && b && a.x >= b.x - 1 && a.y >= b.y - 1 && a.x + a.width <= b.x + b.width + 1 && a.y + a.height <= b.y + b.height + 1;

for (const [name, url] of PAGES) {
  const { page, ctx, calls } = await open(url, { key: 'FAKE_key-0123456789abcdefghij' });
  await page.evaluate(() => { localStorage.removeItem('mdl_map_base'); localStorage.removeItem('mdl_map_google'); });
  await page.reload(); await page.waitForSelector('#map .md-bp-btn', { state: 'attached' }); await page.locator('#map').scrollIntoViewIfNeeded(); await page.waitForTimeout(400);
  let s = await state(page);
  ok(s.sat && !s.gray && s.cur === 'sat' && s.icon === '🛰️', `${name} : satellite par défaut, le bouton le montre`);
  ok(calls.length === 0 && !s.gHidden && (await page.locator('#map .md-bp-grid button:not([hidden])').count()) === 6, `${name} : 6 choix dont « מפת גוגל », aucun appel à Google tant qu’on ne le choisit pas`);
  const mb = await page.locator('#map').boundingBox(), bb = await page.locator('#map .md-bp-btn').boundingBox();
  ok(inside(bb, mb) && bb.x > mb.x + mb.width / 2 && bb.width >= 44, `${name} : bouton dans le coin haut droit de la carte, 44 px`);
  await page.click('#map .md-bp-btn');
  const pb = await page.locator('#map .md-bp-pan').boundingBox();
  ok(inside(pb, mb), `${name} : le choix s’ouvre dans la carte`);
  const free = await page.evaluate(() => [...document.querySelectorAll('#map .md-bp-pan button')].every(b => { const r = b.getBoundingClientRect(); return [.2, .5, .8].every(f => { const e = document.elementFromPoint(r.x + r.width * f, r.y + r.height / 2); return e && b.contains(e); }); }));
  ok(free, `${name} : rien ne recouvre les trois choix`);
  await page.screenshot({ path: `${OUT}/${url.split('.')[0]}.png` });
  await page.click('#map [data-base=gray]'); await page.waitForTimeout(200); s = await state(page);
  ok(s.gray && !s.sat && s.cur === 'gray' && s.icon === '🗺️' && s.base === 'gray' && s.labels, `${name} : מפה פשוטה → fond gris, mémorisé, noms hébreux gardés`);
  ok(await page.locator('#map .md-bp-pan').isHidden(), `${name} : le choix se referme`);
  await page.click('#map .md-bp-btn'); await page.click('#map [data-base=google]'); await page.waitForFunction(() => window.__mutants.length === 1);
  s = await state(page);
  ok(!s.gray && !s.sat && s.cur === 'google' && s.icon === '🌍' && calls.length === 1, `${name} : מפת גוגל → fond Google seul, un appel`);
  ok(s.mutants === 1 && (await page.evaluate(() => window.__mutantOpts[0].type)) === 'roadmap', `${name} : Google en plan`);
  await page.click('#map .md-bp-btn'); await page.click('#map [data-base=gsat]'); await page.waitForFunction(() => window.__mutants.length === 2);
  s = await state(page); ok(s.cur === 'gsat' && (await page.evaluate(() => window.__mutantOpts[1].type)) === 'satellite' && (await page.evaluate(() => localStorage.getItem('mdl_map_google'))) === 'satellite', `${name} : גוגל לוויין`);
  await page.click('#map .md-bp-btn'); await page.click('#map [data-base=gterrain]'); await page.waitForFunction(() => window.__mutants.length === 3);
  s = await state(page); ok(s.cur === 'gterrain' && (await page.evaluate(() => window.__mutantOpts[2])).type === 'terrain' && (await page.evaluate(() => window.__mutantOpts[2].styles.some(x => x.elementType === 'labels'))), `${name} : גוגל תבליט, sans texte`);
  await page.click('#map .md-bp-btn'); await page.click('#map [data-base=relief]'); await page.waitForTimeout(200); s = await state(page);
  ok(s.relief && !s.sat && !s.gray && s.cur === 'relief' && s.icon === '⛰️' && s.base === 'relief' && !s.google, `${name} : תבליט (sans clé)`);
  await page.click('#map .md-bp-btn'); await page.click('#map [data-base=sat]'); await page.waitForTimeout(200); s = await state(page);
  ok(s.sat && !s.gray && s.cur === 'sat' && s.base === 'sat', `${name} : retour à לוויין`);
  await ctx.close();
}
{ // choix partagé : gris choisi sur la grande carte → gris sur une petite carte ; sans clé, pas de Google
  const { page, ctx, calls } = await open('rtg-sites.html');
  await page.evaluate(() => { localStorage.setItem('mdl_map_base', 'gray'); localStorage.removeItem('mdl_map_google'); });
  await page.reload(); await page.waitForSelector('#map .md-bp-btn', { state: 'attached' }); await page.waitForTimeout(300);
  const s = await state(page);
  ok(s.gray && s.cur === 'gray', 'le choix de la grande carte est repris sur les petites cartes');
  ok(s.gHidden && calls.length === 0 && (await page.locator('#map .md-bp-grid button:not([hidden])').count()) === 3, 'sans clé : 3 choix sans Google, aucun appel');
  await ctx.close();
}
{ // la grande carte n'a pas de second bouton
  const { page, ctx } = await (async () => { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }); const page = await ctx.newPage(); await page.route(/arcgisonline/, r => r.abort()); await page.goto(base + 'map.html?mode=guided'); await page.waitForFunction(() => window.MDMap && window.MDMap._loaded); return { page, ctx }; })();
  ok(await page.locator('.md-bp').count() === 0 && await page.locator('#baseBtn').count() === 1, 'grande carte : seulement son propre bouton « סוג מפה »');
  await page.click('#baseBtn'); await page.click('#basePick [data-base=relief]');
  ok(await page.evaluate(() => { let u = []; window.MDMap.eachLayer(l => { if (l instanceof L.TileLayer) u.push(l._url); }); return u.some(x => /World_Terrain_Base/.test(x)); }), 'grande carte : תבליט');
  await page.reload(); await page.waitForFunction(() => window.MDMap && window.MDMap._loaded);
  ok(await page.evaluate(() => document.querySelector('#basePick [aria-pressed=true]').dataset.base === 'relief' && document.getElementById('baseBtn').textContent === '⛰️'), 'grande carte : תבליט retrouvé après rechargement');
  // תבליט de près (Eilat, niveau 14) : Esri n'a pas ce fond au-delà du niveau 9 hors des États-Unis (« Map data not yet available ») ; on agrandit le niveau 9 et on pose l'ombrage par-dessus
  {
    const z = await page.evaluate(async () => { window.MDMap.setView([29.55, 34.95], 14, { animate: false }); await new Promise(r => setTimeout(r, 400));
      const srcs = [...document.querySelectorAll('#map img.leaflet-tile')].map(i => i.src), lv = re => srcs.filter(u => re.test(u)).map(u => +u.match(/tile\/(\d+)\//)[1]);
      return { terrain: lv(/World_Terrain_Base/), shade: lv(/World_Hillshade/) }; });
    ok(z.terrain.length && Math.max(...z.terrain) <= 9, `תבליט à Eilat niveau 14 : couleurs demandées au niveau 9 au plus (vu ${[...new Set(z.terrain)]})`);
    ok(z.shade.length && z.shade.every(v => v === 14), `תבליט à Eilat niveau 14 : ombrage du relief demandé au niveau 14 (vu ${[...new Set(z.shade)]})`);
    await page.click('#baseBtn'); await page.click('#basePick [data-base=gray]'); await page.waitForTimeout(200);
    ok(!(await page.evaluate(() => [...document.querySelectorAll('#map img.leaflet-tile')].some(i => /World_Hillshade|World_Terrain_Base/.test(i.src)))), 'retour à מפה פשוטה : l’ombrage est retiré avec le relief');
    await page.click('#baseBtn'); await page.click('#basePick [data-base=relief]'); await page.waitForTimeout(200);
  }
  await page.click('#baseBtn'); await page.waitForTimeout(300);
  const pb = await page.locator('#basePick').boundingBox(); ok(pb && pb.x >= 0 && pb.x + pb.width <= 390, 'grande carte : le choix tient dans l’écran');
  await page.screenshot({ path: `${OUT}/grande-carte.png` });
  await ctx.close();
}
await browser.close(); server.close();
if (errors.length) { console.error('\n' + errors.length + ' échec(s)\n' + errors.join('\n')); process.exit(1); }
console.log('\nTout est vert.');
