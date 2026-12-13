// tools/i18n-extract.mjs — liste les textes hébreux de l'interface qui n'ont pas encore de traduction.
//   node tools/i18n-extract.mjs fr            → résumé par page
//   node tools/i18n-extract.mjs fr map        → liste les textes de map.html à traduire (JSON)
//   node tools/i18n-extract.mjs fr --write    → écrit tmp/i18n-todo/<page>.json pour chaque page
// Les textes viennent de la page HTML et des scripts locaux qu'elle charge (hors vendor/).
// Un script chargé par au moins 2 pages va dans le dictionnaire « common ».
import fs from 'node:fs';
import path from 'node:path';

const PUB = path.resolve('public');
const lang = process.argv[2] || 'fr';
const only = process.argv[3] && !process.argv[3].startsWith('--') ? process.argv[3] : null;
const write = process.argv.includes('--write');
const HEB = /[֐-׿]/;
const norm = (s) => s.replace(/[‎‏‪-‮]/g, '').replace(/\s+/g, ' ').trim();

export function cut(piece) {
  // restes de balises coupées par le découpage (« " style="…">texte », « texte <a href=" »)
  piece = piece.replace(/^[^<>]*?"\s*[\w-]+="[^"]*"[^<>]*>/, '').replace(/^[^<>\u0590-\u05FF]*"[^<>"]*>/, '').replace(/<[^>]*$/, '');
  const k = norm(piece);
  if (!HEB.test(k)) return null;
  return k;
}

function fromHtml(src) {
  const out = new Set();
  const noScript = src.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
  for (const m of noScript.matchAll(/>([^<]+)</g)) { const k = cut(m[1]); if (k) out.add(k); }
  for (const m of noScript.matchAll(/\s(?:placeholder|title|aria-label|alt|data-title|data-tip|value|content)="([^"]*)"/g)) { const k = cut(m[1]); if (k) out.add(k); }
  return out;
}

function fromJs(src) {
  const out = new Set();
  // littéraux '...' "..." `...` (sans analyse complète : suffisant pour repérer les textes visibles)
  const re = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g;
  for (const m of src.matchAll(re)) {
    const s = m[1] ?? m[2] ?? m[3] ?? '';
    if (!HEB.test(s)) continue;
    for (const piece of s.split(/<[^>]*>|\$\{[^}]*\}|\\n|\\t/)) {
      const k = cut(piece.replace(/\\(['"`])/g, '$1'));
      if (k) out.add(k);
    }
  }
  return out;
}

function fromHtmlInlineScripts(src) {
  const out = new Set();
  for (const m of src.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)) for (const k of fromJs(m[1])) out.add(k);
  return out;
}

// Déjà traduits par leurs propres dictionnaires (4 langues) : l'accueil, la visite guidée d'accueil et la barre du bas.
const SELF = new Set(['index.html']), SELF_JS = new Set(['onboarding.js', 'tabbar.js']);
const pages = fs.readdirSync(PUB).filter((f) => f.endsWith('.html') && !SELF.has(f)).sort();
const jsUse = {};   // script -> pages
const perPage = {}; // page -> Set
const perJs = {};   // script -> Set
for (const f of pages) {
  const page = f.replace(/\.html$/, '');
  const html = fs.readFileSync(path.join(PUB, f), 'utf8');
  perPage[page] = new Set([...fromHtml(html), ...fromHtmlInlineScripts(html)]);
  for (const m of html.matchAll(/<script[^>]*\ssrc="([^"?#]+)[^"]*"/g)) {
    const s = m[1];
    if (/^(https?:|vendor\/)/.test(s) || !s.endsWith('.js') || s === 'i18n.js' || SELF_JS.has(s)) continue;
    const file = path.join(PUB, s);
    if (!fs.existsSync(file)) continue;
    (jsUse[s] ||= new Set()).add(page);
    perJs[s] ||= fromJs(fs.readFileSync(file, 'utf8'));
  }
}
const common = new Set();
// Noms de circuits, de régions, de thèmes et d'étapes (données JSON) : ils s'affichent sur plusieurs pages.
{
  const J = (f) => JSON.parse(fs.readFileSync(path.join(PUB, f), 'utf8'));
  const add = (v) => { if (typeof v === 'string') { const k = cut(v); if (k) common.add(k); } };
  const sc = J('siyurim-catalog.json');
  for (const t of sc.tours) { add(t.title); (t.stops || []).forEach(add); add(t.status); }
  for (const t of J('tour-catalog.json').tours) { add(t.title); add(t.note); }
  const pl = J('places.json');
  Object.values(pl.regions).forEach(add); Object.values(pl.themes).forEach(add);
  for (const t of Object.values(pl.tours)) for (const st of t.stops) add(st.name);
}
for (const [s, set] of Object.entries(perJs)) {
  if (jsUse[s].size >= 2) for (const k of set) common.add(k);
  else for (const p of jsUse[s]) for (const k of set) perPage[p].add(k);
}

function loadDict(name) {
  const file = path.resolve('content/i18n', lang, name + '.json');
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
}
const dictCommon = loadDict('common');
const rulesRx = (loadDict('_rules')).rules || [];
const rx = rulesRx.map(([p]) => new RegExp(p));
const known = (k, d) => k in dictCommon || k in d || rx.some((r) => r.test(k));

const result = { common: [...common].filter((k) => !known(k, {})) };
for (const page of Object.keys(perPage)) {
  const d = loadDict(page);
  // ce qui est déjà en common n'est pas redemandé
  result[page] = [...perPage[page]].filter((k) => !known(k, d) && !common.has(k));
}
if (write) {
  fs.mkdirSync('tmp/i18n-todo', { recursive: true });
  for (const [p, list] of Object.entries(result)) fs.writeFileSync(`tmp/i18n-todo/${p}.json`, JSON.stringify(list, null, 1));
}
if (only) { console.log(JSON.stringify(result[only] ?? [], null, 1)); process.exit(0); }
let total = 0;
for (const [p, list] of Object.entries(result).sort((a, b) => b[1].length - a[1].length)) {
  if (list.length) console.log(String(list.length).padStart(5), p);
  total += list.length;
}
console.log(String(total).padStart(5), 'TOTAL à traduire');
if (process.argv.includes('--check') && total > 0) process.exit(1);
