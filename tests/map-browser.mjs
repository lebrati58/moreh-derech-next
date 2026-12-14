// Parcours carte → סיור → difficulté → jeu, sur un téléphone simulé (390×844).
// Usage : node tests/map-browser.mjs [dossier-captures]
// Les tuiles cartographiques (réseau externe) peuvent manquer en environnement isolé : seules les erreurs de NOTRE code font échouer le test.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = new URL('../public/', import.meta.url).pathname;
const OUT = process.argv[2] || 'screens-map';
const exe = process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };

const server = createServer(async (req, res) => {
  // La carte lit aussi la bibliothèque communautaire (Supabase) : ici, bibliothèque vide.
  if (req.method === 'POST' && /\/rest\/v1\/rpc\/community_catalog$/.test(req.url)) {
    res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ documents: [], routes: [] }));
  }
  // Accès réservé installé, liste vide : application ouverte (comme le vrai serveur avant de coller la liste)
  if (req.method === 'POST' && /\/rest\/v1\/rpc\/access_(required|check)$/.test(req.url)) {
    res.writeHead(200, { 'content-type': 'application/json' }); return res.end('{"required":false,"ok":false}');
  }
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  try { const body = await readFile(join(ROOT, path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: exe });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'he-IL' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error' && !/cartocdn|openstreetmap|ERR_|net::/i.test(m.text())) errors.push('console: ' + m.text()); });
await page.route(/openstreetmap\.org|cartocdn/, r => r.abort());
const ok = (cond, msg) => { if (!cond) { errors.push('ASSERT: ' + msg); console.log('❌', msg); } else console.log('✅', msg); };
const shot = name => page.screenshot({ path: `${OUT}/${name}.png` });

// 1. Accueil : les modes mènent à la carte
await page.goto(base + 'index.html');
await page.waitForFunction(() => /\d{2,}/.test(document.querySelector('.map-banner small[data-t=mapDesc]')?.textContent || ''));
ok(await page.locator('a[href="map.html?mode=guided"]').count() === 1, 'accueil : סיור מודרך → carte');
const banner = await page.locator('.map-banner small[data-t=mapDesc]').textContent();
const quiz = JSON.parse(await readFile(join(ROOT, 'guided-quiz.json'), 'utf8'));
ok(banner.includes(String(quiz.questions.length)), `accueil : compteur dynamique (${quiz.questions.length})`);
await shot('01-home');

// 2. Carte : marqueurs
await page.goto(base + 'map.html?mode=guided');
await page.waitForSelector('#loading.gone');
await page.waitForTimeout(900);
const places = JSON.parse(await readFile(join(ROOT, 'places.json'), 'utf8'));
ok(places.stats.placed > 50, `places.json : ${places.stats.placed}/${places.stats.stops} étapes placées`);
ok(await page.locator('.cluster, .pin').count() > 5, 'carte : pins/regroupements affichés');
ok((await page.locator('#countPill').textContent()).startsWith('22 סיורים'), 'carte : calque חידונים seul par défaut → 22 סיורים (מסלול 67 n’est pas compté)');
ok(await page.locator('.j3d-sign').count() === 0 && await page.locator('.road-label').count() === 0, 'carte lisible : ni panneaux 3D ni tracé de la route 67 tant que rien n’est ouvert');
await shot('02-map');
// Calques : une seule carte, on coche ce qu'on veut voir
// Boutons dépliants : 5 groupes, les calques sont rangés dedans
ok(await page.locator('#layers [data-group]').count() === 6 && await page.locator('#layers [data-layer]:visible').count() === 0, 'carte allégée : 6 boutons de groupe, aucun calque déplié au départ');
ok((await page.locator('#layers [data-group="study"] .n').innerText()) === '1' && await page.locator('#layers [data-group="nature"] .n').isHidden(), 'groupe לימוד : compteur 1 (חידונים allumé) ; groupe טבע : pas de compteur');
await page.click('#layers [data-group="study"]');
ok(await page.locator('#layers [data-layer]:visible').count() === 3 && await page.locator('#layers [data-group="study"]').getAttribute('aria-expanded') === 'true', 'un appui sur לימוד déplie ses 3 calques');
await shot('02b-group-open');
await page.click('#layers [data-group="nature"]');
ok(await page.locator('#lg_study').isHidden() && await page.locator('#lg_nature [data-layer]:visible').count() === 4, 'ouvrir טבע referme לימוד : un seul groupe ouvert');
await page.click('#layers [data-group="nature"]');
ok(await page.locator('#layers [data-layer]:visible').count() === 0, 'second appui : le groupe se referme');
ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'les boutons de groupe ne font pas déborder la page');
await page.evaluate(() => localStorage.setItem('mdl_map_groups', JSON.stringify(['study', 'books', 'heritage', 'nature', 'leisure', 'field'])));
await page.reload(); await page.waitForSelector('#layers [data-layer="exam"]:visible'); await page.waitForFunction(() => /22 סיורים/.test(document.getElementById('countPill').textContent));
ok(await page.locator('#layers [data-layer]').count() === 19 && await page.locator('#layers [data-layer="road"]').count() === 0, 'barre des calques : חידונים, מבחן, רט״ג, תנ״ך, ברית חדשה, קוראן, קברים, אנדרטאות, עתיקות, מוזיאונים, רחצה, עגלות קפה, גיאולוגיה, 3D ; plus de bouton 67');
await page.click('[data-layer="exam"]'); await page.waitForFunction(() => /אתרי מבחן/.test(document.getElementById('countPill').textContent) && !/0 אתרי מבחן/.test(document.getElementById('countPill').textContent));
const nEx = Number((await page.locator('#countPill').textContent()).match(/(\d+) אתרי מבחן/)[1]);
ok(nEx >= 40, `calque מבחן : ${nEx} sites de l'examen (13 régions) ajoutés`);
await page.click('[data-layer="rtg"]'); await page.waitForFunction(() => /\d+ אתרי רט״ג/.test(document.getElementById('countPill').textContent) && !/ 0 אתרי רט״ג/.test(document.getElementById('countPill').textContent));
const rtgPlaces = JSON.parse(await readFile(join(ROOT, 'rtg/places.json'), 'utf8')).places;
ok((await page.locator('#countPill').textContent()).includes(rtgPlaces.length + ' אתרי רט״ג'), `calque רט״ג : ${rtgPlaces.length} sites avec documents officiels`);
await page.click('[data-layer="d3"]'); await page.waitForTimeout(600);
ok(await page.locator('.j3d-sign').count() >= 10, 'calque 3D : panneaux « 3D » visibles même en vue pays');
// מסלול 67 : plus de bouton ; son tracé n'apparaît que quand sa fiche est ouverte
await page.evaluate(() => { location.hash = '#t=road67'; }); await page.waitForSelector('#sheet.peek, #sheet.full'); await page.waitForTimeout(300);
ok(await page.locator('.road-label').count() === 1 && (await page.locator('#countPill').textContent()).startsWith('22 סיורים'), 'מסלול 67 : fiche ouverte → le tracé apparaît, sans gonfler le compteur des סיורים');
await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await page.waitForTimeout(400);
ok(await page.locator('.road-label').count() === 0, 'מסלול 67 : fiche fermée → le tracé disparaît');
await shot('02a-layers');
// fiche d'un site de l'examen : lien vers le cartel + documents רט״ג + quiz
const lak = rtgPlaces.find(p => p.key === 'exam:shfela:lachish') || rtgPlaces.find(p => p.kind === 'exam' && p.docs.some(d => d.fx));
await page.evaluate(k => location.hash = '#p=' + encodeURIComponent('exam:' + k), lak.region + ':' + lak.site);
await page.waitForSelector('#sheet.peek, #sheet.full');
const sheetTxt = await page.locator('#sheet').textContent();
ok(/אתגר המבחן/.test(sheetTxt) && await page.locator('#sheet a[href^="exam.html#/s/"]').count() >= 1, 'fiche מבחן : lien vers le cartel du site');
ok(await page.locator('#sheet a[href^="rtg.html#/q/"]').count() === 1 && await page.locator('#sheet .doclist a').count() >= 1, 'fiche מבחן : חידון רט״ג + documents officiels du site');
await shot('02c-fiche-exam');
await page.evaluate(() => history.back()); await page.waitForTimeout(300);
ok(JSON.parse(await page.evaluate(() => localStorage.getItem('mdl_map_layers'))).length === 4, 'calques mémorisés');
await page.reload(); await page.waitForSelector('#loading.gone'); await page.waitForTimeout(600);
ok(await page.locator('#layers [aria-pressed="true"]').count() === 4, 'après rechargement : les calques cochés restent cochés');
// retour à la vue par défaut pour la suite du parcours
for (const k of ['exam', 'rtg', 'd3']) await page.click(`[data-layer="${k}"]`);
await page.click('#layers [data-group="study"]'); // on referme tous les groupes : la suite mesure l'en-tête replié
ok(await page.locator('#layers [data-layer]:visible').count() === 0, 'groupes refermés : la barre ne montre plus que les boutons de groupe');
await page.waitForTimeout(300);

