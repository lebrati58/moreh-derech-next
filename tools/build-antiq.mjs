// Construit public/antiq/antiq.json : calque « עתיקות » de la carte (tells, ruines, forteresses, synagogues anciennes, grottes, installations…).
// Sources : OpenStreetMap (ODbL) : historic=archaeological_site qui ont un nom ; Wikidata (CC0) : les sites archéologiques (Q839954)
// qui ont un article dans Wikipédia en hébreu. Les rapports de fouille de רשות העתיקות ne sont PAS copiés : leur site refuse les robots ;
// la fiche renvoie vers eux par un lien. Le texte de la fiche est ajouté ensuite par tools/fiche-wiki.mjs (début de l'article Wikipédia, faits Wikidata).
// Seulement avec un nom hébreu (la carte est en hébreu). Zone : Israël, Judée-Samarie, Golan ; hors zone : Gaza, Jordanie, Liban (tools/geo-zone.mjs).
// Usage : node tools/build-antiq.mjs   (Internet ; exécuté par .github/workflows/antiq.yml)
import { buildFinds } from './antiq-finds.mjs';
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { HE, UA, sleep, overpass, elPos, inZone, eastOfBorder, distM, sameSkel } from './geo-zone.mjs';
import { osmFacts } from './osm-facts.mjs';

const { elements } = await overpass([
  'nwr["historic"="archaeological_site"]["name"]',
  'nwr["historic"="archaeological_site"]["name:he"]',
], { min: 300, label: 'antiq' });

