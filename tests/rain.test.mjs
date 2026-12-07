// Calque 💧 « לאן זורם הגשם » : le modèle d'écoulement sur des reliefs fabriqués (sans réseau), puis le vrai fichier quand le robot l'a construit.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { gridOf, cellAt, centerOf, cellKm, decodeFlow, encodeFlow, labelAll, trace, chainOf, unchain, nameIndex, namesAlong, runsOfMask, maskOfRuns, openRain, dropAt, exitSide, NONE, MED, DEAD, RED, OUT } from '../public/rain/rain-core.js';
import { assemble, route, seaFill, rasterWay, polyMask, boxMask, divideLines, decodePng, terrarium, tileXY, tileLat, addTile, newAcc } from '../tools/rain-model.mjs';
import { auditRain } from '../tools/audit-map.mjs';
import { syntheticRain } from './rain-fixture.mjs';

// grille d'essai : cases d'environ 280 m, comme le vrai fichier
const G = (rows, cols, s = 31, w = 35) => ({ s, w, n: +(s + rows * 0.0025).toFixed(6), e: +(w + cols * 0.003).toFixed(6), rows, cols });
const relief = (grid, f) => { const g = gridOf(grid), a = new Float32Array(g.size); for (let r = 0; r < g.rows; r++) for (let c = 0; c < g.cols; c++) a[r * g.cols + c] = f(r, c, g); return a; };
const ll = (g, r, c) => [g.n - (r + 0.5) * g.dLat, g.w + (c + 0.5) * g.dLon];
const json = d => JSON.parse(JSON.stringify(d));   // le navigateur ne voit que le fichier

test('pente simple : tout descend droit vers la mer, à l’ouest', () => {
  const grid = G(30, 50), hyd = relief(grid, (r, c) => (c < 3 ? 0 : (c - 2) * 10));
  const { data, g } = assemble({ grid, hyd, seeds: { M: [ll(gridOf(grid), 15, 0)] } });
  const R = openRain(json(data));
  assert.equal(R.bad, 0);
  for (let r = 1; r < g.rows - 1; r++) for (let c = 3; c < g.cols - 1; c++) assert.equal(R.label[r * g.cols + c], MED, `case ${r},${c}`);
  const d = dropAt(R, ...ll(g, 15, 40));
  assert.equal(d.end, 'M'); assert.deepEqual(d.names, []);
  assert.ok(d.cells.every(i => Math.floor(i / g.cols) === 15), 'trajet droit, sur la même ligne');
  assert.equal(d.cells.length, 40 - 2 + 1, 'de la colonne 40 à la première case de mer (colonne 2)');
  const want = 38 * cellKm(g, 15)[0];
  assert.ok(Math.abs(d.km - want) < 0.01, `longueur ${d.km.toFixed(2)} km, attendu ${want.toFixed(2)}`);
  assert.deepEqual(d.pts[0], ll(g, 15, 40), 'le trajet part du point touché');
  assert.equal(data.divide.length, 0, 'une seule mer : pas de ligne de partage');
});

test('cuvette : elle est comblée, l’eau en ressort et rejoint la mer', () => {
  const grid = G(40, 60), pit = (r, c) => Math.hypot(r - 20, c - 35) < 6;
  const hyd = relief(grid, (r, c) => (c < 3 ? 0 : (c - 2) * 5 - (pit(r, c) ? 120 : 0)));   // un trou de 120 m au milieu de la pente
  const g0 = gridOf(grid), plain = route(g0, Float64Array.from(hyd), seaFill(g0, hyd, [cellAt(g0, ...ll(g0, 20, 0))]).map(v => (v ? MED : 0)));
  assert.equal(plain.stuck, 0, 'aucune case sans pente après comblement');
  assert.ok(plain.filled[20 * g0.cols + 35] > hyd[20 * g0.cols + 35] + 50, 'le fond du trou est remonté au niveau du seuil');
  const { data, g } = assemble({ grid, hyd, seeds: { M: [ll(g0, 20, 0)] } });
  const R = openRain(json(data));
  assert.equal(R.bad, 0, 'aucun trajet ne tourne en rond');
  const d = dropAt(R, ...ll(g, 20, 35));
  assert.equal(d.end, 'M', 'la goutte tombée au fond de la cuvette arrive à la mer');
  for (let i = 0; i < g.size; i++) if (R.zone[i]) assert.ok(R.label[i] === MED || R.label[i] === OUT, 'chaque case a une arrivée');
});

