// Robot de contrôle « à l'écran » des calques de la carte : קברים, מוזיאונים, רחצה, עגלות קפה.
// Ouvre la vraie carte dans un navigateur (téléphone simulé) et vérifie ce que l'élève voit :
//   - chaque calque s'allume, et le compteur affiche exactement le nombre de lieux du fichier de données ;
//   - les filtres (religion, type) retirent bien le bon nombre de lieux ;
//   - des fiches s'ouvrent (une au hasard, une en Judée-Samarie, une sentinelle) avec le bon titre ;
//   - une seule langue à l'écran : aucun mot latin ni arabe dans les fiches (hors noms de marques et liens) ;
//   - le bouton 🕯️ « ההילולא הקרובה » ouvre une tombe qui a bien une date ;
//   - aucune erreur JavaScript.
// Usage : node tests/map-layers-browser.mjs [dossier-captures]     (CHROME=/chemin/vers/chrome si besoin)
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
import { region } from '../tools/geo-zone.mjs';

const ROOT = new URL('../public/', import.meta.url).pathname;
const OUT = process.argv[2] || '';
const exe = [process.env.CHROME, '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', '/opt/pw-browsers/chromium/chrome-linux64/chrome', '/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium'].find(p => p && existsSync(p));
if (!exe) { console.error('Aucun navigateur trouvé (définir CHROME=…)'); process.exit(2); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  if (req.method === 'POST') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(/community/.test(req.url) ? '{"documents":[],"routes":[]}' : '{"required":false,"ok":false}'); }
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  try { const body = await readFile(join(ROOT, path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;
if (OUT) await mkdir(OUT, { recursive: true });
const json = async f => JSON.parse(await readFile(join(ROOT, f), 'utf8'));
const D = { graves: await json('graves/graves.json'), museums: await json('museums/museums.json'), swim: await json('swim/swim.json'), coffee: await json('coffee/coffee.json'), memorials: await json('memorials/memorials.json'), antiq: await json('antiq/antiq.json') };

const browser = await chromium.launch({ executablePath: exe });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
await ctx.addInitScript(() => { try { localStorage.setItem('mdl_map_groups', JSON.stringify(['study', 'books', 'heritage', 'nature', 'leisure', 'field'])); } catch {} }); // tests : tous les groupes de calques dépliés
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error' && !/cartocdn|openstreetmap|ERR_|net::|Failed to load resource/i.test(m.text())) errors.push('console: ' + m.text()); });
await page.route(/openstreetmap\.org|cartocdn|arcgisonline|google/, r => r.abort());
let n = 0;
const ok = (cond, msg) => { n++; if (!cond) { errors.push('ASSERT: ' + msg); console.log('❌', msg); } else console.log('✅', msg); };
const shot = name => OUT ? page.screenshot({ path: `${OUT}/${name}.png` }) : null;
const pill = () => page.locator('#countPill').innerText();
const num = async rx => { const m = rx.exec(await pill()); return m ? +m[1] : -1; };
const waitNum = async (rx, want) => { try { await page.waitForFunction(([s, w]) => { const m = new RegExp(s).exec(document.getElementById('countPill').textContent); return m && +m[1] === w; }, [rx.source, want], { timeout: 8000 }); } catch {} return num(rx); };

// Une seule langue à l'écran : mots latins tolérés = marques et licences ; tout le reste doit être en hébreu.
// chiffres romains des périodes archéologiques (« הברונזה הקדומה IIIB ») : tolérés, ce ne sont pas des mots d'une autre langue
const LATIN_OK = /^(OpenStreetMap|ODbL|CC|BY|SA|CC0|Leaflet|Wikidata|Google|Maps|Waze|Open|Meteo|[IVX]{1,5}[A-Ca-c]?)$/;
const checkSheet = async (label, place, { title = place.n.he } = {}) => {
  await page.evaluate(k => { location.hash = '#p=' + encodeURIComponent(k); }, label + ':' + place.id);
  try { await page.waitForFunction(t => (document.getElementById('sheetTitle')?.textContent || '') === t, title, { timeout: 6000 }); } catch {}
  const got = await page.locator('#sheetTitle').innerText().catch(() => '');
  ok(got === title, `${label} : la fiche de « ${title} » s'ouvre (${region(place.lat, place.lon)})`);
  const body = await page.locator('#sheet').innerText();
  ok(body.includes('עובדות למורה הדרך') && body.includes('נקודת ציון') && body.includes('Waze'), `${label} : fiche de guide (faits, coordonnées, navigation) pour « ${title} »`);
  // texte fixe de la fiche (sans le titre, l'extrait Wikipédia ni les noms propres venus des données)
  const txt = await page.evaluate(() => { const s = document.getElementById('sheet').cloneNode(true); s.querySelectorAll('#sheetTitle, bdi').forEach(e => e.remove()); return s.innerText; });
  const data = [place.n.he, place.bio?.x, place.bio?.d, place.bio?.t, place.city, place.at, place.ins, place.artist].filter(Boolean).join(' ');
  const latin = (txt.match(/[A-Za-z]{3,}/g) || []).filter(w => !LATIN_OK.test(w) && !data.includes(w));
  ok(!latin.length, `${label} : fiche de « ${title} » en hébreu seulement` + (latin.length ? ' — mots latins : ' + [...new Set(latin)].slice(0, 6).join(', ') : ''));
  ok(!/[؀-ۿ]/.test(txt.replace(data, '')), `${label} : pas de texte arabe dans la fiche de « ${title} »`);
  await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; });
  await page.waitForTimeout(250);
};
const pick = (places, pred) => places.find(pred) || null;

await page.goto(base + 'map.html?mode=guided');
await page.waitForSelector('#loading.gone');
await page.waitForTimeout(600);
for (const k of ['graves', 'museums', 'swim', 'coffee', 'memorials', 'antiq', 'rain']) ok(await page.locator(`#layers [data-layer="${k}"]`).count() === 1, `barre des calques : bouton ${k}`);
// le calque 💧 « לאן זורם הגשם » (modèle calculé, pas une liste de lieux) a son propre contrôle à l'écran : tests/map-rain-browser.mjs

// ---------- קברים ----------
{ const P = D.graves.places, rx = /(\d+) קברים/;
  await page.click('[data-layer="graves"]');
  ok(await waitNum(rx, P.length) === P.length, `קברים : compteur ${await num(rx)} = ${P.length} tombes du fichier`);
  ok(await page.locator('#grBar [data-grr]').count() >= 4, 'קברים : filtres par religion affichés');
  const jew = P.filter(p => p.rel === 'jewish').length;
  await page.click('#grBar [data-grr="jewish"]');
  ok(await waitNum(rx, P.length - jew) === P.length - jew, `קברים : sans « יהודי » il reste ${P.length - jew} tombes`);
  await page.click('#grBar [data-grr="jewish"]'); await waitNum(rx, P.length);
  await shot('graves');
  const hil = P.find(p => p.h && p.h.k === 'h');
  // bandeau des prochaines hiloulot : qui, date hébraïque, dans combien de jours
  ok(await page.locator('#hilBar').isVisible(), 'קברים : bandeau 🕯️ des prochaines hiloulot visible');
  const first = page.locator('#hilBar button').first(), fTxt = (await first.innerText()).replace(/\s+/g, ' ');
  ok(/ההילולא הקרובה · (היום|מחר|בעוד יומיים|בעוד \d+ ימים)/.test(fTxt), `קברים : le bandeau dit quand a lieu la prochaine hiloula (« ${fTxt.slice(0, 70)} »)`);
  const hName = (await first.locator('.hn').innerText()).trim(), hDate = (await first.locator('.hd').innerText()).trim();
  ok(P.some(p => p.h && p.h.k === 'h' && p.n.he.includes(hName) && hDate.startsWith(p.h.he)), `קברים : le bandeau dit de qui (« ${hName} ») et la date hébraïque (« ${hDate} »)`);
  { const days = await page.$$eval('#hilBar .hw', a => a.map(e => { const t = e.textContent; return /היום/.test(t) ? 0 : /מחר/.test(t) ? 1 : /יומיים/.test(t) ? 2 : +(/(\d+)/.exec(t) || [])[1]; }));
    ok(days.length >= 3 && days.every((d, i) => Number.isFinite(d) && (!i || d >= days[i - 1])), `קברים : ${days.length} hiloulot à venir, dans l'ordre (${days.join(', ')} jours)`); }
  await shot('hiloulot');
  await first.click(); await page.waitForTimeout(900);
  const hTitle = await page.locator('#sheetTitle').innerText().catch(() => '');
  const hPlace = P.find(p => p.n.he === hTitle);
  ok(hPlace && hPlace.h && hPlace.h.k === 'h' && (await page.locator('#sheet').innerText()).includes(hPlace.h.he), `קברים : le bandeau ouvre « ${hTitle} » avec sa date (${hPlace?.h?.he || '?'})`);
  await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; }); await page.waitForTimeout(250);
  for (const p of [hil, pick(P, p => region(p.lat, p.lon) === 'yesha' && p.rel === 'jewish'), pick(P, p => region(p.lat, p.lon) === 'yesha' && p.rel === 'muslim'), pick(P, p => p.great && p.bio), pick(P, p => p.rel === 'christian')].filter(Boolean)) await checkSheet('gr', p);
  const ap = pick(P, p => p.approx);
  if (ap) { await page.evaluate(k => { location.hash = '#p=' + encodeURIComponent(k); }, 'gr:' + ap.id); await page.waitForTimeout(900);
    ok((await page.locator('#sheet').innerText()).includes('מיקום משוער'), `קברים : « ${ap.n.he} » est signalée « מיקום משוער » (emplacement d'après un arrêt de bus)`);
    await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; }); await page.waitForTimeout(250); }
  await page.click('[data-layer="graves"]'); await page.waitForTimeout(300);
  ok(!(await page.locator('#hilBar').isVisible()), 'קברים : calque éteint → bandeau 🕯️ caché'); }

