// Complète public/museums/museums.json avec les horaires (et le téléphone) lus sur le site de chaque musée.
// 1. données structurées schema.org (JSON-LD : openingHoursSpecification / openingHours) ;
// 2. sinon le texte de la page (« שעות פתיחה », « א׳–ה׳ 10:00–16:00 »…), sur l'accueil et les pages « שעות / ביקור / hours / visit ».
// Rien n'est inventé : un horaire n'est gardé que s'il est lu clairement (au moins 2 jours, heures plausibles). Source et date notées.
// Usage : node tools/museums-web.mjs   (Internet ; exécuté par .github/workflows/museums.yml après build-museums.mjs)
import { readFile, writeFile } from 'node:fs/promises';
const F = new URL('../public/museums/museums.json', import.meta.url);
const UA = 'Mozilla/5.0 (compatible; MorehDerechNext/1.0; +https://github.com/lebrati58/moreh-derech-next)';
const TODAY = new Date().toISOString().slice(0, 10);

const get = async url => {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'he,en;q=0.8' }, redirect: 'follow', signal: AbortSignal.timeout(15000) });
    if (!r.ok || !/html/.test(r.headers.get('content-type') || '')) return null;
    return { url: r.url, html: (await r.text()).slice(0, 1500000) };
  } catch { return null; }
};
const decode = s => s.replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));
const toText = html => decode(html.replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>|<\/(p|div|li|tr|h\d|td|th|span)>/gi, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t\u200e\u200f]+/g, ' ').replace(/\n\s*/g, '\n');

