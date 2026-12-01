// Lit le modèle Wikipédia « תבנית:קברי צדיקים בארץ ישראל » : liens, coordonnées, élément Wikidata,
// et pour les articles sur une personne, le lieu d'inhumation (P119) et ses coordonnées.
// Sortie : public/graves/wiki-template.json (données brutes, pour comparer avec graves.json).
// Usage : node tools/wiki-kevarim.mjs   (Internet ; exécuté par .github/workflows/graves.yml)
import { writeFile, mkdir } from 'node:fs/promises';
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const TPL = 'תבנית:קברי צדיקים בארץ ישראל';
const api = async (base, params) => {
  const u = base + '?' + new URLSearchParams({ format: 'json', formatversion: '2', ...params });
  for (let i = 0; i < 4; i++) { try { const r = await fetch(u, { headers: { 'User-Agent': UA } }); if (r.ok) return r.json(); console.log('HTTP', r.status); } catch (e) { console.log(e.message); } await new Promise(r => setTimeout(r, 5000)); }
  throw new Error('API indisponible ' + u.slice(0, 120));
};
const WP = 'https://he.wikipedia.org/w/api.php', WD = 'https://www.wikidata.org/w/api.php';
// 1. wikitext du modèle (pour garder les sections) + pages liées
const raw = await api(WP, { action: 'parse', page: TPL, prop: 'wikitext|links' });
const wikitext = raw.parse.wikitext;
const titles = raw.parse.links.filter(l => l.ns === 0).map(l => l.title);
// section de chaque lien d'après le wikitext (|groupN = … |listN = …)
const section = {};
const groups = {}; for (const m of wikitext.matchAll(/\|\s*group(\d+)\s*=\s*([^\n|]+)/g)) groups[m[1]] = m[2].replace(/\[\[|\]\]|'''/g, '').trim();
for (const m of wikitext.matchAll(/\|\s*list(\d+)\s*=([\s\S]*?)(?=\n\s*\|\s*(?:group|list|below|above)\d*\s*=|\n\}\}\s*$)/g))
  for (const l of m[2].matchAll(/\[\[([^\]|#]+)(?:[^\]]*)\]\]/g)) section[l[1].trim()] = groups[m[1]] || '';
// 2. coordonnées + élément Wikidata (redirections suivies)
const pages = [];
for (let i = 0; i < titles.length; i += 50) {
  const j = await api(WP, { action: 'query', titles: titles.slice(i, i + 50).join('|'), prop: 'coordinates|pageprops', ppprop: 'wikibase_item', redirects: '1' });
  const redir = Object.fromEntries((j.query.redirects || []).map(r => [r.to, r.from]));
  for (const p of j.query.pages || []) if (!p.missing) pages.push({ title: p.title, from: redir[p.title] || p.title, pageid: p.pageid, wd: p.pageprops?.wikibase_item || null, lat: p.coordinates?.[0]?.lat ?? null, lon: p.coordinates?.[0]?.lon ?? null });
}
// 3. Wikidata : nature (P31), coordonnées (P625), lieu d'inhumation (P119), date de décès (P570)
const ent = {};
const getEnt = async ids => { for (let i = 0; i < ids.length; i += 50) { const j = await api(WD, { action: 'wbgetentities', ids: ids.slice(i, i + 50).join('|'), props: 'claims|labels', languages: 'he|en' }); Object.assign(ent, j.entities); } };
await getEnt(pages.map(p => p.wd).filter(Boolean));
const val = (e, p) => e?.claims?.[p]?.[0]?.mainsnak?.datavalue?.value;
const burialIds = [...new Set(pages.map(p => val(ent[p.wd], 'P119')?.id).filter(Boolean))].filter(id => !ent[id]);
await getEnt(burialIds);
for (const p of pages) {
  const e = ent[p.wd]; if (!e) continue;
  p.p31 = (e.claims?.P31 || []).map(c => c.mainsnak?.datavalue?.value?.id).filter(Boolean);
  if (p.lat == null && val(e, 'P625')) { p.lat = val(e, 'P625').latitude; p.lon = val(e, 'P625').longitude; p.coordBy = 'wikidata'; }
  const b = val(e, 'P119')?.id; if (b) { p.burial = b; p.burialName = ent[b]?.labels?.he?.value || ent[b]?.labels?.en?.value || ''; const c = val(ent[b], 'P625'); if (c && p.lat == null) { p.lat = c.latitude; p.lon = c.longitude; p.coordBy = 'burial'; } }
  const d = val(e, 'P570'); if (d) p.died = d.time;
  p.human = p.p31.includes('Q5');
}
for (const p of pages) p.section = section[p.from] || section[p.title] || '';
await mkdir(new URL('../public/graves/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/graves/wiki-template.json', import.meta.url), JSON.stringify({ generatedAt: new Date().toISOString(), template: TPL, license: 'Wikipedia CC BY-SA ; Wikidata CC0', groups, pages }, null, 1) + '\n');
console.log('modèle', TPL, ':', titles.length, 'liens ;', pages.filter(p => p.lat != null).length, 'avec coordonnées ;', pages.filter(p => p.human).length, 'personnes');
