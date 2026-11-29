// Statistiques de l'espace religieux dans la Vieille Ville de Jérusalem → public/jerusalem3d/stats.json
// Source : OpenStreetMap (ODbL) — contours de la Vieille Ville et des quartiers, lieux de culte, tous les bâtiments.
// Méthode (statisticien) :
//  - surfaces planes calculées par la formule du lacet sur une projection locale (équirectangulaire, précision < 0,1 % à cette échelle) ;
//  - « emprise bâtie » = bâtiments (building=*) qui sont des lieux de culte ou dont le centre tombe dans un lieu de culte ;
//  - « surface des sites » = polygones amenity=place_of_worship de premier niveau (cours et parvis compris), sans double compte des polygones imbriqués ;
//  - le mont du Temple / Haram al-Sharif est isolé : il pèse plus que tout le reste et fausserait la comparaison ;
//  - un lieu cartographié par un simple point compte dans les effectifs mais pas dans les surfaces : on publie ce taux de couverture.
// Usage : node tools/build-jerusalem-stats.mjs   (Internet ; exécuté par .github/workflows/jerusalem-stats.yml)
import { writeFile } from 'node:fs/promises';
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const B = '31.7695,35.2235,31.7830,35.2385';
const q = `[out:json][timeout:180];
(rel["place"~"^(quarter|neighbourhood)$"](${B});way["place"~"^(quarter|neighbourhood)$"](${B});
 rel["name:en"~"^Old City"](${B});way["name:en"~"^Old City"](${B});
 nwr["amenity"="place_of_worship"](${B});nwr["building"~"^(church|cathedral|chapel|mosque|synagogue)$"](${B});
 way["building"](${B});rel["building"](${B});way["barrier"="city_wall"](${B});
 rel["boundary"](${B});rel["historic"](${B});way["historic"~"district|city"](${B});
 nwr["name:en"~"Temple Mount|Haram|Noble Sanctuary"](${B});nwr["name:he"="הר הבית"](${B}););
out body geom;`;
let j = null;
for (let round = 0; round < 4 && !j; round++) for (const ep of ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter']) {
  try { const r = await fetch(ep, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) });
    if (!r.ok) { console.log('HTTP', r.status, ep); await sleep(8000); continue; }
    const t = await r.json(); if ((t.elements || []).length > 200) { j = t; console.log('OK', ep, t.elements.length); break; } console.log('trop peu', (t.elements || []).length);
  } catch (e) { console.log(ep, e.message); await sleep(8000); }
}
if (!j) { console.error('Overpass indisponible'); process.exit(1); }