// 3. Recherche → ouverture d'un סיור (la barre de recherche est repliée derrière le bouton 🔎)
ok(await page.locator('#searchRow').isHidden(), 'barre de recherche repliée par défaut');
await page.click('#searchBtn');
ok(await page.locator('#q').isVisible(), 'bouton 🔎 : la barre de recherche s’ouvre');
await page.fill('#q', 'מגידו');
await page.waitForTimeout(400);
ok((await page.locator('#countPill').textContent()).startsWith('1 '), 'recherche « מגידו » : 1 סיור');
await page.press('#q', 'Enter');
await page.waitForSelector('.sheet.peek');
await page.waitForTimeout(800);
ok((await page.locator('#sheetTitle').textContent()).includes('מגידו'), 'fiche : סיור 04 ouvert');
const c04 = quiz.questions.filter(q => q.tourId === '04' && q.level === 1).length;
ok((await page.locator('[data-level="1"] small').textContent()).includes(String(c04)), `fiche : nombre exact de questions faciles (${c04})`);
await shot('03-sheet-peek');

// 4. Fiche complète + étape
await page.click('#grab');
await page.waitForSelector('.sheet.full');
await page.click('[data-stop="תל מגידו"]');
await page.waitForSelector('.story');
ok((await page.locator('.story').textContent()).includes('ויקיפדיה'), 'étape : résumé Wikipédia attribué');
await page.click('[data-level="2"]');
const href = await page.locator('#playBtn').getAttribute('href');
ok(href === 'guided-tour.html?tour=04&level=2&mode=tour', 'bouton jouer : ' + href);
await page.waitForTimeout(500);
await shot('04-sheet-full');

