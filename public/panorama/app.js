// פנורמה חיה — page du prototype de réalité augmentée (module séparé de la carte).
// Chaîne : position (point de vue choisi ou GPS) + orientation du téléphone (gyroscope, boussole) → direction de chaque monument
// → projection sur l'image de la caméra → étiquettes et flèches. La boussole ne sert qu'à une première estimation :
// le recalage vient de la calibration par l'utilisateur (il touche le monument sur l'image figée).
// Aucune image n'est envoyée ni gardée ; 📸 enregistre un fichier sur le téléphone, à la demande.
import { azEl, dirFromAzEl, azElFromDir, windName, demHeight, terrainCheck, eulerToMatrix, cameraMatrix, project, unproject,
  angleBetween, focalFromFov, fovFromFocal, yawFromHeading, forwardAz, calibrate, layoutLabels } from './geo.js';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get: k => { try { return JSON.parse(localStorage.getItem('pano.' + k)); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem('pano.' + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } } };

const CATS = { jewish: '🕍 יהודי', christian: '✝️ נוצרי', muslim: '☪️ מוסלמי', antiquity: '🏺 עתיקות', other: '📍 אחר' };
const PERIODS = { ancient: 'העת העתיקה (עד 638)', 'early-muslim': 'התקופה המוסלמית הקדומה', crusader: 'התקופה הצלבנית', mamluk: 'התקופה הממלוכית', ottoman: 'התקופה העות׳מאנית', mandate: 'המנדט הבריטי', israel: 'מדינת ישראל', none: 'ללא תאריך ידוע' };
const DEFAULT_FOV = 65; // angle horizontal du grand côté de l'image, valeur courante pour la caméra principale ; affiné par la calibration à 2 points
const GPS_RADIUS = 8000;

const S = window.__pano = {
  data: null, dem: null, vp: null, vpMode: null, targets: [], src: 'camera',
  Rrel: null, Rphoto: null, heading: null, headingAcc: null, lastOri: 0, oriTimes: [], frames: [],
  corr: { yaw: 0, pitch: 0, roll: 0 }, yawSmooth: null, calibrated: false, calAt: 0, calAngle: 0, calPos: null, calRms: null,
  fov: store.get('fov') || DEFAULT_FOV, fovSrc: store.get('fov') ? 'cal' : 'default',
  frozen: false, frozenR: null, cal: null, gps: null, gpsAcc: null, stream: null,
  filters: Object.assign({ cats: Object.keys(CATS), periods: Object.keys(PERIODS), max: 8 }, store.get('filters') || {}),
  guide: store.get('guide') || {}, marks: store.get('marks') || {}, checks: [], smooth: {}, sizes: {}, jitter: [], running: false,
};

// --- Chargement --------------------------------------------------------------
async function load() {
  S.data = await (await fetch('panorama/panorama.json?v=1')).json();
  const list = $('#vpList');
  const opts = S.data.viewpoints.map(v => `<label class="choice"><input type="radio" name="vp" value="${esc(v.id)}"><span>🔭 ${esc(v.name.he)}<small>${esc(v.look)} · ${v.targets.length} אתרים לסימון</small></span></label>`);
  opts.push(`<label class="choice"><input type="radio" name="vp" value="gps"><span>📍 המיקום שלי (GPS)<small>כל האתרים ברדיוס ${GPS_RADIUS / 1000} ק״מ. פחות מדויק ליד המבנים.</small></span></label>`);
  list.innerHTML = opts.join('');
  const want = new URLSearchParams(location.search).get('vp');
  (list.querySelector(`input[value="${CSS.escape(want || S.data.viewpoints[0].id)}"]`) || list.querySelector('input')).checked = true;
  try { S.dem = (await (await fetch('jerusalem3d/geo.json')).json()).dem; } catch (e) { S.dem = null; }
}

function setViewpoint(vp, ids) {
  S.vp = vp;
  const byId = new Map(S.data.targets.map(t => [t.id, t]));
  const from = { lat: vp.lat, lon: vp.lon, h: vp.ele == null ? null : vp.ele + (vp.eye || 1.6) };
  S.targets = ids.map(id => byId.get(id)).filter(Boolean).map(t => {
    const guess = from.h == null || t.ele == null;
    const to = { lat: t.lat, lon: t.lon, h: guess ? from.h : t.ele + (t.anchorH || 0) };
    const a = azEl(guess ? { ...from, h: 0 } : from, guess ? { ...to, h: 0 } : to);
    const terrain = (vp.terrain && vp.terrain[t.id]) || (!guess && S.dem ? terrainCheck(S.dem, from, to) : 'unknown');
    return { ...t, az: a.az, el: guess ? 0 : a.el, dist: a.dist, dir: dirFromAzEl(a.az, guess ? 0 : a.el), eleGuess: guess, terrain };
  }).filter(t => t.dist <= GPS_RADIUS && t.dist > 30);
}
function gpsViewpoint(pos) {
  const lat = pos.coords.latitude, lon = pos.coords.longitude;
  const g = demHeight(S.dem, lat, lon);
  return { id: 'gps', name: { he: 'המיקום שלי' }, lat, lon, ele: g == null ? null : Math.round(g), eye: 1.6 };
}

