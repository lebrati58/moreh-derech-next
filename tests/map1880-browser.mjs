import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname,join,normalize } from 'node:path';
import assert from 'node:assert/strict';
// Browser regression test with synthetic fixtures; no external API requests or source excerpts.
// Live endpoints are separately checked against provider documentation.
const mk=(id,he,name,type,lat,lon,quotes)=>({type:'Feature',geometry:{type:'Point',coordinates:[lon,lat]},properties:{id,name,name_he:he,aliases:[],type,sheet:17,precision:'point',quotes,first_year:1823,last_year:1881,url:'https://map1880.com/place/'+id}});
const fixtureGeo={type:'FeatureCollection',features:[mk('test-place','אתר בדיקה','Test historical place','pool',31.78,35.22,12),mk('test-2','מעיין בדיקה','Test spring','spring',31.79,35.19,3),mk('test-3','חורבת בדיקה','Test ruin','ruin',31.75,35.24,1)]};
const fixtureDetail={...fixtureGeo.features[0].properties,quote_list:[1,2].map(n=>({author:'Test author '+n,title:'Test book',year:1880,visited:'1879–1880',page:'1',language:'en',source:'traveller',caution:n===2,text:'Synthetic test text, not a historical quotation.',translations:{he:{text:'טקסט בדיקה בלבד, לא ציטוט היסטורי. '.repeat(3),status:'machine'}},scan_url:'https://archive.org/details/test-fixture/page/n1',url:'https://map1880.com/#q=test-fixture'}))};
const ROOT=new URL('../public/',import.meta.url).pathname;
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webp':'image/webp','.png':'image/png'};
const server=createServer(async(req,res)=>{
 if(req.method==='POST'&&/\/rest\/v1\/rpc\//.test(req.url)){res.writeHead(200,{'content-type':'application/json'});return res.end('{"required":false,"ok":false,"documents":[],"routes":[]}')}
 const path=normalize(decodeURIComponent(new URL(req.url,'http://x').pathname)).replace(/^\/+/, '')||'index.html';
 try{res.writeHead(200,{'content-type':TYPES[extname(path)]||'application/octet-stream'});res.end(await readFile(join(ROOT,path)))}catch{res.end('not found')}
});
await new Promise(r=>server.listen(0,r));
const browser=await chromium.launch({executablePath:process.env.CHROME||'/opt/pw-browsers/chromium-1194/chrome-linux/chrome',args:['--no-sandbox']});
try{
 const tile=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88vLlfwAJFgPmWkm4cAAAAABJRU5ErkJggg==','base64');
 async function openMap(lang,width,height,query=''){
  const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,isMobile:width<900,hasTouch:width<900,serviceWorkers:'block'});
  const page=await ctx.newPage();page.setDefaultTimeout(12000);const errors=[],requests=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(l=>localStorage.setItem('mdl_mode_lang',l),lang);
  await page.route(/arcgisonline|openstreetmap|cartocdn/,r=>r.abort());
  await page.route('https://map1880.com/**',async r=>{requests.push(r.request().url());const payload=r.request().url().includes('geojson')?fixtureGeo:fixtureDetail;await r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(payload)});});
  await page.route('https://tiles.map1880.com/**',async r=>r.fulfill({contentType:'image/png',body:tile}));
  await page.goto('http://127.0.0.1:'+server.address().port+'/map.html?mode=guided'+query);
  await page.waitForSelector('#loading.gone');await page.waitForFunction(()=>window.MDHistory1880);
  return {ctx,page,errors,requests,shot:n=>process.env.SCREEN?page.screenshot({path:process.env.SCREEN+n+'.png'}):null};
 }
 for(const [lang,width,height] of [['he',412,804],['fr',360,700]]){
  const {ctx,page,errors,requests,shot}=await openMap(lang,width,height);
  const initial=await page.evaluate(()=>MDMapLayers());
  assert.equal(await page.locator('#lg_heritage #md1880Btn').count(),1,'historical filter belongs to Heritage');
  assert.equal(await page.locator('#md1880Btn').isVisible(),false,'collapsed by default');
  assert.equal(requests.length,0,'nothing requested before opt-in');
  await page.locator('#layers [data-group="heritage"]').click();await page.locator('#md1880Btn').click();
  assert.ok(await page.evaluate(()=>MDMap.hasLayer(MDHistory1880.raster)),'one tap shows the old map');
  assert.equal(await page.evaluate(()=>MDHistory1880.raster.options.opacity),1);
  await page.evaluate(()=>MDMap.setView([31.78,35.22],13));
  await page.waitForSelector('.m80 .row');assert.equal(await page.locator('.m80 .row').count(),3);
  for(const s of ['#itl','#layers','#countPill','#lightBtn'])assert.equal(await page.locator(s).isVisible(),false,s+' hidden in 1880 mode');
  await page.waitForTimeout(400);await shot(lang+'-1');
  const over=await page.evaluate(()=>{const r=s=>document.querySelector(s).getBoundingClientRect(),hit=(a,b)=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;const c=r('.m80-cmp');return [hit(c,r('.m80')),hit(c,r('#meBtn')),document.querySelector('.cf-fab')?hit(c,r('.cf-fab')):false];});
  assert.deepEqual(over,[false,false,false],'slider covers nothing');
  await page.locator('.m80-cmp input').evaluate(e=>{e.value=35;e.dispatchEvent(new Event('input'))});
  assert.equal(await page.evaluate(()=>MDHistory1880.raster.options.opacity),.35);
  await page.locator('.m80-cmp input').evaluate(e=>{e.value=100;e.dispatchEvent(new Event('input'))});
  await page.locator('.m80 [role=tab]').nth(1).click();await page.waitForTimeout(350);await shot(lang+'-2');
  await page.locator('.m80 .types button').nth(1).click();
  await page.locator('.m80 [role=tab]').nth(0).click();assert.equal(await page.locator('.m80 .row').count(),1,'type filter');
  await page.locator('.m80 [role=tab]').nth(1).click();await page.locator('.m80 .types button').nth(0).click();
  await page.locator('.m80 [role=tab]').nth(2).click();await page.waitForTimeout(200);await shot(lang+'-3');
  await page.locator('.m80 input[type=search]').fill('Test historical');
  await page.waitForFunction(()=>document.querySelectorAll('.m80 .row').length===1);
  await page.locator('.m80 .row').click();await page.waitForSelector('.m80 article');
  assert.equal(await page.locator('.m80 article').count(),2);
  assert.ok((await page.locator('.m80 article a').first().getAttribute('href')).startsWith('https://archive.org/'));
  assert.equal(await page.locator('.m80 article details').count(),lang==='he'?2:0,'original text folded under the Hebrew translation');
  await page.waitForTimeout(500);await shot(lang+'-4');
  assert.ok(await page.evaluate(()=>{const p=document.querySelector('.m80-pin.on').getBoundingClientRect(),s=document.querySelector('.m80').getBoundingClientRect();return p.bottom<s.top&&p.top>72;}),'chosen place stays visible above the sheet');
  assert.ok(await page.locator('.m80').evaluate(e=>e.scrollWidth<=innerWidth));
  await page.locator('.m80 .back').click();await page.waitForSelector('.m80 .row');
  await page.locator('.m80 .x').click();
  assert.deepEqual(await page.evaluate(()=>MDMapLayers()),initial);
  assert.ok(await page.evaluate(()=>!MDMap.hasLayer(MDHistory1880.raster)&&!MDMap.hasLayer(MDHistory1880.group)));
  assert.ok(await page.locator('#itl').isVisible()&&await page.locator('#layers').isVisible(),'the normal map comes back');
  assert.equal(errors.length,0,errors.join(';'));await ctx.close();
 }
 const w=await openMap('he',1200,800,'&history=1880');
 await w.page.waitForSelector('.m80 .cap');assert.ok(await w.page.evaluate(()=>MDMap.hasLayer(MDHistory1880.raster)),'direct link');
 await w.page.evaluate(()=>MDMap.setView([31.78,35.22],13));await w.page.waitForSelector('.m80 .row');await w.page.waitForTimeout(400);await w.shot('wide');assert.equal(w.errors.length,0,w.errors.join(';'));
 console.log('PASS 1880 map: phone he/fr + desktop, one-tap mode, slider, filter, search, quotes, clean exit, no JS errors.');
}finally{await browser.close();server.close()}
