// Fiches de guide : complète chaque lieu des calques קברים, מוזיאונים, רחצה, עגלות קפה avec ce que Wikipédia (hébreu) et Wikidata en disent.
//   wk.t   : titre de l'article Wikipédia en hébreu (lien et crédit, CC BY-SA)
//   wk.x   : début de l'article (jusqu'à 6 phrases, 900 caractères)
//   wk.d   : description courte de Wikidata, en hébreu
//   wk.img : photo libre de droits de l'article (u = vignette, n = nom du fichier pour le crédit)
//   wk.f   : faits de Wikidata, déjà rédigés en hébreu : [["נולד", "2 במאי 1860, בודפשט"], ["אדריכל", "…"], …]
//   wk.k   : 'person' (la personne inhumée) ou 'site' (le lieu) ; wk.by = 'name' si l'article a été trouvé par le nom
// Aucun fait n'est inventé : tout vient de l'article ou de l'élément Wikidata du lieu (ou de la personne inhumée).
// Un article trouvé seulement par le nom n'est accepté que si ses coordonnées sont à moins de 2,5 km du lieu.
// Une valeur sans libellé hébreu dans Wikidata est laissée de côté (la carte est en hébreu).
// Usage : node tools/fiche-wiki.mjs [graves] [museums] [swim] [coffee] [memorials] [antiq]   (Internet ; lancé par les robots de données après la construction)
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { UA, sleep, HE, distM } from './geo-zone.mjs';

const FILES = { graves: 'public/graves/graves.json', museums: 'public/museums/museums.json', swim: 'public/swim/swim.json', coffee: 'public/coffee/coffee.json', memorials: 'public/memorials/memorials.json', antiq: 'public/antiq/antiq.json' };
// un calque nommé sur la ligne de commande et absent de FILES est cherché dans public/<nom>/<nom>.json (nouveaux calques : rien à ajouter ici)
const fileOf = layer => FILES[layer] || `public/${layer}/${layer}.json`;
const WP = 'https://he.wikipedia.org/w/api.php', WD = 'https://www.wikidata.org/w/api.php';
const chunks = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
const api = async (base, params) => {
  const u = base + '?' + new URLSearchParams({ format: 'json', formatversion: '2', ...params });
  for (let i = 0; i < 4; i++) { try { const r = await fetch(u, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) }); if (r.ok) return await r.json(); console.log('HTTP', r.status); } catch (e) { console.log(e.message); } await sleep(4000 * (i + 1)); }
  return null;
};