// ---------- géométrie ----------
const LAT0 = 31.7767, KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KY = 110574;
const xy = p => [(p.lon - 35.2315) * KX, (p.lat - LAT0) * KY];
const ringArea = R => { let a = 0; for (let i = 0, n = R.length; i < n; i++) { const [x1, y1] = R[i], [x2, y2] = R[(i + 1) % n]; a += x1 * y2 - x2 * y1; } return Math.abs(a) / 2; };
const centroid = R => { let x = 0, y = 0; for (const p of R) { x += p[0]; y += p[1]; } return [x / R.length, y / R.length]; };
const inRing = ([x, y], R) => { let c = false; for (let i = 0, k = R.length - 1; i < R.length; k = i++) { const [xi, yi] = R[i], [xk, yk] = R[k]; if ((yi > y) !== (yk > y) && x < (xk - xi) * (y - yi) / (yk - yi) + xi) c = !c; } return c; };
// relations : assembler les anneaux à partir des chemins membres
function assemble(ways) {
  const segs = ways.map(w => w.map(xy)), rings = [];
  while (segs.length) {
    let ring = segs.shift();
    let guard = 0;
    while (guard++ < 500) {
      const a = ring[0], b = ring[ring.length - 1];
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 2 && ring.length > 3) break;
      const i = segs.findIndex(s => { const s0 = s[0], s1 = s[s.length - 1]; return Math.hypot(s0[0] - b[0], s0[1] - b[1]) < 2 || Math.hypot(s1[0] - b[0], s1[1] - b[1]) < 2; });
      if (i < 0) break;
      let s = segs.splice(i, 1)[0]; if (Math.hypot(s[0][0] - b[0], s[0][1] - b[1]) >= 2) s = s.slice().reverse();
      ring = ring.concat(s.slice(1));
    }
    if (ring.length > 3) rings.push(ring);
  }
  return rings;
}
function polygon(el) {
  if (el.type === 'way' && el.geometry && el.geometry.length > 3) { const R = el.geometry.map(xy); const a = R[0], b = R[R.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.5) return null; return { outer: [R], inner: [] }; }
  if (el.type === 'relation' && el.members) {
    const o = el.members.filter(m => m.type === 'way' && m.role !== 'inner' && m.geometry).map(m => m.geometry), i = el.members.filter(m => m.type === 'way' && m.role === 'inner' && m.geometry).map(m => m.geometry);
    const outer = assemble(o); if (!outer.length) return null; return { outer, inner: assemble(i) };
  }
  return null;
}
const area = P => P.outer.reduce((s, R) => s + ringArea(R), 0) - P.inner.reduce((s, R) => s + ringArea(R), 0);
const inPoly = (pt, P) => P.outer.some(R => inRing(pt, R)) && !P.inner.some(R => inRing(pt, R));
const ptOf = el => el.type === 'node' ? xy(el) : el.center ? xy(el.center) : el.bounds ? xy({ lat: (el.bounds.minlat + el.bounds.maxlat) / 2, lon: (el.bounds.minlon + el.bounds.maxlon) / 2 }) : null;

// ---------- diagnostic : ce qu'OSM appelle quartier / Vieille Ville / mont du Temple ----------
for (const el of j.elements) { const t = el.tags || {}; const nm = [t.name, t['name:en'], t['name:he']].filter(Boolean).join(' | ');
  if (t.place || /Quarter|Old City|Temple Mount|Haram|רובע|העיר העתיקה|הר הבית/i.test(nm)) { const P = polygon(el); console.log('DIAG', el.type, el.id, 'place=' + (t.place || ''), 'boundary=' + (t.boundary || ''), 'historic=' + (t.historic || ''), 'landuse=' + (t.landuse || ''), 'amenity=' + (t.amenity || ''), nm.slice(0, 80), P ? 'poly ' + Math.round(area(P)) + ' m²' : (el.type === 'relation' ? 'membres:' + (el.members || []).length + ' geom:' + (el.members || []).filter(m => m.geometry).length : 'pas de polygone')); } }

// ---------- Vieille Ville et quartiers ----------
const T = el => el.tags || {};
const QN = { muslim: /Muslim Quarter|הרובע המוסלמי/i, christian: /Christian Quarter|הרובע הנוצרי/i, jewish: /Jewish Quarter|הרובע היהודי/i, armenian: /Armenian Quarter|הרובע הארמני/i };
const QH = { muslim: 'הרובע המוסלמי', christian: 'הרובע הנוצרי', jewish: 'הרובע היהודי', armenian: 'הרובע הארמני', temple: 'הר הבית' };
const quarters = {};
for (const el of j.elements) { const t = T(el), nm = [t.name, t['name:en'], t['name:he']].join(' | ');
  if (!t.place && !t.boundary && !t.historic && !t.landuse) continue;
  for (const [k, rx] of Object.entries(QN)) if (rx.test(nm) && !quarters[k]) { const P = polygon(el); if (P) quarters[k] = { P, osm: el.type[0] + el.id, area: area(P) }; } }
