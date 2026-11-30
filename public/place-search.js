/* Moreh Derech NEXT — carte d'Israël : « 📍 חיפוש מקום » sous la barre de recherche.
   1) nos lieux déjà vérifiés (arrêts des סיורים, places.json) ; 2) n'importe quel endroit d'Israël via OpenStreetMap (Nominatim).
   Nominatim : au plus 1 requête par seconde, seulement après une pause de frappe ou sur « Entrée », résultats mis en cache ; crédit OSM affiché. */
(function () {
  const LANG = (document.documentElement.lang || 'he').slice(0, 2);
  const T = {
    he: { ours: 'בסיורים שלנו', osm: 'בכל מקום (OpenStreetMap)', none: 'לא נמצא מקום בשם הזה', look: 'מחפש…', err: 'החיפוש לא זמין כרגע', tour: 'סיור', clear: 'הסרת הסימון', here: 'המקום שחיפשתם' },
    fr: { ours: 'Dans nos sorties', osm: 'Partout (OpenStreetMap)', none: 'Aucun lieu de ce nom', look: 'Recherche…', err: 'Recherche indisponible pour le moment', tour: 'sortie', clear: 'Retirer le repère', here: 'Le lieu cherché' },
    en: { ours: 'In our tours', osm: 'Anywhere (OpenStreetMap)', none: 'No place by that name', look: 'Searching…', err: 'Search unavailable right now', tour: 'tour', clear: 'Remove marker', here: 'The place you searched' },
    ru: { ours: 'В наших экскурсиях', osm: 'Везде (OpenStreetMap)', none: 'Такого места нет', look: 'Поиск…', err: 'Поиск сейчас недоступен', tour: 'экскурсия', clear: 'Убрать метку', here: 'Найденное место' },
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
.psr .cr{padding:4px 10px 2px;font-size:10.5px;color:#8a94b8}.psr .cr a{color:#9ec5ff}
.ps-pin span{display:inline-block;transform:translate(-50%,calc(-100% - 10px));white-space:nowrap;font-size:13px;font-weight:900;color:#2a1e08;background:#ffd98a;border:2px solid #fff;border-radius:9px;padding:2px 8px;box-shadow:0 3px 10px #000a}
.ps-dot{width:18px;height:18px;border-radius:50%;background:#ff4d6d;border:3px solid #fff;box-shadow:0 0 0 0 #ff4d6d;animation:psp 1.6s infinite;transform:translate(-50%,-50%)}
@keyframes psp{0%{box-shadow:0 0 0 0 #ff4d6daa}100%{box-shadow:0 0 0 18px #ff4d6d00}}
@media (prefers-reduced-motion:reduce){.ps-dot{animation:none}}
`;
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
    await loadOurs(); lastQ = q;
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
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => run(false), 900); if (norm(input.value).length < 2) close(); });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') return close();
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !box.hidden && items.length) { e.preventDefault(); active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; box.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === active)); input.setAttribute('aria-activedescendant', 'psr' + active); return; }
      if (e.key === 'Enter') { if (active >= 0 && items[active]) { e.preventDefault(); e.stopImmediatePropagation(); go(items[active]); } else { clearTimeout(timer); run(true); } }
    }, true);
    box.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b && items[+b.dataset.i]) go(items[+b.dataset.i]); });
    document.addEventListener('pointerdown', e => { if (!box.hidden && !box.contains(e.target) && e.target !== input) close(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.MDPlaceSearch = { run: () => run(true), go };
})();