// --- Démarrage -------------------------------------------------------------
$('#go').addEventListener('click', async () => {
  const msg = $('#startMsg'); msg.textContent = '';
  S.vpMode = document.querySelector('input[name=vp]:checked').value;
  S.src = document.querySelector('input[name=src]:checked').value;
  if (S.src === 'photo') { $('#photoInput').click(); return; }
  // iOS : la permission des capteurs doit être demandée tout de suite dans le geste de l'utilisateur.
  try {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      // Refus : on continue quand même ; sans données des capteurs, la vue le dira (bandeau) et proposera le mode photo.
      S.oriPermission = await DeviceOrientationEvent.requestPermission();
    }
  } catch (e) { S.oriPermission = 'error'; }
  try {
    S.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
  } catch (e) { msg.textContent = 'אין גישה למצלמה. בדקו את ההרשאות בדפדפן ונסו שוב.'; return; }
  startGps();
  if (S.vpMode !== 'gps') { const v = S.data.viewpoints.find(x => x.id === S.vpMode); setViewpoint(v, v.targets); }
  const video = $('#video'); video.hidden = false; $('#photo').hidden = true; video.srcObject = S.stream;
  await video.play().catch(() => {});
  enterAR();
});

$('#photoInput').addEventListener('change', e => {
  const file = e.target.files && e.target.files[0]; if (!file) return;
  if (S.vpMode === 'gps') { $('#startMsg').textContent = 'בבדיקה על תמונה בחרו נקודת תצפית מהרשימה (אין GPS לתמונה).'; return; }
  const v = S.data.viewpoints.find(x => x.id === S.vpMode); setViewpoint(v, v.targets);
  const img = $('#photo'); img.onload = () => {
    S.Rphoto = eulerToMatrix(0, 90, 0); // téléphone droit, regard vers le nord, horizontal
    const meanAz = circMean(S.targets.map(t => t.az));
    S.corr = { yaw: -meanAz, pitch: 0, roll: 0 };
    $('#video').hidden = true; img.hidden = false; enterAR();
  };
  img.src = URL.createObjectURL(file); // reste sur le téléphone
});

function startGps() {
  if (!navigator.geolocation) return;
  S.gpsWatch = navigator.geolocation.watchPosition(pos => {
    S.gps = { lat: pos.coords.latitude, lon: pos.coords.longitude }; S.gpsAcc = pos.coords.accuracy;
    if (S.vpMode === 'gps') {
      const moved = S.vp ? azEl({ lat: S.vp.lat, lon: S.vp.lon, h: 0 }, { ...S.gps, h: 0 }).dist : 1e9;
      if (moved > 5) { const vp = gpsViewpoint(pos); setViewpoint(vp, S.data.targets.map(t => t.id)); }
    }
  }, () => { S.gps = null; }, { enableHighAccuracy: true, maximumAge: 2000 });
}

function enterAR() {
  $('#start').hidden = true; $('#ar').hidden = false;
  if (S.src === 'camera') {
    addEventListener('deviceorientation', onOri, true);
    addEventListener('deviceorientationabsolute', onAbs, true);
  }
  if (!S.running) { S.running = true; requestAnimationFrame(frame); }
  setTimeout(() => { if (S.src === 'camera' && !S.Rrel) banner(S.oriPermission && S.oriPermission !== 'granted' ? 'לא ניתנה הרשאה לחיישני הכיוון, ולכן אי אפשר לעקוב אחרי תנועת הטלפון. אפשרו אותה בהגדרות הדפדפן, או נסו בדיקה על תמונה.' : 'לא מתקבלים נתונים מחיישני הכיוון. במכשיר הזה אפשר רק בדיקה על תמונה.'); }, 2500);
  if (S.src === 'photo') openCalibration();
}
function leaveAR() {
  removeEventListener('deviceorientation', onOri, true); removeEventListener('deviceorientationabsolute', onAbs, true);
  if (S.stream) S.stream.getTracks().forEach(t => t.stop()); S.stream = null;
  if (S.gpsWatch != null) navigator.geolocation.clearWatch(S.gpsWatch); S.gpsWatch = null;
  S.running = false; S.Rrel = null; S.calibrated = false; S.frozen = false; S.cal = null; S.corr = { yaw: 0, pitch: 0, roll: 0 }; S.yawSmooth = null; S.smooth = {};
  $('#ar').hidden = true; $('#start').hidden = false; closeSheet(); banner('');
}
$('#bBack').addEventListener('click', leaveAR);

