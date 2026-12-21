import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const D = JSON.parse(await readFile(new URL('../public/jerusalem3d/monuments.json', import.meta.url), 'utf8'));
test('questionnaires des fiches : format SPEC, 4 réponses distinctes, source du cours, quiz 3D toujours verrouillé', () => {
  assert.equal(D.quiz3dEnabled, false);
  const withQ = D.monuments.filter(m => m.questions && m.questions.length);
  assert.ok(withQ.length >= 5, 'fiches du Mont du Temple avec questions : ' + withQ.length);
  const seen = new Set(), pos = [0, 0, 0, 0];
  for (const m of withQ) {
    assert.ok(m.sources.some(s => /סיור 29/.test(s.label)), 'source סיור 29 sur la fiche ' + m.id);
    for (const q of m.questions) {
      assert.ok(!seen.has(q.id), 'id unique ' + q.id); seen.add(q.id);
      assert.equal(q.options.length, 4, q.id); assert.equal(new Set(q.options).size, 4, q.id);
      assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct <= 3, q.id); pos[q.correct]++;
      assert.ok([1, 2, 3].includes(q.level), q.id); assert.ok(q.q.length <= 160 && q.options.every(o => o.length <= 70), q.id);
      assert.ok(/[א-ת]/.test(q.q) && q.explanation.length > 10, q.id); assert.equal(q.src, 'סיור 29');
      assert.ok(!q.q.includes(q.options[q.correct]), 'la réponse ne doit pas être dans la question : ' + q.id);
    }
  }
  assert.ok(Math.max(...pos) <= Math.ceil(seen.size * 0.4), 'bonne réponse répartie sur les 4 positions : ' + pos);
});
