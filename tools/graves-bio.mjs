// Ajoute à chaque tombe juive de public/graves/graves.json une courte fiche « מי היה » :
// description Wikidata (hébreu) + début de l'article Wikipédia en hébreu (CC BY-SA, avec lien).
// Personne trouvée par : who (Wikidata), la tombe sur Wikidata (P547 « commémore », P138 « nommé d'après »),
// l'article Wikipédia de la tombe, ou le nom (« קבר רבי מאיר » → « רבי מאיר »), seulement si l'article est sur un être humain (Q5).
// Usage : node tools/graves-bio.mjs   (Internet ; exécuté par .github/workflows/graves.yml après build-graves.mjs)
import { readFile, writeFile } from 'node:fs/promises';
const F = new URL('../public/graves/graves.json', import.meta.url);
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = async (base, params) => {
  const u = base + '?' + new URLSearchParams({ format: 'json', formatversion: '2', ...params });
  for (let i = 0; i < 4; i++) { try { const r = await fetch(u, { headers: { 'User-Agent': UA } }); if (r.ok) return r.json(); console.log('HTTP', r.status); } catch (e) { console.log(e.message); } await sleep(4000); }
  return null;
};
const WP = 'https://he.wikipedia.org/w/api.php', WD = 'https://www.wikidata.org/w/api.php';
const chunks = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
const val = (e, p) => (e?.claims?.[p] || []).map(c => c.mainsnak?.datavalue?.value?.id).filter(Boolean);

const d = JSON.parse(await readFile(F, 'utf8'));
const ALIAS = JSON.parse(await readFile(new URL('./graves-bio-alias.json', import.meta.url), 'utf8')); delete ALIAS._doc;
const J = d.places.filter(p => p.rel === 'jewish');
const ent = {};
const getEnt = async ids => { ids = [...new Set(ids)].filter(id => id && !ent[id]); for (const c of chunks(ids, 50)) { const j = await api(WD, { action: 'wbgetentities', ids: c.join('|'), props: 'claims|sitelinks|descriptions', sitefilter: 'hewiki', languages: 'he' }); if (j) Object.assign(ent, j.entities); } };
const isHuman = q => val(ent[q], 'P31').includes('Q5');
const heTitle = q => ent[q]?.sitelinks?.hewiki?.title || null;

