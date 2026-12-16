'use strict';
const $ = (id) => document.getElementById(id),
  audio = $('audio'),
  dlg = $('dialog'),
  esc = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
const svg = (d, fill = false) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
  (fill ? 'currentColor' : 'none') +
  '" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  d +
  '"/></svg>';
const icon = {
  play: svg('M7 4L20 12 7 20Z', true),
  pause: svg('M6 5H10V19H6Z M14 5H18V19H14Z', true),
  edit: svg('M4 20L9 19 20 8 16 4 5 15Z M14 6L18 10'),
  pin: svg('M12 22Q4 13 4 9A8 8 0 1 1 20 9Q20 13 12 22Z M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0'),
  files: svg('M3 6Q3 4 5 4H10L13 7H20Q22 7 22 9V18Q22 20 20 20H5Q3 20 3 18Z'),
  open: svg('M3 7V4H9L12 7H21V19H3Z M12 10V16 M9 13H15'),
};
for (const [id, k] of [
  ['library', 'files'],
  ['add', 'pin'],
  ['importBtn', 'open'],
  ['pinLive', 'pin'],
])
  $(id).insertAdjacentHTML('afterbegin', icon[k]);
const say = (msg) => {
  clearTimeout(say.timer);
  $('toast').textContent = msg;
  $('toast').hidden = false;
  say.timer = setTimeout(() => ($('toast').hidden = true), 4200);
};
function modal(title, html) {
  $('dtitle').textContent = title;
  $('content').innerHTML = html;
  $('err').textContent = '';
  if (!dlg.open) dlg.showModal();
}
$('close').onclick = () => dlg.close();
function action(id, fn) {
  $(id).onclick = async (e) => {
    let btn = e.currentTarget;
    btn.disabled = true;
    $('err').textContent = '';
    try {
      await fn();
    } catch (err) {
      if (dlg.open) $('err').textContent = err.message;
      else say(err.message);
    } finally {
      btn.disabled = false;
    }
  };
}
const timeOf = (ts) => new Date(ts).toLocaleTimeString('fr-FR', { hour12: false }),
  dateOf = (ts) =>
    new Date(ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
const dbP = new Promise((resolve) => {
  try {
    const op = indexedDB.open('moreh-derech-siour-audio-v1', 1);
    op.onupgradeneeded = () => {
      for (let k of ['meta', 'audio', 'chunks']) op.result.createObjectStore(k);
    };
    op.onsuccess = () => resolve(op.result);
    op.onerror = () => resolve(null);
  } catch {
    resolve(null);
  }
});
async function db(table, method, ...args) {
  let base = await dbP;
  if (!base) throw Error('Stockage local indisponible. Exporte avant de quitter.');
  return new Promise((res, rej) => {
    let tx = base.transaction(table, method.startsWith('get') ? 'readonly' : 'readwrite'),
      r = tx.objectStore(table)[method](...args);
    tx.oncomplete = () => res(r.result);
    tx.onabort = () => rej(Error('Sauvegarde locale impossible. Exporte maintenant.'));
  });
}
const makeId = () => Date.now() + '-' + Math.random().toString(36).slice(2);
let S,
  blob,
  url,
  active = -1,
  live = null,
  placing = null,
  markers = [],
  focusPt,
  placeLine,
  tiles;
const map = L.map('map', {
  zoomControl: false,
  zoomSnap: 0.1,
  attributionControl: true,
  minZoom: 2,
  maxZoom: 19,
  preferCanvas: true,
}).setView([30.91, 34.8], 9);
map.attributionControl.setPrefix(false);
L.control.zoom({ position: 'topright' }).addTo(map);
const towns = L.layerGroup().addTo(map),
  routes = L.layerGroup().addTo(map),
  pins = L.layerGroup().addTo(map);
const coords = (p) =>
  p
    .slice(0, 2)
    .map((n) => n.toFixed(5))
    .join(', ');
const catalog = [...DATA.loc, ...DATA.cities];
function nearest(p) {
  let d = Infinity,
    name = '';
  for (const item of catalog) {
    let m = meters(p, item);
    if (m < d) {
      d = m;
      name = item[2];
    }
  }
  return [name, d];
}
function nearby(p) {
  if (!p) return 'Sans position GPS';
  let [name, d] = nearest(p);
  return d < 6000 ? 'Près de ' + name + ' · ' + (d / 1000).toFixed(1) + ' km' : coords(p);
}
function backdrop() {
  towns.clearLayers();
  if (tiles || !S) return;
  let z = map.getZoom(),
    box = map.getBounds(),
    used = [];
  const pixel = (p) => map.latLngToContainerPoint(p.slice(0, 2));
  for (let m of S.marks) {
    let pt = m.site || position(S.pts, m.t);
    if (pt) used.push(pixel(pt));
  }
  for (let c of DATA.cities.concat(DATA.loc)) {
    if (!box.contains(c.slice(0, 2)) || c[2].length > 23) continue;
    const xy = pixel(c);
    if (
      S.demo &&
      used.slice(0, S.marks.length).some((p) => Math.abs(p.x - xy.x) < 175 && Math.abs(p.y - xy.y) < 48)
    )
      continue;
    if (
      used.some(
        (p) => Math.abs(p.x - xy.x) < (z < 10 ? 125 : 105) && Math.abs(p.y - xy.y) < (z < 10 ? 55 : 38),
      )
    )
      continue;
    used.push(xy);
    L.marker(c.slice(0, 2), {
      interactive: false,
      keyboard: false,
      zIndexOffset: -1000,
      icon: L.divIcon({ className: 'town', html: esc(c[2]), iconAnchor: [20, 9] }),
    }).addTo(towns);
  }
}
map.on('moveend', backdrop);
function fit() {
  let a = S.pts.map((p) => p.slice(0, 2));
  if (!a.length) a = S.marks.filter((m) => m.site).map((m) => m.site);
  if (a.length)
    map.fitBounds(a, {
      paddingTopLeft: S.demo ? [28, 76] : [42, 60],
      paddingBottomRight: S.demo ? [28, 62] : [42, 44],
      maxZoom: 16,
      animate: false,
    });
  else map.setView([30.92, 34.85], 8);
  backdrop();
}
$('fit').onclick = fit;
$('detail').onclick = () => {
  if (tiles) {
    map.removeLayer(tiles);
    tiles = null;
    $('detail').textContent = 'Fond détaillé';
    backdrop();
    return;
  }
  if (
    !sessionStorage.getItem('osmOK') &&
    !confirm(
      'Charger les cartes OpenStreetMap ? Le fournisseur recevra la zone affichée et ton adresse IP. Aucun audio ne sera envoyé.',
    )
  )
    return;
  sessionStorage.setItem('osmOK', '1');
  tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  let ok = false;
  tiles.on('tileload', () => (ok = true));
  tiles.once('tileerror', () =>
    setTimeout(() => {
      if (tiles && !ok) {
        $('detail').click();
        say('Fond indisponible. Le tracé reste accessible.');
      }
    }, 2500),
  );
  $('detail').textContent = 'Fond simple';
  backdrop();
};
function drawRoute() {
  routes.clearLayers();
  for (let path of paths(S.pts)) {
    const pp = path.map((p) => p.slice(0, 2));
    if (pp.length < 2) {
      L.circleMarker(pp[0], { radius: 4, color: '#0d695d' }).addTo(routes);
      continue;
    }
    L.polyline(pp, { color: '#fff', weight: 9, opacity: 0.9, interactive: false }).addTo(routes);
    L.polyline(pp, {
      color: '#167767',
      weight: 5,
      dashArray: S.demo ? '7 7' : null,
      opacity: 1,
      interactive: false,
    }).addTo(routes);
    L.polyline(pp, { weight: 24, opacity: 0, bubblingMouseEvents: false })
      .addTo(routes)
      .on('click', (e) => {
        if (placing) return setSite(e.latlng);
        if (!live) jump(snap(S.pts, [e.latlng.lat, e.latlng.lng]), true);
      });
  }
}
// Keep the numbered buttons clear of the road and of each other.
// The small round anchor always remains at the geographic point.
function routeIcon(m, i) {
  const side = i % 2 === 0 ? 'east' : 'west';
  return L.divIcon({
    className: 'route-stop ' + side,
    iconSize: [10, 10],
    html:
      '<span class="stop-name"><b>' +
      (i + 1) +
      '</b><span dir="auto">' +
      esc(m.title) +
      '</span></span>',
  });
}
function spaceStops() {
  if (!S?.demo) return;
  const last = [-Infinity, -Infinity];
  markers.forEach((marker, i) => {
    const el = marker?.getElement();
    if (!el?.classList.contains('route-stop')) return;
    const side = i % 2;
    const y = map.latLngToContainerPoint(marker.getLatLng()).y;
    const next = markers[i + 2];
    const otherY = next ? map.latLngToContainerPoint(next.getLatLng()).y : Infinity;
    const offset = Math.max(last[side] + 44 - y, Math.min(0, (otherY - y - 44) / 2));
    last[side] = y + offset;
    el.style.setProperty('--lift', offset + 'px');
    el.style.setProperty('--angle', Math.atan2(offset, side ? -20 : 20) + 'rad');
    el.style.setProperty('--length', Math.hypot(offset, 20) + 'px');
  });
}
map.on('zoomend moveend', spaceStops);
map.on('resize', () => {
  if (S?.demo && !placing) fit();
});
let thumbnails = [];
function drawMarks() {
  thumbnails.forEach((u) => URL.revokeObjectURL(u));
  thumbnails = [];
  pins.clearLayers();
  markers = [];
  active = -1;
  $('list').innerHTML = '';
  $('ticks').innerHTML = '';
  S.marks.sort((a, b) => a.t - b.t);
  $('count').textContent = S.marks.length;
  $('list').classList.toggle('demo-list', !!S.demo);
  S.marks.forEach((m, i) => {
    let p = m.site || (m.photo ? m.photoGps : position(S.pts, m.t));
    if (p) {
      const mk = L.marker(p, {
        icon:
          S.demo && S.marks.length === DATA.demo.length
            ? routeIcon(m, i)
            : L.divIcon({ className: 'pin', iconSize: [29, 29], html: String(i + 1) }),
        title: m.title,
        keyboard: true,
      }).addTo(pins);
      markers[i] = mk;
      mk.on('click', () => {
        if (placing) setSite(mk.getLatLng());
        else if (!live) jump(m.t, true);
      });
      if (S.marks.length <= 5)
        mk.bindTooltip(esc(m.title), {
          permanent: true,
          direction: i % 2 ? 'left' : 'right',
          offset: [i % 2 ? -12 : 12, 0],
          className: 'tag',
        });
    }
    let item = document.createElement('div');
    item.className = 'entry';
    item.innerHTML =
      '<button class="go"><b class="num">' +
      (i + 1) +
      '</b><span class="spacer"><strong dir="auto">' +
      esc(m.title) +
      '</strong><small dir="auto">' +
      esc(m.desc || (m.site ? 'Lieu choisi' : nearby(p))) +
      '</small></span><time>' +
      clock(m.t) +
      '</time></button><button class="edit" aria-label="Modifier le repère ' +
      (i + 1) +
      '">' +
      icon.edit +
      '</button>';
    item.firstChild.onclick = () => {
      if (!live) {
        jump(m.t, true);
        if (p && !map.getBounds().contains(p)) map.panTo(p);
      }
    };
    item.lastChild.onclick = () => editMark(m);
    if (m.photo) {
      const thumb = document.createElement('button'),
        img = new Image();
      thumb.className = 'shot';
      thumb.setAttribute('aria-label', 'Voir la photo de ' + clock(m.t));
      img.src = URL.createObjectURL(m.photo);
      thumbnails.push(img.src);
      img.alt = '';
      thumb.appendChild(img);
      thumb.onclick = () => openPhoto(m, i);
      item.insertBefore(thumb, item.lastChild);
    }
    $('list').appendChild(item);
    if (!live)
      $('ticks').insertAdjacentHTML(
        'beforeend',
        '<b style="left:' + Math.min(100, (m.t / S.duration) * 100) + '%"></b>',
      );
  });
  if (!S.marks.length)
    $('list').innerHTML = '<p class="empty">Marque un passage pour le retrouver sur la carte.</p>';
  backdrop();
  spaceStops();
  if (!live) sync();
}
function updatePos(p) {
  if (focusPt) focusPt.remove();
  focusPt = null;
  if (p)
    focusPt = L.marker(p, {
      zIndexOffset: 1500,
      interactive: false,
      keyboard: false,
      icon: L.divIcon({ className: 'bus', iconSize: [16, 16], iconAnchor: [8, 8] }),
    }).addTo(map);
}
function sync() {
  if (!S || live) return;
  const t = audio.currentTime || 0;
  $('cur').textContent = clock(t);
  $('seek').value = t;
  let i = S.marks.findLastIndex((m) => m.t <= t + 0.012),
    p = position(S.pts, t);
  if (i !== active || active === -1) {
    let old = $('list').children[active];
    old?.classList.remove('on');
    markers[active]?.getElement()?.classList.remove('active');
    if (placeLine) placeLine.remove();
    placeLine = null;
    active = i;
    const m = S.marks[i];
    $('now').textContent = m?.title || 'Début de la sortie';
    if (m) {
      let li = $('list').children[i];
      li.classList.add('on');
      markers[i]?.getElement()?.classList.add('active');
      if ($('list').scrollHeight > $('list').clientHeight)
        $('list').scrollTop = li.offsetTop - $('list').firstChild.offsetTop - 40;
      let pos = position(S.pts, m.t);
      if (pos && m.site)
        placeLine = L.polyline([pos, m.site], {
          color: '#cc5b30',
          dashArray: '3 6',
          interactive: false,
        }).addTo(map);
    }
  }
  if (p && S.demo && Math.abs(t - 6 * Math.round(t / 6)) < 0.4) p = null;
  if (p && focusPt) focusPt.setLatLng(p);
  else if (p || focusPt) updatePos(p);
  $('mapLink').hidden = !!S.demo || !p;
  if (p && !S.demo) $('mapLink').href = mapsLink(p);
  else $('mapLink').removeAttribute('href');
  $('location').textContent = S.demo
    ? S.marks[Math.max(i, 0)]?.desc || 'Simulation'
    : timeOf(S.start + t * 1000) + ' · ' + (p ? coords(p) : 'Position inconnue');
  $('caption').textContent = placing
    ? 'Touche la carte pour situer le lieu'
    : S.demo
      ? 'Tracé simulé · Touche un lieu pour l’écouter'
      : p
        ? 'Point orange · position du bus'
        : 'GPS absent à cet instant';
}
function jump(t, play = false) {
  audio.currentTime = Math.max(0, Math.min(t, S.duration));
  sync();
  if (play) audio.play().catch(() => say('Appuie sur Lecture pour écouter ce passage.'));
}
$('seek').oninput = (e) => jump(+e.target.value);
$('play').onclick = () =>
  audio.paused ? jump(audio.ended ? 0 : audio.currentTime, true) : audio.pause();
$('rew').onclick = () => jump(audio.currentTime - 10);
$('fwd').onclick = () => jump(audio.currentTime + 10);
$('speed').onclick = () => {
  let speeds = [1, 1.25, 1.5, 2, 0.75];
  audio.playbackRate = speeds[(speeds.indexOf(audio.playbackRate) + 1) % 5];
  $('speed').textContent = audio.playbackRate + '×';
};
audio.ontimeupdate = sync;
audio.onplay = audio.onpause = () => {
  $('play').innerHTML = audio.paused ? icon.play : icon.pause;
  $('play').setAttribute('aria-label', audio.paused ? 'Lire' : 'Pause');
};
function heading() {
  $('restart').hidden = !S.demo;
  const first = S.pts[0];
  $('firstGPS').hidden = !!S.demo || !first;
  if (first) {
    $('firstGPS').textContent =
      (S.embeddedGPS ? 'GPS intégré au son' : 'Trace GPS') +
      ' · 1er point à ' +
      clock(first[2]) +
      (Number.isFinite(first[4]) ? ' ±' + first[4] + ' m' : '');
    $('firstGPS').onclick = () => {
      jump(first[2]);
      map.setView(first.slice(0, 2), 15);
    };
  }
  $('save').textContent = S.demo ? 'Exporter' : 'Exporter / Drive';
  $('add').hidden = !!S.demo;
  $('eyebrow').textContent = S.demo ? 'Néguev   /   Démo audio' : 'Mon siour   /   ' + dateOf(S.start);
  $('title').textContent = S.title;
  $('sub').textContent = S.demo
    ? 'Route 40 · 6 étapes · 36 secondes · Voix de synthèse'
    : timeOf(S.start) + ' · ' + clock(S.duration) + ' · ' + S.pts.length + ' points GPS';
  $('foot').textContent = S.demo
    ? 'Touche un numéro ou le tracé pour écouter le passage correspondant. Les positions sont simulées.'
    : 'Le point orange suit le bus. Modifie un repère au crayon pour le rattacher au site décrit.';
}
function show(s, b) {
  if (live) return;
  placing = null;
  S = s;
  blob = b;
  audio.pause();
  if (url) URL.revokeObjectURL(url);
  url = b ? URL.createObjectURL(b) : null;
  audio.src = url || 'siour.mp3';
  audio.load();
  if (S.demo) audio.currentTime = 0;
  audio.onpause();
  $('speed').textContent = '1×';
  $('seek').max = S.duration;
  $('length').textContent = clock(S.duration);
  heading();
  drawRoute();
  drawMarks();
  fit();
}
$('restart').onclick = () => {
  fit();
  jump(0, true);
};
function demo() {
  show(
    {
      demo: true,
      title: 'Beer-Sheva – Mitspe Ramon',
      duration: 36,
      start: 0,
      pts: sample(DATA.demo),
      marks: DATA.demo.map((p, i) => ({ t: 6 * i, title: p[2], desc: p[3] })),
    },
    null,
  );
}
async function persist(full = false) {
  if (S.demo) return;
  const session = S;
  try {
    if (full) await db('audio', 'put', blob, session.id);
    await db('meta', 'put', session, session.id);
    return true;
  } catch (err) {
    say(err.message + ' Pense à exporter.');
    return false;
  }
}
function input(id) {
  return $(id).value.trim();
}
function editMark(m, isNew = false) {
  audio.pause();
  let pos = position(S.pts, m.t);
  modal(
    'Repère à ' + clock(m.t),
    '<p>Bus · ' +
      (pos ? coords(pos) + ' · ' + esc(nearby(pos)) : 'Position GPS inconnue') +
      '</p><label>Lieu ou sujet<input dir="auto" maxlength="120" id="name" value="' +
      esc(m.title) +
      '" placeholder="Ex. עבדת"></label><label>Note<input dir="auto" id="note" maxlength="250" value="' +
      esc(m.desc) +
      '"></label><label>Lieu évoqué par le prof<select id="site"><option value="">Position du bus</option>' +
      (m.site ? '<option value="old" selected>Lieu choisi · ' + coords(m.site) + '</option>' : '') +
      '</select></label><button id="pick">Placer sur la carte</button><button class="primary" id="apply">Enregistrer le repère</button>' +
      (isNew ? '' : '<button class="danger" id="del">Supprimer ce repère</button>'),
  );
  const choices = pos
    ? [...catalog].sort((a, b) => meters(pos, a) - meters(pos, b)).slice(0, 15)
    : DATA.demo;
  for (let [i, p] of choices.entries())
    $('site').add(new Option(p[2] + (pos ? ' · ' + (meters(pos, p) / 1000).toFixed(1) + ' km' : ''), i));
  $('site').onchange = () => {
    if (/^[0-9]+$/.test(input('site'))) $('name').value = choices[+input('site')][2];
  };
  let commit = (site) => {
    if (isNew) S.marks.push(m);
    Object.assign(m, { title: input('name') || 'Repère ' + clock(m.t), desc: input('note'), site });
    dlg.close();
    drawMarks();
    persist();
  };
  $('apply').onclick = () =>
    commit(
      input('site') === 'old' ? m.site : input('site') ? choices[+input('site')].slice(0, 2) : null,
    );
  $('pick').onclick = () => {
    let title = input('name'),
      desc = input('note');
    dlg.close();
    placing = (pt) => {
      if (isNew) S.marks.push(m);
      Object.assign(m, { title: title || 'Repère ' + clock(m.t), desc, site: pt });
      drawMarks();
      persist();
    };
    if (pos) map.setView(pos, 13);
    $('surface').scrollIntoView({ block: 'center' });
    $('caption').style.pointerEvents = 'auto';
    $('caption').textContent = 'Touche le lieu sur la carte · Annuler';
    $('caption').onclick = () => {
      placing = null;
      sync();
    };
  };
  if (!isNew)
    $('del').onclick = () => {
      if (m.photo && !confirm('Supprimer la photo et son repère de cette sortie ?')) return;
      S.marks.splice(S.marks.indexOf(m), 1);
      drawMarks();
      persist();
      dlg.close();
    };
}
function setSite(ll) {
  let f = placing;
  placing = null;
  f([ll.lat, ll.lng]);
  say('Lieu associé au passage audio.');
}
map.on('click', (e) => {
  if (placing) setSite(e.latlng);
});
$('add').onclick = () => editMark({ t: audio.currentTime, title: '' }, true);
function namedSite(title) {
  const normalized = title.toLocaleLowerCase().trim();
  return DATA.demo
    .find(([, , fr, he]) =>
      [fr, he, fr + ' · ' + he].some((label) => label.toLocaleLowerCase() === normalized),
    )
    ?.slice(0, 2);
}
function suggest(pts) {
  return DATA.demo.flatMap(([y, x, name, he]) => {
    const site = [y, x],
      t = snap(pts, site),
      p = t == null ? null : position(pts, t);
    return p && meters(p, site) < 1800
      ? [{ t, title: name + ' ?', desc: he + ' · GPS à vérifier', site }]
      : [];
  });
}
function file(id) {
  return $(id).files[0];
}
function localTime(ts) {
  return new Date(ts - new Date(ts).getTimezoneOffset() * 60000).toISOString().slice(0, 19);
}
async function duration(f) {
  return new Promise((resolve, reject) => {
    let a = new Audio(),
      u = URL.createObjectURL(f);
    function done(d) {
      clearTimeout(timer);
      URL.revokeObjectURL(u);
      if (Number.isFinite(d) && d > 0) resolve(d);
      else reject(Error('Audio illisible. Essaie avec un MP3 ou M4A.'));
    }
    let timer = setTimeout(() => done(0), 10000);
    a.onloadedmetadata = () => {
      if (isFinite(a.duration)) done(a.duration);
      else {
        a.ondurationchange = () => {
          if (isFinite(a.duration)) done(a.duration);
        };
        a.currentTime = 1e8;
      }
    };
    a.onerror = () => done(0);
    a.src = u;
  });
}
function begin(s, b) {
  dlg.close();
  show(s, b);
  persist(true);
}
$('importBtn').onclick = () => {
  modal(
    'Importer une sortie',
    '<label>Enregistrement audio<input type="file" id="aud" accept="audio/*,.m4a,.webm,.mp3,.wav"></label><label>Trace GPX horodatée (facultatif)<input id="track" type="file" accept=".gpx,.xml"></label><label>Début réel de l’audio · heure du téléphone<input type="datetime-local" step="1" id="start" value="' +
      localTime(Date.now()) +
      '"></label><p id="hint">Vérifie la date et l’heure à la seconde. Un enregistrement continu donne le meilleur résultat.</p><label>Nom de la sortie<input id="trip" placeholder="Ex. Beer-Sheva – Mitspe Ramon"></label><button id="load" class="primary">Ouvrir sur la carte</button><button id="restore">Ouvrir une sauvegarde ZIP</button><input hidden type="file" id="zip" accept=".zip">',
  );
  $('aud').onchange = async (e) => {
    const b = e.target.files[0];
    if (!b) return;
    const gps = await embeddedTrack(b);
    if (!dlg.open || !$('aud') || file('aud') !== b) return;
    if (gps) {
      if (!file('track')) $('start').value = localTime(gps.start);
      $('trip').value = gps.title;
      $('hint').textContent =
        'Trajet intégré au son · ' + gps.pts.length + ' points. Un GPX séparé remplacera cette trace.';
    } else
      $('hint').textContent =
        'Aucun trajet Moreh Derech détecté. Vérifie le début du son ou ajoute un GPX.';
  };
  $('track').onchange = async () => {
    try {
      let pts = readGPX(await file('track').text());
      $('start').value = localTime(pts[0][2]);
      $('hint').textContent =
        'Heure de la première position GPX proposée. Corrige-la si l’audio a démarré avant ou après.';
    } catch (e) {
      $('err').textContent = e.message;
    }
  };
  action('load', async () => {
    let b = file('aud'),
      start = new Date(input('start')).getTime();
    if (!b || !isFinite(start)) throw Error('Choisis ton audio et précise son heure de départ.');
    let d = await duration(b),
      pts = [];
    const embedded = await embeddedTrack(b);
    if (embedded && !file('track')) {
      start = embedded.start;
      pts = clipped(embedded.pts, d);
    }
    if (file('track')) {
      let raw = readGPX(await file('track').text()).map((p) => [
        p[0],
        p[1],
        (p[2] - start) / 1000,
        p[3],
      ]);
      pts = clipped(raw, d);
      if (!pts.length)
        throw Error(
          'Aucun horaire commun. La trace commence à ' +
            localTime(raw[0][2] * 1000 + start).replace('T', ' ') +
            '. Vérifie la date et l’heure de l’audio.',
        );
    }
    const marks = [{ t: 0, title: 'Début du cours' }];
    if (pts.length) marks.push(...suggest(pts));
    else if (namedSite(input('trip')))
      marks[0] = {
        t: 0,
        title: input('trip'),
        desc: 'Lieu proposé, à vérifier',
        site: namedSite(input('trip')),
      };
    begin(
      {
        title: input('trip') || embedded?.title || 'Siour du ' + dateOf(start),
        embeddedGPS: !!embedded && !file('track'),
        tzOffset: embedded?.tzOffset,
        start,
        duration: d,
        pts,
        marks,
        id: makeId(),
      },
      b,
    );
  });
  $('restore').onclick = () => $('zip').click();
  $('zip').onchange = async () => {
    try {
      let zip = fflate.unzipSync(new Uint8Array(await file('zip').arrayBuffer()), {
          filter: (f) =>
            f.size === f.originalSize &&
            f.originalSize < 500000000 &&
            /^(sortie\.json|audio\.\w+|Audio\/[^/]+\.\w+|Photos\/[^/]+\.jpg)$/i.test(f.name),
        }),
        s = JSON.parse(fflate.strFromU8(zip['sortie.json'])),
        key = Object.keys(zip).find((k) => k.startsWith('audio.') || k.startsWith('Audio/'));
      if (
        !key ||
        typeof s.title !== 'string' ||
        !Array.isArray(s.pts) ||
        !Array.isArray(s.marks) ||
        !s.pts.every(
          (p, i) =>
            pointOK(p) &&
            Number.isFinite(p[2]) &&
            p[2] >= 0 &&
            (!i || s.pts[i - 1][2] <= p[2]) &&
            (Number.isInteger(p[3]) || p[3] === 'demo'),
        ) ||
        !s.marks.every(
          (m) =>
            typeof m.title === 'string' &&
            Number.isFinite(m.t) &&
            m.t >= 0 &&
            (!m.site || pointOK(m.site)),
        ) ||
        !Number.isFinite(s.start) ||
        !Number.isFinite(new Date(s.start).getTime())
      )
        throw Error();
      const mime = typeof s.mime === 'string' && s.mime.startsWith('audio/') ? s.mime : 'audio/webm';
      let b = new File([zip[key]], key.split('/').pop(), { type: mime });
      const photos = new Set();
      for (const m of s.marks) {
        delete m.photo;
        if (!m.photoPath) continue;
        const bytes = zip[m.photoPath];
        if (
          !m.photoPath.startsWith('Photos/') ||
          photos.has(m.photoPath) ||
          bytes?.[0] !== 255 ||
          bytes[1] !== 216 ||
          (m.photoGps && !pointOK(m.photoGps))
        )
          throw Error();
        photos.add(m.photoPath);
        m.photo = new Blob([bytes], { type: 'image/jpeg' });
        delete m.photoPath;
      }
      begin(
        {
          id: makeId(),
          start: s.start,
          tzOffset: Number.isInteger(s.tzOffset) && Math.abs(s.tzOffset) <= 840 ? s.tzOffset : undefined,
          embeddedGPS: !!s.embeddedGPS && !!(await embeddedTrack(b)),
          pts: s.pts,
          marks: s.marks,
          title: s.title,
          duration: await duration(b),
        },
        b,
      );
    } catch {
      $('err').textContent = 'Sauvegarde illisible ou non compatible.';
    }
  };
};
function download(b, name) {
  let a = document.createElement('a'),
    u = URL.createObjectURL(b);
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 60000);
}
$('save').onclick = () => {
  const ext =
    blob?.name?.match(/\.(mp3|m4a|webm|wav|ogg|opus|aac|3gp|flac|mp4)$/i)?.[1] ||
    { 'audio/mp4': 'm4a', 'audio/mpeg': 'mp3', 'audio/wav': 'wav', 'audio/ogg': 'ogg' }[
      blob?.type.split(';')[0]
    ] ||
    (blob ? 'webm' : 'mp3');
  const filename = audioName(S, ext),
    base = captureName(S);
  const hasGPS = !!S.pts.length && !S.demo;
  const photos = S.marks.filter((m) => m.photo);
  const share = blob && !S.demo && navigator.share && navigator.canShare;
  modal(
    'Exporter la sortie',
    '<p>' +
      esc(S.title) +
      ' · ' +
      photos.length +
      ' photo(s)</p><p>' +
      (S.demo
        ? 'Démonstration avec trajet simulé.'
        : S.embeddedGPS
          ? 'Le fichier audio contient le trajet GPS.'
          : hasGPS
            ? 'Le GPS est séparé du son. Garde le ZIP pour conserver le trajet.'
            : 'Aucune position GPS enregistrée.') +
      ' Les fichiers peuvent révéler tes déplacements.</p>' +
      (share
        ? '<button id="drive" class="primary">Partager vers Drive</button><p>Choisis Drive, puis un dossier privé pour le son et les photos. Le ZIP contient aussi les repères et la trace.</p>'
        : '<p>Pour Drive, télécharge le ZIP puis importe-le dans un dossier privé.</p>') +
      '<button class="primary" id="all">Sauvegarde complète ZIP</button><button id="voice">' +
      (S.embeddedGPS ? 'Audio avec GPS' : 'Audio seul') +
      '</button>' +
      (hasGPS ? '<button id="gpx">Trace GPX</button>' : '') +
      '<button id="json">Repères et horaires JSON</button>',
  );
  async function data() {
    return blob || (await (await fetch('siour.mp3')).blob());
  }
  const marks = S.marks.map(({ photo, ...m }, i) => ({
    ...m,
    bus: position(S.pts, m.t),
    photoPath: photo ? 'Photos/' + photoName(m, i) : undefined,
  }));
  const meta = JSON.stringify({ ...S, mime: blob?.type || 'audio/mpeg', marks });
  const notes = [
    S.title,
    dateOf(S.start) + ' · ' + timeOf(S.start),
    hasGPS
      ? 'Premier point GPS à ' + clock(S.pts[0][2]) + ' · ' + mapsLink(S.pts[0])
      : S.demo
        ? 'Trajet simulé'
        : 'Sans GPS',
    ...marks.map((m) =>
      [
        clock(m.t),
        m.title,
        m.desc,
        m.photoPath,
        m.site && 'Lieu choisi ou proposé · ' + mapsLink(m.site),
        m.photoGps
          ? 'Photo · ' + mapsLink(m.photoGps)
          : m.bus && !S.demo
            ? 'Trajet · ' + mapsLink(m.bus)
            : '',
      ]
        .filter(Boolean)
        .join(' · '),
    ),
  ].join('\n');
  if (share)
    action('drive', async () => {
      const files = [
        new File([blob], filename, { type: blob.type.split(';')[0] }),
        ...S.marks.flatMap((m, i) =>
          m.photo ? [new File([m.photo], photoName(m, i), { type: 'image/jpeg' })] : [],
        ),
      ];
      if (hasGPS && !S.embeddedGPS)
        files.push(new File([writeGPX(S)], base + '.gpx', { type: 'application/gpx+xml' }));
      try {
        if (!navigator.canShare({ files })) throw Error();
        await navigator.share({ files, title: S.title });
      } catch (e) {
        if (e.name === 'AbortError') return;
        throw Error(
          'Ce téléphone ne peut pas partager ce lot. Télécharge le ZIP, puis importe-le dans Drive.',
        );
      }
    });
  action('voice', async () => download(await data(), filename));
  $('json').onclick = () => download(new Blob([meta], { type: 'application/json' }), base + '.json');
  if ($('gpx'))
    $('gpx').onclick = () =>
      download(new Blob([writeGPX(S)], { type: 'application/gpx+xml' }), base + '.gpx');
  action('all', async () => {
    const audioBlob = await data();
    const files = {
      'sortie.json': fflate.strToU8(meta),
      'Lieux.txt': fflate.strToU8(notes),
      ['Audio/' + filename]: new Uint8Array(await audioBlob.arrayBuffer()),
    };
    for (const [i, m] of S.marks.entries())
      if (m.photo) files[marks[i].photoPath] = new Uint8Array(await m.photo.arrayBuffer());
    if (hasGPS) files['trajet.gpx'] = fflate.strToU8(writeGPX(S));
    download(
      new Blob([fflate.zipSync(files, { level: 0 })], { type: 'application/zip' }),
      base + '.zip',
    );
  });
};
$('library').onclick = async () => {
  let list = (await db('meta', 'getAll').catch(() => [])).filter((s) => !s.partial);
  modal(
    'Mes sorties',
    '<button id="demo">Démo · Les 6 étapes de la route 40</button><p>Sur cet appareil, dans ce navigateur uniquement.</p>',
  );
  $('demo').onclick = () => {
    dlg.close();
    demo();
  };
  for (let s of list.sort((a, b) => b.start - a.start)) {
    let row = document.createElement('div');
    row.className = 'row';
    row.innerHTML =
      '<button class="spacer">' +
      esc(s.title) +
      ' · ' +
      dateOf(s.start) +
      ' · ' +
      timeOf(s.start) +
      ' · ' +
      clock(s.duration) +
      ' · ' +
      s.pts.length +
      ' pts GPS · ' +
      s.marks.filter((m) => m.photo).length +
      ' photo(s)' +
      '</button><button class="circle danger" aria-label="Supprimer">×</button>';
    row.firstChild.onclick = async () => {
      let b = await db('audio', 'get', s.id);
      if (b) {
        dlg.close();
        show(s, b);
      } else $('err').textContent = 'Audio introuvable.';
    };
    row.lastChild.onclick = async () => {
      if (confirm('Supprimer cette sortie, ses photos et son audio de cet appareil ?')) {
        await db('meta', 'delete', s.id);
        await db('audio', 'delete', s.id);
        if (S.id === s.id) demo();
        row.remove();
      }
    };
    $('content').appendChild(row);
  }
};
$('help').onclick = () =>
  modal(
    'Sur la route 40',
    '<p><b>En direct</b> · Avec l’accord du prof, ouvre cette page dans Chrome, autorise le micro et la localisation, et garde l’écran allumé. Évite de lancer un autre dictaphone en même temps.</p><p><b>Repère</b> ajoute un repère à la seconde où tu touches le bouton. À la fin, le crayon permet de changer le nom, le site ou la note.</p><p><b>Photo</b> enregistre une image pendant le cours. Touche sa miniature pour la revoir ou écouter ce passage. La position est inscrite dans la photo si le GPS est récent.</p><p>Sur un WebM compatible, le trajet est inscrit dans le fichier. Importe ce son pour le retrouver ou le ZIP pour récupérer aussi les photos et repères.</p><p><b>Importer</b> permet de charger un audio existant et une trace GPX. Sans GPS, tu peux positionner chaque repère à la main.</p><p>Le tracé se coupe lors des pertes GPS prolongées. Sur le trajet de démonstration, les lieux proches du bus sont suggérés avec un point d’interrogation. Une position du bus ne confirme pas le sujet du cours. La démo utilise six extraits synthétiques et des positions simulées.</p><p><b>Exporter</b> permet de conserver ton travail hors du navigateur. Les données peuvent disparaître si tu effaces son stockage.</p>',
  );
