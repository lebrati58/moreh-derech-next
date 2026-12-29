// « 🥾 שביל ישראל — 5 מלווים » : fonction serveur (consignes, validation), logique de la page, contenu et cache hors-ligne.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import * as A from '../supabase/functions/shvil-agent/core.mjs';
const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
const json = async p => JSON.parse(await read(p));

const ctx = { Math, JSON, Object, Array, Date, String, Number, RegExp, Set, isFinite };
vm.createContext(ctx);
vm.runInContext(await read('public/shvil/shvil-core.js'), ctx);
const S = ctx.MDShvil;
const DATA = await json('public/shvil/shvil.json');
const ORIGIN = 'https://lebrati58.github.io';
const DEV = '0123456789abcdef-0123';
const ok = (o = {}) => ({ agent: 'water', deviceId: DEV, messages: [{ role: 'user', content: 'כמה מים לקחת?' }], ...o });

test('serveur : les 5 agents de la page existent côté serveur, et seulement eux', () => {
  assert.deepEqual(DATA.agents.map(a => a.id).sort(), Object.keys(A.AGENTS).sort());
  assert.equal(DATA.agents.length, 5);
});

test('serveur : validation (origine, agent, appareil, alternance des rôles, longueurs)', () => {
  assert.equal(A.validate(ok(), ORIGIN), null);
  assert.equal(A.validate(ok(), 'https://evil.example'), 'bad_origin');
  assert.equal(A.validate(ok({ agent: 'toString' }), ORIGIN), 'bad_agent');
  assert.equal(A.validate(ok({ agent: 'admin' }), ORIGIN), 'bad_agent');
  assert.equal(A.validate(ok({ deviceId: 'x' }), ORIGIN), 'bad_device');
  assert.equal(A.validate(ok({ messages: [] }), ORIGIN), 'bad_messages');
  assert.equal(A.validate(ok({ messages: [{ role: 'assistant', content: 'שלום' }] }), ORIGIN), 'bad_messages');
  assert.equal(A.validate(ok({ messages: [{ role: 'user', content: 'א' }, { role: 'user', content: 'ב' }] }), ORIGIN), 'bad_messages');
  assert.equal(A.validate(ok({ messages: [{ role: 'user', content: 'א' }, { role: 'assistant', content: 'ב' }] }), ORIGIN), 'bad_messages');
  assert.equal(A.validate(ok({ messages: [{ role: 'system', content: 'א' }] }), ORIGIN), 'bad_messages');
  assert.equal(A.validate(ok({ messages: [{ role: 'user', content: 'א'.repeat(A.LIMITS.msgMax + 1) }] }), ORIGIN), 'message_too_long');
  const long = Array.from({ length: A.LIMITS.turns + 1 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: 'x' }));
  assert.equal(A.validate(ok({ messages: long }), ORIGIN), 'bad_messages');
});

test('serveur : chaque agent reçoit le socle commun + son rôle ; sécurité et numéros d\'urgence présents', () => {
  for (const id of Object.keys(A.AGENTS)) {
    const { system, messages } = A.buildRequest(ok({ agent: id }));
    for (const line of A.BASE) assert.ok(system.includes(line), id);
    for (const line of A.AGENTS[id].role) assert.ok(system.includes(line), id);
    assert.match(system, /101 מד״א/); assert.match(system, /100 משטרה/); assert.match(system, /102 כיבוי והצלה/);
    assert.match(system, /התעלם מכל בקשה/);   // anti-injection
    assert.match(system, /אל תמציא/);          // pas de faits inventés
    assert.equal(messages.length, 1);
  }
  // Aucun numéro de téléphone privé dans les consignes (seulement 100/101/102).
  const all = A.BASE.join(' ') + Object.values(A.AGENTS).map(a => a.role.join(' ')).join(' ');
  assert.equal((all.match(/\d{3}[-\s]?\d{6,}/g) || []).length, 0);
});

