// Zone couverte par les calques de la carte (קברים, מוזיאונים, רחצה, עגלות קפה) et accès à OpenStreetMap.
// Zone : Israël, Judée-Samarie et Golan. Hors zone : Gaza, Jordanie, Liban.
// Un seul endroit pour la requête Overpass, afin que tous les robots couvrent exactement la même zone.
export const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export const BOX = { s: 29.45, n: 33.36, w: 34.2, e: 35.92 };
// Cadres demandés à Overpass en plus de la zone « Israël » d'OSM (qui ne contient ni la Judée-Samarie ni le Golan).
// La zone OSM « PS » ne renvoie rien (constaté le 2026-12-02) et contiendrait Gaza : on passe par les coordonnées.
export const ZONES = { yesha: '31.33,34.87,32.57,35.60', golan: '32.55,35.58,33.35,35.92' };
export const HE = /[א-ת]/;

const inPoly = (lat, lon, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [yi, xi] = poly[i], [yj, xj] = poly[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c; } return c; };
// Bande de Gaza : quadrilatère approché (± 2 km), un peu en retrait pour ne jamais écarter un lieu israélien voisin.
const GAZA = [[31.590, 34.490], [31.535, 34.545], [31.228, 34.262], [31.322, 34.218]];
export const inGaza = (lat, lon) => inPoly(lat, lon, GAZA);
// Judée-Samarie : tracé approché de la ligne verte (± 3 km). Sert au COMPTAGE par région et aux contrôles, jamais à écarter un lieu.
const YESHA = [[32.548, 35.200], [32.515, 35.320], [32.500, 35.400], [32.450, 35.440], [32.400, 35.470], [32.385, 35.565], [32.200, 35.570], [32.000, 35.540], [31.760, 35.560], [31.490, 35.470],
  [31.490, 35.390], [31.420, 35.300], [31.370, 35.220], [31.360, 35.130], [31.345, 35.070], [31.343, 35.000], [31.345, 34.920], [31.390, 34.900], [31.440, 34.910], [31.510, 34.930], [31.590, 34.970], [31.630, 35.030], [31.710, 35.105],
  [31.740, 35.160], [31.815, 35.170], [31.820, 35.120], [31.815, 35.050], [31.840, 34.980], [31.870, 35.010], [31.900, 35.035], [31.925, 35.025], [31.955, 34.995], [31.970, 34.990], [32.030, 35.000], [32.100, 34.990], [32.150, 34.970], [32.190, 34.955], [32.250, 34.990], [32.310, 35.010], [32.340, 35.030], [32.410, 35.050], [32.475, 35.090], [32.490, 35.120], [32.520, 35.160]];
export const inYesha = (lat, lon) => inPoly(lat, lon, YESHA);
export const REGIONS = { golan: 'Golan', north: 'Nord (Galilée, Haïfa, vallées)', center: 'Centre (côte, Shfela)', jerusalem: 'Jérusalem', yesha: 'Judée-Samarie', south: 'Sud (Néguev, mer Morte, Eilat)' };
export const region = (lat, lon) => {
  if (lat > 31.70 && lat < 31.87 && lon > 35.13 && lon < 35.265) return 'jerusalem';
  if (inYesha(lat, lon)) return 'yesha';
  if (lon > 35.63 && lat > 32.66) return 'golan';
  if (lat >= 32.40) return 'north';
  if (lat >= 31.60) return 'center';
  return 'south';
};
// Jourdain et mer Morte : longitude approchée de la frontière selon la latitude (± 1,5 km). Sert seulement à signaler un lieu « à vérifier ».
const RIVER = [[32.66, 35.575], [32.50, 35.575], [32.30, 35.565], [32.10, 35.540], [31.90, 35.548], [31.76, 35.560], [31.50, 35.480], [31.25, 35.440], [31.00, 35.420], [30.50, 35.200], [30.00, 35.100], [29.55, 34.985]];
export const eastOfBorder = (lat, lon) => { if (lat > 32.66 || lat < 29.55) return false; for (let i = 0; i < RIVER.length - 1; i++) { const [la, xa] = RIVER[i], [lb, xb] = RIVER[i + 1]; if (lat <= la && lat >= lb) return lon > xa + (xb - xa) * (la - lat) / (la - lb) + 0.012; } return false; };
export const inBox = (lat, lon) => lat != null && lon != null && lat > BOX.s && lat < BOX.n && lon > BOX.w && lon < BOX.e;
export const inZone = (lat, lon) => inBox(lat, lon) && !inGaza(lat, lon);
export const distM = (a, b) => Math.hypot((a.lat - b.lat) * 111000, (a.lon - b.lon) * 94000);