// ---------- מוזיאונים ----------
{ const P = D.museums.places, rx = /(\d+) מוזיאונים/;
  await page.click('[data-layer="museums"]');
  ok(await waitNum(rx, P.length) === P.length, `מוזיאונים : compteur ${await num(rx)} = ${P.length} musées du fichier`);
  const art = P.filter(p => p.t === 'art').length;
  await page.click('#muBar [data-mut="art"]');
  ok(await waitNum(rx, P.length - art) === P.length - art, `מוזיאונים : sans « אמנות » il reste ${P.length - art} musées`);
  await page.click('#muBar [data-mut="art"]'); await waitNum(rx, P.length);
  await shot('museums');
  for (const p of [pick(P, p => p.oh && p.phone), pick(P, p => p.ohBy === 'web'), pick(P, p => region(p.lat, p.lon) === 'yesha'), pick(P, p => !p.oh && !p.phone && !p.web)].filter(Boolean)) await checkSheet('mu', p);
  await page.click('[data-layer="museums"]'); await page.waitForTimeout(300); }

// ---------- רחצה ----------
{ const P = D.swim.places, rx = /(\d+) מקומות רחצה/;
  await page.locator('[data-layer="swim"]').scrollIntoViewIfNeeded(); await page.click('[data-layer="swim"]');
  ok(await waitNum(rx, P.length) === P.length, `רחצה : compteur ${await num(rx)} = ${P.length} lieux du fichier`);
  const spr = P.filter(p => p.t === 'spring').length;
  await page.click('#poiBar_swim [data-pt="spring"]');
  ok(await waitNum(rx, P.length - spr) === P.length - spr, `רחצה : sans « מעיינות וגבים » il reste ${P.length - spr} lieux`);
  await page.click('#poiBar_swim [data-pt="spring"]'); await waitNum(rx, P.length);
  await shot('swim');
  for (const p of [pick(P, p => p.t === 'sea' && p.guard === 1), pick(P, p => p.t === 'spring' && p.bath === 1 && region(p.lat, p.lon) === 'yesha'), pick(P, p => p.t === 'spring' && p.bath === 0), pick(P, p => p.t === 'deadsea'), pick(P, p => p.t === 'pool')].filter(Boolean)) await checkSheet('swim', p);
  await page.click('[data-layer="swim"]'); await page.waitForTimeout(300); }

