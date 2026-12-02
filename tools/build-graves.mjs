// Construit public/graves/graves.json : calque « קברים » de la carte (tombes et tombeaux de saints, toutes religions).
// Source : OpenStreetMap (ODbL) — historic=tomb, et lieux de culte dont le nom dit « tombe » / « maqam ».
// Zone : Israël, Judée-Samarie (où sont Rachel, Makhpéla, Joseph…) et Golan ; hors zone : Gaza, Jordanie, Liban (tools/geo-zone.mjs).
// Seules les tombes qui ont un nom en hébreu sont gardées (la carte est en hébreu) ; les autres sont comptées et listées dans le journal.
// Religion : le tag OSM « religion » ; sinon déduite du nom (mots-clés), et alors marquée relBy:'name' ; sinon « non précisée ».
// Usage : node tools/build-graves.mjs   (Internet ; exécuté par .github/workflows/graves.yml)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { UA, sleep, HE, overpass, elPos, inZone, distM, sameSkel } from './geo-zone.mjs';
import { osmFacts } from './osm-facts.mjs';
const NAMERX = 'קבר|מקאם|Tomb|Maqam|Kever|Qabr|مقام|قبر|ضريح';
// noms qui désignent une tombe, quelle que soit l'étiquette OSM (beaucoup de קברי צדיקים et de maqams ne sont pas « historic=tomb »)
const STARTRX = '^(קבר |קברי |ציון |מקאם |נבי |נבי-|Tomb of|Tombs of|Kever |Kivrei |Maqam |Nabi |Nebi |مقام |ضريح |قبر )';
const { elements, abroad } = await overpass([
  'nwr["historic"="tomb"]',
  `nwr["amenity"="place_of_worship"]["name"~"${NAMERX}"]`,
  'nwr["historic"~"^(memorial|archaeological_site)$"]["name"~"קבר |^Tomb of|Kever |مقام"]',
  `nwr["name"~"${STARTRX}"]`,
  'nwr["name:he"~"^(קבר |קברי |ציון |מקאם |נבי )"]',
], { min: 50, label: 'graves' });
const j = { elements };

