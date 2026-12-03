// כנסיית הקבר בתלת-ממד : visite 3D, jeu (« où est-ce ? » / « à qui est-ce ? ») et atelier de tracé.
// La photo du plan sert de sol ; les zones sont des prismes de hauteur symbolique (pas un relevé des volumes).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const S = window.MDSepulchre, $ = id => document.getElementById(id);
const DATA = await (await fetch('sepulchre/zones.json')).json();
const [W, H] = DATA.size, K = DATA.pxPerMetre, U = W / 556; // K : pixels du plan par unité 3D ; U : épaisseur des traits de l'atelier
const holder = id => DATA.holders.find(h => h.id === id) || DATA.holders[0];
const MINE_KEY = 'md.sepulchre.mine.v2', BEST_KEY = 'md.sepulchre.best';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function loadMine() {
  try {
    return JSON.parse(localStorage.getItem(MINE_KEY) || '[]').filter(z => S.validZone(z, DATA.size, DATA.holders))
      .map((z, i) => ({ id: 'mine-' + i, he: String(z.he).slice(0, 40), holder: z.holder, pts: z.pts, mine: true, facts: [] }));
  } catch (e) { return []; }
}
function saveMine() { try { localStorage.setItem(MINE_KEY, JSON.stringify(mine.map(z => ({ he: z.he, holder: z.holder, pts: z.pts })))); } catch (e) {} }
let mine = loadMine();
const allZones = () => DATA.zones.concat(mine);

/* ---------- scène ---------- */
// Unité 3D = 1 mètre (échelle approximative : DATA.pxPerMetre pixels du plan par mètre).
const WALLS = await (await fetch('sepulchre/walls.json')).json();
const WALL_H = DATA.wallHeight || 7, STONE = new THREE.Color(0xd8cfbd), PHONE = matchMedia('(pointer:coarse)').matches;
const stage = $('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
let LITE = new URLSearchParams(location.search).get('lite') === '1'; const HQ = new URLSearchParams(location.search).get('hq') === '1'; // rendu allégé : sans ombres, définition simple
if (LITE) renderer.setPixelRatio(1);
renderer.shadowMap.enabled = !LITE; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
stage.appendChild(renderer.domElement);
const scene = new THREE.Scene();
{ // ciel : dégradé peint dans un canevas
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#0b1230'); gr.addColorStop(0.55, '#1c2a5c'); gr.addColorStop(1, '#5b6ea8'); g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t;
}
const camera = new THREE.PerspectiveCamera(42, 1, 1, 2500);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.maxPolarAngle = Math.PI * 0.48; controls.minDistance = 10; controls.maxDistance = 520;
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x8a7a66, 1.15));
const sun = new THREE.DirectionalLight(0xfff0d2, 2.6); sun.position.set(-90, 150, 70); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.25;
Object.assign(sun.shadow.camera, { left: -120, right: 120, top: 120, bottom: -120, near: 10, far: 500 }); scene.add(sun);

const wx = px => (px - W / 2) / K, wz = py => (py - H / 2) / K;
const shapeOf = (outer, holes) => { // polygone du plan -> forme three.js (y de la forme = -z du monde)
  const sh = new THREE.Shape(outer.map(p => new THREE.Vector2(wx(p[0]), -wz(p[1]))));
  for (const h of holes || []) sh.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(wx(p[0]), -wz(p[1])))));
  return sh;
};
const planUV = geo => { // la texture du plan suit les coordonnées du monde
  const pos = geo.attributes.position, uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) { uv[i * 2] = (pos.getX(i) * K + W / 2) / W; uv[i * 2 + 1] = 1 - (pos.getZ(i) * K + H / 2) / H; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return geo;
};
const flat = (shape, y) => { const g = new THREE.ShapeGeometry(shape); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); return g; };

