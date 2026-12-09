// Contrôle « à l'écran » du calque 💧 « לאן זורם הגשם » de la carte (téléphone simulé 390 px, puis ordinateur).
//   - le bouton allume le calque : zones colorées, ligne de partage des eaux, légende ;
//   - toucher un point dessine le trajet de la goutte et ouvre la fiche (arrivée, longueur, נחלים, mention « modèle calculé ») ;
//   - les gouttes de contrôle arrivent à la bonne mer (les sentinelles de tools/audit-rules.json) ;
//   - un lien direct rouvre le même trajet ; hors de la zone, rien ; calque éteint, tout disparaît ;
//   - une seule langue à l'écran, aucun débordement à 390 px, aucune erreur JavaScript.
// Données : public/rain/rain.json (construit par le robot rain.yml). S'il n'existe pas encore, ou avec RAIN_FIXTURE=1, le contrôle tourne sur un
// RELIEF D'ESSAI fabriqué (tests/rain-fixture.mjs) et le dit : il vérifie alors l'interface, pas le modèle.
// Usage : node tests/map-rain-browser.mjs [dossier-captures]     (CHROME=/chemin/vers/chrome si besoin)
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
import { RULES } from '../tools/audit-map.mjs';
import { openRain, dropAt } from '../public/rain/rain-core.js';

const ROOT = new URL('../public/', import.meta.url).pathname;
const OUT = process.argv[2] || '';
const exe = [process.env.CHROME, '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', '/opt/pw-browsers/chromium/chrome-linux64/chrome', '/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium'].find(p => p && existsSync(p));
if (!exe) { console.error('Aucun navigateur trouvé (définir CHROME=…)'); process.exit(2); }
const REAL = existsSync(join(ROOT, 'rain/rain.json')) && process.env.RAIN_FIXTURE !== '1';
const DATA = REAL ? JSON.parse(await readFile(join(ROOT, 'rain/rain.json'), 'utf8')) : (await import('./rain-fixture.mjs')).syntheticRain();
console.log(REAL ? `données : public/rain/rain.json (${DATA.generated})` : '⚠️  données : RELIEF D’ESSAI fabriqué — ce passage vérifie l’interface, pas le modèle');
const R = openRain(DATA), END = { M: 'אל הים התיכון', D: 'אל ים המלח', R: 'אל ים סוף', X: 'יוצא מגבולות המפה' };
// gouttes de contrôle : les sentinelles du robot (vraies données), ou les points du relief d'essai
const F = DATA.fixture;
const DROPS = REAL ? RULES.rain.sentinels.filter(s => ['תל אביב (כיכר רבין)', 'יריחו', 'עין גדי', 'אילת', 'טבריה (הכנרת)'].includes(s.name))
  : [{ name: 'ouest', lat: F.west[0], lon: F.west[1], to: 'M' }, { name: 'est', lat: F.east[0], lon: F.east[1], to: 'D' }, { name: 'sud', lat: F.south[0], lon: F.south[1], to: 'R' }, { name: 'lac', lat: F.kinneret[0], lon: F.kinneret[1], to: 'D', via: 'ירדן' }, { name: 'sortie', lat: F.negev[0], lon: F.negev[1], to: 'X' }];
