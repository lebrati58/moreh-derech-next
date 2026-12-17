import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const SRC = JSON.parse(readFileSync(new URL('../content/geology/places.src.json', import.meta.url), 'utf8'));
const TYPES = ['magma', 'sed', 'meta', 'tect', 'karst', 'soil', 'coast'];
test('geology : chaque lieu a un type, un titre Wikipédia et des phrases du cours avec leur source', () => {
  const srcIds = new Set(SRC.sources.map(s => s.id)), ids = new Set();
  for (const s of SRC.sources) assert.match(s.url, /^https:\/\/(docs|drive)\.google\.com\//, s.id);
  assert.ok(SRC.places.length >= 30);
  for (const p of SRC.places) {
    assert.ok(!ids.has(p.id), p.id); ids.add(p.id);
    assert.match(p.he, /[א-ת]/, p.id); assert.ok(p.wiki, p.id); assert.ok(TYPES.includes(p.t), p.id + ' ' + p.t);
    assert.ok(!('lat' in p) && !('lon' in p), 'aucune coordonnée saisie à la main : ' + p.id);
    assert.ok(p.facts.length >= 1, p.id);
    for (const f of p.facts) { assert.ok(srcIds.has(f.src), p.id); assert.match(f.text, /[א-ת]/); assert.doesNotMatch(f.text, /[a-zA-Z]{3,}/, 'hébreu seulement : ' + p.id); }
  }
});
test('geology : la Judée-Samarie et le Golan sont dans la liste', () => {
  const ids = SRC.places.map(p => p.id);
  for (const id of ['harei-yehuda', 'shomron', 'midbar-yehuda', 'bikat-hayarden', 'ramat-hagolan']) assert.ok(ids.includes(id), id);
});
const F = new URL('../public/geology/geology.json', import.meta.url);
test('geology.json : lieux dans le cadre, textes identiques à la source', { skip: !existsSync(F) && 'pas encore construit' }, () => {
  const d = JSON.parse(readFileSync(F, 'utf8')), byId = Object.fromEntries(SRC.places.map(p => [p.id, p]));
  assert.ok(d.places.length >= 25, 'au moins 25 lieux placés (' + d.places.length + ')');
  for (const p of d.places) {
    assert.ok(p.lat > 29.4 && p.lat < 33.45 && p.lon > 34.2 && p.lon < 35.95, p.id);
    assert.deepEqual(p.facts, byId[p.id].facts, p.id); assert.match(p.wp, /^he:/, p.id);
  }
  const has = id => d.places.some(p => p.id === id);
  assert.ok(['harei-yehuda', 'shomron', 'midbar-yehuda', 'bikat-hayarden'].filter(has).length >= 2, 'Judée-Samarie couverte');
  assert.equal(d.places.length + d.unplaced.length, SRC.places.length);
});

await import('../public/geology/field.js');
const field = globalThis.MDGeology;
test('formation et failles utilisent les couches GSI en longitude / latitude', () => {
  const point = new URL(field.query(13, [34.77, 30.83]));
  assert.equal(point.hostname, 'egozi.gsi.gov.il');
  assert.match(point.pathname, /FeatureServer\/13\/query$/);
  assert.equal(point.searchParams.get('geometry'), '34.77,30.83');
  assert.equal(point.searchParams.get('inSR'), '4326');
  assert.equal(point.searchParams.get('returnGeometry'), 'false');
  assert.equal(point.searchParams.has('maxAllowableOffset'), false);
  const faults = new URL(field.query(5, [34.6,30.7,34.9,30.9],13));
  assert.match(faults.pathname, /FeatureServer\/5\/query$/);
  assert.equal(faults.searchParams.get('geometryType'), 'esriGeometryEnvelope');
  assert.ok(+faults.searchParams.get('maxAllowableOffset') > 0);
});
test('hors connexion, respecter les trous, les îlots et les limites de la zone', () => {
  const rect = (x,y,k) => [[x,y],[x+k,y],[x+k,y+k],[x,y+k],[x,y]];
  const a = [rect(0,0,8),rect(2,2,2)], b = [rect(10,10,2)];
  const geom = {type:'MultiPolygon',coordinates:[a,b]};
  assert.ok(field.contains(geom,1,1));
  assert.ok(!field.contains(geom,3,3));
  assert.ok(field.contains(geom,11,11));
  assert.ok(!field.contains(geom,9,9));
  assert.ok(!field.inside([0,0,8,8],11,11));
  assert.ok(!field.contains(null,1,1));
});
test('les fiches ne déduisent aucun âge de la proximité d’un site', () => {
  assert.equal(field.context({code_geo50:999999,symbol:'Em'}),null);
  assert.equal(field.lesson({code_geo50:999999}), '');
  assert.match(field.lesson({code_geo50:195}),/Craie à nodules/);
  assert.match(field.lesson({code_geo50:482}),/634 ± 5/);
  const same = {properties:{code_geo50:195,ordercode:3000}};
  assert.equal(field.unique([same,same]).length,1);
});
test('appliquer les couleurs du service, refuser les canaux hors plage', () => {
  const item = (value,color) => ({value,symbol:{color}});
  const result=field.palette({drawingInfo:{renderer:{uniqueValueInfos:[
    item('195',[255,230,100,255]),item('0',[0,-1,440])
  ]}}});
  assert.deepEqual(result,{'195':'rgb(255,230,100)'});
});
test('les ressources de géologie sont prévues dans le cache de la carte', () => {
  const sw=readFileSync(new URL('../public/sw.js',import.meta.url),'utf8');
  for(const name of ['field.js?v=2','field.css?v=2','terrain.js?v=1','geology.json']){
    assert.ok(sw.includes("'./geology/"+name+"'"));
  }
});

test('carte géologique · accès direct au point, GPS facultatif, filtres dans les options', async () => {
  const {runInNewContext} = await import('node:vm');
  const script = readFileSync(new URL('../public/geology/field.js',import.meta.url),'utf8');
  const bar = {
    children:[], contains(node){return this.children.includes(node);},
    prepend(...nodes){this.children.unshift(...nodes);}
  };
  const sites = {append(node){this.filters=node;}}, filters = {};
  const content = {querySelector(s){return s==='#geo-sites'?sites:null;}};
  const dialog = {
    querySelector(s){return s==='.geo-content'?content:{};},
    showModal(){this.open=true;},close(){this.open=false;this.onclose();},
    addEventListener(k,v){this['on'+k]=v;},setAttribute(){}
  };
  const map = {
    createPane:()=>({style:{}}),attributionControl:{addAttribution(){},removeAttribution(){}},
    on(){},off(){},getZoom:()=>9,getBounds:()=>({}),distance:()=>90000,setView(ll){this.ll=ll;}
  };
  let request, geoCalls=0, permit=false;
  const env = {
    document:{body:{append(){}},createElement:t=>t==='dialog'?dialog:{setAttribute(){}}},
    L:{canvas(){},latLng:(lat,lng)=>({lat,lng}),circleMarker:()=>({addTo:()=>({remove(){}})})},
    navigator:{onLine:true,geolocation:{getCurrentPosition(ok,fail){
      geoCalls++;
      if(!permit)return fail({code:1});
      ok({coords:{latitude:30.83,longitude:34.77,accuracy:9}});
    }}},
    fetch:async url=>{
      request = new URL(url).searchParams.get('geometry');
      const properties = {code_geo50:195,name_heb:'מור',symbol:'symbol-test'};
      return {ok:true,json:async()=>({features:[{properties}]})};
    },AbortController,URLSearchParams,setTimeout,clearTimeout
  };
  runInNewContext(script,env);
  const ui=env.MDGeology.mount(map,bar,()=>null,()=>{},filters);
  ui.sync(true);ui.sync(true);
  assert.equal(bar.children.length,3);
  const [hint,gps,options]=bar.children;
  assert.match(hint.textContent,/געו במפה/);
  options.onclick();
  assert.equal(sites.filters,filters);
  assert.match(content.innerHTML,/תבליט 3D/);
  dialog.close();
  ui.identify({lat:31.2,lng:35.1});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(request,'35.1,31.2');
  const [short,more]=content.innerHTML.split('<details><summary>מידע נוסף ומקורות');
  assert.match(short,/קירטון ובו גושי צור/);
  assert.doesNotMatch(short,/symbol-test|31.20000/);
  assert.match(more,/symbol-test/);
  dialog.close();
  assert.equal(geoCalls,0);
  gps.onclick();
  assert.match(content.innerHTML,/בחירה במפה/);
  assert.equal(request,'35.1,31.2');
  dialog.close();
  permit=true;
  gps.onclick();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(request,'34.77,30.83');
  assert.equal(map.ll.lat,30.83);
  assert.match(content.innerHTML,/דיוק המיקום כ־9/);
  ui.sync(false);
  assert.equal(dialog.open,false);
});
