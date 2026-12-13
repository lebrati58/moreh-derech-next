// 🔭 פנורמה חיה — test navigateur avec une FAUSSE caméra (motif de Chrome) et des capteurs SIMULÉS.
// Ce test vérifie la chaîne logicielle (calibration, suivi, étiquettes, fiche, filtres, perte du suivi, mode photo).
// Il ne remplace pas l'essai sur un vrai téléphone devant le vrai paysage.
// Usage : CHROME=/chemin/chrome node tests/panorama-browser.mjs [dossier-captures]
import { createServer } from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
const ROOT = new URL('../public/', import.meta.url).pathname, OUT = process.argv[2] || 'screens-panorama'; await mkdir(OUT, { recursive: true });
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const srv = createServer(async (q, r) => { const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html'; try { const b = await readFile(join(ROOT, p)); r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise(r => srv.listen(0, r)); const base = `http://127.0.0.1:${srv.address().port}/`;
const br = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
let bad = 0; const errs = [];
const ok = (c, m) => { console.log(c ? '✅' : '❌', m); if (!c) bad++; };
const VP = { lat: 31.77682, lon: 35.23113 }; // גגות גליציה (calque תצפיות)
const ctx = await br.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'he-IL', permissions: ['camera', 'geolocation', 'accelerometer', 'gyroscope', 'magnetometer'], geolocation: { latitude: VP.lat, longitude: VP.lon, accuracy: 6 } });
const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => m.type() === 'error' && !/net::|favicon|manifest/.test(m.text()) && errs.push(m.text()));
// Capteurs simulés : boussole fausse de +12°, repère relatif décalé de 40° (comme un vrai gyroscope), 60 événements par seconde.
await pg.addInitScript(() => {
  window.__sim = { az: 0, beta: 90, gamma: 0, compassErr: 6, relOff: 40, on: true };
  setInterval(() => { const s = window.__sim; if (!s.on) return; const abs = (360 - s.az) % 360;
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientationabsolute', { alpha: (abs - s.compassErr + 360) % 360, beta: s.beta, gamma: s.gamma, absolute: true }));
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: (abs + s.relOff) % 360, beta: s.beta, gamma: s.gamma, absolute: false })); }, 16);
});
await pg.goto(base + 'panorama.html'); await pg.waitForSelector('#vpList input');
await pg.screenshot({ path: `${OUT}/1-accueil.png` });
ok(await pg.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), 'accueil : pas de débordement horizontal');
ok(await pg.evaluate(() => !/[a-zA-Z]{4,}/.test(document.querySelector('#start').innerText.replace(/OpenStreetMap|SRTM|GPS/g, ''))), 'accueil : une seule langue (hébreu)');
const dome = await pg.evaluate(() => window.__pano.data.targets.find(t => t.name.he === 'כיפת הסלע').id);
await pg.click('#go'); await pg.waitForFunction(() => window.__pano.targets.length && window.__pano.Rrel);
const domeAz = await pg.evaluate(id => window.__pano.targets.find(t => t.id === id).az, dome);
await pg.evaluate(a => { window.__sim.az = a; }, domeAz); await pg.waitForTimeout(1500);
// Vérité : la caméra regarde exactement la kippa ; positions vraies = projection avec le vrai lacet (repère relatif − 40°).
const truth = id => pg.evaluate(async id => { const g = await import('./panorama/geo.js'); const S = window.__pano, cam = S.camera(); const Rc = g.cameraMatrix(S.Rrel, { yaw: -window.__sim.relOff }, cam.angle); const t = S.targets.find(x => x.id === id); const p = g.project(Rc, t.dir, cam); return p && { x: p.x, y: p.y }; }, id);
const anchor = id => pg.evaluate(id => (window.__pano.layout || []).find(l => l.id === id), id);
const t0 = await truth(dome), a0 = await anchor(dome);
ok(/משוער/.test(await pg.textContent('#state')) && await pg.$$eval('.lab.est', l => l.length) > 2, 'avant calibration : étiquettes marquées ≈ משוער (pointillés)');
ok(a0 && Math.abs(a0.x - t0.x) > 40, `avant calibration : la boussole fausse de 6° décale la flèche (${a0 && Math.round(a0.x - t0.x)} px)`);
await pg.screenshot({ path: `${OUT}/2-estime.png` });
// Calibration : 🎯 → כיפת הסלע → הקפאה → toucher l'endroit vrai
await pg.click('#bCal'); await pg.click(`.pick[data-id="${dome}"]`); await pg.click('[data-a=freeze]');
await pg.mouse.click(t0.x, t0.y); await pg.waitForTimeout(200);
ok(/מכויל לפי/.test(await pg.textContent('#sheet')), 'calibration à 1 point acceptée');
await pg.click('[data-a=end]'); await pg.waitForTimeout(800);
const a1 = await anchor(dome);
ok(/מכויל/.test(await pg.textContent('#state')) && a1 && Math.hypot(a1.x - t0.x, a1.y - t0.y) < 2, `après calibration : la flèche de la kippa est à ${a1 && Math.hypot(a1.x - t0.x, a1.y - t0.y).toFixed(1)} px du vrai point`);
const others = await pg.evaluate(() => (window.__pano.layout || []).map(l => l.id));
let worst = 0; for (const id of others) { const tr = await truth(id), an = await anchor(id); if (tr && an) worst = Math.max(worst, Math.hypot(tr.x - an.x, tr.y - an.y)); }
ok(others.length >= 3 && worst < 2, `les ${others.length} autres flèches suivent (écart max ${worst.toFixed(1)} px, capteurs parfaits)`);
await pg.screenshot({ path: `${OUT}/3-calibre.png` });
// Mouvement : on tourne de 8° et on lève de 4°
await pg.evaluate(() => { window.__sim.az += 8; window.__sim.beta = 94; }); await pg.waitForTimeout(700);
const t2 = await truth(dome), a2 = await anchor(dome);
ok(t2 && a2 && Math.hypot(a2.x - t2.x, a2.y - t2.y) < 2, `après un mouvement, l'étiquette reste attachée (${a2 && t2 && Math.hypot(a2.x - t2.x, a2.y - t2.y).toFixed(1)} px)`);
await pg.screenshot({ path: `${OUT}/4-mouvement.png` });
ok(await pg.evaluate(() => { const r = [...document.querySelectorAll('.lab')].map(e => e.getBoundingClientRect()); return r.every((a, i) => r.every((b, j) => i === j || a.right <= b.left + 0.5 || b.right <= a.left + 0.5 || a.bottom <= b.top + 0.5 || b.bottom <= a.top + 0.5)); }), 'aucune étiquette ne se chevauche');
// Perte du suivi
await pg.evaluate(() => { window.__sim.on = false; }); await pg.waitForTimeout(2000);
ok(/אבד/.test(await pg.textContent('#state')) && await pg.$$eval('.lab', l => l.length) === 0 && !(await pg.$eval('#banner', b => b.hidden)), 'capteur muet : « הכיוון אבד », plus aucune étiquette');
await pg.screenshot({ path: `${OUT}/5-perdu.png` });
await pg.evaluate(() => { window.__sim.on = true; }); await pg.waitForTimeout(600);
ok(/מכויל/.test(await pg.textContent('#state')), 'le capteur revient : suivi repris');
// Fiche et confirmation
await pg.evaluate(() => { const s = window.__sim; s.az -= 8; s.beta = 90; }); await pg.waitForTimeout(600);
await pg.click(`.lab[data-id="${dome}"]`); await pg.waitForTimeout(200);
const fiche = await pg.textContent('#sheet');
ok(/כיפת הסלע/.test(fiche) && /מקור: ויקיפדיה/.test(fiche) && /לא אושר/.test(fiche) && /גובה המבנה לא ידוע/.test(fiche), 'fiche : texte sourcé, « non confirmé », hauteur inconnue dite');
await pg.screenshot({ path: `${OUT}/6-fiche.png` });
await pg.click('[data-a=yes]'); await pg.waitForTimeout(300);
ok(await pg.$eval(`.lab[data-id="${dome}"]`, e => e.classList.contains('ok') && e.textContent.startsWith('✔')), 'confirmé par l’utilisateur : étiquette ✔');
// Filtres : 3 étiquettes au plus
await pg.click('#bFilter'); await pg.$eval('[data-max]', e => { e.value = 3; e.dispatchEvent(new Event('input', { bubbles: true })); }); await pg.click('[data-a=close]'); await pg.waitForTimeout(300);
ok(await pg.$$eval('.lab', l => l.length) <= 3, 'limite du nombre d’étiquettes respectée');
await pg.click('#bStats'); await pg.waitForTimeout(1200);
const m = await pg.evaluate(() => document.querySelector('#stats').textContent);
console.log('   mesures (simulation, machine de test) :', m.replace(/\n/g, ' | '));
await pg.screenshot({ path: `${OUT}/7-mesures.png` });
await pg.click('#bBack');
await pg.evaluate(() => window.__pano.filters.max = 8);

