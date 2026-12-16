'use strict';
const pointOK = (p) =>
  Array.isArray(p) &&
  p.length >= 2 &&
  Number.isFinite(p[0]) &&
  Math.abs(p[0]) <= 90 &&
  Number.isFinite(p[1]) &&
  Math.abs(p[1]) <= 180;
function meters(a, b) {
  const r = Math.PI / 180,
    h =
      Math.sin(((a[0] - b[0]) * r) / 2) ** 2 +
      Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(((a[1] - b[1]) * r) / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(Math.min(h, 1)));
}
// Point format [latitude, longitude, seconds from audio start, segment].
function joinable(a, b) {
  return (
    a &&
    b &&
    a[3] === b[3] &&
    b[2] - a[2] <= 30 &&
    (a[3] === 'demo' || meters(a, b) <= Math.max(120, (b[2] - a[2]) * 65))
  );
}
function position(pts, t) {
  let lo = 0,
    hi = pts.length;
  while (lo < hi) {
    let m = (lo + hi) >> 1;
    if (pts[m][2] < t) lo = m + 1;
    else hi = m;
  }
  let a = pts[lo - 1],
    b = pts[lo];
  if (b && Math.abs(t - b[2]) < 0.001) return b.slice(0, 2);
  if (!joinable(a, b)) return null;
  let f = (t - a[2]) / (b[2] - a[2]);
  return [0, 1].map((i) => a[i] + (b[i] - a[i]) * f);
}
function paths(pts) {
  const out = [];
  pts.forEach((p, i) => {
    if (!joinable(pts[i - 1], p)) out.push([]);
    out.at(-1).push(p);
  });
  return out;
}
function clipped(pts, dur) {
  let inRange = pts.filter((p) => p[2] >= 0 && p[2] <= dur);
  for (let t of [0, dur]) {
    let v = position(pts, t);
    if (!v || inRange.some((p) => p[2] === t)) continue;
    let idx = pts.findIndex((p) => p[2] > t);
    if (idx < 0) continue;
    inRange[t ? 'push' : 'unshift']([...v, t, pts[idx][3]]);
  }
  return inRange;
}
function snap(pts, target) {
  let best = Infinity,
    time = null;
  const x = Math.cos((target[0] * Math.PI) / 180);
  for (let i = 0; i < pts.length; i++) {
    let a = pts[i],
      b = joinable(a, pts[i + 1]) ? pts[i + 1] : a;
    let u = a[0] - target[0],
      v = x * (a[1] - target[1]),
      dx = b[0] - a[0],
      dy = x * (b[1] - a[1]);
    let f = Math.min(1, Math.max(0, -(u * dx + v * dy) / (dx * dx + dy * dy || 1))),
      d = (u + f * dx) ** 2 + (v + f * dy) ** 2;
    if (d < best) {
      best = d;
      time = a[2] + (b[2] - a[2]) * f;
    }
  }
  return time;
}
function clock(t) {
  let s = Math.max(0, Math.floor(t || 0));
  return (
    (s >= 3600 ? String(Math.floor(s / 3600)) + ':' : '') +
    [Math.floor(s / 60) % 60, s % 60].map((x) => String(x).padStart(2, '0')).join(':')
  );
}
function readGPX(xml) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.querySelector('parsererror')) throw Error('Ce fichier GPX est illisible.');
  let segs = [...doc.getElementsByTagNameNS('*', 'trkseg')],
    pts = [];
  if (!segs.length) segs = [...doc.getElementsByTagNameNS('*', 'rte')];
  segs.forEach((s, i) => {
    for (let e of s.children) {
      if (!['trkpt', 'rtept'].includes(e.localName) || !e.hasAttribute('lat') || !e.hasAttribute('lon'))
        continue;
      let tm = e.getElementsByTagNameNS('*', 'time')[0]?.textContent.trim() || '';
      let p = [+e.getAttribute('lat'), +e.getAttribute('lon'), Date.parse(tm), i];
      if (pointOK(p) && Number.isFinite(p[2]) && /(Z|[+-]\d\d:\d\d)$/i.test(tm)) pts.push(p);
    }
  });
  if (pts.length < 2)
    throw Error('Il faut une trace GPX avec au moins deux points datés et leur fuseau horaire.');
  return pts.sort((a, b) => a[2] - b[2]);
}
function writeGPX(s) {
  return (
    '<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="Moreh Derech" xmlns="http://www.topografix.com/GPX/1/1"><trk>' +
    paths(s.pts)
      .map(
        (seg) =>
          '<trkseg>' +
          seg
            .map(
              (p) =>
                '<trkpt lat="' +
                p[0] +
                '" lon="' +
                p[1] +
                '"><time>' +
                new Date(s.start + p[2] * 1000).toISOString() +
                '</time></trkpt>',
            )
            .join('') +
          '</trkseg>',
      )
      .join('') +
    '</trk></gpx>'
  );
}
function sample(places) {
  return places
    .map((p, i) => [p[0], p[1], 6 * i, 'demo'])
    .concat([[...places.at(-1).slice(0, 2), 36, 'demo']]);
}
