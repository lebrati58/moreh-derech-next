/* Moreh Derech NEXT — carte d'Israël : « מסע בני ישראל » dessiné sur la vraie carte (Leaflet), dans la frise.
   Le bouton 🗺️ de la frise passe en mode royaumes : ères → étapes → 👑 rois un par un ;
   royaumes, parcours, lieux et villes sur la carte ; fiche repliable. Données : kingdoms/hebrews.json (via kingdoms.js). */
(function () {
  const K = () => window.MDKingdoms;
  const CSS = `
body.kgm-on .itl,body.kgm-on .itl-open{display:none!important}
body.kgm-on .leaflet-marker-pane .pinwrap,body.kgm-on .leaflet-marker-pane .cluster,body.kgm-on .leaflet-marker-pane .road-label{opacity:.12;pointer-events:none}
.kgm{position:fixed;z-index:960;inset-inline:0;bottom:0;padding:6px 0 calc(8px + env(safe-area-inset-bottom,0px));background:linear-gradient(#0b123000,#0b1230f5 22%);color:#fff;font-family:inherit}
.kgm[hidden]{display:none}
.kgm-card{margin:0 8px 6px;padding:9px 12px;border-radius:14px;background:#0b1230f0;border:1px solid #ffffff30;max-height:38vh;overflow-y:auto;box-shadow:0 8px 20px #0008}
.kgm-card .hd{display:flex;align-items:flex-start;gap:8px}
.kgm-card .hd div{flex:1;min-width:0}
.kgm-card .yt{display:inline-block;font-size:11.5px;font-weight:900;padding:2px 9px;border-radius:999px;background:#f3e6c4;color:#2a1e08}
.kgm-card .bd{display:inline-block;font-size:11px;font-weight:900;margin-inline-start:6px;color:#ffd98a}
.kgm-card h3{margin:4px 0 0;font-size:16px;font-weight:900;line-height:1.25}
.kgm-card .more{flex:none;all:unset;cursor:pointer;font-size:12.5px;font-weight:900;padding:6px 10px;border-radius:10px;background:#1d2a56;border:1px solid #ffffff40}
.kgm-card .det{display:none;margin-top:6px}.kgm-card.open .det{display:block}
.kgm-card p{margin:4px 0 6px;font-size:13.5px;line-height:1.55;color:#e7ebfb}
.kgm-card h4{margin:8px 0 4px;font-size:12px;font-weight:900;color:#f3e6c4}
.kgm-card ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.kgm-card li{font-size:12.5px;font-weight:700}
.kgm-card .chg li{padding:5px 8px;border-radius:8px;background:#16224a;border-inline-start:4px solid #8a94b8}.kgm-card .chg li.plus{border-color:#0aac23}.kgm-card .chg li.minus{border-color:#c8333a}.kgm-card .chg li.warn{border-color:#d28e05}
.kgm-card a{color:#9ec5ff;text-decoration:none}.kgm-card .hz a{color:#ffd98a}
.kgm-card .dyn{color:#ffd98a;font-weight:800;font-size:12.5px;margin:2px 0}
.kgm-card .note{font-size:11px;color:#aab3d6}
.kgm-row{display:flex;gap:4px;padding:0 8px 5px;align-items:center}
.kgm-row .era{all:unset;box-sizing:border-box;flex:1 1 0;min-width:0;cursor:pointer;text-align:center;padding:6px 3px;border-radius:10px;background:#1a2550;font-size:11px;font-weight:900;line-height:1.15;color:#c9d1ee}
.kgm-row .era[aria-pressed=true]{background:#f3e6c4;color:#2a1e08;box-shadow:0 0 0 2px #fff}
.kgm-row .x{all:unset;flex:none;cursor:pointer;width:34px;height:34px;text-align:center;line-height:34px;border-radius:10px;background:#c8333a;font-weight:900}
.kgm-steps{display:flex;gap:6px;align-items:center;padding:0 8px}
.kgm-steps .nav{all:unset;flex:none;cursor:pointer;width:38px;height:38px;text-align:center;line-height:38px;border-radius:12px;background:#1d2a56;border:1px solid #ffffff40;font-size:22px;font-weight:900}
.kgm-steps .nav:disabled{opacity:.3}
.kgm-strip{flex:1;min-width:0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0}.kgm-strip::-webkit-scrollbar{display:none}
.kgm-strip button{all:unset;flex:none;cursor:pointer;padding:7px 11px;border-radius:999px;border:1px solid #ffffff33;font-size:12.5px;font-weight:800;white-space:nowrap;background:#121b3f}
.kgm-strip button[aria-pressed=true]{background:#fff;color:#0b1230}
.kgm-strip button.kt{background:#f3e6c4;color:#2a1e08;border-color:#fff}
.kgm-strip button.judah{border-inline-start:4px solid #d28e05}.kgm-strip button.israel{border-inline-start:4px solid #338ced}.kgm-strip button.united{border-inline-start:4px solid #9887ef}
.kgm-strip.swap{animation:kgmswap .35s ease-out}@keyframes kgmswap{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.kgm-lbl{background:none;border:0}
.kgm-lbl span{display:inline-block;transform:translate(-50%,-50%);white-space:nowrap;font-weight:900;color:#fff;text-shadow:0 0 3px #000,0 0 6px #000,0 1px 2px #000;pointer-events:none;text-align:center;line-height:1.1}
.kgm-lbl span small{display:block;font-size:.72em;font-weight:800;opacity:.9}
.kgm-pt span{display:inline-block;transform:translate(-50%,calc(-100% - 6px));white-space:nowrap;font-size:12px;font-weight:900;color:#2a1e08;background:#f3e6c4;border:1px solid #9c8550;border-radius:7px;padding:1px 6px;box-shadow:0 2px 6px #0007}
.kgm-city span{display:inline-block;transform:translate(-50%,calc(-100% - 4px));white-space:nowrap;font-size:10.5px;font-weight:800;color:#fff;text-shadow:0 0 3px #000,0 0 5px #000}
.kgm-route{animation:kgmdash 1.2s linear infinite}@keyframes kgmdash{to{stroke-dashoffset:-28}}
.kgm-in{animation:kgmin .6s ease-out both}@keyframes kgmin{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.kgm-route,.kgm-in,.kgm-strip.swap{animation:none}}
@media(min-width:900px){.kgm-card{max-width:560px;margin-inline-start:auto;margin-inline-end:12px}}
`;
  let saved = null, map, L, D, root, layer, on = false, cur = 0, kingI = -1, kingsMode = false, styled = false;
  const STY = { own: [0.42, 3], vassal: [0.2, 2], enemy: [0.2, 2], empire: [0.32, 3], other: [0.08, 1], faded: [0.12, 1], ruined: [0.18, 2] };
  const toLL = r => r.map(q => [q[0], q[1]]);
  function ensure() {
    if (!styled) { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); styled = true; }
    if (root) return;
    const T = K().T;
    root = document.createElement('section'); root.className = 'kgm'; root.hidden = true; root.setAttribute('aria-label', T.title); root.dir = K().RTL ? 'rtl' : 'ltr';
    root.innerHTML = `<div class="kgm-card" aria-live="polite"></div><div class="kgm-row" id="kgmEras"></div><div class="kgm-steps"><button type="button" class="nav" id="kgmPrev" aria-label="${K().esc(T.prev)}">‹</button><div class="kgm-strip" id="kgmStrip" role="group"></div><button type="button" class="nav" id="kgmNext" aria-label="${K().esc(T.next)}">›</button></div>`;
    document.body.appendChild(root);
    root.querySelector('#kgmEras').addEventListener('click', e => { if (e.target.closest('.x')) return stop(); const b = e.target.closest('[data-e]'); if (b) { kingsMode = false; go(D.steps.findIndex(s => s.era === +b.dataset.e)); } });
    root.querySelector('#kgmStrip').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) { kingsMode = false; go(+b.dataset.i); } else if (b.dataset.k) showKing(+b.dataset.k); else if (b.classList.contains('kt')) { kingsMode = !kingsMode; if (kingsMode) showKing(Math.max(0, D.kings.findIndex(k => K().KSTEP[k.state] === D.steps[cur].id))); else go(cur); } });
    root.querySelector('#kgmPrev').onclick = () => kingsMode ? showKing(kingI - 1) : go(cur - 1);
    root.querySelector('#kgmNext').onclick = () => kingsMode ? showKing(kingI + 1) : go(cur + 1);
    root.querySelector('.kgm-card').addEventListener('click', e => { if (e.target.closest('.more')) { const c = root.querySelector('.kgm-card'); c.classList.toggle('open'); e.target.closest('.more').textContent = c.classList.contains('open') ? '▴' : '▾ ' + more(); } });
  }
  const more = () => ({ he: 'עוד', fr: 'Plus', en: 'More', ru: 'Ещё' })[K().LANG] || 'עוד';
  const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const padB = () => (root && !root.hidden ? root.offsetHeight : 0) + 12, padT = () => (window.mdTopPad ? window.mdTopPad() : (document.getElementById('top')?.offsetHeight || 120)) + 10;
  function draw(state) { // state : { view, pol, routes, caps, era, focus }
    const tx = K().tx, R = D.regions; layer.clearLayers();
    state.pol.forEach(p => {
      const [op0, w] = STY[p.st] || STY.other, op = state.focus && p.st === 'own' && p.k !== state.focus ? op0 * 0.45 : op0, hatch = p.st === 'vassal' || p.st === 'ruined';
      p.r.forEach(r => L.polygon(toLL(R[r]), { pane: 'kgmPoly', color: p.c, weight: w, opacity: p.st === 'other' ? 0.5 : 0.95, fillColor: p.c, fillOpacity: op, dashArray: hatch ? '8 6' : p.st === 'other' ? '4 6' : null, className: 'kgm-in', interactive: false }).addTo(layer));
      const big = p.r.slice().sort((a, b) => area(R[b]) - area(R[a]))[0], c = cen(R[big]), main = p.st === 'own' || p.st === 'empire';
      const sub = p.sub ? tx(p.sub) : p.st === 'vassal' ? K().T.vas : '';
      L.marker(c, { pane: 'kgmLbl', interactive: false, keyboard: false, icon: L.divIcon({ className: 'kgm-lbl', iconSize: [0, 0], html: `<span style="font-size:${main ? 15 : 12}px">${K().esc(tx(p.name))}${sub ? `<small>(${K().esc(sub)})</small>` : ''}</span>` }) }).addTo(layer);
    });
    (state.routes || []).forEach(r => {
      L.polyline(r.pts, { pane: 'kgmPoly', color: '#fff', weight: 9, opacity: 0.6, interactive: false }).addTo(layer);
      L.polyline(r.pts, { pane: 'kgmPoly', color: r.c, weight: 5, opacity: 1, dashArray: '14 14', className: reduced() ? '' : 'kgm-route', interactive: false }).addTo(layer);
    });
    const taken = new Set();
    (state.caps || []).forEach(c => { const t = tx(c.name); if (!t) return; taken.add(c.name.he);
      L.circleMarker([c.lat, c.lon], { pane: 'kgmLbl', radius: 5, color: '#f4ead2', weight: 2, fillColor: '#2a1e08', fillOpacity: 1, interactive: false }).addTo(layer);
      L.marker([c.lat, c.lon], { pane: 'kgmLbl', interactive: false, keyboard: false, icon: L.divIcon({ className: 'kgm-pt', iconSize: [0, 0], html: `<span>${K().esc(t)}</span>` }) }).addTo(layer); });
    if (state.era === 3 && D.cities) D.cities.forEach(c => { if (taken.has(c.name.he)) return;
      L.circleMarker([c.lat, c.lon], { pane: 'kgmLbl', radius: 3, color: '#f4ead2', weight: 1.5, fillColor: '#5a4320', fillOpacity: 1, interactive: false }).addTo(layer);
      L.marker([c.lat, c.lon], { pane: 'kgmLbl', interactive: false, keyboard: false, icon: L.divIcon({ className: 'kgm-city', iconSize: [0, 0], html: `<span>${K().esc(tx(c.name))}</span>` }) }).addTo(layer); });
    const [s, w, n, e] = state.view;
    map.flyToBounds([[s, w], [n, e]], { paddingTopLeft: [10, padT()], paddingBottomRight: [10, padB()], duration: reduced() ? 0 : 0.8 });
  }
  const area = r => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += r[j][1] * r[i][0] - r[i][1] * r[j][0]; return Math.abs(a / 2); };
  const cen = r => [r.reduce((s, q) => s + q[0], 0) / r.length, r.reduce((s, q) => s + q[1], 0) / r.length];
  function bar(stripHtml, swap) {
    const T = K().T, tx = K().tx, esc = K().esc, s = D.steps[cur];
    root.querySelector('#kgmEras').innerHTML = D.eras.map((e, k) => `<button type="button" class="era" data-e="${k}" aria-pressed="${k === s.era}">${esc(tx(e.name))}</button>`).join('') + `<button type="button" class="x" aria-label="${esc(T.close)}" title="${esc(T.close)}">✕</button>`;
    const st = root.querySelector('#kgmStrip'); st.innerHTML = stripHtml;
    if (swap && !reduced()) { st.classList.remove('swap'); void st.offsetWidth; st.classList.add('swap'); }
    const b = st.querySelector('[aria-pressed=true]'); if (b) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced() ? 'auto' : 'smooth' });
  }
  function list(arr, cls) { return '<ul' + (cls ? ` class="${cls}"` : '') + '>' + arr.join('') + '</ul>'; }
  const srcLi = h => `<li><a href="${K().esc(h.url)}" target="_blank" rel="noopener">${h.url.includes('drive.google') ? '📚 ' : '📖 '}${K().esc(h.t)} ↗</a></li>`;
  function card(head, body) {
    const c = root.querySelector('.kgm-card'), open = c.classList.contains('open');
    c.innerHTML = `<div class="hd"><div>${head}</div><button type="button" class="more">${open ? '▴' : '▾ ' + more()}</button></div><div class="det">${body}<p class="note">${K().esc(K().T.schem)}</p></div>`;
  }
  function go(i) {
    if (i < 0 || i >= D.steps.length) return;
    const eraChanged = D.steps[cur].era !== D.steps[i].era; cur = i; kingI = -1;
    const s = D.steps[i], T = K().T, tx = K().tx, esc = K().esc;
    const strip = D.steps.map((x, k) => x.era === s.era ? `<button type="button" data-i="${k}" aria-pressed="${k === i}">${esc(tx(x.title).split(/ — |: | : /)[0])}</button>` : '').join('') + (s.era === 3 && D.kings ? `<button type="button" class="kt">${esc(T.kings)}</button>` : '');
    bar(strip, eraChanged);
    const ch = (s.chg || []).map(c => { const t = tx(c); return `<li class="${/^\s*\+/.test(t) ? 'plus' : /^\s*[−-]/.test(t) ? 'minus' : /⚠️/.test(t) ? 'warn' : ''}">${esc(t)}</li>`; });
    card(`<span class="yt">${esc(tx(s.yt))}</span><span class="bd">${s.kind === 'trad' ? '📜 ' + esc(T.trad) : '🏛️ ' + esc(T.hist)}</span><h3>${esc(tx(s.title))}</h3>`,
      `<p>${esc(tx(s.text))}</p>${ch.length ? `<h4>${esc(T.chg)}</h4>` + list(ch, 'chg') : ''}${s.hazal ? `<h4>${esc(T.hz)}</h4>` + list(s.hazal.map(srcLi), 'hz') : ''}<h4>${esc(T.src)}</h4>${list(s.src.map(srcLi))}`);
    root.querySelector('#kgmPrev').disabled = i === 0; root.querySelector('#kgmNext').disabled = i === D.steps.length - 1;
    draw(s); url('kg', s.id);
  }
  function showKing(j) {
    if (!D.kings || j < 0 || j >= D.kings.length) return;
    kingsMode = true; kingI = j; const k = D.kings[j], T = K().T, tx = K().tx, esc = K().esc;
    const st = D.steps.find(x => x.id === K().KSTEP[k.state]); cur = D.steps.indexOf(st);
    const strip = `<button type="button" class="kt" aria-pressed="true">↩</button>` + D.kings.map((x, n) => `<button type="button" data-k="${n}" class="${x.k}" aria-pressed="${n === j}">${esc(tx(x.name))}</button>`).join('');
    bar(strip, false);
    card(`<span class="yt">${esc(T.kingOf[k.k])} · ${esc(T.reign)}: ${esc(tx(k.yrs))}</span><h3>👑 ${esc(tx(k.name))}</h3>`,
      `${k.dyn ? `<p class="dyn">${esc(tx(k.dyn))}</p>` : ''}<p>${esc(tx(k.fact))}</p><h4>${esc(T.src)}</h4>${list(k.src.map(srcLi))}`);
    root.querySelector('#kgmPrev').disabled = j === 0; root.querySelector('#kgmNext').disabled = j === D.kings.length - 1;
    const view = D.states[k.state] === D.states.jeroboam2 ? D.steps.find(x => x.id === 'jeroboam2').view : st.view;
    draw({ era: 3, view, pol: D.states[k.state], routes: [], caps: k.places, focus: k.k === 'united' ? null : k.k }); url('kg', 'king:' + k.id);
  }
  function url(k, v) { try { const u = new URL(location.href); if (v == null) u.searchParams.delete(k); else u.searchParams.set(k, v); history.replaceState(history.state, '', u); } catch (e) {} }
  async function start(opts) {
    opts = opts || {}; map = window.MDMap; L = window.L; if (!map || !K()) return;
    D = await K().load(); ensure();
    if (!map.getPane('kgmPoly')) { map.createPane('kgmPoly').style.zIndex = 450; map.createPane('kgmLbl').style.zIndex = 640; }
    if (!layer) layer = L.layerGroup().addTo(map); else if (!map.hasLayer(layer)) layer.addTo(map);
    if (!on) { saved = { min: map.getMinZoom(), bounds: map.options.maxBounds }; map.setMinZoom(3); map.setMaxBounds(null); }
    on = true; root.hidden = false; document.body.classList.add('kgm-on'); map.closePopup();
    const want = opts.step || '';
    if (/^king:/.test(want)) { const j = D.kings.findIndex(k => k.id === want.slice(5)); if (j >= 0) { cur = D.steps.findIndex(s => s.era === 3); return showKing(j); } }
    let i = D.steps.findIndex(s => s.id === want); if (i < 0 && opts.year != null) i = D.steps.findIndex(s => s.year >= opts.year); if (i < 0) i = 0;
    cur = i; go(i);
  }
  function stop() { if (on && saved) { map.setMinZoom(saved.min); if (saved.bounds) map.setMaxBounds(saved.bounds); } on = false; if (root) root.hidden = true; document.body.classList.remove('kgm-on'); if (layer) layer.clearLayers(); url('kg', null); }
  window.MDKingdomsMap = { start, stop, get on() { return on; }, toggle: o => on ? stop() : start(o) };
  const want = new URLSearchParams(location.search).get('kg');
  if (want) { const t = setInterval(() => { if (window.MDMap && window.L && window.MDKingdoms) { clearInterval(t); start({ step: want }); } }, 150); }
})();
