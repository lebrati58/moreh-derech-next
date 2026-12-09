// 🧭 « ניווט בשבילים » sur la carte : téléphone simulé 390 px, GPS simulé par le navigateur (pas un vrai GPS, pas un vrai téléphone).
// Données : un petit RÉSEAU D'ESSAI en Galilée (le même que tests/trails-nav.test.mjs), servi à la place des vrais fichiers :
// ce passage vérifie l'interface et le suivi de la marche, pas les données du robot.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
import { assemble } from '../tools/trails-model.mjs';
import { buildGraph } from '../tools/trails-graph.mjs';
const ROOT = new URL('../public/', import.meta.url).pathname;
const OUT = process.argv[2] || 'screens-nav';
const exe = process.env.CHROME || '/opt/pw-browsers/chromium';

const P = { 1: [32.90, 35.40], 2: [32.90, 35.42], 3: [32.90, 35.44], 4: [32.915, 35.42], 5: [32.93, 35.42], 6: [32.92, 35.44], 7: [32.92009, 35.44], 8: [32.94, 35.44] };
const way = (ref, ...ids) => ({ type: 'way', ref, role: '', nodes: ids, geometry: ids.map(i => ({ lat: P[i][0], lon: P[i][1] })) });
const rel = (id, tags, ...ways) => ({ type: 'relation', id, tags: { type: 'route', route: 'hiking', ...tags }, members: ways });
const RELS = [
  rel(10, { 'osmc:symbol': 'red:white:red_stripe', 'name:he': 'שביל האדום' }, way(100, 1, 2, 3)),
  rel(50, { name: 'שביל ישראל' }, way(100, 1, 2, 3)),
  rel(20, { 'osmc:symbol': 'blue:white:blue_stripe' }, way(200, 2, 4, 5)),
  rel(30, { 'osmc:symbol': 'green:white:green_stripe', 'name:he': 'נחל הירוק' }, way(300, 5, 6), way(301, 6, 3)),
  rel(40, { 'osmc:symbol': 'black:white:black_stripe' }, way(400, 7, 8))
];
const TR = { ...assemble(RELS, { generated: '2026-12-08' }), fixture: true };
const GR = { ...buildGraph(RELS, TR.trails, { generated: '2026-12-08' }), fixture: true };

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  if (req.method === 'POST') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(/access_/.test(req.url) ? '{"required":false,"ok":false}' : '{"documents":[],"routes":[]}'); }
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  const fx = { 'trails/trails.json': TR, 'trails/graph.json': GR }[path];
  if (fx) { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify(fx)); }
  try { const body = await readFile(join(ROOT, path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: exe });
const errors = [];
const ok = (c, m) => { if (!c) { errors.push(m); console.log('❌', m); } else console.log('✅', m); };
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'he-IL', serviceWorkers: 'block',
  permissions: ['geolocation'], geolocation: { latitude: 32.9001, longitude: 35.4001, accuracy: 10 } });
await ctx.addInitScript(() => { try { localStorage.setItem('mdl_map_groups', JSON.stringify(['nature'])); } catch {} }); // le groupe « 🌿 טבע » (celui du calque 🥾) est déplié
const page = await ctx.newPage();
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
const sent = [];
page.on('request', r => { if (/32\.90|35\.40/.test(r.url() + (r.postData() || ''))) sent.push(r.url()); });
await page.route(/arcgisonline|openstreetmap|googleapis/, r => r.abort());
await page.goto(base + 'map.html?mode=guided'); await page.waitForFunction(() => window.MDMap && window.MDMap._loaded);
const S = () => page.evaluate(() => window.MDNav());
const hebrewOnly = async () => !/[A-Za-z]/.test(((await page.locator('#sheetHead').innerText()) + (await page.locator('#sheetBody').innerText())).replace(/OpenStreetMap|ODbL|GPS/g, ''));

