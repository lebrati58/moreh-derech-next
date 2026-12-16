import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, hebrew, jerusalemDay, leap, matches, sunset, toCivil } from '../../public/on-this-day/calendar.js';

test('ICU conversions against independent pyluach fixtures for the 11 guide dates', () => {
  const anchors = [
    ['2026-11-16', 6, 'kislev'], ['2027-07-25', 20, 'tamuz'], ['2027-08-03', 29, 'tamuz'],
    ['2026-10-23', 12, 'cheshvan'], ['2027-06-04', 28, 'iyar'], ['2027-05-25', 18, 'iyar'],
    ['2026-09-21', 10, 'tishrei'], ['2026-12-20', 10, 'tevet'], ['2027-02-14', 7, 'adar1'],
    ['2027-03-16', 7, 'adar2'], ['2026-12-30', 20, 'tevet'], ['2027-06-11', 6, 'sivan']
  ];
  for (const [iso, d, m] of anchors) {
    const date = { d, m, y: 5787 };
    assert.deepEqual(hebrew(iso), date);
    assert.equal(toCivil(date), iso);
  }
  assert.deepEqual(hebrew('1973-12-01'), { d: 6, m: 'kislev', y: 5734 });
});

test('29 and 30 day months, New Year, impossible dates', () => {
  for (const m of ['cheshvan', 'kislev']) {
    assert.equal(toCivil({ d: 30, m, y: 5784 }), null);
    assert.equal(toCivil({ d: 30, m, y: 5785 }), m === 'cheshvan' ? '2024-12-01' : '2024-12-31');
  }
  assert.equal(toCivil({ d: 30, m: 'adar2', y: 5787 }), null);
  assert.equal(toCivil({ d: 30, m: 'adar1', y: 5787 }), '2027-03-09');
  assert.equal(toCivil({ d: 7, m: 'adar2', y: 5786 }), null);
  assert.equal(toCivil({ d: 7, m: 'adar', y: 5787 }), null);
  assert.equal(toCivil({ d: 0, m: 'sivan', y: 5787 }), null);
  assert.throws(() => hebrew('2026-02-29'), RangeError);
  assert.deepEqual(hebrew(addDays('2026-09-11', 1)), { d: 1, m: 'tishrei', y: 5787 });
  assert.equal(addDays('2024-03-01', -1), '2024-02-29');
});

test('Adar I or II metadata overrides the selected preference, common years use one Adar', () => {
  assert.equal(leap(5786), false);
  assert.equal(leap(5787), true);
  const common = hebrew('2026-02-24');
  const first = hebrew('2027-02-14');
  const second = hebrew('2027-03-16');
  const plain = { d: 7, m: 'adar' };
  const explicit = { ...plain, adar: 'adar1' };
  const later = { d: 7, m: 'adar2' };
  for (const entry of [plain, explicit, later]) assert.ok(matches(entry, common));
  assert.ok(matches(plain, first));
  assert.ok(!matches(plain, second));
  assert.ok(matches(plain, second, 'adar2'));
  assert.ok(matches(explicit, first, 'adar2'));
  assert.ok(!matches(explicit, second, 'adar2'));
  assert.ok(matches(later, second));
  assert.ok(!matches(later, first));
  assert.ok(!matches(null, first));
});

// https://www.timeanddate.com/sun/israel/{city}?month={month}&year=2026
for (const [city, iso, lat, lng, time] of [
  ['jerusalem', '2026-12-16', 31.778, 35.235, '16:37+02:00'],
  ['tel-aviv', '2026-06-21', 32.08, 34.78, '19:50+03:00'],
  ['haifa', '2026-06-21', 32.79, 34.99, '19:51+03:00'],
  ['eilat', '2026-06-21', 29.55, 34.95, '19:43+03:00'],
  ['safed', '2026-06-21', 32.96, 35.5, '19:49+03:00']
]) {
  test(city + ' sunset within one minute of the published table', () => {
    const instant = sunset(iso, lat, lng);
    assert.ok(Math.abs(instant - Date.parse(iso + 'T' + time)) < 60000);
    assert.equal(jerusalemDay(new Date(+instant - 1), lat, lng), iso);
    assert.equal(jerusalemDay(instant, lat, lng), addDays(iso, 1));
  });
}

test('live date defaults to Jerusalem, while a planned visit stays on the chosen day', () => {
  const now = new Date('2026-12-19T17:00:00+02:00');
  assert.equal(jerusalemDay(now), '2026-12-20');
  assert.equal(hebrew(jerusalemDay(now)).d, 10);
  assert.equal(hebrew('2026-12-19').d, 9);
  assert.equal(jerusalemDay(new Date('2026-12-19T22:05:00Z')), '2026-12-20');
  assert.equal(jerusalemDay(new Date('2026-06-21T21:05:00Z')), '2026-06-22');
  for (const day of ['2026-03-27', '2026-10-25']) {
    assert.equal(jerusalemDay(new Date(day + 'T04:00:00Z')), day);
    assert.equal(jerusalemDay(new Date(day + 'T20:00:00Z')), addDays(day, 1));
  }
});
