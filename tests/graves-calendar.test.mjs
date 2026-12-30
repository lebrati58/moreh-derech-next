import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const data=JSON.parse(readFileSync(new URL('../public/graves/expanded.json',import.meta.url)));
const base=JSON.parse(readFileSync(new URL('../public/graves/graves.json',import.meta.url)));
const map=readFileSync(new URL('../public/map.html',import.meta.url),'utf8');
const cal=readFileSync(new URL('../public/graves/calendar.js',import.meta.url),'utf8');
test('curated places and calendar-only records are distinct and sourced',()=>{
  const ids=new Set(base.places.map(o=>o.id));
  for(const p of data.places){assert.ok(!ids.has(p.id));ids.add(p.id);assert.equal(p.rel,'jewish');assert.ok(p.at&&p.atFr&&Number.isFinite(p.lat)&&Number.isFinite(p.lon));assert.ok(p.sources.length>=2);assert.ok(p.person.fr&&p.person.he);}
  for(const p of data.anniversaries){assert.ok(!ids.has(p.id));ids.add(p.id);assert.ok(p.sources.length);assert.ok(p.lat===undefined&&p.lon===undefined);if(p.mapId)assert.ok(ids.has(p.mapId));}
  assert.equal(data.anniversaries.find(p=>p.id==='ann-moshe').mapId,undefined);
  assert.equal(data.anniversaries.find(p=>p.id==='ann-solomon').h,undefined);
  assert.equal(data.anniversaries.find(p=>p.id==='ann-aaron').dateBasis,'scripture');
  assert.equal(data.patches.n3560891390.died,'1932-03-27');
  assert.equal(data.patches.n3560891390.bio,null);
  assert.equal(data.patches.n3560891390.who,null);
  assert.equal(data.patches.n3560888686.h.d,14);
  assert.equal(data.places.find(p=>p.id==='cur-avraham-kook').h.d,3);
  assert.equal(data.places.find(p=>p.id==='cur-ovadia').h.d,3);
});
test('both kinds of anniversary use the existing map and bilingual calendar',()=>{
 assert.match(map,/getJSON\('graves\/expanded.json'\)/);
 assert.match(map,/graves\/calendar\.html\?lang=/);
 assert.match(cal,/\(w\.anniversaries\|\|\[\]\)/);
 assert.match(cal,/o\.category==='bible'/);
 assert.match(cal,/365/);
 assert.match(cal,/Date non confirmée/);
 assert.match(cal,/Anniversaire du décès/);
});