// 5. Retour (bouton « back » du téléphone) ferme la fiche
await page.goBack();
await page.waitForTimeout(400);
ok(!(await page.locator('.sheet.peek, .sheet.full').count()), 'retour : la fiche se ferme');

// 6. Liste + filtre région
await page.fill('#q', '');
await page.click('[data-view="list"]');
ok(await page.locator('#chips').isHidden(), 'en-tête compact : filtres repliés par défaut');
await page.click('#filtBtn');
await page.click('[data-region="jerusalem"]');
ok(await page.locator('#filtBtn .on-dot').isVisible(), 'filtre actif signalé sur le bouton 🎚️');
await page.waitForTimeout(300);
ok(await page.locator('.tcard').count() === 6, 'liste filtrée ירושלים : 6 סיורים');
await shot('05-list');
await page.click('[data-region="all"]');
ok(await page.locator('#filtBtn .on-dot').isHidden(), 'plus de filtre actif : point retiré');
await page.click('#filtBtn');
// Menu « ⋯ » : les liens qui occupaient une rangée entière
await page.click('#moreBtn');
ok(await page.locator('#morePanel a[href="class.html"]').isVisible() && await page.locator('#morePanel a[href="contribute.html"]').isVisible(), 'menu ⋯ : concours, ajout de document, communauté');
const hdr = await page.evaluate(() => ({ top: document.getElementById('top').offsetHeight, mode: (() => { const l = document.getElementById('modeLabel'); return l.scrollWidth <= l.clientWidth + 1; })() }));
await shot('02b-menu');
await page.click('#moreBtn');
const hdr2 = await page.evaluate(() => document.getElementById('top').offsetHeight);
ok(hdr2 < 205, 'en-tête compact avec la barre des calques : ' + hdr2 + ' px (avant ≈ 250)');
ok(hdr.mode, 'nom du mode affiché en entier (plus de « מ… ס… »)');
await page.click('[data-view="map"]');

