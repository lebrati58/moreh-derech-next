/* Moreh Derech NEXT — « מסע בני ישראל » : l'histoire des Hébreux en cartes, des patriarches à 586.
   Données : kingdoms/hebrews.json (tracés schématiques ; chaque étape cite le cours, les versets et חז״ל).
   Usage : MDKingdoms.open({ step: 'david' }) ouvre la carte plein écran (page Histoire et carte d'Israël). */
(function () {
  const LANG = (document.documentElement.lang || 'he').slice(0, 2), RTL = LANG === 'he';
  const T = {
    he: { kings: '👑 מלך אחר מלך', kJ: 'יהודה', kI: 'ישראל', kU: 'הממלכה המאוחדת', reign: 'מלך', back: '↩ חזרה לשלבים', kingOf: { judah: 'מלך יהודה', israel: 'מלך ישראל', united: 'מלך ישראל המאוחדת' }, kHint: 'לחצו על מלך: המפה עוברת למצב בימיו.', title: 'מסע בני ישראל — מהאבות ועד החורבן', prev: 'הקודם', next: 'הבא', close: 'סגירה', chg: 'מה השתנה', src: 'מקורות', hz: '📜 חז״ל', trad: 'מסורת מקראית', hist: 'היסטוריה (לפי הקורס)', before: 'הגבול הקודם', schem: 'מפה סכמטית: גבולות ומסלולים משוערים, לא קווים מדויקים.', vas: 'כפופה', load: 'טוען…', err: 'לא הצלחנו לטעון את המפה.' },
    fr: { kings: '👑 Roi par roi', kJ: 'Juda', kI: 'Israël', kU: 'Royaume uni', reign: 'Règne', back: '↩ Retour aux étapes', kingOf: { judah: 'roi de Juda', israel: 'roi d’Israël', united: 'roi d’Israël uni' }, kHint: 'Touchez un roi : la carte passe à son règne.', title: 'Le voyage des Hébreux — des patriarches à la destruction', prev: 'Précédent', next: 'Suivant', close: 'Fermer', chg: 'Ce qui change', src: 'Sources', hz: '📜 Talmud et Midrach', trad: 'Récit biblique', hist: 'Histoire (selon le cours)', before: 'Frontière précédente', schem: 'Carte schématique : frontières et itinéraires approximatifs.', vas: 'vassal', load: 'Chargement…', err: 'Impossible de charger la carte.' },
    en: { kings: '👑 King by king', kJ: 'Judah', kI: 'Israel', kU: 'United kingdom', reign: 'Reign', back: '↩ Back to stages', kingOf: { judah: 'king of Judah', israel: 'king of Israel', united: 'king of united Israel' }, kHint: 'Tap a king: the map switches to his reign.', title: 'The journey of the Hebrews — patriarchs to destruction', prev: 'Previous', next: 'Next', close: 'Close', chg: 'What changed', src: 'Sources', hz: '📜 Talmud and Midrash', trad: 'Biblical narrative', hist: 'History (per the course)', before: 'Previous border', schem: 'Schematic map: approximate borders and routes.', vas: 'vassal', load: 'Loading…', err: 'Could not load the map.' },
    ru: { kings: '👑 Царь за царём', kJ: 'Иудея', kI: 'Израиль', kU: 'Единое царство', reign: 'Правление', back: '↩ К этапам', kingOf: { judah: 'царь Иудеи', israel: 'царь Израиля', united: 'царь единого Израиля' }, kHint: 'Нажмите на царя — карта покажет его время.', title: 'Путь евреев — от праотцев до разрушения', prev: 'Назад', next: 'Далее', close: 'Закрыть', chg: 'Что изменилось', src: 'Источники', hz: '📜 Талмуд и мидраш', trad: 'Библейский рассказ', hist: 'История (по курсу)', before: 'Прежняя граница', schem: 'Схематичная карта: границы и маршруты приблизительны.', vas: 'вассал', load: 'Загрузка…', err: 'Не удалось загрузить карту.' },
  }[LANG] || {};
  const tx = o => (o && (o[LANG] || (LANG !== 'he' && o.en) || o.he)) || '';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  let DATA = null, loading = null;
  const load = () => loading || (loading = fetch(BASE + 'kingdoms/hebrews.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => (DATA = d)));
  function KG_BASE() { const s = document.currentScript || [...document.scripts].find(x => /kingdoms\.js/.test(x.src)); return s && s.src ? s.src.replace(/kingdoms\.js.*$/, '') : ''; }
  const BASE = KG_BASE();

  const CSS = `
.kg{position:fixed;inset:0;z-index:3000;display:flex;flex-direction:column;background:#0b1230;color:#fff;font-family:inherit}
.kg[hidden]{display:none}
.kg-top{display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top,0px)) 10px 6px}
.kg-top h2{flex:1;margin:0;font-size:15px;font-weight:900;line-height:1.2}
.kg-x{flex:none;width:38px;height:38px;border-radius:12px;border:1px solid #ffffff40;background:#1d2a56;color:#fff;font-size:18px;font-weight:900;cursor:pointer}
.kg-eras{display:flex;gap:4px;padding:0 10px 6px}
.kg-eras button{all:unset;box-sizing:border-box;flex:1 1 0;min-width:0;text-align:center;cursor:pointer;padding:7px 4px;border-radius:11px;background:#1a2550;font-size:11.5px;font-weight:900;line-height:1.15;color:#c9d1ee;transition:background .25s,color .25s}
.kg-eras button[aria-pressed=true]{background:#f3e6c4;color:#2a1e08;box-shadow:0 0 0 2px #fff}
.kg-steps{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 10px 8px}.kg-steps::-webkit-scrollbar{display:none}
.kg-steps button{all:unset;flex:none;cursor:pointer;padding:6px 11px;border-radius:999px;border:1px solid #ffffff33;font-size:12.5px;font-weight:800;white-space:nowrap}
.kg-steps button[aria-pressed=true]{background:#fff;color:#0b1230}
.kg-steps.swap{animation:kgswap .4s ease-out}@keyframes kgswap{from{opacity:0;transform:translateX(var(--dx,30px))}to{opacity:1;transform:none}}
.kg-body{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch}
.kg-mapw{position:relative;margin:0 10px;border-radius:16px;overflow:hidden;background:#e8dcbd;box-shadow:inset 0 0 0 2px #b9a476,0 8px 24px #0008}
.kg-map{display:block;width:100%;height:auto;max-height:72vh}
.kg-map .lbl{font-weight:900;paint-order:stroke;stroke:#f4ead2;stroke-linejoin:round;fill:#2a1e08;text-anchor:middle}
.kg-map .pl{font-weight:900;paint-order:stroke;stroke:#f4ead2cc;stroke-linejoin:round;text-anchor:middle;letter-spacing:.5px}
.kg-map .poly{transition:opacity .5s}
.kg-map .in{animation:kgin .7s ease-out both}@keyframes kgin{from{opacity:0}to{opacity:1}}
.kg-map .route{fill:none;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.kg-map .route.draw{stroke-dasharray:var(--len);stroke-dashoffset:var(--len);animation:kgdraw 2.2s ease-in-out .25s forwards}
@keyframes kgdraw{to{stroke-dashoffset:0}}
.kg-map .pt{animation:kgpop .4s ease-out both}@keyframes kgpop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}
.kg-map .pt{transform-box:fill-box;transform-origin:center}
.kg-badge{position:absolute;top:8px;inset-inline-start:8px;padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:900;background:#0b1230d9;color:#ffd98a}
.kg-badge.hist{color:#9fe0c0}
.kg-nav{position:absolute;bottom:8px;inset-inline:8px;display:flex;justify-content:space-between;pointer-events:none}
.kg-nav button{pointer-events:auto;width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:#0b1230d9;color:#fff;font-size:22px;font-weight:900;cursor:pointer}
.kg-nav button:disabled{opacity:.3}
.kg-card{padding:12px 14px calc(18px + env(safe-area-inset-bottom,0px));max-width:760px;margin:0 auto}
.kg-card .yt{display:inline-block;font-size:12px;font-weight:900;padding:3px 10px;border-radius:999px;background:#f3e6c4;color:#2a1e08}
.kg-card h3{margin:8px 0 6px;font-size:20px;font-weight:900;line-height:1.25}
.kg-card p{margin:0 0 10px;font-size:14.5px;line-height:1.6;color:#e7ebfb}
.kg-card h4{margin:14px 0 6px;font-size:12.5px;font-weight:900;color:#f3e6c4;letter-spacing:.4px}
.kg-chg{list-style:none;margin:0;padding:0;display:grid;gap:5px}
.kg-chg li{padding:7px 10px;border-radius:10px;background:#16224a;font-size:13.5px;font-weight:700;border-inline-start:4px solid #8a94b8}
.kg-chg li.plus{border-color:#0aac23}.kg-chg li.minus{border-color:#c8333a}.kg-chg li.warn{border-color:#d28e05}
.kg-leg{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.kg-leg span{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:800;padding:3px 9px;border-radius:999px;background:#16224a}
.kg-leg i{width:12px;height:12px;border-radius:3px;background:var(--c)}.kg-leg i.v{background:repeating-linear-gradient(135deg,var(--c) 0 3px,transparent 3px 6px);outline:1px solid var(--c)}
.kg-leg i.g{background:none;border:2px dashed #fff;border-radius:3px}
.kg-src{list-style:none;margin:0;padding:0;display:grid;gap:4px}.kg-src a{color:#9ec5ff;font-size:13px;font-weight:700;text-decoration:none}.kg-src a:hover{text-decoration:underline}
.kg-src.hz a{color:#ffd98a}
.kg-hint{font-size:12.5px;color:#aab3d6;margin:0 0 8px}
.kg-kings{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.kg-kings .u{grid-column:1/-1;display:flex;gap:6px}.kg-kings .u button{flex:1}
.kg-kings .col{display:grid;gap:5px;align-content:start}.kg-kings .col>b{font-size:12px;font-weight:900;text-align:center;padding:4px;border-radius:8px}
.kg-kings .j>b{background:#d28e05;color:#1d1405}.kg-kings .i>b{background:#338ced;color:#fff}
.kg-kings button{all:unset;box-sizing:border-box;cursor:pointer;padding:6px 9px;border-radius:10px;background:#16224a;font-size:13px;font-weight:800;line-height:1.2;border-inline-start:4px solid #9887ef}
.kg-kings button.judah{border-color:#d28e05}.kg-kings button.israel{border-color:#338ced}
.kg-kings button small{display:block;font-size:11px;font-weight:700;color:#aab3d6}
.kg-kings button[aria-pressed=true]{background:#fff;color:#0b1230}.kg-kings button[aria-pressed=true] small{color:#3b4470}
.kg-kings button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.kg-back{all:unset;cursor:pointer;display:inline-block;margin:0 0 8px;padding:5px 11px;border-radius:999px;border:1px solid #ffffff55;font-size:12.5px;font-weight:800}
.kg-dyn{font-size:13px!important;color:#ffd98a!important;font-weight:800;margin:-2px 0 6px!important}
.kg-note{font-size:11.5px;color:#aab3d6;margin-top:12px;line-height:1.5}
@media (min-width:900px){.kg-body{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(320px,1fr);gap:10px;padding:0 10px}.kg-mapw{margin:0;align-self:start;position:sticky;top:0}.kg-map{max-height:calc(100vh - 150px)}.kg-card{padding-top:4px}}
@media (prefers-reduced-motion:reduce){.kg-map .in,.kg-map .pt,.kg-steps.swap{animation:none}.kg-map .route.draw{animation:none;stroke-dashoffset:0}}
`;
  let root = null, cur = 0, shownEra = -1;
  function ensure() {
    if (root) return root;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    root = document.createElement('div'); root.className = 'kg'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'kgTitle'); root.dir = RTL ? 'rtl' : 'ltr';
    root.innerHTML = `<div class="kg-top"><h2 id="kgTitle">🗺️ ${esc(T.title)}</h2><button type="button" class="kg-x" aria-label="${esc(T.close)}">✕</button></div><div class="kg-eras" role="group"></div><div class="kg-steps" role="group"></div><div class="kg-body"><div class="kg-mapw"><svg class="kg-map" role="img"></svg><span class="kg-badge"></span><div class="kg-nav"><button type="button" class="kg-p" aria-label="${esc(T.prev)}">${RTL ? '›' : '‹'}</button><button type="button" class="kg-n" aria-label="${esc(T.next)}">${RTL ? '‹' : '›'}</button></div></div><div class="kg-card" aria-live="polite"></div></div>`;
    document.body.appendChild(root);
    root.querySelector('.kg-x').onclick = close;
    root.querySelector('.kg-p').onclick = () => kingI >= 0 ? showKing(kingI - 1) : go(cur - 1);
    root.querySelector('.kg-n').onclick = () => kingI >= 0 ? showKing(kingI + 1) : go(cur + 1);
    root.querySelector('.kg-card').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { showKing(+b.dataset.k); root.querySelector('.kg-mapw').scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); return; } if (e.target.closest('.kg-back')) go(cur); });
    root.querySelector('.kg-eras').onclick = e => { const b = e.target.closest('[data-e]'); if (b) go(DATA.steps.findIndex(s => s.era === +b.dataset.e)); };
    root.querySelector('.kg-steps').onclick = e => { const b = e.target.closest('[data-i]'); if (b) go(+b.dataset.i); };
    root.addEventListener('keydown', e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') go(cur + (RTL ? 1 : -1)); else if (e.key === 'ArrowRight') go(cur + (RTL ? -1 : 1)); });
    let x0 = null; const mw = root.querySelector('.kg-mapw');
    mw.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    mw.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 60) go(cur + ((dx < 0) !== RTL ? 1 : -1)); });
    return root;
  }
  function close() { if (!root) return; root.hidden = true; document.documentElement.style.overflow = ''; try { history.replaceState(history.state, '', location.href.replace(/([?&])kg=[^&#]*&?/, '$1').replace(/[?&](#|$)/, '$1')); } catch (e) {} if (open.onclose) open.onclose(); }

  // ---------- carte SVG ----------
  function proj(view) {
    const [s, w, n, e] = view, k = Math.cos(((s + n) / 2) * Math.PI / 180), W = 1000, sx = W / ((e - w) * k), H = Math.round((n - s) * sx);
    return { W, H, p: (la, lo) => [((lo - w) * k * sx), ((n - la) * sx)], f: sx / 100 };
  }
  const path = (P, pts, close) => pts.map((q, i) => { const [x, y] = P.p(q[0], q[1]); return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join('') + (close ? 'Z' : '');
  const cen = (P, pts) => { let a = 0, x = 0, y = 0; const q = pts.map(t => P.p(t[0], t[1])); for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const c = q[j][0] * q[i][1] - q[i][0] * q[j][1]; a += c; x += (q[j][0] + q[i][0]) * c; y += (q[j][1] + q[i][1]) * c; } a /= 2; return Math.abs(a) < 1 ? q[0] : [x / (6 * a), y / (6 * a)]; };
  const area = (P, pts) => { const q = pts.map(t => P.p(t[0], t[1])); let a = 0; for (let i = 0, j = q.length - 1; i < q.length; j = i++) a += q[j][0] * q[i][1] - q[i][0] * q[j][1]; return Math.abs(a / 2); };
  const STYLE = { own: [0.5, 1, false], vassal: [0.28, 1, true], enemy: [0.22, 0.9, false], empire: [0.38, 1, false], other: [0.13, 0.6, false], faded: [0.18, 0.5, false], ruined: [0.2, 1, true] };
  function svg(i, animate) { const s = DATA.steps[i], prev = DATA.steps[i - 1]; return draw(s, prev && prev.era === s.era && JSON.stringify(prev.view) === JSON.stringify(s.view) ? prev.pol : null, animate); }
  function draw(s, prevPol, animate) {
    const P = proj(s.view), G = DATA.geo, R = DATA.regions, fs = 34 * Math.max(1, Math.min(1.9, P.H / P.W * 0.85));
    const ghost = prevPol ? prevPol.filter(p => p.st === 'own' && !p.k.startsWith('t_')) : [];
    let o = `<defs>${[...new Set(s.pol.map(p => p.c))].map(c => `<pattern id="h${c.slice(1)}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="${c}" fill-opacity=".12"/><line x1="0" y1="0" x2="0" y2="9" stroke="${c}" stroke-width="3.2" stroke-opacity=".7"/></pattern>`).join('')}
      <marker id="kgArr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker>
      <filter id="kgPaper"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .45  0 0 0 0 .3  0 0 0 .09 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
      <radialGradient id="kgVig" cx="50%" cy="45%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#5a4320" stop-opacity=".28"/></radialGradient></defs>
      <rect width="${P.W}" height="${P.H}" fill="#ecdfbf"/>`;
    const water = '#a9c9d8', river = '#5f93b5';
    ['seaW', 'redsea', 'gulf'].forEach(k => { o += `<path d="${path(P, G[k], true)}" fill="${water}" stroke="#6f97ad" stroke-width="1.4"/>`; });
    ['kinneret', 'deadsea'].forEach(k => { o += `<path d="${path(P, G[k], true)}" fill="${water}" stroke="#6f97ad" stroke-width="1"/>`; });
    ['nile', 'nile2', 'euphrates', 'tigris', 'jordan', 'jordan2'].forEach(k => { o += `<path d="${path(P, G[k])}" fill="none" stroke="${river}" stroke-width="${k.startsWith('jordan') ? 2 : 2.4}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`; });
    // royaumes et peuples
    const labels = [];
    s.pol.forEach((p, k) => {
      const [op0, so, hatch] = STYLE[p.st] || STYLE.other, op = s.focus && p.st === 'own' && p.k !== s.focus ? op0 * 0.45 : op0;
      const g = p.r.map(r => `<path d="${path(P, R[r], true)}" fill="${hatch ? `url(#h${p.c.slice(1)})` : p.c}" fill-opacity="${hatch ? 1 : op}" stroke="${p.c}" stroke-opacity="${so}" stroke-width="${p.st === 'own' || p.st === 'empire' ? 4 : 2.4}" stroke-linejoin="round"${p.st === 'other' ? ' stroke-dasharray="5 4"' : ''}/>`).join('');
      o += `<g class="poly${animate ? ' in' : ''}" style="animation-delay:${k * 60}ms"><title>${esc(tx(p.name))}</title>${g}</g>`;
      const big = p.r.slice().sort((a, b) => area(P, R[b]) - area(P, R[a]))[0], [x, y] = cen(P, R[big]);
      labels.push({ x, y, t: tx(p.name), sub: p.sub ? tx(p.sub) : (p.st === 'vassal' ? T.vas : ''), c: p.c, main: p.st === 'own' || p.st === 'empire', a: area(P, R[big]) });
    });
    ghost.forEach(p => p.r.forEach(r => { o += `<path d="${path(P, R[r], true)}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 6" opacity=".9"/>`; }));
    // parcours
    (s.routes || []).forEach((r, k) => {
      const pts = r.pts.map(q => P.p(q[0], q[1])); let len = 0; for (let j = 1; j < pts.length; j++) len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
      const d = pts.map((q, j) => (j ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('');
      o += `<path d="${d}" class="route" stroke="#fff" stroke-width="13" opacity=".75" fill="none"/><path d="${d}" class="route${animate ? ' draw' : ''}" stroke="${r.c}" marker-mid="url(#kgArr)" marker-end="url(#kgArr)" style="--len:${Math.ceil(len)};animation-delay:${0.25 + k * 1.2}s"/>`;
    });
    // étiquettes des peuples (les plus grandes d'abord)
    labels.sort((a, b) => (b.main - a.main) || (b.a - a.a)).forEach(l => {
      const size = (l.main ? 1.15 : 0.85) * fs;
      o += `<text class="pl" x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" font-size="${size.toFixed(1)}" fill="${l.main ? '#1d1405' : '#3b2f18'}" stroke-width="${(size / 3.5).toFixed(1)}">${esc(l.t)}</text>` + (l.sub ? `<text class="pl" x="${l.x.toFixed(1)}" y="${(l.y + size).toFixed(1)}" font-size="${(size * 0.7).toFixed(1)}" fill="#5a4320" stroke-width="${(size / 4.5).toFixed(1)}">(${esc(l.sub)})</text>` : '');
    });
    // villes repères (époque des rois) : point toujours, nom seulement s'il ne chevauche rien
    const boxes = [], hit = b => boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]), wbox = (x, y, t, sz) => { const w = t.length * sz * 0.55; return [x - w / 2, y - sz, x + w / 2, y + 2]; };
    labels.forEach(l => { const sz = (l.main ? 1.15 : 0.85) * fs; boxes.push(wbox(l.x, l.y, l.t, sz)); });
    (s.caps || []).forEach(c => { if (!tx(c.name)) return; const [x, y] = P.p(c.lat, c.lon); boxes.push(wbox(x, y - fs * 0.6, tx(c.name), fs * 0.82)); });
    if (s.era === 3 && DATA.cities) {
      const taken = new Set((s.caps || []).map(c => c.name.he)), cs = fs * 0.62;
      DATA.cities.forEach(c => {
        if (taken.has(c.name.he) || c.lat < s.view[0] || c.lat > s.view[2] || c.lon < s.view[1] || c.lon > s.view[3]) return;
        const [x, y] = P.p(c.lat, c.lon), t = tx(c.name), b = wbox(x, y - cs * 0.55, t, cs);
        o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(fs * 0.17).toFixed(1)}" fill="#5a4320" stroke="#f4ead2" stroke-width="2"/>`;
        if (!hit(b)) { boxes.push(b); o += `<text class="lbl" x="${x.toFixed(1)}" y="${(y - cs * 0.55).toFixed(1)}" font-size="${cs.toFixed(1)}" font-weight="700" fill="#4a3a1c" stroke-width="${(cs / 4).toFixed(1)}">${esc(t)}</text>`; }
      });
    }
    // lieux
    (s.caps || []).forEach((c, k) => {
      if (!tx(c.name)) return; const [x, y] = P.p(c.lat, c.lon);
      o += `<g class="pt" style="animation-delay:${animate ? 300 + k * 140 : 0}ms"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(fs * 0.3).toFixed(1)}" fill="#2a1e08" stroke="#f4ead2" stroke-width="4"/><text class="lbl" x="${x.toFixed(1)}" y="${(y - fs * 0.6).toFixed(1)}" font-size="${(fs * 0.82).toFixed(1)}" stroke-width="${(fs / 4).toFixed(1)}">${esc(tx(c.name))}</text></g>`;
    });
    o += `<rect width="${P.W}" height="${P.H}" fill="url(#kgVig)" pointer-events="none"/><rect width="${P.W}" height="${P.H}" filter="url(#kgPaper)" pointer-events="none"/>`;
    return { o, W: P.W, H: P.H };
  }

  // ---------- fiche ----------
  function card(i) {
    const s = DATA.steps[i], ch = (s.chg || []).map(c => { const t = tx(c); return `<li class="${/^\s*\+/.test(t) ? 'plus' : /^\s*[−-]/.test(t) ? 'minus' : /⚠️/.test(t) ? 'warn' : ''}">${esc(t)}</li>`; }).join('');
    const seen = new Set(), leg = s.pol.filter(p => { const k = p.c + p.st; if (seen.has(k + tx(p.name))) return false; seen.add(k + tx(p.name)); return p.st !== 'other'; }).slice(0, 8).map(p => `<span><i class="${p.st === 'vassal' || p.st === 'ruined' ? 'v' : ''}" style="--c:${p.c}"></i>${esc(tx(p.name))}</span>`).join('');
    const prev = DATA.steps[i - 1], ghost = prev && prev.era === s.era && prev.pol.some(p => p.st === 'own' && !p.k.startsWith('t_')) && JSON.stringify(prev.view) === JSON.stringify(s.view);
    return `<span class="yt">${esc(tx(s.yt))}</span><h3>${esc(tx(s.title))}</h3><p>${esc(tx(s.text))}</p>
      ${ch ? `<h4>${esc(T.chg)}</h4><ul class="kg-chg">${ch}</ul>` : ''}
      ${leg || ghost ? `<div class="kg-leg">${leg}${ghost ? `<span><i class="g"></i>${esc(T.before)}</span>` : ''}</div>` : ''}
      ${s.hazal ? `<h4>${esc(T.hz)}</h4><ul class="kg-src hz">${s.hazal.map(h => `<li><a href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.t)} ↗</a></li>`).join('')}</ul>` : ''}
      ${s.era === 3 && DATA.kings ? kingList(s) : ''}
      <h4>${esc(T.src)}</h4><ul class="kg-src">${s.src.map(h => `<li><a href="${esc(h.url)}" target="_blank" rel="noopener">${h.url.includes('drive.google') ? '📚 ' : '📖 '}${esc(h.t)} ↗</a></li>`).join('')}</ul>
      <p class="kg-note">${esc(T.schem)}</p>`;
  }
  // ---------- rois un par un ----------
  let kingI = -1;
  const KSTEP = { saul: 'saul', david: 'david', solomon: 'solomon', split: 'split', omri: 'omri', joram: 'omri', hazael: 'omri', amaziah: 'omri', jeroboam2: 'jeroboam2', tiglath: 'tiglath', fall: 'fall', sennacherib: 'sennacherib', babylon: 'destruction', destruction: 'destruction' };
  function kingList(s) {
    const btn = (k, j) => `<button type="button" data-k="${j}" aria-pressed="${j === kingI}" class="${k.k}">${esc(tx(k.name))}<small>${esc(tx(k.yrs))}</small></button>`;
    const U = DATA.kings.map((k, j) => k.k === 'united' ? btn(k, j) : '').join('');
    const col = w => DATA.kings.map((k, j) => k.k === w ? btn(k, j) : '').join('');
    return `<h4>${esc(T.kings)}</h4><p class="kg-hint">${esc(T.kHint)}</p><div class="kg-kings"><div class="u">${U}</div><div class="col j"><b>${esc(T.kJ)}</b>${col('judah')}</div><div class="col i"><b>${esc(T.kI)}</b>${col('israel')}</div></div>`;
  }
  function showKing(j) {
    if (!DATA.kings || j < 0 || j >= DATA.kings.length) return;
    kingI = j; const k = DATA.kings[j], st = DATA.steps.find(x => x.id === KSTEP[k.state]) || DATA.steps.find(x => x.era === 3);
    cur = DATA.steps.indexOf(st);
    const pk = DATA.kings[j - 1], prevPol = pk && pk.state !== k.state ? DATA.states[pk.state] : null;
    const view = (DATA.states[k.state] === DATA.states.jeroboam2) ? DATA.steps.find(x => x.id === 'jeroboam2').view : st.view;
    const like = { era: 3, view, pol: DATA.states[k.state], routes: [], caps: k.places, focus: k.k === 'united' ? null : k.k };
    const m = root.querySelector('.kg-map'), r = draw(like, prevPol, !reduced()); m.setAttribute('viewBox', `0 0 ${r.W} ${r.H}`); m.innerHTML = r.o; m.setAttribute('aria-label', tx(k.name));
    const bd = root.querySelector('.kg-badge'); bd.textContent = '👑 ' + T.kingOf[k.k]; bd.className = 'kg-badge hist';
    root.querySelector('.kg-card').innerHTML = `<button type="button" class="kg-back">${esc(T.back)}</button><span class="yt">${esc(T.kingOf[k.k])} · ${esc(T.reign)}: ${esc(tx(k.yrs))}</span><h3>👑 ${esc(tx(k.name))}</h3>${k.dyn ? `<p class="kg-dyn">${esc(tx(k.dyn))}</p>` : ''}<p>${esc(tx(k.fact))}</p>${prevPol ? `<div class="kg-leg"><span><i class="g"></i>${esc(T.before)}</span></div>` : ''}<h4>${esc(T.src)}</h4><ul class="kg-src">${k.src.map(h => `<li><a href="${esc(h.url)}" target="_blank" rel="noopener">${h.url.includes('drive.google') ? '📚 ' : '📖 '}${esc(h.t)} ↗</a></li>`).join('')}</ul>${kingList(st)}<p class="kg-note">${esc(T.schem)}</p>`;
    root.querySelector('.kg-p').disabled = j === 0; root.querySelector('.kg-n').disabled = j === DATA.kings.length - 1;
    const er = root.querySelector('.kg-eras'); er.querySelectorAll('[data-e]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.e === 3)));
    root.querySelector('.kg-steps').querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    const kb = root.querySelector(`.kg-card [data-k="${j}"]`); if (kb) kb.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    try { const u = new URL(location.href); u.searchParams.set('kg', 'king:' + k.id); history.replaceState(history.state, '', u); } catch (e) {}
  }
  function go(i, first) {
    kingI = -1;
    if (!DATA || i < 0 || i >= DATA.steps.length) return;
    cur = i; const s = DATA.steps[i], anim = !reduced();
    const er = root.querySelector('.kg-eras'), sp = root.querySelector('.kg-steps');
    er.innerHTML = DATA.eras.map((e, k) => `<button type="button" data-e="${k}" aria-pressed="${k === s.era}">${esc(tx(e.name))}</button>`).join('');
    const eraChanged = shownEra !== s.era, dir = s.era > shownEra ? 1 : -1; shownEra = s.era;
    sp.innerHTML = DATA.steps.map((x, k) => x.era === s.era ? `<button type="button" data-i="${k}" aria-pressed="${k === i}">${esc(tx(x.title).split(/ — |: | : /)[0])}</button>` : '').join('');
    if (eraChanged && !first && anim) { sp.style.setProperty('--dx', (dir * (RTL ? -1 : 1) * 30) + 'px'); sp.classList.remove('swap'); void sp.offsetWidth; sp.classList.add('swap'); }
    const b = sp.querySelector('[aria-pressed=true]'); if (b) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: anim ? 'smooth' : 'auto' });
    const m = root.querySelector('.kg-map'), r = svg(i, anim); m.setAttribute('viewBox', `0 0 ${r.W} ${r.H}`); m.innerHTML = r.o; m.setAttribute('aria-label', tx(s.title));
    const bd = root.querySelector('.kg-badge'); bd.textContent = s.kind === 'trad' ? '📜 ' + T.trad : '🏛️ ' + T.hist; bd.className = 'kg-badge' + (s.kind === 'trad' ? '' : ' hist');
    root.querySelector('.kg-card').innerHTML = card(i);
    root.querySelector('.kg-p').disabled = i === 0; root.querySelector('.kg-n').disabled = i === DATA.steps.length - 1;
    try { const u = new URL(location.href); u.searchParams.set('kg', s.id); history.replaceState(history.state, '', u); } catch (e) {}
  }
  async function open(opts) {
    opts = opts || {}; ensure(); root.hidden = false; document.documentElement.style.overflow = 'hidden';
    root.querySelector('.kg-card').textContent = T.load;
    try { await load(); } catch (e) { root.querySelector('.kg-card').textContent = T.err; return; }
    if (opts.step && /^king:/.test(opts.step) && DATA.kings) { const j = DATA.kings.findIndex(k => k.id === opts.step.slice(5)); if (j >= 0) { shownEra = -1; go(DATA.steps.findIndex(s => s.era === 3), true); showKing(j); root.querySelector('.kg-x').focus(); return; } }
    let i = DATA.steps.findIndex(s => s.id === opts.step); if (i < 0) i = DATA.steps.findIndex(s => opts.year != null && s.year >= opts.year); if (i < 0) i = 0;
    shownEra = -1; go(i, true); root.querySelector('.kg-x').focus();
  }
  window.MDKingdoms = { open, close, load, get data() { return DATA; }, get current() { return cur; }, go: i => go(i), tx, esc, T, KSTEP, LANG, RTL };
  const want = new URLSearchParams(location.search).get('kg'); if (want) addEventListener('load', () => { if (!window.MDKingdomsMap) open({ step: want }); }); // sur la carte d'Israël, kingdoms-map.js prend la main
})();