// ---------- fiche de guide : note saisie à la main, alentours ----------
{ const kedem = D.swim.places.find(p => p.note);
  if (kedem) { await page.evaluate(k => { location.hash = '#p=' + encodeURIComponent(k); }, 'swim:' + kedem.id); await page.waitForTimeout(900);
    const t = await page.locator('#sheet').innerText();
    ok(t.includes('טמפרטורת המים') && t.includes(kedem.note.temp) && t.includes(kedem.note.src), `רחצה : « ${kedem.n.he} » affiche la température de l'eau et sa source`);
    await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; }); await page.waitForTimeout(250); }
  const mus = D.museums.places.find(p => /מוזיאון ישראל/.test(p.n.he));
  await page.evaluate(k => { location.hash = '#p=' + encodeURIComponent(k); }, 'mu:' + mus.id);
  try { await page.waitForSelector('#nearBox [data-near]', { timeout: 8000 }); } catch {}
  const nb = await page.locator('#nearBox [data-near]').count();
  ok(nb >= 3, `fiche de guide : « בסביבה » propose ${nb} lieux près de ${mus.n.he}`);
  if (nb) { const name = await page.locator('#nearBox [data-near] b').first().innerText(); await page.locator('#nearBox [data-near]').first().click();
    try { await page.waitForFunction(t => (document.getElementById('sheetTitle')?.textContent || '') === t, name, { timeout: 8000 }); } catch {}
    ok((await page.locator('#sheetTitle').innerText()) === name, `fiche de guide : un lieu de « בסביבה » s'ouvre (${name})`); }
  await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; }); await page.waitForTimeout(250);
  for (const k of ['graves', 'museums', 'swim', 'rtg']) if (await page.locator(`#layers [data-layer="${k}"][aria-pressed="true"]`).count()) await page.click(`#layers [data-layer="${k}"]`);
  await page.waitForTimeout(300); }