$('credits').onclick = () =>
  modal(
    'Sources et confidentialité',
    '<p>Le son, les photos et le GPS restent sur cet appareil jusqu’au partage. Les fichiers peuvent contenir ta position. Le fond détaillé demande des tuiles à OpenStreetMap. Ouvrir un lien Google Maps transmet le point choisi à Google.</p><p>Points indicatifs de Moreh Derech, Wikidata, <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a> et <a href="https://www.geonames.org/">GeoNames</a> (cities.json, CC BY 4.0). Démo schématique, hors navigation.</p><p><a href="https://en.parks.org.il/reserve-park/en-avdat-national-park-2/">Parc national d’Ein Avdat</a> · <a href="https://en.parks.org.il/reserve-park/avdat-national-park/">Avdat</a></p><p><a href="Leaflet-LICENSE.txt">Leaflet</a> · <a href="fflate-LICENSE.txt">fflate</a> · <a href="fix-LICENSE.txt">fix-webm-duration</a> · Voix meSpeak</p>',
  );
const elapsed = () => Math.max(0, (performance.now() - live.base) / 1000);
async function wake() {
  if (navigator.wakeLock && live && !document.hidden)
    try {
      live.lock = await navigator.wakeLock.request('screen');
    } catch {}
}
document.addEventListener('visibilitychange', () => {
  if (live) {
    if (document.hidden) live.hidden = true;
    else wake();
  }
});
window.onbeforeunload = (e) => {
  if (live) {
    e.preventDefault();
    e.returnValue = '';
  }
};
async function checkpoint() {
  const l = live;
  if (!l || l.ending) return;
  S.duration = elapsed();
  try {
    await db('meta', 'put', { ...S, partial: true, mime: l.rec.mimeType }, 'pending');
    $('backup').textContent = 'Garde l’écran allumé · Copie locale à ' + clock(S.duration);
  } catch {
    $('backup').textContent = 'Copie locale impossible. Exporte à la fin.';
  }
}
async function finish(s, parts, mime) {
  if (!parts.length) throw Error('Aucun son enregistré. Vérifie le micro ou importe ton dictaphone.');
  let b = new Blob(parts, { type: mime || 'audio/webm' });
  if (b.type.includes('webm')) b = await ysFixWebmDuration(b, s.duration * 1000, { logger: false });
  try {
    const tagged = await tagRecording(b, s);
    if (tagged !== b && (await embeddedTrack(tagged))) {
      b = tagged;
      s.embeddedGPS = true;
    }
  } catch {
    // Always keep playable audio and the separate local track.
    s.embeddedGPS = false;
  }
  const named = namedSite(s.title);
  if (named && s.marks[0] && !s.marks[0].site) {
    s.marks[0].site = named;
    s.marks[0].desc = 'Lieu du cours · à vérifier';
  }
  if (!s.partial && s.pts.length > 1)
    for (const m of suggest(s.pts)) {
      const first = s.marks[0];
      if (
        m.t < 8 &&
        first &&
        first.t === 0 &&
        !first.site &&
        (first.title === s.title || (named && meters(m.site, named) < 100))
      ) {
        if (s.chosenTitle && named && meters(m.site, named) >= 100) {
          s.marks.push(m);
          continue;
        }
        first.site = m.site;
        if (!s.chosenTitle) first.title = m.title;
        first.desc = m.desc;
        continue;
      }
      if (!s.marks.some((existing) => existing.site && meters(existing.site, m.site) < 100))
        s.marks.push(m);
    }
  delete s.partial;
  show(s, b);
  if (await persist(true)) {
    await db('meta', 'delete', 'pending');
    await db('chunks', 'clear');
    $('recover').hidden = true;
    return true;
  }
  return false;
}
async function recovery() {
  let s = await db('meta', 'get', 'pending').catch(() => null);
  if (!s) return;
  $('recover').hidden = false;
  $('recover').innerHTML =
    'Sortie interrompue · <button id="resume">Récupérer le son disponible</button> <button id="discard">Effacer</button>';
  action('resume', async () => {
    let parts = await db('chunks', 'getAll');
    await finish(s, parts, s.mime);
  });
  $('discard').onclick = async () => {
    if (confirm('Effacer la copie de secours interrompue ?')) {
      await db('meta', 'delete', 'pending');
      await db('chunks', 'clear');
      $('recover').hidden = true;
    }
  };
}
$('recordBtn').onclick = () => {
  if (!$('recover').hidden) return say('Récupère la sortie interrompue avant de démarrer.');
  audio.pause();
  modal(
    'Enregistrer le siour',
    '<label>Lieu du cours ou nom de la sortie<input dir="auto" maxlength="120" id="trip" placeholder="Ex. Parc national d’Ein Avdat"></label><p>Avec l’accord du prof, autorise le micro et le GPS. Garde cette page ouverte et l’écran allumé. Si ton dictaphone tourne déjà, continue avec lui et utilise Importer.</p><p>Le son et les photos restent sur ton appareil. Quand le format le permet, le trajet GPS est inclus dans le son et la position dans chaque photo. Attention avant de partager.</p><button id="startLive" class="primary">Démarrer le micro et le GPS</button>',
  );
  action('startLive', async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder)
      throw Error('Ouvre dans Chrome ou utilise le dictaphone et la fonction Importer.');
    let stream, rec;
    const chosenTitle = input('trip'),
      title = chosenTitle || 'Siour du ' + dateOf(Date.now());
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!dlg.open || !$('startLive')) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const options = { audioBitsPerSecond: 64000 };
      if (MediaRecorder.isTypeSupported?.('audio/webm;codecs=opus'))
        options.mimeType = 'audio/webm;codecs=opus';
      rec = new MediaRecorder(stream, options);
      rec.start(4000);
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      throw Error(
        'Micro indisponible. Autorise le micro dans Chrome, ou utilise le dictaphone puis Importer.',
      );
    }
    const l = (live = { rec, stream, base: performance.now(), parts: [], seg: 0 });
    S = {
      id: makeId(),
      title,
      chosenTitle: !!chosenTitle,
      start: Date.now(),
      tzOffset: new Date().getTimezoneOffset(),
      duration: 0,
      pts: [],
      marks: [{ t: 0, title, desc: 'Départ du cours' }],
    };
    rec.ondataavailable = (e) => {
      if (e.data.size) {
        l.parts.push(e.data);
        db('chunks', 'put', e.data, l.parts.length)
          .then(checkpoint)
          .catch(() => {
            $('backup').textContent = 'Copie impossible. Exporte à la fin.';
          });
      }
    };
    rec.onstop = async () => {
      l.ending = true;
      clearInterval(l.timer);
      if (dlg.open) dlg.close();
      if (l.savingPhoto) await l.savingPhoto.catch(() => {});
      if (l.gps != null) navigator.geolocation.clearWatch(l.gps);
      l.lock?.release();
      stream.getTracks().forEach((t) => t.stop());
      S.duration = elapsed();
      live = null;
      $('gps').textContent = 'Finalisation du son…';
      $('photoLive').disabled = $('pinLive').disabled = true;
      try {
        const saved = await finish(S, l.parts, rec.mimeType);
        if (saved)
          say(
            l.hidden
              ? 'Écran masqué pendant la prise. Vérifie le son et le GPS.'
              : 'Sortie terminée. Exporte une copie ZIP.',
          );
      } catch (e) {
        say(e.message);
        demo();
        recovery();
      } finally {
        document.body.classList.remove('busy');
        $('live').hidden = true;
        $('stop').disabled = false;
        $('photoLive').disabled = $('pinLive').disabled = false;
        map.invalidateSize();
      }
    };
    rec.onerror = () => say('Le micro a été interrompu. Vérifie la prise.');
    dlg.close();
    document.body.classList.add('busy');
    $('live').hidden = false;
    $('timer').textContent = '00:00';
    $('gps').textContent = 'Micro actif · Recherche GPS…';
    $('backup').textContent = 'Garde cet écran ouvert.';
    $('caption').textContent = 'En attente du GPS';
    $('eyebrow').textContent = 'Enregistrement en cours';
    $('title').textContent = title;
    $('sub').textContent = 'Enregistrement audio et GPS';
    $('foot').textContent = 'Nomme les repères après la sortie.';
    routes.clearLayers();
    pins.clearLayers();
    if (placeLine) placeLine.remove();
    updatePos(null);
    drawMarks();
    map.invalidateSize();
    fit();
    wake();
    window.scrollTo(0, 0);
    l.timer = setInterval(() => {
      $('timer').textContent = clock(elapsed());
      if (elapsed() - (S.pts.at(-1)?.[2] ?? 0) > 15)
        $('gps').textContent = 'Micro actif · GPS absent ou interrompu';
    }, 500);
    if (navigator.geolocation)
      l.gps = navigator.geolocation.watchPosition(
        (f) => {
          if (l !== live || l.ending) return;
          const { latitude: y, longitude: x, accuracy: r } = f.coords,
            t = (f.timestamp - S.start) / 1000;
          let last = S.pts.at(-1);
          if (r > 100 || !Number.isFinite(r) || t < 0 || t > elapsed() + 5 || (last && t <= last[2]))
            return;
          let p = [y, x, t, l.seg, Math.round(r)];
          if (!pointOK(p)) return;
          S.pts.push(p);
          $('gps').textContent =
            'Micro actif · GPS ±' + Math.round(r) + ' m · ' + S.pts.length + ' points';
          $('caption').textContent = nearby(p);
          updatePos([y, x]);
          if (last && joinable(last, p))
            L.polyline([last.slice(0, 2), [y, x]], { color: '#176e60', weight: 4 }).addTo(routes);
          if (!last) map.setView([y, x], 15);
          else if (!map.getBounds().pad(-0.15).contains([y, x])) map.panTo([y, x]);
        },
        () => {
          if (l === live) {
            l.seg++;
            $('gps').textContent = 'Micro actif · GPS indisponible, repères manuels possibles';
          }
        },
        { enableHighAccuracy: true, maximumAge: 0, timeout: 16000 },
      );
  });
};
function photoName(m, i) {
  return captureName(S) + '_' + clock(m.t).replaceAll(':', '-') + '_' + (i + 1) + '.jpg';
}
function openPhoto(m, i) {
  const imgUrl = URL.createObjectURL(m.photo);
  modal(
    m.title,
    '<img class="preview" alt="Photo du cours"><p>' +
      clock(m.t) +
      ' · ' +
      (m.photoGps
        ? '<a target="_blank" rel="noopener noreferrer" href="' +
          mapsLink(m.photoGps) +
          '">' +
          coords(m.photoGps) +
          ' ↗</a>'
        : 'Sans GPS') +
      '</p>' +
      (!live ? '<button class="primary" id="listen">Écouter ce passage</button>' : '') +
      '<button id="jpg">Télécharger la photo</button>',
  );
  $('content').querySelector('img').src = imgUrl;
  dlg.addEventListener('close', () => URL.revokeObjectURL(imgUrl), { once: true });
  if ($('listen'))
    $('listen').onclick = () => {
      dlg.close();
      jump(m.t, true);
    };
  $('jpg').onclick = () => download(m.photo, photoName(m, i));
}
$('photoLive').onclick = async () => {
  const session = live;
  if (!session || session.ending || session.savingPhoto) return;
  modal(
    'Photo du cours',
    '<video autoplay muted playsinline class="preview" id="camera"></video><p id="status">Ouverture de la caméra… Le micro reste actif.</p><button class="primary" id="shoot" disabled>Prendre la photo</button>',
  );
  const video = $('camera');
  let stream;
  const release = () => stream?.getTracks().forEach((t) => t.stop());
  dlg.addEventListener('close', release, { once: true });
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 } },
      audio: false,
    });
    if (!dlg.open || video !== $('camera') || session !== live || session.ending) return release();
    video.onloadeddata = () => {
      if ($('camera') !== video) return;
      $('shoot').disabled = false;
      $('status').textContent = 'Le micro reste actif. La photo sera liée à ce passage.';
    };
    video.srcObject = stream;
    await video.play();
    if (!dlg.open || video !== $('camera')) return release();
    action('shoot', async () => {
      if (session !== live || session.ending || !video.videoWidth) return;
      const t = elapsed(),
        fix = recentFix(S.pts, t),
        p = fix?.[3] === session.seg ? fix.slice(0, 2) : null;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);
      session.savingPhoto = (async () => {
        const image = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
        if (!image) throw Error('Photo indisponible. Réessaie.');
        const photo = await jpegWithGps(image, p, S.start + t * 1000);
        S.marks.push({
          t,
          photo,
          photoGps: p,
          title: 'Photo · ' + clock(t),
          desc: p ? nearby(p) + ' · ±' + fix[4] + ' m' : 'Photo sans GPS récent',
        });
        drawMarks();
        if (dlg.open && video === $('camera')) dlg.close();
        say(p ? 'Photo liée au son et au GPS' : 'Photo liée au son · GPS absent ou trop ancien');
        await checkpoint();
      })();
      try {
        await session.savingPhoto;
      } finally {
        session.savingPhoto = null;
      }
    });
  } catch {
    release();
    if (dlg.open && video === $('camera'))
      $('status').textContent = 'Caméra indisponible. Vérifie son autorisation. Le micro reste actif.';
  }
};
$('pinLive').onclick = () => {
  if (!live) return;
  let t = elapsed(),
    p = S.pts.at(-1);
  S.marks.push({ t, title: 'Repère ' + clock(t), desc: p && t - p[2] < 8 ? nearby(p) : '' });
  drawMarks();
  say('Repère ajouté · ' + clock(t));
};
$('stop').onclick = () => {
  if (live?.rec.state === 'recording') {
    live.ending = true;
    $('stop').disabled = true;
    live.rec.stop();
  }
};
demo();
recovery();