// --- Capteurs ----------------------------------------------------------------
function onOri(e) {
  if (e.alpha == null || e.beta == null) return;
  S.Rrel = eulerToMatrix(e.alpha, e.beta, e.gamma || 0);
  S.lastOri = performance.now(); S.oriTimes.push(S.lastOri); if (S.oriTimes.length > 120) S.oriTimes.shift();
  if (typeof e.webkitCompassHeading === 'number' && e.webkitCompassHeading >= 0) {
    // iOS : cap boussole. Hypothèse (à vérifier sur iPhone) : téléphone tenu droit → c'est la direction de la caméra.
    S.heading = e.webkitCompassHeading; S.headingAcc = e.webkitCompassAccuracy;
  } else if (e.absolute === true) S.heading = forwardAz(S.Rrel);
}
function onAbs(e) { if (e.alpha == null) return; S.heading = forwardAz(eulerToMatrix(e.alpha, e.beta, e.gamma || 0)); }

function circMean(a) { const s = a.reduce((m, x) => [m[0] + Math.sin(x * Math.PI / 180), m[1] + Math.cos(x * Math.PI / 180)], [0, 0]); return (Math.atan2(s[0], s[1]) * 180 / Math.PI + 360) % 360; }
const wrap = d => ((d % 360) + 540) % 360 - 180;
const screenAngle = () => (screen.orientation && typeof screen.orientation.angle === 'number') ? screen.orientation.angle : (window.orientation || 0);

// Taille de l'image affichée et focale en pixels d'écran.
function camera() {
  const W = innerWidth, H = innerHeight;
  if (S.src === 'photo') {
    const img = $('#photo'), iw = img.naturalWidth || 1, ih = img.naturalHeight || 1, s = Math.min(W / iw, H / ih);
    const w = iw * s, h = ih * s;
    return { w, h, ox: (W - w) / 2, oy: (H - h) / 2, f: focalFromFov(Math.max(w, h), S.fov), angle: 0, W, H };
  }
  const v = $('#video'), vw = v.videoWidth || W, vh = v.videoHeight || H, s = Math.max(W / vw, H / vh);
  return { w: W, h: H, ox: 0, oy: 0, f: focalFromFov(Math.max(vw, vh) * s, S.fov), angle: screenAngle(), W, H };
}
S.camera = () => camera(); // pour les tests navigateur
function deviceR() { return S.frozen ? S.frozenR : (S.src === 'photo' ? S.Rphoto : S.Rrel); }

// --- État du suivi -----------------------------------------------------------
function trackingState(now) {
  if (S.src === 'camera') {
    if (!S.Rrel || now - S.lastOri > 1500) return { k: 'lost', why: 'חיישן הכיוון לא עונה' };
    if (S.calibrated && screenAngle() !== S.calAngle) return { k: 'lost', why: 'הטלפון סובב לרוחב או לאורך מאז הכיול' };
    if (S.calibrated && S.calPos && S.gps && azEl({ ...S.calPos, h: 0 }, { ...S.gps, h: 0 }).dist > 25) return { k: 'lost', why: 'זזתם יותר מ־25 מ׳ מאז הכיול' };
  }
  if (!S.calibrated) return { k: 'est' };
  return { k: 'cal' };
}
function hints(now) {
  const h = [];
  if (S.src === 'camera' && S.vpMode !== 'gps' && S.gps && S.vp) {
    const d = azEl({ lat: S.vp.lat, lon: S.vp.lon, h: 0 }, { ...S.gps, h: 0 }).dist;
    if (d > 150) h.push(`אתם במרחק ${d > 2000 ? (d / 1000).toFixed(1) + ' ק״מ' : Math.round(d) + ' מ׳'} מ«${S.vp.name.he}». השמות מחושבים לנקודת התצפית, לא למקום שבו אתם עומדים.`);
  }
  if (S.calibrated && S.src === 'camera' && now - S.calAt > 10 * 60 * 1000) h.push('עברו יותר מ־10 דקות מהכיול. כדאי לכייל שוב (🎯).');
  if (S.calibrated && S.src === 'camera' && S.heading != null && !S.frozen) {
    const diff = Math.abs(wrap(yawFromHeading(S.Rrel, S.heading) - S.corr.yaw));
    S.disagree = diff > 25 ? (S.disagree || now) : 0;
    if (S.disagree && now - S.disagree > 3000) h.push(`המצפן והכיול לא מסכימים (${Math.round(diff)}°). אם השמות זזו מהמבנים, כיילו שוב.`);
  }
  return h;
}
function banner(t) { const b = $('#banner'); b.textContent = t; b.hidden = !t; }

// --- Boucle d'affichage ----------------------------------------------------------
const ctx = $('#lines').getContext('2d');
function frame(now) {
  if (!S.running) return;
  requestAnimationFrame(frame);
  S.frames.push(now); if (S.frames.length > 90) S.frames.shift();
  const st = trackingState(now);
  // Avant calibration : la boussole donne le lacet (lissé). Après : le gyroscope seul.
  if (S.src === 'camera' && !S.calibrated && S.Rrel && S.heading != null && !S.frozen) {
    const y = yawFromHeading(S.Rrel, S.heading);
    S.yawSmooth = S.yawSmooth == null ? y : S.yawSmooth + wrap(y - S.yawSmooth) * 0.08;
    S.corr.yaw = S.yawSmooth;
  }
  const chip = $('#state');
  chip.className = 'chip ' + st.k;
  chip.textContent = st.k === 'lost' ? '⚠️ הכיוון אבד' : st.k === 'est' ? (S.src === 'camera' && S.heading == null ? '≈ אין מצפן — כיילו 🎯' : '≈ משוער — כיילו 🎯') : '✔ מכויל';
  const hs = hints(now);
  if (!S.cal) banner(st.k === 'lost' ? `הכיוון אבד: ${st.why}. לחצו 🎯 לכיול מחדש.` : hs[0] || '');
  draw(now, st);
  if (!$('#stats').hidden) showStats(now);
}

