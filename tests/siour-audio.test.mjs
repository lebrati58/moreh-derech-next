import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const file = (path) => readFileSync(new URL('../public/' + path, import.meta.url), 'utf8');
const geo = vm.runInNewContext(
  file('siour/core.js') + '\n;({position, snap, paths, clipped, writeGPX, meters, clock})',
);
const points = [
  [30.826, 34.76, 0, 0],
  [30.826, 34.761, 5, 0],
  [30.826, 34.762, 45, 0],
  [30.826, 34.763, 48, 1],
];
test('Liens du carnet et données locales', () => {
  const html = file('siour/index.html');
  assert.match(file('index.html'), /href="siour\/index.html"/);
  assert.ok(!/chatgpt\.|openai\./i.test(html + file('siour/app.js')));
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) assert.ok(file('siour/' + url).length);
  assert.ok(file('siour/siour.mp3').length > 1000);
});
test('À chaque position correspond une seconde du cours', () => {
  const p = geo.position(points, 2.5);
  assert.ok(Math.abs(p[1] - 34.7605) < 1e-6);
  assert.ok(Math.abs(geo.snap(points, p) - 2.5) < 1e-6);
  assert.equal(geo.clipped(points, 2.5).length, 2);
  assert.equal(geo.clock(3605), '1:00:05');
});
test('Les trous GPS et les segments distincts restent séparés', () => {
  for (const t of [-1, 8, 46, 53]) assert.equal(geo.position(points, t), null);
  assert.equal(geo.paths(points).length, 3);
  assert.match(geo.writeGPX({ start: 0, pts: points }), /1970-01-01T00:00:05.000Z/);
});
test('Route 40 · les six étapes sont accessibles dès le départ', () => {
  const { demo, pts } = vm.runInNewContext(
    file('siour/data.js') + '\n' + file('siour/core.js') + '\n;({demo:DATA.demo,pts:sample(DATA.demo)})',
  );
  const names = ['Beer-Sheva', 'Tlalim', 'Sdé Boker', 'Ein Avdat', 'Avdat', 'Mitspe Ramon'];
  assert.deepEqual(
    Array.from(demo, (place) => place[2]),
    names,
  );
  names.forEach((_, i) => {
    const pos = geo.position(pts, 6 * i);
    assert.equal(geo.meters(pos, demo[i]), 0);
  });
  const app = file('siour/app.js');
  assert.match(app, /\ndemo\(\);\s*recovery\(\);\s*$/);
  assert.match(file('siour/index.html'), /id="restart"/);
  assert.doesNotMatch(app, /audio\.currentTime\s*=\s*18\b|value="Ein Avdat/);
});

const media = vm.runInNewContext(
  file('siour/core.js') +
    '\n' +
    file('siour/geotags.js') +
    '\n;({tagRecording,embeddedTrack,jpegWithGps,recentFix,audioName,element,combine})',
  { Blob, TextEncoder, TextDecoder },
);
const trip = { start: 1700000000000, tzOffset: -120, title: 'עבדת / Avdat', pts: points };
const webm = new Blob(
  [
    media.element(
      [0x18, 0x53, 0x80, 0x67],
      media.element([0x16, 0x54, 0xae, 0x6b]),
      media.element([0x1f, 0x43, 0xb6, 0x75], [7, 8, 9]),
    ),
  ],
  { type: 'audio/webm;codecs=opus' },
);
test('WebM · le trajet GPS, les interruptions et le nom du lieu se relisent depuis le son seul', async () => {
  const tagged = await media.tagRecording(webm, trip);
  const data = await media.embeddedTrack(tagged);
  assert.equal(data.title, trip.title);
  assert.equal(data.start, trip.start);
  assert.deepEqual(JSON.parse(JSON.stringify(data.pts)), trip.pts);
  assert.equal(geo.position(data.pts, 20), null);
  assert.deepEqual([...new Uint8Array(await tagged.slice(-3).arrayBuffer())], [7, 8, 9]);
  assert.match(media.audioName(data, 'webm'), /עבדת-Avdat_GPS_30.82600_34.76000.webm$/);
  assert.equal(await media.tagRecording(tagged, trip), tagged);
});
test('Sans GPS, en démo ou pour un autre format, le son reste intact', async () => {
  assert.equal(await media.tagRecording(webm, { ...trip, pts: [] }), webm);
  assert.equal(await media.tagRecording(webm, { ...trip, demo: true }), webm);
  const mp4 = new Blob([webm], { type: 'audio/mp4' });
  assert.equal(await media.tagRecording(mp4, trip), mp4);
  assert.equal(await media.embeddedTrack(webm), null);
  assert.equal(await media.embeddedTrack(webm.slice(2, 4)), null);
});
test('Photo · coordonnées EXIF uniquement avec un relevé récent', async () => {
  const jpg = new Blob([new Uint8Array([255, 216, 255, 217])], { type: 'image/jpeg' });
  const stale = media.recentFix(points, 55);
  assert.equal(stale, null);
  assert.equal(await media.jpegWithGps(jpg, stale, trip.start), jpg);
  const tagged = await media.jpegWithGps(jpg, media.recentFix(points, 50), trip.start);
  const bytes = new Uint8Array(await tagged.arrayBuffer());
  assert.equal(new TextDecoder().decode(bytes.slice(6, 10)), 'Exif');
  const view = new DataView(bytes.buffer, 12);
  assert.equal(view.getUint16(22, true), 0x8825);
  assert.equal(view.getUint32(124, true), 30);
  assert.equal(view.getUint32(148, true), 34);
});
