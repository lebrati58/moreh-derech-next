// Robot de contrôle des calques de la carte : קברים, מוזיאונים, רחצה, עגלות קפה.
// Il relit les fichiers produits par les robots de données et vérifie, sans rien modifier :
//   1. la forme (ids uniques, coordonnées dans la zone, pas à Gaza, noms en hébreu : jamais deux langues sur un écran) ;
//   2. la couverture : nombre de lieux par région (Golan, Nord, Centre, Jérusalem, Judée-Samarie, Sud) contre des planchers ;
//   3. les « sentinelles » : des lieux connus qui doivent toujours être là (tools/audit-rules.json) ;
//   4. la régression : rien ne disparaît en masse par rapport à la version précédente (git) ;
//   5. la cohérence : hiloulot saisies à la main toutes présentes, dates hébraïques recalculées, horaires bien formés…
// Erreur = le robot de données ne publie pas ; avertissement = à relire. Rapport en Markdown.
// Usage : node tools/audit-map.mjs [--layer=graves|museums|swim|coffee|memorials|antiq|rain] [--base=<réf git>] [--out=rapport.md]
// Le calque 💧 « לאן זורם הגשם » (rain) n'est pas une liste de lieux mais un modèle calculé : il a son propre contrôle, auditRain.
import { readFileSync, existsSync, appendFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { HE, inBox, inGaza, region, REGIONS, eastOfBorder, distM, sameSkel } from './geo-zone.mjs';
import { gzipSync } from 'node:zlib';
import { openRain, dropAt, cellAt, centerOf, cellKm, MED, DEAD, RED, OUT } from '../public/rain/rain-core.js';

const ROOT = new URL('../', import.meta.url);
export const LAYERS = {
  graves: { file: 'public/graves/graves.json', he: 'קברים', dupM: 300, dupError: true, generic: /^(קבר|קבר שייח|קבר שיח|מערת קבורה|קברים|מקאם)$/ },
  museums: { file: 'public/museums/museums.json', he: 'מוזיאונים', dupM: 300, dupError: true, generic: /^(מוזיאון|המוזיאון)$/ },
  swim: { file: 'public/swim/swim.json', he: 'רחצה', dupM: 300, dupError: false, generic: /^(בריכה|בריכת שחייה|בריכת השחייה|חוף|מעיין|בריכת שחיה)$/ },
  coffee: { file: 'public/coffee/coffee.json', he: 'עגלות קפה', dupM: 100, dupError: false, generic: /^(עגלת קפה|קיוסק)$/ },
  views: { file: 'public/views/views.json', he: 'תצפיות', dupM: 150, dupError: false, generic: /^(תצפית|נקודת תצפית|מצפה|מצפור|נקודת תצפית נוף)$/ },
  worship: { file: 'public/worship/worship.json', he: 'בתי תפילה', dupM: 100, dupError: false, generic: /^(בית ה?כנסת|ה?כנסייה|ה?מסגד|ה?מנזר|בית כנסת עתיק|ח׳לווה|חלווה)$/ },
  memorials: { file: 'public/memorials/memorials.json', he: 'אנדרטאות', dupM: 100, dupError: true, generic: /^(ה?אנדרטה|גלעד|יד זיכרון|לוח זיכרון|אבן זיכרון|פסל)$/ },
  antiq: { file: 'public/antiq/antiq.json', he: 'עתיקות', dupM: 150, dupError: true, generic: /^(אתר ארכיאולוגי|אתר עתיקות|חורבה|חורבות|בור מים|גת|מערה|דולמן|שרידים)$/ },
};
export const RULES = JSON.parse(readFileSync(new URL('tools/audit-rules.json', ROOT), 'utf8'));
export const NOTES = JSON.parse(readFileSync(new URL('tools/fiche-notes.json', ROOT), 'utf8'));
const AR = /[؀-ۿ]/, LAT = /[A-Za-z]/g;
const nk = v => String(v || '').replace(/[֑-ׇ‎‏]/g, '').replace(/[.,;:'"׳״()\-־–—]/g, ' ').replace(/\s+/g, ' ').trim();
const nameOf = p => p?.n?.he || p?.n?.name || p?.n?.en || p?.n?.ar || '?';
const HM = ['tishrei', 'cheshvan', 'kislev', 'tevet', 'shevat', 'adar', 'adar1', 'adar2', 'nisan', 'iyar', 'sivan', 'tamuz', 'av', 'elul'];
const HMK = [[/^adar ?(ii|2)/i, 'adar2'], [/^adar ?(i|1)\b/i, 'adar1'], [/^adar/i, 'adar'], [/^t[ie]?shr/i, 'tishrei'], [/^c?hesh?v/i, 'cheshvan'], [/^kisl/i, 'kislev'], [/^tev/i, 'tevet'], [/^she?vat/i, 'shevat'], [/^nis/i, 'nisan'], [/^iy/i, 'iyar'], [/^siv/i, 'sivan'], [/^tamm?uz/i, 'tamuz'], [/^av/i, 'av'], [/^elul/i, 'elul']];
const HEB = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const hebDate = iso => { const ps = HEB.formatToParts(new Date(iso + 'T12:00:00Z')); const d = +ps.find(x => x.type === 'day').value, mn = ps.find(x => x.type === 'month').value; return { d, m: (HMK.find(([r]) => r.test(mn)) || [])[1] }; };
const readJson = rel => JSON.parse(readFileSync(new URL(rel, ROOT), 'utf8'));
export const readBase = (ref, rel) => { try { return JSON.parse(execFileSync('git', ['show', ref + ':' + rel], { cwd: fileURLToPath(ROOT), maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }).toString()); } catch { return null; } };
const regionCounts = places => { const c = Object.fromEntries(Object.keys(REGIONS).map(k => [k, 0])); for (const p of places) c[region(p.lat, p.lon)]++; return c; };

// ---------- contrôle d'un calque ----------
// data : contenu du fichier ; base : version précédente (ou null) ; tables : fichiers saisis à la main (graves seulement)
export function auditLayer(layer, data, { base = null, rules = RULES[layer] || {}, tables = null, notes = NOTES } = {}) {
  const L = LAYERS[layer], E = [], W = [], err = (c, m) => E.push({ c, m }), warn = (c, m) => W.push({ c, m });
  const places = Array.isArray(data?.places) ? data.places : null;
  if (!places) { err('forme', 'fichier illisible ou sans liste « places »'); return { layer, errors: E, warnings: W, stats: { total: 0, regions: {} }, diff: null }; }
  if (!/OpenStreetMap/.test(data.license || '')) err('forme', 'licence OpenStreetMap absente');
  // 1. forme
  const ids = new Set();
  for (const p of places) {
    const tag = `${nameOf(p)} [${p.id}]`;
    if (!p.id || ids.has(p.id)) err('id', 'id absent ou en double : ' + tag); ids.add(p.id);
    if (!HE.test(p.n?.he || '')) err('langue', 'pas de nom en hébreu : ' + tag);
    else if (AR.test(p.n.he)) err('langue', 'lettres arabes dans le nom hébreu : ' + tag);
    if (!inBox(p.lat, p.lon)) err('zone', 'coordonnées hors du cadre : ' + tag);
    else if (inGaza(p.lat, p.lon)) err('zone', 'dans la bande de Gaza : ' + tag);
    else if (eastOfBorder(p.lat, p.lon)) warn('zone', 'à l’est du Jourdain ? à vérifier : ' + tag + ' ' + p.lat + ',' + p.lon);
    for (const [f, v] of [['city', p.city], ['at', p.at], ['bio.d', p.bio?.d]]) if (v && (AR.test(v) || !HE.test(v))) warn('langue', `champ affiché « ${f} » pas en hébreu : ${v} — ${tag}`);
    if (p.bio?.x) { const lat = (p.bio.x.match(LAT) || []).length; if (!HE.test(p.bio.x) || lat > p.bio.x.length * 0.3) warn('langue', 'extrait « מי היה » en grande partie non hébreu : ' + tag); }
    if (p.web && !/^https?:\/\/[^\s]+$/.test(p.web)) err('forme', 'adresse web invalide : ' + tag);
    // fiche de guide : faits OSM (f), Wikipédia / Wikidata (wk), note saisie à la main (note)
    if (p.f) { for (const k of ['op', 'addr', 'desc']) if (p.f[k] && (!HE.test(p.f[k]) || AR.test(p.f[k]))) err('langue', `fait « ${k} » pas en hébreu : ${tag}`); if (p.f.ele != null && !(p.f.ele > -450 && p.f.ele < 2900)) err('fiche', 'altitude impossible : ' + tag); if (p.f.year != null && !(p.f.year > -4000 && p.f.year <= new Date().getFullYear())) err('fiche', 'année impossible : ' + tag); if (p.f.charge != null && !(p.f.charge > 0 && p.f.charge < 1000)) err('fiche', 'prix impossible : ' + tag); }
    if (p.wk) { const w = p.wk;
      if (!['person', 'site'].includes(w.k)) err('fiche', 'fiche sans nature (personne / lieu) : ' + tag);
      if (w.x && (!HE.test(w.x) || w.x.length > 950)) err('fiche', 'texte de fiche trop long ou pas en hébreu : ' + tag);
      if (w.x && (w.x.match(LAT) || []).length > w.x.length * 0.3) warn('langue', 'texte de fiche en grande partie non hébreu : ' + tag);
      if (w.d && !HE.test(w.d)) err('langue', 'description de fiche pas en hébreu : ' + tag);
      if (w.img && !(/^https:\/\/upload\.wikimedia\.org\//.test(w.img.u || '') && w.img.n)) err('fiche', 'photo sans source Wikimedia : ' + tag);
      for (const x of w.f || []) if (!Array.isArray(x) || x.length !== 2 || !HE.test(x[0]) || !/[א-ת\d]/.test(x[1]) || AR.test(x[1]) || /[A-Za-z]{3,}/.test(x[1])) err('langue', 'fait de fiche pas en hébreu : ' + JSON.stringify(x) + ' — ' + tag);
      if ((w.x || w.img) && !w.t) err('fiche', 'texte ou photo sans article source : ' + tag); }
    if (p.note) { for (const k of ['temp', 'best', 'tip', 'src']) if (p.note[k] && !HE.test(p.note[k])) err('langue', `note « ${k} » pas en hébreu : ${tag}`); if (!p.note.src) err('fiche', 'note de guide sans source : ' + tag); }
    if (p.phone && !/^\+?\d{7,15}$/.test(p.phone.tel || '')) err('forme', 'téléphone invalide : ' + tag);
  }
  // 2. doublons : même nom à quelques centaines de mètres
  const byName = new Map();
  for (const p of places) { const k = nk(p.n?.he); if (!k || L.generic.test(k)) continue; (byName.get(k) || byName.set(k, []).get(k)).push(p); }
  for (const [k, g] of byName) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (distM(g[i], g[j]) < L.dupM) (L.dupError ? err : warn)('doublon', `« ${k} » deux fois à ${Math.round(distM(g[i], g[j]))} m : ${g[i].id} et ${g[j].id}`);
  // 3. couverture
  const regions = regionCounts(places);
  if (rules.minTotal && places.length < rules.minTotal) err('couverture', `${places.length} lieux, plancher ${rules.minTotal}`);
  for (const [r, min] of Object.entries(rules.minRegion || {})) if (regions[r] < min) err('couverture', `${REGIONS[r]} : ${regions[r]} lieux, plancher ${min}`);
  // 4. sentinelles
  for (const s of rules.sentinels || []) {
    const rx = new RegExp(s.rx), hit = places.find(p => rx.test(p.n?.he || '') && distM(p, s) <= (s.km || 2) * 1000 && (!s.t || p.t === s.t));
    if (!hit) (s.warn ? warn : err)('sentinelle', `lieu attendu absent : ${s.name} (${region(s.lat, s.lon)})`);
  }
  for (const s of rules.minType || []) { const n = places.filter(p => p.t === s.t && (!s.region || region(p.lat, p.lon) === s.region)).length; if (n < s.min) err('couverture', `type ${s.t}${s.region ? ' en ' + REGIONS[s.region] : ''} : ${n}, plancher ${s.min}`); }
  // 5. régression contre la version précédente
  let diff = null;
  if (base?.places?.length) {
    const B = base.places, bIds = new Map(B.map(p => [p.id, p]));
    const same = (a, list) => list.some(b => b.id === a.id || (nk(b.n?.he) && nk(b.n?.he) === nk(a.n?.he) && distM(a, b) < 800));
    const alts = new Set(places.flatMap(p => p.alt || [])); // ids fusionnés dans une autre tombe : pas des retraits
    const removed = B.filter(p => !ids.has(p.id) && !alts.has(p.id) && !same(p, places)), added = places.filter(p => !bIds.has(p.id) && !same(p, B));
    const bReg = regionCounts(B);
    diff = { before: B.length, after: places.length, removed: removed.map(p => `${nameOf(p)} [${p.id}] (${region(p.lat, p.lon)})`), added: added.map(p => `${nameOf(p)} [${p.id}] (${region(p.lat, p.lon)})`), regionsBefore: bReg };
    const maxDrop = rules.maxDrop ?? 0.05;
    if (places.length < B.length * (1 - maxDrop)) err('régression', `total ${B.length} → ${places.length} (baisse de plus de ${Math.round(maxDrop * 100)} %)`);
    // une région qui perd plus de 15 % ET au moins 5 lieux : refus (quelques retraits isolés sont seulement listés « à relire »)
    for (const r of Object.keys(REGIONS)) if (bReg[r] >= 8 && regions[r] < bReg[r] * 0.85 && bReg[r] - regions[r] >= 5) err('régression', `${REGIONS[r]} : ${bReg[r]} → ${regions[r]} (baisse de plus de 15 %)`);
    const maxRemoved = rules.maxRemoved ?? Math.max(10, Math.round(B.length * 0.04));
    if (removed.length > maxRemoved) err('régression', `${removed.length} lieux retirés d’un coup (seuil ${maxRemoved}) — relire la liste`);
    // les compléments (fiches, horaires, hiloulot) ne doivent pas fondre : un robot annexe en panne ne vide pas les fiches
    for (const [k, label] of [['wk', 'fiches Wikipédia'], ['bio', 'fiches « מי היה »'], ['oh', 'horaires'], ['h', 'dates hébraïques'], ['f', 'faits OpenStreetMap']]) { const b = B.filter(p => p[k]).length, n = places.filter(p => p[k]).length; if (b >= 10 && n < b * 0.7) err('régression', `${label} : ${b} → ${n} (baisse de plus de 30 %)`); }
    if (removed.length > maxRemoved) {} else if (removed.length) warn('régression', `${removed.length} lieu(x) retiré(s) : ` + diff.removed.slice(0, 12).join(' ; ') + (removed.length > 12 ? ' …' : ''));
  }
  // 6. contrôles propres à chaque calque
  if (layer === 'graves') auditGraves(places, tables, err, warn);
  if (layer === 'museums') auditMuseums(places, err, warn);
  if (layer === 'swim') auditSwim(places, data, err, warn);
  if (layer === 'memorials') auditMemorials(places, data, err, warn);
  if (layer === 'antiq') auditAntiq(places, data, err, warn);
  const stats = { total: places.length, regions, 'fiche Wikipédia': places.filter(p => p.wk?.x).length, photo: places.filter(p => p.wk?.img).length, 'faits (OSM ou Wikidata)': places.filter(p => p.f || p.wk?.f).length };
  { const T = notes?.[layer] || {}; for (const id of Object.keys(T)) if (!places.some(p => (p.id === id || (p.alt || []).includes(id)) && p.note)) err('fiche', 'note de guide saisie à la main absente de la carte : ' + id + ' (' + T[id].name + ')'); }
  if (layer === 'graves') Object.assign(stats, { juives: places.filter(p => p.rel === 'jewish').length, dates: places.filter(p => p.h).length, fiches: places.filter(p => p.bio).length, 'emplacement approché': places.filter(p => p.approx).length });
  if (layer === 'museums') Object.assign(stats, { horaires: places.filter(p => p.oh).length, téléphone: places.filter(p => p.phone).length, site: places.filter(p => p.web).length });
  if (layer === 'antiq') Object.assign(stats, { 'avec période': places.filter(p => p.per).length, 'avec article ou fiche': places.filter(p => p.wk).length, 'nature d’après le nom': places.filter(p => p.tn).length });
  if (layer === 'memorials') Object.assign(stats, { 'avec inscription': places.filter(p => p.ins).length, 'avec article ou fiche': places.filter(p => p.wk).length, 'thème d’après le nom': places.filter(p => p.tn).length });
  if (layer === 'swim') Object.assign(stats, { sources: places.filter(p => p.t === 'spring').length, 'baignade confirmée': places.filter(p => p.bath === 1).length, 'avec מציל': places.filter(p => p.guard === 1).length });
  return { layer, errors: E, warnings: W, stats, diff };
}

function auditGraves(places, tables, err, warn) {
  const RELS = ['jewish', 'muslim', 'christian', 'druze', 'bahai', 'samaritan', 'other', 'unknown'];
  for (const p of places) {
    const tag = `${nameOf(p)} [${p.id}]`;
    if (!RELS.includes(p.rel)) err('religion', 'religion inconnue « ' + p.rel + ' » : ' + tag);
    if (p.rel !== 'unknown' && !['tag', 'name', 'wikidata', 'wikipedia', 'check'].includes(p.relBy)) err('religion', 'origine de la religion absente : ' + tag);
    if (p.h) {
      if (p.rel !== 'jewish') err('hiloula', 'date hébraïque sur une tombe non juive : ' + tag);
      if (!Number.isInteger(p.h.d) || p.h.d < 1 || p.h.d > 30 || !HM.includes(p.h.m) || !['h', 'y'].includes(p.h.k) || !/^[א-ת׳״]+ ב[א-ת]/.test(p.h.he || '')) err('hiloula', 'date mal formée : ' + tag);
      // date calculée par le robot : on la recalcule à partir de la date civile du décès
      if (p.h.auto) { if (!/^\d{4}-\d\d-\d\d$/.test(p.died || '')) err('hiloula', 'date calculée sans date de décès : ' + tag); else { const hd = hebDate(p.died); if (hd.d !== p.h.d || hd.m !== p.h.m) err('hiloula', `date calculée fausse (${p.died} → ${hd.d} ${hd.m}, fichier ${p.h.d} ${p.h.m}) : ${tag}`); } }
    }
    if (p.bio) { if (!p.bio.t || !['person', 'site'].includes(p.bio.k) || !(p.bio.d || p.bio.x)) err('fiche', 'fiche « מי היה » mal formée : ' + tag); if (p.rel !== 'jewish') err('fiche', 'fiche sur une tombe non juive : ' + tag); if ((p.bio.x || '').length > 430) err('fiche', 'extrait trop long : ' + tag); }
    if (p.great && !p.who) err('forme', 'personnalité sans élément Wikidata : ' + tag);
  }
  // deux tombes à moins de 60 m dont les noms sont deux orthographes du même nom : peut-être la même (à relire, non bloquant)
  const real = places.filter(p => !p.great);
  for (let i = 0; i < real.length; i++) for (let j = i + 1; j < real.length; j++) if (distM(real[i], real[j]) < 60 && nk(real[i].n.he) !== nk(real[j].n.he) && sameSkel(real[i].n.he, real[j].n.he)) warn('proches', `même tombe sous deux noms ? à ${Math.round(distM(real[i], real[j]))} m : ${nameOf(real[i])} [${real[i].id}] / ${nameOf(real[j])} [${real[j].id}]`);
  if (!tables) return;
  const keysOf = p => [p.id, p.wd && 'q' + p.wd.slice(1), p.who && 'q' + p.who.slice(1), ...(p.alt || [])].filter(Boolean);
  const find = k => places.find(p => keysOf(p).includes(k));
  // toute hiloula saisie à la main doit être sur la carte, avec exactement la date saisie
  for (const [k, h] of Object.entries(tables.hiloula || {})) { const p = find(k); if (!p) err('hiloula', 'hiloula saisie à la main sans tombe sur la carte : ' + k); else if (!p.h || p.h.d !== h.d || p.h.m !== h.m || p.h.k !== h.k) err('hiloula', `date différente de la table (${h.d} ${h.m}) : ${nameOf(p)} [${p.id}]`); }
  for (const [name, T] of [['religion', tables.religion], ['noms', tables.names]]) { const lost = Object.keys(T || {}).filter(k => !find(k)); if (lost.length) warn('tables', `table « ${name} » : ${lost.length} entrée(s) sans tombe (${lost.slice(0, 8).join(' ')}${lost.length > 8 ? ' …' : ''})`); }
  // la même date traditionnelle pour deux tombes du même tsadik est normale ; deux hiloulot différentes au même endroit ne l'est pas
  const hs = places.filter(p => p.h && !p.h.auto);
  for (let i = 0; i < hs.length; i++) for (let j = i + 1; j < hs.length; j++) if (nk(hs[i].n.he) === nk(hs[j].n.he) && (hs[i].h.d !== hs[j].h.d || hs[i].h.m !== hs[j].h.m)) warn('hiloula', `même nom, deux dates : ${nameOf(hs[i])} (${hs[i].h.he} / ${hs[j].h.he})`);
}

function auditMuseums(places, err, warn) {
  const TYPES = ['history', 'archaeology', 'art', 'military', 'holocaust', 'science', 'nature', 'children', 'transport', 'religion', 'other'];
  for (const p of places) {
    const tag = `${nameOf(p)} [${p.id}]`;
    if (!TYPES.includes(p.t)) err('type', 'type inconnu « ' + p.t + ' » : ' + tag);
    if (p.t !== 'other' && !['tag', 'name', 'wikidata'].includes(p.tBy)) err('type', 'origine du type absente : ' + tag);
    if (p.oh) {
      const D = p.oh.days;
      if (!Array.isArray(D) || D.length !== 7) { err('horaires', 'horaires sans 7 jours : ' + tag); continue; }
      let open = 0;
      for (const iv of D) { let last = '';
        for (const x of iv) { if (!Array.isArray(x) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(x[0]) || !/^(([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(x[1]) || x[0] >= x[1]) { err('horaires', 'plage horaire invalide ' + JSON.stringify(x) + ' : ' + tag); continue; }
          if (x[0] < last) err('horaires', 'plages qui se chevauchent : ' + tag); last = x[1]; open++; } }
      if (!open) warn('horaires', 'fermé les 7 jours ? à vérifier : ' + tag);
      if (p.ohBy === 'web' && (!/^https?:\/\//.test(p.ohUrl || '') || !/^\d{4}-\d\d-\d\d$/.test(p.ohDate || ''))) err('horaires', 'horaires lus sur le site sans lien ni date : ' + tag);
      // un musée ouvert avant 6 h, ou plus de 16 h d'affilée, est presque toujours une erreur de lecture
      if (D.some(iv => iv.some(x => x[0] < '06:00' || (+x[1].slice(0, 2) - +x[0].slice(0, 2)) > 16)) && !D.every(iv => iv.length === 1 && iv[0][0] === '00:00')) warn('horaires', 'horaires inhabituels, à vérifier : ' + tag);
    }
  }
}

export const ANTIQ_TYPES = ['tell', 'ruin', 'city', 'fort', 'worship', 'tomb', 'cave', 'water', 'install', 'road', 'other'];
function auditAntiq(places, data, err, warn) {
  const c = {};
  for (const p of places) { const tag = `${nameOf(p)} [${p.id}]`;
    if (!ANTIQ_TYPES.includes(p.t)) err('type', 'type inconnu « ' + p.t + ' » : ' + tag); c[p.t] = (c[p.t] || 0) + 1;
    if (!/^[nwrq]\d+$/.test(p.id)) err('id', 'identifiant inattendu : ' + tag);
    if (p.per != null && (!Array.isArray(p.per) || !p.per.length || p.per.some(x => typeof x !== 'string' || !HE.test(x) || AR.test(x) || x.length > 40))) err('fiche', 'période invalide ou pas en hébreu : ' + tag);
    if (p.fd != null && (!Array.isArray(p.fd) || !p.fd.length || p.fd.length > 12 || p.fd.some(x => !x || typeof x.he !== 'string' || !HE.test(x.he) || AR.test(x.he) || /[A-Za-z]{2,}/.test(x.he) || x.he.length > 80 || ['k', 'm', 'd'].some(f => x[f] != null && (typeof x[f] !== 'string' || /[A-Za-z]{2,}/.test(x[f])))))) err('fiche', 'liste de ממצאים invalide : ' + tag);
    if (p.wk?.by && p.wk.by !== 'name') err('fiche', 'origine de fiche inconnue : ' + tag);
    if (eastOfBorder(p.lat, p.lon)) err('zone', 'à l’est de la frontière (Jordanie) : ' + tag + ' ' + p.lat + ',' + p.lon);
    if (/[A-Za-z]{3,}/.test(p.n.he)) warn('langue', 'lettres latines dans le nom : ' + tag); }
  for (const [k, n] of Object.entries(data.counts || {})) if (c[k] !== n) err('forme', `compteur « ${k} » : ${n} annoncé, ${c[k] || 0} dans la liste`);
  for (const k of Object.keys(c)) if (!(k in (data.counts || {}))) err('forme', 'compteur absent pour le type ' + k);
}
export const MEMORIAL_TYPES = ['war', 'shoah', 'terror', 'statue', 'stone', 'plaque', 'monument', 'other'];
function auditMemorials(places, data, err, warn) {
  const c = {};
  for (const p of places) { const tag = `${nameOf(p)} [${p.id}]`;
    if (!MEMORIAL_TYPES.includes(p.t)) err('type', 'type inconnu « ' + p.t + ' » : ' + tag); c[p.t] = (c[p.t] || 0) + 1;
    if (!/^[nwrq]\d+$/.test(p.id)) err('id', 'identifiant inattendu : ' + tag);
    if (p.ins != null && (typeof p.ins !== 'string' || !HE.test(p.ins) || AR.test(p.ins) || p.ins.length > 720)) err('fiche', 'inscription pas en hébreu ou trop longue : ' + tag);
    if (p.artist && (!HE.test(p.artist) || p.artist.length > 60)) err('langue', 'nom d’artiste pas en hébreu : ' + tag);
    if (p.sub && !/^Q\d+$/.test(p.sub)) err('forme', 'sujet Wikidata invalide : ' + tag);
    if (p.wk?.by && !['name', 'subject'].includes(p.wk.by)) err('fiche', 'origine de fiche inconnue : ' + tag);
    if (/[A-Za-z]{3,}/.test(p.n.he)) warn('langue', 'lettres latines dans le nom : ' + tag); }
  for (const [k, n] of Object.entries(data.counts || {})) if (c[k] !== n) err('forme', `compteur « ${k} » : ${n} annoncé, ${c[k] || 0} dans la liste`);
  for (const k of Object.keys(c)) if (!(k in (data.counts || {}))) err('forme', 'compteur absent pour le type ' + k);
}
function auditSwim(places, data, err, warn) {
  const TYPES = ['sea', 'kinneret', 'deadsea', 'spring', 'pool', 'other'];
  const c = {};
  for (const p of places) {
    const tag = `${nameOf(p)} [${p.id}]`; c[p.t] = (c[p.t] || 0) + 1;
    if (!TYPES.includes(p.t)) err('type', 'type inconnu « ' + p.t + ' » : ' + tag);
    if (p.t === 'spring' && ![0, 1].includes(p.bath)) err('forme', 'source sans indication de baignade : ' + tag);
    if (p.t === 'sea' && p.lon > 35.02 && p.lat > 29.7) err('type', 'classé « ים » loin de la mer : ' + tag);
    if (p.t === 'kinneret' && distM(p, { lat: 32.82, lon: 35.59 }) > 16000) err('type', 'classé « כנרת » loin du lac : ' + tag);
    if (p.t === 'deadsea' && (p.lat > 31.80 || p.lat < 30.9 || p.lon < 35.3)) err('type', 'classé « ים המלח » loin de la mer Morte : ' + tag);
    if (p.guard != null && ![0, 1].includes(p.guard)) err('forme', 'champ מציל invalide : ' + tag);
  }
  for (const [t, n] of Object.entries(data.counts || {})) if (c[t] !== n) err('forme', `compteur « ${t} » faux : ${n} annoncés, ${c[t] || 0} réels`);
}

// ---------- calque 💧 « לאן זורם הגשם » : un modèle calculé (relief + cours d'eau), pas une liste de lieux ----------
// Le contrôle relit le fichier avec le même module que la carte (public/rain/rain-core.js) et rejoue des gouttes connues :
// une goutte à תל אביב doit arriver à la Méditerranée, à עין גדי ou יריחו à la mer Morte, à אילת à la mer Rouge, et le כנרת doit passer par le ירדן.
export const RAIN_FILE = 'public/rain/rain.json';
const RAIN_END = { M: 'הים התיכון', D: 'ים המלח', R: 'ים סוף', X: 'sortie du cadre' };
export function auditRain(data, { base = null, rules = RULES.rain || {} } = {}) {
  const E = [], W = [], err = (c, m) => E.push({ c, m }), warn = (c, m) => W.push({ c, m }), out = stats => ({ layer: 'rain', errors: E, warnings: W, stats });
  if (!data || typeof data !== 'object') { err('forme', 'fichier illisible'); return out({}); }
  if (data.model !== 'computed' || data.verified !== false) err('forme', 'le fichier doit se dire « modèle calculé, non vérifié » (model: "computed", verified: false)');
  if (!/OpenStreetMap/.test(data.license || '') || !/ODbL/.test(data.license || '')) err('forme', 'licence OpenStreetMap (ODbL) absente');
  if (!(data.attribution || []).some(a => /U\.S\. Geological Survey/.test(a))) err('forme', 'attribution du relief (SRTM, U.S. Geological Survey) absente');
  if (!(data.sources || []).length || data.sources.some(x => !/^https:\/\//.test(x.url || ''))) err('forme', 'sources absentes ou sans adresse');
  if (!/^\d{4}-\d\d-\d\d$/.test(data.generated || '')) err('forme', 'date de calcul absente');
  let R; try { R = openRain(data); } catch (e) { err('forme', 'grille illisible : ' + e.message); return out({}); }
  const g = R.g, km = cellKm(g, g.rows >> 1);
  if (/[^0-7.MDRX]/.test(data.flow)) err('forme', 'caractère inattendu dans la grille des directions');
  if (!(km[0] > 0.15 && km[0] < 0.45 && km[1] > 0.15 && km[1] < 0.45)) err('forme', `taille de case inattendue : ${Math.round(km[0] * 1000)} × ${Math.round(km[1] * 1000)} m`);
  if (R.bad) err('écoulement', `${R.bad} case(s) dont le trajet tourne en rond ou se perd`);
  // zone : chaque case de la zone a une arrivée ; rien à Gaza ; rien hors du cadre du projet
  const key = { [MED]: 'M', [DEAD]: 'D', [RED]: 'R', [OUT]: 'X' }, km2 = { M: 0, D: 0, R: 0, X: 0 }; let zoneCells = 0, lost = 0, gaza = 0, outBox = 0;
  for (let r = 0; r < g.rows; r++) { const k = cellKm(g, r), a = k[0] * k[1]; for (let c = 0; c < g.cols; c++) { const i = r * g.cols + c; if (!R.zone[i]) continue; zoneCells++;
    const [la, lo] = centerOf(g, i); if (inGaza(la, lo)) gaza++; if (!inBox(la, lo)) outBox++;
    const l = key[R.label[i]]; if (!l) { lost++; continue; } km2[l] += a; } }
  const total = km2.M + km2.D + km2.R + km2.X;
  if (!zoneCells) err('zone', 'zone couverte vide');
  if (lost) err('écoulement', `${lost} case(s) de la zone sans arrivée`);
  if (gaza) err('zone', `${gaza} case(s) de la zone dans la bande de Gaza`);
  if (outBox) err('zone', `${outBox} case(s) de la zone hors du cadre du projet`);
  if (rules.km2 && (total < rules.km2[0] || total > rules.km2[1])) err('zone', `surface couverte ${Math.round(total)} km², attendu entre ${rules.km2[0]} et ${rules.km2[1]}`);
  for (const p of rules.inside || []) { const i = cellAt(g, p.lat, p.lon); if (i < 0 || !R.zone[i]) err('zone', `${p.name} devrait être dans la zone couverte`); }
  for (const p of rules.outside || []) { const i = cellAt(g, p.lat, p.lon); if (i >= 0 && R.zone[i]) err('zone', `${p.name} ne devrait pas être dans la zone couverte`); }
  for (const [k, min] of Object.entries(rules.minShare || {})) if (total && km2[k] / total < min) err('couverture', `${RAIN_END[k]} : ${(km2[k] / total * 100).toFixed(1)} % de la zone, plancher ${min * 100} %`);
  for (const [k, max] of Object.entries(rules.maxShare || {})) if (total && km2[k] / total > max) err('couverture', `${RAIN_END[k]} : ${(km2[k] / total * 100).toFixed(1)} % de la zone, plafond ${max * 100} %`);
  // sentinelles : des gouttes dont on connaît l'arrivée
  const drops = [];
  for (const s of rules.sentinels || []) {
    const d = dropAt(R, s.lat, s.lon);
    if (!d) { err('sentinelle', `${s.name} : hors de la zone couverte ou trajet perdu`); continue; }
    drops.push(`${s.name} → ${RAIN_END[d.end]} (${Math.round(d.km)} km${d.names.length ? ' ; ' + d.names.join(' ← ') : ''})`);
    if (d.end !== s.to) err('sentinelle', `${s.name} : la goutte arrive à « ${RAIN_END[d.end]} », attendu « ${RAIN_END[s.to]} »`);
    else if (s.via && !d.names.some(n => new RegExp(s.via).test(n))) err('sentinelle', `${s.name} : le trajet devrait passer par « ${s.via} » (noms trouvés : ${d.names.join(', ') || 'aucun'})`);
    if (s.maxKm && d.km > s.maxKm) warn('sentinelle', `${s.name} : trajet de ${Math.round(d.km)} km, plus long qu'attendu (${s.maxKm} km)`);
  }
  // נחלים : noms en hébreu seulement (la carte est en hébreu)
  const st = data.streams || [];
  for (const x of st) { if (!HE.test(x.n || '') || AR.test(x.n) || /[A-Za-z]/.test(x.n) || x.n.length > 60) err('langue', 'nom de נחל pas en hébreu : ' + JSON.stringify(x.n));
    if (!Array.isArray(x.r) || x.r.some(run => !Number.isInteger(run[0]) || run[0] < 0 || run[0] >= g.size || /[^0-7]/.test(run[1] || ''))) err('forme', 'tracé de נחל mal formé : ' + x.n); }
  if (new Set(st.map(x => x.n)).size !== st.length) err('forme', 'nom de נחל en double');
  if (rules.minStreams && st.length < rules.minStreams) err('couverture', `${st.length} נחלים nommés, plancher ${rules.minStreams}`);
  // ligne de partage des eaux
  let divKm = 0; for (const line of data.divide || []) for (let k = 1; k < line.length; k++) { const a = line[k - 1], b = line[k]; if (cellAt(g, b[0], b[1]) < 0 && !(b[0] >= g.s && b[0] <= g.n && b[1] >= g.w && b[1] <= g.e)) err('forme', 'ligne de partage hors de la grille'); divKm += distM({ lat: a[0], lon: a[1] }, { lat: b[0], lon: b[1] }) / 1000; }
  if (rules.minDivideKm && divKm < rules.minDivideKm) err('couverture', `ligne de partage des eaux : ${Math.round(divKm)} km, plancher ${rules.minDivideKm}`);
  // poids livré au téléphone
  const gz = Math.round(gzipSync(JSON.stringify(data)).length / 1024);
  if (rules.maxGzipKb && gz > rules.maxGzipKb) err('poids', `fichier trop lourd : ${gz} Ko compressé, plafond ${rules.maxGzipKb}`);
  // régression : la mer d'arrivée ne doit pas changer en masse d'une version à l'autre
  let changed = null;
  if (base?.flow && base?.grid) { try { const B = openRain(base);
    if (B.g.rows === g.rows && B.g.cols === g.cols && B.g.s === g.s && B.g.w === g.w) { let n = 0, both = 0; for (let i = 0; i < g.size; i++) if (R.zone[i] && B.zone[i]) { both++; if (R.label[i] !== B.label[i]) n++; }
      changed = both ? n / both : 0; if (changed > (rules.maxChange ?? 0.03)) err('régression', `${(changed * 100).toFixed(1)} % des cases changent de mer d'arrivée (seuil ${(rules.maxChange ?? 0.03) * 100} %)`); else if (changed > 0.005) warn('régression', `${(changed * 100).toFixed(1)} % des cases changent de mer d'arrivée`); }
    else warn('régression', 'grille différente de la version précédente : pas de comparaison'); } catch { warn('régression', 'version précédente illisible'); } }
  const pct = k => total ? (km2[k] / total * 100).toFixed(1) + ' %' : '?';
  return out({ 'surface couverte (km²)': Math.round(total), 'הים התיכון': pct('M'), 'ים המלח': pct('D'), 'ים סוף': pct('R'), 'sortie du cadre': pct('X'), 'נחלים nommés': st.length, 'ligne de partage (km)': Math.round(divKm), 'poids compressé (Ko)': gz,
    'case (m)': `${Math.round(km[0] * 1000)} × ${Math.round(km[1] * 1000)}`, ...(changed != null ? { 'cases changées': (changed * 100).toFixed(2) + ' %' } : {}), drops });
}
export function reportRain(x) {
  const L = ['', '### 💧 לאן זורם הגשם (modèle calculé)', '', Object.entries(x.stats).filter(([k]) => k !== 'drops').map(([k, v]) => `${k} : ${v}`).join(' · ')];
  if (x.stats.drops?.length) L.push('', '**Gouttes de contrôle**', '', ...x.stats.drops.map(d => '- ' + d));
  L.push('', x.errors.length ? '**❌ Erreurs**' : '✅ aucun défaut', '', ...x.errors.slice(0, 60).map(e => `- [${e.c}] ${e.m}`));
  if (x.warnings.length) L.push('', '**⚠️ À relire**', '', ...x.warnings.slice(0, 40).map(e => `- [${e.c}] ${e.m}`));
  return L.join('\n') + '\n';
}
// null = pas encore construit (seulement quand on ne demande pas ce calque en particulier)
export function auditRainFile({ base = null, required = false } = {}) {
  if (!existsSync(new URL(RAIN_FILE, ROOT))) return required ? { layer: 'rain', errors: [{ c: 'forme', m: 'fichier absent : ' + RAIN_FILE }], warnings: [], stats: {} } : null;
  return auditRain(readJson(RAIN_FILE), { base: base ? readBase(base, RAIN_FILE) : null });
}

// ---------- rapport ----------
export function report(results) {
  const R = Object.keys(REGIONS), L = [];
  L.push('## 🔎 Contrôle des calques de la carte', '');
  L.push('| Calque | Total | ' + R.map(r => REGIONS[r].split(' ')[0]).join(' | ') + ' | Erreurs | À relire |', '|---|---|' + R.map(() => '---').join('|') + '|---|---|');
  for (const x of results) { const b = x.diff; L.push(`| ${LAYERS[x.layer].he} | ${x.stats.total}${b ? ` (avant ${b.before})` : ''} | ` + R.map(r => x.stats.regions[r] ?? 0).map((n, i) => b && b.regionsBefore[R[i]] !== n ? `${n} (${n - b.regionsBefore[R[i]] > 0 ? '+' : ''}${n - b.regionsBefore[R[i]]})` : n).join(' | ') + ` | ${x.errors.length ? '❌ ' + x.errors.length : '✅ 0'} | ${x.warnings.length} |`); }
  for (const x of results) {
    L.push('', `### ${LAYERS[x.layer].he}`, '', Object.entries(x.stats).filter(([k]) => !['total', 'regions'].includes(k)).map(([k, v]) => `${k} : ${v}`).join(' · '));
    if (x.diff) { if (x.diff.added.length) L.push('', `**Ajoutés (${x.diff.added.length})** : ` + x.diff.added.slice(0, 60).join(' ; ') + (x.diff.added.length > 60 ? ' …' : '')); if (x.diff.removed.length) L.push('', `**Retirés (${x.diff.removed.length})** : ` + x.diff.removed.slice(0, 60).join(' ; ') + (x.diff.removed.length > 60 ? ' …' : '')); }
    if (x.errors.length) L.push('', '**❌ Erreurs**', '', ...x.errors.slice(0, 60).map(e => `- [${e.c}] ${e.m}`), ...(x.errors.length > 60 ? [`- … et ${x.errors.length - 60} autres`] : []));
    if (x.warnings.length) L.push('', '**⚠️ À relire**', '', ...x.warnings.slice(0, 40).map(e => `- [${e.c}] ${e.m}`), ...(x.warnings.length > 40 ? [`- … et ${x.warnings.length - 40} autres`] : []));
  }
  return L.join('\n') + '\n';
}
export const gravesTables = () => { const t = f => { const j = readJson('tools/' + f); delete j._doc; return j; }; return { hiloula: t('graves-hiloula.json'), religion: t('graves-religion.json'), names: t('graves-names.json') }; };
export function auditAll({ layers = Object.keys(LAYERS), base = null } = {}) {
  return layers.map(k => { const f = LAYERS[k].file; if (!existsSync(new URL(f, ROOT))) return { layer: k, errors: [{ c: 'forme', m: 'fichier absent : ' + f }], warnings: [], stats: { total: 0, regions: {} }, diff: null };
    return auditLayer(k, readJson(f), { base: base ? readBase(base, f) : null, tables: k === 'graves' ? gravesTables() : null }); });
}

// ---------- site en ligne : ce qui est publié est-il bien ce qui est dans le dépôt ? ----------
export async function auditLive(baseUrl, { tries = 4, wait = 60000 } = {}) {
  const { createHash } = await import('node:crypto');
  const sha = b => createHash('sha256').update(b).digest('hex').slice(0, 12);
  const files = [...Object.values(LAYERS).map(l => l.file.replace(/^public\//, '')), ...(existsSync(new URL(RAIN_FILE, ROOT)) ? ['rain/rain.json', 'rain/rain-core.js'] : []), 'map.html', 'sw.js'];
  let bad = [];
  for (let t = 0; t < tries; t++) {
    bad = [];
    for (const f of files) {
      const local = readFileSync(new URL('public/' + f, ROOT));
      try { const r = await fetch(baseUrl.replace(/\/?$/, '/') + f + '?audit=' + Date.now(), { headers: { 'Cache-Control': 'no-cache' } }); if (!r.ok) { bad.push(`${f} : HTTP ${r.status}`); continue; } const live = Buffer.from(await r.arrayBuffer()); if (sha(live) !== sha(local)) bad.push(`${f} : le site en ligne n'a pas la dernière version (${live.length} octets en ligne, ${local.length} dans le dépôt)`); }
      catch (e) { bad.push(`${f} : ${e.message}`); }
    }
    if (!bad.length) break;
    if (t < tries - 1) await new Promise(r => setTimeout(r, wait));
  }
  return { files, bad };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const arg = k => (process.argv.find(a => a.startsWith('--' + k + '=')) || '').split('=').slice(1).join('=') || null;
  if (process.argv.includes('--weather')) {
    const q = 'latitude=32.08&longitude=34.76&timezone=Asia%2FJerusalem', bad = [];
    const get = async u => { try { const r = await fetch(u, { signal: AbortSignal.timeout(30000) }); return r.ok ? await r.json() : { _http: r.status }; } catch (e) { return { _err: e.message }; } };
    const w = await get('https://api.open-meteo.com/v1/forecast?' + q + '&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&forecast_days=3');
    const m = await get('https://marine-api.open-meteo.com/v1/marine?' + q + '&current=sea_surface_temperature,wave_height');
    if (typeof w?.current?.temperature_2m !== 'number' || !Array.isArray(w?.daily?.temperature_2m_max) || !w?.daily?.sunset?.[0]) bad.push('prévision : ' + JSON.stringify(w).slice(0, 200));
    if (typeof m?.current?.sea_surface_temperature !== 'number') bad.push('mer : ' + JSON.stringify(m).slice(0, 200));
    for (const b of bad) console.log('❌ météo — ' + b);
    console.log(bad.length ? '❌ météo : le service ne répond pas comme la carte l’attend' : `✅ météo : Tel Aviv ${w.current.temperature_2m}° ; mer ${m.current.sea_surface_temperature}° ; coucher du soleil ${w.daily.sunset[0].slice(11, 16)}`);
    process.exit(bad.length ? 1 : 0);
  }
  if (arg('live')) {
    const { files, bad } = await auditLive(arg('live'));
    for (const b of bad) console.log('❌ ' + b);
    console.log(bad.length ? `❌ site en ligne : ${bad.length} fichier(s) pas à jour` : `✅ site en ligne à jour (${files.length} fichiers comparés)`);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\n### Site en ligne\n\n${bad.length ? bad.map(b => '- ❌ ' + b).join('\n') : '✅ à jour'}\n`);
    if (process.argv.includes('--live-only')) process.exit(bad.length ? 1 : 0);
  }
  const layer = arg('layer'), results = layer === 'rain' ? [] : auditAll({ layers: layer ? [layer] : undefined, base: arg('base') });
  const rain = !layer || layer === 'rain' ? auditRainFile({ base: arg('base'), required: layer === 'rain' }) : null;
  const md = (results.length ? report(results) : '') + (rain ? reportRain(rain) : '');
  if (rain) results.push(rain);
  console.log(md);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  if (arg('out')) writeFileSync(arg('out'), md);
  for (const x of results) for (const e of x.errors.slice(0, 10)) console.log(`::error title=contrôle ${x.layer}::[${e.c}] ${e.m}`);
  const nE = results.reduce((s, x) => s + x.errors.length, 0);
  console.log(nE ? `❌ ${nE} erreur(s)` : '✅ aucun défaut bloquant');
  process.exit(nE ? 1 : 0);
}