let temple = null;
for (const el of j.elements) { const t = T(el); if (!/Temple Mount|Haram|Noble Sanctuary|הר הבית/i.test([t['name:en'], t['name:he'], t.name].join(' '))) continue; const P = polygon(el); if (!P) continue; const a = area(P); if (a > 100000 && a < 200000 && (!temple || a > temple.area)) temple = { P, osm: el.type[0] + el.id, area: a, tags: { amenity: t.amenity, religion: t.religion } }; }
let old = null;
for (const el of j.elements) { const t = T(el); if (!/^Old City|^העיר העתיקה/i.test(t['name:en'] || t['name:he'] || '')) continue; const P = polygon(el); if (P) { const a = area(P); if (a > 700000 && a < 1200000 && (!old || a > old.area)) old = { P, osm: el.type[0] + el.id, area: a }; } }
// plan B : contour = anneau des murailles ottomanes (chemins barrier=city_wall de la zone, assemblés)
if (!old) { const walls = j.elements.filter(el => el.type === 'way' && (el.tags || {}).barrier === 'city_wall' && el.geometry).map(el => el.geometry);
  const rings = assemble(walls).map(R => ({ outer: [R], inner: [] })).map(P => ({ P, a: area(P) })).filter(x => x.a > 700000 && x.a < 1200000);
  console.log('murailles :', walls.length, 'chemins →', rings.map(x => Math.round(x.a)).join(', ') || 'aucun anneau fermé');
  if (rings.length) old = { P: rings[0].P, osm: 'barrier=city_wall', area: rings[0].a }; }
const qSum = Object.values(quarters).reduce((s, x) => s + x.area, 0);
console.log('Vieille Ville', old && Math.round(old.area), '· quartiers', Object.keys(quarters).join(','), Math.round(qSum), '· mont du Temple', temple && Math.round(temple.area));
const OLD_AREA = old ? old.area : qSum + (temple ? temple.area : 0);
const inOld = pt => old ? inPoly(pt, old.P) : Object.values(quarters).some(x => inPoly(pt, x.P)) || (temple && inPoly(pt, temple.P));
const quarterOf = pt => { if (temple && inPoly(pt, temple.P)) return 'temple'; for (const [k, x] of Object.entries(quarters)) if (inPoly(pt, x.P)) return k; return null; };

// ---------- lieux de culte ----------
const relOf = t => { const r = t.religion, b = t.building; if (r === 'jewish' || b === 'synagogue') return 'jewish'; if (r === 'christian' || /^(church|cathedral|chapel)$/.test(b || '')) return 'christian'; if (r === 'muslim' || b === 'mosque') return 'muslim'; return r ? 'other' : null; };
const W = [];
for (const el of j.elements) { const t = T(el); if (t.amenity !== 'place_of_worship' && !/^(church|cathedral|chapel|mosque|synagogue)$/.test(t.building || '')) continue;
  const rel = relOf(t); if (!rel) continue; const P = polygon(el); const pt = P ? centroid(P.outer[0]) : ptOf(el); if (!pt || !inOld(pt)) continue;
  W.push({ id: el.type[0] + el.id, rel, P, pt, a: P ? area(P) : 0, building: !!t.building, site: t.amenity === 'place_of_worship', name: t['name:he'] || t.name || t['name:en'] || '', en: t['name:en'] || t.name || '', q: quarterOf(pt) }); }
// le mont du Temple n'est pas un « lieu » parmi d'autres : traité à part
const isTemple = w => temple && w.P && Math.abs(w.a - temple.area) / temple.area < 0.15;
const W2 = W.filter(w => !isTemple(w));
// sites de premier niveau : polygone de culte qui n'est pas contenu dans un plus grand de même religion
const sites = W2.filter(w => w.P && w.site).sort((a, b) => b.a - a.a);
const top = []; for (const s of sites) if (!top.some(t => t.rel === s.rel && inPoly(s.pt, t.P))) top.push(s);
// emprise bâtie : bâtiments religieux + bâtiments dont le centre est dans un site
const blds = []; for (const el of j.elements) { const t = T(el); if (!t.building || (el.type !== 'way' && el.type !== 'relation')) continue; const P = polygon(el); if (!P) continue; const pt = centroid(P.outer[0]); if (!inOld(pt)) continue; blds.push({ id: el.type[0] + el.id, P, pt, a: area(P), t }); }
const totalBuilt = blds.reduce((s, b) => s + b.a, 0);
const relBld = blds.map(b => { let r = relOf(b.t); if (!r) { const s = top.find(s => inPoly(b.pt, s.P)); r = s ? s.rel : null; } if (!r && temple && inPoly(b.pt, temple.P)) r = 'temple'; return { ...b, rel: r, q: quarterOf(b.pt) }; }).filter(b => b.rel);