// ---------- mise en forme des faits (fonctions pures, testées dans tests/fiche.test.mjs) ----------
const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
// valeur de date Wikidata → texte hébreu ; précision 11 = jour, 10 = mois, 9 = année, 8 = décennie, 7 = siècle
export const heDate = v => {
  const m = /^([+-])(\d+)-(\d\d)-(\d\d)T/.exec(v?.time || ''); if (!m) return '';
  const y = +m[2], bce = m[1] === '-', p = v.precision, suf = bce ? ' לפנה״ס' : '';
  if (!y || p < 7) return '';
  if (p === 7) return 'המאה ה־' + Math.ceil(y / 100) + suf;
  if (p === 8) return 'שנות ה־' + Math.floor(y / 10) * 10 + suf;
  if (p === 9 || bce || y < 1000) return y + suf;
  if (p === 10) return MONTHS[+m[3] - 1] + ' ' + y;
  return +m[4] + ' ב' + MONTHS[+m[3] - 1] + ' ' + y;
};
const claims = (e, p) => (e?.claims?.[p] || []).filter(c => c.rank !== 'deprecated' && c.mainsnak?.snaktype === 'value').map(c => c.mainsnak.datavalue?.value);
const best = (e, p) => { const all = (e?.claims?.[p] || []).filter(c => c.mainsnak?.snaktype === 'value'); const pref = all.filter(c => c.rank === 'preferred'); return (pref.length ? pref : all.filter(c => c.rank !== 'deprecated')).map(c => c.mainsnak.datavalue?.value); };
const num = n => Math.round(n).toLocaleString('en-US');
// libellés hébreux des éléments cités ; une valeur sans libellé hébreu (ou avec des mots latins) est écartée
const labelsOf = (e, p, L, max = 3) => [...new Set(best(e, p).map(v => L[v?.id]).filter(s => s && HE.test(s) && !/[A-Za-z]{3,}/.test(s)))].slice(0, max);
export function personFacts(e, L) {
  const f = [], add = (k, v) => { if (v) f.push([k, v]); };
  const withPlace = (dp, pp) => { const d = heDate(best(e, dp)[0]), pl = labelsOf(e, pp, L, 1)[0]; return [d, pl].filter(Boolean).join(', '); };
  add('נולד', withPlace('P569', 'P19'));
  add('נפטר', withPlace('P570', 'P20'));
  add('עיסוק', labelsOf(e, 'P106', L, 4).join(', '));
  add('תפקידים', labelsOf(e, 'P39', L, 3).join(', '));
  add('רבותיו', labelsOf(e, 'P1066', L, 3).join(', '));
  add('תלמידיו', labelsOf(e, 'P802', L, 4).join(', '));
  add('חיבורים ויצירות', labelsOf(e, 'P800', L, 4).join(', '));
  add('פרסים', labelsOf(e, 'P166', L, 3).join(', '));
  add('אב', labelsOf(e, 'P22', L, 1)[0]);
  add('אם', labelsOf(e, 'P25', L, 1)[0]);
  add('בן/בת זוג', labelsOf(e, 'P26', L, 2).join(', '));
  return f;
}
export function siteFacts(e, L) {
  const f = [], add = (k, v) => { if (v) f.push([k, v]); };
  add('סוג', labelsOf(e, 'P31', L, 2).join(', '));
  add('הוקם', heDate(best(e, 'P571')[0]));
  add('נפתח', heDate(best(e, 'P1619')[0]));
  add('אדריכל', labelsOf(e, 'P84', L, 2).join(', '));
  add('מייסד', labelsOf(e, 'P112', L, 2).join(', '));
  add('על שם', labelsOf(e, 'P138', L, 2).join(', '));
  add('סגנון אדריכלי', labelsOf(e, 'P149', L, 2).join(', '));
  add('מעמד מורשת', labelsOf(e, 'P1435', L, 2).join(', '));
  add('מפעיל', labelsOf(e, 'P137', L, 1)[0] || labelsOf(e, 'P127', L, 1)[0]);
  add('נמצא ב', labelsOf(e, 'P131', L, 1)[0]);
  { const v = best(e, 'P1174')[0]; if (v?.amount && +v.amount > 0) add('מבקרים בשנה', num(+v.amount)); }
  { const v = best(e, 'P2044')[0]; if (v?.amount && /Q11573$/.test(v.unit || '')) add('גובה', num(Math.abs(+v.amount)) + ' מ׳ ' + (+v.amount < 0 ? 'מתחת לפני הים' : 'מעל פני הים')); }
  return f;
}
// début d'article : sans les parenthèses (prononciations, noms en d'autres langues), au plus 900 caractères, coupé en fin de phrase
export const cleanExtract = s => { s = String(s || '').replace(/\s*\([^()]*\)/g, '').replace(/\s*\([^()]*\)/g, '').replace(/\s+/g, ' ').replace(/ ([,.])/g, '$1').trim(); if (s.length > 900) { const cut = s.slice(0, 900), i = cut.lastIndexOf('. '); s = cut.slice(0, i > 300 ? i + 1 : 900); } return s; };
export const refIds = e => ['P19', 'P20', 'P106', 'P39', 'P1066', 'P802', 'P800', 'P166', 'P22', 'P25', 'P26', 'P31', 'P84', 'P112', 'P138', 'P149', 'P1435', 'P137', 'P127', 'P131'].flatMap(p => best(e, p).map(v => v?.id).filter(Boolean));