function visibleTargets() {
  const f = S.filters, g = S.guide[S.vp && S.vp.id];
  return S.targets.filter(t => f.cats.includes(t.cat) && f.periods.includes(t.period || 'none') && (!g || g.includes(t.id)) && mark(t.id) !== 'no');
}
function mark(id) { return (S.marks[S.vp && S.vp.id] || {})[id]; }
function status(t, st) {
  if (mark(t.id) === 'yes') return 'ok';
  if (t.terrain === 'blocked') return 'doubt';
  if (st.k === 'cal' && !t.eleGuess) return 'cal';
  return 'est';
}

function draw(now, st) {
  const R = deviceR(), cam = camera(), cv = $('#lines'), dpr = devicePixelRatio || 1;
  if (cv.width !== Math.round(cam.W * dpr) || cv.height !== Math.round(cam.H * dpr)) { cv.width = Math.round(cam.W * dpr); cv.height = Math.round(cam.H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cam.W, cam.H);
  const box = $('#labels');
  if (!R || st.k === 'lost') { box.innerHTML = ''; $('#edgeL').textContent = $('#edgeR').textContent = ''; S.layout = []; return; }
  const Rc = cameraMatrix(R, S.corr, cam.angle);
  const camAz = azElFromDir(unproject(Rc, cam.w / 2, cam.h / 2, cam)).az;
  let left = 0, right = 0; const items = [];
  for (const t of visibleTargets()) {
    const p = project(Rc, t.dir, cam);
    const inView = p && p.x >= 0 && p.x <= cam.w && p.y >= -cam.h * 0.2 && p.y <= cam.h * 1.2;
    if (!inView) { (wrap(t.az - camAz) < 0 ? left++ : right++); delete S.smooth[t.id]; continue; }
    const sm = S.smooth[t.id], k = 0.45, x = p.x + cam.ox, y = p.y + cam.oy;
    const s = (!sm || Math.hypot(sm.x - x, sm.y - y) > 160 || S.frozen) ? { x, y } : { x: sm.x + (x - sm.x) * k, y: sm.y + (y - sm.y) * k };
    S.smooth[t.id] = s;
    const stt = status(t, st), sz = labelSize(t, stt);
    items.push({ id: t.id, t, st: stt, x: s.x, y: s.y, w: sz.w, h: sz.h, prio: { ok: 40, cal: 30, doubt: 20, est: 10 }[stt] - t.dist / 1000 });
  }
  $('#edgeL').textContent = left ? '◀ ' + left : ''; $('#edgeR').textContent = right ? right + ' ▶' : '';
  const placed = layoutLabels(items, { max: S.filters.max, top: 64, width: cam.W });
  const byId = new Map(items.map(i => [i.id, i]));
  // éléments DOM réutilisés
  const keep = new Set(placed.map(p => p.id));
  [...box.children].forEach(el => { if (!keep.has(el.dataset.id)) el.remove(); });
  for (const p of placed) {
    const it = byId.get(p.id);
    let el = box.querySelector(`[data-id="${CSS.escape(p.id)}"]`);
    if (!el) { el = document.createElement('button'); el.className = 'lab'; el.dataset.id = p.id; el.addEventListener('click', ev => { ev.stopPropagation(); openFiche(p.id); }); box.appendChild(el); }
    const html = labelHtml(it.t, it.st);
    if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html; }
    el.className = 'lab ' + it.st;
    el.style.transform = `translate(${Math.round(p.lx)}px,${Math.round(p.ly)}px)`;
    drawLeader(p.lx + p.w / 2, p.ly + p.h, it.x, it.y, it.st);
  }
  S.layout = placed.map(p => ({ id: p.id, x: byId.get(p.id).x, y: byId.get(p.id).y }));
  const top = items.sort((a, b) => b.prio - a.prio)[0];
  if (top) { S.jitter.push([now, top.id, top.x, top.y]); while (S.jitter.length && now - S.jitter[0][0] > 1000) S.jitter.shift(); }
}
const COLORS = { est: '#ffffff', cal: '#56b4e9', ok: '#f0e442', doubt: '#e69f00' };
function drawLeader(x1, y1, x2, y2, st) {
  ctx.save();
  ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.setLineDash(st === 'est' ? [10, 7] : st === 'doubt' ? [3, 6] : []);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.lineWidth = 2.5; ctx.strokeStyle = COLORS[st]; ctx.stroke();
  ctx.setLineDash([]);
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 13 * Math.cos(a - 0.4), y2 - 13 * Math.sin(a - 0.4)); ctx.lineTo(x2 - 13 * Math.cos(a + 0.4), y2 - 13 * Math.sin(a + 0.4)); ctx.closePath();
  ctx.fillStyle = COLORS[st]; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5; ctx.fill(); ctx.stroke();
  ctx.restore();
}
const km = d => d >= 1000 ? (d / 1000).toFixed(1) + ' ק״מ' : Math.round(d / 10) * 10 + ' מ׳';
function labelHtml(t, st) {
  const pre = st === 'ok' ? '✔ ' : st === 'est' ? '≈ ' : st === 'doubt' ? '⛰️? ' : '';
  return `${pre}${esc(t.name.he)}<small>${km(t.dist)}${st === 'doubt' ? ' · ייתכן שמוסתר' : t.eleGuess ? ' · גובה לא ידוע' : ''}</small>`;
}
function labelSize(t, st) {
  const key = t.id + st; if (S.sizes[key]) return S.sizes[key];
  const el = document.createElement('button'); el.className = 'lab ' + st; el.style.visibility = 'hidden'; el.innerHTML = labelHtml(t, st);
  $('#labels').appendChild(el); const s = { w: el.offsetWidth, h: el.offsetHeight }; el.remove();
  return (S.sizes[key] = s);
}

