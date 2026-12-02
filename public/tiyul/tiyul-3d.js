// « 🫘 טיול בארץ » — plateau 3D (three.js) : carte en relief stylisée, pions, dé lancé sur la carte,
// trajets animés de station en station avec la caméra qui suit. L'interface reste dans tiyul-app.js ;
// si WebGL manque, le jeu garde l'ancien plateau SVG.
// Le relief est une interpolation de quelques dizaines d'altitudes connues : un décor de jeu, pas une carte topographique.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const S = 30, LON0 = 35.05, LAT0 = 31.4, KX = Math.cos(31.5 * Math.PI / 180); // 30 unités par degré de latitude
const VEX = 0.0019;                         // exagération verticale : 1000 m -> 1,9 unité
const X = lon => (lon - LON0) * KX * S, Z = lat => -(lat - LAT0) * S;
const SEA = 0;                              // niveau de la mer = y 0 ; la mer Morte est en dessous

const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const mix = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// Altitudes de référence (m) : lon, lat, altitude. Valeurs arrondies, connues de tout guide.
const ELEV = [
  // côte et large
  [34.2, 31.3, -150], [34.45, 31.75, -150], [34.65, 32.1, -150], [34.8, 32.5, -150], [34.9, 32.85, -150], [35.0, 33.2, -150], [33.9, 32.2, -400], [33.9, 30.9, 100], [34.0, 33.3, -400],
  [34.3, 31.3, 30], [34.55, 31.67, 30], [34.76, 32.06, 25], [34.9, 32.5, 20], [34.97, 32.83, 15], [35.08, 32.93, 15], [35.11, 33.09, 40], [34.95, 31.9, 90], [34.85, 31.55, 180], [34.6, 31.3, 150],
  // dorsale : Hermon, Galilée, Carmel, Samarie, Judée
  [35.77, 33.32, 2200], [35.62, 33.25, 200], [35.75, 33.0, 1000], [35.72, 32.8, 400], [35.41, 32.99, 1150], [35.3, 33.05, 700], [35.3, 32.75, 420], [35.2, 32.6, 80], [35.35, 32.58, 60], [35.03, 32.72, 500],
  [35.1, 32.45, 250], [35.27, 32.22, 850], [35.25, 32.0, 800], [35.21, 31.78, 800], [35.1, 31.53, 1000], [35.1, 31.28, 600], [35.0, 31.75, 350],
  // fossé : Houla, Kinneret, Jourdain, mer Morte, Arava
  [35.6, 33.1, 70], [35.59, 32.82, -250], [35.56, 32.5, -250], [35.55, 32.2, -300], [35.52, 31.87, -380], [35.48, 31.55, -470], [35.42, 31.2, -420], [35.33, 30.85, -150], [35.2, 30.4, 80], [35.05, 29.9, 150], [34.97, 29.55, 5],
  // Néguev
  [34.8, 31.25, 280], [34.65, 30.88, 400], [34.78, 30.6, 920], [34.6, 30.3, 800], [34.85, 30.1, 600], [34.88, 29.75, 600], [34.45, 30.6, 450],
  // voisins (décor)
  [35.95, 32.5, 900], [35.9, 31.8, 900], [35.75, 31.2, 1100], [35.5, 30.3, 1300], [35.3, 29.6, 900], [34.3, 30.2, 500], [34.4, 29.6, 700], [35.5, 33.55, 1000], [36.1, 33.1, 900], [36.15, 30.9, 900], [35.9, 33.5, 1500]
];
// Trait de côte de la Méditerranée : longitude du rivage selon la latitude (du Liban au Sinaï).
const COAST = [[33.65, 35.42], [33.09, 35.10], [32.92, 35.07], [32.83, 34.97], [32.69, 34.94], [32.5, 34.89], [32.33, 34.85], [32.08, 34.76], [31.8, 34.64], [31.6, 34.48], [31.32, 34.22], [31.12, 33.85], [29.2, 33.0]];
function coast(lat) { for (let i = 0; i < COAST.length - 1; i++) { const a = COAST[i], b = COAST[i + 1]; if (lat <= a[0] && lat >= b[0]) return a[1] + (b[1] - a[1]) * (a[0] - lat) / (a[0] - b[0]); } return lat > 33.65 ? 35.42 : 33.0; }
function elev(lon, lat) { // interpolation pondérée par la distance (Shepard), puis rivages nets
  let n = 0, d = 0;
  for (const p of ELEV) { const dx = (lon - p[0]) * KX, dy = lat - p[1], w = 1 / Math.pow(dx * dx + dy * dy + 0.0018, 1.6); n += w * p[2]; d += w; }
  let e = n / d; const off = lon - coast(lat);
  if (off < 0) e = mix(Math.min(e, 4), -220, sm(0, -0.07, off)); else if (off < 0.3) e = Math.max(e, 4 + off * 60);
  const g = 29.56 - lat; // golfe d'Eilat
  if (g > 0 && Math.abs(lon - (34.975 - g * 0.5)) < 0.05 + g * 0.16) e = -120;
  return e;
}
const Y = (lon, lat) => elev(lon, lat) * VEX;
function inside(lon, lat, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > lat) !== (b[1] > lat) && lon < (b[0] - a[0]) * (lat - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }
  return c;
}