await page.locator('#layers [data-layer="trails"]').click(); await page.waitForFunction(() => window.MDTrails().ready, null, { timeout: 20000 });
const go = page.locator('#trailsBar [data-nav]');
await page.waitForTimeout(300);
ok(await go.isVisible() && /🧭/.test(await go.innerText()) && /ניווט בשבילים/.test(await go.innerText()), 'bouton « 🧭 ניווט בשבילים » dans la légende des שבילים');
// 1. sans GPS : on propose de l'allumer (ou de toucher le départ)
await go.click(); await page.waitForFunction(() => window.MDNav().ready, null, { timeout: 10000 });
let s = await S();
ok(s.st === 'pickA' && /ניווט בשבילים/.test(await page.locator('#sheetTitle').innerText()) && /אין מיקום GPS/.test(await page.locator('#sheetBody').innerText()), 'sans GPS : la fiche demande le point de départ ou le GPS');
await page.locator('#navGps').click();
await page.waitForFunction(() => window.MDNav().st === 'pickB', null, { timeout: 8000 }).catch(() => {});
s = await S();
ok(s.st === 'pickB' && s.from && Math.abs(s.from[0] - 32.9001) < 1e-6, 'GPS allumé : le départ = ma position, on demande la destination');
ok(/געו במפה ביעד/.test(await page.locator('#sheetBody').innerText()), 'consigne : « געו במפה ביעד »');
// 2. toucher la destination sur la carte (un vrai toucher à l'écran)
const xy = await page.evaluate(async () => {
  const top = document.getElementById('top').getBoundingClientRect().bottom, sh = document.getElementById('sheet').getBoundingClientRect().top;
  window.MDMap.fitBounds([[32.895, 35.395], [32.945, 35.445]], { animate: false, paddingTopLeft: [20, top + 20], paddingBottomRight: [20, innerHeight - sh + 20] }); await new Promise(r => setTimeout(r, 400));
  const p = window.MDMap.latLngToContainerPoint([32.9395, 35.4402]), r = document.getElementById('map').getBoundingClientRect(); return { x: r.left + p.x, y: r.top + p.y };
});
await page.mouse.click(xy.x, xy.y);
await page.waitForFunction(() => window.MDNav().st === 'route', null, { timeout: 5000 }).catch(() => {});
s = await S();
ok(s.st === 'route' && s.route && Math.abs(s.route.m - 8040) < 150, `itinéraire par les sentiers : ${s.route ? Math.round(s.route.m) : '?'} m (attendu ≈ 8 040)`);
ok(s.route && s.route.steps.join() === 'int,green,gap,black', 'étapes : שביל ישראל, vert, jonction, noir');
const body = await page.locator('#sheetBody').innerText();
ok(/שביל ישראל/.test(body) && /סימון ירוק · נחל הירוק/.test(body) && /סימון שחור/.test(body) && /בלי שביל מסומן/.test(body), 'fiche : étapes avec la couleur du marquage et le nom');
ok(/דק׳ הליכה/.test(await page.locator('#navSub').innerText()) && /לא מידע בדוק/.test(body), 'fiche : distance, temps de marche, « לא מידע בדוק »');
ok(await page.locator('.leaflet-nav-pane path').count() >= 4 && await page.locator('.leaflet-nav-pane .nav-pin').count() === 1, 'itinéraire dessiné en couleurs, drapeau 🏁 à la destination');
ok(await hebrewOnly(), 'fiche en hébreu seulement');
ok(await page.evaluate(() => document.documentElement.scrollWidth <= 390), 'pas de débordement à 390 px');
await page.waitForTimeout(700); await page.screenshot({ path: `${OUT}/nav-itineraire.png` });
await page.evaluate(() => window.MDMap.fire('click', { latlng: L.latLng(32.93, 35.43) }));
ok((await S()).st === 'route', 'toucher la carte quand l’itinéraire est prêt ne le change pas');
// 3. en marche : distance restante, écart, nouveau calcul, arrivée
await page.locator('#navGo').click();
await ctx.setGeolocation({ latitude: 32.9, longitude: 35.41, accuracy: 8 });
await page.waitForFunction(() => window.MDNav().left != null && window.MDNav().left < 7500, null, { timeout: 8000 }).catch(() => {});
s = await S();
ok(s.st === 'walk' && Math.abs(s.left - 7110) < 150, `en marche : il reste ${Math.round(s.left || 0)} m (attendu ≈ 7 110)`);
ok(/נותרו/.test(await page.locator('#navSub').innerText()) && await page.evaluate(() => window.MDMe().st) === 'follow', 'en-tête « נותרו … » et la carte me suit');
await ctx.setGeolocation({ latitude: 32.9018, longitude: 35.411, accuracy: 8 }); await page.waitForTimeout(1200);
ok((await S()).msg === '', 'une seule position à 200 m : pas encore d’alerte');
await ctx.setGeolocation({ latitude: 32.9019, longitude: 35.412, accuracy: 8 });
await page.waitForFunction(() => /יצאתם מהשביל/.test(window.MDNav().msg), null, { timeout: 8000 }).catch(() => {});
s = await S();
ok(/יצאתם מהשביל/.test(s.msg) && s.st === 'walk' && Math.abs(s.from[0] - 32.9019) < 1e-6 && s.route && s.route.off[0] > 150, 'deux positions hors du sentier : alerte et nouveau calcul depuis ma position');
ok(await page.locator('#sheetBody [role=alert]').count() === 1, 'l’alerte est affichée dans la fiche');
await page.waitForTimeout(500); await page.screenshot({ path: `${OUT}/nav-hors-sentier.png` });
const dest = (await S()).to;
await ctx.setGeolocation({ latitude: dest[0] + 0.0001, longitude: dest[1], accuracy: 8 }); // ≈ 11 m de la destination
await page.waitForFunction(() => window.MDNav().st === 'done', null, { timeout: 8000 }).catch(() => {});
ok((await S()).st === 'done' && /הגעתם/.test(await page.locator('#sheetBody').innerText()), 'arrivée à moins de 30 m : « הגעתם! 🏁 »');
await page.screenshot({ path: `${OUT}/nav-arrivee.png` });
// 4. fin du ניווט
await page.locator('#closeSheet').click(); await page.waitForTimeout(300);
ok((await S()).st === 'off' && await page.locator('.leaflet-nav-pane path').count() === 0, 'fermer : le ניווט s’arrête et l’itinéraire disparaît');
// 5. destination loin de tout sentier
await go.click(); await page.waitForTimeout(300);
await page.evaluate(() => window.MDMap.fire('click', { latlng: L.latLng(33.2, 35.6) }));
s = await S();
ok(s.st === 'pickB' && !s.route && /אין שביל מסומן במרחק 3 ק״מ מהיעד/.test(s.msg), 'destination loin des sentiers : message clair, on peut toucher un autre point');
await page.evaluate(() => window.MDMap.fire('click', { latlng: L.latLng(32.9, 35.43) }));
s = await S();
ok(s.st === 'route' && s.msg === '', 'nouvelle destination : itinéraire calculé');
ok(!sent.length, 'la position n’est envoyée à aucun serveur');
await browser.close(); server.close();
if (errors.length) { console.error('\n' + errors.length + ' échec(s)\n' + errors.join('\n')); process.exit(1); }
console.log('\nTout est vert. (réseau d’essai, GPS simulé dans le navigateur : pas un vrai téléphone)');