// 7. Choix du mode depuis la carte, puis מסלול 67 en mode LIVE
await page.click('#modeChip');
await page.click('[data-mode="guide"]');
ok((await page.locator('#modeLabel').textContent()).includes('LIVE'), 'mode : מדריך LIVE');
await page.evaluate(() => { location.hash = '#t=road67'; });
await page.waitForSelector('.sheet.peek');
ok(await page.locator('a.play[href="admin.html?mode=guide"]').count() === 1, 'מסלול 67 + LIVE → admin.html?mode=guide');
await shot('06-road67-live');
await page.evaluate(() => { location.hash = '#t=09'; });
await page.waitForTimeout(500);
ok((await page.locator('.sheet .notice').first().textContent()).includes('Supabase'), 'סיור sans banque LIVE : explication honnête');

// 8. Jeu : סיור מודרך par étapes
await page.goto(base + 'guided-tour.html?tour=04&level=1&mode=tour');
await page.waitForSelector('#story:not([hidden])');
ok((await page.locator('#tourButton').textContent()).includes('מגידו'), 'jeu : סיור 04 sélectionné depuis le lien');
ok((await page.locator('#story .step-k').textContent()).includes('תחנה 1'), 'jeu : étape 1 affichée');
ok(!(await page.locator('#story').textContent()).includes(quiz.questions.find(q => q.tourId === '04' && q.level === 1).explanation), "jeu : l'explication n'est pas montrée avant la réponse");
await page.locator('.ans').first().click();
ok(await page.locator('.feedback:not([hidden])').count() === 1, 'jeu : explication après réponse');
await shot('07-guided-step');

// 9. Ancien lien du catalogue (?tour=tour04) — corrigé
await page.goto(base + 'guided-tour.html?tour=tour04&mode=quiz');
await page.waitForSelector('.question h2');
ok((await page.locator('#tourButton').textContent()).includes('מגידו'), 'compatibilité : ?tour=tour04');

// 10. Lecture
await page.goto(base + 'guided-tour.html?tour=04&mode=stories');
await page.waitForSelector('.rcard');
ok(await page.locator('.rcard').count() >= 4, 'lecture : fiches par étape');
await shot('08-stories');

