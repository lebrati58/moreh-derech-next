// Construit public/memorials/memorials.json : calque « אנדרטאות » de la carte (monuments et lieux de mémoire, souvent au bord des routes).
// Sources : OpenStreetMap (ODbL) : historic=memorial et historic=monument qui ont un nom ; Wikidata (CC0) : les lieux de mémoire (Q5003624)
// qui ont un article dans Wikipédia en hébreu. Aucune explication n'est écrite ici : la fiche reprend l'inscription relevée sur place (OSM),
// puis tools/fiche-wiki.mjs ajoute le début de l'article Wikipédia et les faits Wikidata du monument, ou de la personne / de l'évènement commémoré.
// Seulement avec un nom hébreu (la carte est en hébreu). Zone : Israël, Judée-Samarie, Golan ; hors zone : Gaza, Jordanie, Liban (tools/geo-zone.mjs).
// Usage : node tools/build-memorials.mjs   (Internet ; exécuté par .github/workflows/memorials.yml)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { HE, UA, sleep, overpass, elPos, inZone, distM, sameSkel } from './geo-zone.mjs';
import { osmFacts } from './osm-facts.mjs';

const { elements } = await overpass([
  'nwr["historic"="memorial"]["name"]',
  'nwr["historic"="memorial"]["name:he"]',
  'nwr["historic"="monument"]["name"]',
  'nwr["historic"="monument"]["name:he"]',
], { min: 150, label: 'memorials' });