// ---------- agrégats ----------
const RELS = ['jewish', 'christian', 'muslim'], QS = ['muslim', 'christian', 'jewish', 'armenian'];
const r1 = v => Math.round(v);
const agg = (rel, q) => {
  const ww = W2.filter(w => w.rel === rel && (!q || w.q === q)), bb = relBld.filter(b => b.rel === rel && (!q || b.q === q)), ss = top.filter(s => s.rel === rel && (!q || s.q === q));
  return { n: ww.filter(w => w.site || !ww.some(o => o !== w && o.site && o.P && inPoly(w.pt, o.P))).length, mapped: ww.filter(w => w.P).length, points: ww.filter(w => !w.P).length,
    built: r1(bb.reduce((s, b) => s + b.a, 0)), site: r1(ss.reduce((s, x) => s + x.a, 0)), sizes: bb.map(b => r1(b.a)).sort((a, b) => a - b) };
};
// contours exportés pour le coloriage du sol (lat/lon, simplifiés à ~2 m)
const toLL = ([x, y]) => [+(y / KY + LAT0).toFixed(6), +(x / KX + 35.2315).toFixed(6)];
const simp = (R, eps = 2) => { if (R.length < 4) return R; const keep = [R[0]]; let last = R[0]; for (let i = 1; i < R.length - 1; i++) { const p = R[i]; if (Math.hypot(p[0] - last[0], p[1] - last[1]) >= eps) { keep.push(p); last = p; } } keep.push(R[R.length - 1]); return keep; };
const ringLL = P => simp(P.outer.slice().sort((a, b) => ringArea(b) - ringArea(a))[0]).map(toLL);
const med = A => A.length ? (A.length % 2 ? A[(A.length - 1) / 2] : (A[A.length / 2 - 1] + A[A.length / 2]) / 2) : 0;
const out = { generatedAt: new Date().toISOString(), license: '© OpenStreetMap contributors, ODbL',
  oldCity: { area: r1(OLD_AREA), source: old ? 'osm ' + old.osm : 'somme des quartiers + mont du Temple', builtTotal: r1(totalBuilt), buildings: blds.length },
  temple: temple ? { area: r1(temple.area), osm: temple.osm, built: r1(relBld.filter(b => b.rel === 'temple').reduce((s, b) => s + b.a, 0)) } : null,
  oldRing: old ? ringLL(old.P) : null, templeRing: temple ? ringLL(temple.P) : null,
  quarters: Object.fromEntries(QS.filter(k => quarters[k]).map(k => [k, { he: QH[k], area: r1(quarters[k].area), osm: quarters[k].osm, ring: ringLL(quarters[k].P), builtTotal: r1(blds.filter(b => quarterOf(b.pt) === k).reduce((s, b) => s + b.a, 0)) }])),
  religions: Object.fromEntries(RELS.map(r => { const a = agg(r); return [r, { ...a, median: r1(med(a.sizes)), sizes: undefined }]; })),
  byQuarter: Object.fromEntries(QS.filter(k => quarters[k]).map(k => [k, Object.fromEntries(RELS.map(r => { const a = agg(r, k); return [r, { n: a.n, built: a.built }]; }))])),
  largest: Object.fromEntries(RELS.map(r => [r, top.filter(s => s.rel === r).slice(0, 5).map(s => ({ name: s.name, en: s.en, site: r1(s.a), built: r1(relBld.filter(b => inPoly(b.pt, s.P)).reduce((x, b) => x + b.a, 0)), q: s.q }))])) };
for (const r of RELS) delete out.religions[r].sizes;
await writeFile(new URL('../public/jerusalem3d/stats.json', import.meta.url), JSON.stringify(out, null, 1) + '\n');
console.log('Vieille Ville m²', out.oldCity.area, '· bâti total', out.oldCity.builtTotal, '·', JSON.stringify(out.religions));
