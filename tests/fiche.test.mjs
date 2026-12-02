// Fiches de guide : mise en forme des faits (Wikidata, OpenStreetMap) et notes saisies à la main.
import test from 'node:test';
import assert from 'node:assert/strict';
import { heDate, personFacts, siteFacts, cleanExtract } from '../tools/fiche-wiki.mjs';
import { osmFacts } from '../tools/osm-facts.mjs';
import { applyNotes, NOTES } from '../tools/fiche-notes.mjs';

const t = (time, precision) => ({ time, precision });
const id = q => ({ mainsnak: { snaktype: 'value', datavalue: { value: { id: q } } }, rank: 'normal' });
const tv = (time, precision) => ({ mainsnak: { snaktype: 'value', datavalue: { value: t(time, precision) } }, rank: 'normal' });

test('dates Wikidata en hébreu', () => {
  assert.equal(heDate(t('+1860-05-02T00:00:00Z', 11)), '2 במאי 1860');
  assert.equal(heDate(t('+1904-07-00T00:00:00Z', 10)), 'יולי 1904');
  assert.equal(heDate(t('+1135-00-00T00:00:00Z', 9)), '1135');
  assert.equal(heDate(t('-0100-00-00T00:00:00Z', 7)), 'המאה ה־1 לפנה״ס');
  assert.equal(heDate(t('-0040-01-01T00:00:00Z', 11)), '40 לפנה״ס');
  assert.equal(heDate(null), '');
});
test('faits : seulement des valeurs en hébreu, rien d’inventé', () => {
  const e = { claims: { P569: [tv('+1860-05-02T00:00:00Z', 11)], P19: [id('Q1781')], P570: [tv('+1904-07-03T00:00:00Z', 11)], P106: [id('Q1'), id('Q2'), id('Q3')] } };
  assert.deepEqual(personFacts(e, { Q1781: 'בודפשט', Q1: 'עיתונאי', Q2: 'Writer', Q3: 'מדינאי' }), [['נולד', '2 במאי 1860, בודפשט'], ['נפטר', '3 ביולי 1904'], ['עיסוק', 'עיתונאי, מדינאי']]);
  const s = { claims: { P31: [id('Q33506')], P571: [tv('+1965-05-11T00:00:00Z', 11)], P84: [id('Q7')], P2044: [{ mainsnak: { snaktype: 'value', datavalue: { value: { amount: '-212', unit: 'http://www.wikidata.org/entity/Q11573' } } }, rank: 'normal' }] } };
  assert.deepEqual(siteFacts(s, { Q33506: 'מוזיאון', Q7: 'אלפרד מנספלד' }), [['סוג', 'מוזיאון'], ['הוקם', '11 במאי 1965'], ['אדריכל', 'אלפרד מנספלד'], ['גובה', '212 מ׳ מתחת לפני הים']]);
  assert.deepEqual(personFacts({ claims: {} }, {}), []);
  assert.equal(cleanExtract('רבי שמעון בר יוחאי (בארמית: שמעון) היה תנא  . נולד בגליל (ראו גם: כאן).'), 'רבי שמעון בר יוחאי היה תנא. נולד בגליל.');
  assert.ok(cleanExtract('משפט ארוך מאוד. '.repeat(200)).length <= 900);
});
test('faits OpenStreetMap', () => {
  const f = osmFacts({ fee: 'yes', charge: '25 ILS', wheelchair: 'limited', toilets: 'yes', drinking_water: 'no', access: 'private', 'addr:street': 'הרצל', 'addr:housenumber': '12', 'addr:city': 'חיפה', operator: 'רשות הטבע והגנים', description: 'Nice place', start_date: '1936-05', ele: '-212', intermittent: 'yes', opening_hours: 'Su-Th 09:00-17:00; Sa off' });
  assert.deepEqual({ ...f, oh: undefined }, { fee: 1, charge: 25, wc: 2, toilets: 1, water: 0, access: 'private', op: 'רשות הטבע והגנים', addr: 'הרצל 12, חיפה', year: 1936, ele: -212, season: 1, oh: undefined });
  assert.equal(f.oh.days.length, 7);
  assert.equal(f.desc, undefined, 'description non hébraïque écartée');
  assert.equal(osmFacts({ name: 'x' }), null);
  assert.equal(osmFacts({ operator: 'National Parks Authority', ele: '9999' }), null);
});
test('notes de guide : posées au bon endroit, sinon signalées', () => {
  const [id0, n0] = Object.entries(NOTES.swim)[0];
  const d = { places: [{ id: id0, n: { he: 'עינות ' + n0.name } }, { id: 'x', n: { he: 'אחר' }, note: { temp: 'ישן' } }] };
  assert.deepEqual(applyNotes('swim', d), { n: 1, lost: [] });
  assert.equal(d.places[0].note.temp, n0.temp); assert.equal(d.places[0].note.name, undefined); assert.equal(d.places[1].note, undefined);
  assert.equal(applyNotes('swim', { places: [{ id: id0, n: { he: 'שם אחר לגמרי' } }] }).lost.length, 1);
  for (const L of Object.values(NOTES)) if (typeof L === 'object') for (const n of Object.values(L)) assert.ok(n.src && n.name, 'chaque note a une source');
});