const tex = new THREE.TextureLoader().load('sepulchre/plan-1863.jpg');
tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
const planMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 1, metalness: 0 });
const pitMat = new THREE.MeshStandardMaterial({ color: 0x8d8473, roughness: 1, side: THREE.DoubleSide });
const sunk = DATA.zones.filter(z => (z.level || 0) < 0);
{ // sol : le plan, percé là où le sol est plus bas ; fond et parois des parties creusées
  const rect = [[0, 0], [W, 0], [W, H], [0, H]];
  const ground = new THREE.Mesh(planUV(flat(shapeOf(rect, sunk.map(z => S.points(z))), 0)), planMat); ground.receiveShadow = true; scene.add(ground);
  for (const z of sunk) {
    const pts = S.points(z), floor = new THREE.Mesh(planUV(flat(shapeOf(pts), z.level)), planMat); floor.receiveShadow = true; scene.add(floor);
    const pos = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], ax = wx(a[0]), az = wz(a[1]), bx = wx(b[0]), bz = wz(b[1]);
      pos.push(ax, 0, az, bx, 0, bz, bx, z.level, bz, ax, 0, az, bx, z.level, bz, ax, z.level, az);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    const wall = new THREE.Mesh(g, pitMat); wall.receiveShadow = true; scene.add(wall);
  }
  const base = new THREE.Mesh(new THREE.BoxGeometry(W / K + 4, 12, H / K + 4), new THREE.MeshStandardMaterial({ color: 0x3b2f24, roughness: 1 }));
  base.position.y = -6 - 9.5; scene.add(base); // socle, sous le niveau le plus bas
}

// Murs : un seul maillage par détenteur, extrudé depuis les polygones tirés du plan.
const wallMats = {}; // id du détenteur -> matériau (couleur de la communauté, ou pierre pendant le jeu)
const wallColor = id => new THREE.Color(holder(id).color).lerp(STONE, 0.25);
function addWalls(byHolder, y0, height) {
  for (const id in byHolder) {
    const shapes = byHolder[id].map(p => shapeOf(p[0], p.slice(1)));
    const h = id === 'com' ? height + 1.5 : height; // les parties communes (rotonde, édicule) dépassent un peu
    const geo = new THREE.ExtrudeGeometry(shapes, { depth: h, bevelEnabled: false, curveSegments: 1 }); geo.rotateX(-Math.PI / 2); geo.translate(0, y0, 0);
    wallMats[id] = wallMats[id] || new THREE.MeshStandardMaterial({ color: wallColor(id), roughness: 0.92, metalness: 0 });
    const m = new THREE.Mesh(geo, wallMats[id]); m.castShadow = true; m.receiveShadow = true; scene.add(m);
  }
}
addWalls(WALLS.ground, 0, WALL_H);
for (const z of sunk) if (WALLS.sunk[z.id]) addWalls(WALLS.sunk[z.id], z.level, WALL_H - z.level);

// Escaliers : là où le plan les dessine, entre deux niveaux imprimés.
const stepMat = new THREE.MeshStandardMaterial({ color: 0xcbbf9f, roughness: 0.95 });
for (const st of DATA.stairs || []) {
  const pts = st.path.map(p => new THREE.Vector3(wx(p[0]), 0, wz(p[1]))), curve = pts.length > 2 ? new THREE.CatmullRomCurve3(pts) : new THREE.LineCurve3(pts[0], pts[1]);
  const n = Math.max(6, Math.round(Math.abs(st.to - st.from) / 0.18)), len = curve.getLength(), bottom = Math.min(st.from, st.to), wdt = st.width / K;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, p = curve.getPointAt(t), tan = curve.getTangentAt(t), top = st.from + (st.to - st.from) * ((i + 1) / n);
    const hgt = top - bottom + 0.02, box = new THREE.Mesh(new THREE.BoxGeometry(wdt, hgt, len / n * 1.04), stepMat);
    box.position.set(p.x, bottom + hgt / 2, p.z); box.rotation.y = Math.atan2(tan.x, tan.z); box.castShadow = true; box.receiveShadow = true; scene.add(box);
  }
}

// Coupole de la rotonde, ouverte au sommet (hauteur symbolique), translucide pour laisser voir l'édicule.
const rot = DATA.zones.find(z => z.id === 'rotunda');
const domeMat = new THREE.MeshStandardMaterial({ color: 0x8f9aa8, roughness: 0.5, metalness: 0.1, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false });
if (rot && rot.circle) {
  const r = rot.circle[2] / K, dome = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 16, 0, Math.PI * 2, 0.22, Math.PI / 2 - 0.22), domeMat);
  dome.position.set(wx(rot.circle[0]), WALL_H + 1.5, wz(rot.circle[1])); dome.scale.y = 0.8; scene.add(dome);
  const ribs = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(r * 1.002, 16, 5, 0, Math.PI * 2, 0.22, Math.PI / 2 - 0.22)), new THREE.LineBasicMaterial({ color: 0x4d5562, transparent: true, opacity: 0.5 }));
  ribs.position.copy(dome.position); ribs.scale.y = 0.8; scene.add(ribs);
}