const nk = v => String(v || '').replace(/[֑-ׇ‎‏]/g, '').replace(/[.,;:'"׳״()\-־–—]/g, ' ').replace(/\s+/g, ' ').trim();
// noms qui ne disent rien : on ne garde pas un point « אנדרטה » sans rien d'autre
const GENERIC = /^(ה?אנדרטה|אנדרטת זיכרון|גלעד|גל עד|גלעד זיכרון|יד זיכרון|לוח זיכרון|אבן זיכרון|פסל|מצבה|מצבת זיכרון|זיכרון)$/;
// objets trop petits pour une carte de guide
const SKIP = /^(bench|stolperstein|ghost_bike|tree|bicycle|seat)$/;
// thème dit par le nom lui-même (la fiche le signale : « לפי השם »)
const BY_NAME = [
  ['shoah', /שואה|השואה|קהילות? |קדושי |מחנה ההשמדה|גטו/],
  ['terror', /פיגוע|טרור|פעולות איבה|נרצח|הנרצחים/],
  ['war', /חלל|נופלים|הנופלים|לוחמי|לוחמים|חטיב|גדוד|פלוג|מלחמת|מלחמה|צנחנים|שריון|גולני|גבעתי|פלמ.?ח|אצ.?ל|לח.?י|ההגנה|הקרב|קרב |שיירת|מבצע |טייס|חיל /],
];
const FORM = [['statue', /^(statue|sculpture|bust)$/], ['stone', /^(stone|stele|obelisk|cairn|boulder|pillar)$/], ['plaque', /^(plaque|plate|blue_plaque|board)$/]];
function kind(t, name) {
  for (const [k, rx] of BY_NAME) if (rx.test(name)) return { t: k, tn: 1 };
  const m = String(t.memorial || t['memorial:type'] || '');
  if (m === 'war_memorial' || t['memorial:conflict']) return { t: 'war' };
  if (t.historic === 'monument') return { t: 'monument' };
  for (const [k, rx] of FORM) if (rx.test(m)) return { t: k };
  return { t: 'other' };
}
// texte relevé sur place : hébreu seulement, sans le bruit, coupé proprement
function inscription(t) {
  let s = [t['inscription:he'], t.inscription, t['inscription_1']].find(v => v && HE.test(v)); if (!s) return null;
  s = String(s).replace(/\s*\/\/?\s*/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, '\n').trim();
  if (/[؀-ۿ]/.test(s)) return null;
  if (s.length > 700) { const cut = s.slice(0, 700), i = Math.max(cut.lastIndexOf('\n'), cut.lastIndexOf('. ')); s = (i > 300 ? cut.slice(0, i + 1) : cut).trim() + ' …'; }
  return s.length >= 8 ? s : null;
}
const person = v => { v = String(v || '').split(/[;,]/)[0].trim(); return HE.test(v) && v.length < 60 ? v : null; };

const seen = new Set(), out = []; let noHe = 0, small = 0, generic = 0;
for (const el of elements) {
  const t = el.tags || {}, pos = elPos(el); if (!pos) continue;
  const id = el.type[0] + el.id; if (seen.has(id)) continue; seen.add(id);
  if (SKIP.test(t.memorial || '') || t.amenity === 'bench') { small++; continue; }
  // nom hébreu seulement : dans un nom à plusieurs langues (« … / Memorial »), on garde la partie en hébreu
  let he = (t['name:he'] || (HE.test(t.name || '') ? t.name : '')).replace(/\s+/g, ' ').trim();
  if (/[A-Za-z؀-ۿ]/.test(he)) he = he.split(/\s*[\/|]\s*|\s+[-–—]\s+/).find(x => HE.test(x) && !/[A-Za-z؀-ۿ]{2,}/.test(x)) || '';
  if (!he || he.length < 3) { noHe++; continue; }
  if (GENERIC.test(nk(he))) { generic++; continue; }
  const o = { id, lat: +pos.lat.toFixed(5), lon: +pos.lon.toFixed(5), n: { he }, ...kind(t, he) };
  if (/^Q\d+$/.test(t.wikidata || '')) o.wd = t.wikidata;
  if (/^he:.+/.test(t.wikipedia || '')) o.wp = t.wikipedia;
  if (/^Q\d+$/.test((t['subject:wikidata'] || '').split(';')[0])) o.sub = t['subject:wikidata'].split(';')[0];
  const ins = inscription(t); if (ins) o.ins = ins;
  const artist = person(t['artist_name:he'] || t.artist_name || t.artist || t['architect:he'] || t.architect); if (artist) o.artist = artist;
  { const f = osmFacts(t); if (f) o.f = f; }
  if (t['addr:city:he'] || HE.test(t['addr:city'] || '')) o.city = t['addr:city:he'] || t['addr:city'];
  out.push(o);
}
const fromOsm = out.length;

// Wikidata : lieux de mémoire qui ont un article en hébreu
// Dans Wikidata, « lieu de mémoire » (Q5003624) englobe aussi les tombes, les mausolées, et quelques erreurs de classement.
// On ne garde donc un élément que si son nom ou sa nature (P31) dit que c'est un monument du souvenir, et jamais une tombe (elles sont dans le calque קברים).
const WD_YES = /אנדרט|הנצחה|זיכרון|זכרון|גלעד|לזכר|מצבת|^יד ל|פסל/, WD_NO_NAME = /^(ה?קבר|קברי|קברות|מערת|נבי|מקאם|מתחם נבי|מקדש|הלוויית|נחל|בית הקברות|בית העלמין)/, WD_NO_TYPE = /קבר|קבורה|מאוזוליאום|בית קברות|בית עלמין|מקאם|הלוויה|מערה|נחל|כנסייה|מסגד|בית כנסת/;
const sparql = `SELECT ?item ?coord ?he ?art ?tl WHERE {
  SERVICE wikibase:box { ?item wdt:P625 ?coord . bd:serviceParam wikibase:cornerSouthWest "Point(34.2 29.45)"^^geo:wktLiteral . bd:serviceParam wikibase:cornerNorthEast "Point(35.92 33.36)"^^geo:wktLiteral . }
  ?item wdt:P31/wdt:P279* wd:Q5003624 .
  ?item rdfs:label ?he . FILTER(LANG(?he) = "he")
  ?art schema:about ?item ; schema:isPartOf <https://he.wikipedia.org/> .
  OPTIONAL { ?item wdt:P31 ?type . ?type rdfs:label ?tl . FILTER(LANG(?tl) = "he") }
}`;
let W = null;
for (let i = 0; i < 3 && !W; i++) { try { const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(sparql), { headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' }, signal: AbortSignal.timeout(120000) }); if (r.ok) W = await r.json(); else { console.log('Wikidata HTTP', r.status); await sleep(10000); } } catch (e) { console.log('Wikidata', e.message); await sleep(10000); } }
let wdAdded = 0, wdLinked = 0; const wdNames = [], wdNo = [];
if (!W) console.log('::warning title=memorials::Wikidata injoignable : seulement OpenStreetMap cette fois');
else {
  const byQ = new Map(out.filter(o => o.wd).map(o => [o.wd, o])), done = new Set(), types = {};
  for (const b of W.results.bindings) if (b.tl) { const q = b.item.value.split('/').pop(); (types[q] || (types[q] = new Set())).add(b.tl.value); }
  for (const b of W.results.bindings) {
    const q = b.item.value.split('/').pop(); if (done.has(q)) continue; done.add(q);
    const m = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(b.coord.value); if (!m) continue;
    const lat = +(+m[2]).toFixed(5), lon = +(+m[1]).toFixed(5), he = b.he.value.replace(/\s+/g, ' ').trim();
    if (!inZone(lat, lon) || !HE.test(he)) continue;
    const title = decodeURIComponent(b.art.value.split('/wiki/')[1] || '').replace(/_/g, ' ');
    const bare = v => nk(String(v).replace(/\([^)]*\)/g, ' ')), hb = bare(he);
    let o = byQ.get(q) || out.find(x => { if (x.wd) return false; const d = distM(x, { lat, lon }), xb = bare(x.n.he); return (d < 300 && (xb === hb || sameSkel(xb, hb))) || (d < 150 && xb.length >= 6 && hb.length >= 6 && (xb.includes(hb) || hb.includes(xb))); });
    if (o) { if (!o.wd) { o.wd = q; wdLinked++; } if (!o.wp && title) o.wp = 'he:' + title; continue; }
    const tl = [...(types[q] || [])].join(', ');
    // le nom qui dit « אנדרטה / הנצחה / זיכרון » suffit ; sinon il faut que la nature le dise, sans être une tombe ou un cimetière
    if (WD_NO_NAME.test(he) || !(WD_YES.test(he) || (WD_YES.test(tl) && !WD_NO_TYPE.test(tl)))) { wdNo.push(he + (tl ? ' (' + tl + ')' : '')); continue; }
    o = { id: 'q' + q.slice(1), lat, lon, n: { he }, ...kind({}, he), wd: q, ...(title ? { wp: 'he:' + title } : {}) };
    out.push(o); wdAdded++; wdNames.push(he);
  }
}

// doublons : même nom à moins de 100 m → on garde la fiche la plus riche
const score = o => (o.ins ? 3 : 0) + (o.wd ? 2 : 0) + (o.wp ? 2 : 0) + (o.f ? Object.keys(o.f).length : 0) + (o.id[0] === 'w' || o.id[0] === 'r' ? 1 : 0);
out.sort((a, b) => score(b) - score(a));
const kept = []; let dup = 0;
for (const o of out) { const k = nk(o.n.he); const d = kept.find(x => nk(x.n.he) === k && distM(x, o) < 100); if (d) { dup++; (d.alt || (d.alt = [])).push(o.id); for (const f of ['ins', 'artist', 'wd', 'wp', 'sub', 'city']) if (!d[f] && o[f]) d[f] = o[f]; continue; } kept.push(o); }
kept.sort((a, b) => a.n.he.localeCompare(b.n.he, 'he') || a.id.localeCompare(b.id));
const counts = {}; for (const o of kept) counts[o.t] = (counts[o.t] || 0) + 1;

try { const prev = JSON.parse(await readFile(new URL('../public/memorials/memorials.json', import.meta.url), 'utf8')); const osmN = a => a.filter(o => o.id[0] !== 'q').length; if (osmN(kept) < osmN(prev.places) * 0.9) { console.error('::error title=memorials::liste OpenStreetMap incomplète (' + osmN(kept) + ' contre ' + osmN(prev.places) + ')'); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
await mkdir(new URL('../public/memorials/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/memorials/memorials.json', import.meta.url), JSON.stringify({ generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL ; Wikidata, CC0', method: 'OpenStreetMap : historic=memorial et historic=monument avec un nom hébreu (sans bancs ni arbres) ; Wikidata : lieux de mémoire ayant un article dans Wikipédia en hébreu. Thème d’après le nom quand il le dit (tn=1), sinon d’après l’étiquette OpenStreetMap.', counts, places: kept }) + '\n');
console.log('exemples', kept.filter(o => o.ins).slice(0, 12).map(o => o.n.he).join(' | '));
console.log('ajoutés depuis Wikidata :', wdNames.join(' | '));
console.log('Wikidata écartés (tombes, autres natures) :', wdNo.length, ':', wdNo.slice(0, 80).join(' | '));
console.log('אנדרטאות', kept.length, JSON.stringify(counts), '; OpenStreetMap', fromOsm, '; Wikidata : ajoutés', wdAdded, ', reliés', wdLinked, '; doublons fusionnés', dup, '; sans nom hébreu', noHe, '; nom vague', generic, '; bancs/arbres', small, '; avec inscription', kept.filter(o => o.ins).length, '; avec article', kept.filter(o => o.wp || o.wd).length, '; sujet Wikidata', kept.filter(o => o.sub).length);
// (robot : .github/workflows/memorials.yml)