// ---------- עגלות קפה ----------
{ const P = D.coffee.places, rx = /(\d+) עגלות קפה/;
  await page.locator('[data-layer="coffee"]').scrollIntoViewIfNeeded(); await page.click('[data-layer="coffee"]');
  ok(await waitNum(rx, P.length) === P.length, `עגלות קפה : compteur ${await num(rx)} = ${P.length} lieux du fichier`);
  await checkSheet('coffee', P[0]);
  await page.click('[data-layer="coffee"]'); }

// בתי תפילה : compteur, un bouton par sorte, filtre, fiche de guide, courant chrétien
{ const W = await json('worship/worship.json'), P = W.places, rx = /(\d+) בתי תפילה/;
  await page.locator('[data-layer="worship"]').scrollIntoViewIfNeeded(); await page.click('[data-layer="worship"]');
  ok(await waitNum(rx, P.length) === P.length, `בתי תפילה : compteur ${await num(rx)} = ${P.length} lieux du fichier`);
  ok(await page.locator('#poiBar_worship [data-pt]').count() === Object.keys(W.counts).length, `בתי תפילה : un bouton par sorte (${Object.keys(W.counts).length})`);
  await page.click('#poiBar_worship [data-pt="jewish"]');
  ok(await waitNum(rx, P.length - W.counts.jewish) === P.length - W.counts.jewish, 'בתי תפילה : éteindre « בתי כנסת » retire ' + W.counts.jewish + ' lieux');
  await page.click('#poiBar_worship [data-pt="jewish"]');
  for (const t of ['jewish', 'christian', 'muslim', 'druze']) await checkSheet('worship', P.find(o => o.t === t && o.wk && o.wk.x) || P.find(o => o.t === t));
  const y = P.find(o => region(o.lat, o.lon) === 'yesha'); await checkSheet('worship', y);
  const den = P.find(o => o.den); await checkSheet('worship', den);
  ok((await page.locator('#sheet').innerText()).includes(den.den), `בתי תפילה : la fiche de « ${den.n.he} » donne le courant (${den.den})`);
  await page.click('[data-layer="worship"]'); }

// תצפיות : compteur, fiche de guide, direction du regard
{ const V = await json('views/views.json'), P = V.places, rx = /(\d+) תצפיות/;
  await page.locator('[data-layer="views"]').scrollIntoViewIfNeeded(); await page.click('[data-layer="views"]');
  ok(await waitNum(rx, P.length) === P.length, `תצפיות : compteur ${await num(rx)} = ${P.length} lieux du fichier`);
  for (const r of ['yesha', 'golan']) { const p = P.find(o => region(o.lat, o.lon) === r); if (p) await checkSheet('views', p); else ok(false, 'תצפיות : aucun lieu en ' + r); }
  const withDir = P.find(o => o.dir && o.wk && o.wk.x) || P.find(o => o.dir);
  await checkSheet('views', withDir);
  ok((await page.locator('#sheet').innerText()).includes('כיוון המבט') && (await page.locator('#sheet').innerText()).includes(withDir.dir), `תצפיות : la fiche de « ${withDir.n.he} » dit la direction du regard (${withDir.dir})`);
  await page.click('[data-layer="views"]'); }