const OUTSIDE = REAL ? { name: 'en mer, au large de חיפה', lat: 32.9, lon: 34.6 } : { name: 'hors zone', lat: F.outside[0], lon: F.outside[1] };

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  if (req.method === 'POST') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(/community/.test(req.url) ? '{"documents":[],"routes":[]}' : '{"required":false,"ok":false}'); }
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  if (!REAL && path === 'rain/rain.json') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify(DATA)); }
  try { const body = await readFile(join(ROOT, path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;
if (OUT) await mkdir(OUT, { recursive: true });

// un navigateur par taille d'écran : en mode « single-process », Chromium ne survit pas à la fermeture d'un contexte
// (ces options ne servent que dans l'environnement de travail, où le navigateur tourne en administrateur ; le robot GitHub lance Chrome normalement)
const launch = () => chromium.launch({ executablePath: exe, args: process.getuid?.() === 0 ? ['--no-sandbox', '--no-zygote', '--single-process', '--disable-gpu'] : [] });
let browser = await launch();
const errors = []; let n = 0;
const ok = (cond, msg) => { n++; if (!cond) { errors.push('ASSERT: ' + msg); console.log('❌', msg); } else console.log('✅', msg); };
// Une seule langue à l'écran : seuls sont tolérés les noms de bases de données et de licences exigés par l'attribution.
const LATIN_OK = /^(OpenStreetMap|ODbL|SRTM|USGS|ETOPO|NOAA|Mapzen|Leaflet|Wikidata)$/;
const latinIn = t => [...new Set((t.match(/[A-Za-z]{2,}/g) || []).filter(w => !LATIN_OK.test(w)))];

async function open(viewport, mobile) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript(() => { try { localStorage.setItem('mdl_map_groups', JSON.stringify(['study', 'books', 'heritage', 'nature', 'leisure', 'field'])); } catch {} }); // tests : tous les groupes de calques dépliés
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/cartocdn|openstreetmap|ERR_|net::|Failed to load resource/i.test(m.text())) errors.push('console: ' + m.text()); });
  await page.route(/openstreetmap\.org|cartocdn|arcgisonline|google/, r => r.abort());
  return { ctx, page };
}
const shot = (page, name) => (OUT ? page.screenshot({ path: `${OUT}/${name}.png` }) : null);
const state = page => page.evaluate(() => window.MDRain());
const title = page => page.locator('#sheetTitle').innerText().catch(() => '');
// toucher le point (lat, lon) : on le place au milieu de la partie libre de la carte, puis on touche l'écran à cet endroit
async function tapAt(page, lat, lon, zoom = 11) {
  const pt = await page.evaluate(([la, lo, z]) => { const m = window.MDMap; m.setView([la, lo], z, { animate: false }); const top = document.getElementById('top').getBoundingClientRect().bottom, h = innerHeight;
    m.panBy([0, -((top + (h - top) * 0.4) - h / 2)], { animate: false }); const p = m.latLngToContainerPoint([la, lo]), r = m.getContainer().getBoundingClientRect(); return { x: r.left + p.x, y: r.top + p.y }; }, [lat, lon, zoom]);
  await page.waitForTimeout(150);
  if (await page.evaluate(() => 'ontouchstart' in window)) await page.touchscreen.tap(pt.x, pt.y); else await page.mouse.click(pt.x, pt.y);
}
const closeSheet = async page => { await page.evaluate(() => { document.getElementById('closeSheet')?.click(); }); await page.waitForTimeout(250); };