// 10 bis. Frise du temps de la carte : toucher « Massada 73 » fait voler la carte sur Massada
await page.goto(base + 'map.html?mode=guided');
await page.waitForSelector('#loading.gone');
await page.waitForSelector('#itl .ev');
const nEv = await page.locator('#itl .ev').count();
ok(nEv >= 30, 'frise : ' + nEv + ' événements');
await page.waitForTimeout(500); // fin de l'animation du bouton
const fabUp = await page.evaluate(() => { const f = document.getElementById('fit').getBoundingClientRect(), t = document.getElementById('itl').getBoundingClientRect(); return f.bottom <= t.top + 1; });
ok(fabUp, 'frise : le bouton 🇮🇱 reste au-dessus de la frise');
// frise à 3 étages : grande ère → époque → événements
ok(await page.locator('#itlBig [data-b]').count() === 5, 'frise : 5 grandes ères en bas');
const reveal = async id => { const r = await page.evaluate(id => { const T = window.MDTimeline, e = T.events.find(x => x.id === id); return { b: T.bigOf(e.era), e: T.keyOf(e) }; }, id); await page.click(`#itlBig [data-b="${r.b}"]`); await page.click(`#itlPer [data-e="${r.e}"]`); };
await page.click('#itlBig [data-b="1"]');
ok(await page.locator('#itlPer [data-e]').count() === 3 && await page.locator('#itl [data-id="masada_falls"]').isHidden(), 'frise : בית שני → 3 époques ; événements filtrés par époque');
// אסלאם וצלבנים : découpage par dynastie (tableau du cours)
await page.click('#itlBig [data-b="3"]');
ok((await page.locator('#itlPer [data-e]').allTextContents()).map(t => t.replace(/\s*\d+.*$/s, '').trim()).join('|') === 'הכיבוש המוסלמי|אומיים|עבאסים|פאטימים|סלג׳וקים|צלבנים I|איובים|צלבנים II|ממלוכים', 'frise : islam et croisades découpés en 9 dynasties');
await page.click('#itlPer [data-e="fatimid"]');
ok(await page.locator('#itl [data-id="hakim_1009"]').isVisible() && await page.locator('#itl [data-id="hospital_1070"]').isVisible(), 'frise : Fatimides — 1009 al-Hakim, 1070 hôpital');
await page.click('#itlPer [data-e="abbasid"]');
ok(await page.locator('#itl .ev-empty').isVisible(), 'frise : Abbassides — « pas encore d’événement daté » (rien d’inventé)');
await shot('10b-frise-dynasties');
await page.click('#itlBig [data-b="2"]'); await page.click('#itlPer [data-e="roman"]');
ok(await page.locator('#itl [data-id="masada_falls"]').isVisible(), 'frise : רומא וביזנטיון → רומא → Massada visible');
await shot('10a-frise-3-etages');
await page.locator('#itl [data-id="masada_falls"]').scrollIntoViewIfNeeded();
await page.click('#itl [data-id="masada_falls"]');
await page.waitForSelector('.itl-pop', { timeout: 15000 });
const at = await page.evaluate(() => { const c = window.MDMap.getCenter(), e = window.MDTimeline.events.find(x => x.id === 'masada_falls'); return { d: window.MDMap.distance(c, [e.lat, e.lon]), z: window.MDMap.getZoom(), pop: document.querySelector('.itl-pop').textContent }; });
ok(at.d < 3000 && at.z >= 12, 'frise : la carte est sur Massada (' + Math.round(at.d) + ' m du point, zoom ' + at.z + ')');
ok(/מצדה/.test(at.pop) && /73/.test(at.pop), 'frise : bulle « נפילת מצדה · 73 »');
ok(await page.locator('.itl-pop a[href="site3d.html?site=masada"]').count() === 1, 'frise : lien vers Massada 3D');
ok(/event=masada_falls/.test(page.url()), 'frise : lien partageable ?event=masada_falls');
await shot('10b-frise-massada');
await reveal('elijah_carmel'); await page.click('#itl [data-id="elijah_carmel"]');
await page.waitForFunction(() => /מסורת/.test(document.querySelector('.itl-pop')?.textContent || ''), null, { timeout: 15000 });
ok(true, 'frise : Élie au Carmel marqué « מסורת » (tradition)');
await reveal('qeiyafa'); await page.click('#itl [data-id="qeiyafa"]');
await page.waitForFunction(() => /חורבת קייאפה/.test(document.querySelector('.itl-pop')?.textContent || ''), null, { timeout: 15000 });
ok(await page.locator('.itl-pop details summary').count() === 1 && /מקור/.test(await page.textContent('.itl-pop')), 'frise : « לפרטים נוספים » et source');
ok(/גלית/.test(await page.evaluate(() => document.querySelector('.itl-pop details p').textContent)), 'Qeiyafa : David et Goliath mentionnés');
await page.click('#itlBattles');
const nb = await page.evaluate(() => window.MDTimeline.events.filter(e => e.battle).length);
ok(nb >= 25 && nb < nEv, 'frise : filtre ⚔️ — ' + nb + ' batailles');
await reveal('gamla_falls');
ok(await page.locator('#itl [data-id="gamla_falls"]').isVisible(), 'frise : Gamla parmi les batailles');
await page.click('#itl [data-id="gamla_falls"]');
await page.waitForFunction(() => /גמלא/.test(document.querySelector('.itl-pop')?.textContent || ''), null, { timeout: 15000 });
await shot('10c-frise-batailles');
await page.click('#itlBattles');
// tremblements de terre : icône sismographe à chaque fois + filtre
const nq = await page.evaluate(() => window.MDTimeline.events.filter(e => e.quake).length);
ok(nq >= 6 && await page.locator('#itl .ev .qk').count() === nq, 'frise : ' + nq + ' tremblements de terre, chacun avec l’icône 〰');
await page.click('#itlQuakes');
const vq = await page.evaluate(() => [...document.querySelectorAll('#itl .ev')].filter(b => getComputedStyle(b).display !== 'none' && !b.querySelector('.qk')).length);
ok(vq === 0 && await page.locator('#itl .ev .qk:visible').count() >= 1, 'frise : filtre séismes — seuls les tremblements de terre restent');
await page.click('#itlBig [data-b="3"]'); await page.click('#itlPer [data-e="umayyad"]'); await page.click('#itl [data-id="earthquake_749"]');
await page.waitForSelector('.itl-pulse.quake', { timeout: 15000 }); await page.waitForFunction(() => /749/.test(document.querySelector('.itl-pop')?.textContent || ''), null, { timeout: 15000 });
{ const t = await page.textContent('.itl-pop'), n = await page.locator('.itl-pop .qk').count(); ok(/749/.test(t) && n === 1, 'frise : 749 — bulle avec icône, ondes sur la carte (' + n + ' icône) ' + (/749/.test(t) ? '' : t.slice(0, 80))); }
await shot('10d-frise-seismes');
await page.click('#itlQuakes');
await page.click('#itlHide');
ok(await page.locator('#itl').isHidden() && await page.locator('.itl-open').isVisible(), 'frise : masquable, bouton pour la rouvrir');
await page.click('.itl-open');
// 📍 recherche de n'importe quel endroit (OpenStreetMap / Nominatim, réponse simulée) + nos arrêts
let nomCalls = 0;
await page.route(/nominatim\.openstreetmap\.org/, r => { nomCalls++; r.fulfill({ json: [{ name: 'עין כרם', display_name: 'עין כרם, ירושלים, מחוז ירושלים, ישראל', lat: '31.768', lon: '35.160', boundingbox: ['31.760', '31.776', '35.150', '35.170'] }] }); });
if (await page.locator('#searchRow').isHidden()) await page.click('#searchBtn');
await page.fill('#q', 'סטף'); await page.waitForSelector('#psr:not([hidden]) button', { timeout: 10000 });
ok((await page.textContent('#psr')).includes('בסיורים שלנו') && (await page.textContent('#psr')).includes('סטף'), 'recherche : nos arrêts en tête (סטף)');
await page.fill('#q', 'עין כרם'); await page.press('#q', 'Enter');
await page.waitForFunction(() => [...document.querySelectorAll('#psr button')].some(b => b.textContent.includes('עין כרם') && b.textContent.includes('ירושלים')), null, { timeout: 10000 });
ok(nomCalls >= 1 && (await page.textContent('#psr')).includes('OpenStreetMap'), 'recherche : n’importe quel endroit via OpenStreetMap, crédit affiché');
await page.locator('#psr button', { hasText: 'מחוז ירושלים' }).click(); await page.waitForTimeout(1200);
ok(await page.locator('.ps-pin').count() === 1 && await page.locator('#psr').isHidden() && (await page.inputValue('#q')) === '', 'recherche : la carte va à l’endroit, repère posé, filtre vidé');
await shot('10e-recherche-lieu');
// mots-clés : « כל בתי הכנסת מימי בית שני » et « synagogue bayit 2 »
const pk = await page.evaluate(() => [window.MDPlaceSearch.parseKw('כל בתי הכנסת מימי בית שני'), window.MDPlaceSearch.parseKw('synagogue bayit 2'), window.MDPlaceSearch.parseKw('מבצרים צלבנים')]);
ok(pk[0].hit.join('+') === 'בתי כנסת+בית שני' && !pk[0].free.length && pk[1].hit.length === 2 && pk[2].hit.join('+') === 'מבצרים+צלבנית', 'mots-clés : type + époque reconnus (hébreu, français/anglais, « bayit 2 »)');
await page.fill('#q', 'כל בתי הכנסת מימי בית שני'); await page.waitForSelector('#psr .kwh', { timeout: 10000 });
const nSyn = await page.locator('#psr [data-i]').count();
{ const t = await page.textContent('#psr'), first = await page.textContent('#psr [data-i="0"]'); ok(nSyn >= 5 && ['עיר דוד', 'גמלא', 'מצדה', 'הרודיון'].every(x => t.includes(x)) && first.includes('✓') && t.includes('🏛️'), 'mots-clés : synagogues du Second Temple — ' + nSyn + ' lieux (Cité de David, Gamla, Massada, Hérodion…), sites 3D compris, preuve affichée'); }
await page.fill('#q', 'בית כנסת בית שני ירושלים'); await page.waitForTimeout(400);
{ const t = await page.textContent('#psr'); ok(t.includes('עיר דוד') && t.includes('הרודיון') && !t.includes('גמלא') && t.includes('ירושלים'), 'mots-clés : « … ירושלים » = région de Jérusalem (20 km) : Cité de David, Hérodion, pas Gamla'); }
// la carte se filtre toute seule, même en tapant lettre par lettre (avant : zoom sur des épingles « בית… » au Liban)
await page.fill('#q', ''); await page.waitForTimeout(300); await page.click('#q'); await page.keyboard.type('בית שני בית כנסת ירושלים', { delay: 60 }); await page.waitForTimeout(2000);
{ const c = await page.evaluate(() => window.MDMap.getCenter()); ok(await page.locator('.ps-hit').count() >= 2 && Math.hypot((c.lat - 31.75) * 111, (c.lng - 35.23) * 94.6) < 25, 'mots-clés : la carte va seule sur les résultats de Jérusalem (centre ' + c.lat.toFixed(2) + ',' + c.lng.toFixed(2) + ')'); }
{ const q = await page.evaluate(() => [window.MDPlaceSearch.parseKw('איפה יש בתי כנסת מימי בית שני'), window.MDPlaceSearch.parseKw('מתי נבנתה קיסריה'), window.MDPlaceSearch.parseKw('où sont les mosaïques byzantines')]);
  ok(q[0].hit.join('+') === 'בתי כנסת+בית שני' && !q[0].free.length && q[1].free.join('+') === 'נבנתה+קיסריה' && q[2].hit.join('+') === 'פסיפסים+ביזנטית' && !q[2].free.length, 'questions : מתי / איפה / où… retirés, pluriels reconnus'); }
