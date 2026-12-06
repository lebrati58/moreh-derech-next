// « 🫘 טיול בארץ » — interface. Deux modes :
//  • 📱 un seul téléphone qu'on se passe ;
//  • 🌐 chacun sur son téléphone : un hôte ouvre un חדר (code à 5 chiffres, QR, lien), les autres le rejoignent.
//    L'hôte tient la partie (tirages, questions, points) et envoie l'état à tous ; les autres envoient leurs actions.
//    Transport : MDCampusNet (Supabase Realtime Broadcast, sans table ni SQL ; ?net=local pour tester entre onglets).
// Logique pure : tiyul-core.js.
(function () {
  'use strict';
  var T = window.MDTiyul, C = window.MDCampus;
  var SAVE = 'mdTiyul.v1', SETUP = 'mdTiyul.setup', ROOMK = 'mdTiyul.room', UIDK = 'mdTiyul.uid';
  var AVS = ['🦁', '🐪', '🦅', '🐐', '🦊', '🐢', '🐬', '🦉', '🦌', '🐝', '🦜', '🐆'];
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  function clean(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, 16); }
  function show(id) {
    ['setup', 'lobby', 'game', 'over'].forEach(function (s) { $(s).hidden = s !== id; });
    $('menuBtn').hidden = id !== 'game'; window.scrollTo(0, 0);
  }

  // ---------- banque ----------
  var BY = null;
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); }).catch(function () { return null; }); }
  var bankP = Promise.all([get('campus/lessons.json'), get('guided-quiz.json'), get('architecture/data.json'), get('siyurim-catalog.json')]).then(function (r) {
    BY = T.splitBank(C.buildBank({ lessons: r[0], tours: r[1], arch: r[2], catalog: r[3] }));
    var ok = T.CATS.every(function (c) { return BY[c.id].length > 0; });
    $('startBtn').disabled = !ok;
    $('startBtn').textContent = ok ? '🎲 יוצאים לטיול!' : 'לא הצלחנו לטעון את השאלות';
    if (!ok) $('setupErr').textContent = 'בדקו את החיבור לאינטרנט ונסו לרענן את הדף.';
    return ok;
  });

  // =====================================================================
  // הגדרות
  var setup = load(SETUP) || { players: [{ name: '', avatar: '🦁' }, { name: '', avatar: '🐪' }], length: 'medium', level: 'mixed', timer: false };
  setup.mode = setup.mode || 'local'; setup.me = setup.me || { name: '', avatar: AVS[Math.floor(Math.random() * AVS.length)] };
  var ME = load(UIDK); if (!ME) { ME = 'u' + Math.random().toString(36).slice(2, 10); store(UIDK, ME); }
  function drawPlayers() {
    $('playersList').innerHTML = setup.players.map(function (p, i) {
      return '<div class="prow"><button type="button" class="av" data-i="' + i + '" aria-label="להחליף סמל">' + p.avatar + '</button>' +
        '<input type="text" maxlength="16" data-i="' + i + '" placeholder="שם השחקן ' + (i + 1) + '" value="' + esc(p.name) + '">' +
        (setup.players.length > 2 ? '<button type="button" class="rm" data-i="' + i + '" aria-label="להסיר">✕</button>' : '') + '</div>';
    }).join('');
    $('addPlayer').hidden = setup.players.length >= 6;
  }
  $('playersList').addEventListener('input', function (e) { var i = e.target.dataset.i; if (i != null) { setup.players[i].name = e.target.value; store(SETUP, setup); } });
  $('playersList').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var i = +b.dataset.i;
    if (b.classList.contains('av')) {
      var used = setup.players.map(function (p) { return p.avatar; }), k = AVS.indexOf(setup.players[i].avatar);
      for (var n = 1; n <= AVS.length; n++) { var a = AVS[(k + n) % AVS.length]; if (used.indexOf(a) < 0) { setup.players[i].avatar = a; break; } }
    } else if (b.classList.contains('rm')) setup.players.splice(i, 1);
    store(SETUP, setup); drawPlayers();
  });
  $('addPlayer').addEventListener('click', function () {
    var used = setup.players.map(function (p) { return p.avatar; });
    setup.players.push({ name: '', avatar: AVS.filter(function (a) { return used.indexOf(a) < 0; })[0] });
    store(SETUP, setup); drawPlayers();
    var ins = $('playersList').querySelectorAll('input'); ins[ins.length - 1].focus();
  });
  $('lenSeg').innerHTML = Object.keys(T.LENGTHS).map(function (k) {
    var L = T.LENGTHS[k]; return '<button type="button" data-v="' + k + '">' + L.he + '<small>' + L.beans + ' 🫘 · ' + L.stars + ' ⭐ · ' + L.about + '</small></button>';
  }).join('');
  function segs() {
    [['lenSeg', 'length'], ['lvlSeg', 'level'], ['modeSeg', 'mode']].forEach(function (x) {
      $(x[0]).querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === setup[x[1]] ? 'true' : 'false'); });
    });
    $('timerChk').checked = !!setup.timer;
    var online = setup.mode === 'online';
    $('localBox').hidden = online; $('onlineBox').hidden = !online; $('startBtn').hidden = online;
    $('meAv').textContent = setup.me.avatar; $('meName').value = setup.me.name;
  }
  [['lenSeg', 'length'], ['lvlSeg', 'level'], ['modeSeg', 'mode']].forEach(function (x) {
    $(x[0]).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; setup[x[1]] = b.dataset.v; store(SETUP, setup); segs(); });
  });
  $('timerChk').addEventListener('change', function () { setup.timer = this.checked; store(SETUP, setup); });
  $('meName').addEventListener('input', function () { setup.me.name = this.value; store(SETUP, setup); });
  $('meAv').addEventListener('click', function () { setup.me.avatar = AVS[(AVS.indexOf(setup.me.avatar) + 1) % AVS.length]; store(SETUP, setup); segs(); });
  $('pinIn').addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').slice(0, 5); });
  drawPlayers(); segs();
  $('heroLogo').innerHTML = pie({ avatar: '🫘', stars: { N: 1, A: 1, B: 1, S: 1, M: 1, R: 1 } }, 104, '#ffd878');

  $('startBtn').addEventListener('click', function () {
    if (setup.players.length < 2) { $('setupErr').textContent = 'צריך לפחות 2 שחקנים.'; return; }
    MODE = 'local'; IS_HOST = false; leaveNet();
    G = T.newGame({ players: setup.players.map(function (p, i) { return { name: p.name.trim() || ('שחקן ' + (i + 1)), avatar: p.avatar }; }),
      length: setup.length, level: setup.level, timer: setup.timer, seed: String(Date.now()) });
    store(ROOMK, null); save(); startBoard();
  });
  function needName() {
    if (clean(setup.me.name)) return true;
    $('setupErr').textContent = 'כתבו קודם את השם שלכם.'; $('meName').focus(); return false;
  }
  $('hostBtn').addEventListener('click', function () { if (needName()) openRoom(null, null); });
  $('joinBtn').addEventListener('click', function () {
    var pin = $('pinIn').value.trim();
    if (!/^\d{5}$/.test(pin)) { $('setupErr').textContent = 'קוד החדר הוא 5 ספרות.'; $('pinIn').focus(); return; }
    if (needName()) joinRoom(pin);
  });

  // reprise : partie sur ce téléphone, ou חדר en ligne
  var saved = load(SAVE), room = load(ROOMK), urlPin = (location.search.match(/[?&]room=(\d{5})/) || [])[1];
  if (urlPin) {
    setup.mode = 'online'; segs(); $('pinIn').value = urlPin;
    if (clean(setup.me.name)) joinRoom(urlPin); else { $('setupErr').textContent = 'כתבו את השם שלכם ולחצו על „להצטרף”.'; $('meName').focus(); }
  } else if (room && room.pin && !room.host) {
    $('resumeCard').hidden = false; $('resumeTxt').textContent = '🌐 חדר ' + room.pin;
    $('resumeBtn').onclick = function () { joinRoom(room.pin); };
  } else if (saved && saved.v === 1 && saved.phase !== 'over') {
    $('resumeCard').hidden = false;
    $('resumeTxt').textContent = (room && room.host ? '🌐 חדר ' + room.pin + ' · ' : '') + saved.players.map(function (p) { return p.avatar + ' ' + p.name + ' ' + p.beans + '🫘'; }).join(' · ');
    $('resumeBtn').onclick = function () {
      bankP.then(function () {
        var g = load(SAVE);
        if (room && room.host) return openRoom(room.pin, g);
        MODE = 'local'; G = g; if (G.phase === 'answered') T.next(G); startBoard();
      });
    };
  }
  $('dropBtn').addEventListener('click', function () { store(SAVE, null); store(ROOMK, null); $('resumeCard').hidden = true; });

  // =====================================================================
  // הלוח
  var G = null, W = 300, PTS = [], JP = null;
  var MODE = 'local', IS_HOST = false;
  function save() { if (MODE === 'local' || IS_HOST) store(SAVE, G); }
  function catColor(id) { return (T.CAT_BY_ID[id] || {}).color || '#888'; }
  function stationCat(s) { return s.kind === 'tour' ? 'T' : s.cat; }

  var PCOL = ['#ff6b6b', '#4dabf7', '#ffd43b', '#69db7c', '#da77f2', '#ffa94d'];
  function pcol(i) { return PCOL[i % PCOL.length]; }
  function P(lon, lat) { return T.project(lon, lat, W); }
  function f(n) { return (+n).toFixed(1); }

  // Camembert façon Trivial Pursuit : 6 parts, colorées quand le joueur a la ⭐ de la catégorie.
  function pie(p, size, ring) {
    var r = 20, c = 22, out = '';
    T.CATS.forEach(function (cat, k) {
      var a0 = (-90 + k * 60) * Math.PI / 180, a1 = (-30 + k * 60) * Math.PI / 180, has = p.stars[cat.id];
      out += '<path d="M' + c + ' ' + c + 'L' + f(c + r * Math.cos(a0)) + ' ' + f(c + r * Math.sin(a0)) + 'A' + r + ' ' + r + ' 0 0 1 ' + f(c + r * Math.cos(a1)) + ' ' + f(c + r * Math.sin(a1)) + 'Z" fill="' + (has ? cat.color : '#26315f') + '"' + (has ? '' : ' opacity=".9"') + '/>';
    });
    return '<svg class="pie" viewBox="0 0 44 44" width="' + size + '" height="' + size + '" aria-hidden="true"><circle cx="22" cy="22" r="21.5" fill="#0b1230" stroke="' + (ring || '#fff') + '" stroke-width="1.6"/>' + out +
      '<g stroke="#0b1230" stroke-width="1.3">' + [0, 1, 2, 3, 4, 5].map(function (k) { var a = (-90 + k * 60) * Math.PI / 180; return '<line x1="22" y1="22" x2="' + f(22 + 20 * Math.cos(a)) + '" y2="' + f(22 + 20 * Math.sin(a)) + '"/>'; }).join('') + '</g>' +
      '<circle cx="22" cy="22" r="9" fill="#fff"/><text x="22" y="26.5" text-anchor="middle" font-size="12">' + (p.avatar || '🫘') + '</text></svg>';
  }
  function starPath(cx, cy, R, r0) {
    var pts = []; for (var k = 0; k < 10; k++) { var a = (-90 + k * 36) * Math.PI / 180, rr = k % 2 ? r0 : R; pts.push(f(cx + rr * Math.cos(a)) + ',' + f(cy + rr * Math.sin(a))); }
    return pts.join(' ');
  }
  function dieFace(n) {
    var L = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n] || [];
    var h = ''; for (var k = 0; k < 9; k++) h += '<i' + (L.indexOf(k) >= 0 ? ' class="on"' : '') + '></i>';
    return '<span class="dice" aria-label="קובייה ' + n + '">' + h + '</span>';
  }

  function buildBoard() {
    var H = P(35, 31).H, pad = 6;
    PTS = T.STATIONS.map(function (s) { return P(s.lon, s.lat); });
    JP = P(T.JERUSALEM.lon, T.JERUSALEM.lat);
    var land = T.OUTLINE.map(function (c) { var p = P(c[0], c[1]); return f(p.x) + ',' + f(p.y); }).join(' ');
    var route = PTS.map(function (p) { return f(p.x) + ',' + f(p.y); }).join(' ') + ' ' + f(PTS[0].x) + ',' + f(PTS[0].y);
    var k = P(35.646, 32.8).x - P(35.586, 32.8).x, sc = P(35, 32).y - P(35, 33).y; // px par degré
    function lake(lon, lat, rlon, rlat, rot) { var c = P(lon, lat); return '<ellipse class="water" cx="' + f(c.x) + '" cy="' + f(c.y) + '" rx="' + f(rlon * k / 0.06) + '" ry="' + f(rlat * sc) + '"' + (rot ? ' transform="rotate(' + rot + ' ' + f(c.x) + ' ' + f(c.y) + ')"' : '') + '/>'; }
    function label(lon, lat, txt, cls, rot) { var c = P(lon, lat); return '<text class="' + cls + '" x="' + f(c.x) + '" y="' + f(c.y) + '" text-anchor="middle"' + (rot ? ' transform="rotate(' + rot + ' ' + f(c.x) + ' ' + f(c.y) + ')"' : '') + '>' + txt + '</text>'; }
    var svg = '<defs>' +
      '<linearGradient id="landG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0a0"/><stop offset=".28" stop-color="#dfe8b0"/><stop offset=".46" stop-color="#f1e2b4"/><stop offset=".7" stop-color="#ecc98c"/><stop offset="1" stop-color="#e3b273"/></linearGradient>' +
      '<radialGradient id="gloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#000" flood-opacity=".45"/></filter>' +
      '<filter id="tok" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1.4" stdDeviation="1" flood-color="#000" flood-opacity=".5"/></filter>' +
      '<pattern id="waves" width="26" height="14" patternUnits="userSpaceOnUse"><path d="M0 7q6.5-5 13 0t13 0" fill="none" stroke="#ffffff" stroke-opacity=".09" stroke-width="1.4"/></pattern>' +
      '</defs>' +
      '<rect x="-50" y="-50" width="' + (W + 100) + '" height="' + (H + 100) + '" fill="url(#waves)"/>' +
      '<polygon class="land" points="' + land + '" filter="url(#sh)"/>' +
      '<polygon class="landEdge" points="' + land + '"/>' +
      lake(35.585, 32.815, 0.05, 0.085) + lake(35.49, 31.5, 0.055, 0.27) +
      label(34.38, 32.35, 'הים התיכון', 'sea', -72) + label(35.585, 32.83, 'כנרת', 'lake') + label(35.49, 31.52, 'ים המלח', 'lake', -82) +
      label(34.62, 30.15, 'הנגב', 'region') +
      '<polyline class="road" points="' + route + '"/><polyline class="route" points="' + route + '"/>';
    T.STATIONS.forEach(function (s, i) { if (s.gate) svg += '<line class="spoke" x1="' + f(PTS[i].x) + '" y1="' + f(PTS[i].y) + '" x2="' + f(JP.x) + '" y2="' + f(JP.y) + '"/>'; });
    svg += '<g class="jer" data-to="J" filter="url(#tok)"><circle class="halo" cx="' + f(JP.x) + '" cy="' + f(JP.y) + '" r="15"/><circle cx="' + f(JP.x) + '" cy="' + f(JP.y) + '" r="12"/>' +
      '<circle cx="' + f(JP.x) + '" cy="' + f(JP.y) + '" r="12" fill="url(#gloss)"/><text x="' + f(JP.x) + '" y="' + f(JP.y + 4.5) + '" text-anchor="middle" font-size="13">🕍</text>' +
      '<text class="jlab" x="' + f(JP.x) + '" y="' + f(JP.y + 25) + '" text-anchor="middle" direction="ltr">ירושלים</text></g>';
    T.STATIONS.forEach(function (s, i) {
      var p = PTS[i], col = catColor(stationCat(s)), r = s.key ? 10 : 6.8, ic = s.kind === 'tour' ? '🧭' : s.kind === 'roll' ? '🎲' : s.gate ? '🚪' : '';
      var east = s.side ? s.side === 'e' : p.x > W * 0.55, ly = p.y + 3 + (s.dy || 0), tx = east ? p.x + r + 2 : p.x - r - 2;
      var shape = s.key
        ? '<polygon points="' + starPath(p.x, p.y, 11, 5.2) + '" fill="' + col + '" stroke="#ffe08a" stroke-width="1.8" stroke-linejoin="round"/><polygon points="' + starPath(p.x, p.y, 11, 5.2) + '" fill="url(#gloss)"/>'
        : '<circle cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + r + '" fill="' + col + '"/><circle cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + r + '" fill="url(#gloss)"/>';
      svg += '<g class="st' + (s.key ? ' key' : '') + '" data-to="' + i + '"><g class="tk" filter="url(#tok)">' + shape + '</g>' +
        (ic ? '<text class="ic" x="' + f(p.x) + '" y="' + f(p.y + 3) + '" text-anchor="middle">' + ic + '</text>' : '') +
        '<text class="nm" x="' + f(tx) + '" y="' + f(ly) + '" text-anchor="' + (east ? 'start' : 'end') + '" direction="ltr">' + esc(s.he) + '</text></g>';
    });
    svg += '<g id="pawns"></g><g id="fx"></g>';
    var b = $('board'); b.innerHTML = svg; setVB(fullVB());
  }
  // Remarque : direction="ltr" sur les étiquettes pour que text-anchor garde son sens géométrique (la page est en RTL).

  // Pions : des jetons de couleur, déplacés (pas recréés) pour que l'animation case par case soit fluide.
  var shownPos = {};
  function pawnXY(i, pos) {
    var same = 0, idx = 0;
    G.players.forEach(function (q, j) { var pj = shownPos[j] != null ? shownPos[j] : q.pos; if (pj === pos) { if (j < i) idx++; same++; } });
    var c = pos === 'J' ? JP : PTS[pos], off = same > 1 ? (idx - (same - 1) / 2) * 9 : 0;
    return { x: c.x + off, y: c.y - 13 - (same > 3 && idx >= 3 ? 9 : 0) };
  }
  function drawPawns() {
    var g = $('pawns'); if (!g) return;
    if (g.childNodes.length !== G.players.length) {
      g.innerHTML = G.players.map(function (p, i) {
        return '<g class="pawn" data-p="' + i + '" filter="url(#tok)"><g class="pin"><path d="M0 9L-4.2 3.2A8 8 0 1 1 4.2 3.2Z" fill="' + pcol(i) + '" stroke="#fff" stroke-width="1.6"/>' +
          '<circle cy="-2" r="5.6" fill="#fff"/><text y="1.6" text-anchor="middle" font-size="8.5">' + p.avatar + '</text></g></g>';
      }).join('');
    }
    var finalHere = G.phase === 'final-choose' || (G.q && G.q.final && G.phase !== 'over');
    G.players.forEach(function (p, i) { if (shownPos[i] == null) shownPos[i] = p.pos; if (finalHere && i === G.turn) shownPos[i] = 'J'; else if (!anim) shownPos[i] = p.pos; });
    G.players.forEach(function (p, i) {
      var el = g.querySelector('[data-p="' + i + '"]'), xy = pawnXY(i, shownPos[i]);
      el.style.transform = 'translate(' + f(xy.x) + 'px,' + f(xy.y) + 'px)';
      el.classList.toggle('now', i === G.turn);
    });
    var cur = g.querySelector('.now'); if (cur) g.appendChild(cur);
  }
  var anim = false, VB = null, HOP_MS = 620, PAUSE_MS = 170;
  function reduced() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  // Caméra : on zoome sur le pion pendant le trajet, puis on revient à la carte entière.
  function setVB(v) { VB = v; $('board').setAttribute('viewBox', f(v.x) + ' ' + f(v.y) + ' ' + f(v.w) + ' ' + f(v.h)); }
  function fullVB() { var H = P(35, 31).H, pad = 6; return { x: -pad, y: -30, w: W + 2 * pad, h: H + 30 + 34 }; } // marge haut/bas : le pion reste visible sous le bandeau et au-dessus du panneau du tour
  function camTo(target, ms, done) {
    var from = VB || fullVB(), t0 = performance.now();
    (function fr(now) {
      var t = Math.min(1, (now - t0) / ms), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setVB({ x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, w: from.w + (target.w - from.w) * e, h: from.h + (target.h - from.h) * e });
      if (t < 1) requestAnimationFrame(fr); else if (done) done();
    })(t0);
  }
  function zoomAround(c, k) { var full = fullVB(), w = full.w * k, h = full.h * k; return { x: Math.max(full.x, Math.min(full.x + full.w - w, c.x - w / 2)), y: Math.max(full.y, Math.min(full.y + full.h - h, c.y - h / 2)), w: w, h: h }; }
  function ptOf(pos) { return pos === 'J' ? JP : PTS[pos]; }
  // Le pion glisse de ville en ville en sautant, la caméra le suit, chaque ville traversée s'allume avec son numéro.
  function hop(i, path, done) {
    var el = $('pawns').querySelector('[data-p="' + i + '"]');
    if (!el || !path.length || reduced()) { anim = true; shownPos[i] = path[path.length - 1]; anim = false; drawPawns(); return done && done(); }
    anim = true; el.classList.add('moving'); el.style.transition = 'none'; $('pawns').appendChild(el);
    var k = 0, start = pawnXY(i, shownPos[i]);
    function follow(xy) { var z = zoomAround({ x: xy.x, y: xy.y + 13 }, 0.5); setVB({ x: VB.x + (z.x - VB.x) * 0.12, y: VB.y + (z.y - VB.y) * 0.12, w: z.w, h: z.h }); }
    camTo(zoomAround({ x: start.x, y: start.y + 13 }, 0.5), 450, next);
    function next() {
      if (k >= path.length) {
        el.classList.remove('moving'); el.style.transition = ''; anim = false; drawPawns();
        return setTimeout(function () { camTo(fullVB(), 550, function () { if (done) done(); }); }, 450);
      }
      var to = path[k], a = pawnXY(i, shownPos[i]), last = k === path.length - 1;
      shownPos[i] = to; var b = pawnXY(i, to), t0 = performance.now(), dist = Math.hypot(b.x - a.x, b.y - a.y), ms = Math.max(HOP_MS, Math.min(1100, dist * 9));
      if (!last) { b = { x: ptOf(to).x, y: ptOf(to).y - 13 }; }
      (function fr(now) {
        var t = Math.min(1, (now - t0) / ms), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        var x = a.x + (b.x - a.x) * e, y = a.y + (b.y - a.y) * e - Math.sin(Math.PI * t) * Math.min(18, 6 + dist * 0.25);
        el.style.transform = 'translate(' + f(x) + 'px,' + f(y) + 'px) scale(' + f(1.45 + Math.sin(Math.PI * t) * 0.15) + ')';
        follow({ x: x, y: y });
        if (t < 1) return requestAnimationFrame(fr);
        k++; arrive(to, k, last);
        setTimeout(next, last ? 250 : PAUSE_MS);
      })(t0);
    }
  }
  // Effet d'arrivée sur une ville : cercle qui s'élargit + numéro du pas + nom de la ville.
  function arrive(pos, n, last) {
    var c = ptOf(pos), fx = $('fx'); if (!c || !fx) return;
    var ns = 'http://www.w3.org/2000/svg', ring = document.createElementNS(ns, 'circle');
    ring.setAttribute('cx', f(c.x)); ring.setAttribute('cy', f(c.y)); ring.setAttribute('r', '7'); ring.setAttribute('class', 'ripple' + (last ? ' last' : ''));
    fx.appendChild(ring); setTimeout(function () { ring.remove(); }, 900);
    var g = document.createElementNS(ns, 'g'); g.setAttribute('class', 'stepn');
    g.innerHTML = '<circle cx="' + f(c.x + 9) + '" cy="' + f(c.y + 9) + '" r="5.5"/><text x="' + f(c.x + 9) + '" y="' + f(c.y + 11.3) + '" text-anchor="middle">' + n + '</text>';
    fx.appendChild(g); setTimeout(function () { g.remove(); }, last ? 1300 : 900);
    var st = pos === 'J' ? null : T.STATIONS[pos]; toast((last ? '📍 ' : '🚌 ') + (st ? st.he : 'ירושלים'), last ? 1600 : 700);
  }
  function floatFx(txt, pos) {
    var c = pos === 'J' ? JP : PTS[pos]; if (!c) return;
    var t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('x', f(c.x)); t.setAttribute('y', f(c.y - 22)); t.setAttribute('text-anchor', 'middle'); t.setAttribute('class', 'float'); t.textContent = txt;
    $('fx').appendChild(t); setTimeout(function () { t.remove(); }, 1600);
  }
  function confetti(colors, n) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div'); box.className = 'confetti'; document.body.appendChild(box);
    for (var k = 0; k < (n || 70); k++) {
      var d = document.createElement('i');
      d.style.left = (Math.random() * 100) + 'vw'; d.style.background = colors[k % colors.length];
      d.style.animationDelay = (Math.random() * 0.5) + 's'; d.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      d.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); d.style.setProperty('--x', (Math.random() * 120 - 60) + 'px');
      box.appendChild(d);
    }
    setTimeout(function () { box.remove(); }, 3600);
  }
  function drawPlayersBar() {
    $('playersBar').innerHTML = G.players.map(function (p, i) {
      return '<div class="pchip' + (i === G.turn ? ' now' : '') + '" style="--pc:' + pcol(i) + '">' + pie(p, 40, pcol(i)) +
        '<span class="pn">' + esc(p.name) + '<b>' + p.beans + ' 🫘</b></span></div>';
    }).join('');
    var now = $('playersBar').querySelector('.now'); if (now && now.scrollIntoView) now.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }
  function drawLegend() {
    $('legend').innerHTML = T.CATS.concat([T.TOUR_CAT]).map(function (c) { return '<span><i style="background:' + c.color + '"></i>' + c.emoji + ' ' + esc(c.he) + '</span>'; }).join('') +
      '<span>⭐ תחנת מפתח</span><span>🎲 עוד הטלה</span><span>🚪 שער לירושלים</span>';
  }
  function toast(msg, ms) { var t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(function () { t.hidden = true; }, ms || 2200); }
  // =====================================================================
  // 🌐 réseau : חדר, salle d'attente, synchronisation
  var NET = null, PIN = null, LOBBY = [], beat = null, netState = 'offline';
  function leaveNet() { clearInterval(beat); if (NET) { try { NET.close(); } catch (e) {} } NET = null; PIN = null; $('netBadge').hidden = true; }
  function connectNet() {
    if (NET) { try { NET.close(); } catch (e) {} }
    NET = window.MDCampusNet.connect(PIN, {
      onMessage: onNet,
      onStatus: function (s) { netState = s; drawNet(); if (s === 'online') { if (IS_HOST) broadcast(); else hello(); } }
    });
    clearInterval(beat);
    beat = setInterval(function () { if (IS_HOST) broadcast(); else if (!G || G.phase === 'over') hello(); }, 2000);
  }
  function drawNet() {
    var b = $('netBadge'); b.hidden = MODE !== 'online';
    b.textContent = netState === 'online' ? '🟢 ' + PIN : '🟠 מתחבר…'; b.className = 'netb ' + (netState === 'online' ? 'on' : 'off');
  }
  function me() { return { uid: ME, name: clean(setup.me.name) || 'שחקן', avatar: setup.me.avatar }; }
  function hello() { if (NET) NET.send('ty:hello', me()); }
  function broadcast() {
    if (!NET || !IS_HOST) return;
    if (G) NET.send('ty:state', { g: T.view(G) });
    else NET.send('ty:lobby', { players: LOBBY, length: setup.length, level: setup.level });
  }
  function openRoom(pin, resumeG) {
    MODE = 'online'; IS_HOST = true; PIN = pin || String(10000 + Math.floor(Math.random() * 90000));
    LOBBY = [me()]; G = resumeG || null;
    if (G) G.players.forEach(function (p) { if (p.uid && !LOBBY.some(function (x) { return x.uid === p.uid; })) LOBBY.push({ uid: p.uid, name: p.name, avatar: p.avatar }); });
    store(ROOMK, { pin: PIN, host: true }); connectNet(); drawNet();
    if (G) { startBoard(); broadcast(); } else showLobby();
  }
  function joinRoom(pin) {
    MODE = 'online'; IS_HOST = false; PIN = pin; G = null; LOBBY = [];
    store(ROOMK, { pin: PIN, host: false }); connectNet(); drawNet(); showLobby(); hello();
  }
  function onNet(ev, p) {
    if (!p) return;
    if (IS_HOST) {
      if (ev === 'ty:hello' && p.uid) {
        var ex = LOBBY.filter(function (x) { return x.uid === p.uid; })[0];
        if (ex) { ex.name = clean(p.name) || ex.name; ex.avatar = p.avatar || ex.avatar; }
        else if (!G && LOBBY.length < 6) LOBBY.push({ uid: p.uid, name: clean(p.name) || 'שחקן', avatar: p.avatar || '🙂' });
        if (!G) drawLobby();
        broadcast();
      } else if (ev === 'ty:act' && G && p.act && T.allowed(G, p.uid, p.act, false)) {
        if (T.apply(G, BY, p.act)) { save(); broadcast(); render(); }
      }
      return;
    }
    if (ev === 'ty:lobby') {
      if (G && G.phase !== 'over') return;           // une partie est en cours sur ce téléphone
      G = null; LOBBY = p.players || []; setup.length = p.length; setup.level = p.level;
      if ($('lobby').hidden) showLobby(); else drawLobby();
    } else if (ev === 'ty:state' && p.g) {
      var first = !G || $('game').hidden;
      if (!first && p.g.seq === G.seq && p.g.phase === G.phase) return;
      if (first && p.g.phase === 'over') return;
      G = p.g;
      if (first) startBoard(); else render();
    }
  }
  function showLobby() { show('lobby'); drawLobby(); }
  function roomLink() { return location.origin + location.pathname + '?room=' + PIN; }
  function drawLobby() {
    $('pinBig').textContent = PIN;
    $('lobbySub').textContent = IS_HOST ? 'שלחו לחברים את הקוד, הקישור או ה־QR' : 'מחכים שמי שפתח את החדר יתחיל';
    try { if (window.qrcode && $('qr').dataset.pin !== PIN) { var q = window.qrcode(0, 'M'); q.addData(roomLink()); q.make(); $('qr').innerHTML = q.createSvgTag(4, 2); $('qr').dataset.pin = PIN; } } catch (e) {}
    var list = LOBBY.length ? LOBBY : [me()];
    $('lobbyList').innerHTML = list.map(function (p, i) {
      return '<div class="lrow"><span class="lav" style="--pc:' + pcol(i) + '">' + p.avatar + '</span><b>' + esc(p.name) + '</b>' +
        (i === 0 ? '<small>🏠 פתח/ה את החדר</small>' : '') + (p.uid === ME ? '<small>(אני)</small>' : '') + '</div>';
    }).join('');
    var L = T.LENGTHS[setup.length] || T.LENGTHS.medium;
    $('lobbyWait').textContent = 'משחק ' + L.he + ' (' + L.beans + ' 🫘 · ' + L.stars + ' ⭐) · ' + list.length + '/6 שחקנים' +
      (IS_HOST ? (list.length < 2 ? ' · מחכים לעוד שחקן אחד לפחות…' : '') : ' · ⏳ מחכים להתחלה…');
    $('lobbyStart').hidden = !IS_HOST; $('lobbyStart').disabled = LOBBY.length < 2;
  }
  $('lobbyStart').addEventListener('click', function () {
    bankP.then(function (ok) {
      if (!ok || LOBBY.length < 2) return;
      G = T.newGame({ players: LOBBY.map(function (p) { return { uid: p.uid, name: p.name, avatar: p.avatar }; }), length: setup.length, level: setup.level, timer: setup.timer, seed: String(Date.now()) + PIN });
      save(); startBoard(); broadcast();
    });
  });
  $('lobbyLeave').addEventListener('click', function () { leaveNet(); store(ROOMK, null); MODE = 'local'; IS_HOST = false; G = null; show('setup'); });
  $('copyBtn').addEventListener('click', function () {
    var l = roomLink(), b = this;
    (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(function () { b.textContent = '✅ הקישור הועתק'; }, function () { prompt('הקישור לחדר:', l); });
  });
  $('shareBtn').addEventListener('click', function () {
    var txt = 'בואו לשחק איתי בטיול בארץ 🫘 — קוד החדר: ' + PIN + '\n' + roomLink();
    if (navigator.share) navigator.share({ title: 'טיול בארץ', text: txt }).catch(function () {});
    else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
  });

  // =====================================================================
  // actions et affichage (les mêmes pour les deux modes)
  function mine() { return !!G && (MODE === 'local' || T.current(G).uid === ME); }
  function inGame() { return !!G && G.players.some(function (p) { return p.uid === ME; }); }
  function act(type, v) {
    var a = { type: type, v: v };
    if (MODE === 'local') { if (T.apply(G, BY, a)) { save(); render(); } return; }
    if (IS_HOST) { if (T.allowed(G, ME, a, true) && T.apply(G, BY, a)) { save(); broadcast(); render(); } return; }
    if (NET) NET.send('ty:act', { uid: ME, act: a });
  }

  var seenMove = 0, seenAns = 0, qOpen = null, pending = false, rollIv = null, lastTurnKey = '';
  function startBoard() {
    show('game'); shownPos = {}; buildBoard(); drawLegend();
    seenMove = G.lastMove ? G.lastMove.seq : 0; seenAns = G.phase === 'answered' && G.last ? G.last.seq - 1 : (G.last ? G.last.seq : 0); qOpen = null;
    $('qModal').hidden = true; $('mSkip').hidden = !IS_HOST; $('mEnd').hidden = MODE === 'online' && !IS_HOST;
    render();
  }
  function qKey() { return G.q ? G.q.id + ':' + (G.lastMove ? G.lastMove.seq : 0) + (G.q.final ? 'F' : '') : null; }
  function render() {
    if (!G) return;
    if (anim) { pending = true; return; }
    var lm = G.lastMove;
    if (lm && lm.seq > seenMove) {
      seenMove = lm.seq; closeQuestion(); drawPlayersBar(); markTargets(); renderTurn();
      return hop(lm.p, lm.path, function () {
        var end = lm.path[lm.path.length - 1];
        if (end !== 'J' && T.STATIONS[end].kind === 'roll') toast('🎲 ' + T.STATIONS[end].he + ': עוד הטלה!', 1800);
        pending = false; setTimeout(render, 150);
      });
    }
    drawPlayersBar(); drawPawns(); markTargets(); renderTurn();
    if (G.phase === 'question') { if (qOpen !== qKey()) openQuestion(); }
    else if ((G.phase === 'answered' || G.phase === 'over') && G.last && G.q) {
      if (qOpen !== qKey()) openQuestion();
      if (G.last.seq > seenAns) showResult();
    } else if (G.phase === 'over') { closeQuestion(); finish(); }
    else closeQuestion();
    var tk = G.turn + ':' + G.seq;
    if (MODE === 'online' && mine() && G.phase === 'roll' && lastTurnKey !== tk) { lastTurnKey = tk; toast('🎯 התור שלך!', 1800); try { navigator.vibrate && navigator.vibrate(120); } catch (e) {} }
  }

  function renderTurn() {
    clearInterval(rollIv);
    var p = T.current(G), body = '', can = T.canEnterJerusalem(G, p), my = mine(), who = esc(p.name);
    $('turnWho').innerHTML = pie(p, 34, pcol(G.turn)) + '<span>' + (my && MODE === 'online' ? 'התור שלך!' : 'התור של ' + who) + '</span>';
    $('turnGoal').textContent = can ? '🕍 אפשר לעלות לירושלים!' : 'יעד: ' + p.beans + '/' + G.goal.beans + ' 🫘 · ' + T.starCount(p) + '/' + G.goal.stars + ' ⭐';
    var wait = '<p class="waitline">⏳ ממתינים ל' + who + '…</p>';
    if (G.phase === 'roll') {
      body = my ? '<button class="btn roll" id="rollBtn" type="button">' + dieFace(5) + ' הטלת קובייה</button>' : wait;
    } else if (G.phase === 'move') {
      body = '<div class="rolled">' + dieFace(G.die) + '<b>יצא ' + G.die + '!' + (my ? ' לאן נוסעים?' : '') + '</b></div>' + (my ? '<div class="dests">' + G.moves.map(function (m) {
        if (m.to === 'J') return '<button type="button" data-to="J" style="background:#b8860b">🕍 ירושלים<small>שאלת הניצחון</small></button>';
        var s = T.STATIONS[m.to], c = T.CAT_BY_ID[stationCat(s)];
        var what = s.kind === 'roll' ? '🎲 עוד הטלה' : (s.key ? '⭐ ' : '') + c.emoji + ' ' + c.he;
        return '<button type="button" data-to="' + m.to + '" style="background:' + c.color + '">' + (m.dir > 0 ? '⬅ ' : '➡ ') + esc(s.he) + '<small>' + esc(what) + '</small></button>';
      }).join('') + '</div>' : wait);
    } else if (G.phase === 'final-choose') {
      var chooser = MODE === 'local' || (inGame() && !my);
      body = '<b>🕍 ' + who + ' בשערי ירושלים!</b><p class="sub">' + (chooser ? 'שאר השחקנים בוחרים את הנושא של שאלת הניצחון (שאלה קשה):' : 'השחקנים האחרים בוחרים עכשיו את הנושא של שאלת הניצחון…') + '</p>' +
        (chooser ? '<div class="catgrid">' + T.CATS.map(function (c) { return '<button type="button" data-cat="' + c.id + '" style="background:' + c.color + '">' + c.emoji + ' ' + esc(c.he) + '</button>'; }).join('') + '</div>' : '');
    }
    $('turnBody').innerHTML = body;
  }
  $('turnBody').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.id === 'rollBtn') return doRoll(b);
    if (b.dataset.to != null) { $('turnBody').querySelectorAll('button').forEach(function (x) { x.disabled = true; }); return act('move', b.dataset.to); }
    if (b.dataset.cat) { $('turnBody').querySelectorAll('button').forEach(function (x) { x.disabled = true; }); return act('final', b.dataset.cat); }
  });
  $('board').addEventListener('click', function (e) {
    var g = e.target.closest('[data-to]'); if (!g) return;
    if (g.classList.contains('target') && mine() && !anim) return act('move', g.dataset.to);
    var to = g.dataset.to; if (to === 'J') return toast('🕍 ירושלים — נכנסים דרך שער (🚪) עם מספיק 🫘 ו־⭐');
    var s = T.STATIONS[+to], c = T.CAT_BY_ID[stationCat(s)];
    toast(s.he + ' · ' + (s.kind === 'roll' ? '🎲 עוד הטלה' : (s.key ? '⭐ תחנת מפתח · ' : '') + c.emoji + ' ' + c.he) + (s.gate ? ' · 🚪 שער לירושלים' : ''));
  });
  function markTargets() {
    var targets = (G.phase === 'move' && G.moves && mine()) ? G.moves.map(function (m) { return String(m.to); }) : [];
    $('board').querySelectorAll('[data-to]').forEach(function (el) { el.classList.toggle('target', targets.indexOf(el.dataset.to) >= 0); });
  }
  function doRoll(btn) {
    btn.disabled = true; var k = 0;
    function spin() { var d = btn.querySelector('.dice'); if (!d) return; d.outerHTML = dieFace(1 + (k++ % 6)); var n = btn.querySelector('.dice'); if (n) n.classList.add('tumble'); }
    spin(); rollIv = setInterval(spin, 90);
    setTimeout(function () { if (MODE !== 'online' || IS_HOST) clearInterval(rollIv); act('roll'); }, 700);
  }

  // =====================================================================
  // שאלה
  var tmr = null;
  function closeQuestion() { if (!$('qModal').hidden) $('qModal').hidden = true; qOpen = null; clearInterval(tmr); }
  function openQuestion() {
    var q = G.q, p = T.current(G), c = T.CAT_BY_ID[q.cat], my = mine();
    qOpen = qKey();
    var where = q.final ? '🕍 ירושלים — שאלת הניצחון' : (q.key ? '⭐ ' : '') + T.STATIONS[q.station].he;
    $('qBox').style.setProperty('--cc', c.color);
    $('qCat').innerHTML = '<span class="qic">' + c.emoji + '</span><span class="qct">' + esc(c.he) + '<small>' + esc(where) + '</small></span><span class="qwho">' + pie(p, 34, pcol(G.turn)) + '</span>';
    $('qText').textContent = q.text;
    $('qWait').hidden = my || G.phase !== 'question'; $('qWait').textContent = '👀 ' + p.name + ' עונה עכשיו…';
    $('qOpts').innerHTML = q.options.map(function (o, i) { return '<button type="button" data-i="' + i + '"' + (my && G.phase === 'question' ? '' : ' disabled') + '><span class="lt">' + 'אבגד'.charAt(i) + '</span><span>' + esc(o) + '</span></button>'; }).join('');
    $('qRes').hidden = true; $('qModal').hidden = false;
    clearInterval(tmr); $('qTimer').hidden = !(G.timer && my && G.phase === 'question');
    if (G.timer && my && G.phase === 'question') {
      var left = 30, bar = $('qTimer').querySelector('i'); bar.style.transition = 'none'; bar.style.width = '100%';
      requestAnimationFrame(function () { bar.style.transition = ''; });
      tmr = setInterval(function () { left--; bar.style.width = (left / 30 * 100) + '%'; if (left <= 0) { clearInterval(tmr); pick(-1); } }, 1000);
    }
  }
  $('qOpts').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && !b.disabled) pick(+b.dataset.i); });
  function pick(i) {
    if (!mine() || G.phase !== 'question') return;
    clearInterval(tmr);
    $('qOpts').querySelectorAll('button').forEach(function (b, k) { b.disabled = true; if (k === i) b.classList.add('chosen'); });
    act('answer', i);
  }
  function showResult() {
    var q = G.q, res = G.last, p = T.current(G), i = res.choice, my = mine();
    seenAns = res.seq; $('qWait').hidden = true; $('qTimer').hidden = true; clearInterval(tmr);
    $('qOpts').querySelectorAll('button').forEach(function (b, k) { b.disabled = true; b.classList.remove('chosen'); if (k === res.correct) b.classList.add('ok'); else if (k === i) b.classList.add('bad'); });
    var head, name = MODE === 'online' && my ? '' : p.name + ': ';
    if (res.win) head = '🏆 נכון! ' + p.name + ' ניצח/ה!';
    else if (q.final) head = '❌ ' + name + 'לא הפעם. חוזרים לשער ' + T.STATIONS[p.pos].he + '.';
    else if (res.ok) head = '✅ ' + name + 'נכון! +' + res.gained + ' 🫘' + (res.star ? ' · ⭐ ' + T.CAT_BY_ID[res.star].he : '');
    else head = (i < 0 ? '⏱️ ' + name + 'נגמר הזמן' : '❌ ' + name + 'לא נכון');
    var src = /^https:\/\/(drive|docs)\.google\.com\//.test(q.sourceUrl || '') ? '<br><a href="' + esc(q.sourceUrl) + '" target="_blank" rel="noopener">📄 למסמך בדרייב</a>' : '';
    var nextP = G.players[(G.turn + 1) % G.players.length];
    var nextTxt = res.win ? '🏆 לתוצאות' : res.again ? '🎲 עוד תור ל' + p.name : '➡ התור של ' + nextP.name;
    var canNext = res.win || MODE === 'local' || my || IS_HOST;
    $('qRes').innerHTML = '<span class="big">' + esc(head) + '</span>' + (q.explanation ? esc(q.explanation) : '') + (q.label ? '<br><small>' + esc(q.label) + '</small>' : '') + src +
      (canNext ? '<button class="btn" id="qNext" type="button">' + esc(nextTxt) + '</button>' : '<p class="waitline">⏳ ' + esc(p.name) + ' ממשיך/ה…</p>');
    $('qRes').hidden = false; $('qRes').className = 'qres ' + (res.ok ? 'good' : 'nope');
    if ($('qNext') && my) $('qNext').focus();
    var at = q.final ? 'J' : p.pos;
    if (res.ok && !q.final) floatFx('+' + res.gained + ' 🫘', at);
    if (res.star) confetti([T.CAT_BY_ID[res.star].color, '#ffd878', '#ffffff'], 60);
    if (res.win) confetti(T.CATS.map(function (c) { return c.color; }).concat(['#ffd878']), 140);
  }
  $('qRes').addEventListener('click', function (e) {
    var b = e.target.closest('#qNext'); if (!b) return;
    if (G.phase === 'over') { closeQuestion(); return finish(); }
    b.disabled = true; act('next');
  });

  // =====================================================================
  // סוף
  function finish() {
    if (MODE === 'local' || IS_HOST) store(SAVE, null);
    var rk = T.ranking(G), w = G.winner ? G.players.filter(function (p) { return p.id === G.winner; })[0] : null;
    $('winTitle').textContent = w ? w.avatar + ' ' + w.name + ' הגיע/ה לירושלים!' : 'המשחק הסתיים';
    $('winSub').textContent = w ? 'כל הכבוד! הטיול נגמר בניצחון.' : 'הדירוג לפי ⭐ ואז 🫘.';
    $('rankList').innerHTML = rk.map(function (p, i) {
      var pct = p.asked ? Math.round(p.correct / p.asked * 100) : 0;
      return '<div class="rank"><span class="n">' + (['🥇', '🥈', '🥉'][i] || (i + 1)) + '</span><span class="em">' + pie(p, 40, pcol(G.players.indexOf(p))) + '</span><span class="nm">' + esc(p.name) +
        '<br><small>' + p.correct + '/' + p.asked + ' תשובות נכונות (' + pct + '%)</small></span><span>' + p.beans + ' 🫘 · ' + T.starCount(p) + ' ⭐</span></div>';
    }).join('');
    $('againBtn').hidden = MODE === 'online' && !IS_HOST;
    $('againBtn').textContent = MODE === 'online' ? '🔁 עוד משחק באותו חדר' : '🔁 עוד משחק עם אותם שחקנים';
    if (!$('over').hidden) return;
    show('over'); if (w) confetti(T.CATS.map(function (c) { return c.color; }).concat(['#ffd878']), 120);
  }
  $('againBtn').addEventListener('click', function () {
    if (MODE === 'online' && IS_HOST) { G = null; store(SAVE, null); showLobby(); broadcast(); return; }
    show('setup'); $('startBtn').click();
  });

  // תפריט
  $('menuBtn').addEventListener('click', function () { $('menu').hidden = false; });
  $('mClose').addEventListener('click', function () { $('menu').hidden = true; });
  $('mRules').addEventListener('click', function () { var r = $('mRulesBox'); r.hidden = !r.hidden; if (!r.innerHTML) r.innerHTML = document.querySelector('.rules ul').outerHTML; });
  $('mSkip').addEventListener('click', function () { $('menu').hidden = true; if (IS_HOST && G) { closeQuestion(); act('skip'); } });
  $('mEnd').addEventListener('click', function () {
    $('menu').hidden = true; if (MODE === 'online' && !IS_HOST) return;
    G.phase = 'over'; G.seq++; save(); broadcast(); closeQuestion(); finish();
  });
})();
