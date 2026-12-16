import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {searchIndex, normalize, ambiguousStreet} from '../../public/on-this-day/registry.js';

const load = file => JSON.parse(readFileSync(new URL('../../public/on-this-day/'+file+'.json',import.meta.url),'utf8'));
const people = load('people'), reminders = load('reminders'), streets = load('streets');
const search = searchIndex(people, streets);

test('Strict reminders, distinct identities and 32 people with no invented date', () => {
  assert.equal(Object.keys(people).length,118);
  assert.equal(new Set(Object.values(people).map(p=>p.id)).size,118);
  assert.equal(Object.keys(reminders).length,86);
  for (const [key,item] of Object.entries(reminders)) {
    assert.ok(people[key]);
    assert.deepEqual(Object.keys(item).sort(),['d','k','m','note']);
    assert.equal(item.k,'h');
    assert.ok(Number.isInteger(item.d) && item.d>=1 && item.d<=30);
    assert.ok('tishrei cheshvan kislev tevet shevat adar adar2 nisan iyar sivan tamuz av elul'.split(' ').includes(item.m));
  }
  for (const [key,p] of Object.entries(people)) {
    assert.equal(p.initialConfidence==='UNKNOWN',!reminders[key]);
    assert.equal(p.names.he,key);
    for (const lang of ['fr','en','ru']) assert.ok(p.names[lang]);
    assert.ok(p.sources.length && p.sources.every(s=>new URL(s.url).protocol==='https:'));
  }
  assert.equal(Object.values(people).filter(p=>p.initialConfidence==='LOW').length,5);
  assert.equal(people['זכריה בן הקצב'].category,'sages');
  assert.deepEqual(search('יהויada'),new Set(['יהוידע הכהן']));
  assert.deepEqual(search('זכריה'),new Set(['זכריה בן הקצב','זכריה הנביא','זכריה בן יהוידע']));
  assert.equal(people['עפרה חזה'].adar,'adar1');
  assert.equal(people['מנחם בגין'].adar,'adar2');
  assert.equal(people['משה רבנו'].adar,undefined);
});

test('The CSV snapshot retains original labels, codes and unattributed rows', () => {
  assert.equal(streets.length,15450);
  assert.equal(streets.filter(([key])=>!key).length,12360);
  assert.equal(new Set(streets.map(row=>row[2])).size,714);
  const cities=new Map();
  for (const [key,label,code,name] of streets) {
    assert.ok(label && name && typeof code ==='string');
    if(!key) continue;
    assert.ok(people[key]);
    if(!cities.has(key)) cities.set(key,new Set());
    cities.get(key).add(code);
  }
  assert.equal(cities.size,106);
  for (const codes of cities.values()) assert.ok(codes.size>=20);
  assert.ok(streets.some(([key,label,code])=>key==='דוד בן-גוריון'&&label==='שדרות בן גוריון'&&code==='5000'));
  assert.equal(searchIndex(people,[['','הרצל','5000','תל אביב']])('הרצל','5000').size,0);
});

test('Hebrew punctuation, prefixes, titles, first and last names, transliteration', () => {
  assert.equal(normalize(' שד׳  בֶּן־גּוּרִיּוֹן '),'בן גוריון');
  assert.equal(normalize('סמטת הרב קוק'),'קוק');
  const cases = {
    'דוד בן-גוריון':['דוד בן גוריון','בן גוריון','שד בן גוריון','שדרות בן גוריון','דרך בן גוריון','בן גוריון דוד','David Ben-Gourion','Ben Gurion Boulevard','Бен-Гурион'],
    'בנימין זאב הרצל':['הרצל','בנימין זאב הרצל','שדרות הרצל','דרך הרצל','Theodor Herzl','Théodore Herzl'],
    'יצחק רבין':['רבין','יצחק רבין','רבין יצחק','דרך יצחק רבין','Itzhak Rabin'],
    "זאב ז'בוטינסקי":["ז'בוטינסקי",'זבוטינסקי','זאב ז׳בוטינסקי','Jabotinsky'],
    'רמב"ם':['רמב״ם','דרך הרמב"ם','Maïmonide','Maimonides'],
  };
  for (const [expected,queries] of Object.entries(cases)) {
    for (const q of queries) assert.deepEqual(search(q),new Set([expected]),q);
  }
});

test('A person search does not authorize a street assignment', () => {
  for (const label of ['רחוב גורדון','שד רוטשילד','הרב הרצוג','דרך אשכול','סמ יונה','Gordon Street']) {
    assert.ok(ambiguousStreet(label));
    if (label!=='הרב הרצוג') assert.equal(search(label).size,0);
  }
  assert.equal(search('Gordon Street','5000').size,0);
  assert.ok(search('Aaron David Gordon').has('אהרן דוד גורדון'));
});

test('Five cities, scoped jointly by code and local street label', () => {
  for (const [code,q,count] of [['3000','Jérusalem',91],['5000','Tel Aviv',83],['4000','Haïfa',71],['2600','Eilat',2],['8000','Цфат',18]]) {
    const result=search('',code);
    assert.equal(result.size,count);
    assert.deepEqual(search(q),result);
    assert.deepEqual(result,new Set(streets.filter(row=>row[0] && row[2]===code).map(row=>row[0])));
  }
  assert.deepEqual(search('Ben Gurion Tel Aviv'),new Set(['דוד בן-גוריון']));
  assert.equal(search('בן גוריון','2600').size,0);
});