// --- Fiche d'un monument --------------------------------------------------------
function sheet(html) { const s = $('#sheet'); s.innerHTML = html; s.hidden = false; s.scrollTop = 0; }
function closeSheet() { $('#sheet').hidden = true; $('#sheet').innerHTML = ''; }
function openFiche(id) {
  if (S.cal) return;
  const t = S.targets.find(x => x.id === id); if (!t) return;
  const m = mark(id);
  const wp = t.wp && /^he:/.test(t.wp) ? 'https://he.wikipedia.org/wiki/' + encodeURIComponent(t.wp.slice(3).replace(/ /g, '_')) : null;
  sheet(`<h3>${esc(t.name.he)}</h3>
    <p class="meta">${esc(CATS[t.cat] || '')}${t.year ? ' · הוקם ב־' + t.year + ' (' + esc(PERIODS[t.period]) + ')' : ''}<br>
    ${km(t.dist)} מכאן, לכיוון ${windName(t.az)} (${Math.round(t.az)}°)</p>
    ${t.text ? `<p>${esc(t.text)}</p><p class="src">מקור: ${esc(t.textSrc)}</p>` : '<p class="meta">אין עדיין תיאור מאומת לאתר הזה.</p>'}
    <p class="src">📌 נקודת הסימון: ${esc(t.anchor)}. ${t.eleGuess ? 'גובה הקרקע לא ידוע: הגובה של החץ משוער.' : 'גובה הקרקע: ' + t.ele + ' מ׳ (' + esc(t.eleSrc) + '). גובה המבנה לא ידוע: החץ מצביע על הבסיס.'}
    ${t.terrain === 'blocked' ? ' ⛰️ לפי מודל הקרקע בלבד, הקרקע מסתירה את בסיס המבנה; ייתכן שרק החלק העליון שלו נראה.' : t.terrain === 'clear' ? ' לפי מודל הקרקע, הקרקע לא מסתירה אותו (מבנים לא נבדקו).' : ''}</p>
    <p class="meta">${m === 'yes' ? '✔ סימנתם שאתם רואים אותו מכאן.' : 'לא אושר שהאתר נראה מכאן.'}</p>
    <div class="row">
      <button class="pri" data-a="yes">✔ אני רואה אותו כאן</button>
      <button data-a="no">✖ לא נראה מכאן</button>
      <button data-a="say">🔊 הקראה</button>
      <a class="btn" href="map.html?f=${esc(t.layer)}#p=${encodeURIComponent(t.layer + ':' + t.id)}">🗺️ בכרטיס המפה</a>
      ${wp ? `<a class="btn" href="${esc(wp)}" target="_blank" rel="noopener">ויקיפדיה ↗</a>` : ''}
      <button data-a="close">סגירה</button>
    </div>`);
  $('#sheet').onclick = e => {
    const a = e.target.dataset.a; if (!a) return;
    if (a === 'close') return closeSheet();
    if (a === 'say') { const u = new SpeechSynthesisUtterance(t.name.he + '. ' + (t.text || '')); u.lang = 'he-IL'; speechSynthesis.cancel(); speechSynthesis.speak(u); return; }
    const vm = S.marks[S.vp.id] = S.marks[S.vp.id] || {};
    if (vm[id] === a) delete vm[id]; else vm[id] = a;
    store.set('marks', S.marks); S.sizes = {}; closeSheet();
  };
}

