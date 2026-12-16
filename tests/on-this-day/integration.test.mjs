import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {rabinMemorial,effectiveCatalog,sitesFor,traditionalSites,select} from '../../public/on-this-day/model.js';
import {hebrew,addDays} from '../../public/on-this-day/calendar.js';
const data=name=>JSON.parse(readFileSync(new URL('../../public/on-this-day/'+name+'.json',import.meta.url)));
const base=data('reminders'),guide=data('guide'),people=data('people'),points=data('points'),streets=data('streets');
const {profiles,reminders}=effectiveCatalog(people,base,guide);
const expected={
 '2026-11-16':['דוד בן-גוריון'],
 '2027-07-25':['בנימין זאב הרצל','אליעזר קפלן'],
 '2027-08-03':["זאב ז'בוטינסקי",'רש"י'],
 '2026-10-23':['יצחק רבין'],
 '2027-06-04':['שמואל הנביא'],
 '2027-05-25':['שמעון בר יוחאי'],
 '2026-09-21':['זכריה בן יהוידע','רבי עקיבא'],
 '2026-12-20':['חגי הנביא','זכריה הנביא','מלאכי הנביא'],
 '2027-02-14':['משה רבנו'],
 '2026-12-30':['רמב"ם'],
 '2027-06-11':['דוד המלך']
};
const find=(iso,range,opts)=>select(profiles,reminders,{iso,range,...opts}).map(x=>x.key);
for (const [date,keys] of Object.entries(expected))test(date+' · '+keys.join(', '),()=>{
 for(const range of ['1','jewish','civil','7','30']) {
   const results=find(date,range);
   for(const k of keys) assert.ok(results.includes(k),k);
   assert.equal(results.length,new Set(results).size);
 }
 assert.deepEqual(find(addDays(date,-1),'tomorrow'),find(date,'1'));
});
test('no unknown dates, duplicate alerts, or LOW confidence by default',()=>{
 assert.equal(Object.keys(reminders).length,88);
 const rows=find(null,'all');
 assert.equal(rows.length,112);
 assert.equal(find(null,'all',{low:true}).length,118);
 assert.equal(Object.keys(people).filter(k=>!reminders[k]).length,30);
 assert.equal(find(null,'jewish').length,0);
 assert.ok(!rows.includes('מקס נורדאו'));
 assert.ok(!find('2027-03-16','1').includes('משה רבנו'));
 assert.ok(find('2027-03-16','1',{policy:'adar2'}).includes('משה רבנו'));
 assert.deepEqual(find('2027-05-25','1',{category:'hiloula'}),['שמעון בר יוחאי']);
});
test('guide coverage, provenance and strict reminder extensions',()=>{
 assert.deepEqual(Object.keys(guide).sort(),Object.keys(people).sort());
 for(const [k,v] of Object.entries(guide)){
  for(const field of ['bio','detail','question','answer','period'])assert.ok(v[field]?.trim(),k+' '+field);
  assert.ok(v.sources.length>0&&v.sources.every(s=>new URL(s.url).protocol==='https:'),k);
  if(v.dateVerified)assert.ok(reminders[k]&&['HIGH','MEDIUM'].includes(v.confidence),k);
  if(v.reminder){
    assert.deepEqual(Object.keys(v.reminder).sort(),['d','k','m','note']);assert.equal(v.reminder.k,'h');
    const h=hebrew(v.civil);assert.equal(h.m,v.reminder.m);assert.equal(h.d,v.reminder.d);
  }
 }
});
test('documented addresses require exact register tuples and evidence',()=>{
 assert.equal(points.length,5);
 for(const p of points){
  assert.ok(streets.some(([k,l,c])=>k===p.person&&l===p.label&&c===p.code),p.person);
  assert.equal(p.kind,'point');assert.ok(p.sources.length>=2);
  assert.equal(p.path.length,1);
  assert.ok(p.path.every(([lat,lng])=>lat>29&&lat<34&&lng>34&&lng<36));
 }
});
test('traditional sites, separate Zechariahs, no inferred grave or namesake',()=>{
 const graves=data('../graves/graves');
 const sites=[...sitesFor(profiles,graves),...traditionalSites(graves)];
 const site=k=>sites.find(s=>(s.persons||[s.person]).includes(k));
 assert.equal(site('זכריה הנביא').id,'n4902738128');
 assert.equal(site('זכריה בן יהוידע').id,'w288284733');
 assert.equal(site('שמואל הנביא').id,'w1302819576');
 assert.equal(site('משה רבנו'),undefined);
 assert.equal(site('יהוידע הכהן'),undefined);
 assert.ok(!sites.some(s=>['n3560891390','n8449509424','q188783'].includes(s.id)));
 assert.equal(new Set(sites.map(x=>x.id)).size,sites.length);
});

test('Rabin observance moves independently of the anniversary',()=>{
 assert.equal(rabinMemorial('2026-10-23'),'2026-10-22');
 assert.equal(rabinMemorial('2025-11-03'),'2025-11-03');
 assert.ok(find('2026-10-23','1').includes('יצחק רבין'));
 assert.ok(!find('2026-10-22','1').includes('יצחק רבין'));
});