// ---------- téléphone ----------
{ const { ctx, page } = await open({ width: 390, height: 844 }, true);
  await page.goto(base + 'map.html?mode=guided');
  await page.waitForSelector('#loading.gone'); await page.waitForTimeout(500);
  const btn = page.locator('#layers [data-layer="rain"]');
  ok(await btn.count() === 1, 'barre des calques : bouton 💧');
  ok(/^💧 לאן זורם הגשם$/.test((await btn.innerText()).trim()), `bouton en hébreu (« ${(await btn.innerText()).trim()} »)`);
  ok(await btn.getAttribute('aria-pressed') === 'false' && !(await state(page)).ready, 'calque éteint au départ : rien n’est chargé');
  await page.click('#layers [data-layer="quiz"]');   // on retire les épingles des סיורים pour toucher la carte nue
  await tapAt(page, DROPS[0].lat, DROPS[0].lon);
  await page.waitForTimeout(400);
  ok(!(await state(page)).path && !(await page.locator('#sheet.peek, #sheet.full').count()), 'calque éteint : toucher la carte ne dessine aucun trajet');

  await btn.scrollIntoViewIfNeeded(); await btn.click();
  try { await page.waitForFunction(() => window.MDRain().ready, null, { timeout: 20000 }); } catch {}
  const st = await state(page);
  ok(st.ready && !st.failed, 'le calque s’allume : modèle chargé');
  ok(await btn.getAttribute('aria-pressed') === 'true', 'bouton enfoncé');
  const img = page.locator('.leaflet-rain-pane img');
  ok(await img.count() === 1 && await img.evaluate((e, g) => e.naturalWidth === g.cols && e.naturalHeight === g.rows, DATA.grid), `zones colorées : une image de ${DATA.grid.cols} × ${DATA.grid.rows} cases posée sur la carte`);
  // la couleur de l'image, à l'endroit d'une goutte de contrôle, est bien celle de sa mer d'arrivée
  { const want = { M: [79, 157, 255], D: [255, 184, 77], R: [255, 111, 145], X: [170, 179, 204] };
    for (const d of DROPS) { const got = await img.evaluate((e, [la, lo, g]) => { const c = document.createElement('canvas'); c.width = e.naturalWidth; c.height = e.naturalHeight; const x = c.getContext('2d'); x.drawImage(e, 0, 0);
      const my = v => Math.log(Math.tan(Math.PI / 4 + v * Math.PI / 360)), y = Math.floor((my(g.n) - my(la)) / (my(g.n) - my(g.s)) * g.rows), col = Math.floor((lo - g.w) / (g.e - g.w) * g.cols); return [...x.getImageData(col, y, 1, 1).data]; }, [d.lat, d.lon, DATA.grid]);
      ok(got[3] === 255 && got.slice(0, 3).every((v, k) => Math.abs(v - want[d.to][k]) <= 2), `zone colorée à ${d.name} : couleur de « ${END[d.to]} »`); } }
  const lines = await page.locator('.leaflet-rain-pane svg path').count();
  ok(lines === (DATA.divide || []).length * 2 && lines >= 2, `ligne de partage des eaux tracée (${(DATA.divide || []).length} tronçon(s))`);
  ok(await page.locator('#rainBar').isVisible() && await page.locator('#rainBar .rain-key').count() === 5, 'légende : quatre arrivées + la ligne de partage des eaux');
  const leg = await page.locator('#rainBar').innerText();
  ok(['הים התיכון', 'ים המלח', 'ים סוף', 'יוצא מגבולות המפה', 'קו פרשת המים'].every(t => leg.includes(t)) && !latinIn(leg).length, 'légende en hébreu seulement');
  ok((await page.locator('#countPill').innerText()).includes('נגעו בנקודה במפה'), 'le compteur invite à toucher la carte');
  ok(/SRTM/.test(await page.locator('.leaflet-control-attribution').innerText()), 'crédit du relief affiché sur la carte');
  await page.evaluate(() => window.MDMap.fitBounds([[29.45, 34.25], [33.35, 35.9]], { animate: false, paddingTopLeft: [12, document.getElementById('top').offsetHeight + 12], paddingBottomRight: [12, 56] }));
  await page.waitForTimeout(500); await shot(page, 'rain-calque');

  // toucher un point : trajet + fiche
  for (const d of DROPS) {
    const want = dropAt(R, d.lat, d.lon);
    await tapAt(page, d.lat, d.lon);
    try { await page.waitForFunction(() => { const p = window.MDRain().path; return p && p.done; }, null, { timeout: 8000 }); } catch {}
    const got = await title(page), s = await state(page), body = await page.locator('#sheet').innerText();
    ok(got === END[d.to], `${d.name} : la fiche annonce « ${END[d.to]} » (lu : « ${got} »)`);
    ok(s.path && s.path.done && s.path.n >= 2 && Math.abs(s.path.n - want.cells.length) <= 3, `${d.name} : trajet dessiné jusqu'au bout (${s.path?.n} cases, ${Math.round(want.km)} km)`);
    ok(await page.locator('.leaflet-overlay-pane path[stroke="#3fd0ff"]').count() === 1 && await page.locator('.rain-end').count() === 1, `${d.name} : une ligne bleue et un repère d'arrivée sur la carte`);
    if (d.via) ok(new RegExp(d.via).test(body), `${d.name} : la fiche nomme le ${d.via}`);
    if (want.names.length) ok(body.includes(want.names[0]), `${d.name} : la fiche nomme les נחלים du trajet (${want.names.slice(0, 4).join(' ← ')}${want.names.length > 4 ? ' …' : ''})`);
    ok(/אורך המסלול: (כ-\d+ ק״מ|פחות מקילומטר)/.test(body), `${d.name} : longueur approximative affichée`);
    ok(/^#p=rain(%3A|:)/.test(await page.evaluate(() => location.hash)), `${d.name} : adresse du trajet dans le lien`);
  }
  // la fiche du dernier trajet, en entier
  { const d = DROPS[0]; await tapAt(page, d.lat, d.lon);
    try { await page.waitForFunction(() => { const p = window.MDRain().path; return p && p.done; }, null, { timeout: 8000 }); } catch {}
    ok(await page.locator('#sheet.peek').count() === 1, 'fiche réduite : le trajet reste visible sur la carte');
    await page.waitForTimeout(700); await shot(page, 'rain-trajet');
    const link = await page.evaluate(() => location.href);
    await page.click('#grab'); await page.waitForTimeout(450);
    const txt = await page.evaluate(() => { const s = document.getElementById('sheet').cloneNode(true); s.querySelectorAll('bdi').forEach(e => e.remove()); return s.innerText; });
    ok(txt.includes('מודל מחושב') && txt.includes('לא מידע בדוק'), 'fiche : « מודל מחושב – לא מידע בדוק »');
    ok(/לאן.{0,30}ולא.{0,10}כמה/.test(txt.replace(/\s+/g, ' ')) && txt.includes('יבשים כמעט כל השנה'), 'fiche : la direction, pas la quantité d’eau (נחלים à sec presque toute l’année)');
    ok(txt.includes('SRTM') && txt.includes('OpenStreetMap') && txt.includes('USGS') && txt.includes('ODbL'), 'fiche : sources et attribution (SRTM / USGS, OpenStreetMap / ODbL)');
    ok(!latinIn(txt).length, 'fiche en hébreu seulement' + (latinIn(txt).length ? ' — mots latins : ' + latinIn(txt).slice(0, 6).join(', ') : ''));
    ok(!/[؀-ۿ]/.test(txt), 'pas de texte arabe dans la fiche');
    ok(REAL ? !txt.includes('נתוני ניסוי') : txt.includes('נתוני ניסוי'), REAL ? 'vraies données : pas de bandeau « נתוני ניסוי »' : 'relief d’essai : la fiche l’annonce (« נתוני ניסוי »)');
    const over = await page.evaluate(() => { const out = []; const W = innerWidth; if (document.documentElement.scrollWidth > W + 1) out.push('page ' + document.documentElement.scrollWidth);
      const b = document.getElementById('sheetBody'); if (b.scrollWidth > b.clientWidth + 1) out.push('fiche ' + b.scrollWidth + ' > ' + b.clientWidth);
      document.querySelectorAll('#sheet *').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.right > W + 1 || r.left < -1)) out.push(e.tagName + '.' + e.className + ' ' + Math.round(r.left) + '–' + Math.round(r.right)); }); return out.slice(0, 5); });
    ok(!over.length, 'aucun débordement à 390 px' + (over.length ? ' — ' + over.join(' | ') : ''));
    await shot(page, 'rain-fiche');
    // lien direct, dans un navigateur neuf : le calque s'allume et le même trajet s'ouvre
    const p2 = await ctx.newPage(); p2.on('pageerror', e => errors.push('pageerror: ' + e.message)); await p2.route(/openstreetmap\.org|cartocdn|arcgisonline|google/, r => r.abort());
    await p2.addInitScript(() => { try { if (!sessionStorage.getItem('x')) { localStorage.removeItem('mdl_map_layers'); sessionStorage.setItem('x', '1'); } } catch {} });
    await p2.goto(link); await p2.waitForSelector('#loading.gone');
    try { await p2.waitForFunction(t => (document.getElementById('sheetTitle')?.textContent || '') === t, END[d.to], { timeout: 15000 }); } catch {}
    ok(await title(p2) === END[d.to] && await p2.locator('#layers [data-layer="rain"]').getAttribute('aria-pressed') === 'true', 'lien direct : le calque s’allume et le même trajet s’ouvre');
    await p2.close(); }
  await closeSheet(page);
  ok(!(await state(page)).path && await page.locator('.rain-end').count() === 0, 'fiche fermée : le trajet est effacé');

  // hors de la zone couverte : rien
  await tapAt(page, OUTSIDE.lat, OUTSIDE.lon, 10); await page.waitForTimeout(400);
  ok(!(await state(page)).path && !(await page.locator('#sheet.peek, #sheet.full').count()), `hors zone (${OUTSIDE.name}) : aucun trajet, aucune fiche`);

  // calque éteint : tout disparaît
  await tapAt(page, DROPS[1].lat, DROPS[1].lon);
  try { await page.waitForFunction(() => !!window.MDRain().path, null, { timeout: 5000 }); } catch {}
  await btn.scrollIntoViewIfNeeded(); await btn.click(); await page.waitForTimeout(400);
  const off = await state(page);
  ok(!off.on && !off.path && await page.locator('.leaflet-rain-pane img').count() === 0 && !(await page.locator('#rainBar').isVisible()) && !(await page.locator('#sheet.peek, #sheet.full').count()), 'calque éteint : zones, trajet, légende et fiche disparaissent');
  await page.click('#layers [data-layer="quiz"]'); await page.waitForTimeout(300);
  ok(/סיורים/.test(await page.locator('#countPill').innerText()), 'les autres calques ne sont pas touchés (חידונים se rallume)');
  await browser.close(); }