// ---------- jours ----------
const HD = { 'א': 0, 'ב': 1, 'ג': 2, 'ד': 3, 'ה': 4, 'ו': 5, 'ש': 6 };
const HW = { 'ראשון': 0, 'שני': 1, 'שלישי': 2, 'רביעי': 3, 'חמישי': 4, 'שישי': 5, 'שבת': 6 };
const EW = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
const span = (a, b) => { const out = []; for (let d = a, k = 0; k < 7; d = (d + 1) % 7, k++) { out.push(d); if (d === b) break; } return out; };
const dayTok = t => {
  t = t.trim().replace(/^(ימים|יום|בימי|בימים|ביום)\s*/, '').replace(/["'׳״`]/g, '').trim();
  if (t in HW) return HW[t];
  if (t.length === 1 && t in HD) return HD[t];
  const e = t.slice(0, 3).toLowerCase(); if (e in EW) return EW[e];
  return null;
};
const DTOK = `(?:(?:ימים|יום|בימי|בימים|ביום)\\s*)?(?:ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת|[אבגדהוש]\\s?['׳"״\`]|(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*\\.?)`;
const DEXPR = new RegExp(`(${DTOK})(?:\\s*(?:-|–|—|עד|to|through)\\s*(${DTOK}))?((?:\\s*(?:,|ו|and|&)\\s*(?:${DTOK}))*)`, 'giu');
const TIME = `([01]?\\d|2[0-4])[:.]([0-5]\\d)`;
const TR = new RegExp(`${TIME}\\s*(?:-|–|—|עד|to)\\s*${TIME}`, 'g');
const norm = (h, m) => String(+h).padStart(2, '0') + ':' + m;

// une ligne « jours … heures » → [jours, intervalles | 'closed']
const parseLine = line => {
  const dm = [...line.matchAll(DEXPR)]; if (!dm.length) return null;
  const first = dm[0], days = new Set();
  const a = dayTok(first[1]); if (a == null) return null;
  if (first[2]) { const b = dayTok(first[2]); if (b == null) return null; span(a, b).forEach(d => days.add(d)); } else days.add(a);
  if (first[3]) for (const x of first[3].split(/,|\sו|\sand\s|&/)) { const d = dayTok(x.replace(/^ו/, '')); if (d != null) days.add(d); }
  const rest = line.slice(first.index + first[0].length);
  if (/^\W{0,6}(סגור|closed)/i.test(rest)) return [days, []];
  const iv = []; for (const t of rest.slice(0, 60).matchAll(TR)) { let o = norm(t[1], t[2]), c = norm(t[3], t[4]); if (o > c) [o, c] = [c, o]; if (o < '06:00' || c > '24:00' || o === c) return null; iv.push([o, c]); }
  return iv.length ? [days, iv] : null;
};
const fromText = text => {
  // on lit autour de « שעות פתיחה / שעות הפעילות / opening hours »
  const zones = []; for (const m of text.matchAll(/שעות\s*(?:ה)?(?:פתיחה|פעילות|ביקור)|opening hours|hours of operation|visiting hours/gi)) zones.push(text.slice(m.index, m.index + 700));
  for (const z of zones) {
    const days = Array.from({ length: 7 }, () => null); let n = 0;
    for (const line of z.split('\n').flatMap(l => l.split(/\s*[|;•]\s*/))) { const r = parseLine(line); if (!r) continue; for (const d of r[0]) if (days[d] == null) { days[d] = r[1]; n++; } }
    // horaires ambigus (plus de 2 plages, plages qui se chevauchent) : on n'invente pas, on écarte
    const bad = days.some(iv => iv && (iv.length > 2 || (iv.length === 2 && !(iv[0][1] <= iv[1][0] || iv[1][1] <= iv[0][0]))));
    if (n >= 2 && !bad) { for (let d = 0; d < 7; d++) if (days[d] == null) days[d] = []; return { days }; }
  }
  return null;
};
// ---------- schema.org ----------
const SD = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };
const fromJsonLd = html => {
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let j; try { j = JSON.parse(m[1].trim()); } catch { continue; }
    const stack = [j]; while (stack.length) {
      const x = stack.pop(); if (!x || typeof x !== 'object') continue; if (Array.isArray(x)) { stack.push(...x); continue; }
      const spec = x.openingHoursSpecification;
      if (spec) { const days = Array.from({ length: 7 }, () => []); let n = 0;
        for (const s of [].concat(spec)) { const o = String(s.opens || '').slice(0, 5), c = String(s.closes || '').slice(0, 5); if (!/^\d\d:\d\d$/.test(o) || !/^\d\d:\d\d$/.test(c)) continue;
          for (const dw of [].concat(s.dayOfWeek || [])) { const d = SD[String(dw).split('/').pop()]; if (d != null) { days[d].push([o, c === '00:00' ? '24:00' : c]); n++; } } }
        if (n >= 2) return { days }; }
      if (x.openingHours) { const days = Array.from({ length: 7 }, () => []); let n = 0; const DOWE = { Su: 0, Mo: 1, Tu: 2, We: 3, Th: 4, Fr: 5, Sa: 6 };
        for (const s of [].concat(x.openingHours)) { const r = /^((?:Mo|Tu|We|Th|Fr|Sa|Su)(?:[-,](?:Mo|Tu|We|Th|Fr|Sa|Su))*) (\d\d:\d\d)-(\d\d:\d\d)$/.exec(String(s).trim()); if (!r) continue;
          for (const part of r[1].split(',')) { const [a, b] = part.split('-'); for (const d of b ? span(DOWE[a], DOWE[b]) : [DOWE[a]]) { days[d].push([r[2], r[3]]); n++; } } }
        if (n >= 2) return { days }; }
      for (const v of Object.values(x)) if (v && typeof v === 'object') stack.push(v);
    }
  }
  return null;
};
const telFrom = html => { const m = /href=["']tel:([+\d\-\s()]{7,})["']/i.exec(html); if (!m) return null; const d = m[1].replace(/[^\d+]/g, ''); const loc = d.startsWith('+972') ? '0' + d.slice(4) : d.startsWith('972') ? '0' + d.slice(3) : d; if (!/^0\d{8,9}$|^1[57]00\d{6}$/.test(loc)) return null;
  return { tel: loc.startsWith('0') ? '+972' + loc.slice(1) : loc, show: loc.replace(/^(0(?:5\d|7\d))(\d{3})(\d{4})$/, '$1-$2-$3').replace(/^(0[2-489])(\d{3})(\d{4})$/, '$1-$2-$3').replace(/^(1[57]00)(\d{3})(\d{3})$/, '$1-$2-$3') }; };
const links = (html, base) => { const out = new Set(); for (const m of html.matchAll(/<a[^>]+href=["']([^"'#]+)["'][^>]*>([\s\S]{0,120}?)<\/a>/gi)) { const label = toText(m[2]) + ' ' + m[1]; if (!/שעות|ביקור|מידע למבקר|הגעה|hours|visit|plan|info|contact|צור.?קשר/i.test(label)) continue; try { const u = new URL(m[1], base); if (u.host === new URL(base).host) out.add(u.href); } catch {} } return [...out].slice(0, 4); };

export { fromText, fromJsonLd, parseLine };
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const d = JSON.parse(await readFile(F, 'utf8'));
  const todo = d.places.filter(p => p.web && (!p.oh || !p.phone));
  let ok = 0, tel = 0, tried = 0; const q = [...todo];
  await Promise.all(Array.from({ length: 8 }, async () => { while (q.length) { const p = q.shift(); tried++;
    const home = await get(p.web); if (!home) continue;
    const pages = [home]; for (const u of links(home.html, home.url)) { const g = await get(u); if (g) pages.push(g); }
    if (!p.phone) for (const g of pages) { const t = telFrom(g.html); if (t) { p.phone = t; p.phoneBy = 'web'; tel++; break; } }
    if (!p.oh) for (const g of pages) { const oh = fromJsonLd(g.html) || fromText(toText(g.html)); if (oh) { p.oh = oh; p.ohBy = 'web'; p.ohUrl = g.url; p.ohDate = TODAY; delete p.ohx; ok++; break; } }
  } }));
  await writeFile(F, JSON.stringify(d) + '\n');
  console.log('sites lus', tried, '; horaires trouvés', ok, '; téléphones trouvés', tel, '; total avec horaires', d.places.filter(p => p.oh).length, '; avec téléphone', d.places.filter(p => p.phone).length);
}