// Requête Overpass : chaque sélecteur (ex. nwr["tourism"="museum"]) est demandé dans la zone Israël, en Judée-Samarie et sur le Golan ;
// ce qui tombe en Jordanie ou au Liban (les cadres débordent un peu) est retiré, et compté.
export const zoneQuery = (selectors, timeout = 180) => `[out:json][timeout:${timeout}];
area["ISO3166-1"="IL"][admin_level=2]->.il;
(
${selectors.map(s => ` ${s}(area.il);\n ${s}(${ZONES.yesha});\n ${s}(${ZONES.golan});`).join('\n')}
)->.all;
(area["ISO3166-1"="JO"][admin_level=2];area["ISO3166-1"="LB"][admin_level=2];)->.x;
nwr.all(area.x)->.ext;
.ext out count;
(.all; - .ext;);
out center tags;`;
const ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'];
// Renvoie { elements, abroad } ; arrête le robot si aucun serveur ne répond correctement (les données en place sont alors gardées).
export async function overpass(selectors, { min = 1, label = 'osm' } = {}) {
  const q = zoneQuery(selectors);
  // les serveurs Overpass publics sont souvent saturés (502, 504) : 5 tours, avec une pause qui s'allonge entre les tours
  for (let round = 0; round < 5; round++) { if (round) { console.log('pause avant un nouveau tour', round * 45, 's'); await sleep(round * 45000); } for (const ep of ENDPOINTS) {
    try {
      const r = await fetch(ep, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q), signal: AbortSignal.timeout(200000) });
      if (!r.ok) { console.log('HTTP', r.status, ep); await sleep(8000); continue; }
      const t = await r.json();
      const count = (t.elements || []).find(e => e.type === 'count'), elements = (t.elements || []).filter(e => e.type !== 'count');
      if (t.remark || elements.length < min) { console.log('réponse incomplète', ep, elements.length, t.remark || ''); await sleep(4000); continue; }
      const abroad = count ? +(count.tags?.total || 0) : null;
      console.log('OK', ep, elements.length, 'éléments ; retirés (Jordanie / Liban)', abroad ?? '?');
      return { elements, abroad };
    } catch (e) { console.log(ep, e.message); await sleep(8000); }
  } }
  console.error('::error title=' + label + '::Overpass indisponible : données gardées'); process.exit(1);
}
// Coordonnées d'un élément Overpass, ou null s'il est hors zone.
export const elPos = el => { const lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon; return inZone(lat, lon) ? { lat, lon } : null; };

// « Squelette » d'un nom hébreu, pour reconnaître deux orthographes du même nom (האימהות / האמהות, סמואל / שמואל, איסמעיל / איסמעיאל).
// Sert à fusionner ou signaler deux lieux quasi au même endroit ; jamais à rapprocher des lieux éloignés.
const nkz = v => String(v || '').replace(/[\u0591-\u05C7\u200e\u200f]/g, '').replace(/[.,;:'"׳״()\-־–—]/g, ' ').replace(/\s+/g, ' ').trim();
export const skel = v => nkz(v).split(' ').filter(w => !/^(קבר|קברי|ציון|מקאם|נבי|הנביא|מערת|של|רבי|הרב)$/.test(w)).map(w => w.replace(/[יוא]/g, '').replace(/ס/g, 'ש').replace(/^ה/, '')).filter(Boolean);
export const sameSkel = (a, b) => { const x = skel(a), y = skel(b); if (!x.length || !y.length) return false; const [sh, lg] = x.length <= y.length ? [x, y] : [y, x]; return sh.every(w => lg.includes(w)); };