// --- Calibration -----------------------------------------------------------------
$('#bCal').addEventListener('click', openCalibration);
function openCalibration() {
  S.cal = { step: 'pick', pairs: [], purpose: 'cal' };
  S.calibrated = S.src === 'photo' ? S.calibrated : false;
  pickSheet('🎯 כיול', 'בחרו אתר שאתם מזהים בוודאות בנוף, רצוי רחוק ובולט (כיפה, מגדל).');
}
function pickSheet(title, text) {
  const used = new Set(S.cal.pairs.map(p => p.id));
  const list = S.targets.filter(t => !used.has(t.id) && mark(t.id) !== 'no').sort((a, b) => (a.terrain === 'blocked') - (b.terrain === 'blocked') || b.dist - a.dist);
  sheet(`<h3>${title}</h3><p>${text}</p>${list.map(t => `<button class="pick" data-id="${esc(t.id)}">${esc(t.name.he)} <span class="meta">· ${km(t.dist)} · ${windName(t.az)}${t.terrain === 'blocked' ? ' · ⛰️ ייתכן שמוסתר' : ''}</span></button>`).join('')}
    <div class="row"><button data-a="cancel">ביטול</button></div>`);
  $('#sheet').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'cancel') { S.cal = null; unfreeze(); closeSheet(); return; }
    S.cal.target = S.targets.find(t => t.id === b.dataset.id); aimSheet();
  };
}
function aimSheet() {
  const n = esc(S.cal.target.name.he);
  if (S.src === 'photo') { S.cal.step = 'tap'; sheet(`<p>הקישו על התמונה בדיוק על <b>${n}</b>.</p><div class="row"><button data-a="cancel">ביטול</button></div>`); }
  else { S.cal.step = 'aim'; $('#ar').classList.add('cal');
    sheet(`<p>כוונו את הצלב שבמרכז אל <b>${n}</b>, ואז לחצו «הקפאה». התמונה תיעצר כדי שתוכלו לגעת במקום המדויק.</p><div class="row"><button class="pri" data-a="freeze">📌 הקפאה</button><button data-a="cancel">ביטול</button></div>`); }
  $('#sheet').onclick = e => {
    const a = e.target.dataset.a;
    if (a === 'cancel') { S.cal = null; unfreeze(); closeSheet(); $('#ar').classList.remove('cal'); }
    if (a === 'freeze') { if (!S.Rrel) return; freeze(); S.cal.step = 'tap'; sheet(`<p>הקישו על המסך בדיוק על <b>${n}</b>.</p><div class="row"><button data-a="cancel">ביטול</button></div>`); }
  };
}
function freeze() { S.frozen = true; S.frozenR = (S.src === 'photo' ? S.Rphoto : S.Rrel).slice(); if (S.src === 'camera') $('#video').pause(); }
function unfreeze() { if (S.src === 'photo') return; S.frozen = false; $('#video').play().catch(() => {}); $('#bPause').classList.remove('on'); }

// Un clic sur un bouton de la feuille la remplace : il ne doit jamais compter comme « toucher le monument ».
$('#sheet').addEventListener('click', e => e.stopPropagation());
$('#ar').addEventListener('click', e => {
  if (!S.cal || S.cal.step !== 'tap' || !e.target.isConnected || e.target.closest('#sheet,#bar,.lab')) return;
  const cam = camera(), px = e.clientX - cam.ox, py = e.clientY - cam.oy, t = S.cal.target, R = S.frozen ? S.frozenR : deviceR();
  if (S.cal.purpose === 'check') {
    const Rc = cameraMatrix(R, S.corr, cam.angle), err = angleBetween(unproject(Rc, px, py, cam), t.dir), p = project(Rc, t.dir, cam);
    const rec = { name: t.name.he, dist: Math.round(t.dist), deg: +err.toFixed(2), px: p ? Math.round(Math.hypot(p.x - px, p.y - py)) : null };
    S.checks.push(rec); S.cal = null; $('#ar').classList.remove('cal');
    return doneSheet(`🧪 בדיקה על ${esc(t.name.he)}: הסטייה היא <b>${rec.deg}°</b>${rec.px != null ? ' (' + rec.px + ' פיקסלים)' : ''}, במרחק ${km(t.dist)}.`);
  }
  S.cal.pairs.push({ id: t.id, px, py, dir: t.dir, R: R.slice() });
  const two = S.cal.pairs.length >= 2;
  const keys = two ? (S.src === 'photo' ? ['yaw', 'pitch', 'roll', 'f'] : ['yaw', 'pitch', 'f']) : ['yaw', 'pitch'];
  const r = calibrate(R, cam, S.corr, S.cal.pairs, keys);
  S.corr = r.corr; S.calRms = r.rmsPx;
  if (two) { S.fov = +fovFromFocal(S.src === 'photo' ? Math.max(cam.w, cam.h) : maxVideoSide(cam), r.f).toFixed(1); S.fovSrc = 'cal'; store.set('fov', S.fov); }
  S.calibrated = true; S.calAt = performance.now(); S.calAngle = screenAngle(); S.calPos = S.gps ? { ...S.gps } : null; S.yawSmooth = null; S.smooth = {};
  $('#ar').classList.remove('cal');
  const names = S.cal.pairs.map(p => S.targets.find(t => t.id === p.id).name.he).join(' ו־');
  S.cal.step = 'done';
  doneSheet(`✔ מכויל לפי ${esc(names)}.${two ? ` זווית העדשה: ${S.fov}°. שגיאה שנותרה: ${r.rmsPx.toFixed(1)} פיקסלים.` : ''}`, !two);
});
function maxVideoSide(cam) { const v = $('#video'), s = Math.max(cam.W / (v.videoWidth || cam.W), cam.H / (v.videoHeight || cam.H)); return Math.max(v.videoWidth || cam.W, v.videoHeight || cam.H) * s; }
function doneSheet(text, offerSecond) {
  sheet(`<p>${text}</p><div class="row">
    ${offerSecond ? '<button data-a="second">➕ אתר שני (מדויק יותר, מתקן גם את זווית העדשה)</button>' : ''}
    <button data-a="check">🧪 בדיקת דיוק על אתר אחר</button>
    <button class="pri" data-a="end">סיום ▶</button></div>`);
  $('#sheet').onclick = e => {
    const a = e.target.dataset.a; if (!a) return;
    if (a === 'end') { S.cal = null; unfreeze(); closeSheet(); }
    if (a === 'second') { unfreeze(); S.cal.step = 'pick'; pickSheet('➕ אתר שני', 'בחרו אתר נוסף, רחוק ככל האפשר מהראשון על המסך.'); }
    if (a === 'check') { unfreeze(); S.cal = { step: 'pick', pairs: [], purpose: 'check' }; pickSheet('🧪 בדיקת דיוק', 'בחרו אתר שלא שימש לכיול. תגעו במקום שבו הוא באמת נמצא, ונמדוד כמה החץ טועה.'); }
  };
}