test('crête entre deux mers : הים התיכון à l’ouest, ים המלח à l’est, ligne de partage sur la crête', () => {
  const grid = G(40, 61), RIDGE = 30;
  const hyd = relief(grid, (r, c) => (c < 3 ? 0 : c > 57 ? -420 : c <= RIDGE ? (c - 2) * 20 : 560 - (c - RIDGE) * 36));
  const g0 = gridOf(grid), { data, g } = assemble({ grid, hyd, seeds: { M: [ll(g0, 20, 0)] }, dead: { below: -400, s: grid.s, n: grid.n, w: grid.w, e: grid.e } });
  const R = openRain(json(data));
  assert.equal(dropAt(R, ...ll(g, 20, 10)).end, 'M');
  assert.equal(dropAt(R, ...ll(g, 20, 50)).end, 'D');
  for (let r = 2; r < g.rows - 2; r++) { assert.equal(R.label[r * g.cols + RIDGE - 1], MED); assert.equal(R.label[r * g.cols + RIDGE + 1], DEAD); }
  assert.ok(data.divide.length >= 1, 'ligne de partage tracée');
  const ridgeLon = [g.w + RIDGE * g.dLon, g.w + (RIDGE + 1) * g.dLon];
  let south = 90, north = 0;
  for (const line of data.divide) for (const [la, lo] of line) { assert.ok(lo >= ridgeLon[0] - 1e-6 && lo <= ridgeLon[1] + 1e-6, 'la ligne suit la crête (longitude ' + lo + ')'); south = Math.min(south, la); north = Math.max(north, la); }
  assert.ok(north - south > (g.n - g.s) * 0.85, 'la ligne traverse le cadre du nord au sud');
  assert.ok(data.stats.km2.M > 0 && data.stats.km2.D > 0 && data.stats.km2.R === 0);
});

test('trois arrivées : ים סוף au sud, et les deux mers ne se confondent pas', () => {
  const grid = G(60, 40);
  // col au milieu : au nord l'eau va à l'ouest (Méditerranée), au sud elle va au sud (mer Rouge)
  const hyd = relief(grid, (r, c) => (r < 30 ? (c < 3 ? 0 : (c - 2) * 10 + (30 - r)) : r > 56 ? 0 : (57 - r) * 10 + Math.abs(c - 20)));
  const g0 = gridOf(grid), { data, g } = assemble({ grid, hyd, seeds: { M: [ll(g0, 5, 0)], R: [ll(g0, 59, 20)] } });
  const R = openRain(json(data));
  assert.equal(dropAt(R, ...ll(g, 10, 20)).end, 'M');
  assert.equal(dropAt(R, ...ll(g, 45, 20)).end, 'R');
  assert.ok(data.divide.length >= 1);
  assert.throws(() => assemble({ grid, hyd: relief(grid, () => 0), seeds: { M: [ll(g0, 5, 0)], R: [ll(g0, 59, 20)] } }), /deux mers/, 'un relief où les deux mers se touchent est refusé');
});

test('sortie du cadre : sans mer en vue, la goutte « יוצא מגבולות המפה », on ne devine pas la mer', () => {
  const grid = G(30, 50), hyd = relief(grid, (r, c) => 500 - c * 8);   // tout descend vers l'est, pas de mer
  const { data, g } = assemble({ grid, hyd });
  const R = openRain(json(data));
  const d = dropAt(R, ...ll(g, 15, 10));
  assert.equal(d.end, 'X'); assert.equal(d.side, 'e', 'sortie par le bord est');
  assert.equal(exitSide(g, d.cells[d.cells.length - 1]), 'e');
  assert.equal(data.stats.km2.M + data.stats.km2.D + data.stats.km2.R, 0);
  assert.equal(data.divide.length, 0, 'pas de ligne de partage avec une zone « sortie du cadre »');
});