// 1. articles Wikipédia connus → élément Wikidata
const wpTitles = [...J.map(p => /^he:(.+)$/.exec(p.wp || '')?.[1]).filter(Boolean), ...Object.values(ALIAS)];
const titleToQ = {};
for (const c of chunks([...new Set(wpTitles)], 50)) {
  const j = await api(WP, { action: 'query', titles: c.join('|'), prop: 'pageprops', ppprop: 'wikibase_item', redirects: '1' }); if (!j) continue;
  const red = Object.fromEntries((j.query.redirects || []).map(r => [r.to, r.from]));
  for (const p of j.query.pages || []) if (p.pageprops?.wikibase_item) { titleToQ[p.title] = p.pageprops.wikibase_item; if (red[p.title]) titleToQ[red[p.title]] = p.pageprops.wikibase_item; }
}
// 2. tombes sans lien : on essaie le nom, sans « קבר / ציון / מערת … »
const strip = s => String(s || '').replace(/\s*\(.*?\)\s*/g, ' ').replace(/^(קבר|קברי|ציון|מערת|מערת קבורת|אוהל|מקום קבורת|בית הקברות של)\s+/, '').replace(/^ה(?=רב )/, '').trim();
const nameOnly = J.map(p => strip(p.n.he || p.n.name)).filter(s => s.length >= 4); // aussi pour les tombes qui n'ont qu'un article « lieu »
const nameToQ = {};
for (const c of chunks([...new Set(nameOnly)], 50)) {
  const j = await api(WP, { action: 'query', titles: c.join('|'), prop: 'pageprops', ppprop: 'wikibase_item|disambiguation', redirects: '1' }); if (!j) continue;
  const red = {}; for (const r of j.query.redirects || []) red[r.to] = (red[r.to] || []).concat(r.from);
  const norm = Object.fromEntries((j.query.normalized || []).map(n => [n.to, n.from]));
  for (const p of j.query.pages || []) { if (!p.pageprops?.wikibase_item || p.pageprops.disambiguation !== undefined) continue; for (const t of [p.title, ...(red[p.title] || [])]) nameToQ[norm[t] || t] = p.pageprops.wikibase_item; }
}
// 3. Wikidata : tombes et candidats
await getEnt([...J.map(p => p.who), ...J.map(p => p.wd), ...Object.values(titleToQ), ...Object.values(nameToQ)]);
await getEnt(Object.values(ent).flatMap(e => [...val(e, 'P547'), ...val(e, 'P138')]));
// 4. choix de la personne (ou, à défaut, de l'article sur le lieu)
const pick = p => {
  const al = ALIAS[p.n.he || p.n.name]; if (al && titleToQ[al] && heTitle(titleToQ[al])) return { q: titleToQ[al], kind: /^(קבר|קברי|מערת)/.test(al) ? 'site' : 'person' };
  if (p.who && heTitle(p.who)) return { q: p.who, kind: 'person' };
  for (const q of [p.wd, titleToQ[/^he:(.+)$/.exec(p.wp || '')?.[1]]].filter(Boolean)) {
    const per = [...val(ent[q], 'P547'), ...val(ent[q], 'P138')].find(x => isHuman(x) && heTitle(x)); if (per) return { q: per, kind: 'person' };
    if (isHuman(q) && heTitle(q)) return { q, kind: 'person' };
  }
  const nq = nameToQ[strip(p.n.he || p.n.name)]; if (nq && isHuman(nq) && heTitle(nq)) return { q: nq, kind: 'person', byName: 1 };
  for (const q of [p.wd, titleToQ[/^he:(.+)$/.exec(p.wp || '')?.[1]]].filter(Boolean)) if (heTitle(q)) return { q, kind: 'site' };
  return null;
};
const chosen = new Map(); for (const p of J) { const c = pick(p); if (c) chosen.set(p.id, c); }
// 5. début des articles
const ext = {};
for (const c of chunks([...new Set([...chosen.values()].map(c => heTitle(c.q)))], 20)) {
  const j = await api(WP, { action: 'query', titles: c.join('|'), prop: 'extracts', exintro: '1', explaintext: '1', exsentences: '3', redirects: '1' }); if (!j) continue;
  const red = {}; for (const r of j.query.redirects || []) red[r.to] = r.from;
  for (const p of j.query.pages || []) if (p.extract) { ext[p.title] = p.extract; if (red[p.title]) ext[red[p.title]] = p.extract; }
}
const clean = s => { s = s.replace(/\s*\([^()]*\)/g, '').replace(/\s+/g, ' ').trim(); if (s.length > 420) { const cut = s.slice(0, 420); s = cut.slice(0, Math.max(cut.lastIndexOf('. '), 200) + 1); } return s; };
let n = 0, np = 0;
for (const p of d.places) {
  delete p.bio; const c = chosen.get(p.id); if (!c) continue;
  const t = heTitle(c.q), x = ext[t] ? clean(ext[t]) : '', desc = ent[c.q]?.descriptions?.he?.value || '';
  if (!x && !desc) continue;
  p.bio = { t, k: c.kind, ...(desc ? { d: desc } : {}), ...(x ? { x } : {}), ...(c.byName ? { byName: 1 } : {}) };
  n++; if (c.kind === 'person') np++;
}
await writeFile(F, JSON.stringify(d) + '\n');
console.log('tombes juives', J.length, '; fiche « מי היה »', n, '(dont', np, 'sur la personne,', n - np, 'sur le lieu) ; sans article', J.length - n);
