import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname,join,normalize } from 'node:path';
import assert from 'node:assert/strict';
// Browser regression test with synthetic fixtures; no external API requests or source excerpts.
// Live endpoints are separately checked against provider documentation.
const fixturePlace={id:'test-place',name:'Test historical place',name_he:'אתר בדיקה',quotes:1,precision:'point',position_source:'test fixture',url:'https://map1880.com/place/test-place'};
const fixtureGeo={type:'FeatureCollection',features:[{type:'Feature',geometry:{type:'Point',coordinates:[35.22,31.78]},properties:fixturePlace}]};
const fixtureDetail={...fixturePlace,quote_list:[{author:'Test author',title:'Test book',year:1880,page:'1',text:'Synthetic test text, not a historical quotation.',scan_url:'https://archive.org/details/test-fixture/page/n1',url:'https://map1880.com/#q=test-fixture'}]};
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
 const ctx=await browser.newContext({viewport:{width:360,height:800},deviceScaleFactor:2,isMobile:true,hasTouch:true,locale:'fr-FR',serviceWorkers:'block'});
 const page=await ctx.newPage();page.setDefaultTimeout(12000);const errors=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>localStorage.setItem('mdl_mode_lang','fr'));
 await page.route(/arcgisonline|openstreetmap|cartocdn/,r=>r.abort());
 await page.route('https://map1880.com/**',async r=>{requests.push(r.request().url());const payload=r.request().url().includes('geojson')?fixtureGeo:fixtureDetail;await r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(payload)});});
 await page.route('https://tiles.map1880.com/**',async r=>r.fulfill({contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLttAAAAABJRU5ErkJggg==','base64')}));
 await page.goto('http://127.0.0.1:'+server.address().port+'/map.html?mode=guided');
 await page.waitForSelector('#loading.gone');
 await page.waitForFunction(()=>window.MDHistory1880);
 const initial=await page.evaluate(()=>MDMapLayers());
 assert.equal(await page.locator('#md1880Btn').isVisible(),false,'historical filter stays collapsed by default');
 assert.equal(await page.locator('#lg_heritage #md1880Btn').count(),1,'historical filter belongs to Heritage');
 await page.locator('#layers [data-group="heritage"]').click();
 assert.ok(await page.locator('#lg_heritage #md1880Btn').isVisible(),'historical filter is visible when Heritage is expanded');
 assert.ok(await page.locator('#md1880Btn').evaluate(e=>e.getBoundingClientRect().height<=40&&e.getBoundingClientRect().width<160),'compact chip, not a banner');
 await page.locator('#md1880Btn').click();
 assert.equal(requests.length,0);
 await page.locator('#md1880Panel input[type=checkbox]').nth(0).check();
 await page.evaluate(()=>MDMap.setView([31.78,35.22],12));
 await page.locator('#md1880Panel input[type=range]').evaluate(e=>{e.value=35;e.dispatchEvent(new Event('input'))});
 assert.equal(await page.evaluate(()=>MDHistory1880.raster.options.opacity),.35);
 await page.locator('#md1880Panel input[type=checkbox]').nth(1).check();
 await page.waitForFunction(()=>document.querySelector('#md1880Panel input[type=search]').hidden===false);
 await page.locator('#md1880Panel input[type=search]').fill('Test historical place');
 await page.locator('#md1880Results').getByRole('button',{name:/Test historical place/}).first().click();
 await page.getByRole('link',{name:'Scan original'}).first().waitFor();
 assert.ok((await page.getByRole('link',{name:'Scan original'}).first().getAttribute('href')).startsWith('https://archive.org/'));
 if(process.env.SCREEN)await page.screenshot({path:process.env.SCREEN});
 assert.ok((await page.locator('#md1880Results').innerText()).includes('non vérifiées humainement'));
 assert.ok(await page.locator('#md1880Panel').evaluate(e=>e.getBoundingClientRect().width<=innerWidth));
 await page.locator('#md1880Panel input[type=checkbox]').nth(1).uncheck();
 await page.locator('#md1880Panel input[type=checkbox]').nth(0).uncheck();
 assert.deepEqual(await page.evaluate(()=>MDMapLayers()),initial);
 assert.ok(await page.evaluate(()=>!MDMap.hasLayer(MDHistory1880.raster)&&!MDMap.hasLayer(MDHistory1880.group)));
 await page.goto('http://127.0.0.1:'+server.address().port+'/map.html?mode=guided&history=1880');
 await page.waitForFunction(()=>window.MDHistory1880&&MDMap.hasLayer(MDHistory1880.raster));
 assert.ok(await page.locator('#md1880Panel').isVisible());
 assert.equal(errors.length,0,errors.join(';'));
 console.log('PASS real map: 360x800, native historical overlay, opacity, GeoJSON search, quote scan, toggle off, existing layers unchanged, no JS errors.');
}finally{await browser.close();server.close()}
