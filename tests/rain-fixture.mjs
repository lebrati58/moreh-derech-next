// Relief D'ESSAI, fabriqué de toutes pièces, pour tester le calque 💧 sans réseau : une crête nord-sud, une mer à l'ouest,
// un fossé à l'est avec un lac, un fleuve et une mer intérieure sous −400 m, un golfe au sud.
// CE NE SONT PAS DES DONNÉES : le fichier porte « fixture » et la carte l'annonce (« נתוני ניסוי »). Il n'est jamais écrit dans public/.
import { gridOf } from '../public/rain/rain-core.js';
import { assemble, boxMask, rainMeta, FRAME } from '../tools/rain-model.mjs';
import { inGaza } from '../tools/geo-zone.mjs';

let cache = null;
export function syntheticRain() {
  if (cache) return cache;
  const g = gridOf(FRAME), hyd = new Float32Array(g.size);
  const rift = la => (la >= 31 ? 35.5 : 35.5 - (31 - la) * 0.353);                 // axe du fossé
  const coast = la => 34.27 + (la - 31.3) * 0.45;                                    // côte ouest (au nord de 31,05)
  const floor = la => (la > 32.88 ? -205 + (la - 32.88) * 650 : la > 32.72 ? -212 : la > 31.75 ? -425 + (la - 31.75) * 218 : la > 31.05 ? -430 : la > 30.1 ? 200 - (la - 30.1) * 630 : Math.max(0, (la - 29.55) * 364));
  for (let r = 0; r < g.rows; r++) { const la = g.n - (r + 0.5) * g.dLat, rf = rift(la), rd = rf - 0.3, fl = floor(la);
    for (let c = 0; c < g.cols; c++) { const lo = g.w + (c + 0.5) * g.dLon; let z;
      if (la > 31.05 && lo < coast(la)) z = -5;                                      // « Méditerranée »
      else if (la < 29.55 && Math.abs(lo - rf) < 0.06) z = -5;                       // « golfe »
      else if (lo <= rd) z = la > 31.05 ? 2 + 800 * (lo - coast(la)) / (rd - coast(la)) : 2 + 800 * (lo - g.w) / (rd - g.w);
      else if (lo <= rf) z = 802 + (fl - 802) * (lo - rd) / 0.3;
      else z = fl + 2400 * (lo - rf);
      if (la > 32.72 && la < 32.88 && Math.abs(lo - rf) < 0.06) z = -212;            // « lac »
      else if (la > 31.05 && la < 31.75 && Math.abs(lo - rf) < 0.08) z = -430;       // « mer intérieure »
      else if (z > 0) z += 6 * Math.sin(la * 400) * Math.cos(lo * 350) + 6;          // petites cuvettes
      hyd[r * g.cols + c] = z; } }
  const line = (la1, la2, n = 40) => Array.from({ length: n + 1 }, (_, k) => { const la = la1 + (la2 - la1) * k / n; return [la, rift(la)]; });
  const zone = boxMask(g, 29.45, 34.2, 33.36, 35.92);
  for (let r = 0; r < g.rows; r++) { const la = g.n - (r + 0.5) * g.dLat; for (let c = 0; c < g.cols; c++) { const lo = g.w + (c + 0.5) * g.dLon; if ((la < 32.6 && lo > rift(la) + 0.05) || inGaza(la, lo)) zone[r * g.cols + c] = 0; } }
  const { data } = assemble({ grid: FRAME, hyd, zone, seeds: { M: [[32.5, 33.9]], R: [[29.4, rift(29.4)]] }, dead: { below: -400, s: 30.8, n: 31.9, w: 35.2, e: 35.75 },
    ways: [{ name: 'נהר הירדן', kind: 'river', pts: line(33.25, 32.88) }, { name: 'נהר הירדן', kind: 'river', pts: line(32.72, 31.75) }, { name: 'נחל הערבה', kind: 'stream', pts: line(30.1, 31.05) },
      { name: 'נחל הדוגמה', kind: 'stream', pts: [[32.0, 35.15], [32.02, 34.9], [32.0, 34.6]] }, { name: 'Wadi sans nom hébreu', kind: 'stream', pts: [[31.5, 35.1], [31.5, 34.8]] }].filter(w => /[א-ת]/.test(w.name)) });
  cache = Object.assign(rainMeta('2000-01-01'), { fixture: { note: 'RELIEF D’ESSAI FABRIQUÉ — pas de vraies données', kinneret: [32.8, 35.5], west: [32.0, 35.0], south: [29.8, rift(29.8) - 0.02], negev: [30.5, 34.6], outside: [31.5, 35.9], east: [31.9, 35.42] } }, data);
  return cache;
}
