import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { ANTIQ_TYPES } from '../tools/audit-map.mjs';
const F = new URL('../public/antiq/antiq.json', import.meta.url);
test('antiq.json : אתרי עתיקות nommés en hébreu, dans le cadre, typés, sans doublon', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8'));
  assert.match(d.license, /OpenStreetMap/);
  assert.ok(d.places.length >= 300, 'au moins 300 lieux (' + d.places.length + ')');
  const ids = new Set(), c = {};
  for (const p of d.places) {
    assert.match(p.n.he || '', /[א-ת]/, p.id);
    assert.doesNotMatch(p.n.he, /[؀-ۿ]/, p.id + ' : lettres arabes dans le nom');
    assert.ok(p.lat > 29.4 && p.lat < 33.4 && p.lon > 34.2 && p.lon < 35.95, p.id);
    assert.ok(ANTIQ_TYPES.includes(p.t), p.id + ' ' + p.t); c[p.t] = (c[p.t] || 0) + 1;
    if (p.per) for (const x of p.per) assert.match(x, /[א-ת]/, p.id + ' : période en hébreu');
    assert.ok(!ids.has(p.id), p.id); ids.add(p.id);
  }
  assert.deepEqual(c, d.counts, 'compteurs par type');
});

import { buildFinds, fmtYear } from '../tools/antiq-finds.mjs';
test('objets trouvés : seulement des noms en hébreu, datés et plafonnés', () => {
  const v = x => ({ value: x }), Q = n => v('http://www.wikidata.org/entity/' + n);
  const rows = [{ site: Q('Q1'), obj: Q('Q9'), he: v('מגילת ישעיהו'), tl: v('מגילה'), inc: v('-0150-01-01T00:00:00Z'), cl: v('מוזיאון ישראל') },
    { site: Q('Q1'), obj: Q('Q10'), he: v('Q10') }, { site: Q('Q1'), obj: Q('Q11'), he: v('Stele') }];
  for (let i = 0; i < 20; i++) rows.push({ site: Q('Q2'), obj: Q('Q5' + i), he: v('חפץ ' + 'אבגדהוזחטיכלמנסעפצקרשת'[i]) });
  const r = buildFinds(rows);
  assert.deepEqual(r.Q1, [{ he: 'מגילת ישעיהו', k: 'מגילה', m: 'מוזיאון ישראל', d: 'כ-150 לפנה״ס' }]);
  assert.equal(r.Q2.length, 12);
  assert.equal(fmtYear('0100-01-01T00:00:00Z'), 'כ-100 לספירה');
});