// --- Pause, capture, filtres, mesures ----------------------------------------------
$('#bPause').addEventListener('click', () => { if (S.src === 'photo' || S.cal) return; if (S.frozen) unfreeze(); else if (S.Rrel) { freeze(); $('#bPause').classList.add('on'); } });

$('#bShot').addEventListener('click', () => {
  const cam = camera(), dpr = devicePixelRatio || 1, c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = Math.round(cam.W * dpr); c.height = Math.round(cam.H * dpr); g.scale(dpr, dpr);
  g.fillStyle = '#000'; g.fillRect(0, 0, cam.W, cam.H);
  if (S.src === 'photo') g.drawImage($('#photo'), cam.ox, cam.oy, cam.w, cam.h);
  else { const v = $('#video'), s = Math.max(cam.W / v.videoWidth, cam.H / v.videoHeight); g.drawImage(v, (cam.W - v.videoWidth * s) / 2, (cam.H - v.videoHeight * s) / 2, v.videoWidth * s, v.videoHeight * s); }
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage($('#lines'), 0, 0); g.scale(dpr, dpr);
  g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const el of $('#labels').children) {
    const r = el.getBoundingClientRect(), t = S.targets.find(x => x.id === el.dataset.id);
    g.fillStyle = 'rgba(0,0,0,.75)'; g.strokeStyle = COLORS[[...el.classList].find(k => COLORS[k]) || 'est']; g.lineWidth = 2.5;
    g.beginPath(); g.roundRect(r.left, r.top, r.width, r.height, 10); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.font = '800 15px system-ui, sans-serif'; g.fillText(t.name.he, r.left + r.width / 2, r.top + r.height * 0.38);
    g.font = '600 11px system-ui, sans-serif'; g.fillText(km(t.dist), r.left + r.width / 2, r.top + r.height * 0.75);
  }
  g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, cam.H - 26, cam.W, 26); g.fillStyle = '#fff'; g.font = '600 12px system-ui, sans-serif';
  g.fillText(`פנורמה חיה · ניסוי · ${S.vp.name.he} · ${S.calibrated ? 'מכויל' : 'משוער, לא מכויל'}`, cam.W / 2, cam.H - 13);
  c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'panorama-' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
});

