// « 🫘 טיול בארץ » — jeu de plateau façon Trivial Pursuit / Tiyoul, sur la carte d'Israël.
// Logique pure (sans DOM ni réseau) : plateau, catégories, dé, déplacements, questions, pois chiches, ⭐, Jérusalem.
// Les questions viennent de la banque d'« אלוף הקורס » (MDCampus.buildBank) : cours du Drive + 22 סיורים + architecture.
(function (global) {
  'use strict';

  // ---------- catégories (6 couleurs, comme les camemberts) ----------
  // lessons : sujets de public/campus/lessons.json ; arch : questions d'architecture classique.
  var CATS = [
    { id: 'N', he: 'טבע וגאוגרפיה', emoji: '🌋', color: '#2f9e5b', lessons: ['geology', 'intro'] },
    { id: 'A', he: 'פרהיסטוריה וכנען', emoji: '🪨', color: '#a8652c', lessons: ['prehistory', 'bronze'] },
    { id: 'B', he: 'מקרא ובית ראשון', emoji: '📜', color: '#c9a400', lessons: ['iron', 'persian'] },
    { id: 'S', he: 'בית שני', emoji: '🏛️', color: '#2f6fd6', lessons: ['hellenistic', 'hasmonean', 'roman'], arch: true },
    { id: 'M', he: 'ביזנטים וימי הביניים', emoji: '🏰', color: '#8a4fd1', lessons: ['byzantine', 'medieval'] },
    { id: 'R', he: 'דתות, עדות ומורשת', emoji: '🕍', color: '#d64561', lessons: ['religions', 'heritage'] }
  ];
  var TOUR_CAT = { id: 'T', he: 'שאלת סיור', emoji: '🧭', color: '#14a3a3' };
  var CAT_BY_ID = {}; CATS.forEach(function (c) { CAT_BY_ID[c.id] = c; }); CAT_BY_ID.T = TOUR_CAT;

  // ---------- plateau : une boucle de 34 sites réels + Jérusalem au centre ----------
  // key : ⭐ תחנת מפתח (la bonne réponse donne la ⭐ de la catégorie) · gate : שער לירושלים
  // kind : 'roll' (🎲 עוד הטלה) · 'tour' (🧭 שאלת סיור, 2 🫘) · side / dy : placement de l'étiquette sur la carte
  var STATIONS = [
    { he: 'יפו', lon: 34.752, lat: 32.054, cat: 'R' },
    { he: 'קיסריה', lon: 34.891, lat: 32.500, cat: 'S', dy: 4 },
    { he: 'זכרון יעקב', lon: 34.953, lat: 32.571, cat: 'R', kind: 'tour' },
    { he: 'נחל מערות', lon: 34.966, lat: 32.669, cat: 'A', key: true },
    { he: 'חיפה', lon: 34.990, lat: 32.794, cat: 'R', kind: 'roll' },
    { he: 'עכו', lon: 35.069, lat: 32.921, cat: 'M', key: true },
    { he: 'ראש הנקרה', lon: 35.105, lat: 33.093, cat: 'N' },
    { he: 'צפת', lon: 35.496, lat: 32.965, cat: 'R', key: true, side: 'w' },
    { he: 'תל דן', lon: 35.652, lat: 33.248, cat: 'B', key: true },
    { he: 'קצרין', lon: 35.690, lat: 32.993, cat: 'M' },
    { he: 'כפר נחום', lon: 35.575, lat: 32.881, cat: 'M', kind: 'tour' },
    { he: 'טבריה', lon: 35.531, lat: 32.795, cat: 'N' },
    { he: 'ציפורי', lon: 35.279, lat: 32.753, cat: 'S', dy: -2 },
    { he: 'נצרת', lon: 35.298, lat: 32.700, cat: 'M', side: 'e', dy: 3 },
    { he: 'מגידו', lon: 35.184, lat: 32.585, cat: 'A' },
    { he: 'בית שאן', lon: 35.502, lat: 32.502, cat: 'M', kind: 'roll' },
    { he: 'סבסטיה', lon: 35.195, lat: 32.276, cat: 'B' },
    { he: 'שילה', lon: 35.290, lat: 32.055, cat: 'B' },
    { he: 'יריחו', lon: 35.444, lat: 31.871, cat: 'A', gate: true },
    { he: 'קומראן', lon: 35.459, lat: 31.741, cat: 'S' },
    { he: 'עין גדי', lon: 35.388, lat: 31.462, cat: 'N' },
    { he: 'מצדה', lon: 35.353, lat: 31.316, cat: 'S', key: true },
    { he: 'ערד', lon: 35.126, lat: 31.281, cat: 'A', kind: 'tour' },
    { he: 'תמנע', lon: 34.957, lat: 29.786, cat: 'A' },
    { he: 'אילת', lon: 34.951, lat: 29.557, cat: 'N', kind: 'roll' },
    { he: 'מצפה רמון', lon: 34.802, lat: 30.610, cat: 'N', key: true },
    { he: 'עבדת', lon: 34.773, lat: 30.794, cat: 'M' },
    { he: 'שבטה', lon: 34.631, lat: 30.880, cat: 'M' },
    { he: 'באר שבע', lon: 34.796, lat: 31.252, cat: 'B' },
    { he: 'אשקלון', lon: 34.548, lat: 31.664, cat: 'A' },
    { he: 'לכיש', lon: 34.849, lat: 31.565, cat: 'B', dy: 6 },
    { he: 'בית גוברין', lon: 34.897, lat: 31.607, cat: 'S', kind: 'tour', dy: -4 },
    { he: 'שער הגיא', lon: 35.020, lat: 31.818, cat: 'R', gate: true },
    { he: 'רמלה', lon: 34.870, lat: 31.927, cat: 'M' }
  ];
  STATIONS.forEach(function (s, i) { s.i = i; });
  var N = STATIONS.length;
  var JERUSALEM = { he: 'ירושלים', lon: 35.231, lat: 31.777 };

  // Contour simplifié (lon, lat) pour dessiner la carte.
  var OUTLINE = [[35.105, 33.093], [35.29, 33.10], [35.45, 33.09], [35.57, 33.28], [35.64, 33.25], [35.76, 33.33], [35.86, 33.24], [35.88, 33.0], [35.83, 32.75],
    [35.65, 32.68], [35.57, 32.62], [35.55, 32.40], [35.55, 32.10], [35.55, 31.77], [35.50, 31.50], [35.45, 31.10], [35.30, 30.70], [35.15, 30.30], [34.97, 29.55],
    [34.90, 29.49], [34.70, 30.00], [34.55, 30.40], [34.40, 30.85], [34.27, 31.22], [34.22, 31.32], [34.48, 31.60], [34.64, 31.80], [34.76, 32.08], [34.85, 32.33],
    [34.89, 32.50], [34.94, 32.69], [34.96, 32.83], [35.07, 32.92], [35.09, 33.00]];

  var LENGTHS = {
    short: { he: 'קצר', beans: 8, stars: 2, about: '~20 דק׳' },
    medium: { he: 'בינוני', beans: 14, stars: 4, about: '~40 דק׳' },
    long: { he: 'ארוך', beans: 20, stars: 6, about: '~60 דק׳' }
  };
  var LEVELS = { easy: [1], mixed: [1, 2, 3], hard: [2, 3] };
  var MAX_EXTRA_TURNS = 3; // bonne réponse = on rejoue, au plus 3 fois de suite

  // ---------- hasard ----------
  function hash(str) { var h = 2166136261; str = String(str); for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = hash(seed) || 1; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function clean(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  // ---------- banque par catégorie ----------
  // bank : questions MDCampus ({ id, src, sub, level, text, options, correct, explanation, cat, sourceUrl })
  function catOf(q) {
    if (q.src === 'tours') return 'T';
    if (q.src === 'lessons' && q.sub === 'har_hazeitim') return 'T';
    if (q.src === 'arch') return 'S';
    if (q.src !== 'lessons') return null;
    for (var i = 0; i < CATS.length; i++) if (CATS[i].lessons.indexOf(q.sub) >= 0) return CATS[i].id;
    return null;
  }
  function splitBank(bank) {
    var by = { T: [] }; CATS.forEach(function (c) { by[c.id] = []; });
    (bank || []).forEach(function (q) {
      if (!q || !Array.isArray(q.options) || q.options.length !== 4 || !(q.correct >= 0 && q.correct < 4)) return;
      var c = catOf(q); if (c) by[c].push(q);
    });
    return by;
  }

  // ---------- partie ----------
  function newGame(opts) {
    opts = opts || {};
    var len = LENGTHS[opts.length] ? opts.length : 'medium', lv = LEVELS[opts.level] ? opts.level : 'mixed';
    var players = (opts.players || []).slice(0, 6).map(function (p, i) {
      return { id: 'p' + i, uid: p.uid || null, name: clean(p.name).slice(0, 16) || ('שחקן ' + (i + 1)), avatar: p.avatar || '🙂', pos: 0, beans: 0, stars: {}, correct: 0, asked: 0 };
    });
    if (players.length < 1) throw new Error('players');
    return {
      v: 1, seed: opts.seed || String(Date.now()), length: len, level: lv, timer: !!opts.timer,
      goal: { beans: LENGTHS[len].beans, stars: LENGTHS[len].stars },
      players: players, turn: 0, extra: 0, rolls: 0, used: {}, phase: 'roll', die: null, moves: null, q: null, winner: null, log: [], seq: 0, lastMove: null, last: null
    };
  }
  function current(g) { return g.players[g.turn]; }
  function starCount(p) { return Object.keys(p.stars).length; }
  function canEnterJerusalem(g, p) { p = p || current(g); return p.beans >= g.goal.beans && starCount(p) >= g.goal.stars; }

  function rollDie(g, rnd) { rnd = rnd || rng(g.seed + '|roll|' + g.rolls); g.rolls++; var d = 1 + Math.floor(rnd() * 6); return d > 6 ? 6 : d; }

  // Destinations possibles pour un dé : en avant ou en arrière sur la boucle ; Jérusalem si un שער est
  // atteint ou dépassé (et que le joueur a le droit d'y entrer).
  function destinations(g, die) {
    var p = current(g), out = [], seen = {};
    [1, -1].forEach(function (dir) {
      var passGate = false;
      for (var k = 1; k <= die; k++) { if (STATIONS[(p.pos + dir * k + N * 10) % N].gate) passGate = true; }
      var to = (p.pos + dir * die + N * 10) % N;
      if (!seen[to]) { seen[to] = 1; out.push({ to: to, dir: dir }); }
      if (passGate && canEnterJerusalem(g, p) && !seen.J) { seen.J = 1; out.push({ to: 'J', dir: dir }); }
    });
    if (STATIONS[p.pos].gate && canEnterJerusalem(g, p) && !seen.J) out.push({ to: 'J', dir: 0 });
    return out;
  }

  function roll(g, rnd) {
    if (g.phase !== 'roll') return null;
    g.die = rollDie(g, rnd); g.moves = destinations(g, g.die); g.phase = 'move'; g.lastRoll = ++g.seq;
    return g.die;
  }

  // Tire une question de la catégorie : niveau autorisé, jamais déjà posée dans la partie (sinon on recycle).
  function pickQuestion(g, by, cat, opts) {
    opts = opts || {};
    var pool = by[cat] || [], levels = opts.levels || LEVELS[g.level];
    var fresh = pool.filter(function (q) { return !g.used[q.id] && levels.indexOf(q.level) >= 0; });
    if (!fresh.length) fresh = pool.filter(function (q) { return !g.used[q.id]; });
    if (!fresh.length) fresh = pool.slice();
    if (!fresh.length) return null;
    var r = rng(g.seed + '|q|' + Object.keys(g.used).length + '|' + cat), q = fresh[Math.floor(r() * fresh.length)];
    g.used[q.id] = 1;
    // remélange des réponses
    var order = [0, 1, 2, 3];
    for (var i = 3; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
    return { id: q.id, cat: cat, text: q.text, options: order.map(function (k) { return q.options[k]; }), correct: order.indexOf(q.correct),
      explanation: q.explanation || '', label: q.cat || '', sourceUrl: q.sourceUrl || '', level: q.level };
  }

  // Le joueur choisit sa destination. Retourne ce qui se passe : { type: 'question' | 'roll-again' | 'final-choose' }.
  function move(g, by, to) {
    if (g.phase !== 'move' || !g.moves || !g.moves.some(function (m) { return m.to === to; })) return null;
    var p = current(g), mv = g.moves.filter(function (m) { return m.to === to; })[0];
    g.lastMove = { seq: ++g.seq, p: g.turn, path: movePath(p.pos, mv.dir, g.die, to) };
    if (to === 'J') { g.phase = 'final-choose'; g.moves = null; return { type: 'final-choose' }; }
    p.pos = to; g.moves = null;
    var st = STATIONS[to];
    if (st.kind === 'roll') { g.phase = 'roll'; g.log.push({ p: p.id, t: 'roll', at: to }); return { type: 'roll-again' }; }
    var cat = st.kind === 'tour' ? 'T' : st.cat;
    var q = pickQuestion(g, by, cat, st.key ? { levels: g.level === 'easy' ? [1, 2] : [2, 3] } : null);
    if (!q) { endTurn(g); return { type: 'skip' }; }
    q.key = !!st.key; q.station = to;
    g.q = q; g.phase = 'question';
    return { type: 'question', q: q };
  }

  // Les villes traversées une à une (pour l'animation) ; vers Jérusalem : jusqu'au שער, puis Jérusalem.
  function movePath(from, dir, die, to) {
    var path = [];
    if (dir) for (var k = 1; k <= die; k++) { var q = (from + dir * k + N * 10) % N; path.push(q); if (to === 'J' && STATIONS[q].gate) break; }
    if (to === 'J') path.push('J');
    if (!path.length) path.push(to);
    return path;
  }

  // Question finale à Jérusalem : la catégorie est choisie par les autres joueurs, niveau difficile.
  function finalQuestion(g, by, cat) {
    if (g.phase !== 'final-choose' || !CAT_BY_ID[cat] || cat === 'T') return null;
    var q = pickQuestion(g, by, cat, { levels: [3] }); if (!q) q = pickQuestion(g, by, cat, { levels: [2, 3] });
    if (!q) return null;
    q.final = true; g.q = q; g.phase = 'question';
    return q;
  }

  // Réponse du joueur. Retourne { ok, gained, star, win, again }.
  function answer(g, choice) {
    if (g.phase !== 'question' || !g.q) return null;
    var p = current(g), q = g.q, ok = choice === q.correct, res = { ok: ok, gained: 0, star: null, win: false, again: false, correct: q.correct };
    p.asked++; if (ok) p.correct++;
    if (q.final) {
      if (ok) { res.win = true; g.winner = p.id; g.phase = 'over'; }
      else { p.pos = nearestGate(p.pos); }
    } else if (ok) {
      res.gained = q.cat === 'T' || q.key ? 2 : 1; p.beans += res.gained;
      if (q.key && !p.stars[q.cat]) { p.stars[q.cat] = 1; res.star = q.cat; }
    }
    g.log.push({ p: p.id, q: q.id, ok: ok, final: !!q.final });
    res.choice = choice; res.seq = ++g.seq; g.last = res; g.q = q; if (g.phase !== 'over') g.phase = 'answered';
    res.again = ok && !q.final && g.extra < MAX_EXTRA_TURNS - 1;
    return res;
  }
  function nearestGate(pos) {
    var best = pos, bd = 1e9;
    STATIONS.forEach(function (s) { if (!s.gate) return; var d = Math.min((s.i - pos + N) % N, (pos - s.i + N) % N); if (d < bd) { bd = d; best = s.i; } });
    return best;
  }
  // Après l'écran de réponse : on rejoue (bonne réponse) ou on passe au joueur suivant.
  function next(g) {
    if (g.phase !== 'answered') return;
    var again = g.last && g.last.again;
    g.q = null; g.die = null;
    if (again) { g.extra++; g.phase = 'roll'; } else endTurn(g);
  }
  function endTurn(g) { g.extra = 0; g.q = null; g.die = null; g.moves = null; g.turn = (g.turn + 1) % g.players.length; g.phase = 'roll'; }

  // ---------- actions (un seul téléphone ou en ligne : l'hôte applique, les autres envoient) ----------
  // act = { type: 'roll' | 'move' | 'final' | 'answer' | 'next' | 'skip', v }
  function apply(g, by, act, rnd) {
    if (!act || g.phase === 'over') return false;
    switch (act.type) {
      case 'roll': return roll(g, rnd) != null;
      case 'move': return !!move(g, by, act.v === 'J' ? 'J' : +act.v);
      case 'final': return !!finalQuestion(g, by, act.v);
      case 'answer': return !!answer(g, +act.v);
      case 'next': if (g.phase !== 'answered') return false; next(g); return true;
      case 'skip': endTurn(g); g.seq++; return true;
    }
    return false;
  }
  // Qui a le droit : le joueur dont c'est le tour ; pour la catégorie finale, un autre joueur ; l'hôte peut toujours passer le tour.
  function allowed(g, uid, act, isHost) {
    if (!act) return false;
    if (act.type === 'skip') return !!isHost;
    var cur = current(g);
    if (act.type === 'final') return cur.uid !== uid && g.players.some(function (p) { return p.uid === uid; });
    if (act.type === 'next' && isHost) return true;
    return cur.uid === uid;
  }
  // Ce que voient les autres téléphones : sans la bonne réponse tant que la question est ouverte, sans l'historique.
  function view(g) {
    var v = JSON.parse(JSON.stringify(g));
    delete v.used; delete v.log;
    if (v.q && v.phase === 'question') { delete v.q.correct; delete v.q.explanation; delete v.q.sourceUrl; }
    return v;
  }

  function ranking(g) {
    return g.players.slice().sort(function (a, b) {
      if (g.winner === a.id) return -1; if (g.winner === b.id) return 1;
      return starCount(b) - starCount(a) || b.beans - a.beans || b.correct - a.correct;
    });
  }

  // Projection pour l'affichage : x étiré (×1,5) pour une carte lisible sur téléphone.
  var BOX = { lon0: 34.15, lon1: 35.98, lat0: 29.40, lat1: 33.42, sx: 1.5 };
  function project(lon, lat, W) {
    var k = Math.cos(31.5 * Math.PI / 180) * BOX.sx, w = (BOX.lon1 - BOX.lon0) * k, h = BOX.lat1 - BOX.lat0, s = W / w;
    return { x: (lon - BOX.lon0) * k * s, y: (BOX.lat1 - lat) * s, H: h * s };
  }

  global.MDTiyul = {
    CATS: CATS, TOUR_CAT: TOUR_CAT, CAT_BY_ID: CAT_BY_ID, STATIONS: STATIONS, JERUSALEM: JERUSALEM, OUTLINE: OUTLINE, LENGTHS: LENGTHS, LEVELS: LEVELS, MAX_EXTRA_TURNS: MAX_EXTRA_TURNS,
    catOf: catOf, splitBank: splitBank, newGame: newGame, current: current, starCount: starCount, canEnterJerusalem: canEnterJerusalem,
    destinations: destinations, roll: roll, move: move, pickQuestion: pickQuestion, finalQuestion: finalQuestion, answer: answer, next: next, endTurn: endTurn,
    ranking: ranking, project: project, rng: rng, hash: hash, movePath: movePath, apply: apply, allowed: allowed, view: view
  };
})(typeof window !== 'undefined' ? window : globalThis);