// שירותים ומים (שטח) : points sans nom → nom de la sorte ; filtre par sorte ; filtre « רק נגיש » ; avertissement « לא מידע בדוק »
{ const F = await json('field/field.json'), P = F.places, rx = /(\d+) נקודות בשטח/, t0 = Date.now();
  await page.locator('[data-layer="field"]').scrollIntoViewIfNeeded(); await page.click('[data-layer="field"]');
  ok(await waitNum(rx, P.length) === P.length, `שירותים ומים : compteur ${await num(rx)} = ${P.length} points du fichier (affichés en ${Date.now() - t0} ms)`);
  ok(await page.locator('#poiBar_field [data-pt]').count() === Object.keys(F.counts).length + 1, 'שירותים ומים : un bouton par sorte + « רק נגיש »');
  await page.click('#poiBar_field [data-pt="_acc"]');
  ok(await waitNum(rx, F.accCount) === F.accCount, `« רק נגיש » : ${F.accCount} points accessibles`);
  await page.click('#poiBar_field [data-pt="_acc"]');
  for (const k of Object.keys(F.counts)) if (k !== 'wc') await page.click(`#poiBar_field [data-pt="${k}"]`);
  ok(await waitNum(rx, F.counts.wc) === F.counts.wc, `seulement שירותים : ${F.counts.wc}`);
  const anon = P.find(p => p.t === 'wc' && !p.n);
  await page.evaluate(id => { location.hash = '#p=field:' + id; }, anon.id);
  await page.waitForFunction(() => document.getElementById('sheetTitle') && document.getElementById('sheetTitle').textContent === 'שירותים');
  const body = await page.locator('#sheetBody').innerText();
  ok(/לא מידע בדוק/.test(body) && /OpenStreetMap/.test(body), 'fiche d’un point sans nom : titre « שירותים », avertissement « לא מידע בדוק », source');
  ok(!/[\u0600-\u06FF]/.test(body), 'fiche : aucun mot en arabe');
  await page.click('#closeSheet').catch(() => {});
  for (const k of Object.keys(F.counts)) if (k !== 'wc') await page.click(`#poiBar_field [data-pt="${k}"]`);
  await page.click('[data-layer="field"]'); }

// ---------- אנדרטאות ----------
{ const P = D.memorials.places, rx = /(\d+) אנדרטאות/;
  await page.locator('[data-layer="memorials"]').scrollIntoViewIfNeeded(); await page.click('[data-layer="memorials"]');
  ok(await waitNum(rx, P.length) === P.length, `אנדרטאות : compteur ${await num(rx)} = ${P.length} lieux du fichier`);
  const types = Object.keys(D.memorials.counts);
  ok(await page.locator('#poiBar_memorials [data-pt]').count() === types.length, `אנדרטאות : ${types.length} filtres par type`);
  await page.click('#poiBar_memorials [data-pt="war"]');
  ok(await waitNum(rx, P.length - D.memorials.counts.war) === P.length - D.memorials.counts.war, 'אנדרטאות : filtre « נופלים ומלחמות » éteint → le compteur baisse d’autant');
  await page.click('#poiBar_memorials [data-pt="war"]'); await waitNum(rx, P.length);
  await shot('memorials');
  const ins = pick(P, p => p.ins && p.wk?.x) || pick(P, p => p.ins);
  for (const p of [ins, pick(P, p => p.wk?.x && !p.ins), pick(P, p => region(p.lat, p.lon) === 'yesha'), pick(P, p => p.id[0] === 'q'), pick(P, p => !p.ins && !p.wk && !p.f?.desc)].filter(Boolean)) await checkSheet('memorials', p);
  if (ins) { await page.evaluate(k => { location.hash = '#p=' + encodeURIComponent(k); }, 'memorials:' + ins.id); await page.waitForTimeout(900);
    const body = await page.locator('#sheet').innerText();
    ok(body.includes('הכתוב על האנדרטה') && body.includes(ins.ins.split('\n')[0].slice(0, 20)), `אנדרטאות : la fiche de « ${ins.n.he} » montre l'inscription relevée sur place`);
    await shot('memorial-fiche');
    await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; }); await page.waitForTimeout(250); }
  const bare = pick(P, p => !p.ins && !p.wk && !p.f?.desc);
  if (bare) { await page.evaluate(k => { location.hash = '#p=' + encodeURIComponent(k); }, 'memorials:' + bare.id); await page.waitForTimeout(900);
    ok((await page.locator('#sheet').innerText()).includes('אין עדיין הסבר'), `אנדרטאות : « ${bare.n.he} » sans source → la fiche le dit, rien n'est inventé`);
    await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; }); await page.waitForTimeout(250); }
  await page.click('[data-layer="memorials"]'); }

