// Civil days are ISO strings. Only the live date rolls over at sunset.
// No system timezone, location request or network connection is needed.
const DAY = 86400000;
const local = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Jerusalem', year: 'numeric', month: '2-digit', day: '2-digit'
});
const calendar = new Intl.DateTimeFormat('en-US', {
  calendar: 'hebrew', timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric'
});
const months = ['tishrei', 'cheshvan', 'kislev', 'tevet', 'shevat', 'adar', 'adar1', 'adar2',
  'nisan', 'iyar', 'sivan', 'tamuz', 'av', 'elul'];
const aliases = { tishri: 'tishrei', heshvan: 'cheshvan', tammuz: 'tamuz',
  'adar i': 'adar1', 'adar ii': 'adar2' };

function fields(format, instant) {
  return Object.fromEntries(format.formatToParts(instant).map(p => [p.type, p.value]));
}

function midnight(iso) {
  const ms = Date.parse(iso + 'T00:00:00Z');
  if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0, 10) !== iso)
    throw new RangeError('Invalid ISO date');
  return ms;
}

export function addDays(iso, n) {
  return new Date(midnight(iso) + n * DAY).toISOString().slice(0, 10);
}

export function leap(y) {
  return (7 * y + 1) % 19 < 7;
}

export function hebrew(iso) {
  const { day, month, year } = fields(calendar, midnight(iso));
  const label = month.toLowerCase();
  const m = aliases[label] || label;
  if (!months.includes(m)) throw new RangeError('Hebrew calendar unavailable');
  return { d: +day, m, y: +year };
}

// Invert the browser's ICU calendar by searching between two successive
// summers. Invalid dates, including a missing 30 Cheshvan, never spill over.
export function toCivil({ d, m, y }) {
  if (!Number.isInteger(y) || y < 3861 || y > 13759 ||
      !Number.isInteger(d) || d < 1 || d > 30 || !months.includes(m)) return null;
  const key = date => date.y * 500 + months.indexOf(date.m) * 31 + date.d;
  const goal = key({ d, m, y });
  let lo = Date.UTC(y - 3761, 7, 1) / DAY;
  let hi = Date.UTC(y - 3760, 9, 31) / DAY;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const iso = new Date(mid * DAY).toISOString().slice(0, 10);
    const value = key(hebrew(iso));
    if (value === goal) return iso;
    if (value < goal) lo = mid + 1;
    else hi = mid - 1;
  }
  return null;
}

// For unspecified Adar the default is an application preference only.
// Explicit Adar I/II metadata takes precedence over that preference.
export function matches(entry, heb, policy = 'adar1') {
  if (!entry || !heb || entry.d !== heb.d) return false;
  if (!['adar', 'adar1', 'adar2'].includes(entry.m)) return entry.m === heb.m;
  if (!leap(heb.y)) return heb.m === 'adar';
  return heb.m === (entry.m === 'adar' ? entry.adar || policy : entry.m);
}

// Approximate sunset at sea level, standard refraction, unobstructed horizon.
// Solar coordinates: https://aa.usno.navy.mil/faq/sun_approx
// Hour angle: https://gml.noaa.gov/grad/solcalc/solareqns.PDF
const rad = Math.PI / 180;
const J2000 = Date.UTC(2000, 0, 1, 12);
export function sunset(iso, lat = 31.778, lng = 35.235) {
  const start = midnight(iso);
  const phi = lat * rad;
  let minutes = 720 - 4 * lng;
  // First estimate using solar noon, then recompute at the estimated sunset.
  for (let pass = 0; pass < 2; pass++) {
    const days = (start - J2000) / DAY + minutes / 1440;
    const anomaly = (357.529 + 0.98560028 * days) * rad;
    const mean = (280.459 + 0.98564736 * days) % 360;
    const lambda = (mean + 1.915 * Math.sin(anomaly) + .020 * Math.sin(2 * anomaly)) * rad;
    const tilt = (23.439 - .00000036 * days) * rad;
    const ra = Math.atan2(Math.cos(tilt) * Math.sin(lambda), Math.cos(lambda)) / rad;
    const correction = (mean - ra + 540) % 360 - 180;
    const dec = Math.asin(Math.sin(tilt) * Math.sin(lambda));
    const angle = Math.acos((Math.sin(-.833 * rad) - Math.sin(phi) * Math.sin(dec))
      / (Math.cos(phi) * Math.cos(dec))) / rad;
    minutes = 720 + 4 * (angle - lng - correction);
  }
  return new Date(start + Math.round(minutes * 60000));
}

export function jerusalemDay(now = new Date(), lat = 31.778, lng = 35.235) {
  const { year, month, day } = fields(local, now);
  const iso = [year, month, day].join('-');
  return now >= sunset(iso, lat, lng) ? addDays(iso, 1) : iso;
}