// Zones : un voile coloré au sol, qui sert aussi à toucher le lieu.
const zoneGroup = new THREE.Group(); scene.add(zoneGroup);
let meshes = []; // { zone, mat, ring, top, label }
function buildZones() {
  zoneGroup.clear(); $('labels').replaceChildren(); meshes = [];
  for (const z of allZones()) {
    const pts = S.points(z), lvl = z.level || 0;
    const mat = new THREE.MeshBasicMaterial({ color: holder(z.holder).color, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(flat(shapeOf(pts), lvl + 0.12), mat); mesh.userData.zone = z; mesh.renderOrder = 2; zoneGroup.add(mesh);
    const ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(wx(p[0]), lvl + 0.2, wz(p[1])))), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
    mesh.add(ring);
    const c = S.centroid(pts), label = document.createElement('div');
    label.className = 'lb' + (z.mine ? ' mine' : ''); label.style.setProperty('--c', holder(z.holder).color);
    label.textContent = (z.mine ? '✏️ ' : '') + z.he; $('labels').appendChild(label);
    meshes.push({ zone: z, mat, ring, top: new THREE.Vector3(wx(c[0]), WALL_H + (z.dome ? 14 : 3), wz(c[1])), label });
  }
  paint();
}

/* ---------- état d'affichage ---------- */
let mode = 'tour', filter = null, selected = null, showLabels = true, game = null, stoneLook = false;
function paint() {
  const inGame = mode === 'game' && game && !game.done;
  for (const id in wallMats) { // pendant le jeu, la couleur des murs ne doit pas donner la réponse
    wallMats[id].color.copy(inGame || stoneLook ? STONE : wallColor(id));
    if (!inGame && filter && filter !== id) wallMats[id].color.lerp(new THREE.Color(0x777777), 0.75);
  }
  for (const m of meshes) {
    const z = m.zone; let color = holder(z.holder).color, op = stoneLook ? 0.12 : 0.3, line = 0;
    if (inGame) { color = '#ffffff'; op = 0.06; if (game.mark && game.mark[z.id]) { color = game.mark[z.id]; op = 0.8; line = 1; } }
    else if (filter && z.holder !== filter) op = 0.04;
    else if (filter) op = 0.5;
    if (selected === z.id && !inGame) { op = 0.7; line = 1; }
    m.mat.color.set(color); m.mat.opacity = op; m.ring.material.opacity = line;
  }
}
function renderChips() {
  const used = DATA.holders.filter(h => allZones().some(z => z.holder === h.id));
  $('chips').replaceChildren(...used.map(h => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', String(filter === h.id));
    const i = document.createElement('i'); i.style.background = h.color; b.append(i, h.he);
    b.onclick = () => { filter = filter === h.id ? null : h.id; renderChips(); paint(); };
    return b;
  }));
}

