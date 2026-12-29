import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const code=readFileSync(new URL('../public/map1880.js',import.meta.url),'utf8');
const context=vm.createContext({URL});vm.runInContext(code,context);
const {validFeature,matches,safeUrl,tiles,typeOf,years,T}=context.MDMap1880;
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
test('unknown place types fall back to « other » and year ranges stay readable',()=>{
 assert.equal(typeOf({type:'spring'}),'spring');assert.equal(typeOf({type:'constructor'}),'other');assert.equal(typeOf({}),'other');
 assert.equal(years({first_year:1823,last_year:1881}),'1823–1881');assert.equal(years({first_year:1850,last_year:1850}),'1850');assert.equal(years({}),'');
});
test('every interface language has every text',()=>{
 const keys=Object.keys(T.he).sort();
 for(const l of ['he','fr','en','ru']){assert.deepEqual(Object.keys(T[l]).sort(),keys,l);assert.deepEqual(Object.keys(T[l].type),Object.keys(T.he.type),l);assert.equal(T[l].tabs.length,3);assert.equal(T[l].about.length,3);}
 assert.ok(!/[A-Za-z]{4,}/.test(JSON.stringify(Object.values(T.he).filter(v=>typeof v==='string'))),'pas de latin dans l’interface en hébreu');
});