await page.fill('#q', 'מתי נבנתה קיסריה'); await page.waitForTimeout(400);
ok((await page.textContent('#psr')).includes('קיסריה'), 'question libre « מתי נבנתה קיסריה » : réponses tirées du cours');
await page.evaluate(() => window.MDPlaceSearch.clearHits());
await page.fill('#q', 'כל בתי הכנסת מימי בית שני'); await page.waitForTimeout(400);
await shot('10f-mots-cles');
await page.click('#psr [data-all]'); await page.waitForTimeout(1200);
ok(await page.locator('.ps-hit').count() === nSyn, 'mots-clés : « tout montrer sur la carte » — repères numérotés');
await page.evaluate(() => window.MDPlaceSearch.clearHits());
await page.click('.ps-pin span'); ok(await page.locator('.ps-pin').count() === 0, 'recherche : ✕ retire le repère');
// toucher un résultat ouvre une fiche avec les détails et un retour à la liste
await page.fill('#q', 'בית כנסת בית שני'); await page.waitForSelector('#psr .kwh', { timeout: 10000 });
await page.click('#psr [data-i="0"]'); await page.waitForTimeout(900);
{ const h = await page.textContent('#sheetHead'), b = await page.textContent('#sheetBody'); ok(h.includes('חזרה לתוצאות') && b.length > 40, 'résultat 1 : fiche avec détails + « חזרה לתוצאות »'); }
await page.click('#sheetHead [data-back]'); await page.waitForTimeout(700);
ok(!(await page.locator('#psr').isHidden()) && await page.locator('#psr [data-i]').count() > 1, 'retour : la liste des résultats revient');
{ const n = await page.locator('#psr [data-i]').count(); let i = 0; for (; i < n; i++) if ((await page.textContent(`#psr [data-i="${i}"]`)).includes('📝')) break;
  await page.click(`#psr [data-i="${i}"]`); await page.waitForTimeout(900);
  ok((await page.textContent('#sheetBody')).includes('מה אומר החומר'), 'site d’examen : la fiche montre d’abord les phrases du cours qui répondent'); }
await page.click('#closeSheet'); await page.evaluate(() => window.MDPlaceSearch.clearHits());
await page.fill('#q', ''); await page.dispatchEvent('#q', 'input'); await page.waitForTimeout(300);

// 11. Catalogue : compteurs calculés
await page.goto(base + 'tour-catalog.html');
await page.waitForFunction(() => document.getElementById('sQ').textContent !== '…');
ok((await page.locator('#sQ').textContent()) === String(quiz.questions.length), 'catalogue : compteur de questions dynamique');

await browser.close(); server.close();
if (errors.length) { console.log('\n' + errors.join('\n')); process.exit(1); }
console.log('\nTout est vert ✔');
