// « 🫘 טיול בארץ » — interface (un seul téléphone qu'on se passe). Logique : tiyul-core.js.
(function () {
  'use strict';
  var T = window.MDTiyul, C = window.MDCampus;
  var SAVE = 'mdTiyul.v1', SETUP = 'mdTiyul.setup';
  var AVS = ['🦁', '🐪', '🦅', '🐐', '🦊', '🐢', '🐬', '🦉', '🦌', '🐝', '🦜', '🐆'];
  var DICE = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  function show(id) { ['setup', 'game', 'over'].forEach(function (s) { $(s).hidden = s !== id; }); $('menuBtn').hidden = id !== 'game'; window.scrollTo(0, 0); }

  // ---------- banque ----------
  var BY = null;
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); }).catch(function () { return null; }); }
  var bankP = Promise.all([get('campus/lessons.json'), get('guided-quiz.json'), get('architecture/data.json'), get('siyurim-catalog.json')]).then(function (r) {
    BY = T.splitBank(C.buildBank({ lessons: r[0], tours: r[1], arch: r[2], catalog: r[3] }));
    var ok = T.CATS.every(function (c) { return BY[c.id].length > 0; });
    $('startBtn').disabled = !ok;
    $('startBtn').textContent = ok ? '🎲 יוצאים לטיול!' : 'לא הצלחנו לטעון את השאלות';
    if (!ok) $('setupErr').textContent = 'בדקו את החיבור לאינטרנט ונסו לרענן את הדף.';
  });

  // =====================================================================
  // הגדרות
  var setup = load(SETUP) || { players: [{ name: '', avatar: '🦁' }, { name: '', avatar: '🐪' }], length: 'medium', level: 'mixed', timer: false };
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
    [['lenSeg', 'length'], ['lvlSeg', 'level']].forEach(function (x) {
      $(x[0]).querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === setup[x[1]] ? 'true' : 'false'); });
    });
    $('timerChk').checked = !!setup.timer;
  }
  [['lenSeg', 'length'], ['lvlSeg', 'level']].forEach(function (x) {
    $(x[0]).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; setup[x[1]] = b.dataset.v; store(SETUP, setup); segs(); });
  });
  $('timerChk').addEventListener('change', function () { setup.timer = this.checked; store(SETUP, setup); });
  drawPlayers(); segs();

  $('startBtn').addEventListener('click', function () {
    if (setup.players.length < 2) { $('setupErr').textContent = 'צריך לפחות 2 שחקנים.'; return; }
    G = T.newGame({ players: setup.players.map(function (p, i) { return { name: p.name.trim() || ('שחקן ' + (i + 1)), avatar: p.avatar }; }),
      length: setup.length, level: setup.level, timer: setup.timer, seed: String(Date.now()) });
    save(); startBoard();
  });

  var saved = load(SAVE);
  if (saved && saved.v === 1 && saved.phase !== 'over') {
    $('resumeCard').hidden = false;
    $('resumeTxt').textContent = saved.players.map(function (p) { return p.avatar + ' ' + p.name + ' ' + p.beans + '🫘'; }).join(' · ');
  }
  $('resumeBtn').addEventListener('click', function () { bankP.then(function () { G = load(SAVE); if (G.phase === 'answered') T.next(G); startBoard(); if (G.phase === 'question') openQuestion(); }); });
  $('dropBtn').addEventListener('click', function () { store(SAVE, null); $('resumeCard').hidden = true; });

  // =====================================================================
  // הלוח
  var G = null, W = 300, PTS = [], JP = null;
  function save() { store(SAVE, G); }
  function catColor(id) { return (T.CAT_BY_ID[id] || {}).color || '#888'; }
  function stationCat(s) { return s.kind === 'tour' ? 'T' : s.cat; }

  function buildBoard() {
    var H = T.project(35, 31, W).H, pad = 6;
    PTS = T.STATIONS.map(function (s) { return T.project(s.lon, s.lat, W); });
    JP = T.project(T.JERUSALEM.lon, T.JERUSALEM.lat, W);
    var land = T.OUTLINE.map(function (c) { var p = T.project(c[0], c[1], W); return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
    var route = PTS.map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ') + ' ' + PTS[0].x.toFixed(1) + ',' + PTS[0].y.toFixed(1);
    var svg = '<polygon class="land" points="' + land + '"/>' + '<polyline class="route" points="' + route + '"/>';
    T.STATIONS.forEach(function (s, i) { if (s.gate) svg += '<line class="spoke" x1="' + PTS[i].x + '" y1="' + PTS[i].y + '" x2="' + JP.x + '" y2="' + JP.y + '"/>'; });
    svg += '<g class="jer" data-to="J"><circle cx="' + JP.x + '" cy="' + JP.y + '" r="11"/><text x="' + JP.x + '" y="' + (JP.y + 4) + '" text-anchor="middle" font-size="12">🕍</text>' +
      '<text x="' + JP.x + '" y="' + (JP.y + 22) + '" text-anchor="middle" direction="ltr" font-size="10" font-weight="900" fill="#2a2a2a" paint-order="stroke" stroke="#f3e2b8" stroke-width="2.6">ירושלים</text></g>';
    T.STATIONS.forEach(function (s, i) {
      var p = PTS[i], r = s.key ? 8.5 : 6.5, ic = s.key ? '⭐' : s.kind === 'tour' ? '🧭' : s.kind === 'roll' ? '🎲' : s.gate ? '🚪' : '';
      // étiquette du côté de la mer ou du désert selon la position
      var east = s.side ? s.side === 'e' : p.x > W * 0.55, ly = p.y + 3 + (s.dy || 0), tx = east ? p.x + r + 2 : p.x - r - 2;
      svg += '<g class="st' + (s.key ? ' key' : '') + '" data-to="' + i + '"><circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + r + '" fill="' + catColor(stationCat(s)) + '"/>' +
        (ic ? '<text class="ic" x="' + p.x.toFixed(1) + '" y="' + (p.y + 3).toFixed(1) + '" text-anchor="middle">' + ic + '</text>' : '') +
        '<text x="' + tx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + (east ? 'start' : 'end') + '" direction="ltr">' + esc(s.he) + '</text></g>';
    });
    svg += '<g id="pawns"></g>';
    var b = $('board'); b.setAttribute('viewBox', (-pad) + ' ' + (-pad) + ' ' + (W + 2 * pad) + ' ' + (H + 2 * pad)); b.innerHTML = svg;
  }
  // Remarque : direction="ltr" sur les étiquettes pour que text-anchor garde son sens géométrique (la page est en RTL).
  function drawPawns() {
    var at = {};
    $('pawns').innerHTML = G.players.map(function (p, k) {
      var key = p.pos, n = at[key] = (at[key] || 0) + 1, q = PTS[p.pos], dx = ((n - 1) % 3) * 8 - 8, dy = -11 - Math.floor((n - 1) / 3) * 9;
      return '<text class="pawn" style="transform:translate(' + (q.x + dx).toFixed(1) + 'px,' + (q.y + dy).toFixed(1) + 'px)" text-anchor="middle"' +
        (k === G.turn ? ' font-size="19"' : '') + '>' + p.avatar + '</text>';
    }).join('');
  }
  function drawPlayersBar() {
    $('playersBar').innerHTML = G.players.map(function (p, i) {
      return '<div class="pchip' + (i === G.turn ? ' now' : '') + '"><span class="em">' + p.avatar + '</span><span>' + esc(p.name) + '<br>' + p.beans + ' 🫘</span><span class="st">' +
        T.CATS.map(function (c) { return '<i title="' + esc(c.he) + '" style="' + (p.stars[c.id] ? 'background:' + c.color + ';box-shadow:0 0 5px ' + c.color : '') + '"></i>'; }).join('') + '</span></div>';
    }).join('');
    var now = $('playersBar').querySelector('.now'); if (now && now.scrollIntoView) now.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }
  function drawLegend() {
    $('legend').innerHTML = T.CATS.concat([T.TOUR_CAT]).map(function (c) { return '<span><i style="background:' + c.color + '"></i>' + c.emoji + ' ' + esc(c.he) + '</span>'; }).join('') +
      '<span>⭐ תחנת מפתח</span><span>🎲 עוד הטלה</span><span>🚪 שער לירושלים</span>';
  }
  function markTargets() {
    var targets = (G.phase === 'move' && G.moves) ? G.moves.map(function (m) { return String(m.to); }) : [];
    $('board').querySelectorAll('[data-to]').forEach(function (el) { el.classList.toggle('target', targets.indexOf(el.dataset.to) >= 0); });
  }
  function toast(msg, ms) { var t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(function () { t.hidden = true; }, ms || 2200); }
  function startBoard() { show('game'); buildBoard(); drawLegend(); refresh(); }
  function refresh() { drawPlayersBar(); drawPawns(); markTargets(); renderTurn(); }

  function renderTurn() {
    var p = T.current(G), body = '', can = T.canEnterJerusalem(G, p);
    $('turnWho').textContent = 'התור של ' + p.avatar + ' ' + p.name;
    $('turnGoal').textContent = can ? '🕍 אפשר לעלות לירושלים!' : 'יעד: ' + p.beans + '/' + G.goal.beans + ' 🫘 · ' + T.starCount(p) + '/' + G.goal.stars + ' ⭐';
    if (G.phase === 'roll') {
      body = '<button class="btn" id="rollBtn" type="button"><span class="die">🎲</span> הטלת קובייה</button>';
    } else if (G.phase === 'move') {
      body = '<div><span class="die">' + DICE[G.die] + '</span><b>יצא ' + G.die + '! לאן נוסעים?</b></div><div class="dests">' + G.moves.map(function (m) {
        if (m.to === 'J') return '<button type="button" data-to="J" style="background:#b8860b">🕍 ירושלים<small>שאלת הניצחון</small></button>';
        var s = T.STATIONS[m.to], c = T.CAT_BY_ID[stationCat(s)];
        var what = s.kind === 'roll' ? '🎲 עוד הטלה' : (s.key ? '⭐ ' : '') + c.emoji + ' ' + c.he;
        return '<button type="button" data-to="' + m.to + '" style="background:' + c.color + '">' + (m.dir > 0 ? '⬅ ' : '➡ ') + esc(s.he) + '<small>' + esc(what) + '</small></button>';
      }).join('') + '</div>';
    } else if (G.phase === 'final-choose') {
      body = '<b>🕍 ' + esc(p.name) + ' בשערי ירושלים!</b><p class="sub">שאר השחקנים בוחרים את הנושא של שאלת הניצחון (שאלה קשה):</p><div class="catgrid">' +
        T.CATS.map(function (c) { return '<button type="button" data-cat="' + c.id + '" style="background:' + c.color + '">' + c.emoji + ' ' + esc(c.he) + '</button>'; }).join('') + '</div>';
    } else body = '';
    $('turnBody').innerHTML = body;
  }
  $('turnBody').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'rollBtn') return doRoll(b);
    if (b.dataset.to != null) return doMove(b.dataset.to);
    if (b.dataset.cat) { var q = T.finalQuestion(G, BY, b.dataset.cat); if (q) { save(); openQuestion(); } }
  });
  $('board').addEventListener('click', function (e) {
    var g = e.target.closest('[data-to]'); if (!g) return;
    if (g.classList.contains('target')) return doMove(g.dataset.to);
    var to = g.dataset.to; if (to === 'J') return toast('🕍 ירושלים — נכנסים דרך שער (🚪) עם מספיק 🫘 ו־⭐');
    var s = T.STATIONS[+to], c = T.CAT_BY_ID[stationCat(s)];
    toast(s.he + ' · ' + (s.kind === 'roll' ? '🎲 עוד הטלה' : (s.key ? '⭐ תחנת מפתח · ' : '') + c.emoji + ' ' + c.he) + (s.gate ? ' · 🚪 שער לירושלים' : ''));
  });
  function doRoll(btn) {
    btn.disabled = true; var d = btn.querySelector('.die'); d.classList.add('spin');
    var k = 0, iv = setInterval(function () { d.textContent = DICE[1 + (k++ % 6)]; }, 70);
    setTimeout(function () { clearInterval(iv); T.roll(G); save(); markTargets(); renderTurn(); }, 650);
  }
  function doMove(to) {
    var r = T.move(G, BY, to === 'J' ? 'J' : +to); if (!r) return;
    save(); drawPawns(); markTargets(); renderTurn();
    if (r.type === 'roll-again') toast('🎲 ' + T.STATIONS[T.current(G).pos].he + ': עוד הטלה!');
    else if (r.type === 'question') setTimeout(openQuestion, 480);
    else if (r.type === 'skip') { toast('אין שאלה זמינה — התור עובר'); refresh(); }
  }

  // =====================================================================
  // שאלה
  var tmr = null;
  function openQuestion() {
    var q = G.q, p = T.current(G), c = T.CAT_BY_ID[q.cat];
    var where = q.final ? '🕍 ירושלים — שאלת הניצחון' : (q.key ? '⭐ ' : '') + T.STATIONS[q.station].he;
    $('qCat').style.background = c.color;
    $('qCat').innerHTML = c.emoji + ' ' + esc(c.he) + '<small>' + esc(where) + ' · ' + p.avatar + ' ' + esc(p.name) + '</small>';
    $('qText').textContent = q.text;
    $('qOpts').innerHTML = q.options.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + esc(o) + '</button>'; }).join('');
    $('qRes').hidden = true; $('qModal').hidden = false;
    clearInterval(tmr); $('qTimer').hidden = !G.timer;
    if (G.timer) {
      var left = 30, bar = $('qTimer').querySelector('i'); bar.style.transition = 'none'; bar.style.width = '100%';
      requestAnimationFrame(function () { bar.style.transition = ''; });
      tmr = setInterval(function () { left--; bar.style.width = (left / 30 * 100) + '%'; if (left <= 0) { clearInterval(tmr); pick(-1); } }, 1000);
    }
  }
  $('qOpts').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && !b.disabled) pick(+b.dataset.i); });
  function pick(i) {
    clearInterval(tmr);
    var q = G.q, p = T.current(G), res = T.answer(G, i); if (!res) return;
    save();
    $('qOpts').querySelectorAll('button').forEach(function (b, k) { b.disabled = true; if (k === res.correct) b.classList.add('ok'); else if (k === i) b.classList.add('bad'); });
    var head;
    if (res.win) head = '🏆 נכון! ' + p.name + ' ניצח/ה!';
    else if (q.final) head = '❌ לא הפעם. חוזרים לשער ' + T.STATIONS[p.pos].he + '.';
    else if (res.ok) head = '✅ נכון! +' + res.gained + ' 🫘' + (res.star ? ' · ⭐ ' + T.CAT_BY_ID[res.star].he : '');
    else head = i < 0 ? '⏱️ נגמר הזמן' : '❌ לא נכון';
    var src = /^https:\/\/(drive|docs)\.google\.com\//.test(q.sourceUrl) ? '<br><a href="' + esc(q.sourceUrl) + '" target="_blank" rel="noopener">📄 למסמך בדרייב</a>' : '';
    var nextTxt = res.win ? '🏆 לתוצאות' : res.again ? '🎲 עוד תור ל' + p.name : '➡ התור של ' + G.players[(G.turn + 1) % G.players.length].name;
    $('qRes').innerHTML = '<span class="big">' + esc(head) + '</span>' + (q.explanation ? esc(q.explanation) : '') + (q.label ? '<br><small>' + esc(q.label) + '</small>' : '') + src +
      '<button class="btn" id="qNext" type="button">' + esc(nextTxt) + '</button>';
    $('qRes').hidden = false;
    $('qNext').focus();
  }
  $('qRes').addEventListener('click', function (e) {
    if (!e.target.closest('#qNext')) return;
    $('qModal').hidden = true;
    if (G.phase === 'over') return finish();
    T.next(G); save(); refresh();
  });

  // =====================================================================
  // סוף
  function finish() {
    store(SAVE, null);
    var rk = T.ranking(G), w = G.winner ? G.players.filter(function (p) { return p.id === G.winner; })[0] : null;
    $('winTitle').textContent = w ? w.avatar + ' ' + w.name + ' הגיע/ה לירושלים!' : 'המשחק הסתיים';
    $('winSub').textContent = w ? 'כל הכבוד! הטיול נגמר בניצחון.' : 'הדירוג לפי ⭐ ואז 🫘.';
    $('rankList').innerHTML = rk.map(function (p, i) {
      var pct = p.asked ? Math.round(p.correct / p.asked * 100) : 0;
      return '<div class="rank"><span class="n">' + (['🥇', '🥈', '🥉'][i] || (i + 1)) + '</span><span class="em">' + p.avatar + '</span><span class="nm">' + esc(p.name) +
        '<br><small>' + p.correct + '/' + p.asked + ' תשובות נכונות (' + pct + '%)</small></span><span>' + p.beans + ' 🫘 · ' + T.starCount(p) + ' ⭐</span></div>';
    }).join('');
    show('over');
  }
  $('againBtn').addEventListener('click', function () { show('setup'); $('startBtn').click(); });

  // תפריט
  $('menuBtn').addEventListener('click', function () { $('menu').hidden = false; });
  $('mClose').addEventListener('click', function () { $('menu').hidden = true; });
  $('mRules').addEventListener('click', function () { var r = $('mRulesBox'); r.hidden = !r.hidden; if (!r.innerHTML) r.innerHTML = document.querySelector('.rules ul').outerHTML; });
  $('mEnd').addEventListener('click', function () { $('menu').hidden = true; G.phase = 'over'; finish(); });
})();
