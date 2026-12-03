// Contrôle des calques de la carte (קברים, מוזיאונים, רחצה, עגלות קפה) :
//   1. la zone (Israël + Judée-Samarie + Golan, sans Gaza) est bien calculée ;
//   2. les données en place passent le robot de contrôle sans aucune erreur ;
//   3. le robot de contrôle détecte bien chaque défaut qu'on lui présente (contrôle du contrôle).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { region, inGaza, inZone, zoneQuery, ZONES, eastOfBorder } from '../tools/geo-zone.mjs';
import { LAYERS, RULES, auditLayer, auditAll, gravesTables, report } from '../tools/audit-map.mjs';

const read = k => JSON.parse(readFileSync(new URL('../' + LAYERS[k].file, import.meta.url), 'utf8'));
const built = Object.keys(LAYERS).every(k => existsSync(new URL('../' + LAYERS[k].file, import.meta.url)));
const clone = o => JSON.parse(JSON.stringify(o));
const cats = r => r.errors.map(e => e.c);

test('zone : régions, Gaza et frontières', () => {
  for (const [name, lat, lon, exp] of [['חברון', 31.53, 35.10, 'yesha'], ['רמאללה', 31.90, 35.20, 'yesha'], ['שכם', 32.22, 35.26, 'yesha'], ['אריאל', 32.105, 35.17, 'yesha'], ['יריחו', 31.86, 35.46, 'yesha'], ['מעלה אדומים', 31.78, 35.30, 'yesha'], ['כפר עציון', 31.65, 35.12, 'yesha'], ["ג'נין", 32.46, 35.30, 'yesha'], ['קליה', 31.757, 35.503, 'yesha'], ['מודיעין עילית', 31.933, 35.043, 'yesha'],
    ['מודיעין', 31.898, 35.010, 'center'], ['כפר סבא', 32.18, 34.91, 'center'], ['עפולה', 32.61, 35.29, 'north'], ['בית שאן', 32.50, 35.50, 'north'], ['טירת צבי', 32.42, 35.53, 'north'], ['ערד', 31.26, 35.21, 'south'], ['עין גדי', 31.46, 35.39, 'south'], ['בית שמש', 31.75, 34.99, 'center'], ['אום אל-פחם', 32.52, 35.15, 'north'], ['מיתר', 31.325, 34.94, 'south'], ['קצרין', 32.99, 35.69, 'golan'], ['ירושלים', 31.778, 35.23, 'jerusalem'], ['תל אביב', 32.08, 34.78, 'center'], ['אילת', 29.55, 34.95, 'south']])
    assert.equal(region(lat, lon), exp, name);
  for (const [name, lat, lon, exp] of [['עזה', 31.50, 34.47, true], ['רפיח', 31.29, 34.25, true], ['ח׳אן יונס', 31.345, 34.303, true], ['שדרות', 31.525, 34.596, false], ['נחל עוז', 31.472, 34.497, false], ['כרם שלום', 31.228, 34.284, false], ['בארי', 31.424, 34.491, false], ['כפר עזה', 31.484, 34.534, false], ['נתיב העשרה', 31.572, 34.538, false], ['זיקים', 31.608, 34.52, false]])
    assert.equal(inGaza(lat, lon), exp, name);
  assert.ok(!inZone(31.50, 34.47) && inZone(31.53, 35.10) && !inZone(34, 35) && !inZone(null, null));
  assert.ok(eastOfBorder(31.95, 35.75) && !eastOfBorder(31.838, 35.539) && !eastOfBorder(32.683, 35.665), 'Amman à l’est, Qasr al-Yahud et Hamat Gader non');
  // chaque sélecteur est demandé dans les trois zones, et la Jordanie et le Liban sont retirés
  const q = zoneQuery(['nwr["tourism"="museum"]']);
  for (const part of ['nwr["tourism"="museum"](area.il);', `nwr["tourism"="museum"](${ZONES.yesha});`, `nwr["tourism"="museum"](${ZONES.golan});`, '"ISO3166-1"="JO"', '"ISO3166-1"="LB"', '(.all; - .ext;);']) assert.ok(q.includes(part), part);
  assert.ok(!/"PS"/.test(q), 'la zone OSM « PS » (qui contient Gaza et ne renvoie rien) n’est pas utilisée');
});

test('données en place : le robot de contrôle ne trouve aucune erreur', { skip: !built && 'calques pas encore construits' }, () => {
  const results = auditAll();
  const errs = results.flatMap(r => r.errors.map(e => `${r.layer} [${e.c}] ${e.m}`));
  assert.deepEqual(errs.slice(0, 15), [], errs.length + ' erreur(s)');
  // la Judée-Samarie est couverte : c'est le défaut qui avait échappé jusqu'au 2026-12-02
  const by = Object.fromEntries(results.map(r => [r.layer, r.stats.regions]));
  assert.ok(by.graves.yesha >= 20 && by.swim.yesha >= 100 && by.museums.yesha >= 8, JSON.stringify({ graves: by.graves.yesha, swim: by.swim.yesha, museums: by.museums.yesha }));
  for (const k of ['graves', 'museums', 'swim']) { assert.ok((RULES[k].sentinels || []).length >= 8, k + ' : sentinelles définies'); assert.ok(RULES[k].minRegion?.yesha > 0, k + ' : plancher Judée-Samarie défini'); }
  assert.match(report(results), /Judée-Samarie/);
});