function supported() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }

function create(host, opt) {
  const T = opt.T, reduced = !!opt.reduced, ST = T.STATIONS;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  host.replaceChildren(renderer.domElement);
  const labels = document.createElement('div'); labels.className = 'b3-labels'; host.appendChild(labels);
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x123e72, 230, 520);
  const camera = new THREE.PerspectiveCamera(36, 1, 1, 1200);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.minPolarAngle = 0.12; controls.maxPolarAngle = 1.2; controls.minDistance = 22; controls.maxDistance = 330; controls.enablePan = true; controls.zoomSpeed = 0.9;
  scene.add(new THREE.HemisphereLight(0xeaf3ff, 0x6b5a45, 1.25));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.4); sun.position.set(-70, 120, 40); scene.add(sun);

  // ----- terrain : grille déformée par le relief, couleurs par climat et altitude -----
  const B = { lon0: 33.85, lon1: 36.2, lat0: 29.25, lat1: 33.65 }, NX = 120, NZ = 250;
  const geo = new THREE.PlaneGeometry(X(B.lon1) - X(B.lon0), Z(B.lat0) - Z(B.lat1), NX, NZ); geo.rotateX(-Math.PI / 2);
  geo.translate((X(B.lon0) + X(B.lon1)) / 2, 0, (Z(B.lat0) + Z(B.lat1)) / 2);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color(), c2 = new THREE.Color();
  const GREEN = new THREE.Color(0x86b96a), FOREST = new THREE.Color(0x5f9a56), SAND = new THREE.Color(0xe9cf98), ROCK = new THREE.Color(0xc79a68), SNOW = new THREE.Color(0xffffff), OUT = new THREE.Color(0xb9b3a4), DEEP = new THREE.Color(0x9a8a6a);
  for (let i = 0; i < pos.count; i++) {
    const lon = pos.getX(i) / (KX * S) + LON0, lat = -pos.getZ(i) / S + LAT0, e = elev(lon, lat);
    pos.setY(i, e * VEX);
    const arid = Math.min(1, sm(32.05, 31.0, lat) + sm(35.27, 35.45, lon) * sm(32.35, 31.9, lat)); // sud, et désert de Judée à l'est de la ligne de crête
    c.copy(GREEN).lerp(FOREST, sm(250, 900, e)).lerp(c2.copy(SAND).lerp(ROCK, sm(200, 900, e)), arid);
    if (e < -100) c.lerp(DEEP, sm(-100, -420, e) * 0.45);
    c.lerp(SNOW, sm(1500, 2100, e));
    const n = (Math.sin(lon * 91.7 + lat * 57.3) + Math.sin(lon * 33.1 - lat * 71.9)) * 0.018; c.offsetHSL(0, 0, n);
    if (!inside(lon, lat, T.OUTLINE)) { const g = c.r * 0.3 + c.g * 0.55 + c.b * 0.15; c.setRGB(mix(c.r, g, 0.7), mix(c.g, g, 0.7), mix(c.b, g, 0.7)).lerp(OUT, 0.35).multiplyScalar(0.86); }
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  scene.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 })));
  // socle, mer, lacs
  const slab = new THREE.Mesh(new THREE.BoxGeometry(X(B.lon1) - X(B.lon0), 6, Z(B.lat0) - Z(B.lat1)), new THREE.MeshStandardMaterial({ color: 0x6a4a2c, roughness: 1 }));
  slab.position.set((X(B.lon0) + X(B.lon1)) / 2, -4.2, (Z(B.lat0) + Z(B.lat1)) / 2); scene.add(slab);
  const water = new THREE.MeshStandardMaterial({ color: 0x2f86c9, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.9 });
  { // Méditerranée : tout ce qui est à l'ouest d'une ligne passant un peu à l'intérieur des terres (le relief la recouvre)
    const sh = new THREE.Shape(); const line = [[33.85, 31.0]].concat(COAST.slice(0, 12).reverse().map(p => [p[1] + 0.1, p[0]]));
    sh.moveTo(X(33.85), -Z(33.65)); line.slice().reverse().forEach(p => sh.lineTo(X(p[0]), -Z(p[1])));
    const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, water); m.position.y = SEA; scene.add(m);
    const gulf = new THREE.Mesh(new THREE.PlaneGeometry(X(35.2) - X(34.6), Z(29.25) - Z(29.57)), water); gulf.rotation.x = -Math.PI / 2; gulf.position.set(X(34.9), SEA, Z(29.41)); scene.add(gulf); // le relief ne laisse voir que le golfe
  }
  function lake(lon, lat, rLon, rLat, alt, rot) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(1, 40), water); m.rotation.x = -Math.PI / 2; m.rotation.z = rot || 0;
    m.scale.set(rLon * KX * S, rLat * S, 1); m.position.set(X(lon), alt * VEX, Z(lat)); scene.add(m);
  }
  lake(35.59, 32.82, 0.085, 0.105, -212); lake(35.5, 31.52, 0.09, 0.27, -428, 0.08);
  { // frontière : liseré clair posé sur le relief
    const pts = T.OUTLINE.concat([T.OUTLINE[0]]).flatMap((p, i, a) => { const q = a[i + 1]; if (!q) return [p]; const out = []; for (let k = 0; k < 6; k++) out.push([mix(p[0], q[0], k / 6), mix(p[1], q[1], k / 6)]); return out; });
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(X(p[0]), Math.max(Y(p[0], p[1]), SEA) + 0.25, Z(p[1])))), new THREE.LineBasicMaterial({ color: 0xfff6d8, transparent: true, opacity: 0.85 })));
  }

  // ----- stations, chemin, Jérusalem -----
  const at = s => new THREE.Vector3(X(s.lon), Math.max(Y(s.lon, s.lat), SEA) + 0.2, Z(s.lat));
  const SP = ST.map(at), JP = at(T.JERUSALEM);
  const catColor = s => (T.CAT_BY_ID[s.kind === 'tour' ? 'T' : s.cat] || {}).color || '#888';
  const pickable = [], tokens = [];
  const gold = new THREE.MeshStandardMaterial({ color: 0xffd878, roughness: 0.35, metalness: 0.6, emissive: 0x6b4a00, emissiveIntensity: 0.35 });
  const stone = new THREE.MeshStandardMaterial({ color: 0xfff7e3, roughness: 0.8 });
  { // chemin : pierres de gué entre les stations
    const dots = []; const N = ST.length;
    for (let i = 0; i < N; i++) { const a = ST[i], b = ST[(i + 1) % N], d = SP[i].distanceTo(SP[(i + 1) % N]), n = Math.max(2, Math.round(d / 1.5)); for (let k = 1; k < n; k++) { const lon = mix(a.lon, b.lon, k / n), lat = mix(a.lat, b.lat, k / n); dots.push(new THREE.Vector3(X(lon), Math.max(Y(lon, lat), SEA) + 0.16, Z(lat))); } }
    ST.forEach((s, i) => { if (s.gate) for (let k = 1; k < 5; k++) { const lon = mix(s.lon, T.JERUSALEM.lon, k / 5), lat = mix(s.lat, T.JERUSALEM.lat, k / 5); dots.push(new THREE.Vector3(X(lon), Y(lon, lat) + 0.16, Z(lat)).setComponent(1, Y(lon, lat) + 0.16)); } });
    const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.34, 0.14, 10), stone, dots.length), m4 = new THREE.Matrix4();
    dots.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); im.setMatrixAt(i, m4); }); scene.add(im);
  }
  function starShape(R, r) { const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r : R; k ? sh.lineTo(Math.cos(a) * q, Math.sin(a) * q) : sh.moveTo(Math.cos(a) * q, Math.sin(a) * q); } return sh; }
  ST.forEach((s, i) => {
    const g = new THREE.Group(); g.position.copy(SP[i]);
    const mat = new THREE.MeshStandardMaterial({ color: catColor(s), roughness: 0.45, metalness: 0.15 });
    let body;
    if (s.key) { const sg = new THREE.ExtrudeGeometry(starShape(1.5, 0.72), { depth: 0.45, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 }); sg.rotateX(-Math.PI / 2); body = new THREE.Mesh(sg, mat);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.7, 0.16, 28), gold); rim.position.y = -0.02; g.add(rim); }
    else body = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.42, 28), mat);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(s.key ? 1.25 : 1.12, s.key ? 1.3 : 1.2, 0.14, 28), stone); base.position.y = -0.04; g.add(base);
    body.position.y = s.key ? 0.05 : 0.22; g.add(body);
    if (s.gate) { const arch = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.16, 8, 20, Math.PI), gold); arch.position.y = 0.45; g.add(arch); }
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 2.4, 10), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.to = String(i); g.add(hit); pickable.push(hit);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.14, 8, 36), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.2; ring.visible = false; g.add(ring);
    scene.add(g); tokens.push({ g, body, ring, y0: body.position.y });
  });
  const jer = new THREE.Group(); jer.position.copy(JP);
  { // Jérusalem : rempart, coupole dorée, halo
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.05, 0.9, 8), new THREE.MeshStandardMaterial({ color: 0xf1e2b4, roughness: 0.85 })); wall.position.y = 0.45; jer.add(wall);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.7, 20), new THREE.MeshStandardMaterial({ color: 0x8fb7d9, roughness: 0.5 })); drum.position.y = 1.2; jer.add(drum);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.98, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), gold); dome.position.y = 1.55; jer.add(dome);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.12, 8, 40), new THREE.MeshBasicMaterial({ color: 0xffd878, transparent: true, opacity: 0.8 })); halo.rotation.x = Math.PI / 2; halo.position.y = 0.15; jer.add(halo); jer.userData.halo = halo;
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 4, 10), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.to = 'J'; jer.add(hit); pickable.push(hit);
  }
  scene.add(jer);

  // ----- étiquettes (HTML, pour un hébreu net) -----
  const LB = ST.map((s, i) => { const e = document.createElement('span'); e.className = 'b3-lb' + (s.key ? ' key' : ''); e.textContent = (s.kind === 'tour' ? '🧭 ' : s.kind === 'roll' ? '🎲 ' : s.gate ? '🚪 ' : s.key ? '⭐ ' : '') + s.he; e.style.setProperty('--c', catColor(s)); labels.appendChild(e); return { e, p: SP[i], pr: s.key || s.gate ? 2 : 1, w: 0 }; });
  { const e = document.createElement('span'); e.className = 'b3-lb jer'; e.textContent = '🕍 ' + T.JERUSALEM.he; labels.appendChild(e); LB.push({ e, p: JP, pr: 3, w: 0 }); }

  // ----- pions : un petit randonneur articulé (jambes, bras, tête, chapeau, sac à dos) -----
  const SKIN = new THREE.MeshStandardMaterial({ color: 0xf2c9a0, roughness: 0.7 }), DARK = new THREE.MeshStandardMaterial({ color: 0x2b3358, roughness: 0.8 }), BOOT = new THREE.MeshStandardMaterial({ color: 0x5a3b22, roughness: 0.9 });
  function limb(len, r, mat, endMat) { // membre qui pivote par le haut
    const piv = new THREE.Group(), m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 10), mat); m.position.y = -len / 2 - r * 0.4; piv.add(m);
    if (endMat) { const e = new THREE.Mesh(new THREE.SphereGeometry(r * 1.25, 10, 8), endMat); e.position.y = -len - r * 0.9; e.scale.set(1, 0.8, 1.35); e.position.z = r * 0.3; piv.add(e); }
    return piv;
  }
  const GS = 1.65; // taille du bonhomme par rapport aux jetons
  const pawns = opt.players.map((p, i) => {
    const g = new THREE.Group(), fig = new THREE.Group(); g.add(fig);
    const shirt = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.5 }), pack = new THREE.MeshStandardMaterial({ color: new THREE.Color(p.color).multiplyScalar(0.55), roughness: 0.8 });
    const legL = limb(0.5, 0.15, DARK, BOOT), legR = limb(0.5, 0.15, DARK, BOOT); legL.position.set(-0.19, 0.78, 0); legR.position.set(0.19, 0.78, 0); fig.add(legL, legR);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.36, 0.42, 6, 14), shirt); torso.position.y = 1.2; fig.add(torso);
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.56, 0.26), pack); bag.position.set(0, 1.25, -0.38); fig.add(bag);
    const armL = limb(0.42, 0.11, shirt, SKIN), armR = limb(0.42, 0.11, shirt, SKIN); armL.position.set(-0.47, 1.52, 0); armR.position.set(0.47, 1.52, 0); armL.rotation.z = -0.12; armR.rotation.z = 0.12; fig.add(armL, armR);
    const head = new THREE.Group(); head.position.y = 1.72; fig.add(head);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 16), SKIN); skull.position.y = 0.3; head.add(skull);
    for (const sx of [-0.13, 0.13]) { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), DARK); eye.position.set(sx, 0.34, 0.33); head.add(eye); }
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.05, 20), shirt); brim.position.y = 0.52; head.add(brim);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), shirt); crown.position.y = 0.53; head.add(crown);
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d');
    x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 9; x.strokeStyle = p.color; x.stroke();
    x.font = '74px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(p.avatar, 64, 70);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false })); sp.scale.set(1.9, 1.9, 1); sp.position.y = 3.6; sp.renderOrder = 5; g.add(sp);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(0.7, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.04; g.add(sh);
    g.scale.setScalar(GS); scene.add(g);
    return { g, fig, legL, legR, armL, armR, head, sp, sh, pos: null, home: new THREE.Vector3(), moving: false, busy: false, heading: 0 };
  });
  function pose(p, o) { // o : écrasement vertical, bras, jambes, penché, tête
    const sy = o.sy == null ? 1 : o.sy, sxz = 1 / Math.sqrt(sy);
    p.fig.scale.set(sxz, sy, sxz); p.fig.rotation.x = o.lean || 0;
    p.armL.rotation.x = p.armR.rotation.x = o.arms || 0; p.armL.rotation.z = -0.12 - (o.spread || 0); p.armR.rotation.z = 0.12 + (o.spread || 0);
    p.legL.rotation.x = o.legs || 0; p.legR.rotation.x = -(o.legs || 0) * (o.tuck ? -1 : 1);
    p.head.rotation.x = o.nod || 0;
  }
  const dust = [];
  function puff(at, big) { // petit nuage de poussière à l'atterrissage
    if (reduced) return;
    const m = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.16, 6, 20), new THREE.MeshBasicMaterial({ color: 0xfff3d6, transparent: true, opacity: 0.8, depthWrite: false }));
    m.rotation.x = Math.PI / 2; m.position.copy(at); m.position.y += 0.12; scene.add(m); dust.push(m);
    tween(big ? 520 : 380, t => { const k = 1 + t * (big ? 3.2 : 2.2); m.scale.set(k, k, 1 + t); m.material.opacity = 0.8 * (1 - t); }).then(() => { scene.remove(m); m.geometry.dispose(); dust.splice(dust.indexOf(m), 1); });
  }
  let turn = 0, shown = [];
  const center = pos => pos === 'J' ? JP : SP[pos];
  function slot(i, list) { // plusieurs pions sur la même station : en cercle
    const pos = list[i], c0 = center(pos).clone(), same = list.map((q, j) => q === pos ? j : -1).filter(j => j >= 0);
    c0.y += pos === 'J' ? 1.05 : (ST[pos].key ? 0.58 : 0.5);
    if (same.length > 1) { const a = same.indexOf(i) / same.length * Math.PI * 2 + 0.6; c0.x += Math.cos(a) * 1.35; c0.z += Math.sin(a) * 1.35; }
    return c0;
  }
  function setPositions(list, t) {
    shown = list.slice(); if (t != null) turn = t;
    pawns.forEach((p, i) => { p.home.copy(slot(i, shown)); if (!p.moving) p.g.position.copy(p.home); });
  }

  // ----- animations -----
  const tweens = [];
  function tween(ms, step) { return new Promise(res => { if (reduced || ms <= 0) { step(1); return res(); } tweens.push({ t0: performance.now(), ms, step, res }); }); }
  const camGoal = { on: false, target: new THREE.Vector3(), dist: 0, k: 0.07 };
  function lookAt(target, dist, k) { camGoal.on = true; camGoal.target.copy(target); camGoal.dist = dist || camera.position.distanceTo(controls.target); camGoal.k = k || 0.07; }
  controls.addEventListener('start', () => { camGoal.on = false; });
  const portrait = () => host.clientHeight > host.clientWidth;
  function overview(now) {
    const t = new THREE.Vector3(X(35.05), 0, Z(31.38)), d = portrait() ? 205 : 150;
    if (now) { controls.target.copy(t); camera.position.set(t.x - 8, d * 0.86, t.z + d * 0.5); camGoal.on = false; } else { lookAt(t, d, 0.06); camGoal.dir = new THREE.Vector3(-8, d * 0.86, d * 0.5).normalize(); }
  }
  function frame(list) { // cadre un groupe de cases (le pion et ses destinations)
    const pts = list.map(center); if (!pts.length) return;
    const box = new THREE.Box3().setFromPoints(pts), mid = box.getCenter(new THREE.Vector3()), span = Math.max(box.max.x - box.min.x, (box.max.z - box.min.z) * (portrait() ? 0.62 : 1.25), 14);
    lookAt(mid, Math.min(230, Math.max(46, span * (portrait() ? 2.5 : 1.7))), 0.06); camGoal.dir = new THREE.Vector3(-0.05, 0.86, 0.5).normalize(); // retour à la vue habituelle, nord en haut
  }
  const turnTo = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
  // Trajet : à chaque case, le bonhomme prend son élan (il se tasse), saute en s'étirant, les bras en l'air,
  // puis atterrit en s'écrasant dans un nuage de poussière. La caméra passe derrière lui et le suit.
  async function hop(i, path) {
    const p = pawns[i]; p.moving = true; const list = shown.slice(), chase = portrait() ? 44 : 36;
    for (let k = 0; k < path.length; k++) {
      const a = p.g.position.clone(); list[i] = path[k]; const last = k === path.length - 1;
      const b = last ? slot(i, list) : center(path[k]).clone().setComponent(1, center(path[k]).y + (path[k] === 'J' ? 1.05 : 0.5));
      const dx = b.x - a.x, dz = b.z - a.z, dist = Math.hypot(dx, dz), h = Math.min(6.5, 1.8 + dist * 0.3), ms = Math.min(640, 300 + dist * 20);
      const h0 = p.heading, h1 = dist > 0.01 ? Math.atan2(dx, dz) : h0;
      if (!reduced) { camGoal.on = true; camGoal.target.copy(b).lerp(a, 0.35); camGoal.dist = chase; camGoal.k = 0.075; camGoal.dir = new THREE.Vector3(-Math.sin(h1) * 0.72, 0.62, -Math.cos(h1) * 0.72).normalize(); }
      await tween(120, t => { p.g.rotation.y = turnTo(h0, h1, ease(t)); pose(p, { sy: 1 - 0.24 * Math.sin(Math.PI * t * 0.5), arms: 0.7 * t, legs: 0, lean: 0.12 * t }); });      // élan
      p.heading = h1; p.g.rotation.y = h1;
      await tween(ms, t => {
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, up = Math.sin(Math.PI * t);
        p.g.position.lerpVectors(a, b, e); p.g.position.y += up * h;
        pose(p, { sy: 1 + 0.2 * Math.cos(Math.PI * t) * (t < 0.5 ? 1 : 0.4), arms: 0.7 - 3.4 * up, spread: 0.35 * up, legs: 0.75 * up, tuck: true, lean: 0.3 * Math.cos(Math.PI * t), nod: -0.2 * up });
        p.sh.scale.setScalar(1 - 0.45 * up); p.sh.position.y = 0.04 - up * h / 1.15; p.sh.material.opacity = 0.3 * (1 - 0.6 * up);
      });
      p.g.position.copy(b); p.sh.position.y = 0.04; p.sh.scale.setScalar(1); p.sh.material.opacity = 0.3; puff(b, last);
      const tk = path[k] === 'J' ? null : tokens[path[k]];
      await tween(last ? 260 : 130, t => { const s = Math.sin(Math.PI * t); pose(p, { sy: 1 - 0.3 * s * (1 - t * 0.5), arms: 0.5 * s, spread: 0.25 * s, lean: -0.08 * s }); if (tk) tk.body.position.y = tk.y0 - s * 0.16; });  // écrasement
      pose(p, {});
    }
    if (!reduced) await tween(420, t => { const s = Math.sin(Math.PI * t); p.g.position.y = p.home.y + s * 0.9; pose(p, { arms: -2.9 * s, spread: 0.5 * s, sy: 1 + 0.08 * s }); p.g.rotation.y = p.heading + Math.PI * 2 * ease(t); });   // arrivée : petit saut de joie
    pose(p, {}); p.g.rotation.y = p.heading; shown = list; p.moving = false; setPositions(shown);
  }
  // Humeur après la réponse : content (il saute, les bras en l'air) ou déçu (il baisse la tête).
  async function emote(i, mood) {
    const p = pawns[i]; if (!p || p.moving || p.busy || reduced) return; p.busy = true;
    if (mood === 'happy') for (let n = 0; n < 2; n++) await tween(360, t => { const s = Math.sin(Math.PI * t); p.g.position.y = p.home.y + s * 1.5; pose(p, { sy: 1 + 0.12 * Math.cos(Math.PI * t), arms: -3 * s, spread: 0.55 * s, legs: 0.4 * s, tuck: true }); p.g.rotation.y = p.heading + (n ? Math.PI * 2 * ease(t) : 0); });
    else await tween(1300, t => { const s = Math.sin(Math.PI * Math.min(1, t * 1.4) * 0.5) * (t > 0.75 ? (1 - t) * 4 : 1); pose(p, { sy: 1 - 0.1 * s, nod: 0.75 * s, arms: 0.15 * s, lean: 0.18 * s }); p.g.rotation.y = p.heading + Math.sin(t * Math.PI * 4) * 0.12 * s; });
    pose(p, {}); p.g.rotation.y = p.heading; p.g.position.copy(p.home); p.busy = false;
  }

  // ----- dé -----
  function pipTex(n) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d');
    x.fillStyle = '#fbfbff'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#c9cfe6'; x.lineWidth = 8; x.strokeRect(4, 4, 120, 120);
    const P = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n];
    x.fillStyle = n === 1 ? '#d64561' : '#1b2350'; P.forEach(k => { x.beginPath(); x.arc(30 + (k % 3) * 34, 30 + Math.floor(k / 3) * 34, n === 1 ? 17 : 12, 0, 7); x.fill(); });
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const FACE = [2, 5, 1, 6, 3, 4]; // faces +x, -x, +y, -y, +z, -z (faces opposées : somme 7)
  const NORMAL = { 2: [1, 0, 0], 5: [-1, 0, 0], 1: [0, 1, 0], 6: [0, -1, 0], 3: [0, 0, 1], 4: [0, 0, -1] };
  const die = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), FACE.map(n => new THREE.MeshStandardMaterial({ map: pipTex(n), roughness: 0.35 })));
  die.visible = false; scene.add(die);
  const dieShadow = new THREE.Mesh(new THREE.CircleGeometry(0.8, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false })); dieShadow.rotation.x = -Math.PI / 2; dieShadow.visible = false; scene.add(dieShadow);
  let dieUp = 1;
  async function roll(n) {
    const tgt = controls.target.clone(), dist = camera.position.distanceTo(tgt), size = dist * 0.052;
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), fwd = new THREE.Vector3().subVectors(tgt, camera.position).setY(0).normalize();
    const rest = tgt.clone().addScaledVector(fwd, -dist * 0.16).addScaledVector(right, dist * 0.17); rest.y = Math.max(rest.y, 2) + 3 + size / 2;
    const start = rest.clone().addScaledVector(right, dist * 0.42).addScaledVector(fwd, -dist * 0.25); start.y += dist * 0.5;
    const qEnd = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...NORMAL[n]), new THREE.Vector3(0, 1, 0)).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * 6.28));
    const axis = new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.4, Math.random() - 0.5).normalize(), q = new THREE.Quaternion();
    die.scale.setScalar(size); die.visible = true; dieShadow.visible = true; dieShadow.scale.setScalar(size); dieUp = n;
    await tween(1150, t => {
      const e = 1 - Math.pow(1 - t, 2.2);
      die.position.lerpVectors(start, rest, e); die.position.y = rest.y + (start.y - rest.y) * Math.pow(1 - t, 2) * Math.abs(Math.cos(t * Math.PI * 2.5));
      die.quaternion.copy(qEnd).multiply(q.setFromAxisAngle(axis, (1 - e) * Math.PI * 7));
      dieShadow.position.set(die.position.x, rest.y - size / 2 + 0.05, die.position.z); dieShadow.material.opacity = 0.32 * (1 - Math.min(1, (die.position.y - rest.y) / (size * 4)));
    });
    await tween(260, t => { die.scale.setScalar(size * (1 + Math.sin(Math.PI * t) * 0.18)); });
  }
  function hideDie() { if (!die.visible) return; const s = die.scale.x; tween(220, t => { die.scale.setScalar(Math.max(0.001, s * (1 - t))); }).then(() => { die.visible = false; dieShadow.visible = false; }); }

  // ----- cibles, effets, toucher -----
  let targets = [];
  function setTargets(list) { targets = list.slice(); tokens.forEach((t, i) => { t.ring.visible = targets.indexOf(String(i)) >= 0; }); jer.userData.target = targets.indexOf('J') >= 0; }
  function float(txt, pos) { const e = document.createElement('span'); e.className = 'b3-float'; e.textContent = txt; const v = center(pos).clone().setComponent(1, center(pos).y + 4).project(camera); e.style.left = (v.x + 1) / 2 * host.clientWidth + 'px'; e.style.top = (1 - v.y) / 2 * host.clientHeight + 'px'; labels.appendChild(e); setTimeout(() => e.remove(), 1600); }
  const ray = new THREE.Raycaster(); let down = null;
  renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return;
    const r = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const hit = ray.intersectObjects(pickable, false)[0]; if (hit && opt.onPick) opt.onPick(hit.object.userData.to);
  });

  // ----- boucle -----
  let alive = true, lastW = 0, lastH = 0; const v = new THREE.Vector3(), tmp = new THREE.Vector3();
  function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h || (w === lastW && h === lastH)) return; lastW = w; lastH = h; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  function loop(now) {
    if (!alive) return; requestAnimationFrame(loop);
    if (host.hidden || !host.clientWidth) return;
    resize();
    for (let i = tweens.length - 1; i >= 0; i--) { const tw = tweens[i], t = Math.min(1, (now - tw.t0) / tw.ms); tw.step(t); if (t >= 1) { tweens.splice(i, 1); tw.res(); } }
    if (camGoal.on) {
      const dir = tmp.subVectors(camera.position, controls.target), d = dir.length(); dir.normalize(); if (camGoal.dir) { dir.lerp(camGoal.dir, camGoal.k).normalize(); }
      controls.target.lerp(camGoal.target, camGoal.k); const nd = mix(d, camGoal.dist, camGoal.k);
      camera.position.copy(controls.target).addScaledVector(dir, nd);
      if (controls.target.distanceTo(camGoal.target) < 0.05 && Math.abs(nd - camGoal.dist) < 0.3) { camGoal.on = false; camGoal.dir = null; }
    }
    controls.update();
    const s = now / 1000;
    tokens.forEach((t, i) => { if (t.ring.visible) { const k = 1 + Math.sin(s * 5 + i) * 0.14; t.ring.scale.set(k, k, 1); t.body.position.y = t.y0 + Math.abs(Math.sin(s * 4 + i)) * 0.35; } else if (!pawns.some(p => p.moving)) t.body.position.y = t.y0; });
    jer.userData.halo.scale.setScalar(1 + Math.sin(s * (jer.userData.target ? 6 : 2)) * (jer.userData.target ? 0.16 : 0.06));
    pawns.forEach((p, i) => { if (p.moving || p.busy) return; p.g.position.copy(p.home); if (i === turn && !reduced) { const b = Math.sin(s * 2.6); pose(p, { sy: 1 + b * 0.035, arms: b * 0.12, nod: Math.sin(s * 1.3) * 0.08 }); p.head.rotation.y = Math.sin(s * 0.9) * 0.35; } else { pose(p, {}); p.head.rotation.y = 0; } });
    { const k = Math.min(4.2, Math.max(1.9, camera.position.distanceTo(controls.target) * 0.02)); pawns.forEach(p => { p.sp.scale.set(k / GS, k / GS, 1); p.sp.position.y = 2.7 + k * 0.5 / GS; }); }
    renderer.render(scene, camera);
    // étiquettes : projetées, puis triées par priorité pour éviter les chevauchements
    const W = host.clientWidth, H = host.clientHeight, kept = [], dist = camera.position.distanceTo(controls.target);
    const order = LB.map((l, i) => ({ l, pr: l.pr + (targets.indexOf(String(i)) >= 0 || (i === ST.length && jer.userData.target) ? 5 : 0) + (shown.indexOf(i) >= 0 ? 1 : 0) })).sort((a, b) => b.pr - a.pr);
    for (const o of order) {
      const l = o.l; v.copy(l.p).project(camera); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H + 12;
      if (!l.w) l.w = l.e.offsetWidth || 60;
      let ok = v.z < 1 && x > -20 && x < W + 20 && y > 0 && y < H + 10 && (o.pr > 1 || dist < 150);
      if (ok) for (const q of kept) if (Math.abs(q[0] - x) < (q[2] + l.w) / 2 + 2 && Math.abs(q[1] - y) < 17) { ok = false; break; }
      l.e.style.display = ok ? '' : 'none';
      if (ok) { kept.push([x, y, l.w]); l.e.style.transform = 'translate(' + (x - l.w / 2).toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; }
    }
  }
  overview(true); requestAnimationFrame(loop);
  return { setPositions, hop, emote, roll, hideDie, setTargets, float, frame, overview, get dieUp() { return dieUp; },
    state: () => ({ moving: pawns.map(p => p.moving), busy: pawns.map(p => p.busy), heading: pawns.map(p => p.heading), camDist: camera.position.distanceTo(controls.target), shown: shown.slice(), targets: targets.slice(), dieVisible: die.visible, dieUp, tweens: tweens.length, triangles: renderer.info.render.triangles }),
    screenOf: to => { const p = center(to === 'J' ? 'J' : +to).clone().project(camera), r = renderer.domElement.getBoundingClientRect(); return [r.left + (p.x + 1) / 2 * r.width, r.top + (1 - p.y) / 2 * r.height]; },
    dispose() { alive = false; renderer.dispose(); host.replaceChildren(); } };
}

window.MDTiyul3D = { supported, create, elev };