/* ---------- caméra ---------- */
const PORTRAIT = innerWidth < innerHeight;
const HOME = { pos: new THREE.Vector3(-8, 105, 62), target: new THREE.Vector3(2, 0, -22) };
if (PORTRAIT) HOME.pos.sub(HOME.target).multiplyScalar(1.9).add(HOME.target); // téléphone en portrait : on recule pour voir toute l'église
let goal = null;
function fly(pos, target) { goal = { pos: pos.clone(), target: target.clone() }; }
function flyTo(z) {
  const m = meshes.find(x => x.zone.id === z.id); if (!m) return;
  const k = PORTRAIT ? 1.8 : 1, dz = PORTRAIT ? 12 : 0; // en portrait : plus loin, et la zone au-dessus de la fiche
  fly(new THREE.Vector3(m.top.x - 6, 46 * k, m.top.z + 40 * k + dz), new THREE.Vector3(m.top.x, z.level || 0, m.top.z + dz));
}
camera.position.copy(HOME.pos); controls.target.copy(HOME.target);
controls.addEventListener('start', () => { goal = null; });
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const v = new THREE.Vector3(); let frames = 0, t0 = 0;
function frame() {
  // appareil trop lent : on passe tout seul au rendu allégé
  if (!LITE && ++frames === 20) t0 = performance.now();
  if (!LITE && !HQ && frames === 50 && (performance.now() - t0) / 30 > 55) { LITE = true; renderer.shadowMap.enabled = false; sun.castShadow = false; renderer.setPixelRatio(1); resize(); }
  if (goal) {
    camera.position.lerp(goal.pos, 0.09); controls.target.lerp(goal.target, 0.09);
    if (camera.position.distanceTo(goal.pos) < 0.15) goal = null;
  }
  controls.update(); renderer.render(scene, camera);
  const hide = !showLabels || document.body.classList.contains('ws') || (mode === 'game' && game && !game.done);
  for (const m of meshes) {
    v.copy(m.top).project(camera);
    const vis = !hide && v.z < 1 && (!filter || m.zone.holder === filter);
    m.label.style.display = vis ? '' : 'none';
    if (vis) { m.label.style.left = (v.x + 1) / 2 * innerWidth + 'px'; m.label.style.top = (1 - v.y) / 2 * innerHeight + 'px'; }
  }
  requestAnimationFrame(frame);
}

/* ---------- toucher une zone ---------- */
const ray = new THREE.Raycaster(); let down = null;
renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return;
  ray.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), camera);
  const hit = ray.intersectObjects(zoneGroup.children, true).find(h => h.object.userData.zone);
  pick(hit ? hit.object.userData.zone : null);
});
function pick(z) {
  if (mode === 'game') { if (z && game && !game.done && game.round.kind === 'where' && !game.answered) answerWhere(z); return; }
  selected = z ? z.id : null; paint(); z ? showCard(z) : ($('card').hidden = true);
}
window.MDSepulchreApp = { view: (p, t) => { goal = null; camera.position.set(p[0], p[1], p[2]); controls.target.set(t[0], t[1], t[2]); }, screen: id => { const m = meshes.find(x => x.zone.id === id), q = new THREE.Vector3(m.top.x, m.zone.level || 0, m.top.z).project(camera); return [(q.x + 1) / 2 * innerWidth, (1 - q.y) / 2 * innerHeight]; }, pick: id => pick(allZones().find(z => z.id === id) || null), zones: allZones, state: () => ({ mode, game, triangles: renderer.info.render.triangles }) }; // pour les tests navigateur

/* ---------- fiche ---------- */
function holderChip(id) { const h = holder(id); return '<span class="holder"><i style="background:' + h.color + '"></i>' + esc(h.he) + '</span>'; }
function showCard(z) {
  $('card').innerHTML = '<button class="x" type="button" aria-label="סגירה">✕</button><h2>' + (z.mine ? '✏️ ' : '') + esc(z.he) + '</h2>' +
    '<p>' + (z.mine ? 'לפי השרטוט שלך: ' : 'לפי צבעי המפה: ') + holderChip(z.holder) + '</p>' +
    (z.plan ? '<p>הכיתוב במפה: <bdi dir="ltr">' + esc(z.plan) + '</bdi></p>' : '') +
    (z.facts || []).map(f => '<div class="fact"><p>' + esc(f.he) + '</p><a href="' + esc(f.url) + '" target="_blank" rel="noopener">📄 מהקורס: ' + esc(f.doc) + '</a></div>').join('') +
    '<p class="warn">' + (z.mine ? 'שרטוט אישי, לא מאומת.' : 'קריאה לא מאומתת של מפה משנת 1863. אינה מתארת בהכרח את המצב היום.') + '</p>';
  $('card').hidden = false;
  $('card').querySelector('.x').onclick = () => pick(null);
}
function showInfo() {
  selected = null; paint();
  $('card').innerHTML = '<button class="x" type="button" aria-label="סגירה">✕</button><h2>על המפה</h2><p>' + esc(DATA.source.he) + '</p>' +
    '<p><a href="' + esc(DATA.source.url) + '" target="_blank" rel="noopener" style="color:var(--mint);font-weight:800">🔗 המפה בוויקישיתוף</a></p><p class="warn">' + esc(DATA.source.warning) + '</p><p>הקירות נחתכו מהמפה עצמה, לפי צבע הדיו. ' + esc(DATA.scaleNote) + '</p>' +
    '<p>העובדות המסומנות «מהקורס» לקוחות ממסמכי הקורס, עם קישור למסמך.</p>';
  $('card').hidden = false; $('card').querySelector('.x').onclick = () => { $('card').hidden = true; };
}

