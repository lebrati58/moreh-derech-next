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

  // opts : baseLayer (fond habituel, L.tileLayer), btn (bouton), isLight() → vrai si la carte est en mode clair, toast(texte)
  function attach(map, opts) {
    var btn = opts.btn, on = false, layer = null, busy = false;
    if (!btn) return null;
    if (!key() || !window.L || !L.gridLayer || !L.gridLayer.googleMutant) { btn.hidden = true; return null; }
    btn.hidden = false;
    function paint() {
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
      if (opts.baseLayer && !map.hasLayer(opts.baseLayer)) opts.baseLayer.addTo(map);
      document.body.classList.remove('map-google'); paint();
      if (msg && opts.toast) opts.toast(msg);
    }
    function show() {
      if (busy) return; busy = true; btn.disabled = true;
      loadApi().then(function () {
        drop(); layer = make().addTo(map);
        if (opts.baseLayer && map.hasLayer(opts.baseLayer)) map.removeLayer(opts.baseLayer);
        on = true; set(KEY_STORE, '1'); document.body.classList.add('map-google'); paint();
      }).catch(function () { back('מפת גוגל לא זמינה כרגע'); })
        .then(function () { busy = false; btn.disabled = false; });
    }
    // Clé refusée par Google (mauvaise restriction, facturation absente…) : Google appelle cette fonction.
    window.gm_authFailure = function () { back('מפת גוגל לא זמינה: המפתח נדחה'); };
    btn.addEventListener('click', function () { if (on) back(); else show(); });
    // ☀️ / 🌙 : le style du fond Google suit le mode de la carte
    if (window.MutationObserver) {
      var was = opts.isLight ? opts.isLight() : true;
      new MutationObserver(function () {
        var now = opts.isLight ? opts.isLight() : true;
        if (now === was) return; was = now;
        if (on && layer) { drop(); layer = make().addTo(map); }
      }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
    paint();
    if (get(KEY_STORE) === '1') show();
    return { isOn: function () { return on; }, show: show, back: back };
  }
  window.MDGMaps = { attach: attach, NO_TEXT: NO_TEXT };
})();