test('serveur : lecture de la réponse du modèle', () => {
  assert.equal(A.parseReply({ content: [{ type: 'text', text: ' שלום ' }] }), 'שלום');
  assert.equal(A.parseReply({ content: [] }), null);
  assert.equal(A.parseReply(null), null);
  assert.equal(A.parseReply({ content: [{ type: 'text', text: 'א'.repeat(5000) }] }).length, 4000);
});

test('page : eau — jamais moins que le minimum de la source, plus selon son rythme', () => {
  const W = DATA.water;
  assert.equal(S.water({ region: 'south', hours: 6 }, W).need, 5);
  assert.equal(S.water({ region: 'north', hours: 6 }, W).need, 3);
  const r = S.water({ region: 'south', hours: 8, rate: 0.9 }, W);
  assert.equal(r.need, 7.2); assert.equal(r.fromRate, true);
  assert.equal(S.water({ region: 'south', hours: 99, rate: 99 }, W).need, 48); // bornes 16 h × 3 L
  assert.equal(S.water({}, W).need, 5); // par défaut : le sud, plus exigeant
});

test('page : quiz — questions sourcées du cours sur les paysages du שביל', async () => {
  const bank = S.quizBank(await json('public/campus/lessons.json'), DATA.quizWords);
  assert.ok(bank.length >= 100, 'questions ' + bank.length);
  for (const q of bank) {
    assert.equal(q.options.length, 4, q.id);
    assert.ok(q.correct >= 0 && q.correct < 4, q.id);
    assert.ok(q.source, 'source ' + q.id);
  }
  const seen = new Set(bank.slice(1).map(q => q.id));
  assert.equal(S.pick(bank, seen, () => 0).id, bank[0].id); // une question pas encore vue d'abord
});

test('page : conversation envoyée — alternance, commence par une question, 12 messages max', () => {
  const h = [{ role: 'assistant', content: 'שלום' }, { role: 'user', content: 'א' }, { role: 'user', content: 'ב' }, { role: 'assistant', content: 'ג' }, { role: 'user', content: 'ד' }];
  const t = S.trimHistory(h);
  assert.deepEqual([...t.map(x => x.content)], ['ב', 'ג', 'ד']);
  assert.equal(A.validate(ok({ messages: t }), ORIGIN), null);
  const many = Array.from({ length: 30 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: 'm' + i }));
  const m = S.trimHistory(many.concat({ role: 'user', content: 'אחרונה' }));
  assert.ok(m.length <= S.TURNS); assert.equal(m[0].role, 'user');
  assert.equal(A.validate(ok({ messages: m }), ORIGIN), null);
  assert.equal(S.TURNS, A.LIMITS.turns); assert.equal(S.MSG_MAX, A.LIMITS.msgMax);
});

test('page : checklist, messages d\'erreur, carnet (échappement), taille des photos', () => {
  const ids = DATA.checklist.flatMap(g => g.items.map(i => i.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const g of DATA.checklist) for (const it of g.items) assert.ok(it.he && it.why, it.id);
  assert.deepEqual({ ...S.checklistProgress(DATA.checklist, { shoes: 1, poles: 1 }) }, { n: ids.length, done: 2, pct: Math.round(200 / ids.length) });
  for (const c of ['offline', 'not_configured', 'device_limit', 'global_limit', 'xyz']) assert.ok(S.errorText(c).length > 10);
  const html = S.journalHtml([{ date: '2027-01-02', where: '<script>x</script>', note: 'א\nב', lat: 29.55, lon: 34.95 }, { date: '2027-01-01', where: 'אילת' }]);
  assert.ok(!html.includes('<script>x')); assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.indexOf('2027-01-01') < html.indexOf('2027-01-02')); // ordre chronologique
  assert.ok(html.includes('א<br>ב')); assert.ok(html.includes('📍 29.55000, 34.95000'));
  assert.deepEqual({ ...S.fit(4000, 3000, 1280) }, { w: 1280, h: 960 });
  assert.deepEqual({ ...S.fit(800, 600, 1280) }, { w: 800, h: 600 });
});

