// Faits utiles à un guide, tirés des étiquettes OpenStreetMap d'un lieu : entrée payante, accessibilité, toilettes, eau,
// horaires, adresse, exploitant, année, altitude, source saisonnière… Rien n'est déduit : une étiquette absente = pas de ligne dans la fiche.
// Les textes libres (adresse, exploitant, description) ne sont gardés que s'ils sont en hébreu (la carte est en hébreu).
const HE = /[א-ת]/, LATIN3 = /[A-Za-z]{3,}/, AR = /[\u0600-\u06FF]/;
const heOnly = v => { v = String(v || '').replace(/[\u200e\u200f]/g, '').trim(); return v && HE.test(v) && !AR.test(v) && !LATIN3.test(v) ? v : ''; };
const yn = v => v === 'yes' ? 1 : v === 'no' ? 0 : undefined;
const DOW = { Su: 0, Mo: 1, Tu: 2, We: 3, Th: 4, Fr: 5, Sa: 6 };
export const parseOH = raw => {
  if (!raw) return null; raw = raw.trim();
  if (raw === '24/7') return { days: Array.from({ length: 7 }, () => [['00:00', '24:00']]) };
  const days = Array.from({ length: 7 }, () => []); let ph = null, any = false;
  for (let rule of raw.split(';').map(r => r.trim()).filter(Boolean)) {
    rule = rule.replace(/\s*,\s*/g, ',').replace(/\s+/g, ' ');
    let m = /^((?:PH|SH)(?:,(?:PH|SH))*) ?(off|closed)?$/i.exec(rule); if (m) { ph = 'off'; continue; }
    m = /^((?:PH|SH) )?(.*)$/.exec(rule); if (m[1]) continue; // horaires de jours fériés : ignorés
    m = /^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?)(?:,(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?)*)?(?: ?(.*))?$/.exec(rule);
    if (!m) return null;
    const ds = new Set();
    if (m[1]) for (const part of m[1].split(',')) { if (part === 'PH') continue; const [a, b] = part.split('-'); if (!b) ds.add(DOW[a]); else for (let d = DOW[a], k = 0; k < 7; d = (d + 1) % 7, k++) { ds.add(d); if (d === DOW[b]) break; } }
    else for (let d = 0; d < 7; d++) ds.add(d);
    const t = (m[2] || '').trim();
    let iv;
    if (/^(off|closed)$/i.test(t)) iv = [];
    else { iv = []; for (const x of t.split(',')) { const r = /^(\d{1,2}):(\d{2}) ?- ?(\d{1,2}):(\d{2})\+?$/.exec(x.trim()); if (!r) return null; iv.push([r[1].padStart(2, '0') + ':' + r[2], r[3].padStart(2, '0') + ':' + r[4]]); } }
    for (const d of ds) days[d] = iv; any = true;
  }
  return any ? { days, ...(ph ? { ph } : {}) } : null;
};

export function osmFacts(t, { hours = true } = {}) {
  const f = {}, set = (k, v) => { if (v !== undefined && v !== '' && v !== null) f[k] = v; };
  set('fee', yn(t.fee));
  { const m = /^(\d+(?:[.,]\d+)?)\s*(ILS|NIS|₪|ש"ח|שח)?$/i.exec(String(t.charge || '').trim()); if (m) set('charge', +m[1].replace(',', '.')); }
  set('wc', t.wheelchair === 'yes' ? 1 : t.wheelchair === 'limited' ? 2 : t.wheelchair === 'no' ? 0 : undefined);
  set('toilets', yn(t.toilets));
  set('water', yn(t.drinking_water));
  set('shower', yn(t.shower));
  if (/^(private|no|customers|permissive)$/.test(t.access || '')) set('access', t.access);
  set('op', heOnly(t['operator:he'] || t.operator));
  { const street = heOnly(t['addr:street:he'] || t['addr:street']), city = heOnly(t['addr:city:he'] || t['addr:city']), num = /^\d+[א-ת]?$/.test(t['addr:housenumber'] || '') ? t['addr:housenumber'] : '';
    set('addr', [street && (street + (num ? ' ' + num : '')), city].filter(Boolean).join(', ')); }
  { const d = heOnly(t['description:he'] || t.description); if (d) { let x = d; if (x.length > 450) { const cut = x.slice(0, 450), i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('.\n')); x = i > 150 ? cut.slice(0, i + 1) : cut.replace(/\s+\S*$/, '') + '…'; } set('desc', x); } }
  { const y = /^(-?\d{3,4})/.exec(t.start_date || ''); if (y) set('year', +y[1]); }
  { const e = parseFloat(t.ele); if (Number.isFinite(e) && e > -450 && e < 2900) set('ele', Math.round(e)); }
  if (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(t.email || t['contact:email'] || '')) set('email', t.email || t['contact:email']);
  if (t.intermittent === 'yes' || (t.seasonal && t.seasonal !== 'no')) set('season', 1);
  if (t.natural === 'hot_spring' || t['spring:type'] === 'hot' || t.thermal === 'yes') set('hot', 1);
  if (/^(sand|pebbles|shingle|rock|gravel|grass|concrete)$/.test(t.surface || '')) set('surface', t.surface);
  if (/^(wlan|yes)$/.test(t.internet_access || '')) set('wifi', 1);
  set('seats', yn(t.outdoor_seating));
  set('takeaway', yn(t.takeaway));
  if (/^(yes|leashed)$/.test(t.dog || '')) set('dog', t.dog === 'leashed' ? 2 : 1); else if (t.dog === 'no') set('dog', 0);
  if (t.heritage || t['heritage:operator']) set('heritage', 1);
  if (t.nudism === 'yes' || t.nudism === 'designated') set('nudism', 1);
  { const c = /^(?:File:)?([^|\[\]#<>]+\.(?:jpe?g|png|webp))$/i.exec(String(t.wikimedia_commons || '').trim()); if (c) set('img', c[1].replace(/ /g, '_')); }
  if (hours && t.opening_hours) { const oh = parseOH(t.opening_hours); if (oh) f.oh = oh; else f.ohx = 1; }
  return Object.keys(f).length ? f : null;
}
