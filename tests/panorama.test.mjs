// פנורמה חיה : calculs de visée, projection caméra, calibration, placement des étiquettes, et le vrai fichier de données.
// Ce sont des tests de calcul (simulation). Ils ne prouvent pas que la réalité augmentée marche sur un vrai téléphone.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { azEl, dirFromAzEl, azElFromDir, eulerToMatrix, cameraMatrix, project, unproject, angleBetween, focalFromFov, fovFromFocal,
  yawFromHeading, forwardAz, calibrate, layoutLabels, terrainCheck, demHeight, parallaxError, apply } from '../public/panorama/geo.js';
import { builtYear, period, category, VIEWPOINTS, TARGET_LAYERS, SOURCED_TARGETS } from '../tools/build-panorama.mjs';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} ${a} ≉ ${b} (±${tol})`);

test('visée : direction et distance', () => {
  const a = azEl({ lat: 31.77, lon: 35.23, h: 0 }, { lat: 31.78, lon: 35.23, h: 0 });
  near(a.az, 0, 1e-9, 'plein nord'); near(a.dist, 1111.9, 1, '0,01° de latitude ≈ 1112 m');
  const e = azEl({ lat: 31.77, lon: 35.23, h: 0 }, { lat: 31.77, lon: 35.24, h: 0 });
  near(e.az, 90, 0.01, 'plein est'); near(e.dist, 945.6, 1.5, 'cos(latitude)');
  near(azEl({ lat: 31.77, lon: 35.23, h: 0 }, { lat: 31.77, lon: 35.24, h: 100 }).el, 6.03, 0.05, 'monter de 100 m à 946 m');
  near(azEl({ lat: 31.77, lon: 35.23, h: 0 }, { lat: 31.77, lon: 35.53, h: 0 }).el, -0.12, 0.02, 'à 28 km : courbure de la Terre');
});

test('orientation W3C : téléphone droit = regard horizontal vers le nord', () => {
  const R = eulerToMatrix(0, 90, 0);
  near(forwardAz(R), 0, 1e-9); near(azElFromDir(apply(R, [0, 0, -1])).el, 0, 1e-9);
  assert.deepEqual(apply(R, [0, 1, 0]).map(x => Math.round(x * 1e9) / 1e9), [0, 0, 1], 'le haut de l’écran = le ciel');
  near(forwardAz(eulerToMatrix(90, 90, 0)), 270, 1e-9, 'alpha +90° (sens inverse des aiguilles) → regard vers l’ouest');
});

test('projection : au centre, à droite, derrière ; aller-retour', () => {
  const cam = { w: 400, h: 800, f: focalFromFov(800, 65), angle: 0 };
  const Rc = cameraMatrix(eulerToMatrix(0, 90, 0), { yaw: 0, pitch: 0 });
  const c = project(Rc, dirFromAzEl(0, 0), cam); near(c.x, 200, 1e-6); near(c.y, 400, 1e-6);
  assert.ok(project(Rc, dirFromAzEl(10, 0), cam).x > 200, 'un monument à l’est est à droite');
  assert.ok(project(Rc, dirFromAzEl(0, 5), cam).y < 400, 'plus haut = plus haut sur l’écran');
  assert.equal(project(Rc, dirFromAzEl(180, 0), cam), null, 'derrière : pas d’étiquette');
  for (const angle of [0, 90, 270]) {
    const R = cameraMatrix(eulerToMatrix(33, 80, -7), { yaw: 12, pitch: 3, roll: 1 }, angle), k = { ...cam, angle };
    const d = dirFromAzEl(forwardAz(R) + 8, 4), p = project(R, d, k);
    near(angleBetween(unproject(R, p.x, p.y, k), d), 0, 1e-6, 'aller-retour, écran tourné de ' + angle + '°');
  }
  near(fovFromFocal(800, focalFromFov(800, 65)), 65, 1e-9);
});

test('boussole : correction de lacet initiale', () => {
  const R = eulerToMatrix(40, 85, 3);
  const y = yawFromHeading(R, 100);
  near(forwardAz(cameraMatrix(R, { yaw: y })), 100, 1e-6, 'après correction, la caméra vise le cap de la boussole');
});

// Simulation : un « vrai » téléphone (orientation, erreur de boussole de 17°, focale réelle 61°) et une scène.
function scene(angle = 0) {
  const W = 412, H = 870, Rdev = eulerToMatrix(220, 84, 2.5), truth = { yaw: 17, pitch: 1.5, roll: 0 }, fovTrue = 61;
  const camTrue = { w: W, h: H, f: focalFromFov(H, fovTrue), angle };
  const Rt = cameraMatrix(Rdev, truth, angle), fa = forwardAz(Rt);
  const dirs = [[-14, 2], [-5, 1], [3, 0.5], [12, 3], [18, -1]].map(([da, el]) => dirFromAzEl(fa + da, el));
  const px = dirs.map(d => project(Rt, d, camTrue));
  return { Rdev, camTrue, dirs, px, cam0: { ...camTrue, f: focalFromFov(H, 65) } };
}
test('calibration à 1 point : le monument choisi tombe juste, les autres à quelques degrés près', () => {
  const s = scene();
  const r = calibrate(s.Rdev, s.cam0, { yaw: 0 }, [{ px: s.px[2].x, py: s.px[2].y, dir: s.dirs[2] }], ['yaw', 'pitch']);
  near(r.rmsPx, 0, 0.05, 'point de calibration');
  const Rc = cameraMatrix(s.Rdev, r.corr);
  const errs = s.dirs.map((d, i) => angleBetween(unproject(Rc, s.px[i].x, s.px[i].y, s.cam0), d));
  assert.ok(Math.max(...errs) < 1.5, 'focale par défaut un peu fausse : erreur max ' + Math.max(...errs).toFixed(2) + '°');
});
test('calibration à 2 points : retrouve la focale et aligne les autres monuments', () => {
  for (const angle of [0, 90]) {
    const s = scene(angle);
    const pairs = [0, 4].map(i => ({ px: s.px[i].x, py: s.px[i].y, dir: s.dirs[i] }));
    const r = calibrate(s.Rdev, s.cam0, { yaw: 0 }, pairs, ['yaw', 'pitch', 'f']);
    near(fovFromFocal(s.camTrue.h, r.f), 61, 0.2, 'focale retrouvée (écran ' + angle + '°)');
    const Rc = cameraMatrix(s.Rdev, r.corr, angle), cam = { ...s.camTrue, f: r.f };
    for (const i of [1, 2, 3]) near(angleBetween(unproject(Rc, s.px[i].x, s.px[i].y, cam), s.dirs[i]), 0, 0.15, 'monument ' + i);
  }
});
test('calibration : chaque point garde l’orientation du téléphone au moment du toucher', () => {
  const s = scene();
  const Rb = eulerToMatrix(232, 86, 2.5), Rtb = cameraMatrix(Rb, { yaw: 17, pitch: 1.5 }), pb = project(Rtb, s.dirs[4], s.camTrue);
  const r = calibrate(s.Rdev, s.cam0, { yaw: 0 }, [{ px: s.px[0].x, py: s.px[0].y, dir: s.dirs[0], R: s.Rdev }, { px: pb.x, py: pb.y, dir: s.dirs[4], R: Rb }], ['yaw', 'pitch', 'f']);
  near(r.corr.yaw, 17, 0.1); near(fovFromFocal(s.camTrue.h, r.f), 61, 0.3);
});
test('précision attendue selon la distance (erreur de position de 5 m)', () => {
  near(parallaxError(5, 100), 2.86, 0.01); near(parallaxError(5, 500), 0.57, 0.01); near(parallaxError(5, 2000), 0.14, 0.01);
});

test('étiquettes : jamais de chevauchement, au plus « max »', () => {
  const items = Array.from({ length: 14 }, (_, i) => ({ id: 'a' + i, x: 150 + (i % 4) * 12, y: 500, w: 110, h: 40, prio: i }));
  const out = layoutLabels(items, { max: 8, width: 400 });
  assert.equal(out.length, 8);
  assert.deepEqual(out.map(o => o.id).slice(0, 2), ['a13', 'a12'], 'priorité d’abord');
  for (const a of out) { assert.ok(a.lx >= 0 && a.lx + a.w <= 400); for (const b of out) if (a !== b) assert.ok(a.lx + a.w <= b.lx || b.lx + b.w <= a.lx || a.ly + a.h <= b.ly || b.ly + b.h <= a.ly, a.id + ' chevauche ' + b.id); }
});

test('relief : ligne de vue au-dessus du sol', () => {
  const flat = { north: 31.8, west: 35.2, stepLat: 0.0004, stepLon: 0.0004, rows: 101, cols: 101, heights: new Array(101 * 101).fill(700) };
  const a = { lat: 31.79, lon: 35.21, h: 702 }, b = { lat: 31.79, lon: 35.23, h: 700 };
  assert.equal(terrainCheck(flat, a, b), 'clear');
  const ridge = { ...flat, heights: flat.heights.map((h, i) => (i % 101) === 50 ? 760 : h) };
  assert.equal(terrainCheck(ridge, a, b), 'blocked', 'une crête entre les deux');
  assert.equal(terrainCheck(flat, a, { lat: 31.79, lon: 35.30, h: 700 }), 'unknown', 'le relief ne couvre pas le trajet');
  near(demHeight(flat, 31.79, 35.21), 700, 1e-9); assert.equal(demHeight(flat, 31.9, 35.21), null);
});

test('robot : année, période, catégorie', () => {
  assert.equal(builtYear({ f: [['הוקם', '691']] }), 691);
  assert.equal(builtYear({ f: [['הוקם', 'המאה ה-12']] }), null, 'pas une année nette : rien');
  assert.equal(builtYear(null), null);
  assert.equal(period(691), 'early-muslim'); assert.equal(period(1150), 'crusader'); assert.equal(period(1924), 'mandate'); assert.equal(period(null), null);
  assert.equal(category('worship', 'muslim'), 'muslim'); assert.equal(category('antiq', 'tomb'), 'antiquity');
  assert.equal(category('views', undefined, 'מגדל הכנסיה הרוסית'), 'christian'); assert.equal(category('views', undefined, 'מצפה'), 'other');
});

test('panorama.json : tout vient des calques de la carte, rien d’inventé', () => {
  const d = JSON.parse(readFileSync(new URL('../public/panorama/panorama.json', import.meta.url), 'utf8'));
  assert.equal(d.demo, true, 'données de démonstration marquées');
  const layer = l => new Map(JSON.parse(readFileSync(new URL(`../public/${l}/${l}.json`, import.meta.url), 'utf8')).places.map(p => [p.id, p]));
  const L = { views: layer('views'), worship: layer('worship'), antiq: layer('antiq') };
  assert.equal(d.viewpoints.length, VIEWPOINTS.length); assert.equal(d.targets.length, Object.keys(TARGET_LAYERS).length + SOURCED_TARGETS.length);
  for (const p of [...d.viewpoints, ...d.targets]) {
    if (p.layer === 'osm') {
      const src = SOURCED_TARGETS.find(t => t.id === p.id);
      assert.ok(src, 'source OSM introuvable : ' + p.id);
      assert.equal(p.geoUrl, 'https://www.openstreetmap.org/way/' + p.id.slice(1));
      assert.equal(p.lat, src.lat); assert.equal(p.lon, src.lon); assert.equal(p.name.he, src.name.he);
    } else {
      const src = L[p.layer].get(p.id); assert.ok(src, 'source introuvable : ' + p.id);
      assert.equal(p.lat, src.lat); assert.equal(p.lon, src.lon); assert.equal(p.name.he, src.n.he);
    }
    assert.doesNotMatch(p.name.he, /[؀-ۿ]/, 'jamais d’arabe');
    if (p.ele != null) assert.ok(p.eleSrc, 'altitude sans source : ' + p.id); else assert.equal(p.eleSrc, null);
  }
  for (const t of d.targets) { assert.equal(t.anchorH, null, 'hauteur de bâtiment : pas de source, donc null'); if (t.text) assert.ok(t.textSrc); }
  for (const v of d.viewpoints) for (const id of v.targets) { assert.ok(d.targets.some(t => t.id === id)); assert.match(v.terrain[id], /^(clear|blocked|unknown)$/); }
});
