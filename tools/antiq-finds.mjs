// Objets trouvés sur un site archéologique : transforme les lignes SPARQL Wikidata (P189 « lieu de découverte ») en listes par site.
const HE = /[א-ת]/;
export const FIND_MAX = 12;
export const fmtYear = v => { const m = /^(-?)0*(\d{1,5})-/.exec(v || ''); if (!m) return ''; const y = +m[2]; if (!y) return ''; return m[1] ? 'כ-' + y + ' לפנה״ס' : 'כ-' + y + ' לספירה'; };
export function buildFinds(bindings) {
  const bySite = new Map();
  for (const b of bindings) {
    const site = b.site.value.split('/').pop(), obj = b.obj.value.split('/').pop(), he = (b.he?.value || '').replace(/\s+/g, ' ').trim();
    if (!HE.test(he) || /[A-Za-z؀-ۿ]{2,}/.test(he) || he.length > 80 || /^Q\d+$/.test(he)) continue;
    const m = bySite.get(site) || new Map(); bySite.set(site, m);
    const r = m.get(obj) || { he }; m.set(obj, r);
    if (b.tl && !r.k && HE.test(b.tl.value) && !/[A-Za-z]{2,}/.test(b.tl.value)) r.k = b.tl.value;
    if (b.cl && !r.m && HE.test(b.cl.value) && !/[A-Za-z]{2,}/.test(b.cl.value)) r.m = b.cl.value;
    if (b.inc && !r.d) { const d = fmtYear(b.inc.value); if (d) r.d = d; }
  }
  const res = {};
  for (const [site, m] of bySite) {
    const L = [...m.values()].sort((a, b) => (b.d ? 1 : 0) + (b.m ? 1 : 0) - (a.d ? 1 : 0) - (a.m ? 1 : 0) || a.he.localeCompare(b.he, 'he')).slice(0, FIND_MAX);
    if (L.length) res[site] = L;
  }
  return res;
}
