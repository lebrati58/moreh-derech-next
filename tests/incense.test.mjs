import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const read = path=>readFileSync(new URL('../public/'+path,import.meta.url),'utf8');
const root={};runInNewContext(read('incense.js'),root);
const {stops,create}=root.MDIncense;
test('Incense · huit étapes, deux villes associées, coordonnées et accès 3D cohérents',()=>{
  assert.equal(stops.filter(s=>s.number).map(s=>s.slug).join(' '),'moa qazra nekarot saharonim mahmal grafon avdat haluza');
  assert.equal(stops.filter(s=>!s.number).map(s=>s.slug).join(' '),'shivta mamshit');
  assert.equal(new Set(stops.map(p=>p.id)).size,10);
  for(const p of stops){
    assert.ok(p.lat>30.5&&p.lat<31.2&&p.lon>34.6&&p.lon<35.2&&p.he&&p.description&&/^https:/.test(p.url));
    if(p.model){
      const a=JSON.parse(read('sites3d/'+p.slug+'/geo.json')).anchors[p.slug];
      assert.ok(Math.hypot(a.lat-p.lat,a.lon-p.lon)<.00001);
    }
  }
  assert.equal(stops.filter(s=>s.model).length,4);
  const map=read('map.html');assert.match(map,/id:'heritage'.*ids:\['incense'/);
  assert.match(map,/incense\.sync\(on\('incense'\)/);
  for (const f of ['incense.js','sites3d/haluza/geo.json','sites3d/haluza/site.json']) assert.ok(read('sw.js').includes('./'+f));
});
test('Incense · deux tracés, filtre, masquage, fiches, carte et liste',()=>{
  let lines=[],pins=[],removed=0;
  const el=()=>({addEventListener(){},querySelector(){return {setAttribute(){}}}});
  const body=el(),head=el(),bar=el(), map={removeLayer(){removed++}};
  const L={layerGroup:()=>({addTo(){return this}}),divIcon:x=>x,polyline:pts=>({addTo(){lines.push(pts)}}),
    marker:loc=>({bindTooltip(){},on(){return this},addTo(){pins.push(loc)}})};
  const layer=create({map,L,head,body,bar,esc:v=>v,norm:v=>v.toLowerCase(),open(){},close(){},fit(){}});
  assert.equal(layer.sync(true,'',null).length,10);
  assert.equal(lines.map(l=>l.length).join(','),'7,7,2,2');assert.equal(pins.length,10);
  assert.equal(layer.sync(true,'haloutza',null).length,1);
  for(const p of stops){
    layer.sheet(p);assert.ok(head.innerHTML.includes(p.title));assert.ok(body.innerHTML.includes('לא לניווט'));
    assert.equal(body.innerHTML.includes('site3d.html?site='+p.slug),p.model);
    assert.ok(layer.cards('').includes(p.id));assert.equal(layer.find(p.id),p);
  }
  layer.sync(false,'',null);assert.equal(bar.hidden,true);assert.equal(removed,2);
});
test('Haluza · chaque repère correspond à une géométrie, un plan et une source archéologique',()=>{
 const d=JSON.parse(read('sites3d/haluza/site.json')),model=read('sites3d/negev.js');
 assert.equal(d.monuments.length,7);
 for(const m of d.monuments){
   assert.ok(model.includes("case '"+m.shape.part+"':"));
   assert.ok(m.sources.some(x=>x.url.includes('publications.dainst.org')));
   assert.equal(m.certainty,'reconstruction');
 }
});
