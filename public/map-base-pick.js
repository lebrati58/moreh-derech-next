// Choix du fond de carte, partagé par toutes les cartes Leaflet du site.
// Fonds sans clé : 🛰️ לוויין, 🗺️ מפה פשוטה, ⛰️ תבליט (he-labels.js). Fonds Google (si une clé a été posée au déploiement) :
// מפת גוגל, גוגל לוויין, גוגל תבליט — tous sans aucun texte de Google (gmaps-base.js). Les noms restent ceux de he-labels.js.
// Choix mémorisé et partagé entre les pages : mdl_map_base (fond sans clé), mdl_map_google (fond Google allumé et son type).
// Petites cartes : bouton dans le coin haut droit de la carte. Grande carte (map.html) : elle fournit son bouton et son panneau (ui).
(function () {
  'use strict';
  var FREE = ['sat', 'gray', 'relief'], GOOGLE = ['google', 'gsat', 'gterrain'];
  var GTYPE = { google: 'roadmap', gsat: 'satellite', gterrain: 'terrain' }, GKIND = { roadmap: 'google', satellite: 'gsat', terrain: 'gterrain' };
  var ICON = { sat: '🛰️', gray: '🗺️', relief: '⛰️', google: '🌍', gsat: '🌍', gterrain: '🌍' };
  var LABEL = { sat: 'לוויין', gray: 'מפה פשוטה', relief: 'תבליט', google: 'מפת גוגל', gsat: 'גוגל לוויין', gterrain: 'גוגל תבליט' };
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function css() {
    if (document.getElementById('mdBasePickCss')) return;
    var s = document.createElement('style'); s.id = 'mdBasePickCss';
    s.textContent = '.md-bp{position:relative;direction:rtl;font-family:inherit}' +
      '.md-bp .md-bp-btn{display:grid;place-items:center;width:44px;height:44px;min-height:0;padding:0;margin:0;border-radius:12px;border:1px solid #3f5290;background:#1a2553;color:#f4f6ff;font-size:21px;line-height:1;box-shadow:0 3px 0 #040919;cursor:pointer}' +
      '.md-bp .md-bp-btn[aria-expanded=true]{border-color:#ffd24d;box-shadow:0 3px 0 #040919,0 0 0 2px #ffd24d66}' +
      '.md-bp .md-bp-pan{position:absolute;top:52px;right:0}' +
      '.md-bp-pan{direction:rtl;padding:8px;border-radius:14px;background:#111a3df5;border:1px solid #3f5290;box-shadow:0 10px 24px #000a}.md-bp-pan[hidden]{display:none!important}' +
      '.md-bp-t{font-size:12px;font-weight:900;color:#a9b8df;padding:0 3px 5px}' +
      '.md-bp-grid{display:grid;grid-template-rows:repeat(3,auto);grid-auto-flow:column;grid-auto-columns:128px;gap:5px}' +
      '.md-bp-pan .md-bp-grid button{display:flex;align-items:center;justify-content:flex-start;gap:7px;width:100%;min-height:40px;margin:0;padding:0 9px;border-radius:11px;border:1px solid #3f5290;background:#1a2553;color:#f4f6ff;font:900 14px/1.1 inherit;text-align:start;white-space:nowrap;cursor:pointer}' +
      '.md-bp-pan .md-bp-grid button[hidden]{display:none}.md-bp-pan .md-bp-grid button span{font-size:17px}' +
      '.md-bp-pan .md-bp-grid button[aria-pressed=true]{background:#6ff0d4;color:#0d2a33;border-color:#fff}';
    document.head.appendChild(s);
  }
  // tiles : le fond posé par MDHeMap.base ; opts : les mêmes options (kind, light, className…) ;
  // ui (facultatif) : { btn, pan, onOpen(ouvert) } fournis par la page, sinon bouton posé dans la carte.
  function attach(map, tiles, opts, ui) {
    if (!window.L || !L.Control || !window.MDHeMap || !MDHeMap.tiles) return null;
    opts = opts || {}; css(); var fr=opts.lang==='fr', typeLabel=fr?'Fond de carte':'סוג מפה', names=fr?{sat:'Satellite',gray:'Carte simple',relief:'Relief',google:'Google Maps',gsat:'Google satellite',gterrain:'Google relief'}:LABEL;
    var kind = MDHeMap.KINDS[opts.kind] ? opts.kind : 'sat', cur = tiles, gctl = null, btn, pan, box;
    if (ui && ui.btn && ui.pan) { btn = ui.btn; pan = ui.pan; }
    else {
      box = L.DomUtil.create('div', 'md-bp');
      btn = L.DomUtil.create('button', 'md-bp-btn', box); btn.type = 'button';
      pan = L.DomUtil.create('div', '', box);
      L.DomEvent.disableClickPropagation(box); L.DomEvent.disableScrollPropagation(box);
      var Ctl = L.Control.extend({ onAdd: function () { return box; } });
      new Ctl({ position: 'topright' }).addTo(map);
    }
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', typeLabel); btn.title = typeLabel;
    pan.classList.add('md-bp-pan'); pan.hidden = true; pan.setAttribute('role', 'group'); pan.setAttribute('aria-label', typeLabel);
    pan.innerHTML = '<div class="md-bp-t">' + typeLabel + '</div><div class="md-bp-grid">' + FREE.concat(GOOGLE).map(function (k) {
      return '<button type="button" data-base="' + k + '" aria-pressed="false"' + (GTYPE[k] ? ' hidden' : '') + '><span>' + ICON[k] + '</span>' + names[k] + '</button>';
    }).join('') + '</div>';
    function current() { return gctl && gctl.isOn() ? GKIND[gctl.type()] : kind; }
    function paint() {
      var c = current();
      Array.prototype.forEach.call(pan.querySelectorAll('button[data-base]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-base') === c)); });
      btn.textContent = ICON[c];
    }
    function open(v) { pan.hidden = !v; btn.setAttribute('aria-expanded', String(v)); if (ui && ui.onOpen) ui.onOpen(v); }
    function choose(k) {
      if (GTYPE[k]) { if (gctl && current() !== k) gctl.show(GTYPE[k]); return; }
      if (!MDHeMap.KINDS[k]) return;
      if (k !== kind) {
        var had = map.hasLayer(cur); if (had) map.removeLayer(cur);
        kind = k; set('mdl_map_base', k);
        cur = MDHeMap.tiles(Object.assign({}, opts, { kind: k })); if (had) cur.addTo(map);
      }
      if (gctl && gctl.isOn()) gctl.back(); else if (!map.hasLayer(cur)) cur.addTo(map);
      paint();
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); open(pan.hidden); });
    pan.addEventListener('click', function (e) { var b = e.target.closest('button[data-base]'); if (!b) return; btn.title = typeLabel; choose(b.getAttribute('data-base')); open(false); });
    map.on('click movestart', function () { open(false); });
    function outside(e) { if (!pan.hidden && !pan.contains(e.target) && !btn.contains(e.target)) open(false); }
    function esc(e) { if (e.key === 'Escape' && !pan.hidden) { open(false); btn.focus(); } }
    document.addEventListener('click', outside); document.addEventListener('keydown', esc);
    map.on('unload', function () { document.removeEventListener('click', outside); document.removeEventListener('keydown', esc); });
    if (!fr && window.MDGMaps) gctl = MDGMaps.attach(map, {
      getBase: function () { return cur; }, onChange: paint,
      isLight: function () { return !!opts.light || document.body.classList.contains('map-light'); },
      toast: function (t) { Array.prototype.forEach.call(pan.querySelectorAll('[data-base^=g]'), function (b) { b.title = t; }); btn.title = t; }
    });
    if (gctl) Array.prototype.forEach.call(pan.querySelectorAll('button[data-base]'), function (b) { b.hidden = false; });
    paint();
    return { box: box, choose: choose, kind: function () { return kind; }, current: current, tiles: function () { return cur; }, google: gctl, open: open };
  }
  window.MDBasePick = { attach: attach, LABEL: LABEL };
})();
