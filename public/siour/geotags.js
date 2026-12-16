'use strict';
// Use a recorded position only. A manually named place is a separate field.
function tripSlug(title) {
  return (
    String(title || 'Siour')
      .normalize('NFC')
      .replace(/[^\p{L}\p{M}\p{N} -]+/gu, ' ')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 64) || 'Siour'
  );
}
function captureName(s) {
  const d = new Date(s.start);
  const stamp = new Date(s.start - (s.tzOffset ?? d.getTimezoneOffset()) * 60000)
    .toISOString()
    .slice(0, 19)
    .replace('T', '_')
    .replaceAll(':', '-');
  return stamp + '_' + tripSlug(s.title);
}
function audioName(s, ext) {
  const p = s.demo ? null : s.pts[0];
  return captureName(s) + (p ? '_GPS_' + p[0].toFixed(5) + '_' + p[1].toFixed(5) : '') + '.' + ext;
}
function gpsText(p) {
  return p
    .slice(0, 2)
    .map((n) => n.toFixed(6))
    .join(',');
}
function mapsLink(p) {
  return 'https://www.google.com/maps/search/?api=1&query=' + gpsText(p);
}
function recentFix(pts, t, age = 5) {
  const p = pts.at(-1);
  return p && t >= p[2] && t - p[2] <= age ? p : null;
}
function archiveTrack(s) {
  return {
    version: 1,
    start: s.start,
    title: s.title,
    tzOffset: s.tzOffset,
    pts: s.pts.map(([y, x, t, seg, accuracy]) => [
      Number(y.toFixed(6)),
      Number(x.toFixed(6)),
      t,
      seg,
      ...(Number.isFinite(accuracy) ? [accuracy] : []),
    ]),
  };
}
function isTrack(s) {
  return (
    s?.version === 1 &&
    Number.isFinite(s.start) &&
    Number.isFinite(new Date(s.start).getTime()) &&
    typeof s.title === 'string' &&
    s.title.length <= 500 &&
    (s.tzOffset == null || (Number.isInteger(s.tzOffset) && Math.abs(s.tzOffset) <= 840)) &&
    Array.isArray(s.pts) &&
    s.pts.length > 0 &&
    s.pts.length <= 300000 &&
    s.pts.every(
      (p, i) =>
        pointOK(p) &&
        Number.isFinite(p[2]) &&
        p[2] >= 0 &&
        (!i || s.pts[i - 1][2] < p[2]) &&
        Number.isInteger(p[3]),
    )
  );
}
// Matroska SimpleTags. Write before the first cluster only in unindexed
// WebM recordings created here. Never rewrite media supplied by the user.
function ebmlLength(n) {
  let size = 1;
  while (n >= 2 ** (7 * size) - 1) size++;
  const b = new Uint8Array(size);
  for (let i = size - 1; i >= 0; i--) {
    b[i] = n % 256;
    n = Math.floor(n / 256);
  }
  b[0] |= 128 >> (size - 1);
  return b;
}
function combine(...parts) {
  const data = new Uint8Array(parts.reduce((len, p) => len + p.length, 0));
  let n = 0;
  for (const part of parts) {
    data.set(part, n);
    n += part.length;
  }
  return data;
}
function element(id, ...parts) {
  const size = parts.reduce((n, x) => n + x.length, 0);
  return combine(id, ebmlLength(size), ...parts);
}
function readElement(buf, at) {
  const width = (b) => (b ? Math.clz32(b) - 23 : 0);
  const w = width(buf[at]);
  if (w < 1 || w > 4) return null;
  let id = 0;
  for (let i = 0; i < w; i++) id = id * 256 + buf[at++];
  const l = width(buf[at]);
  if (!l || at + l > buf.length) return null;
  const field = at;
  let len = buf[at++] & ((1 << (8 - l)) - 1);
  let unknown = len === (1 << (8 - l)) - 1;
  for (let i = 1; i < l; i++) {
    unknown = unknown && buf[at] === 255;
    len = len * 256 + buf[at++];
  }
  return { id, field, start: at, end: unknown ? Infinity : at + len };
}
function findElement(buf, start, end, wanted) {
  for (let at = start; at < Math.min(end, buf.length);) {
    const el = readElement(buf, at);
    if (!el || el.start > end) return null;
    if (el.id === wanted) return el;
    if (el.end <= at || el.end > end) return null;
    at = el.end;
  }
  return null;
}
async function tagRecording(source, s) {
  if (!source.type.includes('webm') || s.demo || !s.pts.length) return source;
  const header = new Uint8Array(await source.slice(0, 65536).arrayBuffer());
  const seg = findElement(header, 0, Infinity, 0x18538067);
  if (!seg || (seg.end !== Infinity && seg.end !== source.size)) return source;
  const cluster = findElement(header, seg.start, Infinity, 0x1f43b675);
  if (!cluster) return source;
  const cut = cluster.field - 4;
  if ([0x114d9b74, 0x1c53bb6b, 0x1254c367, 0xbf].some((id) => findElement(header, seg.start, cut, id)))
    return source;
  const encode = (str) => new TextEncoder().encode(str);
  const simple = (key, value) =>
    element([0x67, 0xc8], element([0x45, 0xa3], encode(key)), element([0x44, 0x87], encode(value)));
  const track = archiveTrack(s);
  if (!isTrack(track)) return source;
  const tags = element(
    [0x12, 0x54, 0xc3, 0x67],
    element(
      [0x73, 0x73],
      element([0x63, 0xc0]),
      simple('TITLE', s.title),
      simple('DATE_RECORDED', new Date(s.start).toISOString()),
      simple('LOCATION', gpsText(s.pts[0])),
      simple('COMMENT', 'Premier point GPS à ' + clock(s.pts[0][2]) + ' · ' + mapsLink(s.pts[0])),
      simple('MOREH_DERECH_GPS', JSON.stringify(track)),
    ),
  );
  if (tags.length > 8 * 1024 * 1024) return source;
  return new Blob(
    [
      source.slice(0, seg.field),
      ebmlLength(source.size - seg.start + tags.length),
      source.slice(seg.start, cut),
      tags,
      source.slice(cut),
    ],
    { type: source.type },
  );
}
async function embeddedTrack(source) {
  try {
    const head = new Uint8Array(await source.slice(0, 65536).arrayBuffer());
    const seg = findElement(head, 0, Infinity, 0x18538067);
    if (!seg) return null;
    const tags = findElement(head, seg.start, seg.end, 0x1254c367);
    if (!tags || tags.end > source.size || tags.end - tags.start > 8 * 1024 * 1024) return null;
    const buf = new Uint8Array(await source.slice(tags.start, tags.end).arrayBuffer());
    const group = findElement(buf, 0, buf.length, 0x7373);
    if (!group || group.end > buf.length) return null;
    const str = (el) =>
      el && el.end <= buf.length ? new TextDecoder().decode(buf.subarray(el.start, el.end)) : '';
    for (let at = group.start; at < group.end;) {
      const x = readElement(buf, at);
      if (!x || x.end > group.end) break;
      if (x.id === 0x67c8 && str(findElement(buf, x.start, x.end, 0x45a3)) === 'MOREH_DERECH_GPS') {
        const track = JSON.parse(str(findElement(buf, x.start, x.end, 0x4487)));
        return isTrack(track) ? track : null;
      }
      at = x.end;
    }
  } catch {}
  return null;
}
// Add a TIFF GPS directory to a newly captured canvas JPEG. Skip GPS if stale.
async function jpegWithGps(jpeg, point, stamp) {
  if (!pointOK(point)) return jpeg;
  const magic = new Uint8Array(await jpeg.slice(0, 2).arrayBuffer());
  if (magic[0] !== 255 || magic[1] !== 216) return jpeg;
  const buf = new Uint8Array(8 + 2 + 12 * 2 + 4 + 20 + 2 + 12 * 5 + 4 + 48);
  const view = new DataView(buf.buffer);
  const short = (n, v) => view.setUint16(n, v, true),
    long = (n, v) => view.setUint32(n, v, true);
  const entry = (n, key, type, count, value) => {
    short(n, key);
    short(n + 2, type);
    long(n + 4, count);
    long(n + 8, value);
  };
  buf.set([73, 73, 42, 0, 8, 0, 0, 0]);
  short(8, 2);
  entry(10, 0x132, 2, 20, 38);
  entry(22, 0x8825, 4, 1, 58);
  const d = new Date(stamp);
  buf.set(
    new TextEncoder().encode(
      new Date(stamp - d.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 19)
        .replace('T', ' ')
        .replaceAll('-', ':'),
    ),
    38,
  );
  short(58, 5);
  entry(60, 0, 1, 4, 0x302);
  for (let i = 0; i < 2; i++) {
    const sign = i ? (point[i] < 0 ? 'W' : 'E') : point[i] < 0 ? 'S' : 'N';
    entry(72 + 24 * i, 1 + i * 2, 2, 2, sign.charCodeAt(0));
    entry(84 + 24 * i, 2 + i * 2, 5, 3, 124 + i * 24);
    const v = Math.round(Math.abs(point[i]) * 36000000),
      base = 124 + 24 * i;
    [Math.floor(v / 36000000), 1, Math.floor(v / 600000) % 60, 1, v % 600000, 10000].forEach((n, j) =>
      long(base + 4 * j, n),
    );
  }
  const n = buf.length + 8;
  return new Blob(
    [magic, new Uint8Array([255, 225, n >> 8, n & 255, 69, 120, 105, 102, 0, 0]), buf, jpeg.slice(2)],
    { type: 'image/jpeg' },
  );
}