// ---------- ordinateur ----------
{ browser = await launch(); const { ctx, page } = await open({ width: 1280, height: 800 }, false);
  await page.goto(base + 'map.html?mode=guided&layers=rain');
  await page.waitForSelector('#loading.gone');
  try { await page.waitForFunction(() => window.MDRain().ready, null, { timeout: 20000 }); } catch {}
  await page.click('#layers [data-layer="quiz"]');
  const d = DROPS[DROPS.length - 2] || DROPS[0];
  await tapAt(page, d.lat, d.lon, 10);
  try { await page.waitForFunction(() => { const p = window.MDRain().path; return p && p.done; }, null, { timeout: 8000 }); } catch {}
  ok(await title(page) === END[d.to] && (await state(page)).path?.done, `ordinateur : ${d.name} → « ${END[d.to]} », trajet dessiné`);
  ok(await page.evaluate(() => !document.body.classList.contains('sheet-full')), 'ordinateur : la carte n’est pas assombrie, le trajet reste visible');
  await page.waitForTimeout(700); await shot(page, 'rain-ordinateur');
  await browser.close(); }

server.close();
const fails = errors.filter(e => e.startsWith('ASSERT')), js = errors.filter(e => !e.startsWith('ASSERT'));
ok(!js.length, 'aucune erreur JavaScript' + (js.length ? ' — ' + js.slice(0, 3).join(' | ') : ''));
console.log(`\n${n} contrôles à l'écran (${REAL ? 'vraies données du robot' : 'RELIEF D’ESSAI'}), ${fails.length + (js.length ? 1 : 0)} échec(s) — navigateur, téléphone simulé : pas un vrai téléphone`);
process.exit(errors.length ? 1 : 0);
