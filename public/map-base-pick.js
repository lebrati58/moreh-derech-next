// Choix du fond de carte (🛰️ לוויין / 🗺️ מפה פשוטה / 🌍 מפת גוגל) pour les petites cartes des pages
// (מסלולים, הדרכה, רט״ג, ממילא). Bouton dans le coin haut droit de la carte, choix mémorisé et partagé avec la grande carte
// (mdl_map_base, et mdl_map_google pour Google). La grande carte map.html a ses propres boutons.
// Google n'est proposé que si une clé a été posée au déploiement (gmaps-key.js + gmaps-base.js chargés par la page).
(function () {
  'use strict';
  var ICON = { sat: '🛰️', gray: '🗺️', google: '🌍' }, LABEL = { sat: 'לוויין', gray: 'מפה פשוטה', google: 'מפת גוגל' };
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function css() {
    if (document.getElementById('mdBasePickCss')) return;
    var s = document.createElement('style'); s.id = 'mdBasePickCss';
    s.textContent = '.md-bp{position:relative;direction:rtl;font-family:inherit}' +
      '.md-bp .md-bp-btn{display:grid;place-items:center;width:44px;height:44px;min-height:0;padding:0;margin:0;border-radius:12px;border:1px solid #3f5290;background:#1a2553;color:#f4f6ff;font-size:21px;line-height:1;box-shadow:0 3px 0 #040919;cursor:pointer}' +
      '.md-bp .md-bp-btn[aria-expanded=true]{border-color:#ffd24d;box-shadow:0 3px 0 #040919,0 0 0 2px #ffd24d66}' +
      '.md-bp .md-bp-pan{position:absolute;top:52px;right:0;display:flex;flex-direction:column;gap:5px;width:168px;padding:8px;border-radius:14px;background:#111a3df5;border:1px solid #3f5290;box-shadow:0 10px 24px #000a}' +
      '.md-bp .md-bp-pan[hidden]{display:none}.md-bp .md-bp-t{font-size:12px;font-weight:900;color:#a9b8df;padding:0 3px 1px}' +
      '.md-bp .md-bp-pan button{display:flex;align-items:center;justify-content:flex-start;gap:8px;width:100%;min-height:40px;margin:0;padding:0 10px;border-radius:11px;border:1px solid #3f5290;background:#1a2553;color:#f4f6ff;font:900 14.5px/1.1 inherit;text-align:start;cursor:pointer}' +
      '.md-bp .md-bp-pan button[hidden]{display:none}.md-bp .md-bp-pan button span{font-size:18px}' +
      '.md-bp .md-bp-pan button[aria-pressed=true]{background:#6ff0d4;color:#0d2a33;border-color:#fff}';
    document.head.appendChild(s);
  }
  // tiles : le fond posé par MDHeMap.base ; opts : les mêmes options (kind, light, className…)
  function attach(map, tiles, opts) {
    if (!window.L || !L.Control || !window.MDHeMap || !MDHeMap.tiles) return null;
    opts = opts || {}; css();
    var kind = opts.kind === 'gray' ? 'gray' : 'sat', cur = tiles, gctl = null;
    var box = L.DomUtil.create('div', 'md-bp');
    var btn = L.DomUtil.create('button', 'md-bp-btn', box);
    btn.type = 'button'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'סוג מפה'); btn.title = 'סוג מפה';
    var pan = L.DomUtil.create('div', 'md-bp-pan', box);
    pan.hidden = true; pan.setAttribute('role', 'group'); pan.setAttribute('aria-label', 'סוג מפה');
    pan.innerHTML = '<div class="md-bp-t">סוג מפה</div>' + ['sat', 'gray', 'google'].map(function (k) {
      return '<button type="button" data-base="' + k + '" aria-pressed="false"' + (k === 'google' ? ' hidden' : '') + '><span>' + ICON[k] + '</span>' + LABEL[k] + '</button>';
    }).join('');
    L.DomEvent.disableClickPropagation(box); L.DomEvent.disableScrollPropagation(box);
    var Ctl = L.Control.extend({ onAdd: function () { return box; } });
    new Ctl({ position: 'topright' }).addTo(map);
    function paint() {
      var c = gctl && gctl.isOn() ? 'google' : kind;
      Array.prototype.forEach.call(pan.querySelectorAll('button[data-base]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-base') === c)); });
      btn.textContent = ICON[c];
    }
    function open(v) { pan.hidden = !v; btn.setAttribute('aria-expanded', String(v)); }
    function choose(k) {
      if (k === 'google') { if (gctl && !gctl.isOn()) gctl.show(); return; }
      if (k !== kind) {
        var had = map.hasLayer(cur); if (had) map.removeLayer(cur);
        kind = k; set('mdl_map_base', k);
        cur = MDHeMap.tiles(Object.assign({}, opts, { kind: k })); if (had) cur.addTo(map);
      }
      if (gctl && gctl.isOn()) gctl.back(); else if (!map.hasLayer(cur)) cur.addTo(map);
      paint();
    }
    btn.addEventListener('click', function () { open(pan.hidden); });
    pan.addEventListener('click', function (e) { var b = e.target.closest('button[data-base]'); if (!b) return; choose(b.getAttribute('data-base')); open(false); });
    map.on('click movestart', function () { open(false); });
    function esc(e) { if (e.key === 'Escape' && !pan.hidden) { open(false); btn.focus(); } }
    document.addEventListener('keydown', esc);
    map.on('unload', function () { document.removeEventListener('keydown', esc); });
    if (window.MDGMaps) gctl = MDGMaps.attach(map, {
      getBase: function () { return cur; }, onChange: paint,
      isLight: function () { return !!opts.light || document.body.classList.contains('map-light'); },
      toast: function (t) { pan.querySelector('[data-base=google]').title = t; btn.title = t; }
    });
    if (gctl) pan.querySelector('[data-base=google]').hidden = false;
    paint();
    return { box: box, choose: choose, kind: function () { return kind; }, google: gctl };
  }
  window.MDBasePick = { attach: attach };
})();
