// « שביל ישראל — 5 מלווים » : interface. Avec réseau, chaque agent répond via la fonction
// Supabase « shvil-agent » (Claude). Sans réseau, chaque agent garde un outil qui marche
// entièrement dans le téléphone : checklist, carte, calcul d'eau, quiz, carnet avec photos.
(function () {
  'use strict';
  const S = window.MDShvil, $app = document.getElementById('app'), $net = document.getElementById('net');
  const esc = S.esc;
  let DATA = null, BANK = null;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  function device() { try { const k = 'mdl_device_v1'; let d = localStorage.getItem(k); if (!d) { d = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)).replace(/[^0-9a-f-]/gi, '0').padEnd(16, '0'); localStorage.setItem(k, d); } return d; } catch (e) { return '00000000-0000-4000-8000-000000000000'; } }

  // ------------------------------------------------------------------ réseau
  function showNet() {
    const on = navigator.onLine !== false;
    $net.className = 'pill net ' + (on ? 'on' : 'off');
    $net.textContent = on ? '🟢 יש רשת' : '📴 בלי רשת — הכלים עובדים';
  }
  addEventListener('online', showNet); addEventListener('offline', showNet); showNet();

  // ------------------------------------------------------------------ réglages « super prof »
  const PREF_KEY = 'mdl_shvil_prefs';
  const getPrefs = () => S.prefs(store.get(PREF_KEY, {}));
  const LEVEL_HE = { easy: '🌱 מתחילה', medium: '🌿 בינונית', hard: '🌳 מתקדמת' };
  function prefsHtml(score) {
    const p = getPrefs();
    const seg = (k, opts) => '<div class="seg" data-k="' + k + '">' + opts.map(o => '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (String(p[k]) === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
    return '<div class="prefs"><div class="field"><span>רמה</span>' + seg('level', [['easy', LEVEL_HE.easy], ['medium', LEVEL_HE.medium], ['hard', LEVEL_HE.hard]]) + '</div>' +
      (score ? '<div class="field"><span>ספירת נקודות</span>' + seg('score', [['false', '🙂 בלי נקודות'], ['true', '🎯 עם נקודות']]) + '</div>' : '') +
      '<div class="field"><span>ניקוד</span>' + seg('nikud', [['false', 'בלי ניקוד'], ['true', 'עִם נִקּוּד']]) + '</div></div>';
  }
  function bindPrefs(root, onChange) {
    root.querySelectorAll('.prefs .seg button').forEach(b => b.onclick = () => {
      const k = b.parentNode.dataset.k, p = getPrefs();
      p[k] = k === 'level' ? b.dataset.v : b.dataset.v === 'true'; store.set(PREF_KEY, p);
      b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      if (onChange) onChange(k);
    });
  }
  const prefsLine = () => { const p = getPrefs(); return LEVEL_HE[p.level] + ' · ' + (p.nikud ? 'עִם נִקּוּד' : 'בלי ניקוד'); };

  function ask(agent, messages) { const p = getPrefs(); return call({ agent, messages, level: p.level, nikud: p.nikud }); }
  async function call(payload) {
    if (navigator.onLine === false) return { ok: false, error: 'offline' };
    const c = window.MDL_CONFIG; if (!c || !c.url) return { ok: false, error: 'not_configured' };
    try {
      const r = await fetch(c.url + '/functions/v1/shvil-agent', { method: 'POST',
        headers: { 'content-type': 'application/json', apikey: c.anonKey, authorization: 'Bearer ' + c.anonKey },
        body: JSON.stringify(Object.assign({ deviceId: device() }, payload)) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok && typeof j.reply === 'string') return j;
      return { ok: false, error: j.error || (r.status === 404 ? 'not_configured' : 'http_' + r.status) };
    } catch (e) { return { ok: false, error: 'offline' }; }
  }

  // ------------------------------------------------------------------ routes
  function route() {
    const h = location.hash.replace(/^#\/?/, '').split('/');
    const a = DATA && DATA.agents.find(x => x.id === h[1]);
    if (h[0] === 'a' && a) agentView(a, h[2] === 'tool' ? 'tool' : 'chat'); else home();
    scrollTo(0, 0);
  }
  addEventListener('hashchange', route);

  function home() {
    document.title = '🥾 שביל ישראל — 5 מלווים לדרך';
    const d = DATA;
    $app.innerHTML =
      '<h1>🥾 שביל ישראל — 5 מלווים לדרך</h1><p class="sub center">' + esc(d.about) + '</p>' +
      sosCard() +
      '<div class="card"><h2>⚙️ איך נוח לך ללמוד?</h2><p class="sub">אפשר לשנות בכל רגע. למתחילות: רמה קלה, בלי נקודות.</p>' + prefsHtml(true) + '</div>' +
      '<div class="agents">' + d.agents.map(a =>
        '<a class="agent" href="#/a/' + a.id + '"><span class="ico" aria-hidden="true">' + a.emoji + '</span><span><b>' + esc(a.he) + '</b><small>' + esc(a.tag) + '</small></span></a>').join('') + '</div>' +
      '<div class="card"><h2>📴 כדי שיעבוד בלי רשת</h2><ul class="rules">' +
      '<li>לפתוח את הדף הזה פעם אחת עם רשת, לפני היציאה.</li>' +
      '<li>להוסיף אותו למסך הבית של הטלפון.</li>' +
      '<li>לפתוח גם את המפה עם שכבת השבילים פעם אחת עם רשת.</li>' +
      '<li>הרשימה, מחשבון המים, החידון והיומן נשמרים בטלפון. רק השיחה עם המלווה צריכה רשת.</li></ul></div>' +
      '<details class="card"><summary>📌 עובדות ומקורות — מה בדקנו ומה עוד צריך לבדוק</summary>' +
      d.facts.map(f => '<div class="fact">' + esc(f.he) + (f.check ? '<span class="badge">לבדוק לפני היציאה</span>' : '') + '<br>' +
        f.src.map(s => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.t) + '</a>').join('') + '</div>').join('') +
      '</details>' +
      '<p class="small center">המלווים הם בינה מלאכותית ויכולים לטעות. בבטיחות — תמיד לעצור ולהתקשר 101.</p>';
    bindPrefs($app);
  }

  function sosCard() {
    const d = DATA;
    return '<div class="card sos"><h2>🆘 בחירום</h2><div class="nums">' +
      d.emergency.map(e => '<a href="tel:' + e.n + '"><b>' + e.n + '</b><span>' + esc(e.he) + '</span></a>').join('') +
      '</div><ul class="rules">' + d.rules.map(r => '<li>' + esc(r) + '</li>').join('') + '</ul>' +
      '<p class="small">מקור למספרי החירום: <a href="' + esc(d.emergencySrc.url) + '" target="_blank" rel="noopener">' + esc(d.emergencySrc.t) + '</a></p></div>';
  }

  // ------------------------------------------------------------------ agent
  function agentView(a, tab) {
    document.title = a.emoji + ' ' + a.he + ' — שביל ישראל';
    $app.innerHTML =
      '<a class="pill" href="#/">→ כל המלווים</a>' +
      '<div class="head"><span class="ico" aria-hidden="true">' + a.emoji + '</span><div><h1>' + esc(a.he) + '</h1><p class="sub" style="margin:0">' + esc(a.tag) + '</p></div></div>' +
      '<div class="tabs" role="tablist"><button type="button" role="tab" data-t="chat" aria-selected="' + (tab === 'chat') + '">💬 לשאול</button>' +
      '<button type="button" role="tab" data-t="tool" aria-selected="' + (tab === 'tool') + '">' + esc(a.toolHe) + '</button></div>' +
      '<div id="pane"></div>';
    $app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { location.hash = '#/a/' + a.id + (b.dataset.t === 'tool' ? '/tool' : ''); });
    const pane = document.getElementById('pane');
    if (tab === 'chat') chat(a, pane); else TOOLS[a.tool](pane, a);
  }

  function chat(a, pane) {
    const key = 'mdl_shvil_chat_' + a.id;
    let hist = store.get(key, []);
    pane.innerHTML = '<details class="card" id="pf"><summary>⚙️ <span id="pfsum"></span></summary>' + prefsHtml(false) + '<p class="small">המלווה יסביר לפי הרמה, ויכתוב בניקוד אם בחרת.</p></details>' +
      '<div class="card"><div class="chat" id="chat"></div><div class="chips" id="chips"></div>' +
      '<div class="ask"><textarea id="q" rows="2" maxlength="' + S.MSG_MAX + '" placeholder="לכתוב שאלה…"></textarea><button class="btn" id="send" type="button">שליחה</button></div>' +
      '<div class="row"><button class="btn ghost" id="clear" type="button">🗑️ שיחה חדשה</button><a class="btn ghost" href="#/a/' + a.id + '/tool" style="text-decoration:none">' + esc(a.toolHe) + ' (בלי רשת)</a></div>' +
      '<p class="small">המלווה הוא בינה מלאכותית ויכול לטעות. מה שכתוב ״לבדוק״ — לבדוק. בבטיחות — תמיד 101.</p></div>';
    const $c = pane.querySelector('#chat'), $q = pane.querySelector('#q'), $s = pane.querySelector('#send');
    if (window.MDI18N) $q.placeholder = window.MDI18N.t($q.placeholder); // i18n.js ne touche pas aux <textarea>
    const sum = () => { pane.querySelector('#pfsum').textContent = prefsLine(); };
    sum(); bindPrefs(pane, sum);
    function draw(extra) {
      $c.innerHTML = (hist.length ? '' : '<div class="msg assistant">שלום! אני ' + esc(a.emoji + ' ' + a.he) + '. במה אפשר לעזור?</div>') +
        hist.map(m => '<div class="msg ' + (m.role === 'user' ? 'user' : m.role === 'note' ? 'note' : 'assistant') + '">' + esc(m.content) + '</div>').join('') + (extra || '');
      pane.querySelector('#chips').innerHTML = hist.length ? '' : a.starters.map(s => '<button class="chip" type="button">' + esc(s) + '</button>').join('');
      pane.querySelectorAll('.chip').forEach(b => b.onclick = () => send(b.textContent));
    }
    async function send(text) {
      text = String(text || '').trim(); if (!text || $s.disabled) return;
      hist.push({ role: 'user', content: text.slice(0, S.MSG_MAX) }); $q.value = '';
      $s.disabled = true; draw('<div class="msg assistant typing">…</div>');
      const r = await ask(a.id, S.trimHistory(hist.filter(m => m.role !== 'note')));
      if (r.ok) hist.push({ role: 'assistant', content: r.reply });
      else hist.push({ role: 'note', content: S.errorText(r.error) });
      hist = hist.slice(-40); store.set(key, hist); $s.disabled = false; draw();
      const last = $c.lastElementChild; if (last && last.scrollIntoView) last.scrollIntoView({ block: 'nearest' });
    }
    $s.onclick = () => send($q.value);
    $q.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send($q.value); } });
    pane.querySelector('#clear').onclick = () => { hist = []; store.set(key, hist); draw(); };
    draw();
  }

  // ------------------------------------------------------------------ outils (sans réseau)
  const TOOLS = {
    checklist(pane) {
      const key = 'mdl_shvil_check';
      const checked = store.get(key, {});
      function draw() {
        const p = S.checklistProgress(DATA.checklist, checked);
        pane.innerHTML = '<div class="card"><h2>✅ רשימת ציוד — ' + p.done + ' / ' + p.n + '</h2><div class="bar"><i style="width:' + p.pct + '%"></i></div>' +
          DATA.checklist.map(g => '<div class="group"><h3>' + esc(g.he) + '</h3>' + g.items.map(it =>
            '<label class="item' + (checked[it.id] ? ' done' : '') + '"><input type="checkbox" data-id="' + it.id + '"' + (checked[it.id] ? ' checked' : '') + '><span><b>' + esc(it.he) + '</b><small>' + esc(it.why) + '</small></span></label>').join('') + '</div>').join('') +
          '<p class="small">רשימה כללית שלנו, לא מסמך רשמי. לשאלות — ללשונית ״💬 לשאול״.</p>' +
          '<div class="row"><button class="btn ghost" id="reset" type="button">↺ לנקות את הסימונים</button></div></div>';
        pane.querySelectorAll('input[type=checkbox]').forEach(c => c.onchange = () => { if (c.checked) checked[c.dataset.id] = 1; else delete checked[c.dataset.id]; store.set(key, checked); draw(); });
        pane.querySelector('#reset').onclick = () => { if (confirm('לנקות את כל הסימונים?')) { for (const k in checked) delete checked[k]; store.set(key, checked); draw(); } };
      }
      draw();
    },

    map(pane) {
      pane.innerHTML =
        '<div class="card"><h2>הסימון של שביל ישראל</h2><div class="row" style="align-items:center;margin-top:0"><span class="stripes" aria-hidden="true"><i class="o"></i><i class="w"></i><i class="b"></i></span>' +
        '<span>שלושה פסים: כתום, לבן וכחול. <span class="badge">לבדוק בשטח</span></span></div>' +
        '<ul class="rules"><li>לא רואים סימון כבר זמן מה? לחזור לסימון האחרון.</li><li>בכל פרשת דרכים — לחפש את הסימון הבא לפני שממשיכים.</li></ul></div>' +
        '<div class="card"><h2>🗺️ המפה של מורה דרך</h2>' +
        '<p>במפה יש שכבת <b>🥾 שבילים</b> עם שביל ישראל, ואתרי לינה בשטח. בכלי <b>🧭 ניווט בשבילים</b> בוחרים נקודה, והמפה מחשבת דרך לאורך שבילים מסומנים, בלי רשת: ״ללכת בסימון X עוד N ק״מ״.</p>' +
        '<p class="small">השבילים במפה באים מ-OpenStreetMap ולא נבדקו: עזר להתמצאות, לא התוואי הרשמי. רקע המפה צריך רשת, לכן כדאי גם אפליקציית מפות שמורידה מפות לשימוש בלי רשת.</p>' +
        '<div class="row"><a class="btn" style="text-decoration:none" href="map.html?f=trails,camp">🗺️ לפתוח את המפה עם השבילים</a></div></div>' +
        '<div class="card"><h2>״Waze ברגל״ — איך חושבים</h2><ul class="rules">' +
        '<li>מודדים מרחק <b>לאורך השביל</b>, לא בקו אווירי. בקו אווירי זה תמיד נראה קרוב יותר.</li>' +
        '<li>מיקום אחד לא מדויק לא מספיק. מחכים רגע ובודקים שוב.</li>' +
        '<li>לפני כל יום: לבדוק באתר השביל שינויים, שטחי אש ושבילים סגורים.</li></ul>' +
        '<div class="row"><a class="btn ghost" style="text-decoration:none" href="https://israshvil.org.il/" target="_blank" rel="noopener">אתר שביל ישראל</a></div></div>';
    },

    water(pane) {
      const key = 'mdl_shvil_water', st = store.get(key, { region: 'south', hours: 6, rate: '' });
      const W = DATA.water;
      pane.innerHTML =
        '<div class="card"><h2>🧮 כמה מים ליום הליכה?</h2>' +
        '<div class="seg" id="reg"><button type="button" data-v="south">🏜️ דרום ומדבר</button><button type="button" data-v="north">🌳 מרכז וצפון</button></div>' +
        '<label class="field"><span>כמה שעות הליכה היום?</span><input type="number" id="hours" min="0" max="16" step="0.5" inputmode="decimal"></label>' +
        '<label class="field"><span>כמה ליטר את שותה בשעת הליכה? (לא חובה — מודדים באימון)</span><input type="number" id="rate" min="0" max="3" step="0.1" inputmode="decimal" placeholder="למשל 0.5"></label>' +
        '<div class="big" id="need"></div><p class="center" id="why"></p>' +
        '<p class="small">מינימום ביום: ' + W.south + ' ליטר בדרום ובמדבר, ' + W.north + ' ליטר בצפון. מקור: <a href="' + esc(W.src.url) + '" target="_blank" rel="noopener">' + esc(W.src.t) + '</a> <span class="badge">לבדוק</span></p></div>' +
        '<div class="card sos"><h2>⚠️ סימני סכנה — עוצרים מיד</h2><ul class="rules">' + DATA.danger.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
        '<p><b>מה עושים:</b> לעצור, להיכנס לצל, לשתות לאט, להודיע למישהו, ולהתקשר.</p>' +
        '<div class="row"><a class="btn danger" style="text-decoration:none" href="tel:101">📞 101 מד״א</a></div></div>';
      const $h = pane.querySelector('#hours'), $r = pane.querySelector('#rate');
      $h.value = st.hours; $r.value = st.rate;
      function calc() {
        st.hours = $h.value; st.rate = $r.value; store.set(key, st);
        pane.querySelectorAll('#reg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === st.region)));
        const w = S.water(st, W);
        pane.querySelector('#need').textContent = w.need + ' L';
        pane.querySelector('#why').textContent = w.fromRate
          ? 'לפי הקצב שלך: ' + w.byRate + ' ליטר — יותר מהמינימום.'
          : 'המינימום ליום באזור הזה. אם את שותה יותר באימון — לקחת יותר.';
      }
      pane.querySelectorAll('#reg button').forEach(b => b.onclick = () => { st.region = b.dataset.v; calc(); });
      $h.oninput = calc; $r.oninput = calc; calc();
    },

    async quiz(pane) {
      pane.innerHTML = '<div class="card"><p class="sub">טוען שאלות…</p></div>';
      if (!BANK) {
        try { BANK = S.quizBank(await (await fetch('campus/lessons.json')).json(), DATA.quizWords); }
        catch (e) { pane.innerHTML = '<div class="card"><p>החידון צריך להיטען פעם אחת עם רשת. אחר כך הוא עובד גם בלי רשת.</p></div>'; return; }
      }
      pane.innerHTML = '<details class="card" id="pf"><summary>⚙️ <span id="pfsum"></span></summary>' + prefsHtml(true) + '</details><div id="qz"></div>';
      const $qz = pane.querySelector('#qz');
      const seenKey = 'mdl_shvil_seen', seen = new Set(store.get(seenKey, []));
      const bestKey = 'mdl_shvil_best', best = store.get(bestKey, {});
      let pts = 0, streak = 0, right = 0, total = 0;
      const sum = () => { const p = getPrefs(); pane.querySelector('#pfsum').textContent = prefsLine() + ' · ' + (p.score ? '🎯 עם נקודות' : '🙂 בלי נקודות'); };
      bindPrefs(pane, () => { sum(); pts = 0; streak = 0; right = 0; total = 0; next(); });
      sum();
      function head() {
        const p = getPrefs();
        return p.score ? '<p class="score">⭐ ' + pts + ' נקודות · 🔥 רצף ' + streak + ' · שיא ' + (best[p.level] || 0) + '</p>'
          : '<p class="small">שאלות מחומרי הקורס על הנופים שבדרך · ' + LEVEL_HE[p.level] + '</p>';
      }
      function next() {
        const p = getPrefs(), pool = S.byLevel(BANK, p.level);
        const q = S.pick(pool, seen); if (!q) { $qz.innerHTML = '<div class="card"><p>אין שאלות.</p></div>'; return; }
        const L = ['א', 'ב', 'ג', 'ד'];
        let exp = q.explanation || '';
        $qz.innerHTML = '<div class="card">' + head() + '<div class="q">' + esc(q.q) + '</div>' +
          q.options.map((o, i) => '<button class="opt" type="button" data-i="' + i + '">' + L[i] + '. <span>' + esc(o) + '</span></button>').join('') +
          '<p class="small" id="nk"></p><div id="exp"></div></div>';
        const $qEl = $qz.querySelector('.q');
        if (p.nikud) vowels(q).then(v => {
          if ($qz.querySelector('.q') !== $qEl) return; // déjà passé à une autre question
          const $nk = $qz.querySelector('#nk');
          if (!v) { $nk.textContent = navigator.onLine === false ? 'הניקוד צריך רשת. בינתיים — בלי ניקוד.' : 'הניקוד לא זמין כרגע. בינתיים — בלי ניקוד.'; return; }
          $qz.querySelector('.q').textContent = v[0];
          $qz.querySelectorAll('.opt span').forEach((x, i) => { x.textContent = v[i + 1]; });
          if (q.explanation) exp = v[5];
          $nk.textContent = 'אָ ניקוד אוטומטי (בינה מלאכותית) — עלול לטעות.';
        });
        $qz.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          if ($qz.querySelector('.opt.ok')) return;
          const i = +b.dataset.i, ok = i === q.correct, pr = getPrefs(); total++;
          let gained = 0;
          if (ok) { right++; streak++; gained = S.points(pr.level, streak); pts += gained; } else streak = 0;
          if (pr.score && pts > (best[pr.level] || 0)) { best[pr.level] = pts; store.set(bestKey, best); }
          seen.add(q.id); store.set(seenKey, [...seen].slice(-400));
          const $sc = $qz.querySelector('.score'); if ($sc) $sc.outerHTML = head();
          $qz.querySelectorAll('.opt').forEach(x => { const j = +x.dataset.i; if (j === q.correct) x.classList.add('ok'); else if (j === i) x.classList.add('bad'); });
          const up = ok && S.nextLevel(pr.level, streak);
          $qz.querySelector('#exp').innerHTML = '<p>' + (ok ? (pr.score ? '✅ נכון! +' + gained : '✅ נכון!') : '❌ לא נורא, לומדים מזה.') + '</p>' + (exp ? '<p>' + esc(exp) + '</p>' : '') +
            (q.url ? '<p class="small">מקור: <a href="' + esc(q.url) + '" target="_blank" rel="noopener">' + esc(q.source || 'מסמך הקורס') + '</a></p>' : q.source ? '<p class="small">מקור: ' + esc(q.source) + '</p>' : '') +
            (up ? '<div class="card up"><p>💪 5 תשובות נכונות ברצף! רוצה לעלות לרמה ' + LEVEL_HE[up] + '?</p><button class="btn ghost" id="lvup" type="button">כן, לעלות רמה</button></div>' : '') +
            (pr.score ? '' : '<p class="small">ענית נכון על ' + right + ' מתוך ' + total + '.</p>') +
            '<div class="row"><button class="btn" id="nx" type="button">לשאלה הבאה ←</button></div>';
          $qz.querySelector('#nx').onclick = next;
          const $up = $qz.querySelector('#lvup');
          if ($up) $up.onclick = () => { const pp = getPrefs(); pp.level = up; store.set(PREF_KEY, pp); TOOLS.quiz(pane); };
          $qz.querySelector('#exp').scrollIntoView && $qz.querySelector('#exp').scrollIntoView({ block: 'nearest' });
        });
      }
      next();
    },

    journal(pane) {
      let photo = null, pos = null;
      const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      pane.innerHTML =
        '<div class="card"><h2>📓 היום שלי בשביל</h2>' +
        '<label class="field"><span>תאריך</span><input type="date" id="date" value="' + today + '"></label>' +
        '<label class="field"><span>איפה היית היום?</span><input type="text" id="where" maxlength="200"></label>' +
        '<label class="field"><span>כמה מים שתית?</span><input type="text" id="water" maxlength="100"></label>' +
        '<label class="field"><span>איך הרגשת?</span><input type="text" id="feeling" maxlength="200"></label>' +
        '<label class="field"><span>את מי פגשת?</span><input type="text" id="meet" maxlength="200"></label>' +
        '<label class="field"><span>מה עוד רוצה לזכור?</span><textarea id="note" rows="3" maxlength="3000"></textarea></label>' +
        '<div class="field"><span>📷 התמונה של היום</span><label class="btn ghost file"><input type="file" id="photo" accept="image/*">📷 לצלם או לבחור תמונה</label></div><img class="preview" id="prev" alt="" hidden>' +
        '<label class="field"><span>כיתוב לתמונה</span><input type="text" id="caption" maxlength="200"></label>' +
        '<div class="row"><button class="btn ghost" id="gps" type="button">📍 להוסיף את המיקום שלי</button><span class="small" id="gpsTxt"></span></div>' +
        '<div class="row"><button class="btn" id="save" type="button">💾 לשמור ביומן</button></div>' +
        '<p class="small">הכול נשמר רק בטלפון הזה, גם בלי רשת. המיקום נשמר רק אם לוחצים על 📍.</p></div>' +
        '<div class="card"><h2>הימים שלי</h2><div id="list"></div>' +
        '<div class="row"><button class="btn ghost" id="backup" type="button">⬇️ שמירת גיבוי (קובץ אחד עם התמונות)</button></div>' +
        '<p class="small">כדאי לשמור גיבוי כל כמה ימים ולשלוח אותו לעצמך או למחשב.</p></div>';
      const $ = s => pane.querySelector(s);
      $('#photo').onchange = async () => {
        const f = $('#photo').files[0]; if (!f) return;
        try { photo = await shrink(f); $('#prev').src = photo; $('#prev').hidden = false; } catch (e) { alert('לא הצלחנו לקרוא את התמונה.'); }
      };
      $('#gps').onclick = () => {
        if (!navigator.geolocation) { $('#gpsTxt').textContent = 'אין GPS בדפדפן הזה.'; return; }
        $('#gpsTxt').textContent = 'מחפש…';
        navigator.geolocation.getCurrentPosition(p => { pos = { lat: p.coords.latitude, lon: p.coords.longitude }; $('#gpsTxt').textContent = '📍 נשמר (דיוק ' + Math.round(p.coords.accuracy) + ' מ׳)'; },
          () => { $('#gpsTxt').textContent = 'לא הצלחנו לקבל מיקום.'; }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 });
      };
      $('#save').onclick = async () => {
        const e = { id: Date.now() + '-' + Math.random().toString(16).slice(2, 8), date: $('#date').value || today };
        ['where', 'water', 'feeling', 'meet', 'note', 'caption'].forEach(k => { const v = $('#' + k).value.trim(); if (v) e[k] = v; });
        if (photo) e.photo = photo; if (pos) { e.lat = pos.lat; e.lon = pos.lon; }
        if (Object.keys(e).length <= 2) { alert('היומן ריק. לכתוב משהו או לצרף תמונה.'); return; }
        try { await db('put', e); } catch (err) { alert('לא הצלחנו לשמור (אולי הזיכרון בטלפון מלא).'); return; }
        TOOLS.journal(pane);
      };
      $('#backup').onclick = async () => {
        const all = await db('all').catch(() => []);
        const blob = new Blob([S.journalHtml(all, 'יומן שביל ישראל')], { type: 'text/html' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'yoman-shvil-' + today + '.html';
        document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      };
      db('all').then(all => {
        all.sort((a, b) => (b.date || '').localeCompare(a.date || '') || String(b.id).localeCompare(String(a.id)));
        $('#list').innerHTML = all.length ? all.map(e => '<div class="entry">' + (e.photo ? '<img src="' + esc(e.photo) + '" alt="">' : '') +
          '<div><p><b>' + esc(e.date) + (e.where ? ' · ' + esc(e.where) : '') + '</b></p>' + (e.note ? '<p>' + esc(e.note.slice(0, 160)) + '</p>' : '') +
          (e.caption ? '<p class="small">' + esc(e.caption) + '</p>' : '') + '<button class="btn ghost" type="button" data-del="' + esc(e.id) + '" style="padding:5px 10px;font-size:13px">🗑️ למחוק</button></div></div>').join('')
          : '<p class="small">עוד אין ימים ביומן.</p>';
        $('#list').querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (confirm('למחוק את היום הזה מהיומן?')) { await db('del', b.dataset.del); TOOLS.journal(pane); } });
      }).catch(() => { $('#list').innerHTML = '<p class="small">היומן לא זמין בדפדפן הזה.</p>'; });
    }
  };

  // Voyelles d'une question : demandées une fois au serveur, puis gardées dans le téléphone.
  const NK_KEY = 'mdl_shvil_nikud';
  async function vowels(q) {
    const cache = store.get(NK_KEY, {});
    if (cache[q.id]) return cache[q.id];
    const parts = [q.q].concat(q.options, q.explanation ? [q.explanation] : []);
    const r = await call({ kind: 'nikud', text: parts.join('\n') });
    const v = r.ok ? S.nikudLines(parts, r.reply) : null;
    if (v) { const ks = Object.keys(cache); if (ks.length > 300) delete cache[ks[0]]; cache[q.id] = v; store.set(NK_KEY, cache); }
    return v;
  }

  // Photo réduite (côté long 1280 px, JPEG) : le carnet reste léger dans le téléphone.
  function shrink(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => { const s = S.fit(img.naturalWidth, img.naturalHeight, 1280), c = document.createElement('canvas'); c.width = s.w; c.height = s.h;
        c.getContext('2d').drawImage(img, 0, 0, s.w, s.h); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.8)); };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('img')); };
      img.src = url;
    });
  }

  // Carnet : IndexedDB (les photos sont trop lourdes pour localStorage).
  let dbp = null;
  function db(op, v) {
    dbp = dbp || new Promise((res, rej) => { const r = indexedDB.open('mdl_shvil', 1); r.onupgradeneeded = () => r.result.createObjectStore('days', { keyPath: 'id' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    return dbp.then(d => new Promise((res, rej) => {
      const tx = d.transaction('days', op === 'all' ? 'readonly' : 'readwrite'), st = tx.objectStore('days');
      const r = op === 'put' ? st.put(v) : op === 'del' ? st.delete(v) : st.getAll();
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
  }

  fetch('shvil/shvil.json').then(r => r.json()).then(d => { DATA = d; route(); })
    .catch(() => { $app.innerHTML = '<div class="card"><p>הדף צריך להיפתח פעם אחת עם רשת. אחר כך הוא עובד גם בלי רשת.</p></div>'; });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