// ---------- un calque ----------
async function enrich(layer) {
  const file = new URL('../' + fileOf(layer), import.meta.url), d = JSON.parse(await readFile(file, 'utf8')), P = d.places;
  const wpTitle = o => /^he:(.+)$/.exec(o.wp || '')?.[1]?.replace(/_/g, ' ') || null;
  // 1. articles : titres connus, et noms à essayer (hors tombes : pour elles, tools/graves-bio.mjs a déjà trouvé la personne)
  const known = new Set(), tryName = new Set();
  for (const o of P) { const t = wpTitle(o); if (t) known.add(t); if (o.bio?.t) known.add(o.bio.t); if (layer !== 'graves' && !t && !o.wd && o.n?.he?.length >= 4) tryName.add(o.n.he.replace(/\s+/g, ' ').trim()); }
  const page = {}; // titre demandé → { title, qid, lat, lon, disamb }
  for (const c of chunks([...new Set([...known, ...tryName])], 50)) {
    const j = await api(WP, { action: 'query', titles: c.join('|'), prop: 'coordinates|pageprops', ppprop: 'wikibase_item|disambiguation', coprimary: 'primary', colimit: 'max', redirects: '1' }); if (!j?.query) continue;
    const fwd = {}; for (const x of [...(j.query.normalized || []), ...(j.query.redirects || [])]) fwd[x.from] = x.to;
    const final = t => { for (let i = 0; i < 4 && fwd[t]; i++) t = fwd[t]; return t; };
    const byTitle = Object.fromEntries((j.query.pages || []).filter(p => !p.missing && !p.invalid).map(p => [p.title, p]));
    for (const t of c) { const p = byTitle[final(t)]; if (p) page[t] = { title: p.title, qid: p.pageprops?.wikibase_item || null, lat: p.coordinates?.[0]?.lat, lon: p.coordinates?.[0]?.lon, disamb: p.pageprops?.disambiguation !== undefined }; }
  }
  // 2. éléments Wikidata
  const ent = {};
  const getEnt = async (ids, props) => { ids = [...new Set(ids)].filter(q => /^Q\d+$/.test(q || '') && !ent[q]); for (const c of chunks(ids, 50)) { const j = await api(WD, { action: 'wbgetentities', ids: c.join('|'), props, languages: 'he', sitefilter: 'hewiki' }); if (j?.entities) Object.assign(ent, j.entities); } };
  const plan = new Map(); // id du lieu → { title, qid, k, by }
  for (const o of P) {
    const t = wpTitle(o);
    if (layer === 'graves') {
      // la personne inhumée si elle est connue (who, ou l'article trouvé par graves-bio), sinon le lieu
      if (o.who) plan.set(o.id, { qid: o.who, title: o.bio?.k === 'person' ? o.bio.t : null, k: 'person' });
      else if (o.bio?.k === 'person') plan.set(o.id, { qid: page[o.bio.t]?.qid, title: o.bio.t, k: 'person', by: o.bio.byName ? 'name' : undefined });
      else if (o.wd || t) plan.set(o.id, { qid: o.wd || page[t]?.qid, title: t ? page[t]?.title || t : null, k: 'site' });
    } else if (o.wd || t) plan.set(o.id, { qid: o.wd || page[t]?.qid, title: t ? page[t]?.title || t : null, k: 'site' });
    else { const g = page[o.n?.he?.replace(/\s+/g, ' ').trim()]; if (g && !g.disamb && g.lat != null && distM(o, g) < 2500) plan.set(o.id, { qid: g.qid, title: g.title, k: 'site', by: 'name' });
      // אנדרטה sans article à elle : on présente ce qu'elle commémore (subject:wikidata relevé dans OpenStreetMap)
      else if (/^Q\d+$/.test(o.sub || '')) plan.set(o.id, { qid: o.sub, title: null, k: 'site', by: 'subject' }); }
  }
  await getEnt([...plan.values()].map(x => x.qid), 'claims|labels|descriptions|sitelinks');
  for (const x of plan.values()) if (!x.title && x.qid) x.title = ent[x.qid]?.sitelinks?.hewiki?.title || null;
  for (const x of plan.values()) if (x.by === 'subject' && (ent[x.qid]?.claims?.P31 || []).some(c => c.mainsnak?.datavalue?.value?.id === 'Q5')) x.k = 'person';
  const L = {};
  { const ids = [...new Set([...plan.values()].flatMap(x => refIds(ent[x.qid])))]; for (const c of chunks(ids, 50)) { const j = await api(WD, { action: 'wbgetentities', ids: c.join('|'), props: 'labels', languages: 'he' }); for (const [q, e] of Object.entries(j?.entities || {})) if (e.labels?.he?.value) L[q] = e.labels.he.value; } }
  // 3. début des articles et photo libre
  const art = {};
  for (const c of chunks([...new Set([...plan.values()].map(x => x.title).filter(Boolean))], 20)) {
    const j = await api(WP, { action: 'query', titles: c.join('|'), prop: 'extracts|pageimages', exintro: '1', explaintext: '1', exsentences: '6', exlimit: '20', piprop: 'thumbnail|name', pithumbsize: '640', pilicense: 'free', pilimit: '20', redirects: '1' }); if (!j?.query) continue;
    const back = {}; for (const x of [...(j.query.normalized || []), ...(j.query.redirects || [])]) (back[x.to] || (back[x.to] = [])).push(x.from);
    for (const p of j.query.pages || []) { if (p.missing) continue; const a = { x: p.extract ? cleanExtract(p.extract) : '', img: p.thumbnail?.source && p.pageimage && /^https:\/\/upload\.wikimedia\.org\//.test(p.thumbnail.source) ? { u: p.thumbnail.source, n: p.pageimage } : null }; art[p.title] = a; for (const f of back[p.title] || []) art[f] = a; }
  }
  // rien reçu de Wikipédia ni de Wikidata (panne) : on ne touche pas au fichier, les fiches déjà là restent
  if (plan.size && !Object.keys(ent).length && !Object.keys(art).length) { console.error('::error title=fiches::Wikipédia et Wikidata injoignables : fiches ' + layer + ' inchangées'); process.exitCode = 1; return; }
  // 4. écriture
  let n = 0, nImg = 0, nFacts = 0, nName = 0;
  for (const o of P) {
    delete o.wk; const x = plan.get(o.id); if (!x) continue;
    const e = ent[x.qid], a = x.title ? art[x.title] : null;
    const f = e ? (x.k === 'person' ? personFacts(e, L) : siteFacts(e, L)) : [];
    const desc = e?.descriptions?.he?.value, dOk = desc && HE.test(desc) && !/[A-Za-z]{3,}/.test(desc) ? desc : '';
    const wk = { ...(x.title ? { t: x.title } : {}), k: x.k, ...(a?.x && HE.test(a.x) ? { x: a.x } : {}), ...(dOk ? { d: dOk } : {}), ...(a?.img ? { img: a.img } : {}), ...(f.length ? { f } : {}), ...(x.by ? { by: x.by } : {}) };
    if (!wk.x && !wk.f && !wk.img && !wk.d) continue;
    o.wk = wk; n++; if (wk.img) nImg++; if (wk.f) nFacts++; if (wk.by) nName++;
  }
  await writeFile(file, JSON.stringify(d) + '\n');
  console.log(`fiches ${layer} : ${n} / ${P.length} lieux avec Wikipédia ou Wikidata (photo ${nImg}, faits ${nFacts}, article trouvé par le nom ${nName})`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const want = process.argv.slice(2).filter(a => FILES[a] || (/^[a-z0-9]+$/.test(a) && existsSync(new URL('../' + fileOf(a), import.meta.url))));
  for (const layer of want.length ? want : Object.keys(FILES)) await enrich(layer);
}