const nk = v => String(v || '').replace(/[֑-ׇ‎‏]/g, '').replace(/[.,;:'"׳״()\-־–—]/g, ' ').replace(/\s+/g, ' ').trim();
// noms qui ne disent rien : on ne garde pas un point « חורבה » ou « בור מים » sans rien d'autre
const GENERIC = /^(אתר ארכיאולוגי|אתר עתיקות|עתיקות|חורבה|חורבות|ח רבה|שרידים|שרידי מבנה|מבנה עתיק|בור|בור מים|בורות מים|גת|גת עתיקה|גתות|מערה|מערות|קבר|קברים|מערת קבורה|מערות קבורה|גל אבנים|טומולוס|דולמן|דולמנים|בית בד|כבשן|כבשן סיד|מחצבה|מחצבה עתיקה|באר|באר עתיקה|מצד|מגדל|שומרה|פסיפס|רצפת פסיפס|מקווה|תל|חרבה)$/;

// nature d'après l'étiquette OpenStreetMap (site_type / archaeological_site)
const BY_TAG = [
  ['tell', /^(tell|tel)$/],
  ['fort', /^(fortification|fortress|castle|hillfort|fort|watchtower|tower|castrum)$/],
  ['city', /^(city|settlement|town|village|ancient_settlement|oppidum)$/],
  ['worship', /^(synagogue|church|temple|sanctuary|monastery|mosque|shrine|altar|chapel)$/],
  ['tomb', /^(necropolis|tumulus|megalith|tomb|dolmen|cemetery|burial|grave|cairn|mausoleum|rock-cut_tomb)$/],
  ['cave', /^(cave|rock_shelter|prehistoric)$/],
  ['water', /^(aqueduct|cistern|well|reservoir|pool|baths|bath|bathhouse|water_system|mikveh)$/],
  ['install', /^(winepress|wine_press|oil_press|olive_press|quarry|kiln|lime_kiln|industrial|farm|farmstead|villa|mine|threshing_floor|agricultural|terraces)$/],
];
// sinon d'après le nom lui-même (la fiche le signale : « לפי השם »)
const BY_NAME = [
  ['tell', /^תל /],
  ['worship', /בית ה?כנסת|כנסיי|מנזר|מקדש|מסגד/],
  ['tomb', /דולמן|קברי |קברות |מערת ה?קבורה|מערות ה?קבורה|נקרופוליס|טומולוס|^קבר /],
  ['road', /^אבן מי?יל|^אבני מי?יל|דרך רומית|דרך ה?בשמים/],
  ['water', /^אמת |אמת ה?מים|אקוודוקט|^בור |^בורות |^בריכ|^באר |^בארות |נקבת|מרחץ|מקווה|^מאגר |^סכר /],
  ['install', /^גת |^גתות|בית ה?בד|כבשן|מחצב|חווה חקלאית|גורן/],
  ['fort', /מצד|מצודת|מצודה|מבצר|^מגדל |קלעת|^קסר |^קצר |ארמון/],
  ['city', /תיאטרון|אמפיתאטרון|אודיאון|היפודרום|בזיליקה|^קרדו|^פורום /],
  ['cave', /^מערת |^מערות |^מערה /],
  ['ruin', /^(חורבת|חרבת|ח רבת|ח רבה|חירבת|עיי |רוג ם |רוגם )/],
];
// pour un élément venu de Wikidata sans nom parlant : sa nature (P31), en hébreu
const BY_WD = [['tell', /^תל$|תל ארכאולוגי|תל \(/], ['cave', /מערה/], ['worship', /בית כנסת|כנסייה|מנזר|מקדש|מסגד/], ['tomb', /קבר|נקרופוליס|דולמן|בית קברות/], ['fort', /מבצר|מצודה|טירה|ארמון|מצד/], ['water', /אמת מים|בור מים|מרחץ|בריכה/], ['install', /גת|בית בד|מחצבה|מכרה/], ['road', /דרך|אבן מיל/], ['city', /עיר|יישוב|כפר|פוליס/]];
function kind(t, name, wdTypes) {
  const tag = String(t.site_type || t.archaeological_site || '').split(';')[0].trim().toLowerCase();
  for (const [k, rx] of BY_TAG) if (rx.test(tag)) return { t: k };
  const n = nk(name);
  for (const [k, rx] of BY_NAME) if (rx.test(n)) return { t: k, tn: 1 };
  if (wdTypes) for (const [k, rx] of BY_WD) if (rx.test(wdTypes)) return { t: k };
  return { t: 'other' };
}
// période, seulement quand OpenStreetMap la donne (historic:civilization, historic:period, historic:era)
const PERIOD = { prehistoric: 'פרהיסטוריה', paleolithic: 'התקופה הפלאוליתית', neolithic: 'התקופה הנאוליתית', chalcolithic: 'התקופה הכלקוליתית', bronze_age: 'תקופת הברונזה', early_bronze_age: 'תקופת הברונזה הקדומה', middle_bronze_age: 'תקופת הברונזה התיכונה', late_bronze_age: 'תקופת הברונזה המאוחרת',
  iron_age: 'תקופת הברזל', canaanite: 'כנענית', israelite: 'ישראלית', ancient_israel: 'ישראלית', philistine: 'פלשתית', ancient_egyptian: 'מצרית', persian: 'התקופה הפרסית', hellenistic: 'התקופה ההלניסטית', hasmonean: 'התקופה החשמונאית', herodian: 'ימי הורדוס',
  roman: 'התקופה הרומית', ancient_roman: 'התקופה הרומית', nabataean: 'נבטית', nabatean: 'נבטית', byzantine: 'התקופה הביזנטית', early_islamic: 'התקופה המוסלמית הקדומה', umayyad: 'התקופה האומיית', abbasid: 'התקופה העבאסית', crusader: 'התקופה הצלבנית', crusaders: 'התקופה הצלבנית', ayyubid: 'התקופה האיובית', mamluk: 'התקופה הממלוכית', ottoman: 'התקופה העות׳מאנית' };
function periods(t) {
  const out = [];
  for (const k of ['historic:civilization', 'historic:period', 'historic:era']) for (const v of String(t[k] || '').toLowerCase().split(/[;,]/)) { const he = PERIOD[v.trim().replace(/[\s-]+/g, '_')]; if (he && !out.includes(he)) out.push(he); }
  return out;
}

const seen = new Set(), out = []; let noHe = 0, generic = 0;
for (const el of elements) {
  const t = el.tags || {}, pos = elPos(el); if (!pos) continue;
  const id = el.type[0] + el.id; if (seen.has(id)) continue; seen.add(id);
  // nom hébreu seulement : dans un nom à plusieurs langues, on garde la partie en hébreu
  let he = (t['name:he'] || (HE.test(t.name || '') ? t.name : '')).replace(/\s+/g, ' ').trim();
  if (/[A-Za-z؀-ۿ]/.test(he)) he = he.split(/\s*[\/|]\s*|\s+[-–—]\s+/).find(x => HE.test(x) && !/[A-Za-z؀-ۿ]{2,}/.test(x)) || '';
  if (!he || he.length < 3) { noHe++; continue; }
  if (GENERIC.test(nk(he))) { generic++; continue; }
  const o = { id, lat: +pos.lat.toFixed(5), lon: +pos.lon.toFixed(5), n: { he }, ...kind(t, he) };
  const per = periods(t); if (per.length) o.per = per;
  if (/^Q\d+$/.test(t.wikidata || '')) o.wd = t.wikidata;
  if (/^he:.+/.test(t.wikipedia || '')) o.wp = t.wikipedia;
  { const f = osmFacts(t); if (f) o.f = f; }
  if (t['addr:city:he'] || HE.test(t['addr:city'] || '')) o.city = t['addr:city:he'] || t['addr:city'];
  out.push(o);
}
const fromOsm = out.length;

// Wikidata : sites archéologiques qui ont un article en hébreu
// Le cadre déborde sur la Jordanie, le Liban, la Syrie et l'Égypte : on lit le pays (P17) de chaque élément et on ne garde que ce qui est dans la zone du jeu.
const IL = 'Q801', PS = ['Q219060', 'Q407199', 'Q23792'], SY = 'Q858';
const sparql = `SELECT ?item ?coord ?he ?art ?tl ?c WHERE {
  SERVICE wikibase:box { ?item wdt:P625 ?coord . bd:serviceParam wikibase:cornerSouthWest "Point(34.2 29.45)"^^geo:wktLiteral . bd:serviceParam wikibase:cornerNorthEast "Point(35.92 33.36)"^^geo:wktLiteral . }
  ?item wdt:P31/wdt:P279* wd:Q839954 .
  ?item rdfs:label ?he . FILTER(LANG(?he) = "he")
  ?art schema:about ?item ; schema:isPartOf <https://he.wikipedia.org/> .
  OPTIONAL { ?item wdt:P31 ?type . ?type rdfs:label ?tl . FILTER(LANG(?tl) = "he") }
  OPTIONAL { ?item wdt:P17 ?c }
}`;
let W = null;
for (let i = 0; i < 3 && !W; i++) { try { const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(sparql), { headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' }, signal: AbortSignal.timeout(120000) }); if (r.ok) W = await r.json(); else { console.log('Wikidata HTTP', r.status); await sleep(10000); } } catch (e) { console.log('Wikidata', e.message); await sleep(10000); } }
let wdAdded = 0, wdLinked = 0; const wdNames = [], wdOut = [];
if (!W) console.log('::warning title=antiq::Wikidata injoignable : seulement OpenStreetMap cette fois');
else {
  const byQ = new Map(out.filter(o => o.wd).map(o => [o.wd, o])), done = new Set(), types = {}, lands = {};
  for (const b of W.results.bindings) { const q = b.item.value.split('/').pop(); if (b.tl) (types[q] || (types[q] = new Set())).add(b.tl.value); if (b.c) (lands[q] || (lands[q] = new Set())).add(b.c.value.split('/').pop()); }
  // Beaucoup de sites portent pour « pays » un royaume antique : on n'écarte donc que ce qui est déclaré en Jordanie, au Liban ou en Égypte sans l'être en Israël,
  // ce qui est à l'est du Jourdain, et ce qui est au nord de la frontière du Liban (au-delà de 33,11° à l'ouest du doigt de Galilée).
  const OUT = ['Q810', 'Q822', 'Q79'];
  const inGame = (q, lat, lon) => {
    if (eastOfBorder(lat, lon) || lat >= 33.3 || (lat > 33.11 && lon < 35.5)) return false;
    const c = lands[q] || new Set();
    if (c.has(IL) || PS.some(x => c.has(x))) return true;
    if (OUT.some(x => c.has(x))) return false;
    if (c.has(SY)) return lat > 32.7 && lon > 35.6 && lon < 35.86; /* Golan */
    return true; };
  for (const b of W.results.bindings) {
    const q = b.item.value.split('/').pop(); if (done.has(q)) continue; done.add(q);
    const m = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(b.coord.value); if (!m) continue;
    const lat = +(+m[2]).toFixed(5), lon = +(+m[1]).toFixed(5), he = b.he.value.replace(/\s+/g, ' ').trim();
    if (!inZone(lat, lon) || !HE.test(he) || /[A-Za-z؀-ۿ]{2,}/.test(he)) continue;
    if (!inGame(q, lat, lon)) { wdOut.push(he); continue; }
    const title = decodeURIComponent(b.art.value.split('/wiki/')[1] || '').replace(/_/g, ' ');
    const bare = v => nk(String(v).replace(/\([^)]*\)/g, ' ')), hb = bare(he);
    let o = byQ.get(q) || out.find(x => { if (x.wd) return false; const d = distM(x, { lat, lon }), xb = bare(x.n.he); return (d < 500 && (xb === hb || sameSkel(xb, hb))) || (d < 200 && xb.length >= 5 && hb.length >= 5 && (xb.includes(hb) || hb.includes(xb))); });
    if (o) { if (!o.wd) { o.wd = q; wdLinked++; } if (!o.wp && title) o.wp = 'he:' + title; continue; }
    o = { id: 'q' + q.slice(1), lat, lon, n: { he }, ...kind({}, he, [...(types[q] || [])].join(', ')), wd: q, ...(title ? { wp: 'he:' + title } : {}) };
    out.push(o); wdAdded++; wdNames.push(he);
  }
}

// doublons : même nom à moins de 150 m → on garde la fiche la plus riche
const score = o => (o.wd ? 2 : 0) + (o.wp ? 2 : 0) + (o.per ? 1 : 0) + (o.f ? Object.keys(o.f).length : 0) + (o.id[0] === 'w' || o.id[0] === 'r' ? 1 : 0);
out.sort((a, b) => score(b) - score(a));
const kept = [], byName = new Map(); let dup = 0;
for (const o of out) {
  const k = nk(o.n.he), same = byName.get(k) || [], d = same.find(x => distM(x, o) < 150);
  if (d) { dup++; (d.alt || (d.alt = [])).push(o.id); for (const f of ['per', 'wd', 'wp', 'city']) if (!d[f] && o[f]) d[f] = o[f]; continue; }
  kept.push(o); same.push(o); byName.set(k, same);
}
kept.sort((a, b) => a.n.he.localeCompare(b.n.he, 'he') || a.id.localeCompare(b.id));
// Objets trouvés sur le site (Wikidata P189 « lieu de découverte »). Seulement les objets qui ont un nom en hébreu ; la rubrique n'existe que pour les sites qui en ont.
// Si Wikidata ne répond pas, on garde les objets de la version précédente (jamais de perte silencieuse).
{
  const qs = [...new Set(kept.map(o => o.wd).filter(Boolean))]; let finds = {}, okFinds = qs.length > 0, nChunks = 0;
  for (let i = 0; i < qs.length && okFinds; i += 120) {
    const q = `SELECT ?site ?obj ?he ?tl ?inc ?cl WHERE { VALUES ?site { ${qs.slice(i, i + 120).map(x => 'wd:' + x).join(' ')} } ?obj wdt:P189 ?site .
  ?obj rdfs:label ?he . FILTER(LANG(?he) = "he")
  OPTIONAL { ?obj wdt:P31 ?type . ?type rdfs:label ?tl . FILTER(LANG(?tl) = "he") }
  OPTIONAL { ?obj wdt:P571 ?inc }
  OPTIONAL { ?obj wdt:P195 ?col . ?col rdfs:label ?cl . FILTER(LANG(?cl) = "he") } }`;
    let R = null;
    for (let t = 0; t < 3 && !R; t++) { try { const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' }, signal: AbortSignal.timeout(120000) }); if (r.ok) R = await r.json(); else { console.log('Wikidata (objets) HTTP', r.status); await sleep(10000); } } catch (e) { console.log('Wikidata (objets)', e.message); await sleep(10000); } }
    if (!R) { okFinds = false; break; }
    Object.assign(finds, buildFinds(R.results.bindings)); nChunks++;
  }
  if (!okFinds) {
    console.log('::warning title=antiq::objets trouvés : Wikidata injoignable, on garde ceux de la version précédente');
    try { const prev = JSON.parse(await readFile(new URL('../public/antiq/antiq.json', import.meta.url), 'utf8')); const pf = new Map(prev.places.filter(o => o.fd).map(o => [o.wd, o.fd])); for (const o of kept) if (o.wd && pf.has(o.wd)) o.fd = pf.get(o.wd); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  } else for (const o of kept) if (o.wd && finds[o.wd]) o.fd = finds[o.wd];
  console.log('objets trouvés : sites avec une liste', kept.filter(o => o.fd).length, ', objets', kept.reduce((n, o) => n + (o.fd ? o.fd.length : 0), 0));
}

const counts = {}; for (const o of kept) counts[o.t] = (counts[o.t] || 0) + 1;

try { const prev = JSON.parse(await readFile(new URL('../public/antiq/antiq.json', import.meta.url), 'utf8')); const osmN = a => a.filter(o => o.id[0] !== 'q').length; if (osmN(kept) < osmN(prev.places) * 0.9) { console.error('::error title=antiq::liste OpenStreetMap incomplète (' + osmN(kept) + ' contre ' + osmN(prev.places) + ')'); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
await mkdir(new URL('../public/antiq/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/antiq/antiq.json', import.meta.url), JSON.stringify({ generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL ; Wikidata, CC0', method: 'OpenStreetMap : historic=archaeological_site avec un nom hébreu ; Wikidata : sites archéologiques ayant un article dans Wikipédia en hébreu. Nature d’après l’étiquette OpenStreetMap, sinon d’après le nom (tn=1). Période seulement quand OpenStreetMap la donne. Les rapports de fouille de רשות העתיקות ne sont pas copiés.', counts, places: kept }) + '\n');
console.log('ajoutés depuis Wikidata :', wdNames.slice(0, 150).join(' | '));
console.log('Wikidata hors de la zone (Jordanie, Liban, Syrie) :', wdOut.length, ':', wdOut.join(' | '));
console.log('sans nature (other) :', kept.filter(o => o.t === 'other').slice(0, 80).map(o => o.n.he).join(' | '));
console.log('עתיקות', kept.length, JSON.stringify(counts), '; OpenStreetMap', fromOsm, '; Wikidata : ajoutés', wdAdded, ', reliés', wdLinked, '; doublons fusionnés', dup, '; sans nom hébreu', noHe, '; nom vague', generic, '; avec période', kept.filter(o => o.per).length, '; avec article', kept.filter(o => o.wp || o.wd).length, '; nature d’après le nom', kept.filter(o => o.tn).length);
// (robot : .github/workflows/antiq.yml)
