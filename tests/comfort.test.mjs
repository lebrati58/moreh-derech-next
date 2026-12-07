// Mode Confort et modes de l'accueil : contrôles statiques (le comportement est vérifié par tests/modes-browser.mjs).
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, readdirSync } from 'node:fs';
const read = f => readFileSync(new URL('../public/' + f, import.meta.url), 'utf8');
const PAGES = ['index', 'guided-tour', 'parta', 'history', 'architecture', 'campus', 'journey', 'sadna', 'exam', 'solo', 'play'];

test('comfort.js chargé dans le <head> des pages de jeu (avant l’affichage)', () => {
  for (const p of PAGES) {
    const h = read(p + '.html'), i = h.indexOf('comfort.js');
    assert.ok(i > 0 && i < h.indexOf('</head>'), p + '.html');
  }
  assert.match(read('index.html'), /<script src="comfort\.js" data-scope="home"><\/script>/);
});

test('lecture à voix haute partout : toutes les pages élèves chargent comfort.js ; les pages non prévues pour le zoom en portée « read »', () => {
  const TEAM = ['admin', 'moderation', 'inbox', 'rtg-preview', 'rtg-sites-before'];
  const all = readdirSync(new URL('../public/', import.meta.url)).filter(f => f.endsWith('.html')).map(f => f.slice(0, -5));
  for (const p of all) {
    const h = read(p + '.html'), i = h.indexOf('comfort.js');
    if (TEAM.includes(p)) { assert.equal(i, -1, p + '.html : page d’équipe, sans bouton d’écoute'); continue; }
    assert.ok(i > 0, p + '.html charge comfort.js');
  }
  for (const p of ['map', 'world3d', 'jerusalem3d', 'site3d', 'rtg', 'guide']) assert.match(read(p + '.html'), /<script src="comfort\.js" data-scope="read"><\/script>/, p + '.html');
  const c = read('comfort.js');
  assert.match(c, /function pageText\(/); assert.match(c, /readPage: readPage/);
  assert.doesNotMatch(c, /\(\?<[=!]/, 'pas de « lookbehind » : les anciens iPhone ne le comprennent pas et tout le script tomberait');
  assert.match(read('map.html'), /window\.MDComfortPage=function/);
});

test('comfort.js disponible hors ligne (service worker)', () => {
  const sw = read('sw.js');
  assert.match(sw, /'\.\/comfort\.js'/);
  assert.match(sw, /const CACHE = 'mdl-next-v\d+-[a-z0-9-]+'/);
});

test('le chronomètre n’est désactivable que dans les quiz d’entraînement', () => {
  assert.match(read('parta-app.js'), /MDComfort\.noTimer\(\)/);
  assert.match(read('architecture/app.js'), /MDComfort\.noTimer\(\)/);
  assert.match(read('history-app.js'), /cfg\.mode !== 'exam' && window\.MDComfort && MDComfort\.noTimer\(\)/);
  for (const f of ['campus/campus-app.js', 'exam/exam-app.js']) assert.doesNotMatch(read(f), /noTimer/, f + ' garde son chronomètre');
});

test('comfort.js : réglages locaux uniquement, 4 langues complètes', () => {
  const c = read('comfort.js');
  assert.doesNotMatch(c, /fetch\(|XMLHttpRequest|sendBeacon|supabase/i, 'rien n’est envoyé');
  const keys = l => [...c.matchAll(new RegExp(l + ': \\{([^}]*)\\}', 'g'))].map(m => [...m[1].matchAll(/(\w+): '/g)].map(x => x[1]).sort().join());
  const he = keys('he')[0];
  assert.ok(he && he.split(',').length >= 20);
  for (const l of ['fr', 'en', 'ru']) assert.equal(keys(l)[0], he, l);
});

test('accueil : 4 modes, rien n’est supprimé, la visite guidée montre tout', () => {
  const h = read('index.html');
  assert.match(h, /\['amateur','explorer','doctorant','guide'\]/);
  assert.match(h, /html:not\(\.ob-touring\) \.mode-hidden\{display:none!important\}/);
  assert.doesNotMatch(h, /\.remove\(\)|removeChild/, 'les blocs sont masqués, jamais retirés');
  const ob = read('onboarding.js');
  assert.match(ob, /classList\.add\('ob-touring'\)/); assert.match(ob, /classList\.remove\('ob-touring'\)/);
  for (const l of ['he', 'fr', 'en', 'ru']) assert.match(h, new RegExp(' ' + l + ":\\{title:'"), l);
});