/* ---------- jeu ---------- */
const ROUNDS = 8;
function startGame() {
  const zones = allZones();
  game = { rounds: S.makeRounds(zones, DATA.holders, Date.now(), ROUNDS), i: 0, score: 0, mark: {}, answered: false, done: false };
  game.round = game.rounds[0]; filter = null; selected = null; askRound();
}
function zoneById(id) { return allZones().find(z => z.id === id); }
function askRound() {
  const r = game.round, z = zoneById(r.zone); game.mark = {}; game.answered = false;
  const head = '<span class="score">' + 'שאלה ' + (game.i + 1) + ' מתוך ' + ROUNDS + ' · ' + game.score + ' נק׳</span>';
  if (r.kind === 'where') {
    fly(HOME.pos, HOME.target);
    $('game').innerHTML = head + '<h2>איפה זה?</h2><p>הקישו במפה על: <b style="color:var(--ink)">' + esc(z.he) + '</b></p>';
  } else {
    game.mark[z.id] = '#ffffff'; flyTo(z);
    $('game').innerHTML = head + '<h2>של מי זה?</h2><p>לפי צבעי המפה, מי החזיק ב<b style="color:var(--ink)">' + esc(z.he) + '</b> (מסומן בלבן)?</p><div class="opts">' +
      r.options.map(o => '<button type="button" data-o="' + o + '">' + esc(holder(o).he) + '</button>').join('') + '</div>';
    $('game').querySelectorAll('.opts button').forEach(b => { b.onclick = () => answerWho(b.dataset.o); });
  }
  paint();
}
function after(ok, z) {
  game.answered = true; if (ok) game.score++;
  const p = document.createElement('p'); p.style.color = ok ? 'var(--ok)' : 'var(--bad)'; p.style.fontWeight = '900';
  p.textContent = ok ? '✔ נכון!' : '✘ לא מדויק. ' + z.he + ' — ' + holder(z.holder).he + '.';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'big'; b.textContent = game.i + 1 < ROUNDS ? 'הבא ←' : 'לתוצאה';
  b.onclick = () => { game.i++; if (game.i >= ROUNDS) return endGame(); game.round = game.rounds[game.i]; askRound(); };
  $('game').append(p, b); paint();
}
function answerWhere(z) {
  const target = zoneById(game.round.zone), ok = z.id === target.id;
  game.mark[target.id] = '#3fbf8a'; if (!ok) game.mark[z.id] = '#e0607e';
  flyTo(target); after(ok, target);
}
function answerWho(o) {
  if (game.answered) return;
  const z = zoneById(game.round.zone), ok = o === game.round.answer;
  $('game').querySelectorAll('.opts button').forEach(b => { b.disabled = true; if (b.dataset.o === game.round.answer) b.classList.add('ok'); else if (b.dataset.o === o) b.classList.add('bad'); });
  game.mark[z.id] = holder(z.holder).color; after(ok, z);
}
function endGame() {
  game.done = true; let best = 0;
  try { best = Number(localStorage.getItem(BEST_KEY)) || 0; if (game.score > best) { best = game.score; localStorage.setItem(BEST_KEY, String(best)); } } catch (e) {}
  $('game').innerHTML = '<h2>' + (game.score === ROUNDS ? '🏆 מושלם!' : 'סיימתם!') + '</h2><p>' + game.score + ' מתוך ' + ROUNDS + ' · השיא שלכם: ' + best + '</p>' +
    '<p class="warn">התשובות לפי מפה משנת 1863, בקריאה לא מאומתת.</p><button type="button" class="big">שחקו שוב</button>';
  $('game').querySelector('.big').onclick = startGame; fly(HOME.pos, HOME.target); paint();
}

