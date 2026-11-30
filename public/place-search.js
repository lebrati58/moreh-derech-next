/* Moreh Derech NEXT — carte d'Israël : « 📍 חיפוש מקום » sous la barre de recherche.
   1) nos lieux déjà vérifiés (arrêts des סיורים, places.json) ; 2) n'importe quel endroit d'Israël via OpenStreetMap (Nominatim).
   Nominatim : au plus 1 requête par seconde, seulement après une pause de frappe ou sur « Entrée », résultats mis en cache ; crédit OSM affiché. */
(function () {
  const LANG = (document.documentElement.lang || 'he').slice(0, 2);
  const T = {
    he: { what: 'מה יש כאן', open3d: 'פתיחה בתלת-ממד', why: 'מה אומר החומר', back: 'חזרה לתוצאות', src3d: 'הטקסט מתוך שחזור התלת-ממד של האתר באפליקציה.', m3: 'תלת-ממד', kw: 'לפי מילות מפתח', showAll: 'הצגת כולם על המפה', places: 'מקומות', noKw: 'אין מקום שמתאים לכל המילים', clearAll: 'ניקוי הסימון', ours: 'בסיורים שלנו', osm: 'בכל מקום (OpenStreetMap)', none: 'לא נמצא מקום בשם הזה', look: 'מחפש…', err: 'החיפוש לא זמין כרגע', tour: 'סיור', clear: 'הסרת הסימון', here: 'המקום שחיפשתם' },
    fr: { what: 'Ce qu’il y a ici', open3d: 'Ouvrir en 3D', why: 'Ce que dit le cours', back: 'Retour aux résultats', src3d: 'Texte tiré de la reconstitution 3D du site dans l’appli.', m3: 'site 3D', kw: 'Par mots-clés', showAll: 'Tout montrer sur la carte', places: 'lieux', noKw: 'Aucun lieu ne correspond à tous les mots', clearAll: 'Effacer', ours: 'Dans nos sorties', osm: 'Partout (OpenStreetMap)', none: 'Aucun lieu de ce nom', look: 'Recherche…', err: 'Recherche indisponible pour le moment', tour: 'sortie', clear: 'Retirer le repère', here: 'Le lieu cherché' },
    en: { what: 'What is here', open3d: 'Open in 3D', why: 'What the course says', back: 'Back to results', src3d: 'Text from the app’s 3D reconstruction of the site.', m3: '3D site', kw: 'By keyword', showAll: 'Show all on the map', places: 'places', noKw: 'No place matches all the words', clearAll: 'Clear', ours: 'In our tours', osm: 'Anywhere (OpenStreetMap)', none: 'No place by that name', look: 'Searching…', err: 'Search unavailable right now', tour: 'tour', clear: 'Remove marker', here: 'The place you searched' },
    ru: { what: 'Что здесь', open3d: 'Открыть в 3D', why: 'Что говорит курс', back: 'Назад к результатам', src3d: 'Текст из 3D-реконструкции объекта в приложении.', m3: '3D-объект', kw: 'По ключевым словам', showAll: 'Показать все на карте', places: 'мест', noKw: 'Нет мест по всем словам', clearAll: 'Очистить', ours: 'В наших экскурсиях', osm: 'Везде (OpenStreetMap)', none: 'Такого места нет', look: 'Поиск…', err: 'Поиск сейчас недоступен', tour: 'экскурсия', clear: 'Убрать метку', here: 'Найденное место' },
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
.ps-back{all:unset;box-sizing:border-box;order:9;flex:1 0 100%;cursor:pointer;margin-top:8px;padding:8px 12px;border-radius:11px;background:#ffd98a;color:#2a1e08;font-size:13px;font-weight:900;text-align:center}
.psr .cr{padding:4px 10px 2px;font-size:10.5px;color:#8a94b8}.psr .cr a{color:#9ec5ff}
.ps-pin span{display:inline-block;transform:translate(-50%,calc(-100% - 10px));white-space:normal;width:max-content;max-width:min(70vw,320px);text-align:center;font-size:13px;font-weight:900;color:#2a1e08;background:#ffd98a;border:2px solid #fff;border-radius:9px;padding:2px 8px;box-shadow:0 3px 10px #000a}
.ps-pin .ps3d{color:#2a1e08;background:#fff;border-radius:6px;padding:0 5px;text-decoration:none;margin-inline:3px}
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
    { he: 'בית שני', eras: ['persian', 'hellenistic', 'hasmonean', 'herodian', 'roman<73'], rx: /בית שני|הבית השני|הורדוס|חשמונא|המרד הגדול|מכבי/, w: ['בית שני', 'הבית השני', 'second temple', 'deuxieme temple', 'second temple', 'bayit 2', 'bayit2', 'beit 2', 'bait 2', 'bayit sheni', 'beit sheni', 'בית 2'], f: or(tag('second_temple'), per(/בית שני|הבית השני|הורדוס|הרודיאנ|הרודינ|חשמונא|המרד הגדול|חורבן בית שני/)) },
    { he: 'בית ראשון', eras: ['iron'], rx: /בית ראשון|ברזל|מלכי יהודה|מלכי ישראל|ממלכת/, w: ['בית ראשון', 'הבית הראשון', 'first temple', 'premier temple', 'bayit 1', 'bayit rishon', 'beit rishon', 'ברזל', 'iron age', 'age du fer', 'בית 1'], f: or(tag('iron_age'), per(/בית ראשון|ברזל|המקרא|מקראית|השופטים|ההתנחלות/)) },
    { he: 'רומית', eras: ['roman', 'roman<73'], rx: /רומ/, w: ['רומי', 'רומית', 'רומאים', 'roman', 'romans', 'romain', 'romaine'], f: or(tag('hellenistic_roman'), per(/רומית|רומי/)) },
    { he: 'ביזנטית', eras: ['byzantine'], rx: /ביזנט/, w: ['ביזנטי', 'ביזנטית', 'byzantine', 'byzantin', 'byzantins'], f: or(tag('byzantine'), per(/ביזנט/)) },
    { he: 'הלניסטית', eras: ['hellenistic'], rx: /הלניסט|יוונ/, w: ['הלניסטי', 'הלניסטית', 'יוונים', 'hellenistic', 'hellenistique', 'grec'], f: per(/הלניסט|הליניסט/) },
    { he: 'חשמונאים', eras: ['hasmonean'], rx: /חשמונא|מכבי/, w: ['חשמונאים', 'חשמונאי', 'חשמונאית', 'hasmonean', 'hasmoneen', 'maccabees', 'macchabees'], f: per(/חשמונא/) },
    { he: 'משנה ותלמוד', rx: /משנה|תלמוד/, w: ['משנה', 'תלמוד', 'mishna', 'mishnah', 'talmud'], f: per(/משנה|תלמוד/) },
    { he: 'צלבנית', eras: ['crusader'], rx: /צלבנ/, w: ['צלבני', 'צלבנית', 'צלבנים', 'crusader', 'crusaders', 'croise', 'croises', 'croisade', 'croisades'], f: or(tag('crusader', 'crusaders'), per(/צלבנ/)) },
    { he: 'ממלוכית / איובית', eras: ['mamluk'], rx: /ממלוכ|איוב/, w: ['ממלוכי', 'ממלוכית', 'ממלוכים', 'איובי', 'איובית', 'mamluk', 'mamelouk', 'ayyubid', 'ayyoubide'], f: or(tag('ayyubid_mamluk'), per(/ממלוכ|איוב/)) },
    { he: 'מוסלמית קדומה', eras: ['early_islamic'], rx: /אומיי|עבאס|פאטימ/, w: ['מוסלמית קדומה', 'early islamic', 'omeyyade', 'umayyad', 'אומיי', 'עבאסי'], f: per(/מוסלמית הקדומה|עבאס|פאטימ|הערבית/) },
    { he: 'עות׳מאנית', eras: ['ottoman'], rx: /עות.?מאנ|טורק/, w: ['עותמאני', 'עותמאנית', 'עות׳מאני', 'עות׳מאנית', 'טורקי', 'ottoman', 'ottomane', 'ottomans'], f: or(tag('ottoman'), per(/עות.?מאנ/)) },
    { he: 'מנדט', rx: /מנדט|בריט/, w: ['מנדט', 'הבריטים', 'בריטי', 'mandate', 'mandat', 'british', 'britannique'], f: or(tag('mandate'), per(/מנדט/)) },
    { he: 'כנענית / ברונזה', eras: ['canaanite', 'ebronze'], rx: /כנענ|ברונזה/, w: ['כנעני', 'כנענית', 'כנענים', 'ברונזה', 'canaanite', 'cananeen', 'bronze'], f: per(/כנענ|ברונזה|האבות/) },
    { he: 'מלחמת העצמאות', rx: /מלחמת העצמאות|תשח/, w: ['מלחמת העצמאות', 'תשח', 'independence', 'independance', '1948'], f: per(/מלחמת העצמאות/) },
  ].map(k => ({ ...k, w: k.w.map(norm).sort((a, b) => b.length - a.length) }));
  const REG = [
    { he: 'ירושלים', w: ['ירושלים', 'בירושלים', 'jerusalem', 'jérusalem', 'yerushalayim'], f: (la, lo) => Math.hypot((la - 31.7767) * 111, (lo - 35.2345) * 94.6) <= 20 },
    { he: 'גליל', w: ['גליל', 'בגליל', 'הגליל', 'galilee', 'galilée'], f: (la, lo) => la >= 32.55 && la <= 33.35 && lo < 35.66 },
    { he: 'גולן', w: ['גולן', 'בגולן', 'הגולן', 'golan'], f: (la, lo) => la >= 32.65 && lo >= 35.62 },
    { he: 'נגב', w: ['נגב', 'בנגב', 'הנגב', 'negev', 'néguev'], f: (la, lo) => la < 31.35 },
    { he: 'מדבר יהודה', w: ['מדבר יהודה', 'במדבר יהודה', 'ים המלח', 'judean desert', 'désert de judée', 'dead sea', 'mer morte'], f: (la, lo) => la >= 31.0 && la <= 31.95 && lo >= 35.3 && lo <= 35.6 },
  ].map(k => ({ ...k, geo: true, w: k.w.map(norm) }));
  function parseKw(q) { // retire les mots-clés reconnus (expressions les plus longues d'abord) ; le reste = texte libre
    let rest = ' ' + q + ' '; const hit = [];
    const words = KW.concat(REG).flatMap(k => k.w.map(w => [w, k])).sort((a, b) => b[0].length - a[0].length);
    for (const [w, k] of words) { const re = new RegExp('(^|\\s)(?:ו|ה|ב|של )?' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (/[a-z]$/.test(w) ? 's?' : '') + '(?=\\s|$)'); if (re.test(rest)) { if (!hit.includes(k)) hit.push(k); rest = rest.replace(re, ' '); } }
    const QW = /\s(מתי|מה|מהו|מהי|מהם|מהן|מי|מיהו|מיהי|איפה|היכן|איזה|איזו|אילו|באיזה|באיזו|למה|מדוע|איך|כיצד|כמה|האם|where|when|what|who|which|why|how|ou|quand|quoi|qui|quel|quelle|quels|quelles|pourquoi|comment|combien|est ce que)(?=\s)/g;
    const question = QW.test(rest); rest = rest.replace(QW, ' ');
    for (let i = 0; i < 2; i++) rest = rest.replace(/\s(כל|את|של|מימי|מתקופת|תקופת|ימי|בתקופת|ה|יש|היו|היה|הייתה|נמצא|נמצאת|נמצאים|נמצאו|עם|על|אל|לי|is|are|was|were|there|in|a|an|all|the|of|from|de|des|du|la|le|les|il|y|a|sont|est|toutes|tous|un|une|en|dans)(?=\s)/g, ' ');
    rest = rest.trim();
    return { hit, question, free: rest ? rest.split(' ').filter(t => t.length > 1) : [] };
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
  let mons = null;
  async function loadMons() {
    if (mons) return mons; mons = [];
    const yr0 = p => { const t = (p.dates && p.dates.he) || '', m = t.match(/\d+/); if (!m) return null; return /לפנה/.test(t.split(/[–-]/)[0]) ? -m[0] : +m[0]; };
    // liste des sites 3D publiés = « otherSites » d'un site (la même liste que les liens « אתרים נוספים בתלת-ממד »)
    let SITES3D = [];
    try { const g = await (await fetch('sites3d/gamla/site.json', { cache: 'force-cache' })).json(); SITES3D = ['gamla', ...Object.keys(g.otherSites || {}).filter(k => k !== 'gamla')]; } catch (e) { return mons; }
    const all = await Promise.all(SITES3D.map(site => Promise.all([fetch('sites3d/' + site + '/site.json', { cache: 'force-cache' }).then(r => r.json()), fetch('sites3d/' + site + '/geo.json', { cache: 'force-cache' }).then(r => r.json())]).then(([d, g]) => {
      const a = g.anchors[site] || Object.values(g.anchors)[0]; if (!a) return [];
      return (d.monuments || []).map(m => { const ps = (d.periods || []).filter(p => p.n >= (m.from || 1) && p.n <= (m.to || 99)), nm = (m.name && m.name.he) || '', tt = (m.text && m.text.he) || '';
        return { mon: m, site, title: d.title, lat: a.lat, lon: a.lon, eras: ps.map(p => p.era === 'roman' && yr0(p) != null && yr0(p) <= 73 ? 'roman<73' : p.era), per: ps.map(p => (p.name && p.name.he) || ''), n0: m.from || 1,
          nt: ' ' + norm(nm + ' ' + tt) + ' ', text: norm([d.title && d.title.he, nm, tt].join(' ')) }; });
    }).catch(() => [])));
    mons = all.flat(); return mons;
  }
  const has = (txt, t) => txt.includes(t) || (t.length > 3 && /^[הבולמש]/.test(t) && txt.includes(t.slice(1))); // « בקיסריה » trouve « קיסריה »
  function kwSearch(q) {
    const P = parseKw(q), free = P.free, geo = P.hit.filter(k => k.geo), hit = P.hit.filter(k => !k.geo); if (!hit.length && !geo.length && !(P.question && free.length)) return null;
    const inGeo = (la, lo) => geo.every(g => g.f(la, lo));
    // un mot-clé correspond par l'étiquette / la période du site, ou s'il est écrit dans un fait du site ;
    // preuve affichée = le fait qui contient le plus de mots-clés ; en tête, les sites où un même fait les contient tous
    const res = [];
    for (const x of exam) {
      if (!free.every(t => has(x.text, t)) || !inGeo(x.s.lat, x.s.lon)) continue;
      let best = null, bestN = -1;
      for (const f of x.facts) { const n = hit.filter(k => k.rx && k.rx.test(f.n)).length + free.filter(t => has(f.n, t)).length; if (n > bestN) { bestN = n; best = f; } }
      const ok = hit.every(k => k.f(x.s) || (k.rx && x.facts.some(f => k.rx.test(f.n))));
      if (!ok) continue;
      res.push({ ...x, ev: bestN > 0 ? best.he : '', score: bestN === hit.length + free.length ? 2 : bestN > 0 ? 1 : 0 });
    }
    // monuments des sites 3D : époques du monument (début → fin) ; un type demandé doit être écrit dans son nom ou son texte
    for (const m of (mons || [])) {
      if (!free.every(t => has(m.text, t)) || !inGeo(m.lat, m.lon)) continue;
      const types = hit.filter(k => !k.eras), pers = hit.filter(k => k.eras);
      if (!types.every(k => k.rx && k.rx.test(m.nt))) continue;
      if (!pers.every(k => m.eras.some(e => k.eras.includes(e)) || (k.rx && k.rx.test(m.nt)))) continue;
      const n = hit.filter(k => k.rx && k.rx.test(m.nt)).length;
      res.push({ m3: m, ev: (m.mon.text && m.mon.text.he) || '', score: n === hit.length ? 2 : 1, lat: m.lat, lon: m.lon });
    }
    // site d'examen et monument 3D au même endroit : on garde le plus précis (monument), sauf meilleure preuve
    const pos = r => r.m3 ? [r.lat, r.lon] : [r.s.lat, r.s.lon], out = [];
    res.sort((a, b) => b.score - a.score || (a.m3 ? -1 : 1));
    for (const r of res) { const [la, lo] = pos(r);
      if (out.some(o => { const [ol, oo] = pos(o); return !o.m3 !== !r.m3 && Math.hypot((ol - la) * 111, (oo - lo) * 94.6) < 2 && o.score >= r.score; })) continue;
      out.push(r); }
    return { hit: hit.concat(geo), free, res: out };
  }
  let hl = null;
  function showAll(res, auto) {
    const map = window.MDMap, L = window.L; if (!map || !L) return;
    if (!res.length) { if (hl) { map.removeLayer(hl); hl = null; } return; }
    if (hl) map.removeLayer(hl);
    hl = L.layerGroup(res.map((x, i) => L.marker(x.m3 ? [x.lat, x.lon] : [x.s.lat, x.s.lon], { keyboard: false, title: x.m3 ? ((x.m3.mon.name && x.m3.mon.name.he) || '') : (x.s.short || x.s.he), icon: L.divIcon({ className: 'ps-hit', iconSize: [0, 0], html: `<span>${i + 1}</span>` }) }).on('click', () => openExam(x)))).addTo(map);
    map.flyToBounds(res.map(x => x.m3 ? [x.lat, x.lon] : [x.s.lat, x.s.lon]), { padding: [60, 60], maxZoom: 13, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.9 });
    if (!auto) { close(); input.blur(); }
  }
  // détails d'un résultat : la phrase du cours qui répond, les autres phrases utiles, retour à la liste
  const hiFacts = (facts, k) => { const ws = (k ? k.free : []), rx = (k ? k.hit : []).filter(h => h.rx);
    const sc = f => rx.filter(h => h.rx.test(f.n)).length + ws.filter(t => has(f.n, t)).length;
    return facts.map(f => [sc(f), f]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 5).map(x => x[1]); };
  // bouton « ↩ חזרה לתוצאות » dans l'en-tête de la fiche (toujours visible, même fiche repliée)
  function addBack() { const h = document.getElementById('sheetHead'), c = document.getElementById('closeSheet'); if (!h || !c || !lastKw) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ps-back'; b.dataset.back = '1'; b.textContent = '↩ ' + T.back + ' (' + lastKw.res.length + ')';
    b.addEventListener('click', () => { c.click(); reopen(); }); h.style.flexWrap = 'wrap'; [...h.children].forEach(x => { if (x !== c && x.tagName === 'DIV') x.style.flex = '1 1 0'; }); h.appendChild(b); }
  function dot(lat, lon) { const map = window.MDMap, L = window.L; if (!map || !L) return; if (pin) map.removeLayer(pin);
    pin = L.marker([lat, lon], { interactive: false, keyboard: false, icon: L.divIcon({ className: '', iconSize: [0, 0], html: '<div class="ps-dot"></div>' }) }).addTo(map); }
  function openExam(x) {
    if (x.m3) { const m = x.m3, nm = (m.mon.name && m.mon.name.he) || '', tt = (m.mon.text && m.mon.text.he) || '', site = (m.title && m.title.he) || m.site;
      const link = 'site3d.html?site=' + encodeURIComponent(m.site) + '&period=' + m.n0 + '&q=' + encodeURIComponent(nm);
      const per = [...new Set(m.per)].filter(Boolean);
      const html = `${tt ? `<div class="tk-ref" style="border-inline-start-color:#ffd98a"><b>📖 ${esc(T.what)}</b><p>${esc(tt)}</p></div>` : ''}` +
        (per.length ? `<p class="notice">🕰️ ${esc(per.join(' · '))}</p>` : '') +
        `<div class="cta-zone"><a class="play" href="${esc(link)}">🏛️ ${esc(T.open3d)} ←</a></div>` +
        `<p class="foot">${esc(T.src3d)}</p>`;
      dot(m.lat, m.lon);
      if (window.MDOpenPlace) window.MDOpenPlace({ kind: 'info', key: 'info:' + m.site + ':' + nm, id: 'info:' + m.site + ':' + nm, icon: '🏛️', sub: T.m3 + ' · ' + site, title: nm, sub2: per.slice(0, 3).join(' · '), html, lat: m.lat, lon: m.lon, placed: [{ name: nm, lat: m.lat, lon: m.lon }] });
      else go({ name: nm + ' — ' + site, lat: m.lat, lon: m.lon, link });
      addBack();
      close(); input.blur(); return; }
    const s = x.s, r = x.r, p = { kind: 'exam', key: 'exam:' + r.id + ':' + s.id, id: 'exam:' + r.id + ':' + s.id, region: r.id, regionHe: r.he, emoji: r.emoji || '📝', site: s, title: s.short || s.he, lat: s.lat, lon: s.lon, placed: [{ name: s.short || s.he, lat: s.lat, lon: s.lon }] };
    const map = window.MDMap; if (map) map.flyTo([s.lat, s.lon], Math.max(map.getZoom(), 13), { duration: 0.6 });
    if (window.MDOpenPlace) window.MDOpenPlace(p);
    // en haut de la fiche : pourquoi ce lieu sort dans la recherche (phrases du cours) + retour à la liste
    const body = document.getElementById('sheetBody'), fs = hiFacts(x.facts || [], lastKw);
    if (body && fs.length) { const d = document.createElement('div'); d.className = 'ps-why';
      d.innerHTML = `<div class="tk-ref" style="border-inline-start-color:#ffd98a"><b>🔎 ${esc(T.why)}</b>${fs.map(f => `<p>${esc(f.he)}</p>`).join('')}</div>`; body.prepend(d); }
    addBack();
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
    h += k.res.length ? items.map((it, i) => { if (it.exam.m3) { const m = it.exam.m3, ev = it.exam.ev; return `<button type="button" role="option" id="psr${i}" data-i="${i}"><span class="ic" aria-hidden="true">🏛️</span><span class="tx"><b>${i + 1}. ${esc((m.mon.name && m.mon.name.he) || '')} — ${esc((m.title && m.title.he) || m.site)}</b><small>${esc(T.m3)} · ${esc([...new Set(m.per)].slice(0, 3).join(' · '))}</small>${ev ? `<small class="ev">${it.exam.score === 2 ? '✓ ' : ''}« ${esc(ev.length > 170 ? ev.slice(0, 167) + '…' : ev)} »</small>` : ''}</span></button>`; }
      const s = it.exam.s, r = it.exam.r; return `<button type="button" role="option" id="psr${i}" data-i="${i}"><span class="ic" aria-hidden="true">${esc(r.emoji || '📝')}</span><span class="tx"><b>${i + 1}. ${esc(s.short || s.he)}</b><small>📝 ${esc(r.he)}${(s.periods || []).length ? ' · ' + esc(s.periods.slice(0, 3).join(' · ')) : ''}</small>${it.exam.ev ? `<small class="ev">${it.exam.score === 2 ? '✓ ' : ''}« ${esc(it.exam.ev)} »</small>` : ''}</span></button>`; }).join('') : `<div class="msg">${esc(T.noKw)}</div>`;
    box.innerHTML = h; box.hidden = false; active = -1; input.setAttribute('aria-expanded', 'true'); lastKw = k;
  }
  let lastKw = null, autoT = null;
  function reopen() { if (!input) return; const q = norm(input.value); if (q.length < 2) return; const k = kwSearch(q); if (k) { renderKw(q, k); showAll(k.res, true); } else run(true); }
  function clearHits() { if (hl && window.MDMap) { window.MDMap.removeLayer(hl); hl = null; } }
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
    await Promise.all([loadOurs(), loadExam(), loadMons()]); lastQ = q;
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
      L.marker([p.lat, p.lon], { keyboard: false, title: T.clear, icon: L.divIcon({ className: 'ps-pin', iconSize: [0, 0], html: `<span>${esc(p.name)}${p.link ? ` <a href="${esc(p.link)}" class="ps3d">🏛️ 3D</a>` : ''} ✕</span>` }) }).on('click', ev => { const t = ev.originalEvent && ev.originalEvent.target; if (t && t.closest && t.closest('.ps3d')) return; map.removeLayer(pin); pin = null; })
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
    input.addEventListener('input', async () => { clearTimeout(timer); clearTimeout(autoT); const q = norm(input.value); if (q.length < 2) { clearHits(); return close(); } await Promise.all([loadExam(), loadMons()]); if (norm(input.value) !== q) return; const k = kwSearch(q);
      if (k) { renderKw(q, k); autoT = setTimeout(() => { if (lastKw === k) showAll(k.res, true); }, 700); return; } // la carte se filtre toute seule sur les résultats
      clearHits(); timer = setTimeout(() => run(false), 900); });
    input.addEventListener('focus', () => { if (box.hidden && lastKw && norm(input.value).length >= 2) reopen(); });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') return close();
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !box.hidden && items.length) { e.preventDefault(); active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; box.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === active)); input.setAttribute('aria-activedescendant', 'psr' + active); return; }
      if (e.key === 'Enter') { if (active >= 0 && items[active]) { e.preventDefault(); e.stopImmediatePropagation(); const it = items[active]; if (it.exam) openExam(it.exam); else go(it); } else { clearTimeout(timer); run(true); } }
    }, true);
    box.addEventListener('click', e => { if (e.target.closest('[data-all]') && lastKw) return showAll(lastKw.res); const b = e.target.closest('[data-i]'); const it = b && items[+b.dataset.i]; if (!it) return; if (it.exam) openExam(it.exam); else go(it); });
    document.addEventListener('pointerdown', e => { if (!box.hidden && !box.contains(e.target) && e.target !== input) close(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.MDPlaceSearch = { run: () => run(true), go, reopen, parseKw: q => { const r = parseKw(norm(q)); return { hit: r.hit.map(k => k.he), free: r.free }; }, clearHits, isKw: q => !!(exam && exam.length && kwSearch(norm(q))) };
})();