// Mode photo : 2 points touchés sur une image (vérité choisie : lacet −80°, tangage 2°, roulis 3°, angle 58°) → le 3e monument tombe juste
const png = await pg.evaluate(() => { const c = document.createElement('canvas'); c.width = 1200; c.height = 900; const g = c.getContext('2d'); g.fillStyle = '#8ab'; g.fillRect(0, 0, 1200, 900); return c.toDataURL('image/png').split(',')[1]; });
await pg.check('input[name=src][value=photo]');
const [fc] = await Promise.all([pg.waitForEvent('filechooser'), pg.click('#go')]);
await fc.setFiles({ name: 'test.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') });
await pg.waitForFunction(() => window.__pano.Rphoto && !document.querySelector('#sheet').hidden);
const tp = id => pg.evaluate(async id => { const g = await import('./panorama/geo.js'); const S = window.__pano, cam = S.camera(); const c = { ...cam, f: g.focalFromFov(Math.max(cam.w, cam.h), 58) }; const Rc = g.cameraMatrix(S.Rphoto, { yaw: -80, pitch: 2, roll: 3 }, 0); const t = S.targets.find(x => x.id === id); const p = g.project(Rc, t.dir, c); return p && { x: p.x + cam.ox, y: p.y + cam.oy }; }, id);
const ids = await pg.evaluate(() => window.__pano.targets.map(t => t.id));
const inPic = []; for (const id of ids) { const p = await tp(id); const cam = await pg.evaluate(() => window.__pano.camera()); if (p && p.x > cam.ox + 5 && p.x < cam.ox + cam.w - 5 && p.y > cam.oy && p.y < cam.oy + cam.h) inPic.push([id, p]); }
inPic.sort((a, b) => a[1].x - b[1].x);
const [A, B] = [inPic[0], inPic[inPic.length - 1]];
for (const [id, p] of [A, B]) { if (id === B[0]) await pg.click('[data-a=second]'); await pg.click(`.pick[data-id="${id}"]`); await pg.mouse.click(p.x, p.y); await pg.waitForTimeout(150); }
ok(/זווית העדשה: 5[78]\.\d°|זווית העדשה: 58°/.test(await pg.textContent('#sheet')), 'mode photo : 2 points → angle de l’objectif retrouvé (' + ((await pg.textContent('#sheet')).match(/זווית העדשה: [\d.]+°/) || [''])[0] + ')');
await pg.click('[data-a=end]'); await pg.waitForTimeout(400);
let pw = 0, n = 0; for (const [id, p] of inPic.slice(1, -1)) { const an = await anchor(id); if (an) { n++; pw = Math.max(pw, Math.hypot(an.x - p.x, an.y - p.y)); } }
ok(n >= 1 && pw < 2.5, `mode photo : ${n} autres monuments placés à ${pw.toFixed(1)} px près`);
await pg.screenshot({ path: `${OUT}/8-photo.png` });
ok(errs.length === 0, 'aucune erreur JavaScript' + (errs.length ? ' : ' + errs.join(' | ') : ''));
await br.close(); srv.close();
console.log(bad ? `❌ ${bad} échec(s)` : '✅ tout est vert'); process.exit(bad ? 1 : 0);
