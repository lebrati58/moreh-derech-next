// Fiche רט״ג « חמת טבריה » (brochure anglaise, 2 pages, texte extrait) : même format que les fiches du journal quotidien.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => JSON.parse(readFileSync(new URL('../' + p, import.meta.url), 'utf8'));
const id = 'e37700b9fa58';
const f = read('content/rtg/facts/' + id + '.json');

test('fiche חמת טבריה : cinq repères, un conseil, trois stations, trois exercices (niveaux 1, 2, 3)', () => {
  assert.equal(f.id, id);
  assert.equal(f.items.filter(i => i.kind === 'fact').length, 5);
  assert.equal(f.items.filter(i => i.kind === 'tip').length, 1);
  assert.equal(f.stations.length, 3);
  assert.deepEqual(f.questions.map(q => q.level), [1, 2, 3]);
  assert.deepEqual(f.review.pages, [2]);
});

test('fiche חמת טבריה : chaque fait cite une page et une citation, et le texte affiché est en hébreu', () => {
  for (const it of f.items) {
    assert.equal(it.page, 2);
    assert.ok(it.quote && !it.quote.includes('\n'), 'citation sur une seule ligne');
    assert.ok(/[\u0590-\u05FF]/.test(it.he), 'texte hébreu');
    assert.ok(!/[A-Za-z]{3,}/.test(it.he), 'aucun mot latin dans le texte affiché');
  }
  for (const s of f.stations) assert.ok(!/[A-Za-z]/.test(s.he), 'station en hébreu');
  for (const q of f.questions) {
    assert.ok(!/[A-Za-z]/.test(q.q));
    for (const e of q.expected) assert.ok(!/[A-Za-z]/.test(e));
  }
});

test('fiche חמת טבריה : les horaires et les chiffres d’un document non daté ne sont pas repris', () => {
  const text = JSON.stringify(f);
  assert.ok(!/8:00|17:00|16:00|04-6725287/.test(text), 'pas d’horaires ni de téléphone : brochure de 2016, sans date sur la page');
});
