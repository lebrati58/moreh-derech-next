/* Moreh Derech NEXT — carte d'Israël : « 📍 חיפוש מקום » sous la barre de recherche.
   1) nos lieux déjà vérifiés (arrêts des סיורים, places.json) ; 2) n'importe quel endroit d'Israël via OpenStreetMap (Nominatim).
   Nominatim : au plus 1 requête par seconde, seulement après une pause de frappe ou sur « Entrée », résultats mis en cache ; crédit OSM affiché. */
(function () {
  const LANG = (document.documentElement.lang || 'he').slice(0, 2);
  const T = {
    he: { kw: 'לפי מילות מפתח', showAll: 'הצגת כולם על המפה', places: 'מקומות', noKw: 'אין מקום שמתאים לכל המילים', clearAll: 'ניקוי הסימון', ours: 'בסיורים שלנו', osm: 'בכל מקום (OpenStreetMap)', none: 'לא נמצא מקום בשם הזה', look: 'מחפש…', err: 'החיפוש לא זמין כרגע', tour: 'סיור', clear: 'הסרת הסימון', here: 'המקום שחיפשתם' },
    fr: { kw: 'Par mots-clés', showAll: 'Tout montrer sur la carte', places: 'lieux', noKw: 'Aucun lieu ne correspond à tous les mots', clearAll: 'Effacer', ours: 'Dans nos sorties', osm: 'Partout (OpenStreetMap)', none: 'Aucun lieu de ce nom', look: 'Recherche…', err: 'Recherche indisponible pour le moment', tour: 'sortie', clear: 'Retirer le repère', here: 'Le lieu cherché' },
    en: { kw: 'By keyword', showAll: 'Show all on the map', places: 'places', noKw: 'No place matches all the words', clearAll: 'Clear', ours: 'In our tours', osm: 'Anywhere (OpenStreetMap)', none: 'No place by that name', look: 'Searching…', err: 'Search unavailable right now', tour: 'tour', clear: 'Remove marker', here: 'The place you searched' },
    ru: { kw: 'По ключевым словам', showAll: 'Показать все на карте', places: 'мест', noKw: 'Нет мест по всем словам', clearAll: 'Очистить', ours: 'В наших экскурсиях', osm: 'Везде (OpenStreetMap)', none: 'Такого места нет', look: 'Поиск…', err: 'Поиск сейчас недоступен', tour: 'экскурсия', clear: 'Убрать метку', here: 'Найденное место' },
  }[LANG] || {};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[֑-ׇ̀-ͯ]/g, '').replace(/[׳'"״\-–—.,()]/g, ' ').replace(/\s+/g, ' ').trim();
  const CSS = `
.psr{position:absolute;inset-inline:0;top:calc(100% + 6px);z-index:1200;max-height:min(60vh,420px);overflow-y:auto;border-radius:16px;background:#0b1230f7;border:1px solid #5868a8;box-shadow:0 12px 30px #000a;padding:6px}
.psr[hidden]{display:none}
.psr h4{margin:6px 8px 4px;font-size:11.5px;font-weight:900;color:#f3e6c4;letter-spacing:.3px}
.psr button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:9px;width:100%;padding:9px 10px;border-radius:11px;cursor:pointer;color:#fff}
.psr button:hover,.psr button:focus-visible,.psr button.on{background:#1d2a56;outline:none}
.psr .ic{flex:none;font-size:17px}.psr .tx{min-width:0;flex:1}
.psr b{display:block;font-size:14px;font-weight:800;line-height:1.25}.psr small{display:block;font-size:11.5px;color:#aab3d6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.psr .msg{padding:8px 10px;font-size:12.5px;color:#aab3d6}
.psr small.ev{white-space:normal;color:#ffd98a;margin-top:2px;line-height:1.35}
.psr .kwh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:4px 6px 6px}.psr .kwh .chip{font-size:11.5px;font-weight:900;padding:2px 9px;border-radius:999px;background:#f3e6c4;color:#2a1e08}
.psr .kwh .all{all:unset;cursor:pointer;margin-inline-start:auto;font-size:12.5px;font-weight:900;padding:6px 11px;border-radius:10px;background:#ffd98a;color:#2a1e08}
.ps-hit span{display:inline-grid;place-items:center;transform:translate(-50%,-50%);min-width:24px;height:24px;padding:0 4px;border-radius:12px;background:#ffd98a;color:#2a1e08;font-size:12px;font-weight:900;border:2px solid #fff;box-shadow:0 2px 8px #000a;cursor:pointer}
.psr .cr{padding:4px 10px 2px;font-size:10.5px;color:#8a94b8}.psr .cr a{color:#9ec5ff}
.ps-pin span{display:inline-block;transform:translate(-50%,calc(-100% - 10px));white-space:nowrap;font-size:13px;font-weight:900;color:#2a1e08;background:#ffd98a;border:2px solid #fff;border-radius:9px;padding:2px 8px;box-shadow:0 3px 10px #000a}
.ps-dot{width:18px;height:18px;border-radius:50%;background:#ff4d6d;border:3px solid #fff;box-shadow:0 0 0 0 #ff4d6d;animation:psp 1.6s infinite;transform:translate(-50%,-50%)}
@keyframes psp{0%{box-shadow:0 0 0 0 #ff4d6daa}100%{box-shadow:0 0 0 18px #ff4d6d00}}
@media (prefers-reduced-motion:reduce){.ps-dot{animation:none}}
`;
  // ---------- mots-clés : type de lieu + époque (étiquettes et périodes des 118 sites de l'examen) ----------
  const per = re => s => re.test((s.periods || []).join(' '));
  const tag = (...t) => s => (s.tags || []).some(x => t.includes(x));
  const or = (...f) => s => f.some(g => g(s));
  const KW = [
    { he: 'בתי כנסת', rx: /בית (ה)?כנסת|בתי (ה)?כנסת/, w: ['בית כנסת', 'בתי כנסת', 'בית הכנסת', 'בתי הכנסת', 'synagogue', 'synagogues', 'synagoga'], f: tag('synagogue') },
    { he: 'כנסיות', rx: /כנסי(י)?(ה|ות)|נוצר/, w: ['כנסייה', 'כנסיה', 'כנסיות', 'כנסייות', 'church', 'churches', 'eglise', 'eglises', 'נצרות', 'נוצרי', 'נוצרים', 'christian', 'chretien'], f: tag('christianity', 'new_testament') },
    { he: 'מסגדים', rx: /מסגד/, w: ['מסגד', 'מסגדים', 'mosque', 'mosques', 'mosquee', 'mosquees', 'אסלאם', 'islam', 'מוסלמי'], f: tag('islam') },
    { he: 'מבצרים', rx: /מבצר|מצוד|ביצור/, w: ['מבצר', 'מבצרים', 'מצודה', 'מצודות', 'ביצור', 'ביצורים', 'חומה', 'fortress', 'fort', 'forteresse', 'citadelle', 'castle', 'chateau'], f: tag('fortification') },
    { he: 'קרבות', rx: /קרב |קרבות|מלחמ/, w: ['קרב', 'קרבות', 'battle', 'battles', 'bataille', 'batailles', 'war', 'guerre'], f: tag('battle') },
    { he: 'קבורה', rx: /קבר|קבור/, w: ['קבר', 'קברים', 'קבורה', 'tomb', 'tombs', 'tombe', 'tombeau', 'burial', 'necropolis', 'necropole'], f: tag('burial') },
    { he: 'מים', rx: / מים|מעיי?ן|אמת המים|בריכ/, w: ['מים', 'מעיין', 'מעיינות', 'water', 'spring', 'eau', 'source', 'sources', 'aqueduc', 'אמת מים'], f: tag('water') },
    { he: 'מערות', rx: /מער(ה|ות)/, w: ['מערה', 'מערות', 'cave', 'caves', 'grotte', 'grottes'], f: tag('caves') },
    { he: 'פסיפסים', rx: /פסיפס/, w: ['פסיפס', 'פסיפסים', 'mosaic', 'mosaics', 'mosaique', 'mosaiques'], f: tag('mosaics') },
    { he: 'תצפיות', rx: /תצפית/, w: ['תצפית', 'תצפיות', 'view', 'viewpoint', 'panorama', 'belvedere'], f: tag('view') },
    { he: 'דרוזים', rx: /דרוז/, w: ['דרוזים', 'דרוזי', 'druze', 'druzes'], f: tag('druze') },
    { he: 'תנ״ך', w: ['תנך', 'תנ״ך', 'מקרא', 'bible', 'biblique', 'biblical'], f: tag('bible') },
    { he: 'ארכאולוגיה', w: ['ארכאולוגיה', 'ארכיאולוגיה', 'archaeology', 'archeologie', 'fouilles', 'תל'], f: tag('archaeology') },
    { he: 'בית שני', rx: /בית שני|הבית השני|הורדוס|חשמונא|המרד הגדול|מכבי/, w: ['בית שני', 'הבית השני', 'second temple', 'deuxieme temple', 'second temple', 'bayit 2', 'bayit2', 'beit 2', 'bait 2', 'bayit sheni', 'beit sheni', 'בית 2'], f: or(tag('second_temple'), per(/בית שני|הבית השני|הורדוס|הרודיאנ|הרודינ|חשמונא|המרד הגדול|חורבן בית שני/)) },
    { he: 'בית ראשון', rx: /בית ראשון|ברזל|מלכי יהודה|מלכי ישראל|ממלכת/, w: ['בית ראשון', 'הבית הראשון', 'first temple', 'premier temple', 'bayit 1', 'bayit rishon', 'beit rishon', 'ברזל', 'iron age', 'age du fer', 'בית 1'], f: or(tag('iron_age'), per(/בית ראשון|ברזל|המקרא|מקראית|השופטים|ההתנחלות/)) },
    { he: 'רומית', rx: /רומ/, w: ['רומי', 'רומית', 'רומאים', 'roman', 'romans', 'romain', 'romaine'], f: or(tag('hellenistic_roman'), per(/רומית|רומי/)) },
    { he: 'ביזנטית', rx: /ביזנט/, w: ['ביזנטי', 'ביזנטית', 'byzantine', 'byzantin', 'byzantins'], f: or(tag('byzantine'), per(/ביזנט/)) },
    { he: 'הלניסטית', rx: /הלניסט|יוונ/, w: ['הלניסטי', 'הלניסטית', 'יוונים', 'hellenistic', 'hellenistique', 'grec'], f: per(/הלניסט|הליניסט/) },
    { he: 'חשמונאים', rx: /חשמונא|מכבי/, w: ['חשמונאים', 'חשמונאי', 'חשמונאית', 'hasmonean', 'hasmoneen', 'maccabees', 'macchabees'], f: per(/חשמונא/) },
    { he: 'משנה ותלמוד', rx: /משנה|תלמוד/, w: ['משנה', 'תלמוד', 'mishna', 'mishnah', 'talmud'], f: per(/משנה|תלמוד/) },
    { he: 'צלבנית', rx: /צלבנ/, w: ['צלבני', 'צלבנית', 'צלבנים', 'crusader', 'crusaders', 'croise', 'croises', 'croisade', 'croisades'], f: or(tag('crusader', 'crusaders'), per(/צלבנ/)) },
    { he: 'ממלוכית / איובית', rx: /ממלוכ|איוב/, w: ['ממלוכי', 'ממלוכית', 'ממלוכים', 'איובי', 'איובית', 'mamluk', 'mamelouk', 'ayyubid', 'ayyoubide'], f: or(tag('ayyubid_mamluk'), per(/ממלוכ|איוב/)) },
    { he: 'מוסלמית קדומה', rx: /אומיי|עבאס|פאטימ/, w: ['מוסלמית קדומה', 'early islamic', 'omeyyade', 'umayyad', 'אומיי', 'עבאסי'], f: per(/מוסלמית הקדומה|עבאס|פאטימ|הערבית/) },
    { he: 'עות׳מאנית', rx: /עות.?מאנ|טורק/, w: ['עותמאני', 'עותמאנית', 'עות׳מאני', 'עות׳מאנית', 'טורקי', 'ottoman', 'ottomane', 'ottomans'], f: or(tag('ottoman'), per(/עות.?מאנ/)) },
    { he: 'מנדט', rx: /מנדט|בריט/, w: ['מנדט', 'הבריטים', 'בריטי', 'mandate', 'mandat', 'british', 'britannique'], f: or(tag('mandate'), per(/מנדט/)) },
    { he: 'כנענית / ברונזה', rx: /כנענ|ברונזה/, w: ['כנעני', 'כנענית', 'כנענים', 'ברונזה', 'canaanite', 'cananeen', 'bronze'], f: per(/כנענ|ברונזה|האבות/) },
    { he: 'מלחמת העצמאות', rx: /מלחמת העצמאות|תשח/, w: ['מלחמת העצמאות', 'תשח', 'independence', 'independance', '1948'], f: per(/מלחמת העצמאות/) },
  ].map(k => ({ ...k, w: k.w.map(norm).sort((a, b) => b.length - a.length) }));
  function parseKw(q) { // retire les mots-clés reconnus (expressions les plus longues d'abord) ; le reste = texte libre
    let rest = ' ' + q + ' '; const hit = [];
    const words = KW.flatMap(k => k.w.map(w => [w, k])).sort((a, b) => b[0].length - a[0].length);
    for (const [w, k] of words) { const re = new RegExp('(^|\\s)(?:ו|ה|ב|של )?' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=\\s|$)'); if (re.test(rest)) { if (!hit.includes(k)) hit.push(k); rest = rest.replace(re, ' '); } }
    rest = rest.replace(/\s(כל|את|של|מימי|מתקופת|תקופת|ימי|בתקופת|ה|all|the|of|from|de|des|du|la|le|les|toutes|tous)(?=\s)/g, ' ').trim();
    return { hit, free: rest ? rest.split(' ').filter(t => t.length > 1) : [] };
  }
  let exam = null;
  async function loadExam() {
    if (exam) return exam; exam = [];
    try {
      const rg = await (await fetch('exam/regions.json', { cache: 'force-cache' })).json();
      const all = await Promise.all((rg.regions || []).filter(r => r.file).map(r => fetch('exam/' + r.file, { cache: 'force-cache' }).then(x => x.json()).then(d => (d.sites || []).filter(s => Number.isFinite(s.lat) && Number.isFinite(s.lon)).map(s => ({ r, s, facts: (s.facts || []).map(f => ({ he: f.he, n: ' ' + norm(f.he) + ' ' })), text: norm([s.he, s.short, r.he, (s.periods || []).join(' '), (s.facts || []).map(f => f.he).join(' ')].join(' ')) }))).catch(() => [])));
      exam = all.flat();
    } catch (e) { exam = []; }
    return exam;
  }
  function kwSearch(q) {
    const { hit, free } = parseKw(q); if (!hit.length) return null;
    // un mot-clé correspond par l'étiquette / la période du site, ou s'il est écrit dans un fait du site ;
    // preuve affichée = le fait qui contient le plus de mots-clés ; en tête, les sites où un même fait les contient tous
    const res = [];
    for (const x of exam) {
      if (!free.every(t => x.text.includes(t))) continue;
      let best = null, bestN = -1;
      for (const f of x.facts) { const n = hit.filter(k => k.rx && k.rx.test(f.n)).length; if (n > bestN) { bestN = n; best = f; } }
      const ok = hit.every(k => k.f(x.s) || (k.rx && x.facts.some(f => k.rx.test(f.n))));
      if (!ok) continue;
      res.push({ ...x, ev: bestN > 0 ? best.he : '', score: bestN === hit.length ? 2 : bestN > 0 ? 1 : 0 });
    }
    res.sort((a, b) => b.score - a.score);
    return { hit, free, res };
  }
  let hl = null;
  function showAll(res) {
    const map = window.MDMap, L = window.L; if (!map || !L || !res.length) return;
    if (hl) map.removeLayer(hl);
    hl = L.layerGroup(res.map((x, i) => L.marker([x.s.lat, x.s.lon], { keyboard: false, title: x.s.short || x.s.he, icon: L.divIcon({ className: 'ps-hit', iconSize: [0, 0], html: `<span>${i + 1}</span>` }) }).on('click', () => openExam(x)))).addTo(map);
    map.flyToBounds(res.map(x => [x.s.lat, x.s.lon]), { padding: [60, 60], maxZoom: 13, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.9 });
    close(); input.blur();
  }
  function openExam(x) {
    const s = x.s, r = x.r, p = { kind: 'exam', key: 'exam:' + r.id + ':' + s.id, id: 'exam:' + r.id + ':' + s.id, region: r.id, regionHe: r.he, emoji: r.emoji || '📝', site: s, title: s.short || s.he, lat: s.lat, lon: s.lon, placed: [{ name: s.short || s.he, lat: s.lat, lon: s.lon }] };
    const map = window.MDMap; if (map) map.flyTo([s.lat, s.lon], Math.max(map.getZoom(), 13), { duration: 0.6 });
    if (window.MDOpenPlace) window.MDOpenPlace(p);
    close(); input.blur();
  }
  let ours = null, box, input, pin, label, timer, lastQ = '', lastCall = 0, active = -1, items = [];
  const cache = new Map();
  async function loadOurs() {
    if (ours) return ours;
    try {
      const d = await (await fetch('places.json', { cache: 'force-cache' })).json(); ours = [];
      for (const [t, v] of Object.entries(d.tours)) for (const s of v.stops || []) if (s.placed) ours.push({ name: s.name, sub: T.tour + ' ' + t, lat: s.lat, lon: s.lon, key: norm(s.name + ' ' + (s.wiki?.title || '') + ' ' + (s.he?.title || '')) });
    } catch (e) { ours = []; }
    return ours;
  }
  function renderKw(q, k) {
    items = k.res.slice(0, 40).map(x => ({ exam: x }));
    let h = `<div class="kwh"><span>🔎 ${esc(T.kw)}:</span>${k.hit.map(x => `<span class="chip">${esc(x.he)}</span>`).join('')}${k.free.map(t => `<span class="chip">“${esc(t)}”</span>`).join('')}${k.res.length ? `<button type="button" class="all" data-all="1">🗺️ ${esc(T.showAll)} (${k.res.length})</button>` : ''}</div>`;
    h += k.res.length ? items.map((it, i) => { const s = it.exam.s, r = it.exam.r; return `<button type="button" role="option" id="psr${i}" data-i="${i}"><span class="ic" aria-hidden="true">${esc(r.emoji || '📝')}</span><span class="tx"><b>${i + 1}. ${esc(s.short || s.he)}</b><small>${esc(r.he)}${(s.periods || []).length ? ' · ' + esc(s.periods.slice(0, 3).join(' · ')) : ''}</small>${it.exam.ev ? `<small class="ev">${it.exam.score === 2 ? '✓ ' : ''}« ${esc(it.exam.ev)} »</small>` : ''}</span></button>`; }).join('') : `<div class="msg">${esc(T.noKw)}</div>`;
    box.innerHTML = h; box.hidden = false; active = -1; input.setAttribute('aria-expanded', 'true'); lastKw = k;
  }
  let lastKw = null;
  function render(q, osm, state) {
    const mine = (ours || []).filter(p => p.key.includes(q)).slice(0, 5);
    items = [...mine.map(p => ({ ...p, ic: '🧭' })), ...(osm || []).map(p => ({ ...p, ic: '📍' }))];
    let h = '';
    if (mine.length) h += `<h4>${esc(T.ours)}</h4>` + mine.map((p, i) => btn(p, i, '🧭')).join('');
    h += `<h4>${esc(T.osm)}</h4>`;
    if (state === 'look') h += `<div class="msg">${esc(T.look)}</div>`;
    else if (state === 'err') h += `<div class="msg">${esc(T.err)}</div>`;
    else if (osm && osm.length) h += osm.map((p, i) => btn(p, mine.length + i, '📍')).join('');
    else if (osm) h += `<div class="msg">${esc(T.none)}</div>`;
    h += `<div class="cr">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · Nominatim</div>`;
    box.innerHTML = h; box.hidden = false; active = -1; input.setAttribute('aria-expanded', 'true');
  }
  const btn = (p, i, ic) => `<button type="button" role="option" id="psr${i}" data-i="${i}"><span class="ic" aria-hidden="true">${ic}</span><span class="tx"><b>${esc(p.name)}</b>${p.sub ? `<small>${esc(p.sub)}</small>` : ''}</span></button>`;
  async function osmSearch(q, now) {
    const key = q; if (cache.has(key)) return cache.get(key);
    const wait = Math.max(0, 1100 - (Date.now() - lastCall)); if (wait) await new Promise(r => setTimeout(r, wait));
    if (!now && norm(input.value) !== q) return null; // l'utilisateur a continué à taper
    lastCall = Date.now();
    const u = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&countrycodes=il,ps&accept-language=' + encodeURIComponent(LANG === 'he' ? 'he,en' : LANG + ',he') + '&q=' + encodeURIComponent(input.value.trim());
    const r = await fetch(u, { headers: { Accept: 'application/json' } }); if (!r.ok) throw new Error(r.status);
    const res = (await r.json()).map(x => { const parts = String(x.display_name || '').split(',').map(s => s.trim()); return { name: x.name || parts[0], sub: parts.slice(1, 4).join(', '), lat: +x.lat, lon: +x.lon, bb: x.boundingbox && x.boundingbox.map(Number) }; });
    cache.set(key, res); return res;
  }
  async function run(now) {
    const q = norm(input.value); if (q.length < 2) { close(); return; }
    await Promise.all([loadOurs(), loadExam()]); lastQ = q;
    const k = kwSearch(q); if (k) { renderKw(q, k); return; } lastKw = null;
    if (q.length < 3 && !now) { render(q, null, null); return; }
    render(q, null, 'look');
    try { const res = await osmSearch(q, now); if (res && lastQ === q && norm(input.value) === q) render(q, res, null); }
    catch (e) { if (lastQ === q) render(q, [], 'err'); }
  }
  function go(p) {
    const map = window.MDMap, L = window.L; if (!map || !L) return;
    if (pin) map.removeLayer(pin);
    pin = L.layerGroup([
      L.marker([p.lat, p.lon], { interactive: false, keyboard: false, icon: L.divIcon({ className: '', iconSize: [0, 0], html: '<div class="ps-dot"></div>' }) }),
      L.marker([p.lat, p.lon], { keyboard: false, title: T.clear, icon: L.divIcon({ className: 'ps-pin', iconSize: [0, 0], html: `<span>${esc(p.name)} ✕</span>` }) }).on('click', () => { map.removeLayer(pin); pin = null; })
    ]).addTo(map);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (p.bb && p.bb[1] - p.bb[0] > 0.02) map.flyToBounds([[p.bb[0], p.bb[2]], [p.bb[1], p.bb[3]]], { maxZoom: 15, duration: reduce ? 0 : 0.9 });
    else map.flyTo([p.lat, p.lon], Math.max(map.getZoom(), 14), { duration: reduce ? 0 : 0.9 });
    close(); input.blur();
    input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); // tous les pins reviennent ; le repère garde le nom
  }
  function close() { if (box) box.hidden = true; if (input) input.setAttribute('aria-expanded', 'false'); active = -1; }
  function init() {
    input = document.getElementById('q'); if (!input) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    box = document.createElement('div'); box.className = 'psr'; box.id = 'psr'; box.hidden = true; box.setAttribute('role', 'listbox'); box.setAttribute('aria-label', T.osm);
    input.parentElement.appendChild(box);
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-controls', 'psr'); input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-autocomplete', 'list');
    input.addEventListener('input', async () => { clearTimeout(timer); const q = norm(input.value); if (q.length < 2) return close(); await loadExam(); const k = kwSearch(q); if (k) { renderKw(q, k); return; } timer = setTimeout(() => run(false), 900); });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') return close();
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !box.hidden && items.length) { e.preventDefault(); active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; box.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === active)); input.setAttribute('aria-activedescendant', 'psr' + active); return; }
      if (e.key === 'Enter') { if (active >= 0 && items[active]) { e.preventDefault(); e.stopImmediatePropagation(); const it = items[active]; if (it.exam) openExam(it.exam); else go(it); } else { clearTimeout(timer); run(true); } }
    }, true);
    box.addEventListener('click', e => { if (e.target.closest('[data-all]') && lastKw) return showAll(lastKw.res); const b = e.target.closest('[data-i]'); const it = b && items[+b.dataset.i]; if (!it) return; if (it.exam) openExam(it.exam); else go(it); });
    document.addEventListener('pointerdown', e => { if (!box.hidden && !box.contains(e.target) && e.target !== input) close(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.MDPlaceSearch = { run: () => run(true), go, parseKw: q => { const r = parseKw(norm(q)); return { hit: r.hit.map(k => k.he), free: r.free }; }, clearHits: () => { if (hl && window.MDMap) { window.MDMap.removeLayer(hl); hl = null; } } };
})();