// ---------- עתיקות ----------
{ const P = D.antiq.places, rx = /(\d+) אתרי עתיקות/;
  await page.locator('[data-layer="antiq"]').scrollIntoViewIfNeeded(); await page.click('[data-layer="antiq"]');
  ok(await waitNum(rx, P.length) === P.length, `עתיקות : compteur ${await num(rx)} = ${P.length} lieux du fichier`);
  const types = Object.keys(D.antiq.counts);
  ok(await page.locator('#poiBar_antiq [data-pt]').count() === types.length, `עתיקות : ${types.length} filtres par nature`);
  const big = types.sort((a, b) => D.antiq.counts[b] - D.antiq.counts[a])[0];
  await page.click(`#poiBar_antiq [data-pt="${big}"]`);
  ok(await waitNum(rx, P.length - D.antiq.counts[big]) === P.length - D.antiq.counts[big], `עתיקות : filtre « ${big} » éteint → le compteur baisse d’autant`);
  await page.click(`#poiBar_antiq [data-pt="${big}"]`); await waitNum(rx, P.length);
  await shot('antiq');
  const rich = pick(P, p => p.wk?.x && p.wk?.img) || pick(P, p => p.wk?.x);
  for (const p of [rich, pick(P, p => p.per), pick(P, p => region(p.lat, p.lon) === 'yesha'), pick(P, p => region(p.lat, p.lon) === 'golan'), pick(P, p => p.id[0] === 'q'), pick(P, p => !p.wk && !p.f?.desc)].filter(Boolean)) await checkSheet('antiq', p);
  if (rich) { await page.evaluate(k => { location.hash = '#p=' + encodeURIComponent(k); }, 'antiq:' + rich.id); await page.waitForTimeout(900);
    const body = await page.locator('#sheet').innerText();
    ok(body.includes('דוחות חפירה') && body.includes('חדשות ארכיאולוגיות'), `עתיקות : la fiche de « ${rich.n.he} » renvoie vers les rapports de fouille de רשות העתיקות`);
    await shot('antiq-fiche');
    await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; }); await page.waitForTimeout(250); }
  const per = pick(P, p => p.per);
  if (per) { await page.evaluate(k => { location.hash = '#p=' + encodeURIComponent(k); }, 'antiq:' + per.id); await page.waitForTimeout(900);
    ok((await page.locator('#sheet').innerText()).includes(per.per[0]), `עתיקות : « ${per.n.he} » affiche sa période (${per.per.join(', ')})`);
    await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; }); await page.waitForTimeout(250); }
  const bare = pick(P, p => !p.wk && !p.f?.desc);
  if (bare) { await page.evaluate(k => { location.hash = '#p=' + encodeURIComponent(k); }, 'antiq:' + bare.id); await page.waitForTimeout(900);
    ok((await page.locator('#sheet').innerText()).includes('אין עדיין הסבר'), `עתיקות : « ${bare.n.he} » sans source → la fiche le dit, rien n'est inventé`);
    await page.evaluate(() => { document.getElementById('closeSheet')?.click(); location.hash = ''; }); await page.waitForTimeout(250); }
  await page.click('[data-layer="antiq"]'); }

await browser.close(); server.close();
const fails = errors.filter(e => e.startsWith('ASSERT')), js = errors.filter(e => !e.startsWith('ASSERT'));
ok(!js.length, 'aucune erreur JavaScript' + (js.length ? ' — ' + js.slice(0, 3).join(' | ') : ''));
console.log(`\n${n} contrôles à l'écran, ${fails.length + (js.length ? 1 : 0)} échec(s)`);
process.exit(errors.length ? 1 : 0);
