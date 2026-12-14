// Questions du jeu de classe : la phrase doit se comprendre sans le titre affiché au-dessus (lieu, période),
// et la bonne réponse ne doit pas contredire l'explication. Garde-fou après l'audit du 14/12/2026.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
const json = async p => JSON.parse(await read(p));
const ctx = { Math, JSON, Object, Array, Date, String, Number, isFinite };
vm.createContext(ctx);
vm.runInContext(await read('public/history-data.js'), ctx);
vm.runInContext(await read('public/campus/campus-core.js'), ctx);
const C = ctx.MDCampus;
const BANK = C.buildBank({ tours: await json('public/guided-quiz.json'), H: ctx.MDHistory, history: await json('public/history-events.json'), arch: await json('public/architecture/data.json'),
  catalog: await json('public/siyurim-catalog.json'), lessons: await json('public/campus/lessons.json') });
const byId = id => BANK.find(q => q.id === id);

// id → mot qui doit figurer dans la phrase (le lieu ou le sujet que le titre donnait seul)
const ANCHORS = { 't:D11-1': 'כתף הינום', 't:D12-2': 'בית השרוף', 't:D19-2': 'בית שאן', 't:D17-2': 'נמרוד', 't:D16-3': 'ציפורי',
  't:N19-2-12': 'כוכב הירדן', 't:N16-2-12': 'ציפורי', 't:N15-2-11': 'קיסריה', 't:N10-3-13': 'גווילי האש', 't:PN-16': 'פאטר נוסטר',
  'l:har-hazeitim-cen-4': 'חדר הסעודה האחרונה', 'l:har-hazeitim-cen-9': 'חדר הסעודה האחרונה', 'l:har_hazeitim-008': 'העלייה',
  'l:har-hazeitim-geth-8': 'כנסיית כל העמים', 'l:medieval-040': 'הראשון' };
test('questions corrigées : le lieu / le sujet est dans la phrase', () => {
  for (const [id, word] of Object.entries(ANCHORS)) { const q = byId(id); assert.ok(q, id); assert.ok(q.text.includes(word), `${id} : « ${q.text} » ne contient pas « ${word} »`); }
});
test('חדר הסעודה האחרונה : la clé de réponse suit l’explication (צלבנים, 1524)', () => {
  const a = byId('l:har-hazeitim-cen-7'), b = byId('l:har-hazeitim-cen-8');
  assert.equal(a.options[a.correct], 'הצלבנים');
  assert.equal(b.options[b.correct], '1524');
});
test('aucune question ne se termine par un lieu sans nom (« … באתר ? », « … במקום ? »)', () => {
  const bare = BANK.filter(q => (q.src === 'tours' || q.src === 'lessons') && /(^|\s)(באתר|במקום|בעיר|בחדר|במבצר)\s*\?$/.test(q.text));
  assert.equal(bare.length, 0, bare.map(q => q.id + ' ' + q.text).join(' | '));
});