const REL = { jewish: 'jewish', muslim: 'muslim', christian: 'christian', druze: 'druze', bahai: 'bahai', samaritan: 'samaritan' };
// déduction par le nom (seulement si le tag religion manque) : prudente, et signalée dans la fiche
const byName = s => {
  if (/(^|\s)(St\.?|Saint|Sainte|Santa|הקדוש|הקדושה|כנסיית|Church|Chapel|Abbot|Bishop)(\s|$)/i.test(s)) return 'christian';
  if (/מקאם|مقام|ضريح|الشيخ|الشيخة|النبي|الولي|سيدنا|الإمام|נבי |Nabi |Nebi |Sheikh|Sheik|שייח|שיח['׳]|(?:^|\s)שיח |\| שיח |ש['׳]יח['׳]|Imam|אימאם|אל-|א־| א-[א-ת]/i.test(s)) return 'muslim';
  if (/القديس|القديسة|كنيسة|دير /.test(s)) return 'christian';
  if (/רבי |רבנו|הרב |ר' |צדיק|אבינו|אמנו|Rabbi|Kever|Tzadik|הנביא|Rav /i.test(s)) return 'jewish';
  // « קבר / קברי / ציון … » en hébreu, sans indice musulman ou chrétien : tombe juive (déduction signalée « לפי השם »)
  if (/(^|\| )(קבר|קברי|ציון|ציונו של|מערת קבורת) [א-ת]/.test(s)) return 'jewish';
  return null;
};
const nk = v => String(v || '').replace(/[\u0591-\u05C7]/g, '').replace(/[.,;:'"׳״()\-־–—]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const notTombLog = [], stops = [];
const seen = new Map(), out = [], skipped = { noname: 0, cemetery: 0, dup: 0, box: 0, notTomb: 0, nohe: 0, abroad: abroad ?? 0 };
// un nom qui commence par « נבי / מקאם / קבר » peut être une rue, un village, un commerce : seules les vraies tombes passent
const notTomb = t => (t.highway || t.office || t.shop || /^(city|town|village|hamlet|suburb|neighbourhood|quarter|isolated_dwelling)$/.test(t.place || '') || t.boundary || t.railway || t.public_transport || t.waterway || /^(peak|spring|wood|valley)$/.test(t.natural || '')) && t.historic !== 'tomb';
for (const el of j.elements) {
  const t = el.tags || {}, pos = elPos(el);
  if (!pos) { skipped.box++; continue; }
  const { lat, lon } = pos;
  // arrêt de bus nommé d'après une tombe (« קבר רבי עקיבא ») : gardé de côté ; il servira d'emplacement approché si la tombe elle-même n'est pas dans OSM
  if (notTomb(t) && (t.highway === 'bus_stop' || t.public_transport) && /^(קבר|מקאם) [א-ת]/.test(t['name:he'] || t.name || '')) { stops.push({ id: el.type[0] + el.id, lat: +lat.toFixed(5), lon: +lon.toFixed(5), he: (t['name:he'] || t.name).trim() }); continue; }
  if (notTomb(t)) { skipped.notTomb++; notTombLog.push((t['name:he'] || t.name) + ' [' + el.type[0] + el.id + ' ' + ['highway', 'office', 'shop', 'place', 'boundary', 'railway', 'public_transport', 'waterway', 'natural'].filter(k => t[k]).map(k => k + '=' + t[k]).join(',') + ']'); continue; }
  const n = { he: t['name:he'] || '', en: t['name:en'] || '', ar: t['name:ar'] || '', fr: t['name:fr'] || '', ru: t['name:ru'] || '', name: t.name || '' };
  if (!n.he && !n.en && !n.name && !n.ar) { skipped.noname++; continue; }
  if (t.landuse === 'cemetery' || t.amenity === 'grave_yard') { skipped.cemetery++; continue; }
  const nm0 = n.he || n.name || n.en;
  if (/^ציון /.test(nm0) && !/קבר|צדיק|רבי|הרב/.test(nm0) && t.historic !== 'tomb') { skipped.memorial = (skipped.memorial || 0) + 1; continue; } // « ציון » seul = souvent un mémorial // cimetières : hors sujet (on veut les tombes nommées)
  const all = Object.values(n).filter(Boolean).join(' | ');
  let rel = REL[t.religion] || null, relBy = rel ? 'tag' : null;
  if (!rel && t.religion) { rel = 'other'; relBy = 'tag'; }
  if (!rel) { rel = byName(all); relBy = rel ? 'name' : null; }
  const key = t.wikidata || nk(n.he || n.name || n.en || n.ar);
  const prev = seen.get(key);
  if (prev && Math.hypot((prev.lat - lat) * 111000, (prev.lon - lon) * 94000) < 300) { skipped.dup++; (prev.alt || (prev.alt = [])).push(el.type[0] + el.id); if (prev.rel === 'unknown' && rel) { prev.rel = rel; prev.relBy = relBy; } continue; }
  const o = { id: el.type[0] + el.id, lat: +lat.toFixed(5), lon: +lon.toFixed(5), n: Object.fromEntries(Object.entries(n).filter(([, v]) => v)), rel: rel || 'unknown' };
  if (relBy) o.relBy = relBy;
  if (t.tomb) o.tomb = t.tomb;
  if (t.denomination) o.denom = t.denomination;
  if (t.wikidata) o.wd = t.wikidata;
  if (t.wikipedia) o.wp = t.wikipedia;
  { const f = osmFacts(t); if (f) o.f = f; }
  seen.set(key, o); out.push(o);
}
if (notTombLog.length) console.log('écartés car ce ne sont pas des tombes (rue, village, commerce…) :', notTombLog.join(' | '));
// ---------- complément Wikidata : tombeaux, mausolées, maqams ----------
const WREL = { Q9268: 'jewish', Q432: 'muslim', Q483654: 'muslim', Q9585: 'muslim', Q5043: 'christian', Q9592: 'christian', Q1841: 'christian', Q35032: 'christian', Q101849: 'christian', Q178169: 'druze', Q211077: 'druze', Q1424: 'samaritan', Q205418: 'samaritan', Q81050: 'bahai' };
const sparql = `SELECT ?item ?coord ?rel ?prel ?he ?en ?ar WHERE {
  { ?item wdt:P31/wdt:P279* wd:Q381885 } UNION { ?item wdt:P31/wdt:P279* wd:Q162875 }
  FILTER NOT EXISTS { ?item wdt:P31 wd:Q321053 } FILTER NOT EXISTS { ?item wdt:P31 wd:Q5003624 } FILTER NOT EXISTS { ?item wdt:P31 wd:Q575759 }
  SERVICE wikibase:box { ?item wdt:P625 ?coord . bd:serviceParam wikibase:cornerSouthWest "Point(34.2 29.45)"^^geo:wktLiteral . bd:serviceParam wikibase:cornerNorthEast "Point(35.92 33.36)"^^geo:wktLiteral . }
  ?item wdt:P17 ?c . FILTER(?c IN (wd:Q801, wd:Q219060, wd:Q407199, wd:Q36678, wd:Q39760) || ?c = wd:Q858)
  OPTIONAL { ?item wdt:P140 ?rel }
  OPTIONAL { ?person wdt:P119 ?item . ?person wdt:P140 ?prel }
  OPTIONAL { ?item rdfs:label ?he FILTER(LANG(?he) = "he") } OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en) = "en") } OPTIONAL { ?item rdfs:label ?ar FILTER(LANG(?ar) = "ar") }
}`;
let W = null;
for (let i = 0; i < 3 && !W; i++) {
  try { const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(sparql), { headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' } }); if (r.ok) W = await r.json(); else { console.log('Wikidata HTTP', r.status); await sleep(10000); } } catch (e) { console.log('Wikidata', e.message); await sleep(10000); }
}
const byWd = new Map(out.filter(o => o.wd).map(o => [o.wd, o]));
let wAdded = 0, wEnriched = 0;
if (W) {
  const items = new Map();
  for (const b of W.results.bindings) {
    const qid = b.item.value.split('/').pop(), m = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(b.coord.value); if (!m) continue;
    const lon = +m[1], lat = +m[2];
    if (!inZone(lat, lon)) continue; // hors cadre ou Gaza
    // Syrie (Q858) : seulement le Golan
    const it = items.get(qid) || { qid, lat, lon, he: '', en: '', ar: '', rels: new Set() };
    if (b.he) it.he = b.he.value; if (b.en) it.en = b.en.value; if (b.ar) it.ar = b.ar.value;
    if (b.rel) { const r = WREL[b.rel.value.split('/').pop()]; if (r) it.rels.add(r); }
    if (b.prel) { const r = WREL[b.prel.value.split('/').pop()]; if (r) (it.prels || (it.prels = new Set())).add(r); } // religion de la personne inhumée (P119)
    items.set(qid, it);
  }
  for (const it of items.values()) {
    if (it.lon > 35.58 && it.lat > 32.55 && it.lat < 33.36) { /* Golan : gardé */ } else if (it.lon > 35.58 && it.lat > 32.55) continue;
    const rel = it.rels.size === 1 ? [...it.rels][0] : (!it.rels.size && it.prels && it.prels.size === 1 ? [...it.prels][0] : null);
    const o = byWd.get(it.qid);
    if (o) { if (o.rel === 'unknown' && rel) { o.rel = rel; o.relBy = 'wikidata'; wEnriched++; } if (!o.n.he && it.he) o.n.he = it.he; continue; }
    const name = it.he || it.en || it.ar; if (!name || /^Q\d+$/.test(name)) continue;
    if (/אנדרט|^יד |הנצחה|הזיכרון|^גבעת|^מצפה|^גן |^בקעת|Memorial|Monument|نصب|בגוש \d+/i.test(name)) continue; // mémoriaux et lieux : pas des tombes
    // même tombe déjà venue d'OSM (même nom, à moins de 300 m)
    const near = out.find(x => Math.hypot((x.lat - it.lat) * 111000, (x.lon - it.lon) * 94000) < 400 && [x.n.he, x.n.en, x.n.name].some(v => v && (nk(v) === nk(it.he) || nk(v) === nk(it.en))));
    if (near) { if (!near.wd) near.wd = it.qid; if (near.rel === 'unknown' && rel) { near.rel = rel; near.relBy = 'wikidata'; wEnriched++; } continue; }
    let r2 = rel, by = rel ? 'wikidata' : null; if (!r2) { r2 = byName([it.he, it.en, it.ar].join(' | ')); by = r2 ? 'name' : null; }
    const w = { id: 'q' + it.qid.slice(1), lat: +it.lat.toFixed(5), lon: +it.lon.toFixed(5), n: Object.fromEntries(Object.entries({ he: it.he, en: it.en, ar: it.ar }).filter(([, v]) => v)), rel: r2 || 'unknown', wd: it.qid, src: 'wikidata' };
    if (by) w.relBy = by;
    out.push(w); wAdded++;
  }
  console.log('Wikidata', items.size, 'éléments ; ajoutés', wAdded, '; religion complétée', wEnriched);
} else console.log('::warning title=graves::Wikidata indisponible — OSM seul');
// ---------- modèle Wikipédia « קברי צדיקים בארץ ישראל » (lu par tools/wiki-kevarim.mjs) ----------
let tpl = null; try { tpl = JSON.parse(await readFile(new URL('../public/graves/wiki-template.json', import.meta.url), 'utf8')); } catch { console.log('wiki-template.json absent'); }
const inBox = inZone, dist = distM;
let tAdded = 0, tMatched = 0; const tSkipped = [];
if (tpl) for (const p of tpl.pages) {
  if (!/^(קבר|קברי|מערת|נבי|ציון|גבעת)/.test(p.title)) continue; // villes, régions, cimetières : hors sujet
  if (!inBox(p.lat, p.lon)) { tSkipped.push(p.title); continue; }
  const core = nk(p.title.replace(/^(קבר|קברי|מערת|ציון)\s+/, ''));
  const o = (p.wd && out.find(x => x.wd === p.wd)) || out.find(x => dist(x, p) < 400 && [x.n.he, x.n.name].some(v => v && (nk(v).includes(core) || core.includes(nk(v).replace(/^קבר/, '')))));
  if (o) { o.tpl = 1; if (!o.wp) o.wp = 'he:' + p.title; if (!o.wd && p.wd) o.wd = p.wd; tMatched++; continue; }
  out.push({ id: 'p' + p.pageid, lat: +p.lat.toFixed(5), lon: +p.lon.toFixed(5), n: { he: p.title }, rel: 'jewish', relBy: 'wikipedia', wp: 'he:' + p.title, ...(p.wd ? { wd: p.wd } : {}), src: 'wikipedia', tpl: 1 }); tAdded++;
}
if (tpl) console.log('modèle קברי צדיקים : reconnues', tMatched, '; ajoutées', tAdded, '; sans coordonnées en Israël', tSkipped.join(', ') || '—');
// ---------- grands d'Israël : personnes inhumées dans le pays (Wikidata P119), connues (≥ 25 Wikipédias) ----------
const HEB = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const HMK = [[/^adar ?(ii|2)/i, 'adar2'], [/^adar ?(i|1)\b/i, 'adar1'], [/^adar/i, 'adar'], [/^t[ie]?shr/i, 'tishrei'], [/^c?hesh?v/i, 'cheshvan'], [/^kisl/i, 'kislev'], [/^tev/i, 'tevet'], [/^she?vat/i, 'shevat'], [/^nis/i, 'nisan'], [/^iy/i, 'iyar'], [/^siv/i, 'sivan'], [/^tamm?uz/i, 'tamuz'], [/^av/i, 'av'], [/^elul/i, 'elul']];
const hebDate = iso => { const parts = HEB.formatToParts(new Date(iso)); const d = +parts.find(x => x.type === 'day').value, mn = parts.find(x => x.type === 'month').value; const m = (HMK.find(([r]) => r.test(mn)) || [])[1]; return m ? { d, m } : null; };
const sqP = `SELECT ?p ?he ?place ?placeHe ?coord ?links ?died ?prec ?cal ?art ?rabbi ?jew ?isr WHERE {
  SERVICE wikibase:box { ?place wdt:P625 ?coord . bd:serviceParam wikibase:cornerSouthWest "Point(34.2 29.45)"^^geo:wktLiteral . bd:serviceParam wikibase:cornerNorthEast "Point(35.92 33.36)"^^geo:wktLiteral . }
  ?place wdt:P17 ?c . FILTER(?c IN (wd:Q801, wd:Q219060, wd:Q407199))
  ?p wdt:P119 ?place ; wdt:P31 wd:Q5 ; wikibase:sitelinks ?links . FILTER(?links >= 25)
  ?p rdfs:label ?he FILTER(LANG(?he) = "he")
  OPTIONAL { ?place rdfs:label ?placeHe FILTER(LANG(?placeHe) = "he") }
  OPTIONAL { ?p p:P570/psv:P570 [ wikibase:timeValue ?died ; wikibase:timePrecision ?prec ; wikibase:timeCalendarModel ?cal ] }
  OPTIONAL { ?art schema:about ?p ; schema:isPartOf <https://he.wikipedia.org/> }
  BIND(EXISTS { ?p wdt:P106 wd:Q133485 } AS ?rabbi)
  BIND(EXISTS { ?p wdt:P27 wd:Q801 } AS ?isr)
  BIND(EXISTS { ?p wdt:P140 wd:Q9268 } || EXISTS { ?p wdt:P172 wd:Q7325 } AS ?jew)
}`;
let PW = null;
for (let i = 0; i < 3 && !PW; i++) { try { const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(sqP), { headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json' } }); if (r.ok) PW = await r.json(); else { console.log('Wikidata personnes HTTP', r.status); await sleep(10000); } } catch (e) { console.log('Wikidata personnes', e.message); await sleep(10000); } }
let gAdded = 0, gMatched = 0;
const NICK = { 'רפאל איתן': 'רפול' }; // surnom sur la tombe OSM
const EXCL = new Set(['ברוך גולדשטיין']); // auteur d'un massacre : pas parmi les « grands »
const nq = v => nk(String(v || '').replace(/["'׳״]/g, '').replace(/[\u05BE\-]/g, ' ')).replace(/יי/g, 'י').replace(/וו/g, 'ו');
if (PW) {
  const ppl = new Map();
  for (const b of PW.results.bindings) {
    const qid = b.p.value.split('/').pop(); if (ppl.has(qid)) continue;
    if (b.jew.value !== 'true' && b.isr.value !== 'true') continue;
    if (EXCL.has(b.he.value)) continue;
    const m = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(b.coord.value); if (!m || !inZone(+m[2], +m[1])) continue;
    ppl.set(qid, { qid, he: b.he.value, place: b.place.value.split('/').pop(), placeHe: b.placeHe?.value || '', lat: +m[2], lon: +m[1], links: +b.links.value,
      died: b.died && b.prec?.value === '11' && /Q1985727$/.test(b.cal?.value || '') ? b.died.value : null, art: b.art ? decodeURIComponent(b.art.value.split('/wiki/').pop()).replace(/_/g, ' ') : null, rabbi: b.rabbi.value === 'true', jew: b.jew.value === 'true' });
  }
  const perPlace = {};
  for (const x of [...ppl.values()].sort((a, b) => b.links - a.links)) {
    if (!x.died || +x.died.slice(0, 4) < 1800) continue; // figures antiques : couvertes par OSM et le modèle des צדיקים (lieu P119 souvent une ville)
    // tombe déjà sur la carte (ex. « קבר הרצל » sur le mont Herzl) : on la complète
    const last = NICK[x.he] || x.he.split(' ').pop();
    const o = out.find(g => (g.rel === 'jewish' || g.rel === 'unknown') && dist(g, x) < 6000 && [g.n.he, g.n.name].some(v => { if (!v) return false; const c = nq(v.replace(/^(קבר|ציון|קברי)\s+/, '')); const L = nq(last).replace(/^בן /, ''); return L.length >= 3 && (' ' + c + ' ').includes(' ' + L + ' '); }));
    if (o) { o.who = x.qid; if (!o.wp && x.art) o.wp = 'he:' + x.art; if (!o.died && x.died) o.died = x.died.slice(0, 10); if (x.rabbi) o._rabbi = 1; gMatched++; continue; }
    const k = perPlace[x.place] = (perPlace[x.place] || 0) + 1, a = k * 2.4, r = 0.00009 * Math.sqrt(k); // pas la vraie tombe : léger décalage autour du cimetière
    const g = { id: 'q' + x.qid.slice(1), lat: +(x.lat + r * Math.sin(a)).toFixed(5), lon: +(x.lon + r * Math.cos(a)).toFixed(5), n: { he: 'קבר ' + x.he }, rel: x.jew ? 'jewish' : 'unknown', src: 'wikidata', who: x.qid, great: 1 };
    if (x.jew) g.relBy = 'wikidata';
    if (x.placeHe) g.at = x.placeHe;
    if (x.art) g.wp = 'he:' + x.art;
    if (x.died) g.died = x.died.slice(0, 10);
    if (x.rabbi) g._rabbi = 1;
    out.push(g); gAdded++;
  }
  console.log('grands d\'Israël :', ppl.size, 'personnes ; reconnues', gMatched, '; ajoutées', gAdded);
} else console.log('::warning title=graves::Wikidata personnes indisponible');
// ---------- tombes absentes d'OSM et de Wikidata, mais dont un arrêt de bus voisin porte le nom : emplacement approché, signalé dans la fiche ----------
{ const OKSTOPS = JSON.parse(await readFile(new URL('./graves-stops.json', import.meta.url), 'utf8')); delete OKSTOPS._doc;
  const core = v => nk(String(v || '').replace(/^(קבר|מקאם|ציון)\s+/, '')); const placed = [], known = [], cand = [];
  for (const s of stops) {
    const c = core(s.he);
    // la tombe est déjà sur la carte : au même endroit (150 m), ou même nom à moins de 2 km
    const same = out.find(o => dist(o, s) < 150 || (dist(o, s) < 2000 && [o.n.he, o.n.name].some(v => { if (!v) return false; const k = core(v); return k === c || k.startsWith(c + ' ') || c.startsWith(k + ' '); })));
    if (same) { known.push(s.he + ' = ' + (same.n.he || same.n.name)); (same.alt || (same.alt = [])).push(s.id); continue; } // l'id de l'arrêt reste un alias de la tombe (tables faites à la main)
    if (!OKSTOPS[s.id]) { cand.push(s.he + ' [' + s.id + ']'); continue; } // pas dans la liste relue : seulement signalé
    const rel = byName(s.he);
    out.push({ id: s.id, lat: s.lat, lon: s.lon, n: { he: s.he }, rel: rel || 'unknown', ...(rel ? { relBy: 'name' } : {}), approx: 1 }); placed.push(s.he);
  }
  if (stops.length) console.log('arrêts de bus au nom d’une tombe :', stops.length, '; emplacement approché (liste relue) :', placed.join(' | ') || '—', '; tombe déjà sur la carte :', known.join(' | ') || '—', '; candidats à relire :', cand.join(' | ') || '—'); }
// Les tables faites à la main sont indexées par id ; l'id d'une tombe change quand OSM et Wikidata se rejoignent (ex. קבר רחל) :
// on cherche donc aussi par élément Wikidata (« q2424300 » ↔ wd Q2424300).
// « alt » : ids des doublons fusionnés dans cette tombe.
const keysOf = o => [o.id, o.wd && 'q' + o.wd.slice(1), o.who && 'q' + o.who.slice(1), ...(o.alt || [])].filter(Boolean);
const tbl = (T, o) => { for (const k of keysOf(o)) if (T[k] !== undefined) return T[k]; };
const used = new Set(), tblUse = (T, o) => { let v; for (const k of keysOf(o)) if (T[k] !== undefined) { used.add(k); if (v === undefined) v = T[k]; } return v; };
// nom hébreu pour les tombes qui n'en ont pas (tools/graves-names.json)
const NAMES = JSON.parse(await readFile(new URL('./graves-names.json', import.meta.url), 'utf8')); delete NAMES._doc;
for (const o of out) { const nm = tbl(NAMES, o); if (nm && !HE.test(o.n.he || '')) o.n.he = nm; }
// le nom affiché est toujours en hébreu : « name » s'il est en hébreu, sinon la tombe est écartée (comptée et listée)
const noHe = [];
for (const o of out) { if (!HE.test(o.n.he || '') && HE.test(o.n.name || '')) o.n.he = o.n.name.replace(/[\u200e\u200f]/g, '').trim(); if (!HE.test(o.n.he || '')) noHe.push(o); }
if (noHe.length) { skipped.nohe = noHe.length; console.log('sans nom hébreu (écartées) :', noHe.map(o => (o.n.name || o.n.en || o.n.ar) + ' [' + o.id + ']').join(' | ')); for (const o of noHe) out.splice(out.indexOf(o), 1); }
// doublons : même nom hébreu à moins de 500 m (ex. un point et un bâtiment pour קבר רחל), ou deux orthographes du même nom à moins de 30 m
// (קבר האימהות / קבר האמהות, נבי סמואל / קבר הנביא שמואל) → une seule tombe, la mieux renseignée
{ const rich = o => (o.wd ? 4 : 0) + (o.wp ? 2 : 0) + (o.who ? 2 : 0) + (o.tpl ? 2 : 0) + (o.relBy === 'tag' ? 1 : 0) + (o.src ? 0 : 1) + (/^(קבר|קברי|מערת) /.test(o.n.he || '') ? 1 : 0);
  for (let i = 0; i < out.length; i++) for (let k = out.length - 1; k > i; k--) { const a = out[i], b = out[k];
    const sameName = nk(a.n.he) === nk(b.n.he) && dist(a, b) <= 500 && !/^(קבר|מערת קבורה|קבר שייח|קבר שיח)$/.test(nk(a.n.he));
    const sameSpot = !a.great && !b.great && dist(a, b) < 30 && sameSkel(a.n.he, b.n.he);
    if (!sameName && !sameSpot) continue;
    const [keep, drop] = rich(b) > rich(a) ? [b, a] : [a, b];
    for (const f of ['wd', 'wp', 'who', 'died', 'tomb', 'denom', 'tpl', 'at', 'f']) if (keep[f] == null && drop[f] != null) keep[f] = drop[f];
    if (keep.rel === 'unknown' && drop.rel !== 'unknown') { keep.rel = drop.rel; keep.relBy = drop.relBy; }
    // deux orthographes : on affiche le nom le plus complet, de préférence « קבר … »
    if (!sameName) { const sc = v => (/^(קבר|קברי) /.test(v) ? 100 : 0) + v.length; if (sc(drop.n.he) > sc(keep.n.he)) keep.n.he = drop.n.he; }
    keep.alt = [...new Set([...(keep.alt || []), drop.id, ...(drop.alt || [])])];
    out[i] = keep; out.splice(k, 1); skipped.dup++; } }
// une tombe de la liste Wikipédia « קברי צדיקים בארץ ישראל » est une tombe de la tradition juive : cela prime sur une religion seulement déduite du nom
// (ex. קבר יהושע בן נון, dont le nom arabe « مقام » faisait une tombe musulmane) ; une religion indiquée par OSM ou Wikidata n'est pas touchée
for (const o of out) if (o.tpl && (o.rel === 'unknown' || o.relBy === 'name') && o.rel !== 'jewish') { o.rel = 'jewish'; o.relBy = 'wikipedia'; }
// religion vérifiée à la main (tools/graves-religion.json) pour les tombes restées « non précisée »
const REL2 = JSON.parse(await readFile(new URL('./graves-religion.json', import.meta.url), 'utf8')); delete REL2._doc;
for (const o of out) { const r2 = tbl(REL2, o); if (r2 && (o.rel === 'unknown' || o.relBy === 'name')) { o.rel = r2; o.relBy = 'check'; } }
// date hébraïque du décès, calculée (décès après 1900, date au jour près, calendrier grégorien), si pas déjà dans graves-hiloula.json
for (const o of out) { if (!o.died || o.h || o.rel !== 'jewish') continue; const y = +o.died.slice(0, 4); if (y < 1900) continue; const hd = hebDate(o.died.slice(0, 10) + 'T12:00:00Z'); if (hd) o.hAuto = { ...hd, k: o._rabbi ? 'h' : 'y' }; }
for (const o of out) delete o._rabbi;
// hiloula / date de décès (calendrier hébreu) : tools/graves-hiloula.json, par id
const HIL = JSON.parse(await readFile(new URL('./graves-hiloula.json', import.meta.url), 'utf8')); delete HIL._doc;
const HM = { tishrei: 'תשרי', cheshvan: 'חשוון', kislev: 'כסלו', tevet: 'טבת', shevat: 'שבט', adar: 'אדר', adar1: 'אדר א׳', adar2: 'אדר ב׳', nisan: 'ניסן', iyar: 'אייר', sivan: 'סיוון', tamuz: 'תמוז', av: 'אב', elul: 'אלול' };
const gem = n => { if (n === 15) return 'ט״ו'; if (n === 16) return 'ט״ז'; const s = (n >= 30 ? 'ל' : n >= 20 ? 'כ' : n >= 10 ? 'י' : '') + (n % 10 ? 'אבגדהוזחט'[n % 10 - 1] : ''); return s.length > 1 ? s.slice(0, -1) + '״' + s.slice(-1) : s + '׳'; };
for (const o of out) { const hm = tblUse(HIL, o), h = hm || o.hAuto; delete o.hAuto; if (h) o.h = { ...h, he: gem(h.d) + ' ב' + HM[h.m], ...(hm ? {} : { auto: 1 }) }; }
// une date de hiloula saisie à la main ne doit jamais se perdre : si sa tombe a disparu, le robot s'arrête et les données en place sont gardées
const lost = Object.keys(HIL).filter(id => !used.has(id));
if (lost.length) { console.error('::error title=graves::hiloula sans tombe (id changé ?) : ' + lost.join(' ') + ' — données gardées'); process.exit(1); }
const counts = {}; for (const o of out) counts[o.rel] = (counts[o.rel] || 0) + 1;
// sécurité : un serveur Overpass renvoie parfois une liste incomplète ; on ne remplace pas les données par bien moins
try { const prev = JSON.parse(await readFile(new URL('../public/graves/graves.json', import.meta.url), 'utf8')); if (out.length < prev.places.length * 0.95) { console.error('::error title=graves::liste incomplète (' + out.length + ' contre ' + prev.places.length + ') : données gardées'); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
await mkdir(new URL('../public/graves/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/graves/graves.json', import.meta.url), JSON.stringify({
  generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL ; Wikidata CC0',
  method: 'OpenStreetMap (historic=tomb, lieux nommés « קבר / מקאם / Tomb of… ») + Wikidata (tombeaux, mausolées, maqams). Religion : tag OSM ou Wikidata (P140), sinon déduite du nom (relBy=name), sinon non précisée. Cimetières exclus.',
  counts, places: out
}) + '\n');
console.log('tombes', out.length, JSON.stringify(counts), 'écartés', JSON.stringify(skipped));