test('plaine : le נחל d’OpenStreetMap est gravé, la goutte le suit et la fiche le nomme', () => {
  const grid = G(40, 60), g0 = gridOf(grid);
  const hyd = relief(grid, (r, c) => (c < 3 ? 0 : 20 + (c * 7919 + r * 104729) % 5));   // plaine à 20 m, bruit de 0 à 4 m : le relief seul ne dit rien
  const way = [ll(g0, 8, 55), ll(g0, 8, 40), ll(g0, 30, 25), ll(g0, 30, 3)];             // un נחל en baïonnette jusqu'à la mer
  const { data, g } = assemble({ grid, hyd, seeds: { M: [ll(g0, 20, 0)] }, ways: [{ name: 'נחל הבדיקה', kind: 'stream', pts: way }] });
  const R = openRain(json(data));
  assert.equal(data.streams.length, 1); assert.equal(data.streams[0].n, 'נחל הבדיקה');
  const d = dropAt(R, ...ll(g, 8, 50));
  assert.equal(d.end, 'M'); assert.deepEqual(d.names, ['נחל הבדיקה']);
  const on = new Set(rasterWay(g, way));
  assert.ok(d.cells.filter(i => on.has(i)).length >= d.cells.length - 4, 'le trajet reste dans le lit gravé');
  assert.ok(d.cells.some(i => Math.floor(i / g.cols) === 30), 'il prend le coude du נחל au lieu d’aller tout droit');
  // sans la gravure, la même goutte ne suit pas ce tracé
  const bare = openRain(json(assemble({ grid, hyd, seeds: { M: [ll(g0, 20, 0)] } }).data));
  assert.ok(!dropAt(bare, ...ll(g, 8, 50)).cells.some(i => Math.floor(i / g.cols) === 30));
});

test('relief d’essai « comme le pays » : le כנרת se déverse par le ירדן vers ים המלח, les trois mers sont là', () => {
  const data = syntheticRain(), R = openRain(json(data)), P = data.fixture;
  assert.equal(R.bad, 0);
  const k = dropAt(R, ...P.kinneret);
  assert.equal(k.end, 'D', 'une goutte tombée dans le lac arrive à la mer Morte');
  assert.ok(k.names.includes('נהר הירדן'), 'en passant par le Jourdain (' + k.names.join(', ') + ')');
  assert.equal(dropAt(R, ...P.west).end, 'M');
  assert.equal(dropAt(R, ...P.south).end, 'R');
  assert.equal(dropAt(R, ...P.negev).end, 'X');
  assert.equal(dropAt(R, ...P.outside), null, 'hors de la zone couverte : rien');
  assert.ok(data.divide.length >= 1);
  // seules les cases utiles sont livrées : la zone et ce qui est en aval d'elle
  const g = R.g; let stray = 0; for (let i = 0; i < g.size; i++) if (R.flow[i] === NONE && R.zone[i]) stray++;
  assert.equal(stray, 0);
  assert.ok(data.flow.includes('.'), 'les cases inutiles ne sont pas livrées');
});

test('fichier : encodage des directions, des נחלים et de la zone, aller-retour', () => {
  const f = Uint8Array.from([0, 1, 2, 3, 4, 5, 6, 7, NONE, MED, DEAD, RED, OUT]);
  assert.equal(encodeFlow(f), '01234567.MDRX');
  assert.deepEqual([...decodeFlow('01234567.MDRX')], [...f]);
  assert.throws(() => decodeFlow('012', 5));
  const g = gridOf(G(10, 10));
  const cells = [11, 12, 23, 33, 32, -1, 77, 78, 99];   // 78 → 99 n'est pas voisin : nouveau tronçon
  const runs = chainOf(g, cells);
  assert.deepEqual(runs.map(r => unchain(g, r)), [[11, 12, 23, 33, 32], [77, 78], [99]]);
  const mask = new Uint8Array(100); for (const i of [0, 1, 2, 15, 16, 99]) mask[i] = 1;
  assert.deepEqual([...maskOfRuns(g, runsOfMask(g, mask))], [...mask]);
  // boucle dans les directions : repérée, jamais suivie sans fin
  const loop = decodeFlow('2' + '6' + '.'.repeat(98)), g2 = gridOf(G(10, 10));
  assert.equal(labelAll(g2, loop).bad, 2);
  assert.equal(trace(g2, loop, 0, 50).end, 0);
  // un fleuve l'emporte sur un נחל dans la même case ; un nom frôlé sur une seule case ne compte pas
  const st = [{ n: 'נחל א', r: [[11, '222']] }, { n: 'נהר ב', k: 'river', r: [[12, '4444']] }], at = nameIndex(g, st);
  assert.equal(at[12], 2); assert.equal(at[11], 1);
  assert.deepEqual(namesAlong([11, 12, 22, 32, 42], at, st), ['נהר ב']);
  assert.deepEqual(namesAlong([11, 12, 22, 32, 42], at, st, 1), ['נחל א', 'נהר ב']);
});

