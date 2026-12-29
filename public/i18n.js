/* i18n.js — traduction de l'interface de toutes les pages (hébreu → langue choisie à l'accueil).
 *
 * La langue vient de localStorage (mdl_mode_lang / mdl_lang), écrite par le sélecteur de l'accueil.
 * En hébreu : ce fichier ne fait rien. Dans une autre langue : il charge le dictionnaire commun
 * (i18n/<langue>/common.js) puis celui de la page (i18n/<langue>/<page>.js), traduit tout le texte
 * visible (texte, placeholder, title, aria-label, alt, alert/confirm/prompt) et surveille la page
 * pour traduire aussi ce que les scripts ajoutent plus tard.
 *
 * Un texte absent du dictionnaire reste tel quel (en hébreu) : `npm run test:i18n` liste ce qui manque.
 * Le contenu du cours (questions, fiches) reste en hébreu tant qu'il n'a pas son dictionnaire.
 * Sans effet sur les éléments marqués data-i18n-skip. */
(function () {
  'use strict';
  var lang = 'he';
  try { lang = localStorage.getItem('mdl_mode_lang') || localStorage.getItem('mdl_lang') || 'he'; } catch (e) {}
  // Un lien partagé peut imposer la langue sans modifier les préférences enregistrées.
  var explicit = new URLSearchParams(location.search).get('lang');
  if (explicit === 'he' || explicit === 'fr') lang = explicit;
  if (!/^(fr)$/.test(lang)) return; // langues qui ont un dictionnaire (en et ru : à venir)
  var root = document.documentElement;
  root.lang = lang;
  root.dir = 'ltr';

  var cur = document.currentScript, base = '';
  if (cur && cur.src) base = cur.src.replace(/[?#].*$/, '').replace(/[^\/]*$/, '');
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  var VER = '9';
  window.MDI18N_D = window.MDI18N_D || {};   // texte exact hébreu -> traduction
  window.MDI18N_R = window.MDI18N_R || [];   // [regex en texte, remplacement] pour les textes avec nombres
  ['common', page].forEach(function (n) {
    document.write('<script src="' + base + 'i18n/' + lang + '/' + n + '.js?v=' + VER + '"><\/script>');
  });

  var HEB = /[֐-׿]/;
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt', 'data-title', 'data-tip'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1 };
  var rules = null;

  function norm(s) { return s.replace(/[‎‏‪-‮]/g, '').replace(/\s+/g, ' ').trim(); }

  var NUM = /\d+(?:[.,]\d+)?/g;
  function lookup(k) {
    var D = window.MDI18N_D, v = D[k];
    if (v !== undefined) return v;
    // textes avec nombres : « {0} שאלות » dans le dictionnaire correspond à « 12 שאלות » à l'écran
    var nums = k.match(NUM);
    if (nums) {
      var i = 0, t = k.replace(NUM, function () { return '{' + (i++) + '}'; });
      v = D[t];
      if (v !== undefined) return v.replace(/\{(\d+)\}/g, function (m, j) { return nums[j] !== undefined ? nums[j] : m; });
    }
    if (!rules) {
      rules = window.MDI18N_R.map(function (r) { return [new RegExp(r[0]), r[1]]; });
    }
    for (var i = 0; i < rules.length; i++) {
      if (rules[i][0].test(k)) return k.replace(rules[i][0], rules[i][1]);
    }
    return undefined;
  }

  var SEP = /( · |, | — | – | \/ |: )/;
  // texte hébreu avec emoji / ponctuation autour : on cherche le cœur hébreu
  function core(c) {
    var t = lookup(c);
    if (t !== undefined) return t;
    var m = c.match(/^([^\u0590-\u05FF]*)([\s\S]*[\u0590-\u05FF])([^\u0590-\u05FF]*)$/);
    if (!m) return undefined;
    t = lookup(m[2]);
    return t === undefined ? undefined : m[1] + t + m[3];
  }
  // « a · b · c » : de gauche à droite, on cherche le plus long groupe de morceaux connu
  function segments(k) {
    var parts = k.split(SEP), out = [], hit = 0, i = 0;
    while (i < parts.length) {
      var used = false;
      for (var j = parts.length - 1; j >= i && !used; j -= 2) {
        var cand = parts.slice(i, j + 1).join('');
        if (!HEB.test(cand)) { if (j === i) { out.push(cand); used = true; } else continue; }
        else {
          var t = core(cand);
          if (t === undefined) continue;
          out.push(t); hit++; used = true;
        }
        if (j + 1 < parts.length) out.push(parts[j + 1] === ': ' ? ' : ' : parts[j + 1]);
        i = j + 2;
      }
      if (!used) { out.push(parts[i]); if (i + 1 < parts.length) out.push(parts[i + 1] === ': ' ? ' : ' : parts[i + 1]); i += 2; }
    }
    return hit ? out.join('') : undefined;
  }

  // Traduit une chaîne ; renvoie null s'il n'y a rien à faire.
  function tr(s) {
    if (!s || !HEB.test(s)) return null;
    var k = norm(s);
    var v = lookup(k);
    var pre = '', post = '';
    if (v === undefined && SEP.test(k)) v = segments(k);
    if (v === undefined) {
      // emoji / chiffres / ponctuation autour du texte hébreu
      var m = k.match(/^([^֐-׿]*)([\s\S]*[֐-׿])([^֐-׿]*)$/);
      if (!m) return null;
      v = lookup(m[2]);
      if (v === undefined) return null;
      pre = m[1]; post = m[3];
    }
    var lead = (s.match(/^\s*/) || [''])[0], trail = (s.match(/\s*$/) || [''])[0];
    return flip(lead + pre + v + post + trail);
  }
  window.MDI18N = { lang: lang, t: function (s) { var r = tr(String(s)); return r === null ? String(s) : r; } };

  // Les flèches du site sont dessinées pour la lecture de droite à gauche : en français (gauche → droite) on les retourne.
  function flip(t) { return t.replace(/[\u2190\u2192]/g, function (c) { return c === '\u2190' ? '\u2192' : '\u2190'; }); }
  var written = typeof WeakMap === 'function' ? new WeakMap() : null;

  function skipped(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentNode) {
      if (SKIP[n.nodeName] || (n.hasAttribute && n.hasAttribute('data-i18n-skip'))) return true;
    }
    return false;
  }

  function doText(n) {
    var v = n.nodeValue;
    if (!v) return;
    if (!HEB.test(v)) {
      // flèche seule (ou avec des symboles) : on la retourne une fois
      if (/[\u2190\u2192]/.test(v) && !/[A-Za-z\u00C0-\u017F]/.test(v) && (!written || written.get(n) !== v)) {
        var p0 = n.parentNode;
        if (p0 && p0.nodeType === 1 && skipped(p0)) return;
        var f = flip(v);
        n.nodeValue = f;
        if (written) written.set(n, f);
      }
      return;
    }
    var p = n.parentNode;
    if (p && p.nodeType === 1 && skipped(p)) return;
    var r = tr(v);
    if (r !== null && r !== v) n.nodeValue = r;
  }

  function doAttrs(el) {
    if (el.nodeType !== 1 || skipped(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute(a);
      if (v && HEB.test(v)) { var r = tr(v); if (r !== null && r !== v) el.setAttribute(a, r); }
    }
    if (el.nodeName === 'INPUT' && /^(button|submit|reset)$/.test(el.type)) {
      var iv = el.value;
      if (iv && HEB.test(iv)) { var r2 = tr(iv); if (r2 !== null && r2 !== iv) el.value = r2; }
    }
    if (el.nodeName === 'META' && /^(apple-mobile-web-app-title|description)$/.test(el.getAttribute('name') || '')) {
      var c = el.getAttribute('content');
      if (c && HEB.test(c)) { var r3 = tr(c); if (r3 !== null) el.setAttribute('content', r3); }
    }
  }

  function walk(node) {
    if (node.nodeType === 3) { doText(node); return; }
    if (node.nodeType !== 1) return;
    if (skipped(node)) return;
    doAttrs(node);
    var w = document.createTreeWalker(node, 1 | 4, null), n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doText(n);
      else if (!skipped(n)) doAttrs(n);
    }
  }

  var mo = null;
  function start() {
    walk(document.documentElement);
    if (!mo) {
      mo = new MutationObserver(function (list) {
        for (var i = 0; i < list.length; i++) {
          var m = list[i];
          if (m.type === 'characterData') doText(m.target);
          else if (m.type === 'attributes') doAttrs(m.target);
          else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        }
      });
      mo.observe(document.documentElement, {
        childList: true, subtree: true, characterData: true,
        attributes: true, attributeFilter: ATTRS.concat(['value'])
      });
    }
  }

  // alert / confirm / prompt
  ['alert', 'confirm', 'prompt'].forEach(function (f) {
    var o = window[f];
    if (typeof o !== 'function') return;
    window[f] = function (msg, def) { return o.call(window, window.MDI18N.t(msg === undefined ? '' : msg), def); };
  });

  // Les dictionnaires sont chargés par document.write juste après ce script : on démarre une fois la page lue.
  if (document.readyState === 'loading') {
    document.addEventListener('readystatechange', function f() {
      if (document.readyState !== 'loading') { document.removeEventListener('readystatechange', f); start(); }
    });
    // premier passage dès que le <body> existe, pour limiter l'éclair d'hébreu
    var early = new MutationObserver(function () {
      if (document.body) { early.disconnect(); start(); }
    });
    early.observe(document.documentElement, { childList: true });
  } else start();
})();
