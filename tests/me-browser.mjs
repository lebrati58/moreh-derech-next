// 📍 « המיקום שלי » de la carte, téléphone simulé 390 px, GPS simulé par le navigateur (pas un vrai GPS).
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
const ROOT = new URL('../public/', import.meta.url).pathname;
const OUT = process.argv[2] || 'screens-me';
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
const sent = [];
async function open(grant) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'he-IL', serviceWorkers: 'block',
    permissions: grant ? ['geolocation'] : [], geolocation: { latitude: 31.7767, longitude: 35.2345, accuracy: 12 } });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('request', r => { if (/31\.776|35\.234/.test(r.url() + (r.postData() || ''))) sent.push(r.url()); });
  await page.route(/arcgisonline|openstreetmap|googleapis/, r => r.abort());
  await page.goto(base + 'map.html?mode=guided'); await page.waitForFunction(() => window.MDMap && window.MDMap._loaded);
  await page.waitForTimeout(500);
  return { ctx, page };
}
{
  const { ctx, page } = await open(true);
  const b = page.locator('#meBtn');
  ok(await b.isVisible() && (await b.getAttribute('aria-label')) === 'המיקום שלי', 'bouton 📍 « המיקום שלי » visible');
  const bb = await b.boundingBox(), sb = await page.locator('#baseBtn').boundingBox();
  ok(bb && sb && Math.abs(bb.y - sb.y) < 2 && bb.x + bb.width <= sb.x, 'à côté du bouton 🛰️, sans le recouvrir');
  const top = await page.evaluate(() => { const r = document.getElementById('meBtn').getBoundingClientRect(); const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e && e.id; });
  ok(top === 'meBtn', 'rien ne recouvre le bouton');
  await b.click(); await page.waitForFunction(() => window.MDMe().st === 'follow', null, { timeout: 8000 });
  await page.waitForTimeout(900);
  let s = await page.evaluate(() => ({ me: window.MDMe(), c: window.MDMap.getCenter(), z: window.MDMap.getZoom() }));
  ok(s.me.dot && Math.abs(s.me.pos.lat - 31.7767) < 1e-6, 'point bleu à la position du téléphone');
  ok(Math.abs(s.c.lat - 31.7767) < 0.002 && Math.abs(s.c.lng - 35.2345) < 0.002 && s.z >= 15, 'la carte se centre sur moi, zoom ≥ 15');
  await page.screenshot({ path: `${OUT}/me-suivi.png` });
  await ctx.setGeolocation({ latitude: 31.7800, longitude: 35.2300, accuracy: 10 });
  await page.waitForFunction(() => Math.abs(window.MDMe().pos.lat - 31.78) < 1e-6, null, { timeout: 8000 }); await page.waitForTimeout(700);
  s = await page.evaluate(() => ({ c: window.MDMap.getCenter() }));
  ok(Math.abs(s.c.lat - 31.78) < 0.002, 'je bouge : le point et la carte suivent');
  // on fait glisser la carte : elle ne suit plus
  await page.mouse.move(200, 500); await page.mouse.down(); await page.mouse.move(120, 420, { steps: 6 }); await page.mouse.up();
  ok(await page.evaluate(() => window.MDMe().st) === 'free', 'je déplace la carte : elle ne me suit plus (le point reste)');
  await b.click(); await page.waitForTimeout(700);
  ok(await page.evaluate(() => window.MDMe().st) === 'follow', 'nouvel appui : la carte revient sur moi et me suit');
  await b.click();
  s = await page.evaluate(() => window.MDMe());
  ok(s.st === 'off' && !s.dot, 'appui quand elle suit : GPS arrêté, point retiré');
  ok(!sent.length, 'la position n’est envoyée à aucun serveur');
  await ctx.close();
}
{
  const { ctx, page } = await open(false);
  await page.click('#meBtn'); await page.waitForFunction(() => !document.getElementById('meMsg').hidden, null, { timeout: 8000 }).catch(() => {});
  const msg = await page.locator('#meMsg').innerText().catch(() => '');
  ok(/הרשאה/.test(msg) && await page.evaluate(() => window.MDMe().st) === 'off', `sans autorisation : message clair (« ${msg} »)`);
  await page.screenshot({ path: `${OUT}/me-refus.png` });
  await ctx.close();
}
await browser.close(); server.close();
if (errors.length) { console.error('\n' + errors.length + ' échec(s)\n' + errors.join('\n')); process.exit(1); }
console.log('\nTout est vert. (GPS simulé dans le navigateur : pas un vrai téléphone)');
