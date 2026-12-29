import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from '../tools/build-israel-timeline.mjs';
const data = JSON.parse(readFileSync(new URL('../public/israel-timeline.json',import.meta.url),'utf8'));
const js = readFileSync(new URL('../public/israel-timeline.js',import.meta.url),'utf8');
const keyOf = new Function(js.slice(js.indexOf('const BIG ='),js.indexOf('const keyBig ='))+'\nreturn keyOf;')();
const periods=['canaanite','iron','persian','hellenistic','hasmonean','herodian','roman','byzantine','conquest','umayyad','abbasid','fatimid','seljuk','crusader1','ayyubid','crusader2','mamluk','ottoman','mandate','israel'];
test('all 20 timeline periods have 5–15 visible events and at least 5 distinct years',()=>{
  for(const p of periods){const ev=data.events.filter(e=>keyOf(e)===p&&!e.timelineSecondary);
    assert.ok(ev.length>=5&&ev.length<=15,p+': '+ev.length);
    assert.ok(new Set(ev.map(e=>e.year)).size>=5,p+': distinct years');
  }
  assert.deepEqual(new Set(data.events.map(keyOf)),new Set(periods));
});
test('generated data matches source and all event locations and translations are valid',()=>{
  assert.deepEqual(data,build());
  assert.equal(new Set(data.events.map(e=>e.id)).size,data.events.length);
  data.events.forEach(e=>{assert.ok(Number.isFinite(e.lat)&&Number.isFinite(e.lon)&&e.lat>29&&e.lat<33.5&&e.lon>34&&e.lon<36,e.id);
    for(const l of ['he','fr','en','ru']){assert.ok(e.title[l],e.id+' title '+l);assert.ok(e.text[l],e.id+' text '+l);assert.ok(e.more[l]&&e.src[l],e.id+' details/source '+l);}
  });
});

test('exam revision marks 2–4 key dates per period, without hiding the full timeline',()=>{
  for(const p of periods){
    const ev=data.events.filter(e=>keyOf(e)===p&&e.examPriority);
    assert.ok(ev.length>=2&&ev.length<=4,p+': '+ev.length);
    assert.ok(ev.every(e=>!e.timelineSecondary&&e.kind==='fact'),p+': priority facts');
  }
  assert.match(js,/let cur = -1, selEra = keyOf\(E\[0\]\), battleOnly = false, quakeOnly = false, examOnly = false/);
});
