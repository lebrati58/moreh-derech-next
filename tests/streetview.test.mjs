import test from 'node:test';import assert from 'node:assert/strict';
import {project,anchorsFor,replaceAnchor,wrap} from '../public/streetview/core.js';
const meta={panoId:'pano-one',imageDate:'2026-01',lat:31.77655,lon:35.24343};
const a={...meta,targetId:'dome',heading:270,pitch:4};
test('angular anchor stays centred at every zoom and viewport size',()=>{for(const [w,h] of [[390,844],[844,390],[1280,800]])for(const z of [1,2,3,4])assert.deepEqual(project(a,{heading:270,pitch:4},z,w,h),{x:w/2,y:h/2});});
test('heading wraps around north and targets behind the camera disappear',()=>{assert.equal(wrap(359-1),-2);assert.equal(project({heading:180,pitch:0},{heading:0,pitch:0},1,500,500),null);assert.ok(project({heading:1,pitch:0},{heading:359,pitch:0},1,500,500).x>250);});
test('calibration never leaks to another panorama, image date or position',()=>{assert.equal(anchorsFor([a],meta,['dome']).length,1);for(const m of [{...meta,panoId:'pano-two'},{...meta,imageDate:'2026-02'},{...meta,lat:31.8}])assert.equal(anchorsFor([a],m,['dome']).length,0);assert.equal(anchorsFor([a],meta,['other']).length,0);});
test('invalid or corrupt stored coordinates cannot draw a label',()=>{for(const bad of [{pitch:NaN},{heading:Infinity},{pitch:95},{lat:null},{lon:'35'}])assert.equal(anchorsFor([{...a,...bad}],meta,['dome']).length,0);});
test('editing one anchor preserves other buildings and viewpoints',()=>{const other={...a,panoId:'pano-two'},second={...a,targetId:'other'};const rows=replaceAnchor([a,other,second],{...a,heading:280});assert.equal(rows.length,3);assert.equal(rows.find(x=>x.panoId==='pano-one'&&x.targetId==='dome').heading,280);});
