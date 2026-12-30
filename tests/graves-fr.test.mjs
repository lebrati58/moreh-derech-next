import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const window={};new Function('window',read('graves/fr-names.js')+'\n'+read('graves/fr-content.js'))(window);
const F=window.MDGravesFrench, base=JSON.parse(read('graves/graves.json')), ext=JSON.parse(read('graves/expanded.json'));
const rows=base.places.filter(o=>o.rel==='jewish').map(o=>({...o,...ext.patches[o.id]})).concat(ext.places);
const script=read('map.html'),slice=(a,b)=>script.slice(script.indexOf(a),script.indexOf(b));
const nonFrench=/[\u0590-\u05ff\u0600-\u06ff]/;
test('Every French grave has a localized name, location and source notice if available',()=>{
 for(const o of rows){assert.notEqual(F.name(o),'Nom français non renseigné',o.id);assert.doesNotMatch(F.name(o),nonFrench,o.id);if(o.at){assert.notEqual(F.location(o),'Lieu de sépulture à préciser',o.id);assert.doesNotMatch(F.location(o),nonFrench,o.id);}if(o.bio||o.wk||o.description){assert.ok(F.biography(o),o.id);assert.doesNotMatch(F.biography(o),nonFrench,o.id);}}
});
test('All French grave sheets render without Hebrew or Arabic text',()=>{
 const run=new Function('window','records',[
 "const grIsFr=true,nodes={},$=id=>nodes[id]||(nodes[id]={innerHTML:'',addEventListener(){}}),esc=s=>String(s??'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),closeSheet=()=>{},wxFill=()=>{};",
 slice('var GR_REL=','var GR_TOMB='),
 slice('function grName','function visGr'),
 slice('function fImg','function fText'),
 slice('function fNav','/* météo en direct'),
 slice('function renderGrSheetFr','function renderGrSheet(p)'),
 "const failures=[];for(const o of records){renderGrSheetFr({p:o});if(/[\\u0590-\\u05ff\\u0600-\\u06ff]/.test(nodes.sheetHead.innerHTML+' '+nodes.sheetBody.innerHTML))failures.push(o.id);}return failures;"
 ].join('\n'));
 assert.deepEqual(run(window,rows),[]);
});
test('The French map uses only localized place labels and the calendar does not display secondary Hebrew names',()=>{
 assert.match(script,/lang:grFocus&&grIsFr\?'fr':'he'/);
 assert.match(read('he-labels.js'),/fr\?french:data/);
 assert.ok(Object.values(F.L).every(s=>!nonFrench.test(s)));
 assert.doesNotMatch(read('graves/calendar.js'),/c\.append\(elem\('div',o\.person\.he/);
 for(const o of ext.anniversaries)assert.doesNotMatch(o.person.fr,nonFrench,o.id);
});