$('#bFilter').addEventListener('click', () => {
  if (S.cal) return;
  const f = S.filters, vid = S.vp.id, g = S.guide[vid];
  const presentCats = [...new Set(S.targets.map(t => t.cat))], presentPer = [...new Set(S.targets.map(t => t.period || 'none'))];
  sheet(`<h3>☰ סינון</h3>
    <p><b>סוג</b><br>${presentCats.map(c => `<label><input type="checkbox" data-cat="${c}" ${f.cats.includes(c) ? 'checked' : ''}>${CATS[c]}</label>`).join('')}</p>
    <p><b>תקופת הבנייה</b> <span class="src">(לפי ויקיפדיה, כשיש)</span><br>${Object.keys(PERIODS).filter(p => presentPer.includes(p)).map(p => `<label><input type="checkbox" data-per="${p}" ${f.periods.includes(p) ? 'checked' : ''}>${PERIODS[p]}</label>`).join('')}</p>
    <p><b>מספר שמות מרבי על המסך: <span id="mx">${f.max}</span></b><br><input type="range" min="3" max="12" value="${f.max}" data-max style="width:100%"></p>
    <h3>🧭 מצב מדריך</h3><p class="meta">בחרו אילו אתרים להראות לקבוצה מהנקודה הזאת.</p>
    ${S.targets.map(t => `<label><input type="checkbox" data-g="${esc(t.id)}" ${!g || g.includes(t.id) ? 'checked' : ''}>${esc(t.name.he)}</label>`).join('')}
    <div class="row"><button data-a="all">הכול</button><button data-a="none">כלום</button><button data-a="unhide">להחזיר אתרים שסימנתי «לא נראה»</button><button data-a="copy">📋 העתקת המדדים</button><button class="pri" data-a="close">סגירה</button></div>`);
  const s = $('#sheet');
  s.onchange = e => {
    const el = e.target;
    if (el.dataset.cat) f.cats = el.checked ? [...f.cats, el.dataset.cat] : f.cats.filter(c => c !== el.dataset.cat);
    if (el.dataset.per) f.periods = el.checked ? [...f.periods, el.dataset.per] : f.periods.filter(c => c !== el.dataset.per);
    if (el.dataset.g) { const sel = [...s.querySelectorAll('[data-g]')].filter(x => x.checked).map(x => x.dataset.g); S.guide[vid] = sel.length === S.targets.length ? null : sel; store.set('guide', S.guide); }
    store.set('filters', f);
  };
  s.oninput = e => { if (e.target.dataset.max != null) { f.max = +e.target.value; $('#mx').textContent = f.max; store.set('filters', f); } };
  s.onclick = e => {
    const a = e.target.dataset.a; if (!a) return;
    if (a === 'close') closeSheet();
    if (a === 'all' || a === 'none') { S.guide[vid] = a === 'all' ? null : []; store.set('guide', S.guide); s.querySelectorAll('[data-g]').forEach(x => { x.checked = a === 'all'; }); }
    if (a === 'unhide') { const vm = S.marks[vid] || {}; Object.keys(vm).forEach(k => { if (vm[k] === 'no') delete vm[k]; }); store.set('marks', S.marks); }
    if (a === 'copy') { const txt = JSON.stringify(metrics(performance.now()), null, 1); (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { e.target.textContent = '✔ הועתק'; }, () => { e.target.textContent = 'ההעתקה נכשלה'; }); }
  };
});

$('#bStats').addEventListener('click', () => { const s = $('#stats'); s.hidden = !s.hidden; $('#bStats').classList.toggle('on', !s.hidden); });
function metrics(now) {
  const span = (a) => a.length > 1 ? (a.length - 1) / ((a[a.length - 1] - a[0]) / 1000) : 0;
  const j = S.jitter.filter(x => x[1] === (S.jitter[S.jitter.length - 1] || [])[1]);
  const sd = arr => { const m = arr.reduce((s, x) => s + x, 0) / arr.length; return Math.sqrt(arr.reduce((s, x) => s + (x - m) ** 2, 0) / arr.length); };
  return {
    fps: +span(S.frames).toFixed(0), sensorHz: +span(S.oriTimes).toFixed(0),
    latencyMs: S.src === 'camera' && S.lastOri ? +(now - S.lastOri).toFixed(0) : null,
    jitterPx: j.length > 5 ? +Math.hypot(sd(j.map(x => x[2])), sd(j.map(x => x[3]))).toFixed(1) : null,
    heading: S.heading != null ? Math.round(S.heading) : null, headingAcc: S.headingAcc ?? null, gpsAcc: S.gpsAcc != null ? Math.round(S.gpsAcc) : null,
    fov: S.fov, fovSrc: S.fovSrc, calibrated: S.calibrated, calRmsPx: S.calRms != null ? +S.calRms.toFixed(1) : null, checks: S.checks,
    viewpoint: S.vp && S.vp.name.he, source: S.src, ua: navigator.userAgent,
  };
}
function showStats(now) {
  const m = metrics(now);
  $('#stats').textContent = [
    `קצב תצוגה: ${m.fps} בשנייה`, `חיישן כיוון: ${m.sensorHz} בשנייה`, `זמן מאז נתון החיישן האחרון: ${m.latencyMs ?? '—'} מ״ש`,
    `רעד התווית הראשית (שנייה אחרונה): ${m.jitterPx ?? '—'} פיקסלים`, `מצפן: ${m.heading ?? '—'}°${m.headingAcc != null ? ' ± ' + m.headingAcc + '°' : ''}`,
    `דיוק GPS: ${m.gpsAcc != null ? '± ' + m.gpsAcc + ' מ׳' : '—'}`, `זווית העדשה: ${m.fov}° (${m.fovSrc === 'cal' ? 'מכויל' : 'ברירת מחדל'})`,
    `שגיאת כיול: ${m.calRmsPx ?? '—'} פיקסלים`, `בדיקות דיוק: ${m.checks.length ? m.checks.map(c => c.deg + '° (' + km(c.dist) + ')').join(', ') : '—'}`,
  ].join('\n');
  $('#stats').style.direction = 'rtl'; $('#stats').style.textAlign = 'right';
}

load().catch(() => { $('#startMsg').textContent = 'לא הצלחנו לטעון את נתוני האתרים.'; });
