// Fond Google Maps au choix sur la carte Leaflet (bouton « מפת גוגל »).
// - Chargé seulement quand l'élève allume le bouton : aucun appel à Google (donc aucun coût) tant qu'il est éteint.
// - Règle de Lionel : aucun mot en arabe sur la carte → TOUS les textes de Google sont masqués par style ;
//   les noms restent ceux de he-labels.js (hébreu seulement), qui continuent à s'afficher par-dessus.
// - Si la clé manque, est refusée ou si Google ne répond pas : retour automatique au fond habituel.
(function () {
  'use strict';
  var KEY_STORE = 'mdl_map_google';
  var NO_TEXT = [
    { elementType: 'labels', stylers: [{ visibility: 'off' }] },
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] }
  ];
  var DARK = [
    { elementType: 'geometry', stylers: [{ color: '#16204a' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#070d26' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2e3a6e' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#4a5796' }] },
    { featureType: 'landscape.natural', elementType: 'geometry', stylers: [{ color: '#131c42' }] },
    { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#6f7cb8' }] }
  ];
  var apiPromise = null;
  function key() { return String(window.MDL_GMAPS_KEY || '').trim(); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function loadApi() {
    if (window.google && window.google.maps && window.google.maps.Map) return Promise.resolve();
    if (apiPromise) return apiPromise;
    apiPromise = new Promise(function (resolve, reject) {
      var done = false, timer = setTimeout(function () { fail(new Error('timeout')); }, 15000);
      function fail(e) { if (done) return; done = true; clearTimeout(timer); apiPromise = null; reject(e); }
      window.__mdGmapsReady = function () { if (done) return; done = true; clearTimeout(timer); resolve(); };
      var s = document.createElement('script');
      // language=iw : interface de Google (mentions légales) en hébreu ; region=IL.
      s.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(key()) + '&language=iw&region=IL&loading=async&callback=__mdGmapsReady';
      s.async = true; s.onerror = function () { fail(new Error('network')); };
      document.head.appendChild(s);
    });
    return apiPromise;
  }

  // opts : baseLayer (fond habituel, L.tileLayer) ou getBase() → fond habituel du moment, btn (bouton, facultatif),
  //        isLight() → vrai si la carte est en mode clair, toast(texte), onChange(allumé) après chaque bascule
  function attach(map, opts) {
    var btn = opts.btn, on = false, layer = null, busy = false;
    if (!key() || !window.L || !L.gridLayer || !L.gridLayer.googleMutant) { if (btn) btn.hidden = true; return null; }
    if (btn) btn.hidden = false;
    function baseLayer() { return opts.getBase ? opts.getBase() : opts.baseLayer; }
    function paint() {
      if (opts.onChange) opts.onChange(on);
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'חזרה למפה הרגילה' : 'מפת גוגל');
      btn.title = btn.getAttribute('aria-label');
      btn.classList.toggle('on', on);
    }
    function make() {
      var light = opts.isLight ? opts.isLight() : true;
      return L.gridLayer.googleMutant({ type: 'roadmap', maxZoom: 19, styles: light ? NO_TEXT : DARK.concat(NO_TEXT) });
    }
    function drop() { if (layer) { map.removeLayer(layer); layer = null; } }
    function back(msg) {
      drop(); on = false; set(KEY_STORE, '0');
      var b = baseLayer(); if (b && !map.hasLayer(b)) b.addTo(map);
      document.body.classList.remove('map-google'); paint();
      if (msg && opts.toast) opts.toast(msg);
    }
    function show() {
      if (busy) return; busy = true; if (btn) btn.disabled = true;
      loadApi().then(function () {
        drop(); layer = make().addTo(map);
        var b = baseLayer(); if (b && map.hasLayer(b)) map.removeLayer(b);
        on = true; set(KEY_STORE, '1'); document.body.classList.add('map-google'); paint();
      }).catch(function () { back('מפת גוגל לא זמינה כרגע'); })
        .then(function () { busy = false; if (btn) btn.disabled = false; });
    }
    // Clé refusée par Google (mauvaise restriction, facturation absente…) : Google appelle cette fonction.
    window.gm_authFailure = function () { back('מפת גוגל לא זמינה: המפתח נדחה'); };
    if (btn) btn.addEventListener('click', function () { if (on) back(); else show(); });
    // ☀️ / 🌙 : le style du fond Google suit le mode de la carte
    if (window.MutationObserver) {
      var was = opts.isLight ? opts.isLight() : true;
      var mo = new MutationObserver(function () {
        var now = opts.isLight ? opts.isLight() : true;
        if (now === was) return; was = now;
        if (on && layer) { drop(); layer = make().addTo(map); }
      });
      mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      map.on('unload', function () { mo.disconnect(); }); // carte refaite par la page (ex. מסלולים)
    }
    paint();
    if (get(KEY_STORE) === '1') show();
    return { isOn: function () { return on; }, isBusy: function () { return busy; }, show: show, back: back };
  }
  window.MDGMaps = { attach: attach, NO_TEXT: NO_TEXT };
})();
