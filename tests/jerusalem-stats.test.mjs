// Statistiques de la Vieille Ville : cohérence interne (contrôles d'un statisticien).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const F = new URL('../public/jerusalem3d/stats.json', import.meta.url);
test('stats.json : ordres de grandeur et cohérence', { skip: !existsSync(F) && 'pas encore construit (workflow jerusalem-stats.yml)' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  // la Vieille Ville fait ~0,9 km² ; le mont du Temple ~0,14 km²
  assert.ok(d.oldCity.area > 800000 && d.oldCity.area < 1100000, 'Vieille Ville ' + d.oldCity.area + ' m²');
  if (d.temple) assert.ok(d.temple.area > 120000 && d.temple.area < 170000, 'mont du Temple ' + d.temple.area);
  assert.ok(d.oldCity.builtTotal > 0 && d.oldCity.builtTotal < d.oldCity.area, 'bâti < surface');
  const qs = Object.values(d.quarters); assert.ok(qs.length >= 3, 'quartiers');
  for (const q of qs) assert.ok(q.builtTotal <= q.area, q.he);
  let built = 0;
  for (const r of ['jewish', 'christian', 'muslim']) { const x = d.religions[r]; assert.ok(x.n > 0 && x.built >= 0 && x.mapped + x.points >= x.n, r); built += x.built; }
  assert.ok(built < d.oldCity.builtTotal, 'religieux < bâti total');
});