test('le robot de contrôle détecte chaque défaut', { skip: !built && 'calques pas encore construits' }, () => {
  const G = read('graves'), M = read('museums'), S = read('swim'), T = gravesTables();
  const run = (k, d, extra = {}) => auditLayer(k, d, { tables: k === 'graves' ? T : null, ...extra });
  assert.deepEqual(cats(run('graves', G)), [], 'point de départ sans erreur');
  let d;
  // langue : nom arabe ou latin seul
  d = clone(G); d.places[0].n = { name: 'مقام النبي', ar: 'مقام النبي' }; assert.ok(cats(run('graves', d)).includes('langue'), 'nom sans hébreu');
  d = clone(M); d.places[0].n.he = 'Museum of Something'; assert.ok(cats(run('museums', d)).includes('langue'), 'nom latin');
  // zone : Gaza, hors cadre
  d = clone(G); Object.assign(d.places[0], { lat: 31.50, lon: 34.47 }); assert.ok(cats(run('graves', d)).includes('zone'), 'Gaza');
  d = clone(S); Object.assign(d.places[0], { lat: 34.0, lon: 36.5 }); assert.ok(cats(run('swim', d)).includes('zone'), 'hors cadre');
  // doublon
  d = clone(G); const src = d.places.find(p => p.n.he.length > 8); d.places.push({ ...clone(src), id: 'x1', lat: src.lat + 0.0005 }); assert.ok(cats(run('graves', d)).includes('doublon'), 'doublon');
  d = clone(G); d.places.push(clone(d.places[0])); assert.ok(cats(run('graves', d)).includes('id'), 'id en double');
  // couverture : la Judée-Samarie disparaît (plancher + régression contre la version précédente)
  d = clone(S); d.places = d.places.filter(p => region(p.lat, p.lon) !== 'yesha'); d.counts = {}; for (const p of d.places) d.counts[p.t] = (d.counts[p.t] || 0) + 1;
  let r = run('swim', d, { base: S }); assert.ok(cats(r).includes('couverture') && cats(r).includes('régression') && cats(r).includes('sentinelle'), 'Judée-Samarie vidée : ' + [...new Set(cats(r))]);
  // sentinelle : une tombe connue disparaît
  d = clone(G); d.places = d.places.filter(p => !/מכפלה/.test(p.n.he)); assert.ok(run('graves', d).errors.some(e => e.c === 'sentinelle' && /מכפלה/.test(e.m)), 'מערת המכפלה absente');
  // hiloula : date saisie à la main perdue, date calculée fausse, date sur une tombe non juive
  d = clone(G); const hk = Object.keys(T.hiloula)[0]; d.places = d.places.filter(p => ![p.id, p.wd && 'q' + p.wd.slice(1), ...(p.alt || [])].includes(hk)); assert.ok(cats(run('graves', d)).includes('hiloula'), 'hiloula sans tombe');
  d = clone(G); const au = d.places.find(p => p.h?.auto); au.h.d = au.h.d === 1 ? 2 : au.h.d - 1; assert.ok(run('graves', d).errors.some(e => /date calculée fausse/.test(e.m)), 'date hébraïque recalculée');
  d = clone(G); Object.assign(d.places.find(p => p.h), { rel: 'muslim', relBy: 'tag' }); assert.ok(cats(run('graves', d)).includes('hiloula'), 'hiloula sur tombe non juive');
  // musées : horaires impossibles, type inconnu
  d = clone(M); d.places.find(p => p.oh).oh.days[1] = [['09:00', '17:00'], ['16:00', '20:00']]; assert.ok(cats(run('museums', d)).includes('horaires'), 'plages qui se chevauchent');
  d = clone(M); d.places.find(p => p.oh).oh.days[2] = [['18:00', '09:00']]; assert.ok(cats(run('museums', d)).includes('horaires'), 'fermeture avant ouverture');
  d = clone(M); d.places[3].t = 'zoo'; assert.ok(cats(run('museums', d)).includes('type'), 'type inconnu');
  // baignade : plage de mer au milieu des terres, source sans indication
  d = clone(S); Object.assign(d.places.find(p => p.t === 'sea'), { lat: 31.9, lon: 35.2 }); assert.ok(cats(run('swim', d)).includes('type'), 'mer loin de la mer');
  d = clone(S); delete d.places.find(p => p.t === 'spring').bath; assert.ok(cats(run('swim', d)).includes('forme'), 'source sans champ bath');
  // régression : une liste tronquée (serveur OSM incomplet) est refusée
  d = clone(M); d.places = d.places.slice(0, Math.floor(d.places.length * 0.8)); assert.ok(cats(run('museums', d, { base: M })).includes('régression'), 'liste tronquée');
});
