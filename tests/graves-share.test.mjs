import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const graves=JSON.parse(read('graves/graves.json'));
const ctx={window:{},grIsFr:true};
runInNewContext(read('graves/fr-names.js'),ctx);
runInNewContext(read('graves/fr-content.js'),ctx);
const script=read('map.html');
const helpers=script.slice(script.indexOf('function grName(o)'),script.indexOf('/* hiloula : date'));
runInNewContext(helpers,ctx);
const dates=script.slice(script.indexOf('function grFr(dt)'),script.indexOf('function grHilHtml'));
runInNewContext(dates,ctx);
test('French names and date display preserve the source IDs and calendar',()=>{
  const jewish=graves.places.filter(o=>o.rel==='jewish');
  assert.ok(jewish.length>=220);
  for(const [id,name] of Object.entries(ctx.window.MDGravesFR)){
    assert.ok(jewish.some(o=>o.id===id),id);
    assert.ok(name && !/[א-ת]/.test(name),id);
  }
  const rambam=jewish.find(o=>o.id==='n2404045955');
  assert.equal(ctx.grName(rambam),'Tombe du Rambam (Maïmonide)');
  assert.equal(ctx.grDateLabel(rambam.h),'20 Tévet');
  assert.equal(ctx.grDays(14),'Dans 14 jours');
  ctx.grIsFr=false;
  assert.equal(ctx.grName(rambam),rambam.n.he);
  assert.equal(ctx.grDateLabel(rambam.h),rambam.h.he);
});
test('language override and focus are explicit without modifying saved filter or language',()=>{
  assert.match(read('i18n.js'),/new URLSearchParams\(location.search\).get\('lang'\)/);
  assert.match(script,/if\(grFocus\)\{layers=\{graves:true\};lgOpen=\{\};\}/);
  assert.match(script,/grOn\[k\]=k==='jewish'/);
});
