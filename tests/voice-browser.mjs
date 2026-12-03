// Contrôle à l'écran de la lecture à voix haute (comfort.js) : sur chaque page élève, le bouton 🔊 existe, ne cache aucune commande,
// et lit bien du texte dans la bonne langue. La voix du téléphone est remplacée par un faux moteur qui note ce qu'on lui demande de dire.
// Usage : CHROME=/chemin/chrome node tests/voice-browser.mjs [dossier-captures]
import { chromium } from 'playwright-core';
import http from 'node:http';
import { readFile, readdir, mkdir } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = new URL('../public/', import.meta.url).pathname, OUT = process.argv[2] || '';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const server = http.createServer(async (q, r) => { try { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const b = await readFile(join(ROOT, p)); r.writeHead(200, { 'content-type': MIME[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
const base = `http://127.0.0.1:${server.address().port}/`;
if (OUT) await mkdir(OUT, { recursive: true });

// pages réservées à l'équipe ou aperçus techniques : pas de bouton d'écoute
const NO_VOICE = ['admin.html', 'moderation.html', 'inbox.html', 'rtg-preview.html', 'rtg-sites-before.html'];
const pages = (await readdir(ROOT)).filter(f => f.endsWith('.html')).sort();
let fails = 0, n = 0;
const ok = (c, m) => { n++; if (!c) fails++; console.log((c ? '✅ ' : '❌ ') + m); };

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'he-IL', timezoneId: 'Asia/Jerusalem', hasTouch: true, isMobile: true, serviceWorkers: 'block' });
await ctx.addInitScript(() => {
  // faux moteur vocal : note les phrases, « parle » 3 s par phrase
  const said = []; let q = [], busy = false;
  const run = () => { if (busy || !q.length) return; busy = true; const u = q.shift(); setTimeout(() => { busy = false; u.onend && u.onend(); run(); }, 3000); };
  const fake = { pending: false, getVoices: () => [{ lang: 'he-IL', name: 'faux' }, { lang: 'fr-FR', name: 'faux' }, { lang: 'en-US', name: 'faux' }, { lang: 'ru-RU', name: 'faux' }],
    speak(u) { said.push({ text: u.text, lang: u.lang }); q.push(u); run(); }, cancel() { q = []; busy = false; }, addEventListener() {} };
  Object.defineProperty(fake, 'speaking', { get: () => busy || q.length > 0 });
  Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  window.__said = said;
});
const page = await ctx.newPage();
const errors = []; page.on('pageerror', e => errors.push(String(e.message || e)));

for (const f of pages) {
  errors.length = 0;
  await page.goto(base + f, { waitUntil: 'load' }).catch(() => {});
  await page.waitForTimeout(f === 'map.html' ? 2800 : 2300);
  const btn = page.locator('.cf-fab .cf-read');
  if (NO_VOICE.includes(f)) { ok(await btn.count() === 0, `${f} : page d'équipe, pas de bouton d'écoute`); continue; }
  const there = await btn.count() === 1 && await btn.isVisible();
  ok(there, `${f} : bouton 🔊 présent et visible`);
  if (!there) continue;
  // le bouton ne recouvre aucune commande fixe ; et tout en bas de la page, aucune commande ne reste coincée dessous
  const under = () => page.evaluate(() => {
    const b = document.querySelector('.cf-fab .cf-read'), r = b.getBoundingClientRect(), fab = b.closest('.cf-fab'), out = { fixed: [], any: [] };
    const scrolls = document.documentElement.scrollHeight > innerHeight + 4;
    const pinned = el => { if (!scrolls) return true; for (; el && el.nodeType === 1; el = el.parentNode) { const p = getComputedStyle(el).position; if (p === 'fixed' || p === 'sticky') return true; } return false; };
    for (const [x, y] of [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 6, r.top + 6], [r.right - 6, r.top + 6], [r.left + 6, r.bottom - 6], [r.right - 6, r.bottom - 6]]) {
      fab.style.visibility = 'hidden'; const el = document.elementFromPoint(x, y); fab.style.visibility = '';
      const c = el && el.closest('button, a[href], input, select, textarea, [role="button"], summary, label');
      if (!c || !c.getClientRects().length) continue;
      const name = (c.id ? '#' + c.id : c.tagName.toLowerCase() + '.' + String(c.className).split(' ')[0]) + ' « ' + (c.textContent || '').trim().slice(0, 20) + ' »';
      out.any.push(name); if (pinned(c)) out.fixed.push(name);
    }
    return { fixed: [...new Set(out.fixed)], any: [...new Set(out.any)] };
  });
  const top = await under();
  ok(!top.fixed.length, `${f} : le bouton 🔊 ne cache aucune commande fixe${top.fixed.length ? ' → ' + top.fixed.join(' ; ') : ''}`);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await page.waitForTimeout(700);
  const end = await under();
  ok(!end.any.length, `${f} : en bas de page, aucune commande ne reste sous le bouton 🔊${end.any.length ? ' → ' + end.any.join(' ; ') : ''}`);
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(200);
  // rien n'est posé par-dessus le bouton
  ok(await page.evaluate(() => { const r = document.querySelector('.cf-fab .cf-read').getBoundingClientRect(), el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!(el && el.closest('.cf-fab')); }), `${f} : le bouton 🔊 est au premier plan`);
  // appui : un vrai clic ; sur les vues 3D, le navigateur de test n'affiche que 3 images par seconde et le vrai clic n'aboutit pas à temps → clic direct
  const slow = await page.evaluate(() => new Promise(r => { const t0 = performance.now(); let k = 0; const fr = () => { k++; if (performance.now() - t0 > 500) r(k < 10); else requestAnimationFrame(fr); }; requestAnimationFrame(fr); setTimeout(() => r(true), 1500); }));
  const tap = () => slow ? btn.dispatchEvent('click') : btn.click({ timeout: 2500 }).catch(() => btn.dispatchEvent('click'));
  ok((await btn.getAttribute('aria-label') || '').length > 3, `${f} : le bouton 🔊 a un nom pour les lecteurs d'écran (« ${await btn.getAttribute('aria-label')} »)`);
  await page.evaluate(() => { window.__said.length = 0; });
  await tap(); await page.waitForTimeout(250);
  const said = await page.evaluate(() => window.__said.slice());
  const text = said.map(s => s.text).join(' ');
  ok(said.length >= 1 && text.replace(/\s/g, '').length >= 12, `${f} : un appui lit la page (${said.length} phrases, « ${text.slice(0, 60).replace(/\s+/g, ' ')}… »)`);
  ok(said.every(s => s.text.length <= 400), `${f} : phrases courtes (la plus longue : ${Math.max(0, ...said.map(s => s.text.length))} caractères)`);
  ok(said.every(s => /[֐-׿]/.test(s.text) ? s.lang === 'he-IL' : /[Ѐ-ӿ]/.test(s.text) ? s.lang === 'ru-RU' : true), `${f} : chaque phrase est dite avec la voix de sa langue`);
  ok(!/[\u{1F300}-\u{1FAFF}]/u.test(text), `${f} : pas d'émoji dans le texte lu`);
  ok((await btn.textContent()) === '⏹', `${f} : pendant la lecture, le bouton devient « arrêter »`);
  await tap(); await page.waitForTimeout(150);
  ok((await btn.textContent()) === '🔊', `${f} : un second appui arrête la lecture`);
  ok(!errors.length, `${f} : aucune erreur de script${errors.length ? ' → ' + errors[0].slice(0, 120) : ''}`);
  if (OUT && ['map.html', 'guide.html', 'rtg.html', 'world3d.html', 'index.html', 'history.html'].includes(f)) await page.screenshot({ path: `${OUT}/voix-${f.replace('.html', '')}.png` });
}

// ---------- la carte : une fiche ouverte est lue en entier, sans les menus ----------
{ const G = JSON.parse(await readFile(join(ROOT, 'graves/graves.json'), 'utf8')).places, M = JSON.parse(await readFile(join(ROOT, 'memorials/memorials.json'), 'utf8')).places;
  const g = G.find(p => p.h && p.h.k === 'h' && p.bio && p.bio.x), m = M.find(p => p.ins && p.wk && p.wk.x) || M.find(p => p.ins);
  await page.addInitScript(() => { try { localStorage.setItem('mdl_map_layers', JSON.stringify(['quiz', 'graves', 'memorials'])); } catch {} });
  const flat = s => s.replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, ' ').replace(/\s+/g, ' ').trim();
  for (const [key, p, must] of [['gr:' + g.id, g, [g.n.he, g.bio.x.slice(0, 40), g.h.he]], ['memorials:' + m.id, m, [m.n.he, m.ins.split('\n')[0].slice(0, 25)]]]) {
    await page.goto(base + 'map.html?mode=guided#p=' + encodeURIComponent(key)); await page.waitForSelector('#loading.gone');
    await page.waitForFunction(() => document.getElementById('sheetTitle')?.textContent, null, { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(900);
    await page.evaluate(() => { window.__said.length = 0; });
    await page.locator('.cf-fab .cf-read').click(); await page.waitForTimeout(250);
    const text = (await page.evaluate(() => window.__said.map(s => s.text))).join(' ').replace(/\s+/g, ' ');
    for (const s of must) ok(text.includes(flat(s)), `carte, fiche « ${p.n.he} » : la lecture contient « ${flat(s).slice(0, 40)} »`);
    ok(!/Waze|ניווט בגוגל/.test(text), `carte, fiche « ${p.n.he} » : les liens de navigation ne sont pas lus`);
    if (OUT) await page.screenshot({ path: `${OUT}/voix-fiche-${key.split(':')[0]}.png` });
    await page.locator('.cf-fab .cf-read').click();
  }
  // sans fiche : le résumé de l'écran, avec la prochaine hiloula
  await page.goto(base + 'map.html?mode=guided'); await page.waitForSelector('#loading.gone'); await page.waitForTimeout(1500);
  await page.evaluate(() => { window.__said.length = 0; });
  await page.locator('.cf-fab .cf-read').click(); await page.waitForTimeout(250);
  const sum = (await page.evaluate(() => window.__said.map(s => s.text))).join(' ');
  ok(/מפת הארץ/.test(sum) && /קברים/.test(sum) && /ההילולא הקרובה/.test(sum), `carte sans fiche : résumé lu (« ${sum.slice(0, 110)}… »)`);
}

await browser.close(); server.close();
console.log(`\n${n} contrôles de la lecture à voix haute, ${fails} échec(s)`);
process.exit(fails ? 1 : 0);
