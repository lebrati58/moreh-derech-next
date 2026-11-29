// מורה דרך EXAM — interface (RTL, mobile d'abord). Logique : exam-core.js. Contenu : models.json + golan-south.json.
// Progression gardée dans le téléphone (localStorage « mdl_exam_v1 ») : aucun compte, aucun numéro, rien n'est envoyé.
(function () {
  'use strict';
  const C = window.MDExamCore;
  const app = document.getElementById('app');
  const KEY = 'mdl_exam_v1';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];

  // ---------- Langue de l'accompagnement (le contenu d'examen reste en hébreu) ----------
  const T = {
    he: { title: 'אתגר המבחן', sub: 'מורה דרך EXAM — מתכננים יום טיול, בוחרים אתרים וכותבים הדרכות, כמו בפרק השני של המבחן.', today: 'משימת היום', missions: 'משימות', soon: 'בקרוב', harder: 'מתקדם', guided: 'אימון מודרך', errors: 'מצא את הטעות', exam: 'סימולציית מבחן', progress: 'ההתקדמות שלי', badges: 'תגים', weak: 'חזרה ממוקדת', noweak: 'עוד אין מספיק נתונים — שחקו משימה אחת.', back: 'חזרה', hint: 'רמז', model: 'תשובה לדוגמה', compare: 'השוואה', improve: 'לשפר את התשובה', check: 'בדיקה', reset: 'מחדש', next: 'הלאה', prev: 'הקודם', start: 'להתחיל', submit: 'הגשה', sources: 'מקורות', indicative: 'הערכה פדגוגית בלבד — לא נמצא מחוון רשמי. הניקוד לפי הכללים שבחומר הקורס.', map: 'מפה', lang: 'FR', mine: 'התשובה שלי', words: 'מילים', time: 'זמן', level: 'רמה' },
    fr: { title: 'Exam Challenge', sub: 'Moreh Derech EXAM — préparer une journée, choisir les sites et rédiger les interventions, comme dans la 2e partie de l’examen.', today: 'Mission du jour', missions: 'Missions', soon: 'Bientôt', harder: 'avancé', guided: 'Entraînement guidé', errors: 'Trouve les erreurs', exam: 'Examen blanc', progress: 'Ma progression', badges: 'Badges', weak: 'Révision ciblée', noweak: 'Pas encore assez de données — joue une mission.', back: 'Retour', hint: 'Indice', model: 'Réponse modèle', compare: 'Comparer', improve: 'Améliorer ma réponse', check: 'Vérifier', reset: 'Recommencer', next: 'Suivant', prev: 'Précédent', start: 'Commencer', submit: 'Rendre', sources: 'Sources', indicative: 'Évaluation pédagogique indicative — aucune grille officielle trouvée. Le score suit les règles des documents du cours.', map: 'Carte', lang: 'עב', mine: 'Ma réponse', words: 'mots', time: 'Temps', level: 'Niveau' }
  };
  let lang = 'he'; try { lang = localStorage.getItem('mdl_exam_lang') || 'he'; } catch (e) {}
  const t = k => (T[lang] || T.he)[k] || T.he[k] || k;

  // ---------- Sauvegarde ----------
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  let S = Object.assign({ xp: 0, badges: [], aw: {}, cats: {}, sites: {}, drafts: {}, exams: {}, history: [] }, load());
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function award(key, xp) { if (S.aw[key]) return 0; S.aw[key] = 1; return gain(xp); }
  function gain(xp) {
    const before = C.level(S.xp).n; S.xp += xp; save();
    if (xp > 0) toast(`+${xp} XP`);
    if (C.level(S.xp).n > before) { celebrate('🎉 ' + t('level') + ' ' + C.level(S.xp).n + ' — ' + C.level(S.xp).he); }
    return xp;
  }
  const TAGS = { road: '🚌 הדרכת דרך', view: '🔭 תצפית', geology: '🪨 גאולוגיה', judaism: '✡️ יהדות', synagogue: '🕍 בית כנסת עתיק', christianity: '✝️ נצרות', new_testament: '📖 ברית חדשה', hellenistic_roman: '🏛️ הלניסטי-רומי', byzantine: '⛪ ביזנטי', archaeology: '⛏️ ארכאולוגיה', battle: '⚔️ קרב', yom_kippur: '🎖️ מלחמת יום הכיפורים', heritage: '🏅 מורשת', personal_story: '🎙️ סיפור אישי', water: '💧 מים', city: '🏙️ עיר עתיקה', bible: '📜 תנ״ך', geography: '🗺️ גאוגרפיה' };
  const tagLabel = k => TAGS[k] || (DATA && DATA.tags && DATA.tags[k]) || k;   // étiquettes propres à une région (ex. « 🏰 ביצורים »)
  const BADGES = {
    first: ['🧭', 'צעד ראשון', 'בחרתם אתרים למשימה'],
    clock: ['⏱️', 'שומר הזמן', 'לוח זמנים תקין'],
    w180: ['🎯', '180 בדיוק', 'יחידה קצרה בטווח 170–180 מילים'],
    long: ['📜', 'הדרכה מורחבת', 'יחידה מורחבת שעברה את הבדיקה'],
    road: ['🚌', 'מדריך דרך', 'הדרכת דרך שעברה את הבדיקה'],
    hunter: ['🔎', 'צייד טעויות', '10 טעויות שנמצאו'],
    exam: ['🏅', 'מוכן למבחן', 'ציון 80% ומעלה בסימולציה'],
    examdone: ['⏳', 'סימולציה ראשונה', 'הגשתם סימולציה מלאה']
  };
  function badge(id) { if (S.badges.includes(id)) return; S.badges.push(id); save(); celebrate(BADGES[id][0] + ' ' + BADGES[id][1]); }
  function noteErr(cat, n) { if (!cat) return; const c = S.cats[cat] || (S.cats[cat] = { err: 0, ok: 0 }); c.err += n || 1; save(); }
  function noteOk(cat) { const c = S.cats[cat] || (S.cats[cat] = { err: 0, ok: 0 }); c.ok++; save(); }
  function noteSite(id, ok) { if (!id) return; const s = S.sites[id] || (S.sites[id] = { ok: 0, err: 0 }); s[ok ? 'ok' : 'err']++; save(); }

  // ---------- Petits effets ----------
  function toast(msg) {
    let el = $('#xToast'); if (!el) { el = document.createElement('div'); el.id = 'xToast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.className = 'show'; clearTimeout(el._t); el._t = setTimeout(() => { el.className = ''; }, 1800);
  }
  function celebrate(msg) {
    toast(msg);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 26; i++) { const s = document.createElement('span'); s.textContent = ['⭐', '✨', '🎉', '🏆'][i % 4]; s.style.left = (Math.random() * 100) + '%'; s.style.animationDelay = (Math.random() * .6) + 's'; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
  }

  // ---------- Données ----------
  let MODELS, DATA, P, REGIONS = [];
  // Point de départ / d'arrivée d'une mission (ex. « מת״א … ויסתיים בקרית גת ») ; par défaut le premier point de la région.
  const anchorById = id => (DATA.anchors || []).find(a => a.id === id) || null;
  const startOf = m => anchorById(m && m.start) || (DATA.anchors || [])[0] || null;
  const endOf = m => anchorById(m && m.end) || startOf(m);
  // Cadre de la carte : calculé sur les lieux de la région (plus de coordonnées du Golan en dur)
  function bounds() {
    const bb = DATA.sites.concat(DATA.anchors || []).filter(p => p.lat && p.lon);
    const lo = [Math.min(...bb.map(p => p.lon)), Math.max(...bb.map(p => p.lon))], la = [Math.min(...bb.map(p => p.lat)), Math.max(...bb.map(p => p.lat))];
    const px = Math.max(.02, (lo[1] - lo[0]) * .12), py = Math.max(.015, (la[1] - la[0]) * .12);
    return { lo: [lo[0] - px, lo[1] + px], la: [la[0] - py, la[1] + py] };
  }
  const srcLink = (key, label) => {
    if (Array.isArray(key)) return key.map(k => srcLink(k, label)).join(' ');
    const s = (DATA.sources[key] || MODELS.planRules && { lesson26: MODELS.planRules.source, roadTips: MODELS.roadTips.source, longRules: MODELS.longRules.source }[key]);
    if (key === 'guide') return '<span class="src">🧑‍🏫 כלל המדריך</span>';
    if (!s) return key === 'model' ? '<span class="src">📐 תנאי המבחן</span>' : '';
    const href = s.url || ('https://drive.google.com/open?id=' + encodeURIComponent(s.id));
    if (s.kind === 'official') return `<a class="src official" href="${esc(href)}" target="_blank" rel="noopener" title="${esc(s.title)}">🌿 ${esc(label || s.publisher || 'רט״ג')}</a>${s.rtg ? ` <a class="src" href="rtg.html#/d/${esc(s.rtg)}" title="בספריית רט״ג">📚</a>` : ''}`;
    return `<a class="src" href="${esc(href)}" target="_blank" rel="noopener">📄 ${esc(label || s.title)}</a>`;
  };
  // Un fait du cours : on le touche → la phrase originale du document s'affiche juste en dessous (pas de lien à suivre).
  const srcTitle = k => { const s = DATA.sources[k]; return s ? s.title : ''; };
  const factList = (facts, cls) => `<ul class="${cls || 'facts'} fx-list">${(facts || []).map(f => `<li class="${f.official ? 'off' : ''}"><details class="fx"><summary>${esc(f.he)}</summary><div class="fq">${f.q ? `<p>«${esc(f.q)}»</p>` : ''}<small>${f.official ? '🌿' : '📄'} ${esc(srcTitle(f.src))}${f.page ? ' · עמ׳ ' + esc(f.page) : ''}</small></div></details></li>`).join('')}</ul>`;
  const statusChips = p => (p.status || []).map(s => `<span class="st st-${s}">${esc(DATA.statusLabels[s])}</span>`).join('');

  // ---------- Carte (MapLibre + relief si possible, sinon plan schématique) ----------
  let mlPromise = null;
  function loadMapLibre() {
    if (window.maplibregl) return Promise.resolve(window.maplibregl);
    if (mlPromise) return mlPromise;
    const CDNS = ['https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl', 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl'];
    const tryCdn = (i) => new Promise((res, rej) => {
      if (i >= CDNS.length) return rej(new Error('load'));
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = CDNS[i] + '.css'; document.head.appendChild(css);
      const sc = document.createElement('script'); sc.src = CDNS[i] + '.js';
      const to = setTimeout(() => { sc.remove(); tryCdn(i + 1).then(res, rej); }, 9000);
      sc.onload = () => { clearTimeout(to); window.maplibregl ? res(window.maplibregl) : tryCdn(i + 1).then(res, rej); };
      sc.onerror = () => { clearTimeout(to); tryCdn(i + 1).then(res, rej); };
      document.head.appendChild(sc);
    });
    mlPromise = (/[?&]nomap\b/.test(location.search) || !navigator.onLine) ? Promise.reject(new Error('offline')) : tryCdn(0);
    mlPromise.catch(() => { mlPromise = null; });   // on pourra réessayer
    return mlPromise;
  }
  // Itinéraire routier via le serveur public OSRM (OpenStreetMap). Estimation « sans embouteillages », jamais une invention :
  // la source est affichée. En cas d'échec (hors ligne, serveur occupé), on reste sur les distances aériennes.
  function osrmRoute(points) {
    const ctl = window.AbortController ? new AbortController() : null, t = ctl && setTimeout(() => ctl.abort(), 9000);
    const url = 'https://router.project-osrm.org/route/v1/driving/' + points.map(p => p.lon + ',' + p.lat).join(';') + '?overview=full&geometries=geojson';
    return fetch(url, { signal: ctl && ctl.signal }).then(r => r.json()).then(j => {
      if (t) clearTimeout(t);
      const r = j && j.routes && j.routes[0]; if (!r) return null;
      return { feature: { type: 'Feature', geometry: r.geometry }, legs: r.legs.map(l => ({ km: Math.round(l.distance / 100) / 10, min: Math.round(l.duration / 60) })), km: Math.round(r.distance / 100) / 10, min: Math.round(r.duration / 60) };
    });
  }
  function mapBox(el, opts) {
    // opts : { pick(id) | null, mark: {id: label}, onSite(id) }
    el.innerHTML = '<div class="mapwrap"><div class="map" role="application" aria-label="מפת ${esc(DATA.he)}"></div><div class="maplegend">📍 לחצו על נקודה · 🚌 קו מקווקו = סכמטי, לא תוואי כביש</div></div>';
    const holder = $('.map', el);
    const sites = DATA.sites;
    const click = id => { if (opts.pick) opts.pick(id); else siteSheet(id); };
    const svgFallback = why => {
      holder.classList.add('svg');
      const W = 360, H = 260, B = bounds(), lo = B.lo, la = B.la;
      const x = l => Math.round((l - lo[0]) / (lo[1] - lo[0]) * W), y = l => Math.round((la[1] - l) / (la[1] - la[0]) * H);
      const r789 = (DATA.roads || []).find(r => r.line && P[r.line[0]] && P[r.line[1]]), a = r789 && P[r789.line[0]], b = r789 && P[r789.line[1]];
      holder.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="מפה סכמטית"><rect width="${W}" height="${H}" rx="14" fill="#13234d"/>
        ${DATA.mapHint ? `<text x="10" y="${H / 2}" fill="#7fb6ff" font-size="12" font-weight="800">${esc(DATA.mapHint)}</text>` : ''}
        ${r789 ? `<line x1="${x(a.lon)}" y1="${y(a.lat)}" x2="${x(b.lon)}" y2="${y(b.lat)}" stroke="#ffd878" stroke-width="2" stroke-dasharray="5 4"/>` : ''}
        ${(DATA.anchors || []).map(z => `<g aria-label="${esc(z.he)}"><rect x="${x(z.lon) - 12}" y="${y(z.lat) - 12}" width="24" height="24" rx="6" fill="#ffd878" stroke="#1c1f45" stroke-width="2"/><text x="${x(z.lon)}" y="${y(z.lat) + 5}" text-anchor="middle" fill="#1c1f45" font-size="13" font-weight="900">0</text><text x="${x(z.lon) + 2}" y="${y(z.lat) - 17}" text-anchor="start" fill="#ffd878" font-size="12" font-weight="800">${esc(z.he)}</text></g>`).join('')}
        ${sites.map(s => `<g class="pt" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(s.short)}"><circle cx="${x(s.lon)}" cy="${y(s.lat)}" r="9" fill="${opts.mark && opts.mark[s.id] ? '#6ee9cf' : '#ff8f8f'}" stroke="#fff" stroke-width="2"/>
          <text x="${x(s.lon)}" y="${s.id === 'kursi' ? y(s.lat) + 22 : y(s.lat) - 13}" text-anchor="${s.id === 'kursi' ? 'start' : 'middle'}" fill="#fff" font-size="12" font-weight="800">${esc(s.short)}${opts.mark && opts.mark[s.id] ? ' · ' + esc(opts.mark[s.id]) : ''}</text></g>`).join('')}
      </svg><div class="mapnote">${why === 'offline' ? 'מפה סכמטית (ללא חיבור)' : 'מפה סכמטית — המפה האמיתית לא נטענה (' + esc(why) + ')'} · מיקומים לפי Wikidata ${why !== 'offline' || navigator.onLine ? '<button type="button" class="mini" data-retry>🗺️ לנסות שוב מפה אמיתית</button>' : ''}</div>`;
      $$('.pt', holder).forEach(g => { g.addEventListener('click', () => click(g.dataset.id)); g.addEventListener('keydown', e => { if (e.key === 'Enter') click(g.dataset.id); }); });
      const rb = $('[data-retry]', holder); if (rb) rb.addEventListener('click', () => { mlPromise = null; mapBox(el, opts); });
    };
    loadMapLibre().then(ml => {
      let map;
      try {
        map = new ml.Map({ container: holder, style: 'https://tiles.openfreemap.org/styles/liberty', center: (B0 => [(B0.lo[0] + B0.lo[1]) / 2, (B0.la[0] + B0.la[1]) / 2])(bounds()), zoom: 10.4, pitch: 50, bearing: -15, attributionControl: { compact: true } });
      } catch (e) { return svgFallback('webgl'); }
      map.addControl(new ml.NavigationControl({ visualizePitch: true }), 'top-left');
      try { const bb = DATA.sites.concat(DATA.anchors || []); map.fitBounds([[Math.min(...bb.map(p => p.lon)) - .03, Math.min(...bb.map(p => p.lat)) - .02], [Math.max(...bb.map(p => p.lon)) + .03, Math.max(...bb.map(p => p.lat)) + .02]], { padding: 30, pitch: 50, bearing: -15, duration: 0 }); } catch (e) {}
      map.on('error', () => {});
      map.on('load', () => {
        try {
          map.addSource('dem', { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 13, attribution: 'Terrain: Mapzen/AWS' });
          map.setTerrain({ source: 'dem', exaggeration: 1.6 });
        } catch (e) {}
        const r = (DATA.roads || []).find(x => x.line && x.line.every(id => P[id]));
        if (r) map.addSource('r789', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: r.line.map(id => [P[id].lon, P[id].lat]) } } });
        if (r) map.addLayer({ id: 'r789', type: 'line', source: 'r789', paint: { 'line-color': '#f0b44c', 'line-width': 3, 'line-dasharray': [2, 2] } });
        // Trajet réel par les routes (OSRM / OpenStreetMap) entre les visites, dans l'ordre des numéros
        const seq = Object.entries(opts.mark || {}).filter(([, v]) => /^\d+$/.test(v)).sort((a, b) => +a[1] - +b[1]).map(([id]) => P[id]).filter(Boolean);
        const A0 = opts.start || (DATA.anchors || [])[0], A1 = opts.end || A0;
        if (seq.length >= 1 && A0) { seq.unshift(A0); seq.push(A1); }
        const lg0 = $('.maplegend', el); if (lg0) lg0.textContent = '📍 לחצו על נקודה לפרטים · 0 = נקודת המפגש';
        if (opts.route && seq.length >= 2) osrmRoute(seq).then(geo => {
          if (!geo || !map.getStyle()) return;
          map.addSource('route', { type: 'geojson', data: geo.feature });
          map.addLayer({ id: 'route', type: 'line', source: 'route', paint: { 'line-color': '#6ee9cf', 'line-width': 4 } });
          const lg = $('.maplegend', el); if (lg) lg.textContent = '📍 לחצו על נקודה · 0 = נקודת המפגש · קו ירוק = מסלול בכבישים (OSRM/OpenStreetMap)';
          if (opts.onRoute) opts.onRoute(geo);
        }).catch(() => {});
      });
      (DATA.anchors || []).forEach(z => {
        const m = document.createElement('div'); m.className = 'mk zero'; m.innerHTML = `<b>${esc(z.he)}</b><i>0</i>`;
        new ml.Marker({ element: m, anchor: 'bottom' }).setLngLat([z.lon, z.lat]).addTo(map);
      });
      sites.forEach(s => {
        const m = document.createElement('button'); m.type = 'button'; m.className = 'mk' + (opts.mark && opts.mark[s.id] ? ' on' : ''); m.dataset.id = s.id;
        m.innerHTML = `<b>${esc(s.short)}</b>${opts.mark && opts.mark[s.id] ? '<i>' + esc(opts.mark[s.id]) + '</i>' : ''}`;
        m.addEventListener('click', e => { e.stopPropagation(); click(s.id); });
        new ml.Marker({ element: m, anchor: 'bottom' }).setLngLat([s.lon, s.lat]).addTo(map);
      });
      el._map = map;
    }).catch(e => svgFallback(String(e && e.message)));
  }
  const ST = { yes: ['✅', 'יש'], unknown: ['❓', 'לברר'], caution: ['⚠️', 'שימו לב'], no: ['⛔', 'אין'] };
  function logisticsHtml(p, compact) {
    const L = p.logistics2; if (!L) return '';
    const drive = L.cityDrive;
    const row = (ico, lab, v) => v ? `<li><span class="lk">${ico} ${lab}</span><span>${esc(v.he)} ${v.src ? srcLink(v.src, 'מקור') : ''}</span></li>` : '';
    const flag = (ico, lab, v) => v ? `<li class="st-${v.status}"><span class="lk">${ico} ${lab}</span><span><b>${(ST[v.status === 'ok' ? 'yes' : v.status] || ST.unknown)[1]}</b> — ${esc(v.he)} ${v.src ? srcLink(v.src, 'מקור') : ''}</span></li>` : '';
    const nav = C.navLinks(null, p);
    return `<div class="logi"><h4>🧾 לוגיסטיקה לתכנון</h4><ul>
      ${drive ? `<li><span class="lk">🚗 מעיר מרכזית קרובה</span><span>${esc(drive.he)} <a href="${esc(drive.routeUrl)}" target="_blank" rel="noopener">מסלול ועדכון זמן נסיעה</a> ${srcLink(drive.src, 'מקור החישוב')}</span></li>` : ''}
      ${row('🕘', 'שעות', L.hours)}${row('⏮️', 'כניסה אחרונה', L.lastEntry)}${row('💳', 'תשלום', L.price)}
      ${flag('🚻', 'שירותים', L.toilets)}${flag('🅿️', 'חניה לאוטובוס', L.parking)}${flag('🎫', 'קופה / המתנה', L.queue)}
      ${row('📞', 'טלפון', L.phone)}${row('👥', 'קבוצות', L.group)}
      <li><span class="lk">🧭 ניווט</span><span><a href="${nav.google}" target="_blank" rel="noopener">Google Maps</a></span></li></ul>
      ${p.practicalCheckedAt ? `<p class="muted">מידע מעשי נבדק: ${esc(p.practicalCheckedAt)}. זמני נסיעה ללא פקקים; העיר נבחרה מתוך מרכזי הערים האזוריות שברשימת החישוב.</p>` : ''}
      ${p.facilityScope ? `<p class="muted">${esc(p.facilityScope)}</p>` : ''}
      ${compact ? '' : '<p class="muted">מה שלא אומת במקורות מסומן ״לברר״ — במבחן כותבים את זה בעמודת ״תיאומים ומנהלות״ (לברר שירותים, חניה, תשלום).</p>'}</div>`;
  }
  // Bloc d'un site dans un panneau : en-tête bien visible (numéro, nom, statut) + logistique.
  function siteBlock(p, n, mv) {
    const arrows = mv ? `<span class="mv"><button type="button" data-mv="${p.id}:-1" aria-label="להעלות" ${mv.up ? '' : 'disabled'}>▲</button><button type="button" data-mv="${p.id}:1" aria-label="להוריד" ${mv.down ? '' : 'disabled'}>▼</button></span>` : '';
    return `<div class="pi"><div class="pih"><span class="num">${n}</span><span class="nm">📍 ${esc(p.he)}</span>${arrows}<span class="chips">${statusChips(p)}</span></div>${logisticsHtml(p, true)}</div>`;
  }
  function siteSheet(id) {
    const p = P[id]; if (!p) return;
    const m = S.sites[id] || { ok: 0, err: 0 }, tot = m.ok + m.err;
    const sheet = document.createElement('div'); sheet.className = 'sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', p.he);
    sheet.innerHTML = `<div class="sheet-in"><button type="button" class="x" aria-label="סגירה">✕</button>
      <h3>${esc(p.he)}</h3><div class="chips">${statusChips(p)}</div>
      ${p.periods ? `<p class="per">🕰️ ${p.periods.map(esc).join(' · ')}</p>` : ''}
      ${p.hours ? `<p>🕘 ${esc(p.hours.he)} ${p.hours.src ? srcLink(p.hours.src, 'מקור') : ''}</p>` : '<p class="muted">🕘 שעות פתיחה: לא צוינו בחומר</p>'}
      ${p.access ? `<p>🚌 ${esc(p.access.he)}</p>` : ''}
      ${p.logistics ? `<p>📞 ${esc(p.logistics.he)}</p>` : ''}
      <p class="muted">⏳ משך ביקור: ${p.visit ? esc(p.visit) : 'לא צוין בחומר — לא ממציאים'}</p>
      ${logisticsHtml(p)}
      ${(p.facts || []).some(f => f.official) ? '<p class="muted">📄 = חומר הקורס · 🌿 = מסמך רשמי של רשות הטבע והגנים (לא מהקורס), עם מספר העמוד</p>' : ''}
      <p class="muted">👆 נוגעים במשפט כדי לראות את המשפט המקורי מהמסמך.</p>
      ${factList(p.facts)}
      <p><a class="mini" href="rtg.html?q=${encodeURIComponent((p.short || p.he).replace(/\s*\(.*\)\s*/g, ' ').trim())}">🌿 מסמכי רט״ג על ${esc(p.short || p.he)}</a></p>
      ${(p.conflicts || []).map(c => `<p class="conf">⚠️ ${esc(c.he)}</p>`).join('')}
      ${p.note ? `<p class="conf">ℹ️ ${esc(p.note)}</p>` : ''}
      <p class="mast">רמת שליטה: ${tot ? Math.round(100 * m.ok / tot) + '%' : '—'} (${m.ok} ✔ · ${m.err} ✗)</p>
      <div class="srcs">${(p.sources || []).map(k => srcLink(k)).join('')}</div></div>`;
    document.body.appendChild(sheet);
    const close = () => sheet.remove();
    $('.x', sheet).addEventListener('click', close);
    sheet.addEventListener('click', e => { if (e.target === sheet) close(); });
    $('.x', sheet).focus();
  }

  // ---------- Horloge à boutons (pas de clavier) ----------
  function timeButton(k, v, label) { return `<button type="button" class="tbtn" data-t="${k}" data-v="${esc(v || '')}" aria-label="${esc(label)}">${v ? esc(v) : '--:--'}</button>`; }
  function clockPick(value, label, cb, base) {
    // Simple : une heure en grand, on ajuste avec ±5 / ±15 / ±1h, puis ✔. Point de départ : la valeur, sinon l'heure précédente, sinon 08:00.
    let m = C.toMin(value) ?? C.toMin(base) ?? C.toMin('08:00');
    const sheet = document.createElement('div'); sheet.className = 'sheet clock'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', label);
    const close = () => sheet.remove();
    sheet.innerHTML = `<div class="sheet-in"><h3>${esc(label)}</h3><div class="cval" id="cv"></div>
      <div class="cbtns"><button type="button" data-d="-60">−1h</button><button type="button" data-d="-15">−15</button><button type="button" data-d="-5">−5</button><button type="button" data-d="5">+5</button><button type="button" data-d="15">+15</button><button type="button" data-d="60">+1h</button></div>
      <div class="acts"><button type="button" class="btn" id="cok">✔ אישור</button><button type="button" class="btn ghost" id="cx">ביטול</button></div></div>`;
    const show = () => { $('#cv', sheet).textContent = C.fmt(m); };
    $$('[data-d]', sheet).forEach(b => b.addEventListener('click', () => { m = Math.max(0, Math.min(23 * 60 + 55, m + +b.dataset.d)); show(); }));
    $('#cok', sheet).addEventListener('click', () => { close(); cb(C.fmt(m)); });
    $('#cx', sheet).addEventListener('click', close);
    sheet.addEventListener('click', e => { if (e.target === sheet) close(); });
    document.body.appendChild(sheet); show();
  }
  function wireClocks(box, onPick) {
    $$('.tbtn', box).forEach(b => b.addEventListener('click', () => {
      // sans valeur : on part de l'heure précédente de la ligne / du tableau
      const row = b.closest('.pr'), prev = row ? (b.dataset.t.startsWith('end') ? $('.tbtn[data-t^="start"]', row).dataset.v : (row.previousElementSibling && $('.tbtn[data-t^="end"]', row.previousElementSibling) || {}).dataset?.v) : '';
      clockPick(b.dataset.v, b.getAttribute('aria-label'), v => onPick(b.dataset.t, v, b), prev);
    }));
  }

  // ---------- Éditeur d'intervention ----------
  function wordBadge(n, kind) {
    const w = C.wordState(n, kind, MODELS.models.school5.limits);
    const lab = w.state === 'over' ? `חריגה! ${n}/${w.max}` : w.state === 'ok' ? `${n}/${w.max} ✔` : `${n}/${w.max}`;
    return `<span class="wc wc-${w.state}">${lab}</span>`;
  }
  function editor(box, u, o) {
    // o : { kind, siteChoices:[ids], fixedSite, onChange }
    const long = o.kind === 'long';
    const opt = id => `<option value="${id}" ${u.site === id ? 'selected' : ''}>${esc(P[id].short)}</option>`;
    box.innerHTML = `<div class="ed">
      ${o.fixedSite ? `<p class="edsite">📍 <b>${esc(P[o.fixedSite].he)}</b></p>` : o.freeSite ? `<label>האתר — מהזיכרון, כמו במבחן<input data-f="siteText" value="${esc(u.siteText)}" placeholder="למשל: תל באר שבע — השער" autocomplete="off"></label>` : `<label>האתר<select data-f="site"><option value="">— בחירה —</option>${o.siteChoices.map(opt).join('')}</select></label>`}
      ${long ? `<label>הנושא<input data-f="topic" value="${esc(u.topic)}" placeholder="למשל: בית הכנסת והמעיין"></label>` : ''}
      <label>${long ? 'מיקום מדויק' : 'הנקודה'} — היכן המדריך והיכן המודרכים<input data-f="place" value="${esc(u.place)}" placeholder="${long ? '1) … 2) … 3) …' : 'למשל: ברחבה מול החזית, הקבוצה בחצי גורן'}"></label>
      <div class="row2"><label>משך ההדרכה (דק׳)<input data-f="minutes" type="number" inputmode="numeric" min="0" max="240" value="${esc(u.minutes)}"></label>
      <label>אמצעי הדרכה <span data-c="method"></span><input data-f="method" value="${esc(u.method)}" placeholder="עד 20 מילים"></label></div>
      <label class="tx">כתיבה — ${long ? 'עד 400 מילים · פתיחה / מה רואים / סיכום' : 'עד 180 מילים'} <span data-c="text"></span>
      <textarea data-f="text" rows="${long ? 14 : 8}" dir="rtl" placeholder="${long ? 'פסקה ראשונה: פתיחה (מי, מה, למה)…\n\nפסקה שנייה: מה רואים, מוליכים בין 2–3 נקודות…\n\nפסקה שלישית: סיכום' : 'פתיחה — מה רואים — סיום ומעבר'}">${esc(u.text)}</textarea></label>
      <div class="wcbar" aria-live="polite"><span class="wcl">מילים</span><b data-c="big"></b><span class="wcm" data-c="max"></span><div class="bar"><i></i></div></div></div>`;
    const upd = () => {
      $('[data-c="text"]', box).innerHTML = wordBadge(C.wordCount(u.text), long ? 'long' : 'short');
      const nn = C.wordCount(u.text), st = C.wordState(nn, long ? 'long' : 'short', MODELS.models.school5.limits);
      $('[data-c="big"]', box).textContent = nn; $('[data-c="max"]', box).textContent = '/ ' + st.max + (st.state === 'over' ? ' — חריגה!' : st.state === 'ok' ? ' ✔' : '');
      $('.wcbar', box).className = 'wcbar ' + st.state;
      const mw = C.wordCount(u.method);
      $('[data-c="method"]', box).innerHTML = `<span class="wc wc-${mw > 20 ? 'over' : mw ? 'ok' : 'low'}">${mw}/20</span>`;
      const max = long ? 400 : 180, n = C.wordCount(u.text);
      const bar = $('.bar i', box); bar.style.width = Math.min(100, 100 * n / max) + '%'; bar.className = C.wordState(n, long ? 'long' : 'short', MODELS.models.school5.limits).state;
    };
    $$('[data-f]', box).forEach(inp => inp.addEventListener('input', () => { u[inp.dataset.f] = inp.value; upd(); o.onChange && o.onChange(); }));
    upd();
  }
  function checklist(res, withCats) {
    return `<ul class="checks">${res.items.map(i => `<li class="${i.ok ? 'ok' : 'bad'}">${i.ok ? '✔' : '✗'} ${esc(i.he)}${!i.ok && withCats && i.cat ? ` <small>(${esc(C.CATS[i.cat] || i.cat)})</small>` : ''}</li>`).join('')}</ul>`;
  }
  const ADVICE = {
    fit: 'בדקו שהאתר עונה בדיוק על ניסוח היחידה בשאלון.', fields: 'מלאו את כל השדות: הנקודה, משך, אמצעי הדרכה (עד 20 מילים).',
    words: 'שמרו על המגבלה: 180 מילים ליחידה קצרה, 400 למורחבת. טקסט חורג נבדק בלי השורות האחרונות.',
    structure: 'פתחו ב״איפה אנחנו ולמה זה חשוב״, תארו את מה שרואים (״הביטו…״, ״מימיננו…״) וסיימו במעבר: ״עכשיו נמשיך…״.',
    facts: 'תקנו את העובדה המסומנת לפי החומר — ובדקו תיארוך ותקופה.'
  };
  function improveTips(res) {
    const parts = [...new Set(res.items.filter(i => !i.ok).map(i => i.part).filter(Boolean))];
    return parts.length ? `<ul class="tips">${parts.map(p => `<li>💡 ${esc(ADVICE[p])}</li>`).join('')}</ul>` : '<p class="good">✨ אין מה לשפר לפי הבדיקה האוטומטית. קראו בקול ובדקו שהטקסט נשמע טבעי.</p>';
  }

  // ---------- Écrans ----------
  function shell(inner, opts) {
    const L = C.level(S.xp);
    app.innerHTML = `<header class="top">
      <a class="home" href="${opts && opts.back ? esc(opts.back) : 'index.html'}"><span aria-hidden="true">→</span> ${opts && opts.back ? t('back') : 'Moreh Derech'}</a>
      <div class="tr"><span class="xp" title="XP">⭐ ${S.xp} · ${t('level')} ${L.n}</span><button type="button" class="lng" id="lng">${t('lang')}</button></div></header>${inner}`;
    $('#lng').addEventListener('click', () => { lang = lang === 'he' ? 'fr' : 'he'; try { localStorage.setItem('mdl_exam_lang', lang); } catch (e) {} route(); });
    window.scrollTo(0, 0);
  }

  function viewHome() {
    const L = C.level(S.xp), daily = C.dailyMission(new Date(), DATA.missions);
    const repDue = R.dueList(REP(), Date.now()).length;
    const rec = C.recommend(Object.fromEntries(Object.entries(S.cats).map(([k, v]) => [k, v.err])), DATA);
    const card = m => `<article class="mcard"><div class="me">${m.emoji}</div><div class="mt"><h3>${esc(m.he)}</h3><p>${esc(m.group)}${m.level > 1 ? ` · <span class="lk">${'⭐'.repeat(m.level)} ${t('harder')}</span>` : ''}</p>
      <div class="modes"><a href="#/m/${m.id}/guided">🧭 ${t('guided')}</a><a href="#/m/${m.id}/errors">🔎 ${t('errors')}</a><a href="#/m/${m.id}/exam">⏱️ ${t('exam')}</a></div>
      <div class="modes sm"><a href="#/rep/m/${m.id}">📚 הכנה מהרפרטואר</a>${S.focus === m.id ? '<span class="pinned">📌 נעול</span>' : `<a href="#/focus/${m.id}">📌 לנעול עד שליטה</a>`}</div>${m.source === 'prof' ? '<span class="prof">📝 מדף התרגול של המרצה</span>' : ''}</div></article>`;
    const catRows = Object.entries(S.cats).filter(([, v]) => v.err + v.ok).sort((a, b) => b[1].err - a[1].err).slice(0, 6);
    shell(`<section class="hero"><div class="eyebrow">MOREH DERECH EXAM · אתגר המבחן</div><h1>🎓 ${t('title')}</h1><p>${t('sub')}</p>
      <a class="btn tiyul" href="rtg.html" style="margin-top:8px">🌿 ספריית רט״ג וחידוני המדריך למדריך — נקודות למסע</a>
      <a class="btn tiyul" href="sadna.html">✍️ סדנת 180 · 400 — שיטה, כרטיסי אתרים ותרגול כתיבה</a>
      <a class="btn tiyul" href="#/tiyul">🧑‍🏫 הפוך: אני אומר מה אני רוצה — האפליקציה מציעה מסלול</a>
      <div class="lvl"><div class="lvlt"><b>${t('level')} ${L.n} — ${esc(L.he)}</b><bdi dir="ltr">${S.xp}${L.to ? ' / ' + L.to : ''} XP</bdi></div><div class="lb"><i style="width:${L.pct}%"></i></div></div></section>
      <a class="btn rep-cta" href="#/rep">📚 הרפרטואר שלי${repDue ? ` — <b>${repDue}</b> לחזור היום` : ' — אתר קבוע לכל סוג יחידה'}</a>
      ${focusHtml() || `<section class="daily"><div class="eyebrow">☀️ ${t('today')}</div><h2>${daily.emoji} ${esc(daily.he)}</h2><p>${esc(daily.brief)}</p>
        <div class="modes big"><a href="#/m/${daily.id}/guided">🧭 ${t('guided')}</a><a href="#/m/${daily.id}/errors">🔎 ${t('errors')}</a><a href="#/m/${daily.id}/exam">⏱️ ${t('exam')}</a></div>
        <p class="muted">💡 הנושא מתחלף כל יום. כדי להתקדם באמת: 📌 נועלים נושא אחד עד שליטה.</p></section>`}
      <h2 class="sec">🗺️ ${t('missions')} — ${esc(DATA.he)}</h2>
      ${regionNav()}
      <div id="homeMap"></div>
      <div class="mlist">${DATA.missions.map(card).join('')}</div>
      ${savedHtml()}
      <h2 class="sec">📈 ${t('progress')}</h2>
      <section class="panel"><h3>🎯 ${t('weak')}</h3>${rec ? `<p>הכי הרבה טעויות: <b>${esc(rec.he)}</b> (${rec.count}).</p>${rec.sets.length ? `<a class="btn" href="#/m/${daily.id}/errors/${rec.sets[0]}">🔎 תרגול ממוקד</a>` : ''}` : `<p class="muted">${t('noweak')}</p>`}
        ${catRows.length ? `<ul class="stats">${catRows.map(([k, v]) => `<li><span>${esc(C.CATS[k] || k)}</span><span class="sb"><i style="width:${Math.round(100 * v.ok / (v.ok + v.err))}%"></i></span><small>${v.ok}✔ ${v.err}✗</small></li>`).join('')}</ul>` : ''}</section>
      <section class="panel"><h3>🏅 ${t('badges')}</h3><div class="bdg">${Object.entries(BADGES).map(([k, b]) => `<div class="b ${S.badges.includes(k) ? 'on' : ''}" title="${esc(b[2])}"><span>${b[0]}</span><small>${esc(b[1])}</small></div>`).join('')}</div></section>
      <p class="foot">${t('indicative')}<br>📄 ${MODELS.models.school5.sources.map(s => `<a href="https://drive.google.com/open?id=${esc(s.id)}" target="_blank" rel="noopener">${esc(s.title)}</a>`).join(' · ')}</p>`);
    mapBox($('#homeMap'), {});
    wireSaved(); wireRegions();
    const uf = $('#unfocus'); if (uf) uf.addEventListener('click', () => { S.focus = null; save(); viewHome(); });
  }

  function missionHead(m, mode) {
    const model = MODELS.models.school5;
    return `<section class="brief"><div class="eyebrow">${m.emoji} ${esc(DATA.he)} · ${esc(m.group)}</div><h1>${esc(m.he)}</h1><p>${esc(m.brief)} ${esc(model.day.he)}</p>
      <nav class="mtabs">${[['guided', '🧭', t('guided')], ['errors', '🔎', t('errors')], ['exam', '⏱️', t('exam')]].map(([k, i, l]) => `<a href="#/m/${m.id}/${k}" ${mode === k ? 'aria-current="page"' : ''}>${i} ${l}</a>`).join('')}</nav></section>`;
  }

  // ===== Mes parcours (מסלולים שמורים) : enregistrés dans le téléphone, exportables en fichier, imprimables en PDF =====
  // Un parcours enregistré = la mission (ou le טיול « à l'envers ») + tout le brouillon : sites, ordre, לוח זמנים,
  // temps Google saisis et interventions écrites. Il devient une mission à part (id « s… ») qu'on peut rouvrir et modifier.
  const clone = o => JSON.parse(JSON.stringify(o || {}));
  const isSaved = m => /^s_/.test(m.id || '');
  const savedList = () => (S.saved || (S.saved = []));
  function savedMission(id) { const e = savedList().find(x => x.id === id); return e ? Object.assign({}, e.mission, { id: e.id, he: e.name }) : null; }
  function storeSaved(entry) {
    const L = savedList(), i = L.findIndex(x => x.id === entry.id);
    if (i >= 0) L[i] = entry; else L.unshift(entry);
    S.drafts[entry.id] = clone(entry.draft); save();
  }
  function saveFlow(m, D) {
    const box = $('#saveForm'); if (!box) return;
    if (isSaved(m)) { const e = savedList().find(x => x.id === m.id); if (e) { e.draft = clone(D); e.at = Date.now(); save(); toast('💾 נשמר'); } return; }
    const def = (m.group || '') + ' · ' + new Date().toLocaleDateString('he-IL');
    box.innerHTML = `<div class="panel saveform"><label class="fl">שם למסלול<input id="svName" value="${esc(m.he.replace(/^הטיול שלי: /, ''))}" placeholder="${esc(def)}" maxlength="80"></label>
      <div class="acts"><button type="button" class="btn" id="svOk">💾 לשמור</button><button type="button" class="btn ghost" id="svNo">ביטול</button></div>
      <p class="muted">נשמר בטלפון הזה בלבד (לא נשלח לשום מקום). אפשר אחר כך להוריד קובץ ולשלוח למדריך אחר.</p></div>`;
    $('#svName').focus();
    $('#svNo').addEventListener('click', () => { box.innerHTML = ''; });
    $('#svOk').addEventListener('click', () => {
      const name = $('#svName').value.trim() || def, id = 's_' + Date.now().toString(36);
      const mission = clone(m); delete mission.id;
      storeSaved({ v: 1, id, name, at: Date.now(), region: DATA.region, mission, draft: clone(D) });
      toast('💾 המסלול נשמר — ״המסלולים שלי״ במסך הראשי');
      location.hash = location.hash.replace('#/m/' + m.id + '/', '#/m/' + id + '/');
    });
  }
  function exportSaved(e) {
    const blob = new Blob([JSON.stringify(Object.assign({ app: 'moreh-derech-exam' }, e), null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    // nom ASCII : certains navigateurs remplacent un nom en hébreu par « download »
    const ascii = e.name.normalize('NFKD').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
    a.download = 'maslul-' + new Date(e.at || Date.now()).toISOString().slice(0, 10) + (ascii ? '-' + ascii : '') + '-' + e.id.replace(/^s_/, '') + '.json';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function importSaved(file) {
    const rd = new FileReader();
    const bad = () => toast('⚠️ הקובץ לא מתאים (מסלול של אתגר המבחן)');
    rd.onload = () => {
      let e; try { e = JSON.parse(rd.result); } catch (err) { return bad(); }
      if (!e || e.app !== 'moreh-derech-exam' || !e.mission || !e.draft || !Array.isArray(e.mission.slots)) return bad();
      e.region = regionById(e.region) ? e.region : 'golan_south';   // anciens fichiers : sud du Golan
      const back = DATA.region;
      loadRegion(e.region).then(() => {
        const ids = Object.values(e.draft.picks || {}).concat((e.draft.plan || []).map(r => r.site));
        if (!ids.every(id => !id || P[id])) return loadRegion(back).then(bad);
        delete e.app; e.id = 's_' + Date.now().toString(36); e.at = Date.now(); e.name = String(e.name || 'מסלול').slice(0, 80);
        storeSaved(e); return loadRegion(back).then(() => { toast('📥 המסלול נוסף'); viewHome(); });
      }).catch(bad);
    };
    rd.readAsText(file);
  }
  function savedHtml() {
    const L = savedList();
    return `<section class="panel saved"><h3>💾 המסלולים שלי</h3>
      ${L.length ? `<ul class="svl">${L.map(e => { const D = S.drafts[e.id] || e.draft || {}, n = new Set(Object.values(D.picks || {}).filter(Boolean)).size;
        return `<li><a class="svn" href="#/m/${e.id}/guided/2"><b>${esc(e.name)}</b><small>${esc((regionById(e.region) || {}).he || '')} · ${n} אתרים · ${(D.plan || []).length} שורות בלוח · ${new Date(e.at).toLocaleDateString('he-IL')}</small></a>
          <span class="sva"><a class="mini" href="#/m/${e.id}/print" aria-label="PDF">🖨️</a><button type="button" class="mini" data-exp="${e.id}" aria-label="להוריד קובץ">⬇️</button><button type="button" class="mini" data-rm="${e.id}" aria-label="מחיקה">🗑️</button></span></li>`; }).join('')}</ul>`
        : '<p class="muted">עוד אין מסלולים שמורים. בתוך משימה: ״💾 לשמור את המסלול״.</p>'}
      <label class="mini imp">📥 לייבא קובץ מסלול<input type="file" id="svImp" accept="application/json,.json" hidden></label></section>`;
  }
  function wireSaved() {
    $$('[data-exp]').forEach(b => b.addEventListener('click', () => { const e = savedList().find(x => x.id === b.dataset.exp); if (e) exportSaved(Object.assign({}, e, { draft: S.drafts[e.id] || e.draft })); }));
    $$('[data-rm]').forEach(b => b.addEventListener('click', () => {
      const e = savedList().find(x => x.id === b.dataset.rm); if (!e || !confirm('למחוק את המסלול ״' + e.name + '״?')) return;
      S.saved = savedList().filter(x => x.id !== e.id); delete S.drafts[e.id]; save(); viewHome();
    }));
    const imp = $('#svImp'); if (imp) imp.addEventListener('change', () => { if (imp.files[0]) importSaved(imp.files[0]); });
  }

  // ===== Version imprimable (PDF) : tout le parcours sur des pages blanches =====
  function viewPrint(m) {
    const D = S.drafts[m.id] || {}, model = MODELS.models.school5, start = startOf(m), fin = endOf(m);
    const order = visitOrder(m, D), legsL = C.legs(order, DATA, start), last = P[order[order.length - 1]];
    if (fin && last) legsL.push({ from: last, to: fin, km: C.distanceKm(last, fin), drive: C.driveMin(last, fin, DATA) });
    const own = D.drive || {};
    const dur = r => { const a = C.toMin(r.start), b = C.toMin(r.end); return a !== null && b !== null && b >= a ? (b - a) + ' דק׳' : ''; };
    const unit = (u, title) => !u || !(u.site || u.text) ? '' : `<section class="pu"><h3>${esc(title)}${u.site && P[u.site] ? ' — ' + esc(P[u.site].he) : ''}</h3>
      <p class="meta">${[u.place && '📍 ' + esc(u.place), u.minutes && '⏱️ ' + esc(u.minutes) + ' דק׳', u.method && '🧰 ' + esc(u.method), u.topic && '🎯 ' + esc(u.topic)].filter(Boolean).join(' · ')}</p>
      ${u.text ? `<div class="ptext"><p>${esc(u.text).replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>')}</p></div><p class="meta">${C.wordCount(u.text)} מילים</p>` : ''}</section>`;
    document.body.classList.add('print-view');
    app.innerHTML = `<div class="noprint pbar"><a class="btn ghost" href="#/m/${m.id}/guided/2">→ ${t('back')}</a><button type="button" class="btn" id="doPrint">🖨️ להדפיס / לשמור PDF</button></div>
      <article class="printdoc">
        <header><h1>${esc(m.he)}</h1><p>${esc(DATA.he)} · ${esc(m.group || '')} · ${new Date().toLocaleDateString('he-IL')}</p><p class="meta">${esc(m.brief || '')}</p></header>
        <section><h2>🗺️ המסלול</h2><ol class="pseq">${start ? `<li value="0">${esc(start.he)} — מפגש</li>` : ''}${order.map(id => `<li>${esc(P[id].he)}</li>`).join('')}${fin && fin !== start ? `<li>${esc(fin.he)} — פיזור</li>` : ''}</ol>
          ${legsL.length ? `<table><thead><tr><th>נסיעה</th><th>זמן</th><th>ק״מ</th></tr></thead><tbody>${legsL.map(l => { const d = C.driveMin(l.from, l.to, DATA, own);
            return `<tr><td>${esc(l.from.short || l.from.he)} ← ${esc(l.to.short || l.to.he)}</td><td>${d ? d.min + ' דק׳' + (d.src === 'google' ? ' (Google)' : '') : '—'}</td><td>${d && d.km ? d.km : '~' + l.km}</td></tr>`; }).join('')}</tbody></table>
          <p class="meta">זמני נסיעה: הערכה ברכב לפי מפת הכבישים (OpenStreetMap, בלי פקקים), אלא אם צוין Google.</p>` : ''}</section>
        <section><h2>🕘 לוח זמנים</h2>${(D.plan || []).length ? `<table class="ptab"><thead><tr><th>התחלה</th><th>סיום</th><th>משך</th><th>פירוט המסלול</th><th>תיאומים ומנהלות</th></tr></thead><tbody>
          ${D.plan.map(r => `<tr><td>${esc(r.start || '')}</td><td>${esc(r.end || '')}</td><td>${dur(r)}</td><td>${esc(r.what || '')}</td><td>${esc(r.log || '')}</td></tr>`).join('')}</tbody></table>` : '<p class="meta">עוד לא מולא.</p>'}</section>
        <section><h2>🧾 לוגיסטיקה</h2>${order.map(id => { const L2 = P[id].logistics2 || {}, v = x => x && x.he ? esc(x.he) : '';
          return `<div class="plog"><b>${esc(P[id].he)}</b><ul>${[['🚗 מעיר מרכזית קרובה', L2.cityDrive], ['שעות', L2.hours], ['תשלום', L2.price], ['שירותים', L2.toilets], ['חניה לאוטובוס', L2.parking], ['קופה', L2.queue], ['טלפון', L2.phone], ['קבוצות', L2.group]].filter(([, x]) => v(x)).map(([k, x]) => `<li><b>${k}:</b> ${v(x)}${x.status === 'unknown' ? ' (לברר)' : ''}</li>`).join('')}</ul></div>`; }).join('') || '<p class="meta">—</p>'}</section>
        <section><h2>🎤 יחידות הדרכה</h2>${(m.slots.map((sl, i) => unit((D.units || {})[sl.id], (i + 1) + '. ' + sl.he)).join('') + unit(D.long, '★ ' + ((m.long && m.long.he) || 'יחידה מורחבת'))) || '<p class="meta">עוד לא נכתבו (שלבים 3–4).</p>'}</section>
        <footer class="meta">מורה דרך EXAM · ${esc(model.day.he)}</footer>
      </article>`;
    window.scrollTo(0, 0);
    $('#doPrint').addEventListener('click', () => window.print());
  }

  // ===== MODE 1 : entraînement guidé =====
  function viewGuided(m, step) {
    const D = S.drafts[m.id] || (S.drafts[m.id] = { picks: {}, plan: [], units: {}, long: {}, hint: {} });
    step = Math.max(1, Math.min(4, +step || 1));
    const steps = ['בחירת אתרים', 'לוח זמנים', 'יחידה קצרה', 'יחידה מורחבת'];
    shell(missionHead(m, 'guided') + `<ol class="stepper">${steps.map((s, i) => `<li class="${i + 1 === step ? 'on' : i + 1 < step ? 'done' : ''}"><a href="#/m/${m.id}/guided/${i + 1}">${i + 1}. ${s}</a></li>`).join('')}</ol><div class="savebar"><a class="btn ghost" href="#/m/${m.id}/print">🖨️ PDF</a><button type="button" class="btn ghost" id="saveM">💾 ${isSaved(m) ? 'לשמור שינויים' : 'לשמור את המסלול'}</button></div><div id="saveForm"></div><div id="stepBody"></div>
      <div class="nav2">${step > 1 ? `<a class="btn ghost" href="#/m/${m.id}/guided/${step - 1}">${t('prev')}</a>` : '<span></span>'}${step < 4 ? `<a class="btn" href="#/m/${m.id}/guided/${step + 1}">${t('next')} ←</a>` : `<a class="btn" href="#/m/${m.id}/exam">⏱️ ${t('exam')}</a>`}</div>`, { back: '#/' });
    $('#saveM').addEventListener('click', () => saveFlow(m, D));
    const body = $('#stepBody');
    if (step === 1) stepSites(m, D, body);
    if (step === 2) stepPlan(m, D, body);
    if (step === 3) stepShort(m, D, body);
    if (step === 4) stepLong(m, D, body);
  }
  const placeChoices = () => DATA.roads.map(r => r.id).concat(DATA.sites.map(s => s.id));

  function stepSites(m, D, body) {
    let active = null;
    const marks = () => { const o = {}; m.slots.forEach((s, i) => { if (D.picks[s.id] && P[D.picks[s.id]].type === 'site') o[D.picks[s.id]] = String(i + 1); }); if (D.picks.long) o[D.picks.long] = '★'; return o; };
    const draw = (res) => {
      const row = (sl, i, label) => {
        const r = res && res.find(x => x.slot === sl.id);
        return `<li class="slot ${active === sl.id ? 'act' : ''} ${r ? (r.ok ? 'ok' : 'bad') : ''}"><div class="sh"><b>${label}</b> ${esc(sl.he)}</div>
          <div class="sp"><select data-slot="${sl.id}" aria-label="${esc(sl.he)}"><option value="">— בחירה —</option>${placeChoices().map(id => `<option value="${id}" ${D.picks[sl.id] === id ? 'selected' : ''}>${esc(P[id].short)}${P[id].type === 'road' ? ' 🚌' : ''}</option>`).join('')}</select>
          <button type="button" class="pin" data-act="${sl.id}" aria-label="בחירה על המפה">📍</button></div>
          ${D.hint[sl.id] ? `<p class="hint">💡 ${esc(hintFor(sl, D.hint[sl.id]))}</p>` : ''}${r ? `<p class="fb">${r.ok ? '✔' : '✗'} ${esc(r.he)}</p>` : ''}
          <button type="button" class="mini" data-hint="${sl.id}">💡 ${t('hint')}${D.hint[sl.id] ? ' ' + D.hint[sl.id] + '/3' : ''}</button></li>`;
      };
      body.innerHTML = `<p class="lead">לכל יחידה בוחרים אתר מתאים. כל יחידה בנקודה אחרת, והמורחבת — באתר ״שלא נכלל ביחידות הקצרות״. אפשר ללחוץ 📍 ואז על נקודה במפה.</p>
        <div id="sMap"></div><ol class="slots">${m.slots.map((s, i) => row(s, i, (i + 1) + '.')).join('')}${row(Object.assign({ id: 'long' }, m.long), 0, '★')}</ol>
        <div class="acts"><button type="button" class="btn" id="chk">✔ ${t('check')}</button><button type="button" class="btn ghost" id="mdl">👀 ${t('model')}</button><button type="button" class="btn ghost" id="rst">↺ ${t('reset')}</button></div><div id="out"></div>`;
      mapBox($('#sMap', body), { mark: marks(), pick: active ? id => { D.picks[active] = id; active = null; save(); draw(); } : null });
      $$('select[data-slot]', body).forEach(sel => sel.addEventListener('change', () => { D.picks[sel.dataset.slot] = sel.value; save(); draw(); }));
      $$('[data-act]', body).forEach(b => b.addEventListener('click', () => { active = active === b.dataset.act ? null : b.dataset.act; draw(); toast(active ? 'לחצו על אתר במפה' : ''); }));
      $$('[data-hint]', body).forEach(b => b.addEventListener('click', () => { const k = b.dataset.hint; D.hint[k] = Math.min(3, (D.hint[k] || 0) + 1); save(); draw(res); }));
      $('#chk', body).addEventListener('click', () => {
        const r = C.checkSlots(m, D.picks, DATA);
        r.forEach(x => { noteSite(x.site, x.ok); if (x.ok) { award(`${m.id}:slot:${x.slot}`, 10); noteOk('site'); } else noteErr(x.cat); });
        if (r.every(x => x.ok)) { badge('first'); celebrate('✔ כל האתרים מתאימים!'); }
        draw(r);
      });
      $('#mdl', body).addEventListener('click', () => {
        $('#out', body).innerHTML = `<div class="panel"><h3>👀 ${t('model')}</h3><ol>${m.slots.map(s => `<li><b>${s.best && P[s.best] ? esc(P[s.best].short) : '— אין בחומר הקורס אתר מוכח'}</b> — ${esc(s.why || '')}</li>`).join('')}<li>★ <b>${m.long.best && P[m.long.best] ? esc(P[m.long.best].short) : '—'}</b>${m.long.trap ? ' — ⚠️ ' + esc(m.long.trap) : ''}</li></ol></div>`;
      });
      $('#rst', body).addEventListener('click', () => { D.picks = {}; D.hint = {}; save(); draw(); });
    };
    draw();
  }
  function hintFor(sl, lvl) {
    const need = sl.need.map(n => ({ road: 'מקטע נסיעה (הדרכת דרך)', view: 'נקודת תצפית', yom_kippur: 'מלחמת יום הכיפורים', christianity: 'נצרות', hellenistic_roman: 'התקופה ההלניסטית-רומית', new_testament: 'הברית החדשה', city: 'עיר עתיקה', judaism: 'יהדות', geology: 'גאולוגיה', synagogue: 'בית כנסת עתיק' }[n] || tagLabel(n).replace(/^\S+\s/, ''))).join(' / ');
    if (lvl === 1) return 'מה הנושא? ' + need + '.';
    const cands = Object.values(P).filter(p => C.fits(p, sl.need)).map(p => p.short);
    if (lvl === 2) return 'מועמדים: ' + cands.join(', ') + '.';
    return (sl.best && P[sl.best] ? P[sl.best].short : 'אין בחומר הקורס אתר מוכח') + ' — ' + (sl.why || sl.he);
  }

  // Une étape du programme = une carte : n°, heures en gros (début → fin · durée), quoi, logistique, site, poubelle.
  function planRow(r, i, sites) {
    const a = C.toMin(r.start), b = C.toMin(r.end), dur = a !== null && b !== null && b >= a ? (b - a) + ' דק׳' : '';
    return `<div class="pr" data-i="${i}">
      <div class="prh"><span class="prn">${i + 1}</span>${timeButton('start:' + i, r.start, 'שעת התחלה')}<span class="arr">←</span>${timeButton('end:' + i, r.end, 'שעת סיום')}<span class="dur">${dur}</span><button type="button" class="del" data-del="${i}" aria-label="מחיקה">🗑️</button></div>
      <input aria-label="פירוט המסלול" data-k="what" value="${esc(r.what)}" placeholder="מה עושים: נסיעה / הדרכה / ארוחה…">
      <input aria-label="תיאומים ומנהלות" data-k="log" value="${esc(r.log)}" placeholder="תיאומים ומנהלות: תשלום, שירותים, תיאום…">
      ${sites ? `<select aria-label="אתר" data-k="site"><option value="">📍 אתר (אם זו הדרכה באתר)</option>${sites.map(s => `<option value="${s.id}" ${r.site === s.id ? 'selected' : ''}>${esc(s.short)}</option>`).join('')}</select>` : ''}</div>`;
  }
  // Infos pour construire le programme : sites choisis à l'étape 1 (heures, toilettes, parking) + trajets à vérifier.
  // Ordre des visites (modifiable avec ▲ ▼) : D.order, complété par les sites choisis à l'étape 1.
  function visitOrder(m, D) {
    const picked = [...new Set(m.slots.map(s => D.picks[s.id]).concat([D.picks.long]).filter(Boolean))].filter(id => P[id] && P[id].type === 'site');
    const kept = (D.order || []).filter(id => picked.includes(id));
    return kept.concat(picked.filter(id => !kept.includes(id)));
  }
  function planInfoHtml(m, D) {
    const sites = visitOrder(m, D);
    if (!sites.length) return '<p class="muted">בחרו אתרים בשלב 1 כדי לראות כאן שעות, שירותים וחניה.</p>';
    const start = startOf(m), fin = endOf(m);
    const L = C.legs(sites, DATA, start);
    const last = P[sites[sites.length - 1]];
    const back = fin ? { from: last, to: fin, km: C.distanceKm(last, fin), nav: C.navLinks(last, fin) } : null;
    const own = D.drive || {};
    const leg = l => { const k = l.from.id + '>' + l.to.id, d = C.driveMin(l.from, l.to, DATA, own), est = C.driveMin(l.from, l.to, DATA);
      return `<li data-leg="${k}"><span>${esc(l.from.short || l.from.he)} ← ${esc(l.to.short || l.to.he)}</span>
        <span class="drv">${d ? `🚗 <b>${d.min} דק׳</b> ${d.src === 'google' ? '(Google)' : `· ${est.km} ק״מ בכביש (הערכה)`}` : `~${l.km} ק״מ אווירי`}
        · <a href="${l.nav.google}" target="_blank" rel="noopener">לבדוק ב-Google</a>
        · <label class="gmin">Google: <input data-gmin="${k}" value="${esc(own[k] || '')}" placeholder="${est ? est.min : ''}" inputmode="numeric" size="3" aria-label="דקות לפי Google"> דק׳</label></span></li>`; };
    return `<details class="panel info" open><summary><b>📋 מידע לתכנון — האתרים שבחרתם</b></summary>
      <div id="pMap"></div>
      <p class="muted">סדר הביקור: שנו עם החצים ▲ ▼ — המספרים על המפה והנסיעות מתעדכנים. <button type="button" class="mini" data-autoorder>🧭 סדר הגיוני אוטומטי</button> <button type="button" class="mini" data-fillplan>📋 למלא את הלוח לפי הסדר</button></p>
      ${sites.map((id, i) => siteBlock(P[id], i + 1, { up: i > 0, down: i < sites.length - 1 })).join('')}
      <h4>🚌 נסיעות — לפי סדר הבחירה (אפשר לשנות בלוח)</h4><ul class="legs">${L.map(leg).join('')}${back ? leg(back) : ''}</ul>
      <p class="muted">זמני הנסיעה נכנסים ללוח לבד (״📋 למלא את הלוח לפי הסדר״): שורת נסיעה מתחילה כשהשורה הקודמת נגמרת ונמשכת זמן הנסיעה. ההערכה מחושבת על מפת הכבישים (OpenStreetMap, ברכב, בלי פקקים); פתחו ״לבדוק ב-Google״ וכתבו את הדקות של Google — הן מחליפות את ההערכה. אוטובוס איטי יותר מרכב. במבחן אין אפליקציה — כדאי לזכור סדרי גודל.</p></details>`;
  }
  function stepPlan(m, D, body) {
    const model = MODELS.models.school5;
    if (!D.plan.length) D.plan = [{ start: model.day.start, end: '', what: 'מפגש ואיסוף: ' + ((startOf(m) || {}).he || ''), log: 'לבדוק שכולם הגיעו' }];
    D.drive = D.drive || {};
    const draw = res => {
      C.reflowPlan(D.plan, DATA, D.drive);
      body.innerHTML = `<p class="lead">${esc(model.day.he)} עמודת המשך מחושבת לבד. כל שורה מתחילה בשעת הסיום של הקודמת. שורות הנסיעה מתעדכנות לבד לפי זמן הנסיעה.</p>
        ${planInfoHtml(m, D)}
        <div class="plan">${D.plan.map((r, i) => planRow(r, i, DATA.sites)).join('')}</div>
        <div class="acts"><button type="button" class="btn ghost" id="add">➕ שורה</button><button type="button" class="btn" id="chk">✔ ${t('check')}</button><button type="button" class="btn ghost" id="hnt">💡 ${t('hint')}</button><button type="button" class="btn ghost" id="mdl">👀 דוגמה מהקורס</button><button type="button" class="btn ghost" id="rst">↺ ${t('reset')}</button></div>
        <div id="out">${res ? `<div class="panel"><h3>תוצאה: ${Math.round(res.frac * 100)}%</h3>${checklist(res, true)}</div>` : ''}</div>`;
      const setRow = (i, k, v) => { D.plan[i][k] = v; if (k === 'end' && D.plan[i + 1] && !D.plan[i + 1].start) D.plan[i + 1].start = v; save(); draw(res); };
      $$('.pr input, .pr select', body).forEach(inp => inp.addEventListener('change', () => setRow(+inp.closest('.pr').dataset.i, inp.dataset.k, inp.value.trim())));
      wireClocks(body, (key, v) => { const [k, i] = key.split(':'); setRow(+i, k, v); });
      const vo = visitOrder(m, D);
      if ($('#pMap', body)) mapBox($('#pMap', body), { route: true, start: startOf(m), end: endOf(m), mark: Object.fromEntries(vo.map((id, i) => [id, String(i + 1)])), onRoute: geo => {
        const tot = $('.legs', body); if (tot) tot.insertAdjacentHTML('afterend', `<p class="muted osrm-tot">סה״כ נסיעה לפי OSRM: ${geo.km} ק״מ · ~${Math.floor(geo.min / 60)}:${String(geo.min % 60).padStart(2, '0')} שעות (הערכה ללא פקקים — לבדוק גם ב-Google)</p>`);
      } });
      const ao = $('[data-autoorder]', body); if (ao) ao.addEventListener('click', () => { D.order = C.orderSites(vo.map(id => P[id]), startOf(m), endOf(m)).map(s => s.id); save(); draw(res); toast('🧭 סודר לפי קרבה'); });
      const fp = $('[data-fillplan]', body); if (fp) fp.addEventListener('click', () => {
        const filled = D.plan.filter(r => r.what && !/^מפגש/.test(r.what)).length;
        if (filled && !confirm('להחליף את הלוח הנוכחי בברירת מחדל לפי הסדר?')) return;
        D.plan = C.draftPlan(vo.map(id => P[id]), { start: startOf(m), end: endOf(m), startTime: model.day.start, endTime: model.day.end, data: DATA, own: D.drive }); save(); draw(res); toast('📋 הלוח מולא עם זמני הנסיעה — עכשיו שעות הסיום באתרים');
      });
      $$('[data-gmin]', body).forEach(inp => inp.addEventListener('change', () => { const v = parseInt(inp.value, 10); if (v > 0 && v < 600) D.drive[inp.dataset.gmin] = v; else delete D.drive[inp.dataset.gmin]; save(); draw(res); }));
      $$('[data-mv]', body).forEach(b => b.addEventListener('click', () => {
        const [id, d] = b.dataset.mv.split(':'), o = visitOrder(m, D), i = o.indexOf(id), j = i + (+d);
        if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; D.order = o; save(); draw(res);
        const el = $(`[data-mv="${id}:${d}"]`, body); if (el) el.scrollIntoView({ block: 'center' });
      }));
      $$('[data-del]', body).forEach(b => b.addEventListener('click', () => {
        const r = D.plan[+b.dataset.del];
        if ((r.what || r.log || r.site) && !confirm('למחוק את השורה ״' + (r.what || r.start) + '״?')) return;
        D.plan.splice(+b.dataset.del, 1);
        if (!D.plan.length) D.plan.push({ start: model.day.start, end: '', what: 'מפגש ואיסוף: ' + ((startOf(m) || {}).he || ''), log: 'לבדוק שכולם הגיעו' });   // jamais de tableau vide
        save(); draw();
      }));
      $('#add', body).addEventListener('click', () => { const last = D.plan[D.plan.length - 1]; D.plan.push({ start: last ? last.end : '', end: '', what: '', log: '' }); save(); draw(); });
      $('#rst', body).addEventListener('click', () => { if (!confirm('למחוק את כל לוח הזמנים ולהתחיל מחדש?')) return; D.plan = []; save(); stepPlan(m, D, body); });
      $('#hnt', body).addEventListener('click', () => { $('#out', body).innerHTML = `<div class="panel"><h3>💡 שיעור 26 — כתיבת לו״ז</h3><ul class="tips">${MODELS.planRules.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${srcLink('lesson26')}${MODELS.examRules ? `<h4>📋 מדף המבחן</h4><ul class="tips">${MODELS.examRules.tips.slice(3).map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`; });
      $('#mdl', body).addEventListener('click', () => {
        $('#out', body).innerHTML = `<div class="panel"><h3>👀 דוגמה מהשיעור: ״מקורות הירקון״ (משפחות)</h3><p class="muted">זו דוגמת המרצה מהקורס, לא תשובה למשימה הזו — כדי לראות את הצורה.</p>
          <ul class="ex"><li>08:00 · מסוף אוטובוסים — איסוף · לבדוק שכולם הגיעו</li><li>08:00–08:30 · נסיעה לפארק לאומי מגדל צדק</li><li>08:30–10:00 · מגדל צדק — סיפור המקום ותצפית · תשלום כניסה, שירותים</li><li>…</li><li>12:30–13:30 · ארוחת צהריים — עצמית, אין מקורות אוכל במקום</li><li>…</li><li>17:30–18:00 · נסיעה לקניון — פיזור</li></ul>${srcLink('lesson26')}</div>`;
      });
      $('#chk', body).addEventListener('click', () => {
        const sites = Object.values(D.picks).filter(Boolean);
        const r = C.checkPlan(D.plan, { model, data: DATA, sites, own: D.drive });
        r.items.forEach(x => x.ok ? noteOk(x.cat || 'time') : noteErr(x.cat));
        if (r.frac >= .8) { award(`${m.id}:plan`, 40); badge('clock'); }
        draw(r);
      });
    };
    draw();
  }

  function unitStep(m, D, body, kind) {
    const model = MODELS.models.school5, long = kind === 'long';
    const slotId = long ? 'long' : (D.cur || m.slots[0].id);
    const sl = long ? m.long : m.slots.find(s => s.id === slotId);
    const u = long ? D.long : (D.units[slotId] || (D.units[slotId] = {}));
    if (!u.site && D.picks[slotId]) u.site = D.picks[slotId];
    const draw = (res, extra) => {
      const modelFor = () => C.modelFor(DATA, u.site, sl.need, long);
      body.innerHTML = `${long ? '' : `<div class="unitsel">${m.slots.map((s, i) => `<button type="button" class="${s.id === slotId ? 'on' : ''}" data-u="${s.id}">${i + 1}</button>`).join('')}</div>`}
        <p class="lead"><b>${esc(sl.he)}</b>${!u.site ? ' — בחרו אתר (או חזרו לשלב 1).' : ''}</p><div id="ed"></div>
        <div class="acts"><button type="button" class="btn" id="chk">✔ ${t('check')}</button><button type="button" class="btn ghost" id="imp">✨ ${t('improve')}</button><button type="button" class="btn ghost" id="mdl">👀 ${t('model')}</button><button type="button" class="btn ghost" id="cmp">⚖️ ${t('compare')}</button><button type="button" class="btn ghost" id="rst">↺ ${t('reset')}</button></div>
        <div id="out">${res ? `<div class="panel"><h3>תוצאה: ${Math.round(res.frac * 100)}%</h3>${checklist(res, true)}</div>` : ''}${extra || ''}</div>`;
      editor($('#ed', body), u, { kind, siteChoices: placeChoices(), onChange: save });
      $$('[data-u]', body).forEach(b => b.addEventListener('click', () => { D.cur = b.dataset.u; save(); unitStep(m, D, body, kind); }));
      const ctx = () => ({ model, data: DATA, need: sl.need, shortSites: long ? m.slots.map(s => (D.units[s.id] || {}).site || D.picks[s.id]).filter(Boolean) : null });
      $('#chk', body).addEventListener('click', () => {
        const r = C.checkUnit(Object.assign({ kind }, u), ctx());
        r.items.forEach(x => x.ok ? (x.part && noteOk(x.part === 'fit' ? 'site' : x.part)) : noteErr(x.cat));
        noteSite(u.site, r.frac >= .85);
        if (r.frac >= .85) {
          award(`${m.id}:${slotId}:${u.site}`, long ? 50 : 30);
          if (long) badge('long'); else if (P[u.site] && P[u.site].type === 'road') badge('road');
          const n = C.wordCount(u.text); if (!long && n >= 170 && n <= 180) badge('w180');
        }
        draw(r);
      });
      $('#imp', body).addEventListener('click', () => { const r = C.checkUnit(Object.assign({ kind }, u), ctx()); draw(r, `<div class="panel"><h3>✨ ${t('improve')}</h3>${improveTips(r)}</div>`); });
      const modelHtml = mo => mo ? `<p class="meta">📍 ${esc(mo.place)} · ⏱️ ${mo.minutes} דק׳ · 🧰 ${esc(mo.method)}</p><div class="mtext">${esc(mo.text).replace(/\n\n/g, '</p><p>').replace(/^/, '<p>') + '</p>'}</div><p class="muted">${C.wordCount(mo.text)} מילים · תשובה לדוגמה שנכתבה מחומר הקורס — לא תשובה רשמית.${mo.limited ? ' ⚠️ החומר על האתר הזה חלקי (טרם אומת).' : ''}</p><div class="srcs">${(mo.src || []).map(k => srcLink(k)).join('')}</div>` : '<p class="muted">אין עדיין תשובה לדוגמה לאתר הזה במשימה הזו.</p>';
      $('#mdl', body).addEventListener('click', () => { draw(null, `<div class="panel"><h3>👀 ${t('model')}</h3>${modelHtml(modelFor())}</div>`); });
      $('#cmp', body).addEventListener('click', () => { draw(null, `<div class="cmp"><div class="panel"><h3>${t('mine')} (${C.wordCount(u.text)})</h3><div class="mtext"><p>${esc(u.text || '—').replace(/\n\n/g, '</p><p>')}</p></div></div><div class="panel"><h3>👀 ${t('model')}</h3>${modelHtml(modelFor())}</div></div>`); });
      $('#rst', body).addEventListener('click', () => { Object.keys(u).forEach(k => { if (k !== 'site') delete u[k]; }); save(); draw(); });
    };
    draw();
  }
  const stepShort = (m, D, body) => unitStep(m, D, body, 'short');
  const stepLong = (m, D, body) => unitStep(m, D, body, 'long');

  // ===== MODE 2 : trouve les erreurs =====
  function viewErrors(m, setId) {
    const sets = DATA.errorSets;
    const set = sets.find(s => s.id === setId) || sets[0];
    const picks = {};
    shell(missionHead(m, 'errors') + `<div class="esets">${sets.map(s => `<a href="#/m/${m.id}/errors/${s.id}" class="${s.id === set.id ? 'on' : ''}">${esc(s.he)}</a>`).join('')}</div>
      <p class="lead">${set.plan ? 'לוח זמנים עם בעיות.' : 'קטע הדרכה עם טעויות.'} לחצו על כל שורה שגויה, ובחרו את סוג הטעות. אחר כך — בדיקה.</p>
      <ol class="eitems">${set.items.map((it, i) => `<li data-i="${i}"><button type="button" class="eit">${esc(it.he)}</button><div class="ecat" hidden>${['period', 'geo', 'chronology', 'orientation', 'time', 'visibility', 'site'].map(c => `<button type="button" data-c="${c}">${esc(C.CATS[c])}</button>`).join('')}</div><div class="eres"></div></li>`).join('')}</ol>
      <div class="acts"><button type="button" class="btn" id="chk">✔ ${t('check')}</button><a class="btn ghost" href="#/m/${m.id}/errors/${set.id}?r=${Date.now()}">↺ ${t('reset')}</a></div><div id="out"></div>`, { back: '#/' });
    $$('.eitems li').forEach(li => {
      const i = +li.dataset.i;
      $('.eit', li).addEventListener('click', () => { if (picks[i]) { delete picks[i]; li.classList.remove('mk'); $('.ecat', li).hidden = true; } else { picks[i] = true; li.classList.add('mk'); $('.ecat', li).hidden = false; } });
      $$('[data-c]', li).forEach(b => b.addEventListener('click', () => { picks[i] = b.dataset.c; $$('[data-c]', li).forEach(x => x.classList.toggle('on', x === b)); }));
    });
    $('#chk').addEventListener('click', () => {
      const g = C.gradeErrors(set, picks);
      let found = 0, missed = 0, fals = 0;
      g.forEach(r => {
        const it = set.items[r.i], li = $(`.eitems li[data-i="${r.i}"]`);
        li.classList.add('r-' + r.result);
        const lab = { found: '✔ נמצאה', missed: '✗ פספוס', false: '✗ זה דווקא נכון', clean: '' }[r.result];
        $('.eres', li).innerHTML = lab ? `<p><b>${lab}</b>${r.catOk === false ? ' · סוג הטעות: ' + esc(C.CATS[it.cat]) : ''}${it.fix ? ' — ' + esc(it.fix) : ''} ${srcLink(it.src, 'מקור')}</p>` : '';
        if (r.result === 'found') { found++; noteOk(it.cat); } if (r.result === 'missed') { missed++; noteErr(it.cat); } if (r.result === 'false') fals++;
      });
      S.found = (S.found || 0) + found; save();
      award(`${set.id}:${found}:${missed}:${fals}`, found * 5);
      if (S.found >= 10) badge('hunter');
      $('#out').innerHTML = `<div class="panel"><h3>${found} נמצאו · ${missed} פוספסו · ${fals} סומנו בטעות</h3>${missed === 0 && fals === 0 ? '<p class="good">🎉 מושלם!</p>' : '<p>אפשר לנסות שוב, או לעבור לסט אחר.</p>'}</div>`;
      if (missed === 0 && fals === 0) celebrate('🔎 מושלם!');
    });
  }

  // ===== MODE 3 : examen blanc =====
  let tick = null;
  // 🎯 Conditions réelles : à la remise seulement, on reconnaît les lieux écrits de mémoire (unités et lignes du לו״ז).
  function recognize(E, m, slots) {
    const sites = DATA.sites, roads = DATA.roads || [];
    slots.forEach(sl => { const u = E.units[sl.id]; if (!u) return; const road = (sl.need || []).includes('road'); u.site = R.matchPlace(u.siteText, road ? roads : sites) || R.matchPlace(u.siteText, road ? sites : roads) || ''; });
    if (E.long) E.long.site = R.matchPlace(E.long.siteText, sites) || '';
    (E.plan || []).forEach(r => { r.site = R.matchPlace(r.what, sites) || ''; });
  }
  // La carte de l'examen : fond de carte seul (villes, routes, relief), échelle, AUCUN point du cours.
  function bareMap(el) {
    el.innerHTML = '<div class="mapwrap"><div class="map" role="application" aria-label="מפה"></div><div class="maplegend">🗺️ כמו המפה המודפסת: ערים וכבישים, בלי נקודות הקורס · 1 ס״מ במפה 1:250,000 = 2.5 ק״מ</div></div>';
    const holder = $('.map', el);
    loadMapLibre().then(ml => {
      const bb = DATA.sites.concat(DATA.anchors || []);
      const map = new ml.Map({ container: holder, style: 'https://tiles.openfreemap.org/styles/liberty', bounds: [[Math.min(...bb.map(p => p.lon)) - .15, Math.min(...bb.map(p => p.lat)) - .1], [Math.max(...bb.map(p => p.lon)) + .15, Math.max(...bb.map(p => p.lat)) + .1]], attributionControl: { compact: true } });
      map.addControl(new ml.NavigationControl({ showCompass: false }), 'top-left');
      map.addControl(new ml.ScaleControl({ maxWidth: 120, unit: 'metric' }), 'bottom-left');
      map.on('error', () => {});
    }).catch(() => { holder.innerHTML = '<p class="panel">המפה לא נטענה (אין חיבור). השתמשו במפה המודפסת — כמו במבחן.</p>'; });
  }
  function viewExam(m) {
    const E = S.exams[m.id];
    if (!E || E.done) return examSetup(m, E);
    const model = MODELS.models[E.model], slots = C.examSlots(m, model);
    const left = () => Math.max(0, E.startedAt + E.minutes * 60000 - Date.now());
    const tabs = [['plan', 'תוכנית']].concat(slots.map((s, i) => ['u' + s.id, String(i + 1)])).concat([['long', 'מורחבת']]);
    const cur = E.tab || 'plan';
    shell(`<section class="brief exam"><div class="timer" id="tmr" aria-live="off"><span class="hg">⏳</span><b id="tm"></b></div><h1>⏱️ ${esc(m.he)}</h1><p>${esc(m.brief)} ${esc(model.day.he)}</p><p class="muted">${esc(model.he)} · ללא עזרה${E.real ? ' · 🎯 תנאים אמיתיים' : ''}</p>
      <p class="pace" id="pace" aria-live="off"></p>
      ${E.real ? '<button type="button" class="btn ghost" id="bareMap">🗺️ המפה (בלי נקודות הקורס)</button><div id="bareBox" hidden></div>' : ''}
      <nav class="xtabs">${tabs.map(([k, l]) => `<button type="button" data-t="${k}" class="${cur === k ? 'on' : ''}">${l}</button>`).join('')}</nav></section><div id="xb"></div>
      <div class="acts"><button type="button" class="btn" id="sub">📝 ${t('submit')}</button></div>`, { back: '#/' });
    const body = $('#xb');
    const bm = $('#bareMap'); if (bm) bm.addEventListener('click', () => { const box = $('#bareBox'); box.hidden = !box.hidden; if (!box.hidden && !box.firstChild) bareMap(box); });
    const showT = () => { const ms = left(), mm = Math.floor(ms / 60000), ss = Math.floor(ms / 1000) % 60; $('#tm').textContent = `${Math.floor(mm / 60)}:${String(mm % 60).padStart(2, '0')}:${String(ss).padStart(2, '0')}`; $('#tmr').classList.toggle('low', ms < 10 * 60000); showPace(); if (!ms) submit(true); };
    const showPace = () => { const el = $('#pace'); if (!el) return; const el2 = (Date.now() - E.startedAt) / 60000, pc = R.pace(E.minutes, el2, slots.length); el.innerHTML = `⏱️ עכשיו: <b>${esc(pc.part.he)}</b> · עוד ${pc.left} דק׳ לשלב · <span class="muted">${pc.parts.filter(x => x.id !== 'review').map(x => `${esc(x.he)} ${x.min}′`).join(' · ')}</span>`; };
    clearInterval(tick); tick = setInterval(() => { if (!document.getElementById('tm')) return clearInterval(tick); showT(); }, 1000); showT();
    $$('[data-t]').forEach(b => b.addEventListener('click', () => { E.tab = b.dataset.t; save(); viewExam(m); }));
    if (cur === 'plan') {
      const D = { picks: {}, plan: E.plan };
      // éditeur de programme sans aide
      const draw = () => {
        const chosen = [...new Set(Object.values(E.units).map(u => u.site).concat([E.long.site]).filter(id => id && P[id] && P[id].type === 'site'))];
        body.innerHTML = `${E.real ? '<p class="muted">🎯 תנאים אמיתיים: הסדר, זמני הנסיעה והשעות — שלכם, לפי המפה. כתבו בכל שורה מה עושים ואיפה.</p>' : chosen.length ? `<div class="panel sugg"><b>🧭 מסלול הגיוני</b><p class="muted">לפי האתרים שבחרתם ביחידות (${chosen.length}): סדר לפי קרבה מ${esc((DATA.anchors || [{}])[0].he || 'נקודת המפגש')}. השעות — שלכם.</p><button type="button" class="btn" id="sugg">📋 למלא את הלוח בסדר המוצע</button></div>` : '<p class="muted">בחרו אתרים ביחידות הקצרות והמורחבת — ואז האפליקציה תציע כאן את סדר המסלול ההגיוני.</p>'}
          <div class="plan">${E.plan.map((r, i) => planRow(r, i, E.real ? null : DATA.sites)).join('')}</div><div class="acts"><button type="button" class="btn ghost" id="add">➕ שורה</button></div>`;
        const sg = $('#sugg', body); if (sg) sg.addEventListener('click', () => {
          const filled = E.plan.filter(r => r.what && !/^מפגש/.test(r.what)).length;
          if (filled && !confirm('להחליף את הלוח הנוכחי בסדר המוצע?')) return;
          const ord = C.orderSites(chosen.map(id => P[id]), startOf(m), endOf(m));
          E.plan = C.draftPlan(ord, { start: startOf(m), end: endOf(m), startTime: model.day.start, endTime: model.day.end }); save(); draw(); toast('📋 הלוח מולא — עכשיו השעות');
        });
        const setRow = (i, k, v) => { E.plan[i][k] = v; if (k === 'end' && E.plan[i + 1] && !E.plan[i + 1].start) E.plan[i + 1].start = v; save(); draw(); };
        $$('.pr input, .pr select', body).forEach(inp => inp.addEventListener('change', () => setRow(+inp.closest('.pr').dataset.i, inp.dataset.k, inp.value.trim())));
        wireClocks(body, (key, v) => { const [k, i] = key.split(':'); setRow(+i, k, v); });
        $$('[data-del]', body).forEach(b => b.addEventListener('click', () => { E.plan.splice(+b.dataset.del, 1); if (!E.plan.length) E.plan.push({ start: model.day.start, end: '', what: '', log: '' }); save(); draw(); }));
        $('#add', body).addEventListener('click', () => { const last = E.plan[E.plan.length - 1]; E.plan.push({ start: last ? last.end : '', end: '', what: '', log: '' }); save(); draw(); });
      };
      if (!E.plan.length) E.plan.push({ start: '08:00', end: '', what: '', log: '' });
      draw(); void D;
    } else if (cur === 'long') {
      body.innerHTML = `<p class="lead"><b>${esc(m.long.he)}</b></p><div id="ed"></div>`;
      editor($('#ed', body), E.long, { kind: 'long', freeSite: E.real, siteChoices: DATA.sites.map(s => s.id), onChange: save });
    } else {
      const s = slots.find(x => 'u' + x.id === cur), u = E.units[s.id] || (E.units[s.id] = {});
      body.innerHTML = `<p class="lead"><b>${esc(s.he)}</b></p><div id="ed"></div>`;
      editor($('#ed', body), u, { kind: 'short', freeSite: E.real, siteChoices: placeChoices(), onChange: save });
    }
    $('#sub').addEventListener('click', () => submit(false));
    function submit(auto) {
      if (!auto && !confirm('להגיש את המבחן?')) return;
      clearInterval(tick);
      if (E.real) recognize(E, m, slots);
      const res = C.scoreExam(E, model, m, DATA);
      E.done = true; E.result = res; E.finishedAt = Date.now(); save();
      res.parts.forEach(p => p.res.items.forEach(x => { if (!x.ok) noteErr(x.cat); }));
      S.history.push({ m: m.id, at: E.finishedAt, pct: res.pct }); save();
      gain(Math.max(10, res.pct)); badge('examdone'); if (res.pct >= 80) badge('exam');
      if (auto) toast('⏰ הזמן נגמר — המבחן הוגש');
      location.hash = `#/m/${m.id}/result`;
    }
  }
  function examSetup(m, prev) {
    shell(missionHead(m, 'exam') + `<section class="panel"><h3>⏱️ ${t('exam')}</h3><p>תוכנית יום, יחידות קצרות ויחידה מורחבת. בלי רמזים ובלי תשובות לדוגמה. בסוף — תיקון מפורט, ציון ומקורות.</p>
      ${MODELS.examRules ? `<h4>📋 כללי המבחן</h4><ul class="tips">${MODELS.examRules.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="muted">מקור: ${esc(MODELS.examRules.source.title)}</p>` : ''}
      <label class="fl">מודל<select id="mdlSel">${Object.entries(MODELS.models).map(([k, v]) => `<option value="${k}" ${k === MODELS.default ? 'selected' : ''}>${esc(v.he)}</option>`).join('')}</select></label>
      <label class="chk"><input type="checkbox" id="realChk" checked> 🎯 <b>תנאי מבחן אמיתיים</b> — שם האתר נכתב מהזיכרון, אין הצעת מסלול ואין רשימת אתרים. רק מפה בלי נקודות הקורס, כמו המפה המודפסת 1:250,000.</label>
      <label class="fl">זמן<select id="durSel"><option value="180">3 שעות — כמו במבחן</option><option value="90">90 דקות — תרגול</option><option value="45">45 דקות — קצר</option></select></label>
      <p class="muted">${t('indicative')}</p><div class="acts"><button type="button" class="btn" id="go">▶ ${t('start')}</button>${prev && prev.done ? `<a class="btn ghost" href="#/m/${m.id}/result">📊 התוצאה הקודמת</a>` : ''}</div></section>`, { back: '#/' });
    $('#go').addEventListener('click', () => {
      S.exams[m.id] = { model: $('#mdlSel').value, minutes: +$('#durSel').value, real: $('#realChk').checked, startedAt: Date.now(), plan: [], units: {}, long: {}, tab: 'plan' }; save();
      viewExam(m);
    });
  }
  const recogLine = u => !u ? '' : `<p class="recog">✍️ כתבתם: «${esc(u.siteText || '—')}» → ${u.site && P[u.site] ? `זוהה: <b>${esc(P[u.site].short)}</b>` : '⚠️ לא זוהה אתר מהחומר — בדקו את השם'}</p>`;
  function viewResult(m) {
    const E = S.exams[m.id];
    if (!E || !E.result) { location.hash = `#/m/${m.id}/exam`; return; }
    noteMastery(m, E);
    const r = E.result, model = MODELS.models[E.model];
    const slots = C.examSlots(m, model);
    const modelFor = p => { if (p.id === 'long') return C.modelFor(DATA, m.long.best, m.long.need, true); const sl = p.slot && m.slots.find(s => s.id === p.slot); return sl ? C.modelFor(DATA, sl.best, sl.need) : null; };
    shell(missionHead(m, 'exam') + `<section class="score"><div class="big"><bdi dir="ltr">${r.total ? `${r.got} / ${r.max}` : `${r.pct}%`}</bdi></div><p>${r.total ? r.pct + '% · ' : ''}${esc(model.he)}</p><p class="muted">⚠️ ${t('indicative')}${model.pointsNote ? ' ' + esc(model.pointsNote) : ''}</p></section>
      ${r.parts.map(p => { const mo = modelFor(p); return `<details class="panel part"><summary><b>${esc(p.he)}</b><bdi dir="ltr">${p.got} / ${p.max}</bdi></summary>${E.real ? recogLine(p.id === 'long' ? E.long : p.slot ? E.units[p.slot] : null) : ''}${checklist(p.res, true)}${mo ? `<details class="mo"><summary>👀 ${t('model')}</summary><p class="meta">📍 ${esc(mo.place)} · 🧰 ${esc(mo.method)}</p><div class="mtext"><p>${esc(mo.text).replace(/\n\n/g, '</p><p>')}</p></div><div class="srcs">${(mo.src || []).map(k => srcLink(k)).join('')}</div></details>` : ''}</details>`; }).join('')}
      <div class="acts"><button type="button" class="btn" id="again">↺ סימולציה חדשה</button><a class="btn ghost" href="#/m/${m.id}/guided">🧭 ${t('guided')}</a></div>
      <p class="foot">${t('sources')}: ${MODELS.models.school5.sources.map(s => `<a href="https://drive.google.com/open?id=${esc(s.id)}" target="_blank" rel="noopener">${esc(s.title)}</a>`).join(' · ')}</p>`, { back: '#/' });
    $('#again').addEventListener('click', () => { delete S.exams[m.id]; save(); location.hash = `#/m/${m.id}/exam`; viewExam(m); });
    void slots;
  }

  // ===== « À l'envers » : planificateur de tiyul =====
  function viewTiyul() {
    const F = S.tiyul || (S.tiyul = { group: '', tags: [], count: 4, road: true, startTime: '08:00', endTime: '18:00' });
    const tagKeys = [...new Set(Object.keys(TAGS).concat(Object.keys(DATA.tags || {})))].filter(k => k === 'road' || DATA.sites.some(s => (s.tags || []).includes(k)));
    shell(`<section class="brief"><div class="eyebrow">🧑‍🏫 ${esc(DATA.he)}</div><h1>תכנון טיול — הפוך</h1><p>אתם מורי הדרך: כתבו מה הקבוצה רוצה, והאפליקציה מציעה מסלולים מהאתרים שנלמדו, עם לוח זמנים ראשוני, מה לברר, ויחידות הדרכה מוכנות לתרגול.</p></section>
      <section class="panel"><label class="fl">הקבוצה (חופשי)<input id="tGroup" value="${esc(F.group)}" placeholder="למשל: משפחות עם ילדים, 40 איש, אוטובוס"></label>
      <p class="fl"><b>מה רוצים לראות?</b></p><div class="tagpick">${tagKeys.map(k => `<button type="button" data-tag="${k}" class="${F.tags.includes(k) ? 'on' : ''}" aria-pressed="${F.tags.includes(k)}">${tagLabel(k)}</button>`).join('')}</div>
      <div class="row3"><label class="fl">כמה אתרים<select id="tCount">${[2, 3, 4, 5].map(n => `<option value="${n}" ${F.count === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <div class="fl">התחלה${timeButton('startTime', F.startTime, 'שעת התחלה')}</div><div class="fl">סיום${timeButton('endTime', F.endTime, 'שעת סיום')}</div></div>
      <p class="muted">יציאה וחזרה: ${esc((DATA.anchors || [{}])[0].he || '')}. זמני הנסיעה: הערכה לפי מפת הכבישים (OpenStreetMap, ברכב, בלי פקקים) — לאשר ב-Google.</p>
      <div class="acts"><button type="button" class="btn" id="tGo">✨ להציע מסלולים</button></div></section><div id="tOut"></div>`, { back: '#/' });
    wireClocks(app, (k, v, b) => { F[k] = v || (k === 'startTime' ? '08:00' : '18:00'); b.dataset.v = F[k]; b.textContent = F[k]; save(); });
    $$('[data-tag]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.tag; if (k === 'road') { F.road = !F.road; } F.tags = F.tags.includes(k) ? F.tags.filter(x => x !== k) : F.tags.concat(k); b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on')); save(); }));
    $('#tGo').addEventListener('click', () => {
      F.group = $('#tGroup').value.trim(); F.count = +$('#tCount').value; F.road = F.tags.includes('road'); save();
      const res = C.suggest({ tags: F.tags.filter(t => t !== 'road'), count: F.count, road: F.road, start: (DATA.anchors || [])[0], startTime: F.startTime, endTime: F.endTime }, DATA);
      $('#tOut').innerHTML = res.length ? res.map((r, i) => `<article class="panel prop"><h3>הצעה ${i + 1}: ${r.sites.map(s => esc(s.short)).join(' ← ')}</h3>
        <p class="muted">🚌 ~${r.km} ק״מ אווירי בין התחנות${r.roads.length ? ' · הדרכת דרך: ' + r.roads.map(x => esc(x.short)).join(', ') : ''}</p>
        ${r.missing.length ? `<p class="conf">⚠️ לא נמצא אתר ל: ${r.missing.map(t => esc(tagLabel(t))).join(', ')}</p>` : '<p class="good">✔ כל מה שביקשתם מכוסה</p>'}
        ${r.warnings.map(w => `<p class="conf">ℹ️ ${esc(w)}</p>`).join('')}
        <ul class="legs">${r.legs.map(l => `<li><span>${esc(l.from.short || l.from.he)} ← ${esc(l.to.short || l.to.he)}</span><span>${l.drive ? `🚗 ${l.drive.min} דק׳ · ${l.drive.km} ק״מ בכביש` : `~${l.km} ק״מ`} · <a href="${l.nav.google}" target="_blank" rel="noopener">לבדוק ב-Google</a></span></li>`).join('')}</ul>
        <details class="mo"><summary>📋 לוח זמנים ראשוני (${r.plan.length} שורות) ומה לברר</summary><ul class="ex">${r.plan.map(p => `<li><b>${esc(p.start || '…')}${p.end ? '–' + esc(p.end) : ''}</b> ${esc(p.what)}${p.log ? ' · <i>' + esc(p.log) + '</i>' : ''}</li>`).join('')}</ul></details>
        <details class="mo"><summary>🧾 לוגיסטיקה של כל אתר</summary>${r.sites.map((s, j) => siteBlock(s, j + 1)).join('')}</details>
        <p class="muted">🎤 יחידות לתרגול: ${r.units.map(u => `${esc(P[u.site].short)} ${u.model ? '✔' : '—'}${u.long ? ' (גם מורחבת)' : ''}`).join(' · ')}</p>
        <div class="acts"><button type="button" class="btn" data-open="${i}">🧭 לפתוח כמשימה ולתרגל</button></div></article>`).join('') : '<p class="panel">לא נמצאו אתרים מתאימים — בחרו פחות נושאים.</p>';
      $$('[data-open]').forEach(b => b.addEventListener('click', () => {
        const r = res[+b.dataset.open];
        const slots = (r.roads[0] ? [{ id: 'r', he: 'יחידת הדרכת דרך: ' + r.roads[0].short, need: ['road'], best: r.roads[0].id, why: '' }] : []).concat(r.sites.map((s, i) => ({ id: 's' + i, he: 'יחידה ב' + s.short, need: s.tags, best: s.id, why: '' })));
        const longSite = r.sites.find(s => DATA.models['long_' + s.id]) || r.sites[r.sites.length - 1];
        const shortSlots = slots.filter(s => s.best !== longSite.id);
        S.custom = { id: 'custom', region: DATA.region, he: 'הטיול שלי: ' + r.sites.map(s => s.short).join(' ← '), emoji: '🧑‍🏫', level: 1, group: F.group || 'הקבוצה שלי', brief: `${F.group ? F.group + '. ' : ''}יום טיול בדרום רמת הגולן לפי הבחירה שלכם. יציאה וחזרה: ${(DATA.anchors || [{}])[0].he || ''}.`, slots: shortSlots, long: { he: 'יחידת הדרכה מורחבת: ' + longSite.he, need: longSite.tags, best: longSite.id } };
        const picks = {}; shortSlots.forEach(s => { picks[s.id] = s.best; }); picks.long = longSite.id;
        S.drafts.custom = { picks, plan: r.plan.map(p => Object.assign({}, p)), units: {}, long: {}, hint: {} }; save();
        location.hash = '#/m/custom/guided/1';
      }));
      window.scrollTo(0, $('#tOut').offsetTop - 10);
    });
  }


  // ===== 📚 « הרפרטואר שלי » : un site de référence par région × catégorie, fiche ≤ 180 mots, révision espacée =====
  // Les lieux d'un sujet changent, les catégories reviennent : on apprend SES sites, pas une nouvelle liste à chaque fois.
  const R = window.MDRepertoire;
  const REP = () => (S.rep || (S.rep = { cards: {} }));
  const repCard = cat => REP().cards[R.key(DATA.region, cat)] || null;
  const STATE_HE = { empty: ['⚪', 'ריק'], chosen: ['📍', 'נבחר — לכתוב'], learning: ['🟡', 'בלמידה'], due: ['🔔', 'לחזור היום'], mastered: ['🟢', 'שולט'] };
  const dueText = c => { if (!c || c.due == null) return ''; const d = Math.round((c.due - Date.now()) / 864e5); return d <= 0 ? 'היום' : d === 1 ? 'מחר' : `בעוד ${d} ימים`; };
  function repRegionNav() {
    return `<nav class="regions" aria-label="אזורים">${REGIONS.filter(r => r.file).map(r => `<button type="button" data-rregion="${r.id}" class="${DATA.region === r.id ? 'on' : ''}" aria-pressed="${DATA.region === r.id}">${r.emoji || '📍'} ${esc(r.he)}</button>`).join('')}</nav>`;
  }
  function wireRepRegions() { $$('[data-rregion]').forEach(b => b.addEventListener('click', () => loadRegion(b.dataset.rregion).then(viewRep))); }

  function viewRep() {
    const now = Date.now(), due = R.dueList(REP(), now), st = R.stats(REP(), DATA.region, now);
    const cell = c => {
      const k = repCard(c.id), s = R.state(k, now), n = R.candidates(DATA, c.id).length, [ic, lab] = STATE_HE[s];
      return `<a class="rcell st-${s}" href="#/rep/c/${c.id}"><span class="rc-e">${c.emoji}</span><span class="rc-t"><b>${esc(c.he)}</b><small>${k && k.site ? esc(k.siteName) : n ? `${n} אתרים אפשריים` : 'אין אתר בחומר'}</small></span><span class="rc-s" title="${esc(lab)}">${ic}<small>${k && k.text && s !== 'due' ? esc(dueText(k)) : esc(lab)}</small></span></a>`;
    };
    shell(`<section class="brief"><div class="eyebrow">📚 הרפרטואר שלי · ${esc(DATA.he)}</div><h1>אתר אחד לכל סוג יחידה</h1>
      <p>במבחן המקומות מתחלפים, אבל סוגי היחידות חוזרים: מים, קבורה, חומות, הדרכת דרך, בית כנסת… בוחרים <b>פעם אחת</b> אתר קבוע לכל סוג, כותבים לו יחידה של 180 מילים, וכותבים אותה שוב מהזיכרון: אחרי יום, 3 ימים, שבוע, 3 שבועות.</p>
      ${due.length ? `<a class="btn" href="#/rep/review">🔔 ${due.length} יחידות לחזור עליהן היום</a>` : '<p class="good">✨ אין חזרות היום.</p>'}</section>
      ${repRegionNav()}
      <p class="muted rsum">🟢 ${st.mastered} שולט · 🟡 ${st.learning + st.due} בלמידה · 📍 ${st.chosen} לכתוב · ⚪ ${st.empty} ריק</p>
      <div class="rgrid">${R.CATS.map(cell).join('')}</div>
      <h2 class="sec">🎯 הכנה לנושא מבחן</h2>
      <p class="muted">בוחרים נושא: האפליקציה מראה לכל יחידה את האתר שלכם ואם היחידה מוכנה.</p>
      <div class="mlist">${DATA.missions.map(m => `<a class="mcard" href="#/rep/m/${m.id}"><div class="me">${m.emoji}</div><div class="mt"><h3>${esc(m.he)}</h3><p>${esc(m.group)}</p></div></a>`).join('')}</div>`, { back: '#/' });
    wireRepRegions();
  }

  function viewRepCard(cat) {
    const c = R.CAT[cat]; if (!c) return viewRep();
    const k = REP().cards[R.key(DATA.region, cat)] || { cat, region: DATA.region };
    const cands = R.candidates(DATA, cat), site = k.site && P[k.site];
    const limits = MODELS.models.school5.limits;
    const factsHtml = p => `<p class="muted">👆 נוגעים במשפט כדי לראות את המשפט המקורי מהמסמך.</p>${factList(p.facts)}<div class="srcs">${[...new Set((p.facts || []).map(f => f.src))].map(k => srcLink(k)).join('')}</div>`;
    const mo = site ? C.modelFor(DATA, site.id, c.tags) : null;
    shell(`<section class="brief"><div class="eyebrow">${c.emoji} ${esc(DATA.he)} · הרפרטואר שלי</div><h1>${esc(c.he)}</h1>
      <p>${site ? `האתר שלכם: <b>${esc(site.short || site.he)}</b>` : 'בחרו את האתר שתשתמשו בו בכל פעם שהמבחן יבקש יחידה מהסוג הזה באזור.'}</p></section>
      ${cands.length ? `<section class="panel"><h3>1. האתר הקבוע שלי</h3><div class="tagpick">${cands.map(p => `<button type="button" data-pick="${p.id}" class="${k.site === p.id ? 'on' : ''}" aria-pressed="${k.site === p.id}">${esc(p.short || p.he)}</button>`).join('')}</div>
        <p class="muted">מסודר לפי כמות החומר בקורס. אפשר להחליף — החזרות יתחילו מחדש.</p></section>` : `<section class="panel"><p>⚠️ אין בחומר הקורס אתר מהסוג הזה ב${esc(DATA.he)}. כדאי להכין אחד מהסיור או ממקור רשמי.</p></section>`}
      ${site ? `<section class="panel"><h3>2. מה אומר החומר</h3>${factsHtml(site)}${(site.conflicts || []).map(x => `<p class="muted">⚠️ ${esc(x.he)}</p>`).join('')}</section>
      <section class="panel ed"><h3>3. היחידה שלי (עד 180 מילים)</h3>
        <textarea id="rText" rows="10" dir="rtl" placeholder="פתיחה — מה רואים — סיום ושאלה לקבוצה">${esc(k.text || '')}</textarea>
        <p id="rWc"></p>
        <div class="acts"><button type="button" class="btn" id="rSave">💾 לשמור את היחידה</button>${mo && k.text ? '<button type="button" class="btn ghost" id="rModel">👀 תשובה לדוגמה</button>' : ''}</div>${mo && !k.text ? '<p class="muted">👀 התשובה לדוגמה תיפתח אחרי שתשמרו גרסה ראשונה משלכם — קודם מנסים לבד.</p>' : ''}
        <div id="rMo" hidden>${mo ? `<p class="meta">📍 ${esc(mo.place)} · 🧰 ${esc(mo.method)}</p><div class="mtext"><p>${esc(mo.text)}</p></div><div class="srcs">${(mo.src || []).map(s => srcLink(s)).join('')}</div>` : ''}</div>
        ${k.text ? `<p class="muted">חזרה הבאה: ${esc(dueText(k))} · שלב ${k.step || 0}/${R.STEPS.length}</p>` : ''}</section>` : ''}
      <div class="acts"><a class="btn ghost" href="#/rep">↩ לכל הרפרטואר</a></div>`, { back: '#/rep' });
    $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
      const p = P[b.dataset.pick]; if (!p) return;
      const changed = k.site && k.site !== p.id;
      if (changed && k.text && !confirm('להחליף אתר? היחידה הכתובה תימחק והחזרות יתחילו מחדש.')) return;
      REP().cards[R.key(DATA.region, cat)] = Object.assign({}, changed ? { cat, region: DATA.region } : k, { site: p.id, siteName: p.short || p.he, regionHe: DATA.he, cat, region: DATA.region }, changed ? { text: '', step: 0, due: null, hist: [] } : {});
      save(); award('rep:pick:' + R.key(DATA.region, cat), 5); viewRepCard(cat);
    }));
    const ta = $('#rText');
    if (ta) {
      const wc = () => { const n = C.wordCount(ta.value), w = C.wordState(n, 'short', limits); $('#rWc').innerHTML = `<span class="wc wc-${w.state}">${n}/${w.max} ${t('words')}</span>`; };
      ta.addEventListener('input', wc); wc();
      $('#rSave').addEventListener('click', () => {
        const txt = ta.value.trim(); if (!txt) return toast('כתבו קודם את היחידה');
        const cur = REP().cards[R.key(DATA.region, cat)], first = !cur.text;
        cur.text = txt; cur.at = Date.now();
        if (first) { cur.step = 0; cur.due = Date.now() + 864e5 - 1; cur.hist = []; }
        save(); first ? (gain(15), celebrate('📚 יחידה נוספה לרפרטואר — חזרה ראשונה מחר')) : toast('נשמר'); viewRepCard(cat);
      });
      const bm = $('#rModel'); if (bm) bm.addEventListener('click', () => { const el = $('#rMo'); el.hidden = !el.hidden; });
    }
  }

  // Révision : réécrire de mémoire, puis comparer avec sa propre fiche
  function viewReview() {
    const now = Date.now(), list = R.dueList(REP(), now);
    if (!list.length) { shell(`<section class="brief"><div class="eyebrow">📚 חזרה</div><h1>✨ אין חזרות היום</h1><p>כל היחידות שלכם מתוזמנות לימים הבאים.</p><div class="acts"><a class="btn" href="#/rep">לרפרטואר</a></div></section>`, { back: '#/rep' }); return; }
    const k = list[0], c = REP().cards[k], cat = R.CAT[c.cat] || { emoji: '', he: c.cat };
    if (c.region && c.region !== DATA.region && regionById(c.region)) return loadRegion(c.region).then(viewReview);
    const site = P[c.site];
    shell(`<section class="brief"><div class="eyebrow">🔔 חזרה ${1} מתוך ${list.length} · ${esc(c.regionHe || '')}</div><h1>${cat.emoji} ${esc(cat.he)}: ${esc(c.siteName)}</h1>
      <p>כתבו מהזיכרון את היחידה שלכם, בלי להציץ. אחר כך נשווה למה שכתבתם בפעם הקודמת.</p></section>
      <section class="panel ed"><textarea id="vText" rows="10" dir="rtl" placeholder="מהזיכרון…"></textarea><p id="vWc"></p>
      <div class="acts"><button type="button" class="btn" id="vCheck">🔍 ${t('check')}</button></div></section><div id="vOut"></div>`, { back: '#/rep' });
    const ta = $('#vText'), lim = MODELS.models.school5.limits;
    const wc = () => { const n = C.wordCount(ta.value), w = C.wordState(n, 'short', lim); $('#vWc').innerHTML = `<span class="wc wc-${w.state}">${n}/${w.max} ${t('words')}</span>`; };
    ta.addEventListener('input', wc); wc();
    $('#vCheck').addEventListener('click', () => {
      if (!ta.value.trim()) return toast('כתבו קודם מהזיכרון');
      const r = R.compare(c.text, ta.value), next = R.schedule(c, r.pct, Date.now()), fc = site ? R.factCoverage(site.facts, ta.value) : null;
      REP().cards[k] = next; save();
      gain(r.pct >= R.PASS ? 10 : 3);
      if (next.step >= R.MASTER && (c.step || 0) < R.MASTER) celebrate('🟢 שולטים ביחידה: ' + c.siteName);
      $('#vCheck').disabled = true; ta.readOnly = true;
      $('#vOut').innerHTML = `<section class="score"><div class="big"><bdi dir="ltr">${r.pct}%</bdi></div><p>${r.pct >= R.PASS ? '✔ עברתם — החזרה הבאה ' : '↺ נחזור על זה '}${esc(dueText(next))}</p><p class="muted">אחוז מילות המפתח מהיחידה שלכם שחזרו בכתיבה מהזיכרון (${r.found.length}/${r.total}). הערכה טכנית בלבד.</p></section>
        ${fc ? `<section class="panel"><h3>📚 מול חומר הקורס</h3><p>הזכרתם <b>${fc.covered.length}</b> מתוך ${fc.covered.length + fc.missed.length} עובדות על ${esc(site.short)}.</p>
          ${fc.stray.length ? `<p class="conf">⚠️ מספרים שלא מופיעים בחומר הקורס: ${fc.stray.map(esc).join(', ')} — במבחן לא כותבים מה שלא בטוחים בו.</p>` : ''}
          ${fc.missed.length ? `<details><summary>עובדות שלא הזכרתם (${fc.missed.length}) — זווית אחרת לפעם הבאה</summary>${factList(fc.missed.slice(0, 8))}</details>` : ''}</section>` : ''}
        ${r.missed.length ? `<section class="panel"><h3>❓ מה נשכח מהיחידה שלכם</h3><p class="miss">${r.missed.slice(0, 40).map(w => `<span class="chip">${esc(w)}</span>`).join(' ')}</p></section>` : ''}
        <details class="panel"><summary><b>📄 היחידה המקורית שלכם</b></summary><div class="mtext"><p>${esc(c.text)}</p></div></details>
        <div class="acts"><button type="button" class="btn" id="vNext">${list.length > 1 ? '➡️ ' + t('next') : '✔ סיום'}</button><button type="button" class="btn ghost" id="vKeep">✍️ לעדכן את היחידה שלי בגרסה הזו</button></div>`;
      $('#vNext').addEventListener('click', () => (list.length > 1 ? viewReview() : (location.hash = '#/rep')));
      $('#vKeep').addEventListener('click', () => { REP().cards[k].text = ta.value.trim(); save(); toast('היחידה עודכנה'); });
    });
  }

  // Un sujet d'examen vu à travers le répertoire
  function viewRepMission(m) {
    const now = Date.now(), units = R.missionPrep(m, REP(), DATA.region, now);
    const G = (REP().guess || (REP().guess = {}))[m.id] || (REP().guess[m.id] = {});
    const shown = units.filter(u => G[u.id] && G[u.id].shown).length;
    const pool = u => (u.need || []).includes('road') ? (DATA.roads || []) : DATA.sites;
    const answerOf = u => u.long ? m.long : m.slots.find(s => s.id === u.id);
    const card = (u, i) => {
      const g = G[u.id] || {}, c = R.CAT[u.cat], [ic, lab] = STATE_HE[u.state], a = answerOf(u) || {};
      const head = `<h3>${u.long ? '📜' : i + 1 + '.'} ${esc(u.he)}</h3>`;
      if (!g.shown) return `<section class="panel">${head}<label class="fl">איזה אתר תבחרו? (מהזיכרון)<input data-guess="${u.id}" value="${esc(g.text || '')}" placeholder="שם האתר" autocomplete="off"></label><button type="button" class="btn ghost" data-reveal="${u.id}">👀 לגלות</button></section>`;
      const mine = R.matchPlace(g.text, pool(u)), ok = mine && (mine === a.best || (a.alt || []).includes(mine) || (P[mine] && R.fitsCat(P[mine], u.cat)));
      const names = [a.best].concat(a.alt || []).filter(id => id && P[id]).map(id => P[id].short);
      return `<section class="panel">${head}
        <p>✍️ בחרתם: «${esc(g.text || '—')}» ${mine ? (ok ? '✔' : '— ⚠️ לא בטוח שמתאים לניסוח') : '— ⚠️ לא זוהה אתר מהחומר'}</p>
        <p>📚 בחומר הקורס: ${names.length ? names.map(esc).join(' / ') : 'אין אתר מתאים בחומר'}</p>
        ${a.why ? `<p class="muted">${esc(a.why)}</p>` : ''}
        <p>${c ? `${c.emoji} ${esc(c.he)} · ` : ''}${u.card && u.card.site ? `ברפרטואר שלכם: <b>${esc(u.card.siteName)}</b> · ${ic} ${esc(lab)}` : '⚪ אין עדיין אתר ברפרטואר לסוג הזה'}</p>
        ${c ? `<a class="btn ghost" href="#/rep/c/${u.cat}">${u.card && u.card.text ? '✍️ לפתוח את היחידה' : '➕ לבחור ולכתוב'}</a>` : ''}</section>`;
    };
    shell(`<section class="brief"><div class="eyebrow">🎯 הכנה · ${esc(DATA.he)}</div><h1>${esc(m.he)}</h1><p>${esc(m.brief)}</p>
      <p>כמו במבחן: קודם כותבים לכל יחידה איזה אתר הייתם בוחרים, ורק אז מגלים מה בחומר. (${shown}/${units.length} נחשפו)</p></section>
      ${units.map(card).join('')}
      <div class="acts"><a class="btn" href="#/m/${m.id}/exam">⏱️ ${t('exam')}</a><a class="btn ghost" href="#/focus/${m.id}">📌 לנעול עד שליטה</a>${shown ? '<button type="button" class="btn ghost" id="pReset">↺ לנסות שוב</button>' : ''}</div>`, { back: '#/rep' });
    $$('[data-guess]').forEach(inp => inp.addEventListener('input', () => { (G[inp.dataset.guess] || (G[inp.dataset.guess] = {})).text = inp.value; save(); }));
    $$('[data-reveal]').forEach(b => b.addEventListener('click', () => {
      const g = G[b.dataset.reveal] || (G[b.dataset.reveal] = {});
      if (!(g.text || '').trim()) return toast('כתבו קודם אתר — גם ניחוש');
      g.shown = true; save(); const y = window.scrollY; viewRepMission(m); window.scrollTo(0, y);
    }));
    const pr = $('#pReset'); if (pr) pr.addEventListener('click', () => { REP().guess[m.id] = {}; save(); viewRepMission(m); });
  }

  // ===== 📌 Mission fixe jusqu'à maîtrise (2 examens blancs ≥ 80 %) =====
  function focusMission() { const id = S.focus; if (!id) return null; const r = regionOfMission(id); return r ? { id, region: r.id } : null; }
  function noteMastery(m, E) {
    if (!E || !E.result || !E.startedAt) return;
    const L = S.mastery || (S.mastery = {}), arr = L[m.id] || (L[m.id] = []);
    if (arr.some(x => x.at === E.startedAt)) return;
    arr.push({ at: E.startedAt, pct: E.result.pct }); save();
    const ms = R.mastery(arr);
    if (S.focus === m.id && ms.done) { S.focus = null; save(); celebrate('🏆 שולטים בנושא! אפשר לנעול נושא חדש'); }
  }
  function focusHtml() {
    const f = focusMission(); if (!f || f.region !== DATA.region) return '';
    const m = DATA.missions.find(x => x.id === f.id); if (!m) return '';
    const ms = R.mastery((S.mastery || {})[m.id]);
    return `<section class="daily"><div class="eyebrow">📌 הנושא הנעול — עד ${ms.need} סימולציות של ${R.MASTERY.min}%+</div><h2>${m.emoji} ${esc(m.he)}</h2><p>${esc(m.brief)}</p>
      <p><b>${ms.ok}/${ms.need}</b> ✔</p>
      <div class="modes big"><a href="#/rep/m/${m.id}">📚 הכנה</a><a href="#/m/${m.id}/guided">🧭 ${t('guided')}</a><a href="#/m/${m.id}/exam">⏱️ ${t('exam')}</a></div>
      <p><button type="button" class="lnk" id="unfocus">🔓 לשחרר את הנעילה</button></p></section>`;
  }

  // ---------- Régions (tout Israël, une région à la fois : exam/regions.json → un fichier par région) ----------
  const readyRegions = () => REGIONS.filter(r => r.file);
  const regionById = id => readyRegions().find(r => r.id === id) || null;
  const regionOfMission = id => readyRegions().find(r => (r.missions || []).includes(id)) || null;
  const regionCache = {};
  function loadRegion(id) {
    const r = regionById(id) || readyRegions()[0];
    if (DATA && DATA.region === r.id) return Promise.resolve();
    const get = regionCache[r.id] ? Promise.resolve(regionCache[r.id]) : fetch('exam/' + r.file).then(x => x.json()).then(d => (regionCache[r.id] = d));
    return get.then(d => { DATA = d; P = C.places(d); if (S.region !== r.id) { S.region = r.id; save(); } });
  }
  function regionNav() {
    return `<nav class="regions" aria-label="אזורים">${REGIONS.map(r => r.file
      ? `<button type="button" data-region="${r.id}" class="${DATA.region === r.id ? 'on' : ''}" aria-pressed="${DATA.region === r.id}">${r.emoji || '📍'} ${esc(r.he)}</button>`
      : `<span class="soonr" title="${t('soon')}">🔒 ${esc(r.he)}</span>`).join('')}</nav>`;
  }
  function wireRegions() { $$('[data-region]').forEach(b => b.addEventListener('click', () => loadRegion(b.dataset.region).then(() => { location.hash = '#/'; viewHome(); }))); }

  // ---------- Routeur ----------
  function route() {
    if (!DATA || !MODELS) return;   // contenu pas encore chargé : le premier route() suivra le chargement
    const h = location.hash.replace(/\?.*$/, ''), p = h.split('/');
    document.body.classList.remove('print-view');
    if (p[1] === 'tiyul') return viewTiyul();
    if (p[1] === 'rep') {
      if (p[2] === 'review') return viewReview();
      if (p[2] === 'c' && p[3]) return viewRepCard(p[3]);
      if (p[2] === 'm' && p[3]) {
        const want = (regionOfMission(p[3]) || {}).id;
        if (want && want !== DATA.region) return loadRegion(want).then(route);
        const m = DATA.missions.find(x => x.id === p[3]); return m ? viewRepMission(m) : viewRep();
      }
      return viewRep();
    }
    if (p[1] === 'focus' && p[2]) {
      const want = (regionOfMission(p[2]) || {}).id;
      if (!want) { location.hash = '#/'; return; }
      S.focus = p[2]; save(); toast('📌 הנושא ננעל עד שליטה');
      return loadRegion(want).then(() => { location.hash = '#/'; viewHome(); });
    }
    if (p[1] === 's' && p[2]) {   // fiche d'un site ouverte depuis la carte : exam.html#/s/<région>/<site>
      if (p[2] !== DATA.region && regionById(p[2])) return loadRegion(p[2]).then(route);
      viewHome(); if (P[p[3]]) siteSheet(p[3]); return;
    }
    if (p[1] === 'm') {
      // la mission peut appartenir à une autre région : on charge la bonne région d'abord
      const sv = savedList().find(x => x.id === p[2]), want = (sv && sv.region) || (p[2] === 'custom' && S.custom && S.custom.region) || (regionOfMission(p[2]) || {}).id;
      if (want && want !== DATA.region && regionById(want)) return loadRegion(want).then(route);
      const m = DATA.missions.find(x => x.id === p[2]) || (p[2] === 'custom' && S.custom) || savedMission(p[2]) || null;
      if (!m) return viewHome();
      if (isSaved(m) && !S.drafts[m.id]) { const e = savedList().find(x => x.id === m.id); S.drafts[m.id] = clone(e.draft); }
      if (p[3] === 'print') return viewPrint(m);
      if (p[3] === 'errors') return viewErrors(m, p[4]);
      if (p[3] === 'exam') return viewExam(m);
      if (p[3] === 'result') return viewResult(m);
      return viewGuided(m, p[4]);
    }
    viewHome();
  }
  window.addEventListener('hashchange', route);
  Promise.all([fetch('exam/models.json').then(r => r.json()), fetch('exam/regions.json').then(r => r.json())]).then(([mo, rg]) => {
    MODELS = mo; REGIONS = rg.regions || [];
    document.documentElement.lang = 'he';
    return loadRegion(S.region).then(route);
  }).catch(() => { app.innerHTML = '<p class="panel">לא ניתן לטעון את התוכן. בדקו את החיבור ונסו שוב.</p>'; });
  window.MDExamApp = { state: () => S };
})();
