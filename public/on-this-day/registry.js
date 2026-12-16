// Search candidates only. A match never authorizes a map feature or a street dedication.
const route = /^(?:(?:רחוב|רח|שדרות|שדרת|שד|דרך|סמטה|סימטה|סמטת|סימטת|סמ|משעול|מעלה|מעלות|רחבת|מבוא|נתיב|שביל|כיכר|ככר|rue|avenue|av|boulevard|bd|blvd|road|street|derech|sderot|rehov|улица|бульвар|проспект)\s+)+/u;
const suffix = /\s+(street|road|avenue|boulevard|blvd|st|rd|ave)$/u;
const titles = /^(?:הרב|רבי|הנשיא|ראל|רב אלוף|rabbi|rav|rabbin|раввин)\s+/u;
const ambiguous = new Set([
  'גורדון', 'רוטשילד', 'הרצוג', 'אשכול', 'יונה', 'ויצמן',
  'gordon', 'rothschild', 'herzog', 'eshkol', 'yona', 'jonas', 'jonah', 'weizmann',
  'гордон', 'ротшильд', 'герцог', 'эшколь', 'иона', 'вейцман',
]);

export const localityNames = {
  '3000': {he:'ירושלים', fr:'Jérusalem', en:'Jerusalem', ru:'Иерусалим'},
  '5000': {he:'תל אביב - יפו', fr:'Tel-Aviv – Jaffa', en:'Tel Aviv-Yafo', ru:'Тель-Авив — Яффо'},
  '4000': {he:'חיפה', fr:'Haïfa', en:'Haifa', ru:'Хайфа'},
  '2600': {he:'אילת', fr:'Eilat', en:'Eilat', ru:'Эйлат'},
  '8000': {he:'צפת', fr:'Safed', en:'Safed', ru:'Цфат'},
};

function clean(value) {
  return String(value ?? '').normalize('NFKD').toLowerCase()
    .replace(/[\p{M}\p{Cf}]/gu, '')
    .replace(/['’‘ʼ`"“”״׳.]/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function normalize(s) {
  return clean(s).replace(route, '').replace(suffix, '').replace(titles, '');
}

// Intended to flag known collisions for review, not to validate other names.
export function ambiguousStreet(label) {
  return ambiguous.has(normalize(label));
}

export function searchIndex(people, streets = []) {
  const records = new Map();
  for (const [key, person] of Object.entries(people)) {
    const terms = [key, ...Object.values(person.names ?? {}), ...(person.aliases ?? [])];
    records.set(key, {terms: new Set(terms.map(normalize)), cities: new Map()});
  }
  const cityNames = new Map();
  for (const [key, label, code, name] of streets) {
    if (!key || !records.has(key)) continue;
    if (!cityNames.has(code)) {
      const alt = code === '8000' ? ['Tzfat','Tsfat','Zefat'] : code === '5000' ? ['TLV','Jaffa','תל אביב','Tel Aviv','Тель-Авив'] : [];
      cityNames.set(code, new Set([name, ...Object.values(localityNames[code] ?? {}), ...alt].map(clean)));
    }
    const record = records.get(key);
    if (!record.cities.has(code)) record.cities.set(code, new Set());
    if (!ambiguousStreet(label)) record.cities.get(code).add(normalize(label));
  }
  for (const record of records.values()) record.text = [...record.terms].join(' ');
  return (query = '', localityCode = '') => {
    const code = String(localityCode ?? '');
    const raw = clean(query);
    const isStreet = route.test(raw) || suffix.test(raw);
    const text = normalize(raw);
    const found = new Set();
    if (isStreet && ambiguous.has(text)) return found;
    // Full locality names only. A search for הרצל must not match every street in הרצליה.
    const cityTerms = new Map();
    for (const [city, variants] of cityNames) {
      if (code && city !== code) continue;
      for (const name of variants) {
        if ((' ' + text + ' ').includes(' ' + name + ' ')) {
          cityTerms.set(city, (' ' + text + ' ').replace(' ' + name + ' ', ' ').trim());
          break;
        }
      }
    }
    const words = text.split(' ').filter(Boolean);
    const includesAll = string => words.every(word => string.includes(word));
    for (const [key, record] of records) {
      if (code && !record.cities.has(code)) continue;
      if (!isStreet && includesAll(record.text)) {
        found.add(key);
        continue;
      }
      for (const [city, labels] of record.cities) {
        if (code && city !== code) continue;
        if (isStreet && !labels.size) continue;
        const names = record.text + ' ' + [...labels].join(' ');
        const rest = cityTerms.get(city);
        if (includesAll(names) || (rest !== undefined && !ambiguous.has(rest)
            && (!isStreet || rest) && rest.split(' ').every(word => names.includes(word)))) {
          found.add(key);
          break;
        }
      }
    }
    return found;
  };
}