/* ---------- modes ---------- */
function setMode(m) {
  mode = m; document.body.classList.toggle('ws', m === 'ws');
  $('tabTour').setAttribute('aria-pressed', String(m === 'tour')); $('tabGame').setAttribute('aria-pressed', String(m === 'game')); $('tabWs').setAttribute('aria-pressed', String(m === 'ws'));
  $('card').hidden = true; $('game').hidden = m !== 'game'; $('chips').style.display = m === 'tour' ? '' : 'none'; selected = null;
  if (m !== 'ws') buildZones();
  if (m === 'game') startGame(); else { game = null; if (m === 'tour') renderChips(); else wsRender(); }
  paint();
}
$('tabTour').onclick = () => setMode('tour'); $('tabGame').onclick = () => setMode('game'); $('tabWs').onclick = () => setMode('ws');
let topView = false;
$('btnTop').onclick = () => { topView = !topView; $('btnTop').setAttribute('aria-pressed', String(topView)); topView ? fly(new THREE.Vector3(0, PORTRAIT ? 470 : 250, 1), new THREE.Vector3(0, 0, 0)) : fly(HOME.pos, HOME.target); };
$('btnLabels').onclick = () => { showLabels = !showLabels; $('btnLabels').setAttribute('aria-pressed', String(showLabels)); };
$('btnInfo').onclick = showInfo;
$('btnStone').onclick = () => { stoneLook = !stoneLook; $('btnStone').setAttribute('aria-pressed', String(stoneLook)); paint(); };

