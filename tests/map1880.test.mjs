import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const code=readFileSync(new URL('../public/map1880.js',import.meta.url),'utf8');
const context=vm.createContext({URL});vm.runInContext(code,context);
const {validFeature,matches,safeUrl,tiles}=context.MDMap1880;
test('Map1880 only uses documented PEF tiles and HTTPS links',()=>{
 assert.equal(tiles,'https://tiles.map1880.com/pef1880/{z}/{x}/{y}.webp');
 assert.equal(safeUrl('javascript:alert(1)'),null);
 assert.equal(safeUrl('https://u:p@example.com'),null);
 assert.equal(safeUrl('https://archive.org/details/example/page/n1'),'https://archive.org/details/example/page/n1');
});
test('GeoJSON rejects malformed positions, non-point geometry and path injection',()=>{
 const point={geometry:{type:'Point',coordinates:[35.2,31.7]},properties:{id:'p17-birket-mamilla'}};
 assert.ok(validFeature(point));assert.equal(validFeature({...point,geometry:{type:'Point',coordinates:[999,31]}}),false);
 assert.equal(validFeature({...point,properties:{id:'../x'}}),false);
 assert.equal(validFeature({...point,geometry:{type:'Polygon',coordinates:[35,31]}}),false);
});
test('search supports Hebrew names, originals and aliases',()=>{
 const p={name:'Birket Mamilla',name_he:'בירכת ממילא',aliases:['Mamilla Pool']};
 assert.ok(matches(p,'BIRKET'));assert.ok(matches(p,'ממילא'));assert.ok(matches(p,'pool'));assert.equal(matches(p,'Haifa'),false);
});
test('attach, disable, isolate existing map and update opacity',()=>{
 class Elem{constructor(){this.children=[];this.listeners={};this.style={};this.hidden=false;this.value='';}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this[k]=v}addEventListener(k,v){this.listeners[k]=v}focus(){} }
 const body=new Elem(),head=new Elem();const attrs=new Set(),layers=new Set();
 const map={createPane:()=>new Elem(),removeLayer:x=>layers.delete(x),attributionControl:{addAttribution:x=>attrs.add(x),removeAttribution:x=>attrs.delete(x)}};
 const layer=()=>({options:{},on(){return this},addTo(m){layers.add(this);return this},setOpacity(x){this.options.opacity=x}});
 const L={tileLayer:(_url,opts)=>Object.assign(layer(),{options:opts}),markerClusterGroup:layer};
 const env=vm.createContext({URL,document:{head,body,createElement:()=>new Elem(),createTextNode:x=>x},localStorage:{getItem:()=> 'fr'}});
 vm.runInContext(code,env);
 const existing={};layers.add(existing);
 const {raster,panel}=env.MDMap1880.attach(map,L);
 assert.ok(panel.hidden);assert.equal(layers.size,1);assert.equal(raster.options.tileSize,512);assert.equal(raster.options.zoomOffset,-1);
 body.children[0].listeners.click();assert.equal(panel.hidden,false);
 const toggle=panel.children[1].children[0];toggle.checked=true;toggle.listeners.change();assert.ok(layers.has(raster));
 const slider=panel.children[2].children[1];slider.value='25';slider.listeners.input();assert.equal(raster.options.opacity,.25);
 toggle.checked=false;toggle.listeners.change();assert.equal(layers.has(raster),false);assert.ok(layers.has(existing));
});