test('zone : intérieur d’un contour donné en morceaux (règle pair-impair), avec un trou', () => {
  const g = gridOf(G(40, 40)), P = (r, c) => [g.n - r * g.dLat, g.w + c * g.dLon];
  // carré 5–35 donné en deux morceaux non recollés, et un trou 15–25
  const ways = [[P(5, 5), P(5, 35), P(35, 35)], [P(35, 35), P(35, 5), P(5, 5)], [P(15, 15), P(15, 25), P(25, 25), P(25, 15), P(15, 15)]];
  const m = polyMask(g, ways);
  assert.equal(m[10 * 40 + 10], 1); assert.equal(m[20 * 40 + 20], 0, 'dans le trou'); assert.equal(m[2 * 40 + 2], 0); assert.equal(m[30 * 40 + 34], 1); assert.equal(m[30 * 40 + 35], 0);
  assert.equal(m.reduce((a, b) => a + b, 0), 30 * 30 - 10 * 10);
  const b = boxMask(g, ...P(30, 10), ...P(10, 30).slice(0, 1), P(10, 30)[1]);
  assert.equal(b.reduce((a, v) => a + v, 0), 20 * 20);
});

test('relief : lecture d’une tuile PNG (les cinq filtres), encodage Terrarium, position des pixels', () => {
  // PNG fabriqué : 4 × 5 pixels RVB, une ligne par type de filtre
  const w = 4, h = 5, bpp = 3, px = Buffer.alloc(w * h * bpp); for (let i = 0; i < px.length; i++) px[i] = (i * 37 + 11) % 256;
  const raw = Buffer.alloc(h * (w * bpp + 1)), paeth = (a, b, c) => { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); return pa <= pb && pa <= pc ? a : pb <= pc ? b : c; };
  for (let y = 0; y < h; y++) { raw[y * (w * bpp + 1)] = y; for (let x = 0; x < w * bpp; x++) { const v = px[y * w * bpp + x], a = x >= bpp ? px[y * w * bpp + x - bpp] : 0, b = y ? px[(y - 1) * w * bpp + x] : 0, c = y && x >= bpp ? px[(y - 1) * w * bpp + x - bpp] : 0;
    raw[y * (w * bpp + 1) + 1 + x] = (v - [0, a, b, (a + b) >> 1, paeth(a, b, c)][y]) & 255; } }
  const chunk = (t, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length, 0); b.write(t, 4, 'latin1'); d.copy(b, 8); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
  const out = decodePng(png);
  assert.equal(out.w, w); assert.equal(out.h, h); assert.deepEqual([...out.data], [...px]);
  assert.throws(() => decodePng(Buffer.from('pas une image, une page d’erreur')), /PNG/);
  // Terrarium : (rouge × 256 + vert + bleu / 256) − 32768
  assert.equal(terrarium(128, 0, 0), 0); assert.equal(terrarium(126, 97, 0), -415); assert.equal(terrarium(131, 34, 128), 802.5);
  // position : le pixel d'une tuile tombe dans la bonne case
  const z = 11, [x, y] = tileXY(31.778, 35.235, z); assert.ok(Math.abs(tileLat(y, z) - 31.778) < 1e-9);
  const g = gridOf({ s: 31.7, n: 31.9, w: 35.1, e: 35.4, rows: 80, cols: 100 }), acc = newAcc(g), tx = Math.floor(x), ty = Math.floor(y);
  const data = Buffer.alloc(256 * 256 * 3); for (let i = 0; i < 256 * 256; i++) { data[i * 3] = 131; data[i * 3 + 1] = 34; }   // 802 m partout
  const pxX = Math.floor((x - tx) * 256), pxY = Math.floor((y - ty) * 256); data[(pxY * 256 + pxX) * 3] = 130; data[(pxY * 256 + pxX) * 3 + 1] = 0;   // un seul pixel à 512 m, à Jérusalem
  addTile(g, acc, z, tx, ty, { w: 256, h: 256, bpp: 3, data });
  const i = cellAt(g, 31.778, 35.235);
  assert.equal(acc.min[i], 512, 'le pixel bas est rangé dans la case de sa position'); assert.ok(acc.n[i] >= 9, 'plusieurs pixels par case');
  assert.equal(acc.min[i + 3], 802);
  let low = 0; for (let k = 0; k < g.size; k++) if (acc.min[k] === 512) low++; assert.equal(low, 1);
});

