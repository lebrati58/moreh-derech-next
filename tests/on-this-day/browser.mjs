// Run from the repository root against a local static server. No production RPC.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright-core');
const origin=process.env.TEST_BASE||'http://127.0.0.1:8787';
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
try{
 for(const [width,height,lang] of [[360,740,'he'],[390,844,'fr'],[1280,800,'en'],[412,915,'ru']]){
  const p=await browser.newPage({viewport:{width,height},serviceWorkers:'block',locale:lang,timezoneId:'America/Los_Angeles',permissions:[]});
  p.setDefaultTimeout(5000);
  const errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('response',r=>{if(r.status()>=400&&r.url().includes('/on-this-day/'))errors.push(r.url())});
  await p.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.origin!==new URL(origin).origin||r.request().method()!=='GET')return r.abort();
   if(/\/(config|gmaps-key)\.js$/.test(u.pathname))return r.fulfill({contentType:'text/javascript',body:'window.MDL_CONFIG={url:"/mock"};'});
   if(u.pathname.includes('/mock/'))return r.abort();
   return r.continue();
  });
  await p.addInitScript(l=>{localStorage.setItem('mdl_mode_lang',l);window.geoCalls=0;
    Object.defineProperty(navigator,'geolocation',{value:{getCurrentPosition(ok,fail){window.geoCalls++;if(window.geoAllow)ok({coords:{latitude:32.08,longitude:34.78}});else fail({code:1})}}});
  },lang);
  await p.goto(origin+'/map.html?f=quiz',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.MDMap?.getZoom?.()>0);
  assert.equal(await p.locator('#otd').count(),0);
  await p.click('[data-group="heritage"]');await p.click('[data-layer="today"]');
  await p.waitForSelector('#ot-results');
  assert.equal(await p.locator('#otd').getAttribute('lang'),lang);
  assert.equal(await p.locator('#otd').getAttribute('dir'),lang==='he'?'rtl':'ltr');
  assert.equal(await p.evaluate(()=>window.geoCalls),0);
  const choose=(key,value)=>p.selectOption('#ot-'+key,value);
  const count=()=>p.locator('.ot-row').count();
  const fits=async()=>assert.equal(await p.evaluate(()=>['html','#otd','.ot-body'].every(s=>{const e=document.querySelector(s);return e.scrollWidth<=e.clientWidth+1})),true,'overflow '+lang);
  await fits();
  await choose('range','jewish');await choose('month','kislev');await choose('day','6');
  assert.equal(await count(),1);await p.click('.ot-row');await fits();
  assert.equal(await p.locator('.ot-stop').count(),3);
  assert.match(await p.innerText('#otd'),/שדרות בן גוריון 17/);
  assert.equal(await p.evaluate(()=>window.geoCalls),0);
  await p.locator('[data-a="geo"]').first().click();
  assert.equal(await p.evaluate(()=>window.geoCalls),1);
  await p.locator('[data-add]').first().click();await p.click('[data-a="plan"]');
  assert.equal(await p.locator('.ot-stop').count(),1);
  await p.click('[data-focus]');
  await p.waitForFunction(()=>MDMap.getZoom()===17);
  assert.ok(await p.evaluate(()=>MDMap.distance(MDMap.getCenter(),[32.08537,34.77172])<10));
  await p.waitForSelector('.ot-pin');
  await p.click('.ot-head [data-a="mini"]');await p.click('[data-add]');await p.click('[data-a="back"]');
  await choose('range','civil');await p.fill('#ot-civil','2026-12-20');await p.locator('#ot-civil').dispatchEvent('change');
  assert.equal(await count(),3);await fits();
  await choose('range','all');const total=await count();assert.ok(total>=110&&total<118);
  await p.click('#ot-settings summary');await p.check('#ot-low');assert.equal(await count(),118);
  await p.uncheck('#ot-low');
  await choose('kind','streets');
  for(const code of ['5000','3000','4000','8000','2600']){
    await choose('town',code);assert.ok(await count()>0,'town '+code);await fits();
  }
  await choose('town','5000');await p.fill('#ot-search','Ben Gourion');assert.equal(await count(),1);
  await p.click('.ot-row');assert.equal(await p.locator('.ot-stop').count(),1);
  await p.click('[data-a="close"]');await p.waitForSelector('#otd',{state:'hidden'});
  assert.deepEqual(await p.evaluate(()=>MDMapLayers()),['quiz']);
  assert.equal(await p.locator('.ot-pin').count(),0);
  await p.click('[data-layer="today"]');await p.waitForSelector('#otd');
  await p.evaluate(()=>window.geoAllow=true);await p.locator('[data-a="geo"]').first().click();
  assert.match(await p.innerText('#otd'),/1[.]0/);
  assert.deepEqual(errors,[]);
  console.log('PASS',width,height,lang);
  await p.close();
 }
} finally {await browser.close()}
