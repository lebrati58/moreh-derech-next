// Robot de contrôle de la traduction : ouvre chaque page dans la langue choisie (fr par défaut) et
// liste les textes restés en hébreu à l'écran (texte, placeholder, title, aria-label…).
// Usage : node tests/i18n-browser.mjs [fr] [page1,page2,…] [--shots=dossier] [--json]
import { createServer } from 'node:http';
import { readFile, readdir, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';

const args = process.argv.slice(2);
const lang = /^(fr|en|ru)$/.test(args[0] || '') ? args.shift() : 'fr';
const only = args[0] && !args[0].startsWith('--') ? args[0].split(',') : null;
const shots = (args.find((a) => a.startsWith('--shots=')) || '').slice(8);
const asJson = args.includes('--json');
const todo = args.includes('--todo'); // écrit tmp/i18n-todo/<page>.json avec les textes restants (nombres → {0}, {1}…)
const ROOT = new URL('../public/', import.meta.url).pathname;
const exe = [process.env.CHROME, '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', '/opt/pw-browsers/chromium/chrome-linux64/chrome', '/usr/bin/google-chrome'].find((p) => p && existsSync(p));
if (!exe) { console.error('Aucun navigateur trouvé (CHROME=…)'); process.exit(2); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const server = createServer(async (req, res) => {
  if (req.method === 'POST') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end('{}'); }
  const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  try { const body = await readFile(join(ROOT, p)); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;
if (shots) await mkdir(shots, { recursive: true });
const pages = (await readdir(ROOT)).filter((f) => f.endsWith('.html')).map((f) => f.replace(/\.html$/, '')).filter((p) => !only || only.includes(p)).sort();
const browser = await chromium.launch({ executablePath: exe });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'fr-FR', timezoneId: 'Asia/Jerusalem' });
await ctx.addInitScript((l) => { try { localStorage.setItem('mdl_mode_lang', l); localStorage.setItem('mdl_onboarded_v3', '1'); localStorage.setItem('mdl_map_groups', JSON.stringify(['study', 'books', 'heritage', 'nature', 'leisure', 'field'])); } catch {} }, lang);
await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
const report = {};
for (const p of pages) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  try { await page.goto(`${base}${p}.html`, { waitUntil: 'domcontentloaded', timeout: 20000 }); await page.waitForTimeout(2500); }
  catch (e) { errors.push('goto: ' + e.message.slice(0, 80)); }
  const left = await page.evaluate(() => {
    const HEB = /[֐-׿]/, out = new Set();
    const skip = (el) => { for (let n = el; n && n.nodeType === 1; n = n.parentNode) { if (/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(n.nodeName) || n.hasAttribute('data-i18n-skip')) return true; } return false; };
    const w = document.createTreeWalker(document.documentElement, 1 | 4);
    for (let n = w.currentNode; n; n = w.nextNode()) {
      if (n.nodeType === 3) { if (HEB.test(n.nodeValue) && !skip(n.parentNode)) out.add(n.nodeValue.replace(/\s+/g, ' ').trim()); }
      else if (!skip(n)) for (const a of ['placeholder', 'title', 'aria-label', 'alt']) { const v = n.getAttribute && n.getAttribute(a); if (v && HEB.test(v)) out.add(v.trim()); }
    }
    return [...out];
  });
  report[p] = { left, errors };
  if (shots) await page.screenshot({ path: join(shots, `${p}.png`) });
  await page.close();
}
await browser.close(); server.close();
if (todo) {
  const { writeFile } = await import('node:fs/promises');
  await mkdir('tmp/i18n-todo', { recursive: true });
  for (const [p, r] of Object.entries(report)) {
    const set = new Set();
    for (const s of r.left) { let i = 0; set.add(s.replace(/\d+(?:[.,]\d+)?/g, () => `{${i++}}`)); }
    await writeFile(`tmp/i18n-todo/${p}.json`, JSON.stringify([...set], null, 1));
  }
}
if (asJson) console.log(JSON.stringify(report, null, 1));
else for (const [p, r] of Object.entries(report)) {
  console.log(`${String(r.left.length).padStart(4)} en hébreu · ${p}${r.errors.length ? '  ⚠ ' + r.errors[0] : ''}`);
  if (only) r.left.slice(0, 60).forEach((s) => console.log('      ' + s.slice(0, 110)));
}