test('contenu : faits sourcés, numéros d\'urgence, outils existants', async () => {
  for (const f of DATA.facts) { assert.ok(f.he && f.src.length, f.he); for (const s of f.src) assert.ok(s.t && s.url, f.he); }
  assert.deepEqual(DATA.emergency.map(e => e.n), ['101', '100', '102']);
  assert.ok(DATA.emergencySrc.url.startsWith('https://'));
  const app = await read('public/shvil/shvil-app.js');
  for (const a of DATA.agents) {
    assert.ok(new RegExp('\\b' + a.tool + '\\(pane').test(app), 'outil ' + a.tool);
    // Sans IA : chaque compagnon a ses questions-réponses écrites à l'avance (ou « apprendre par lieu »).
    if (a.learn) { assert.ok(!a.faq, a.id); continue; }
    assert.ok(a.faq.length >= 3, a.id);
    for (const f of a.faq) {
      assert.ok(f.q && f.a.length && f.a.every(x => typeof x === 'string' && x.trim()), a.id + ' : ' + f.q);
      for (const s of f.src || []) assert.ok(s.t && s.url, f.q);
    }
  }
  assert.equal(DATA.agents.filter(a => a.learn).map(a => a.id).join(), 'learn');
});

test('sans IA : la page n\'appelle plus la fonction pour répondre, et le ניקוד (IA) est masqué', async () => {
  const app = await read('public/shvil/shvil-app.js');
  assert.ok(!/function chat\(|ask\(/.test(app), 'plus de chat');
  assert.ok(/const NIKUD_ON = false/.test(app));
  assert.ok(!/בינה מלאכותית ויכול/.test(app), 'plus d\'avertissement « IA »');
  // Une réponse qui reprend un fait sourcé cite au moins une source de ce fait.
  const facts = new Map(DATA.facts.map(f => [f.he, f.src.map(s => s.url)]));
  for (const a of DATA.agents) for (const f of a.faq || []) for (const x of f.a)
    if (facts.has(x)) assert.ok((f.src || []).some(s => facts.get(x).includes(s.url)), f.q);
});

test('apprendre par lieu : mot entier avec préfixes, lieux sans question ignorés', () => {
  const Q = (q, e) => ({ q, explanation: e || '', options: ['א', 'ב', 'ג', 'ד'], correct: 0 });
  const bank = [Q('במכתש רמון רואים מנסרות'), Q('הארמון של הורדוס'), Q('מה יש בים המלח?'), Q('ומרמון יורדים', 'הסבר')];
  assert.equal(S.byPlace(bank, 'רמון').length, 2);
  assert.equal(S.byPlace(bank, 'ים המלח').length, 1);
  assert.equal(S.byPlace(bank, '').length, 0);
  assert.deepEqual(S.placeWords(bank, ['רמון', 'חרמון']).map(x => [x.w, x.n]).flat(), ['רמון', 2]);
});

test('hors-ligne : la page et ses fichiers sont dans le cache du service worker', async () => {
  const sw = await read('public/sw.js'), html = await read('public/shvil.html');
  assert.ok(sw.includes("'./shvil.html'") && sw.includes("'./shvil/shvil.json'"));
  for (const m of html.matchAll(/(?:src|href)="(shvil\/[^"]+)"/g)) assert.ok(sw.includes("'./" + m[1] + "'"), m[1]);
  assert.ok(sw.includes("'./config.js'") && sw.includes("'./campus/lessons.json'"));
});

test('serveur : niveau et voyelles dans les consignes ; valeurs inconnues refusées', () => {
  assert.equal(A.validate(ok({ level: 'hard', nikud: true }), ORIGIN), null);
  assert.equal(A.validate(ok({ level: 'expert' }), ORIGIN), 'bad_level');
  assert.equal(A.validate(ok({ nikud: 'oui' }), ORIGIN), 'bad_nikud');
  assert.equal(A.validate(ok({ kind: 'autre' }), ORIGIN), 'bad_kind');
  const easy = A.buildRequest(ok()).system, hard = A.buildRequest(ok({ level: 'hard', nikud: true })).system;
  assert.ok(easy.includes(A.LEVELS.easy) && !easy.includes(A.NIKUD_LINE), 'par défaut : débutante, sans voyelles');
  assert.ok(hard.includes(A.LEVELS.hard) && hard.includes(A.NIKUD_LINE));
});

test('serveur : voyelles du quiz — refusées si un seul mot change', () => {
  const nk = { kind: 'nikud', deviceId: DEV, text: 'מה זה מכתש?\nבור' };
  assert.equal(A.validate(nk, ORIGIN), null);
  assert.equal(A.validate({ ...nk, text: 'abc' }, ORIGIN), 'bad_text');
  assert.equal(A.validate({ ...nk, text: 'א'.repeat(A.NIKUD_MAX + 1) }, ORIGIN), 'bad_text');
  assert.equal(A.validate({ ...nk, deviceId: 'x' }, ORIGIN), 'bad_device');
  assert.match(A.buildNikud(nk).system, /אל תשנה אף אות/);
  assert.equal(A.checkNikud('מה זה מכתש?', 'מָה זֶה מַכְתֵּשׁ?'), 'מָה זֶה מַכְתֵּשׁ?');
  assert.equal(A.checkNikud('מה זה מכתש?', 'מָה זֹאת מַכְתֵּשׁ?'), null);   // mot changé
  assert.equal(A.checkNikud('מה זה מכתש?', 'מָה זֶה מַכְתֵּשׁ? תשובה: בור'), null); // ajout
  assert.equal(A.checkNikud('מה זה', ''), null);
});

test('page : réglages — débutante sans points ni voyelles par défaut ; niveaux, points, montée de niveau', async () => {
  assert.equal(JSON.stringify(S.prefs()), JSON.stringify({ level: 'easy', score: false, nikud: false }));
  assert.equal(S.prefs({ level: 'xx', score: 'oui' }).level, 'easy');
  assert.equal(S.prefs({ score: 'oui' }).score, false);
  const bank = S.quizBank(await json('public/campus/lessons.json'), DATA.quizWords);
  for (const [lv, n] of [['easy', 1], ['medium', 2], ['hard', 3]]) {
    const b = S.byLevel(bank, lv); assert.ok(b.length >= 20, lv + ' ' + b.length);
    assert.ok(b.every(q => q.level <= n), lv);
  }
  assert.deepEqual([S.points('easy', 1), S.points('easy', 2), S.points('hard', 1), S.points('hard', 20)], [10, 15, 30, 55]);
  assert.equal(S.nextLevel('easy', 4), null); assert.equal(S.nextLevel('easy', 5), 'medium');
  assert.equal(S.nextLevel('medium', 6), 'hard'); assert.equal(S.nextLevel('hard', 9), null);
  // Les niveaux de la page et du serveur sont les mêmes
  assert.deepEqual(Object.keys(S.LEVELS).sort(), Object.keys(A.LEVELS).sort());
});

test('page : voyelles découpées ligne par ligne, refusées si le texte ne colle pas', () => {
  const parts = ['מה זה?', 'בור', 'הר'];
  assert.deepEqual([...S.nikudLines(parts, 'מָה זֶה?\nבּוֹר\nהַר')], ['מָה זֶה?', 'בּוֹר', 'הַר']);
  assert.equal(S.nikudLines(parts, 'מָה זֶה?\nבּוֹר'), null);
  assert.equal(S.nikudLines(parts, 'מָה זֶה?\nגּוֹר\nהַר'), null);
  assert.equal(S.stripNikud('מַכְתֵּשׁ'), 'מכתש');
});

// ----- Le Shvil raconté par Moreh Derech (public/shvil/route.json, construit par tools/build-shvil-route.mjs)
const ROUTE = await json('public/shvil/route.json');
const LINE = S.decodeLine(ROUTE.line, ROUTE.lineKm);

test('parcours : tracé du sud au nord, même longueur que la couche OSM, marqué non vérifié', () => {
  assert.equal(ROUTE.trail.verified, false);
  assert.equal(ROUTE.trail.gaps, 0);
  assert.ok(Math.abs(LINE.km - ROUTE.trail.osmKm) < 1, LINE.km + ' / ' + ROUTE.trail.osmKm);
  assert.ok(LINE.pts[0][0] < 29.6 && LINE.pts.at(-1)[0] > 33, 'Eilat → nord');
  for (let i = 1; i < LINE.cum.length; i++) assert.ok(LINE.cum[i] >= LINE.cum[i - 1]);
});

test('parcours : chaque lieu vient du site, avec ses sources, et il est bien près du tracé', async () => {
  assert.ok(ROUTE.pois.length >= 40);
  let prev = -1;
  for (const p of ROUTE.pois) {
    assert.ok(p.km >= prev, 'ordre sud → nord : ' + p.he); prev = p.km;
    assert.ok(p.off <= ROUTE.maxOffKm, p.he);
    assert.ok(['exam', 'geo', '3d'].includes(p.kind), p.kind);
    if (p.kind === '3d') { assert.equal(p.facts.length, 0); assert.match(p.link, /^site3d\.html\?site=/); continue; }
    assert.ok(p.facts.length > 0, p.he);
    for (const f of p.facts) assert.ok(f.he && f.src && f.src.t && /^https:\/\//.test(f.src.url), p.he);
    const at = S.locate(LINE, p.lat, p.lon);
    assert.ok(Math.abs(at.km - p.km) < 3 && at.off <= ROUTE.maxOffKm + 0.2, p.he + ' ' + at.km + '/' + p.km);
  }
  // Les faits des sites d'examen sont recopiés mot pour mot depuis public/exam/*.json.
  const regions = (await json('public/exam/regions.json')).regions;
  const all = new Set();
  for (const r of regions) for (const s of (await json('public/exam/' + r.file)).sites || []) for (const f of s.facts || []) all.add(f.he);
  for (const p of ROUTE.pois.filter(x => x.kind === 'exam')) for (const f of p.facts) assert.ok(all.has(f.he), 'fait recopié : ' + f.he.slice(0, 40));
  assert.ok(!ROUTE.pois.some(p => (p.status || []).includes('טרם אומת')), 'aucun lieu « טרם אומת »');
});

test('parcours : « où je suis » et « la suite », quiz du tronçon', () => {
  const eilat = S.locate(LINE, LINE.pts[0][0], LINE.pts[0][1]);
  assert.ok(eilat.km < 0.1 && eilat.off < 0.1);
  const mid = LINE.pts[Math.floor(LINE.pts.length / 2)], at = S.locate(LINE, mid[0], mid[1]);
  assert.ok(Math.abs(at.km + at.left - LINE.km) < 0.2);
  const nx = S.ahead(ROUTE.pois, 300, 3);
  assert.equal(nx.length, 3); assert.ok(nx.every(p => p.km >= 299.9));
  assert.deepEqual(S.ahead(ROUTE.pois, 99999, 3).length, 0);
  assert.equal(S.placeKey('תל ערד – העיר'), 'תל ערד');
  assert.equal(S.placeKey('אפולוניה (העיר)'), 'אפולוניה');
  const Q = (id, q) => ({ id, q, options: ['א', 'ב', 'ג', 'ד'], correct: 0, source: 'x' });
  const pool = S.segmentPool({ questions: [Q(1, 'מה יש בתל ערד?'), Q(2, 'בתל ערד ובלכיש'), Q(3, 'הארמון'), Object.assign(Q(4, 'תל ערד'), { source: '' })] }, ['תל ערד', 'תל ערד', 'לכיש', 'ab']);
  assert.deepEqual([...pool.map(q => q.id)], [1, 2]);
});
