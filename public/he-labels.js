// Fond de carte SANS aucun nom (Esri « World Light Gray Base ») + noms de lieux en hébreu seulement.
// 2026-12-07 : le fond CARTO « voyager_nolabels » exige une clé depuis le 25/09/2026 (tuiles marquées « API KEY REQUIRED ») → fond Esri sans clé, en attendant un fond hébergé par nous.
// Règle de Lionel (2026-12-07) : aucun mot en arabe (ni dans une autre langue) sur la carte, y compris pour les localités palestiniennes.
// Les noms viennent de public/labels/labels.json (robot tools/build-labels.mjs : étiquette « name:he » d'OpenStreetMap, sinon libellé hébreu de Wikidata).
// Un lieu sans nom hébreu connu n'est pas écrit du tout. Les noms de rues ne sont plus affichés (le fond n'en a pas).
(function () {
  'use strict';
  var HERE = (document.currentScript && document.currentScript.src) || '';
  var BASE = HERE.replace(/[^/]*$/, '');
  var ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/';
  // Essai demandé par Lionel (2026-12-08) : vue satellite (Esri « World Imagery », sans clé, sans aucun nom). Le fond gris reste disponible par tileUrl().
  var SAT = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/';
  var TILES = SAT + '{z}/{y}/{x}'; // attention : ordre z/y/x chez Esri
  var ATTR = '© <a href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a>, Maxar, Earthstar Geographics · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  // 2026-12-08 : l'élève choisit le fond (bouton « סוג מפה » de map.html). sat = défaut des autres pages.
  var KINDS = {
    sat: { url: TILES, attr: ATTR, nat: 17, cls: 'md-sat' },
    // תבליט : couleurs du terrain (Esri « World Terrain Base », sans aucun nom). Hors des États-Unis ce fond s'arrête au niveau 9 :
    // au-delà Esri renvoie l'image « Map data not yet available » (vu à Eilat, 2026-12-08). On agrandit donc le niveau 9,
    // et à partir du niveau 10 on pose dessus l'ombrage précis du relief (Esri « World Hillshade », sans nom, jusqu'au niveau 15).
    relief: { url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}', attr: '© <a href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a>, USGS, NOAA · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>', nat: 9, cls: 'md-sat',
      shade: { url: 'https://services.arcgisonline.com/arcgis/rest/services/Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}', min: 10, nat: 15 } },
    gray: { url: ESRI + '{z}/{y}/{x}', attr: '© <a href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a>, HERE, Garmin · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>', nat: 16, cls: '' }
  };
  // rang → [zoom mini, zoom maxi] ; 0 pays · 1 grande ville · 2 ville · 3 petite ville · 4 village · 5 quartier, hameau
  var ZOOM = { 0: [5, 7], 1: [7, 22], 2: [8, 22], 3: [10, 22], 4: [12, 22], 5: [14, 22] };
  var SIZE = { 0: 15, 1: 15, 2: 14, 3: 13, 4: 12, 5: 11 };
  var MAX = 70;
  var data = null, loading = null;

  function css() {
    if (document.getElementById('mdHeLabelsCss')) return;
    var s = document.createElement('style'); s.id = 'mdHeLabelsCss';
    s.textContent = '.md-hl{pointer-events:none!important;white-space:nowrap;direction:rtl;text-align:center;font-family:"Heebo","Rubik","Noto Sans Hebrew",Arial,sans-serif;font-weight:700;line-height:1;color:#eef2ff;' +
      'text-shadow:0 0 3px #050a1f,0 0 3px #050a1f,0 0 5px #050a1f,0 1px 2px #050a1f}' +
      '.md-hl.r0{letter-spacing:.14em;font-weight:800;color:#c9d2f5;opacity:.9}.md-hl.r4,.md-hl.r5{font-weight:600;color:#d3daf5}' +
      'body.map-light .md-hl,.md-hl-light .md-hl{color:#1b2440;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 5px #fff,0 1px 2px #fff}' +
      'body.map-light .md-hl.r0,.md-hl-light .md-hl.r0{color:#4a5270}' +
      // photo satellite : jamais d'inversion des couleurs (le mode nuit des pages inverse le fond) ; juste un peu assombrie la nuit pour garder les noms lisibles
      '.leaflet-container .md-sat{filter:brightness(.74) saturate(.9)!important}body.map-light .leaflet-container .md-sat,.md-hl-light .md-sat{filter:none!important}';
    document.head.appendChild(s);
  }
  function load() {
    if (data) return Promise.resolve(data);
    if (!loading) loading = fetch(BASE + 'labels/labels.json?v=1').then(function (r) { if (!r.ok) throw new Error('labels ' + r.status); return r.json(); })
      .then(function (j) { data = (j.places || []).filter(function (p) { return /^[א-ת0-9 '"׳״()\-־.]+$/.test(p[2]); }); return data; })
      .catch(function () { data = []; return data; });
    return loading;
  }
  // Choix des noms à écrire : d'abord les plus importants ; un nom qui en recouvrirait un autre est laissé de côté.
  function pick(map, places) {
    var z = Math.round(map.getZoom()), b = map.getBounds().pad(0.05), out = [], boxes = [];
    for (var i = 0; i < places.length && out.length < MAX; i++) {
      var p = places[i], zr = ZOOM[p[3]] || ZOOM[5];
      if (z < zr[0] || z > zr[1] || !b.contains([p[0], p[1]])) continue;
      var pt = map.latLngToContainerPoint([p[0], p[1]]), fs = SIZE[p[3]] || 11, w = p[2].length * fs * 0.62 + 10, h = fs + 8;
      var bx = [pt.x - w / 2, pt.y - h / 2, pt.x + w / 2, pt.y + h / 2], hit = false;
      for (var k = 0; k < boxes.length; k++) { var o = boxes[k]; if (bx[0] < o[2] && bx[2] > o[0] && bx[1] < o[3] && bx[3] > o[1]) { hit = true; break; } }
      if (hit) continue;
      boxes.push(bx); out.push({ p: p, w: Math.ceil(w), h: h, fs: fs });
    }
    return out;
  }
  function labels(map, opts) {
    css();
    if (!map.getPane('mdHeLabels')) { var pane = map.createPane('mdHeLabels'); pane.style.zIndex = 450; pane.style.pointerEvents = 'none'; }
    if (opts && opts.light) map.getContainer().classList.add('md-hl-light');
    var group = L.layerGroup().addTo(map), shown = {};
    function draw() {
      if (!data || !map._loaded) return;
      var want = pick(map, data), keep = {};
      want.forEach(function (x) {
        var id = x.p[0] + ',' + x.p[1] + ',' + x.fs; keep[id] = 1;
        if (shown[id]) return;
        var el = document.createElement('div'); el.className = 'md-hl r' + x.p[3]; el.style.fontSize = x.fs + 'px'; el.style.width = x.w + 'px'; el.style.paddingTop = '4px'; el.textContent = x.p[2];
        shown[id] = L.marker([x.p[0], x.p[1]], { pane: 'mdHeLabels', interactive: false, keyboard: false, icon: L.divIcon({ html: el.outerHTML, className: '', iconSize: [x.w, x.h] }) }).addTo(group);
      });
      Object.keys(shown).forEach(function (id) { if (!keep[id]) { group.removeLayer(shown[id]); delete shown[id]; } });
    }
    map.on('moveend zoomend', draw);
    load().then(function () { map.whenReady(draw); });
    group.redraw = draw;
    return group;
  }
  // Fond + noms. opts : maxZoom, className (ex. « osm-dark »), extra (suite du texte des sources), light (page claire), labels:false pour le fond seul.
  // opts.kind : 'sat', 'gray' ou 'relief' ; sans kind, le choix mémorisé de l'élève (mdl_map_base), sinon 'sat'.
  function tiles(opts) {
    opts = opts || {}; var k = KINDS[opts.kind] || KINDS.sat;
    var t = L.tileLayer(k.url, { maxZoom: opts.maxZoom || 19, maxNativeZoom: k.nat, className: ((opts.className || '') + ' ' + k.cls).trim(), attribution: k.attr + (opts.extra ? ' · ' + opts.extra : '') });
    if (k.shade) { // ombrage du relief, multiplié sur les couleurs ; il suit le fond (posé et retiré avec lui)
      var h = L.tileLayer(k.shade.url, { minZoom: k.shade.min, maxZoom: opts.maxZoom || 19, maxNativeZoom: k.shade.nat, className: 'md-sat md-shade', opacity: .8 });
      t.mdShade = h;
      t.on('add', function (e) { h.addTo(e.target._map); var c = h.getContainer(); if (c) c.style.mixBlendMode = 'multiply'; });
      t.on('remove', function () { h.remove(); });
    }
    return t;
  }
  // Si la page charge map-base-pick.js, un bouton « סוג מפה » est posé sur la carte (picker:false pour ne pas le mettre).
  function base(map, opts) {
    opts = Object.assign({}, opts || {});
    if (!opts.kind) { var k = null; try { k = localStorage.getItem('mdl_map_base'); } catch (e) {} opts.kind = KINDS[k] ? k : 'sat'; }
    css(); var t = tiles(opts).addTo(map); t.mdOpts = opts;
    if (opts.labels !== false) t.mdLabels = labels(map, opts);
    if (opts.picker !== false && window.MDBasePick) t.mdPicker = MDBasePick.attach(map, t, opts);
    return t;
  }
  // Adresse d'une tuile du même fond sans noms (pour les pages qui dessinent le fond elles-mêmes, comme ירושלים 3D).
  function tileUrl(z, x, y) { return ESRI + z + '/' + y + '/' + x; }
  window.MDHeMap = { base: base, tiles: tiles, KINDS: KINDS, labels: labels, tileUrl: tileUrl, pick: pick, load: load, TILES: TILES };
})();
