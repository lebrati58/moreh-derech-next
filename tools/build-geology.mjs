// Calque 🪨 גיאולוגיה de la carte : public/geology/geology.json
// Contenu : uniquement ce que dit le cours (content/geology/places.src.json, phrases tirées des documents du Drive).
// Coordonnées : jamais saisies à la main — API Wikipédia en hébreu (prop=coordinates = Wikidata P625).
// Un lieu sans article ou sans coordonnées n'est pas placé ; il est listé dans « unplaced ».
// Usage : node tools/build-geology.mjs   (accès Internet nécessaire ; lancé par .github/workflows/geology.yml)
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const ROOT = new URL('..', import.meta.url);
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Israël, Golan et Judée-Samarie compris : un point hors de ce cadre est rejeté.
const BOX = { minLat: 29.4, maxLat: 33.45, minLon: 34.2, maxLon: 35.95 };

async function lookup(title) {
  const url = 'https://he.wikipedia.org/w/api.php?' + new URLSearchParams({ format: 'json', formatversion: '2', redirects: '1', action: 'query', prop: 'coordinates|pageprops|info', inprop: 'url', ppprop: 'wikibase_item', titles: title });
  for (let a = 0; a < 3; a++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) {
      const p = ((await res.json()).query?.pages || [])[0];
      if (!p || p.missing || p.invalid) return null;
      const c = (p.coordinates || []).find(x => x.primary) || (p.coordinates || [])[0];
      return { title: p.title, url: p.fullurl, qid: p.pageprops?.wikibase_item || null, coord: c ? { lat: c.lat, lon: c.lon } : null };
    }
    await sleep(1500 * (a + 1));
  }
  throw new Error('Wikipédia ne répond pas pour ' + title);
}

const src = JSON.parse(await readFile(new URL('content/geology/places.src.json', ROOT), 'utf8'));
const places = [], unplaced = [], counts = {};
for (const p of src.places) {
  const w = await lookup(p.wiki); await sleep(120);
  const c = w && w.coord;
  if (!c || c.lat < BOX.minLat || c.lat > BOX.maxLat || c.lon < BOX.minLon || c.lon > BOX.maxLon) { unplaced.push({ id: p.id, he: p.he, why: !w ? 'pas d’article' : !c ? 'article sans coordonnées' : 'hors cadre' }); continue; }
  places.push({ id: p.id, lat: Math.round(c.lat * 1e5) / 1e5, lon: Math.round(c.lon * 1e5) / 1e5, n: { he: p.he }, t: p.t, facts: p.facts, wp: 'he:' + w.title, wd: w.qid });
  counts[p.t] = (counts[p.t] || 0) + 1;
}
const out = {
  generatedAt: new Date().toISOString(),
  method: 'Texte : documents du cours (Drive), phrase par phrase avec sa source. Coordonnées : API Wikipédia he, prop=coordinates (Wikidata P625). Lieux sans coordonnées fiables : non placés.',
  license: 'Coordonnées : Wikidata (CC0). Texte : notes du cours.',
  sources: src.sources, counts, places, unplaced,
};
await mkdir(new URL('public/geology/', ROOT), { recursive: true });
await writeFile(new URL('public/geology/geology.json', ROOT), JSON.stringify(out));
console.log('lieux placés : ' + places.length + ' / ' + src.places.length);
console.log('par type : ' + Object.entries(counts).map(([k, v]) => k + ' ' + v).join(' · '));
console.log('non placés : ' + (unplaced.map(u => u.he + ' (' + u.why + ')').join(', ') || 'aucun'));
