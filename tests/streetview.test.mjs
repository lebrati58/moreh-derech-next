import test from 'node:test';import assert from 'node:assert/strict';
import {project,anchorsFor,replaceAnchor,wrap} from '../public/streetview/core.js';
const meta={panoId:'pano-one',imageDate:'2026-01',lat:31.77655,lon:35.24343};
const a={...meta,targetId:'dome',heading:270,pitch:4};
test('angular anchor stays centred at every zoom and viewport size',()=>{for(const [w,h] of [[390,844],[844,390],[1280,800]])for(const z of [1,2,3,4])assert.deepEqual(project(a,{heading:270,pitch:4},z,w,h),{x:w/2,y:h/2});});
test('heading wraps around north and targets behind the camera disappear',()=>{assert.equal(wrap(359-1),-2);assert.equal(project({heading:180,pitch:0},{heading:0,pitch:0},1,500,500),null);assert.ok(project({heading:1,pitch:0},{heading:359,pitch:0},1,500,500).x>250);});
test('calibration never leaks to another panorama, image date or position',()=>{assert.equal(anchorsFor([a],meta,['dome']).length,1);for(const m of [{...meta,panoId:'pano-two'},{...meta,imageDate:'2026-02'},{...meta,lat:31.8}])assert.equal(anchorsFor([a],m,['dome']).length,0);assert.equal(anchorsFor([a],meta,['other']).length,0);});
test('invalid or corrupt stored coordinates cannot draw a label',()=>{for(const bad of [{pitch:NaN},{heading:Infinity},{pitch:95},{lat:null},{lon:'35'}])assert.equal(anchorsFor([{...a,...bad}],meta,['dome']).length,0);});
test('editing one anchor preserves other buildings and viewpoints',()=>{const other={...a,panoId:'pano-two'},second={...a,targetId:'other'};const rows=replaceAnchor([a,other,second],{...a,heading:280});assert.equal(rows.length,3);assert.equal(rows.find(x=>x.panoId==='pano-one'&&x.targetId==='dome').heading,280);});

import {readFileSync} from 'node:fs';
import {combineAnchors,destination,bearing,distance} from '../public/streetview/core.js';
const tours=JSON.parse(readFileSync(new URL('../public/streetview/tours.json',import.meta.url)));
const targets=JSON.parse(readFileSync(new URL('../public/panorama/panorama.json',import.meta.url))).targets;
test('ready tour has four source-linked building anchors on exactly one reviewed image',()=>{
 const t=tours.tours.find(t=>t.id==='rehavam');assert.ok(t);assert.equal(t.viewpointId,'n2696108582');assert.equal(t.anchors.length,4);
 assert.equal(anchorsFor(t.anchors,t,targets.map(x=>x.id)).length,4);
 for(const a of t.anchors){assert.equal(a.method,'editor-visual-alignment');assert.ok(targets.some(x=>x.id===a.targetId));assert.equal(a.panoId,t.panoId);assert.equal(a.imageDate,t.imageDate);}
 assert.equal(anchorsFor(t.anchors,{...t,imageDate:'2030-01'},targets.map(x=>x.id)).length,0);
});
test('a local correction replaces one shared anchor without hiding the remaining ready labels',()=>{
 const shared=tours.tours[0].anchors,personal={...shared[0],heading:123};
 const merged=combineAnchors(shared,[personal]);assert.equal(merged.length,4);assert.equal(merged.find(x=>x.targetId===personal.targetId).heading,123);
 assert.notEqual(shared[0].heading,123);
});
test('native projection metrics preserve the anchor centre across non-square screens',()=>{
 const p=project({heading:10,pitch:5},{heading:10,pitch:5},2,390,844,{f:800,cx:190,cy:420});assert.deepEqual(p,{x:190,y:420});
});
test('geodesic references for native viewport measurements retain their requested bearings',()=>{
 const origin={lat:31.7758637540962,lon:35.242841432991185};
 for(const h of [0,5,90,180,270,355]){const d=destination(origin,h),p={lat:d.lat,lon:d.lng};assert.ok(Math.abs(wrap(bearing(origin,p)-h))<1e-7);assert.ok(distance(origin,p)>99000);}
});

