import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const annual=JSON.parse(read('graves/annual.json')),base=JSON.parse(read('graves/graves.json')),expanded=JSON.parse(read('graves/expanded.json')),cal=read('graves/calendar.js');
const lengths={tishrei:30,cheshvan:30,kislev:30,tevet:29,shevat:30,adar:29,nisan:30,iyar:29,sivan:30,tamuz:29,av:30,elul:29};
test('all 355 ordinary date positions and leap day 30 Adar I are sourced',()=>{
 const dates=new Set(annual.anniversaries.map(o=>o.h.m+'-'+o.h.d));
 for(const [m,n] of Object.entries(lengths))for(let d=1;d<=n;d++)assert.ok(dates.has(m+'-'+d),m+'-'+d);
 assert.ok(dates.has('adar1-30'));
 const ids=new Set();
 for(const o of annual.anniversaries){
   assert.ok(!ids.has(o.id),o.id);ids.add(o.id);
   assert.ok(o.person.he&&o.person.fr&&!/[\u0590-\u05ff\u0600-\u06ff]/.test(o.person.fr),o.id);
   assert.ok(o.sources.length&&o.sources.every(s=>s.startsWith('https://')),o.id);
   assert.ok(!('lat' in o)&&!('lon' in o),o.id);
   if(o.dateBasis==='directories')assert.ok(o.sourceCount>=2);
   if(o.category==='bible')assert.equal(o.dateBasis,'tradition');
 }
});
function boot(lang='fr',date='2026-12-30',withAnnual=true){
 const window={};new Function('window',read('graves/fr-names.js')+'\n'+read('graves/fr-content.js'))(window);
 const nodes={};
 class E{
   constructor(){this.children=[];this._text='';this.value='';this.hidden=false;}
   set textContent(v){this._text=String(v);this.children=[];}
   get textContent(){return this._text+this.children.map(c=>c.textContent).join(' ');}
   get childNodes(){return this.children;}
   append(...cs){this.children.push(...cs);}
   replaceChildren(...cs){this.children=cs;this._text='';}
   setAttribute(k,v){this[k]=v;}
 }
 const document={documentElement:{},getElementById:id=>nodes[id]??=new E(),createElement:()=>new E()};
 const location={search:'?lang='+lang+'&date='+date,pathname:'/graves/calendar.html',origin:'https://example.test'};
 const data={'graves.json':base,'expanded.json':expanded,'wikidata-anniversaries.json':{anniversaries:[]},'annual.json':withAnnual?annual:null};
 const fetch=async f=>({ok:!!data[f],json:async()=>data[f]});
 new Function('window','document','location','fetch','navigator',cal)(window,document,location,fetch,{});
 return new Promise(resolve=>setImmediate(()=>resolve(nodes)));
}
test('French daily and annual calendar covers normal and leap years, and labels uncertain Adar I',async()=>{
 const n=await boot();
 assert.match(n.count.textContent,/365\/365/);
 n.yearView.onclick();
 assert.match(n.yearInfo.textContent,/385\/385 jours de 5787/);
 const select=date=>{n.dateInput.value=date;n.dateInput.onchange();};
 select('2027-03-09');
 assert.match(n.hebrew.textContent,/30 Adar I 5787/);
 assert.match(n.results.textContent,/Graanboom/);
 select('2027-02-14');
 assert.match(n.hebrew.textContent,/Adar I/);
 assert.match(n.results.textContent,/certaines coutumes/);
 select('2027-10-03');
 assert.match(n.yearInfo.textContent,/\b(353|354|355)\/\1 jours de 5788/);
 n.all.onclick();
 assert.ok(n.results.children.length>480);
 assert.doesNotMatch(n.results.textContent,/[\u0590-\u05ff\u0600-\u06ff]/);
});
test('date basis is transparent and annual failure is visible',async()=>{
 const n=await boot('fr','2026-12-30',false);
 assert.match(n.count.textContent,/Base annuelle indisponible/);
 const h=await boot('he','2027-03-09');
 assert.match(h.results.textContent,/גראנבום/);
 assert.doesNotMatch(h.count.textContent,/Impossible/);
});
