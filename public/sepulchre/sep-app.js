// כנסיית הקבר בתלת-ממד : visite 3D, jeu (« où est-ce ? » / « à qui est-ce ? ») et atelier de tracé.
// La photo du plan sert de sol ; les zones sont des prismes de hauteur symbolique (pas un relevé des volumes).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const S = window.MDSepulchre, $ = id => document.getElementById(id);
const DATA = await (await fetch('sepulchre/zones.json')).json();
const [W, H] = DATA.size, K = W / 55.6, U = W / 556; // K : pixels du plan par unité 3D ; U : épaisseur des traits de l'atelier
const holder = id => DATA.holders.find(h => h.id === id) || DATA.holders[0];
const MINE_KEY = 'md.sepulchre.mine.v2', BEST_KEY = 'md.sepulchre.best';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function loadMine() {
  try {
    return JSON.parse(localStorage.getItem(MINE_KEY) || '[]').filter(z => S.validZone(z, DATA.size, DATA.holders))
      .map((z, i) => ({ id: 'mine-' + i, he: String(z.he).slice(0, 40), holder: z.holder, pts: z.pts, h: 1.4, mine: true, facts: [] }));
  } catch (e) { return []; }
}
function saveMine() { try { localStorage.setItem(MINE_KEY, JSON.stringify(mine.map(z => ({ he: z.he, holder: z.holder, pts: z.pts })))); } catch (e) {} }
let mine = loadMine();
const allZones = () => DATA.zones.concat(mine);

/* ---------- scène ---------- */
const stage = $('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
stage.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1230);
const camera = new THREE.PerspectiveCamera(45, 1, 0.5, 400);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.maxPolarAngle = Math.PI * 0.47; controls.minDistance = 6; controls.maxDistance = 170;
scene.add(new THREE.HemisphereLight(0xffffff, 0x554433, 1.5));
const sun = new THREE.DirectionalLight(0xfff2d6, 1.6); sun.position.set(-20, 40, 25); scene.add(sun);

const tex = new THREE.TextureLoader().load('sepulchre/plan-1863.jpg');
tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(W / K, H / K), new THREE.MeshBasicMaterial({ map: tex }));
ground.rotation.x = -Math.PI / 2; scene.add(ground);
const base = new THREE.Mesh(new THREE.BoxGeometry(W / K + 1.2, 0.6, H / K + 1.2), new THREE.MeshStandardMaterial({ color: 0x3b2f24 }));
base.position.y = -0.32; scene.add(base);

const wx = px => (px - W / 2) / K, wz = py => (py - H / 2) / K;
const zoneGroup = new THREE.Group(); scene.add(zoneGroup);
let meshes = []; // { zone, mesh, edges, top:[x,y,z], label }
const NEUTRAL = new THREE.Color(0xd9d2c3);

function buildZones() {
  zoneGroup.clear(); $('labels').replaceChildren(); meshes = [];
  for (const z of allZones()) {
    const pts = S.points(z), shape = new THREE.Shape(pts.map(p => new THREE.Vector2(wx(p[0]), -wz(p[1]))));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: z.h || 1.4, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ color: holder(z.holder).color, transparent: true, opacity: 0.78, roughness: 0.85 });
    const mesh = new THREE.Mesh(geo, mat); mesh.position.y = 0.02; mesh.userData.zone = z;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: 0x1b2131 }));
    mesh.add(edges); zoneGroup.add(mesh);
    let top = (z.h || 1.4) + 0.4;
    if (z.dome && z.circle) { // coupole symbolique sur la rotonde
      const dome = new THREE.Mesh(new THREE.SphereGeometry(z.circle[2] / K * 0.92, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat);
      dome.position.set(wx(z.circle[0]), z.h, wz(z.circle[1])); dome.scale.y = 0.55; dome.userData.zone = z; mesh.add(dome);
      top += z.circle[2] / K * 0.5;
    }
    const c = S.centroid(pts), label = document.createElement('div');
    label.className = 'lb' + (z.mine ? ' mine' : ''); label.style.setProperty('--c', holder(z.holder).color);
    label.textContent = (z.mine ? '✏️ ' : '') + z.he; $('labels').appendChild(label);
    meshes.push({ zone: z, mesh, mat, edges, top: new THREE.Vector3(wx(c[0]), top, wz(c[1])), label });
  }
  paint();
}

/* ---------- état d'affichage ---------- */
let mode = 'tour', filter = null, selected = null, showLabels = true, game = null;
function paint() {
  for (const m of meshes) {
    const z = m.zone, inGame = mode === 'game' && game && !game.done;
    let color = new THREE.Color(holder(z.holder).color), op = 0.78;
    if (inGame) { color = NEUTRAL.clone(); op = 0.7; if (game.mark && game.mark[z.id]) { color = new THREE.Color(game.mark[z.id]); op = 0.95; } }
    else if (filter && z.holder !== filter) op = 0.12;
    if (selected === z.id && !inGame) op = 0.97;
    m.mat.color.copy(color); m.mat.opacity = op;
    m.edges.material.color.set(selected === z.id || (inGame && game.mark && game.mark[z.id]) ? 0xffffff : 0x1b2131);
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
const HOME = { pos: new THREE.Vector3(-1, 40, 24), target: new THREE.Vector3(0, 0, -8) };
const PORTRAIT = innerWidth < innerHeight;
if (PORTRAIT) HOME.pos.sub(HOME.target).multiplyScalar(2.5).add(HOME.target); // téléphone en portrait : on recule pour voir toute l'église
let goal = null;
function fly(pos, target) { goal = { pos: pos.clone(), target: target.clone() }; }
function flyTo(z) { const m = meshes.find(x => x.zone.id === z.id); if (!m) return; const k = PORTRAIT ? 2 : 1, dz = PORTRAIT ? 5 : 0; // en portrait : plus loin, et la zone au-dessus de la fiche
  fly(new THREE.Vector3(m.top.x - 2, 15 * k, m.top.z + 15 * k + dz), new THREE.Vector3(m.top.x, 0, m.top.z + dz)); }
camera.position.copy(HOME.pos); controls.target.copy(HOME.target);
controls.addEventListener('start', () => { goal = null; });
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const v = new THREE.Vector3();
function frame() {
  if (goal) {
    camera.position.lerp(goal.pos, 0.09); controls.target.lerp(goal.target, 0.09);
    if (camera.position.distanceTo(goal.pos) < 0.05) goal = null;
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
window.MDSepulchreApp = { pick: id => pick(allZones().find(z => z.id === id) || null), zones: allZones, state: () => ({ mode, game, triangles: renderer.info.render.triangles }) }; // pour les tests navigateur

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
    '<p><a href="' + esc(DATA.source.url) + '" target="_blank" rel="noopener" style="color:var(--mint);font-weight:800">🔗 המפה בוויקישיתוף</a></p><p class="warn">' + esc(DATA.source.warning) + '</p><p>גובה הגושים בתלת-ממד סמלי בלבד: זו הדמיה של המפה, לא מדידה של המבנים.</p>' +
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
$('btnTop').onclick = () => { topView = !topView; $('btnTop').setAttribute('aria-pressed', String(topView)); topView ? fly(new THREE.Vector3(0, PORTRAIT ? 150 : 92, 0.5), new THREE.Vector3(0, 0, 0)) : fly(HOME.pos, HOME.target); };
$('btnLabels').onclick = () => { showLabels = !showLabels; $('btnLabels').setAttribute('aria-pressed', String(showLabels)); };
$('btnInfo').onclick = showInfo;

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