/* ---------- atelier de tracé (2D) ---------- */
const NS = 'http://www.w3.org/2000/svg';
const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
let wsMode = '', draft = [], refs = [], wsSel = -1, zoom = 1;
const say = s => { $('wsStatus').textContent = s; };
$('wsCat').replaceChildren(...DATA.holders.map(h => { const o = document.createElement('option'); o.value = h.id; o.textContent = h.he; return o; }));
$('wsCoords').innerHTML = [0, 1, 2].map(i => '<div class="cal"><b>' + (i + 1) + '</b><input type="number" step="any" id="wsLat' + i + '" placeholder="קו רוחב" aria-label="קו רוחב ' + (i + 1) + '"><input type="number" step="any" id="wsLon' + i + '" placeholder="קו אורך" aria-label="קו אורך ' + (i + 1) + '"></div>').join('');
const poly = (pts, a) => el('polygon', Object.assign({ points: pts.map(p => p.join(',')).join(' ') }, a));
function wsRender() {
  $('wsBase').replaceChildren(...DATA.zones.map(z => poly(S.points(z), { fill: holder(z.holder).color, 'fill-opacity': 0.25, stroke: '#1b2131', 'stroke-width': 1, 'stroke-dasharray': '3 2', 'pointer-events': 'none' })));
  $('wsPolys').replaceChildren(...mine.map((z, i) => {
    const n = poly(z.pts, { fill: holder(z.holder).color, 'fill-opacity': 0.6, stroke: i === wsSel ? '#fff' : '#1b2131', 'stroke-width': i === wsSel ? 3 : 1.2 });
    n.addEventListener('click', e => { if (wsMode) return; e.stopPropagation(); wsSel = i; wsRender(); say(z.he + ' — ' + holder(z.holder).he + ' (שרטוט שלך, לא מאומת)'); });
    return n;
  }));
  $('wsDraft').replaceChildren();
  if (draft.length) { $('wsDraft').append(el('polyline', { points: draft.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#fff', 'stroke-width': 2 * U })); draft.forEach(p => $('wsDraft').append(el('circle', { cx: p[0], cy: p[1], r: 2.8 * U, fill: '#fff' }))); }
  $('wsRefs').replaceChildren(...refs.map((p, i) => { const g = el('g', {}), t = el('text', { x: p[0] + 7 * U, y: p[1] - 5 * U, fill: '#fff', 'font-size': 12 * U, stroke: '#111', 'stroke-width': 0.3 * U }); t.textContent = i + 1; g.append(el('circle', { cx: p[0], cy: p[1], r: 5 * U, fill: '#e23955', stroke: '#fff', 'stroke-width': U }), t); return g; }));
  $('wsFinish').disabled = wsMode !== 'draw' || draft.length < 3; $('wsUndo').disabled = !draft.length;
  $('wsDraw').setAttribute('aria-pressed', String(wsMode === 'draw')); $('wsCal').setAttribute('aria-pressed', String(wsMode === 'cal'));
  $('wsList').replaceChildren(...mine.map((z, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = (i + 1) + ' · ' + z.he + ' · ' + holder(z.holder).he; b.onclick = () => { wsSel = i; wsRender(); }; return b; }));
  if (wsSel >= 0 && mine[wsSel]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = '🗑 מחיקת החלקה המסומנת'; b.onclick = () => { mine.splice(wsSel, 1); wsSel = -1; saveMine(); mine = loadMine(); wsRender(); }; $('wsList').append(b); }
}
$('wsDraw').onclick = () => { wsMode = wsMode === 'draw' ? '' : 'draw'; draft = []; say(wsMode ? 'הקישו על כל פינה של החלקה, ואז «סיום».' : 'השרטוט בוטל.'); wsRender(); };
$('wsSvg').onclick = e => {
  if (!wsMode) return;
  const pt = $('wsSvg').createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform($('wsSvg').getScreenCTM().inverse());
  if (q.x < 0 || q.x > W || q.y < 0 || q.y > H) return;
  const p = [Math.round(q.x), Math.round(q.y)];
  if (wsMode === 'draw') draft.push(p); else { refs.push(p); if (refs.length === 3) { wsMode = ''; say('הקלידו את הקואורדינטות של שלוש הנקודות.'); } }
  wsRender();
};
$('wsFinish').onclick = () => {
  if (draft.length < 3) return;
  const name = $('wsName').value.trim() || 'חלקה ' + (mine.length + 1);
  mine.push({ he: name, holder: $('wsCat').value, pts: draft }); draft = []; wsMode = ''; saveMine(); mine = loadMine(); wsSel = mine.length - 1; $('wsName').value = '';
  wsRender(); say('החלקה נשמרה בטלפון הזה (לא מאומתת). היא תופיע בסיור ובמשחק.');
};
$('wsUndo').onclick = () => { draft.pop(); wsRender(); };
$('wsZoomIn').onclick = () => { zoom = Math.min(4, zoom * 1.25); $('wsMap').style.width = zoom * 100 + '%'; };
$('wsZoomOut').onclick = () => { zoom = Math.max(1, zoom / 1.25); $('wsMap').style.width = zoom * 100 + '%'; };
$('wsCal').onclick = () => { wsMode = 'cal'; draft = []; refs = []; wsRender(); say('הקישו על שלוש נקודות ציון שאינן על קו אחד.'); };
function download(name, data) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
const coords = () => [0, 1, 2].map(i => ['wsLon', 'wsLat'].map(k => $(k + i).value === '' ? NaN : Number($(k + i).value)));
$('wsExport').onclick = () => download('sepulchre-traces.json', { source: DATA.source.url, width: W, height: H, verified: false, zones: mine.map(z => ({ he: z.he, holder: z.holder, pts: z.pts })), controlPoints: refs, coordinates: coords() });
$('wsImport').onclick = () => $('wsFile').click();
$('wsFile').onchange = async () => {
  const f = $('wsFile').files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text()), list = (d.zones || []).filter(z => z && Array.isArray(z.pts) && S.validZone(z, DATA.size, DATA.holders));
    if (!list.length) throw new Error('vide');
    mine = mine.concat(list.map(z => ({ he: z.he, holder: z.holder, pts: z.pts }))); saveMine(); mine = loadMine(); wsRender(); say('יובאו ' + list.length + ' חלקות (לא מאומתות).');
  } catch (e) { say('הקובץ אינו קובץ שרטוטים תקין.'); }
  $('wsFile').value = '';
};
$('wsClear').onclick = () => { if (confirm('למחוק את כל השרטוטים שלי?')) { mine = []; draft = []; wsSel = -1; saveMine(); wsRender(); } };
$('wsGeo').onclick = () => {
  const tr = S.affine(refs, coords());
  if (!tr) { say('צריך שלוש נקודות ציון שאינן על קו אחד, עם קואורדינטות תקינות.'); return; }
  download('sepulchre-historique.geojson', S.toGeoJSON(allZones(), DATA.holders, tr));
};

buildZones(); renderChips(); frame();
if (new URLSearchParams(location.search).get('mode') === 'game') setMode('game');