test('rollout queue covers the actual viewpoints without counting planned work as ready',()=>{
 const p=JSON.parse(readFileSync(new URL('../public/streetview/progress.json',import.meta.url)));
 const views=JSON.parse(readFileSync(new URL('../public/views/views.json',import.meta.url))).places;
 assert.equal(p.items.length,views.length);assert.equal(new Set(p.items.map(x=>x.viewpointId)).size,views.length);
 assert.deepEqual(new Set(p.items.map(x=>x.viewpointId)),new Set(views.map(x=>x.id)));
 const ready=p.items.filter(x=>x.status==='ready');assert.equal(ready.length,tours.tours.length);
 for(const r of ready)assert.ok(tours.tours.some(t=>t.id===r.tourId&&t.viewpointId===r.viewpointId));
 const pending=p.items.filter(x=>x.status==='pending');for(const r of pending){assert.ok(r.plannedDay>=1&&r.plannedDay<=15);assert.ok(r.plannedDate<='2026-12-28');assert.equal(r.reviewedAt,undefined);}
 assert.equal(p.dailyRequiredForWholeCatalog,Math.ceil(pending.length/15));
});

import {unproject} from '../public/streetview/core.js';
test('image clicks round trip to the same pixel across pitch, yaw wrap, zoom and viewport shapes',()=>{
 for(const [w,h] of [[390,844],[1363,936],[844,390]])for(const pov of [{heading:359,pitch:0},{heading:42,pitch:25},{heading:180,pitch:-30}])for(const z of [1,2,3]){
  const metrics={f:w*2**(z-2),cx:w/2,cy:h/2};
  for(const [x,y] of [[w/2,h/2],[w*.3,h*.4],[w*.7,h*.6]]){
   const a=unproject(x,y,pov,z,w,h,metrics),p=project(a,pov,z,w,h,metrics);assert.ok(p);assert.ok(Math.abs(p.x-x)<1e-8);assert.ok(Math.abs(p.y-y)<1e-8);
  }
 }
});

test('every shared visit has source-linked, unique anchors and a distinct source viewpoint',()=>{
 assert.equal(new Set(tours.tours.map(t=>t.id)).size,tours.tours.length);
 assert.equal(new Set(tours.tours.map(t=>t.viewpointId)).size,tours.tours.length);
 const views=JSON.parse(readFileSync(new URL('../public/views/views.json',import.meta.url))).places;
 for(const t of tours.tours){
  assert.ok(views.some(v=>v.id===t.viewpointId));assert.ok(t.anchors.length>0);
  assert.equal(new Set(t.anchors.map(a=>a.targetId)).size,t.anchors.length);
  assert.equal(anchorsFor(t.anchors,t,targets.map(x=>x.id)).length,t.anchors.length);
  for(const a of t.anchors){assert.ok(a.reviewedAt);assert.ok(targets.some(x=>x.id===a.targetId));}
 }
});

import vm from 'node:vm';
const appSource=readFileSync(new URL('../public/streetview/app.js',import.meta.url),'utf8');
const syncSource=appSource.slice(appSource.indexOf('async function syncMeta()'),appSource.indexOf('function aim()'));
function metaHarness(){
 let resolve,reject,calls=0;
 const response=new Promise((a,b)=>{resolve=a;reject=b;});
 const ctx=vm.createContext({expectedPano:'new',request:2,authFailed:false,root:{open:true},meta:null,viewer:{getPano:()=> 'old'},google:{maps:{StreetViewService:class {getPanorama(){calls++;return response;}}}},catalog:{targets:[]},AUTHOR:false,fill(){},draw(){},status(){},currentAnchors:()=>[],distance:()=>0});
 vm.runInContext(syncSource,ctx);return {ctx,resolve,reject,calls:()=>calls};
}
test('a previous viewer image cannot be attached to the newly selected viewpoint',async()=>{
 const h=metaHarness();await h.ctx.syncMeta();assert.equal(h.calls(),0);assert.equal(h.ctx.meta,null);
 h.ctx.viewer.getPano=()=> 'new';const pending=h.ctx.syncMeta();
 h.resolve({data:{imageDate:'2026-01',location:{latLng:{lat:()=>31, lng:()=>35}}}});
 await pending;assert.equal(h.ctx.meta.panoId,'new');assert.equal(h.ctx.meta.lat,31);
});
test('an old metadata failure cannot clear a newer viewpoint',async()=>{
 const h=metaHarness();h.ctx.viewer.getPano=()=> 'new';const pending=h.ctx.syncMeta();
 h.ctx.request=3;h.ctx.expectedPano='third';h.ctx.meta={panoId:'third'};
 h.reject(new Error('old request failed'));await pending;assert.equal(h.ctx.meta.panoId,'third');
});
