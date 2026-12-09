// Calque 🥾 שבילים מסומנים de la carte, sur téléphone simulé 390 px.
// Données : public/trails/trails.json (robot trails.yml) s'il existe, sinon (ou avec TRAILS_FIXTURE=1) des SENTIERS D'ESSAI fabriqués ici :
// ce passage vérifie alors l'interface, pas les données. Le fond de carte n'est pas joint.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
import { encode } from '../tools/trails-model.mjs';
const ROOT = new URL('../public/', import.meta.url).pathname;
const OUT = process.argv[2] || 'screens-trails';
const exe = process.env.CHROME || '/opt/pw-browsers/chromium';
const REAL = existsSync(join(ROOT, 'trails/trails.json')) && process.env.TRAILS_FIXTURE !== '1';
const line = (la, lo, dla, dlo, n = 12) => Array.from({ length: n }, (_, i) => [la + dla * i / (n - 1), lo + dlo * i / (n - 1) + (i % 2) * 0.0008]);
const FIX = { title: 'שבילים מסומנים', fixture: true, verified: false, generated: '2026-12-08', colors: {}, trails: [
  { id: 11, c: 'red', n: 'שביל נחל שורק', km: 6.1, l: [encode(line(31.76, 35.10, 0.03, 0.03))] },
  { id: 12, c: 'blue', n: '', km: 4.2, l: [encode(line(31.80, 35.05, -0.02, 0.05))] },
  { id: 13, c: 'black', n: 'שביל עין כרם', km: 3.0, l: [encode(line(31.74, 35.15, 0.02, -0.04))] },
  { id: 14, c: 'green', n: '', km: 2.5, l: [encode(line(31.72, 35.02, 0.01, 0.04))] },
  { id: 99, c: 'int', n: 'שביל ישראל', km: 30.4, l: [encode(line(31.70, 35.00, 0.12, 0.08, 30))] },
] };
for (const t of FIX.trails) { const c = FIX.colors[t.c] ||= { n: 0, km: 0 }; c.n++; c.km += t.km; }
const DATA = REAL ? JSON.parse(await readFile(join(ROOT, 'trails/trails.json'), 'utf8')) : FIX;
console.log(REAL ? `données : public/trails/trails.json (${DATA.generated}, ${DATA.trails.length} sentiers)` : '⚠️  données : SENTIERS D’ESSAI — ce passage vérifie l’interface, pas les données');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  if (req.method === 'POST') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(/access_/.test(req.url) ? '{"required":false,"ok":false}' : '{"documents":[],"routes":[]}'); }
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  if (!REAL && path === 'trails/trails.json') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify(FIX)); }
  try { const body = await readFile(join(ROOT, path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: exe });
const errors = [];
const ok = (c, m) => { if (!c) { errors.push(m); console.log('❌', m); } else console.log('✅', m); };
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'he-IL', serviceWorkers: 'block' });
await ctx.addInitScript(() => { try { localStorage.setItem('mdl_map_groups', JSON.stringify(['study', 'books', 'heritage', 'nature', 'leisure', 'field'])); } catch {} }); // tests : tous les groupes de calques dépliés
const page = await ctx.newPage();
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
await page.route(/arcgisonline|openstreetmap|googleapis/, r => r.abort());
await page.goto(base + 'map.html?mode=guided'); await page.waitForFunction(() => window.MDMap && window.MDMap._loaded);
const btn = page.locator('#layers [data-layer="trails"]');
ok(await btn.count() === 1 && /🥾/.test(await btn.innerText()) && /שבילים/.test(await btn.innerText()), 'bouton « 🥾 שבילים » dans la barre des calques');
await btn.click(); await page.waitForFunction(() => window.MDTrails().ready, null, { timeout: 30000 });
ok((await btn.getAttribute('aria-pressed')) === 'true', 'le calque s’allume');
await page.waitForTimeout(300);
ok(await page.locator('.leaflet-trails-pane canvas').count() >= 1 && await page.evaluate(() => window.MDTrails().shown), 'sentiers dessinés (canvas)');
const n = DATA.trails.length;
ok(new RegExp('🥾 ' + n + ' שבילים').test(await page.locator('#countPill').innerText()), `compteur : ${n} שבילים`);
await page.waitForTimeout(400);
ok(await page.locator('#trailsBar').isVisible() && await page.locator('#trailsBar .rain-key').count() === Object.keys(DATA.colors).length + 1, 'légende : une couleur par marquage présent + « לא מידע בדוק »');
const leg = await page.locator('#trailsBar').innerText();
ok(!/[A-Za-z]/.test(leg.replace('OpenStreetMap', '')), 'légende en hébreu');
ok(await page.evaluate(() => document.documentElement.scrollWidth <= 390), 'pas de débordement à 390 px');
await page.screenshot({ path: `${OUT}/trails-calque.png` });
// toucher un sentier : on va au milieu de son tracé, puis on touche le point
const pick = DATA.trails.find(t => t.c === 'red' && t.n) || DATA.trails[0];
const xy = await page.evaluate(async t => {
  const dec = a => { const o = []; let y = 0, x = 0; for (let i = 0; i + 1 < a.length; i += 2) { y += a[i]; x += a[i + 1]; o.push([y / 1e5, x / 1e5]); } return o; };
  const pts = dec(t.l[0]), i = Math.floor(pts.length / 2), a = pts[i], b = pts[i + 1] || pts[i - 1], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  window.MDMap.setView(mid, 15, { animate: false }); await new Promise(r => setTimeout(r, 400));
  const p = window.MDMap.latLngToContainerPoint(mid), r = document.getElementById('map').getBoundingClientRect(); return { x: r.left + p.x, y: r.top + p.y };
}, pick);
await page.mouse.click(xy.x, xy.y); await page.waitForFunction(() => window.MDTrails().sel, null, { timeout: 5000 }).catch(() => {});
const title = await page.locator('#sheetTitle').innerText().catch(() => '');
ok(await page.evaluate(() => window.MDTrails().sel), 'toucher un sentier : il est surligné en jaune');
// plusieurs sentiers peuvent passer au même endroit : on vérifie que la fiche ouverte correspond au sentier du lien
const hid = +((/^#p=trail(?:%3A|:)(\d+)$/.exec(await page.evaluate(() => location.hash)) || [])[1]), opened = DATA.trails.find(t => t.id === hid);
ok(!!opened, 'adresse du sentier dans le lien');
const HEC = { red: 'אדום', blue: 'כחול', green: 'ירוק', black: 'שחור', orange: 'כתום', purple: 'סגול', yellow: 'צהוב' };
const want = opened ? (opened.n || (opened.c === 'int' ? 'שביל ישראל' : opened.c === 'other' ? 'שביל מסומן' : 'שביל מסומן ' + HEC[opened.c])) : '?';
ok(title === want, `fiche du sentier touché : « ${title} »${opened && opened.id !== pick.id ? ' (un autre sentier passe au même endroit)' : ''}`);
const body = await page.locator('#sheetBody').innerText();
ok(/לא מידע בדוק/.test(body) && /OpenStreetMap/.test(body) && /צבע הסימון/.test(body), 'fiche : couleur, « לא מידע בדוק », source OpenStreetMap');
ok(!/[A-Za-z]/.test(((await page.locator('#sheetHead').innerText()) + body).replace(/OpenStreetMap|ODbL/g, '')), 'fiche en hébreu seulement');
await page.waitForTimeout(700); await page.screenshot({ path: `${OUT}/trails-fiche.png` });
// lien direct
const p2 = await ctx.newPage(); p2.on('pageerror', e => errors.push('pageerror: ' + e.message));
await p2.route(/arcgisonline|openstreetmap|googleapis/, r => r.abort());
await p2.goto(base + 'map.html?mode=guided#p=trail:' + hid);
await p2.waitForFunction(() => document.getElementById('sheetTitle') && window.MDTrails && window.MDTrails().sel, null, { timeout: 30000 }).catch(() => {});
ok((await p2.locator('#layers [data-layer="trails"]').getAttribute('aria-pressed')) === 'true' && (await p2.locator('#sheetTitle').innerText().catch(() => '')) === want, 'lien direct : le calque s’allume et la fiche du sentier s’ouvre');
await p2.close();
// éteindre
await page.locator('#closeSheet').click().catch(() => {});
await btn.click(); await page.waitForTimeout(300);
ok(!(await page.evaluate(() => window.MDTrails().shown)) && await page.locator('#trailsBar').isHidden() && !(await page.evaluate(() => window.MDTrails().sel)), 'calque éteint : sentiers et légende retirés');
await browser.close(); server.close();
if (errors.length) { console.error('\n' + errors.length + ' échec(s)\n' + errors.join('\n')); process.exit(1); }
console.log('\nTout est vert.' + (REAL ? '' : ' (sentiers d’essai : navigateur, téléphone simulé, pas un vrai téléphone)'));
