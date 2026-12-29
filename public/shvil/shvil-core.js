// « שביל ישראל — 5 מלווים » : logique pure (sans DOM, sans réseau), utilisée par la page et par les tests Node.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MDShvil = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const TURNS = 12;      // messages envoyés au serveur (même limite que supabase/functions/shvil-agent/core.mjs)
  const MSG_MAX = 1500;

  // Eau pour une journée : jamais moins que le minimum de la source ; plus si son propre rythme le demande.
  function water(o, mins) {
    const region = o && o.region === 'north' ? 'north' : 'south';
    const floor = Number(mins && mins[region]) || (region === 'north' ? 3 : 5);
    const hours = Math.max(0, Math.min(16, Number(o && o.hours) || 0));
    const rate = Math.max(0, Math.min(3, Number(o && o.rate) || 0));
    const byRate = Math.round(hours * rate * 10) / 10;
    return { region, floor, byRate, need: Math.max(floor, byRate), fromRate: byRate > floor };
  }

  // Questions du cours qui parlent des paysages du שביל : toute la géologie + les questions qui citent un lieu de la liste.
  function quizBank(lessons, words) {
    const qs = (lessons && lessons.questions) || [];
    const re = new RegExp((words || []).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'));
    return qs.filter(q => q && q.source && Array.isArray(q.options) && q.options.length === 4 && Number.isInteger(q.correct) &&
      (q.topic === 'geology' || (words && words.length && re.test(q.q + ' ' + (q.explanation || '')))));
  }

  // ----- Le Shvil raconté par Moreh Derech (route.json) -----
  // Tracé codé comme trails.json : [Δlat, Δlon, …] en 1e-5 degré. On ajoute les km cumulés.
  // kmEnc (facultatif) : km de chaque point mesurés sur le tracé complet, Δ en 10 m (voir tools/build-shvil-route.mjs).
  function decodeLine(enc, kmEnc) {
    const pts = []; let y = 0, x = 0;
    for (let i = 0; i + 1 < (enc || []).length; i += 2) { y += enc[i]; x += enc[i + 1]; pts.push([y / 1e5, x / 1e5]); }
    if (kmEnc && kmEnc.length === pts.length) { const cum = []; let k = 0; for (const d of kmEnc) { k += d; cum.push(k / 100); } return { pts, cum, km: cum[cum.length - 1] || 0 }; }
    const cum = [0], rad = Math.PI / 180;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], dl = (b[0] - a[0]) * rad, dn = (b[1] - a[1]) * rad;
      const h = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dn / 2) ** 2;
      cum.push(cum[i - 1] + 2 * 6371.0088 * Math.asin(Math.sqrt(h)));
    }
    return { pts, cum, km: cum[cum.length - 1] || 0 };
  }
  // Position GPS → km le long du tracé + distance au tracé (« Waze à pieds »).
  function locate(L, lat, lon) {
    let best = null; const c = Math.cos(lat * Math.PI / 180), X = q => [(q[1] - lon) * 111.32 * c, (q[0] - lat) * 110.57];
    for (let i = 1; i < L.pts.length; i++) {
      const a = X(L.pts[i - 1]), b = X(L.pts[i]), dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy;
      const u = L2 ? Math.max(0, Math.min(1, -(a[0] * dx + a[1] * dy) / L2)) : 0;
      const off = Math.hypot(a[0] + u * dx, a[1] + u * dy);
      if (!best || off < best.off) best = { off, km: L.cum[i - 1] + u * (L.cum[i] - L.cum[i - 1]) };
    }
    return best && { km: Math.round(best.km * 10) / 10, off: Math.round(best.off * 10) / 10, left: Math.round((L.km - best.km) * 10) / 10 };
  }
  // Les prochains lieux en marchant vers le nord (ceux du même km comptent, à 100 m près).
  function ahead(pois, km, n) { return (pois || []).filter(p => p.km >= km - 0.1).slice(0, n || 5); }
  // Mot-clé d'un lieu pour chercher ses questions : « תל ערד – העיר » → « תל ערד ».
  const placeKey = s => String(s || '').split(/\s+[–—-]\s+|\s*\(/)[0].trim();

  // Questions du cours (sourcées, 4 réponses) qui citent au moins un des lieux donnés, sans doublon.
  function segmentPool(lessons, keys) {
    const qs = ((lessons && lessons.questions) || []).filter(q => q && q.source && Array.isArray(q.options) && q.options.length === 4 && Number.isInteger(q.correct));
    const ks = [...new Set((keys || []).filter(k => k && k.length >= 3))], seen = new Set(), out = [];
    for (const k of ks) for (const q of byPlace(qs, k)) if (!seen.has(q.id)) { seen.add(q.id); out.push(q); }
    return out;
  }

  // « Apprendre par lieu » : les lieux qui ont au moins une question du cours, et les questions d'un lieu.
  // Mot entier, avec les préfixes hébreux courants (ו ה ב ל מ ש כ) : « רמון » ne doit pas trouver « ארמון ».
  const wordRe = w => new RegExp('(^|[^\u05D0-\u05EA])[\u05D5\u05D4\u05D1\u05DC\u05DE\u05E9\u05DB]{0,2}' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\u05D0-\u05EA])');
  const mentions = (q, w) => wordRe(w).test(q.q + ' ' + (q.explanation || '') + ' ' + q.options[q.correct]);
  function placeWords(bank, words) {
    return (words || []).map(w => ({ w, n: (bank || []).filter(q => mentions(q, w)).length })).filter(x => x.n > 0);
  }
  function byPlace(bank, w) { return w ? (bank || []).filter(q => mentions(q, w)) : []; }

  function pick(arr, avoid, rnd) {
    const r = rnd || Math.random;
    const fresh = arr.filter(q => !(avoid && avoid.has(q.id)));
    const pool = fresh.length ? fresh : arr;
    return pool.length ? pool[Math.floor(r() * pool.length)] : null;
  }

  function checklistProgress(groups, checked) {
    let n = 0, done = 0;
    for (const g of groups || []) for (const it of g.items || []) { n++; if (checked && checked[it.id]) done++; }
    return { n, done, pct: n ? Math.round(done * 100 / n) : 0 };
  }

  // Conversation envoyée au serveur : les derniers messages, en commençant par une question.
  function trimHistory(msgs) {
    let m = (msgs || []).filter(x => x && (x.role === 'user' || x.role === 'assistant') && typeof x.content === 'string' && x.content.trim())
      .map(x => ({ role: x.role, content: x.content.trim().slice(0, MSG_MAX) }));
    // Deux messages de même rôle à la suite (réponse perdue) : on garde le dernier.
    m = m.filter((x, i) => !(m[i + 1] && m[i + 1].role === x.role));
    m = m.slice(-TURNS);
    while (m.length && m[0].role !== 'user') m.shift();
    return m;
  }

  const ERR = {
    offline: 'אין קליטה כרגע. המלווה החכם צריך רשת — אבל הכלים למטה עובדים גם בלי רשת.',
    not_configured: 'המלווה החכם עוד לא הופעל. בינתיים — הכלים למטה עובדים, גם בלי רשת.',
    device_limit: 'הגעת למכסה היומית של שאלות למלווה. נסי שוב מחר — הכלים למטה עובדים תמיד.',
    global_limit: 'המלווה עמוס היום. נסי שוב מחר — הכלים למטה עובדים תמיד.',
    message_too_long: 'ההודעה ארוכה מדי. אפשר לקצר ולשלוח שוב?'
  };
  function errorText(code) { return ERR[code] || 'המלווה לא זמין כרגע. הכלים למטה עובדים גם בלי רשת.'; }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }

  // Copie de sauvegarde du carnet : un seul fichier HTML lisible partout, photos incluses.
  function journalHtml(entries, title) {
    const rows = (entries || []).slice().sort((a, b) => (a.date || '').localeCompare(b.date || '')).map(e => {
      const pos = e.lat != null && e.lon != null ? '<p class="m">📍 ' + Number(e.lat).toFixed(5) + ', ' + Number(e.lon).toFixed(5) + '</p>' : '';
      const fields = [['איפה', e.where], ['מים', e.water], ['הרגשה', e.feeling], ['פגשתי', e.meet]]
        .filter(f => f[1]).map(f => '<p><b>' + f[0] + ':</b> ' + esc(f[1]) + '</p>').join('');
      const photo = e.photo ? '<img src="' + esc(e.photo) + '" alt="">' + (e.caption ? '<p class="m">' + esc(e.caption) + '</p>' : '') : '';
      return '<article><h2>' + esc(e.date || '') + '</h2>' + fields + (e.note ? '<p>' + esc(e.note).replace(/\n/g, '<br>') + '</p>' : '') + pos + photo + '</article>';
    }).join('\n');
    return '<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + esc(title || 'יומן שביל ישראל') + '</title><style>body{font-family:system-ui,Arial,sans-serif;max-width:720px;margin:auto;padding:16px;line-height:1.6}' +
      'article{border-bottom:1px solid #ccc;padding:12px 0}img{max-width:100%;border-radius:10px}.m{color:#666;font-size:14px}</style></head><body>' +
      '<h1>' + esc(title || 'יומן שביל ישראל') + '</h1>' + (rows || '<p>היומן עוד ריק.</p>') + '</body></html>';
  }

  // Taille d'une photo réduite (côté long ≤ max), proportions gardées.
  function fit(w, h, max) {
    const m = max || 1280, k = Math.min(1, m / Math.max(w || 1, h || 1));
    return { w: Math.round((w || 1) * k), h: Math.round((h || 1) * k) };
  }

  // ----- Réglages « super prof » : niveau, points, voyelles -----
  const LEVELS = { easy: 1, medium: 2, hard: 3 };
  const DEFAULT_PREFS = { level: 'easy', score: false, nikud: false }; // débutante : facile, sans pression
  function prefs(p) {
    const o = Object.assign({}, DEFAULT_PREFS, p || {});
    if (!LEVELS[o.level]) o.level = 'easy';
    o.score = o.score === true; o.nikud = o.nikud === true;
    return o;
  }
  // Questions du niveau choisi ; s'il y en a trop peu, on complète avec le niveau voisin le plus facile.
  function byLevel(bank, level) {
    const n = LEVELS[level] || 1;
    const same = bank.filter(q => q.level === n);
    return same.length >= 20 ? same : same.concat(bank.filter(q => q.level === n - 1));
  }
  // Points : 10 × niveau, +5 par bonne réponse d'affilée (bonus plafonné à +25).
  function points(level, streak) { return 10 * (LEVELS[level] || 1) + Math.min(25, 5 * Math.max(0, (streak || 1) - 1)); }
  // Après 5 bonnes réponses d'affilée, on propose de monter d'un niveau (sans jamais l'imposer).
  function nextLevel(level, streak) { return streak >= 5 ? ({ easy: 'medium', medium: 'hard' })[level] || null : null; }
  const stripNikud = t => String(t || '').replace(/[\u0591-\u05C7]/g, '');
  // Texte envoyé pour les voyelles : une ligne par morceau ; réponse découpée pareil, refusée si elle ne colle pas.
  function nikudLines(parts, out) {
    const lines = String(out || '').split('\n').map(x => x.trim()).filter(Boolean);
    if (lines.length !== parts.length) return null;
    for (let i = 0; i < parts.length; i++) if (stripNikud(lines[i]).replace(/\s+/g, ' ') !== String(parts[i]).trim().replace(/\s+/g, ' ')) return null;
    return lines;
  }

  return { segmentPool, decodeLine, locate, ahead, placeKey, placeWords, byPlace, LEVELS, DEFAULT_PREFS, prefs, byLevel, points, nextLevel, stripNikud, nikudLines, TURNS, MSG_MAX, water, quizBank, pick, checklistProgress, trimHistory, errorText, journalHtml, fit, esc };
});