test('contrôle du contrôle : le robot refuse un fichier dont une sentinelle n’arrive pas à la bonne mer', () => {
  const data = syntheticRain(), P = data.fixture, rules = { sentinels: [{ name: 'lac', lat: P.kinneret[0], lon: P.kinneret[1], to: 'D', via: 'ירדן' }, { name: 'ouest', lat: P.west[0], lon: P.west[1], to: 'M' }, { name: 'sud', lat: P.south[0], lon: P.south[1], to: 'R' }], inside: [{ name: 'ouest', lat: P.west[0], lon: P.west[1] }], outside: [{ name: 'dehors', lat: P.outside[0], lon: P.outside[1] }] };
  const good = auditRain(data, { rules });
  assert.deepEqual(good.errors, [], 'le fichier d’essai passe le contrôle');
  assert.equal(good.stats.drops.length, 3);
  const cat = x => x.errors.map(e => e.c);
  assert.ok(cat(auditRain(data, { rules: { ...rules, sentinels: [{ name: 'ouest', lat: P.west[0], lon: P.west[1], to: 'D' }] } })).includes('sentinelle'), 'mauvaise mer');
  assert.ok(cat(auditRain(data, { rules: { ...rules, sentinels: [{ name: 'ouest', lat: P.west[0], lon: P.west[1], to: 'M', via: 'ירדן' }] } })).includes('sentinelle'), 'mauvais cours d’eau');
  assert.ok(cat(auditRain(data, { rules: { ...rules, sentinels: [{ name: 'dehors', lat: P.outside[0], lon: P.outside[1], to: 'M' }] } })).includes('sentinelle'), 'sentinelle hors zone');
  assert.ok(cat(auditRain(data, { rules: { ...rules, outside: rules.inside } })).includes('zone'));
  { const g = gridOf(data.grid), z = maskOfRuns(g, data.zone); z[cellAt(g, 31.45, 34.4)] = 1;   // une case à Gaza
    assert.ok(auditRain({ ...data, zone: runsOfMask(g, z) }, { rules }).errors.some(e => /Gaza/.test(e.m)), 'zone à Gaza refusée'); }
  assert.ok(cat(auditRain({ ...data, verified: true }, { rules })).includes('forme'), 'un modèle présenté comme vérifié est refusé');
  assert.ok(cat(auditRain({ ...data, attribution: [] }, { rules })).includes('forme'), 'attribution du relief exigée');
  assert.ok(cat(auditRain({ ...data, streams: [{ n: 'Wadi Test', r: [[5, '2']] }] }, { rules })).includes('langue'), 'nom de נחל non hébreu refusé');
  assert.ok(cat(auditRain({ ...data, flow: data.flow.replace(/[0-7]/g, c => (c === '2' ? '6' : c === '6' ? '2' : c)) }, { rules })).length > 0, 'directions faussées : repéré');
  assert.ok(cat(auditRain(data, { rules: { ...rules, maxGzipKb: 1 } })).includes('poids'));
  assert.ok(cat(auditRain(data, { rules: { ...rules, minShare: { R: 0.9 } } })).includes('couverture'));
  // régression : la moitié du pays change de mer
  const flipped = { ...data, flow: data.flow.replace(/D/g, 'M') };
  assert.ok(cat(auditRain(flipped, { rules: {}, base: data })).includes('régression'));
});

const F = new URL('../public/rain/rain.json', import.meta.url);
test('rain.json (vraies données du robot) : forme, sources, sentinelles, poids', { skip: !existsSync(F) && 'pas encore construit par le robot' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  assert.equal(d.model, 'computed'); assert.equal(d.verified, false);
  assert.match(d.license, /OpenStreetMap/); assert.ok(d.attribution.some(a => /U\.S\. Geological Survey/.test(a)));
  assert.ok(!d.fixture, 'le fichier publié n’est pas le relief d’essai');
  const x = auditRain(d);
  assert.deepEqual(x.errors, [], 'contrôle : ' + x.errors.map(e => e.m).join(' | '));
});
