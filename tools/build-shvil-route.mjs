// tools/build-shvil-route.mjs — « Le Shvil raconté par Moreh Derech » : public/shvil/route.json
// 1. Le tracé du שביל ישראל vient de la couche des sentiers (public/trails/trails.json, OSM, NON vérifié).
//    Ses morceaux sont mis bout à bout du sud au nord, puis on calcule les km le long du tracé.
// 2. Les lieux viennent UNIQUEMENT du contenu du site, avec leurs sources : sites d'examen
//    (public/exam/*.json), fiches de géologie (public/geology/geology.json) et sites 3D (public/sites3d).
//    Un lieu est gardé s'il est à moins de MAX_OFF km du tracé.
// Rien n'est inventé ici : seuls des calculs de distance et des copies de faits déjà sourcés.
import fs from 'node:fs';

const MAX_OFF = 3;          // km entre le lieu et le tracé
const FACTS = 3;            // faits montrés par lieu
const read = p => JSON.parse(fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8'));
const R = 6371.0088, rad = Math.PI / 180;
const km = (a, b) => { // haversine
  const dl = (b[0] - a[0]) * rad, dn = (b[1] - a[1]) * rad;
  const h = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dn / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

// ---------- 1. Tracé
const trails = read('public/trails/trails.json');
const shvil = trails.trails.find(t => t.c === 'int');
if (!shvil) throw new Error('שביל ישראל introuvable dans trails.json');
const parts = shvil.l.map(a => { const out = []; let y = a[0], x = a[1]; out.push([y / 1e5, x / 1e5]);
  for (let i = 2; i + 1 < a.length; i += 2) { y += a[i]; x += a[i + 1]; out.push([y / 1e5, x / 1e5]); } return out; });
// Mise bout à bout : on part du morceau qui a le point le plus au sud, puis on accroche le morceau le plus proche.
let rest = parts.slice(), line = [], gaps = [];
let first = rest.reduce((b, p, i) => Math.min(p[0][0], p.at(-1)[0]) < Math.min(rest[b][0][0], rest[b].at(-1)[0]) ? i : b, 0);
let cur = rest.splice(first, 1)[0]; if (cur.at(-1)[0] < cur[0][0]) cur.reverse(); line = cur.slice();
while (rest.length) {
  const end = line.at(-1); let best = null;
  rest.forEach((p, i) => { for (const rev of [false, true]) { const d = km(end, rev ? p.at(-1) : p[0]); if (!best || d < best.d) best = { i, rev, d }; } });
  const p = rest.splice(best.i, 1)[0]; if (best.rev) p.reverse();
  if (best.d > 0.05) gaps.push({ at: Math.round(best.d * 10) / 10 });
  line = line.concat(p);
}
if (line[0][0] > line.at(-1)[0]) line.reverse(); // du sud au nord
const cum = [0]; for (let i = 1; i < line.length; i++) cum.push(cum[i - 1] + km(line[i - 1], line[i]));
const total = cum.at(-1);

// Point le plus proche sur le tracé : km le long du tracé et distance au tracé (projection plane locale).
function locate(p) {
  let best = { off: Infinity, km: 0 };
  const c = Math.cos(p[0] * rad), X = q => [(q[1] - p[1]) * 111.32 * c, (q[0] - p[0]) * 110.57];
  for (let i = 1; i < line.length; i++) {
    const a = X(line[i - 1]), b = X(line[i]), dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy;
    const u = L2 ? Math.max(0, Math.min(1, -(a[0] * dx + a[1] * dy) / L2)) : 0;
    const off = Math.hypot(a[0] + u * dx, a[1] + u * dy);
    if (off < best.off) best = { off, km: cum[i - 1] + u * (cum[i] - cum[i - 1]) };
  }
  return best;
}

// ---------- 2. Lieux du site
const pois = [];
const tours = Object.fromEntries(read('public/siyurim-catalog.json').tours.map(t => [t.id, t.title]));
const regions = read('public/exam/regions.json').regions;
for (const r of regions) {
  const d = read('public/exam/' + r.file);
  for (const s of d.sites || []) {
    if (s.lat == null || s.lon == null || !(s.facts || []).length) continue;
    if ((s.status || []).includes('unverified')) continue; // « טרם אומת » : jamais présenté comme vérifié
    const at = locate([s.lat, s.lon]); if (at.off > MAX_OFF) continue;
    const src = k => { const x = d.sources && d.sources[k]; return x ? { t: x.title, url: x.url || 'https://drive.google.com/open?id=' + encodeURIComponent(x.id) } : null; };
    const facts = s.facts.filter(f => f.he && src(f.src)).slice(0, FACTS).map(f => ({ he: f.he, src: src(f.src) }));
    if (!facts.length) continue;
    pois.push({ id: 'ex:' + r.id + ':' + s.id, kind: 'exam', he: s.he, short: s.short || s.he, lat: s.lat, lon: s.lon,
      region: r.he, status: (s.status || []).map(k => d.statusLabels[k]).filter(Boolean),
      tours: (s.course || []).map(id => tours[id]).filter(Boolean), facts, link: 'exam.html#/s/' + r.id + '/' + s.id, km: at.km, off: at.off });
  }
}
const geo = read('public/geology/geology.json'), gsrc = Object.fromEntries(geo.sources.map(s => [s.id, { t: s.title, url: s.url }]));
for (const p of geo.places) {
  const at = locate([p.lat, p.lon]); if (at.off > MAX_OFF) continue;
  const facts = (p.facts || []).filter(f => f.text && gsrc[f.src]).slice(0, FACTS).map(f => ({ he: f.text, src: gsrc[f.src] }));
  if (!facts.length) continue;
  const he = p.n && p.n.he || p.id;
  pois.push({ id: 'geo:' + p.id, kind: 'geo', he, short: he, lat: p.lat, lon: p.lon, facts,
    link: 'map.html?f=geo,trails&v=' + p.lat.toFixed(4) + ',' + p.lon.toFixed(4) + ',13', km: at.km, off: at.off });
}
// Sites 3D : seulement un lien (« voir en 3D ») vers le lieu du cours le plus proche, ou un lieu à part.
const s3d = [];
for (const dir of fs.readdirSync(new URL('../public/sites3d/', import.meta.url))) {
  const base = 'public/sites3d/' + dir + '/';
  if (!fs.existsSync(new URL('../' + base + 'geo.json', import.meta.url)) || !fs.existsSync(new URL('../' + base + 'site.json', import.meta.url))) continue;
  const g = read(base + 'geo.json'), s = read(base + 'site.json'), a = Object.values(g.anchors || {})[0];
  if (!a || a.lat == null) continue;
  const at = locate([a.lat, a.lon]); if (at.off > MAX_OFF) continue;
  s3d.push({ site: dir, he: s.title && s.title.he, lat: a.lat, lon: a.lon, km: at.km, off: at.off, link: 'site3d.html?site=' + dir });
}
for (const m of s3d) { // le lieu du cours le plus proche (moins de 1,5 km) reçoit le lien
  const near = pois.filter(p => km([p.lat, p.lon], [m.lat, m.lon]) < 1.5).sort((a, b) => km([a.lat, a.lon], [m.lat, m.lon]) - km([b.lat, b.lon], [m.lat, m.lon]));
  for (const p of near) p.site3d = { he: m.he, link: m.link };
  // Aucun lieu du cours à côté : le site 3D devient un arrêt à lui seul (lien seulement, sans fait recopié).
  if (!near.length) pois.push({ id: '3d:' + m.site, kind: '3d', he: m.he, short: m.he, lat: m.lat, lon: m.lon, facts: [],
    site3d: { he: m.he, link: m.link }, link: m.link, km: m.km, off: m.off });
}

pois.sort((a, b) => a.km - b.km);
const r1 = x => Math.round(x * 10) / 10;
// Tracé allégé pour le téléphone : un point tous les ~200 m, codé comme trails.json (Δ en 1e-5 degré).
// Le km de chaque point gardé est celui du tracé COMPLET (sinon les virages coupés raccourcissent le chemin).
const keep = [line[0]], keepKm = [0]; let last = 0;
for (let i = 1; i < line.length; i++) if (cum[i] - cum[last] >= 0.2 || i === line.length - 1) { keep.push(line[i]); keepKm.push(cum[i]); last = i; }
const kmEnc = []; let pk = 0; for (const k of keepKm) { const K = Math.round(k * 100); kmEnc.push(K - pk); pk = K; } // Δ en 10 m
const enc = []; let py = 0, px = 0;
for (const [y, x] of keep) { const Y = Math.round(y * 1e5), X = Math.round(x * 1e5); enc.push(Y - py, X - px); py = Y; px = X; }

const out = {
  generated: new Date().toISOString().slice(0, 10),
  about: 'הנתיב: שכבת השבילים של המפה (OpenStreetMap), לא נבדק. המקומות והעובדות: מתוכן מורה דרך, עם המקורות שלהם.',
  trail: { source: trails.source, license: trails.license, attribution: trails.attribution, verified: false, km: r1(total), osmKm: shvil.km, parts: parts.length, gaps: gaps.length,
    south: line[0].map(v => +v.toFixed(5)), north: line.at(-1).map(v => +v.toFixed(5)) },
  maxOffKm: MAX_OFF,
  line: enc,
  lineKm: kmEnc,
  pois: pois.map(p => Object.assign({}, p, { km: r1(p.km), off: r1(p.off), lat: +p.lat.toFixed(5), lon: +p.lon.toFixed(5) }))
};
fs.writeFileSync(new URL('../public/shvil/route.json', import.meta.url), JSON.stringify(out) + '\n');
console.log(`route.json : ${r1(total)} km (OSM ${shvil.km}), ${parts.length} morceaux, ${gaps.length} trous, ${keep.length} points, ${pois.length} lieux (${pois.filter(p => p.kind === 'exam').length} examen, ${pois.filter(p => p.kind === 'geo').length} géologie), ${s3d.length} sites 3D`);
if (gaps.length) console.log('trous (km) :', gaps.map(g => g.at).join(', '));
