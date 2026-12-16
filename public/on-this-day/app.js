import {addDays,hebrew,jerusalemDay,leap,sunset,toCivil} from './calendar.js?v=1';
import {localityNames,searchIndex,ambiguousStreet} from './registry.js?v=1';
import {rabinMemorial,select,sitesFor,traditionalSites,effectiveCatalog} from './model.js?v=1';
import {dictionary} from './strings.js?v=1';

const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label)=>/^https:\/\//.test(url)?`<a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(label)}</a>`:'';
const refs=items=>`<div class="ot-refs">${items.map(x=>typeof x==='string'?link(x,new URL(x).hostname):link(x.url,x.label)).join('')}</div>`;
const options=(pairs,value)=>pairs.map(([k,v])=>`<option value="${esc(k)}" ${k===value?'selected':''}>${esc(v)}</option>`).join('');
const storage={
 get(k){try{return localStorage.getItem(k)}catch{return null}},
 set(k,v){try{localStorage.setItem(k,v)}catch{}}
};
const langs=['he','fr','en','ru'];
const monthRefs={tishrei:'2026-09-12',cheshvan:'2026-10-23',kislev:'2026-11-16',tevet:'2026-12-20',shevat:'2027-01-23',adar:'2026-03-01',adar1:'2027-02-14',adar2:'2027-03-16',nisan:'2027-04-20',iyar:'2027-05-25',sivan:'2027-06-11',tamuz:'2027-07-25',av:'2027-08-17',elul:'2027-09-16'};
const format=(day,lang,opts,calendar='gregory')=>new Intl.DateTimeFormat(lang,{calendar,timeZone:'UTC',...opts}).format(new Date(day+'T12:00:00Z'));
const routeKey='mdl_on_this_day_itinerary_v1';
const rowDate=entry=>entry?.m==='adar'&&entry.adar?entry.adar:entry?.m;
const cities={'5000':[32.08,34.78],'3000':[31.778,35.235],'4000':[32.81,34.99],'2600':[29.55,34.95],'8000':[32.966,35.495]};

export async function mount({map,showMap,close,data}){
 const standalone=!map;
 const [original,base,streets,guide,points,graves]=data||await Promise.all([
  ...['people','reminders','streets','guide','points'].map(k=>MDTours.getJSON('on-this-day/'+k+'.json?v=1')),
  MDTours.getJSON('graves/graves.json').catch(()=>({places:[]}))
 ]);
 const {reminders,profiles:people}=effectiveCatalog(original,base,guide);
 const sites=sitesFor(people,graves);
 const stops=[...points.map(x=>({...x,id:x.id||'addr-'+x.code+'-'+x.path[0].join('-')})),...sites,...traditionalSites(graves)];
 const byId=new Map(stops.map(s=>[s.id,s]));
 const labels=new Map(),towns=new Map();
 for(const [person,label,code,town] of streets)if(person){
   if(!labels.has(person))labels.set(person,[]);
   labels.get(person).push({label,code,town});
   towns.set(code,town);
 }
 const search=searchIndex(people,streets);
 let lang=storage.get('mdl_mode_lang')||storage.get('mdl_lang')||(standalone?'fr':'he');
 if(!langs.includes(lang))lang='he';
 let t=dictionary(lang),active=false,mini=false,geo=null,denied=false,timer,display=[],visible=[],speaking=false;
 const settings={range:'7',category:'',code:'',q:'',low:false,policy:'adar1',options:false};
 let chosen=jerusalemDay(),chosenHeb=hebrew(chosen),page='',route=[];
 try{route=[...new Set(JSON.parse(storage.get(routeKey)||'[]').filter(x=>byId.has(x)))]}catch{}
 const trigger=document.querySelector('[data-layer="today"]');
 if(trigger){trigger.dataset.i18nSkip='';trigger.textContent='📅 '+t.title}
 const root=document.createElement('section');
 root.id='otd';root.hidden=true;root.dataset.i18nSkip='';document.body.append(root);
 const $=s=>root.querySelector(s);
 const townName=code=>localityNames[code]?.[lang]||towns.get(code);
 const monthNames=Object.fromEntries(Object.entries(monthRefs).map(([m,day])=>[m,Object.fromEntries(langs.map(l=>[l,format(day,l,{month:'long'},'hebrew')]))]));
 const month=m=>monthNames[m][lang];
 const civil=iso=>format(iso,lang,{day:'numeric',month:'short',year:'numeric'});
 const today=()=>jerusalemDay(new Date(),...(cities[settings.code]||geo||cities['3000']));
 const onMap=standalone?null:L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:40,iconCreateFunction:c=>L.divIcon({className:'ot-pin ot-group',html:`<span>${c.getChildCount()}</span>`,iconSize:[36,36]})});
 const paths=standalone?null:L.layerGroup();
 function draw(){
   if(!map||!active)return;
   onMap.clearLayers();paths.clearLayers();
   const bounds=map.getBounds().pad(.15);
   for(const s of visible){
     if(s.kind==='line' && map.getZoom()>=14 && bounds.intersects(L.latLngBounds(s.path))){
       L.polyline(s.path,{color:'#f0a724',weight:6}).on('click',()=>openPerson(s.person)).addTo(paths);
     }
     const ll=s.path[0];
     if(!bounds.contains(ll))continue;
     const selected=s.persons?.includes(page)?page:s.persons?.find(k=>display.some(r=>r.key===k))||s.person;
     const icon=L.divIcon({className:'ot-pin',html:`<span>${s.kind==='site'?'✦':'⌂'}</span>`,iconSize:[32,32]});
     const marker=L.marker(ll,{icon,title:s.label,alt:s.label}).bindTooltip(esc(s.label)).on('click',()=>openPerson(selected));
     onMap.addLayer(marker);
   }
 }
 function shell(body){
   root.dir=lang==='he'?'rtl':'ltr';root.lang=lang;root.setAttribute('aria-label',t.title);
   root.classList.toggle('ot-mini',mini);
   root.innerHTML=`<header class="ot-head"><strong>${t.title}</strong>
    <select id="ot-lang" aria-label="${t.language}">${options(langs.map(x=>[x,x.toUpperCase()]),lang)}</select>
    ${standalone?'':`<button data-a="mini" aria-label="${mini?t.find:t.map}">${mini?'＋':'−'}</button><button data-a="close" aria-label="${t.close}">×</button>`}</header>
    <div class="ot-body">${body}</div>
    <footer class="ot-foot"><button data-a="${page?'back':'plan'}">${page?'‹ '+t.back:t.route+' · '+route.length}</button>
      ${page&&page!=='@'?`<button data-a="plan">${t.route} · ${route.length}</button>`:standalone?'':`<button class="ot-primary" data-a="mini">${t.map} · ${visible.length}</button>`}</footer>`;
 }
 function dateChoice(){
   if(settings.range==='civil')return `<input id="ot-civil" type="date" min="1900-01-01" max="2100-12-31" value="${esc(chosen)}" aria-label="${t.civil}">`;
   if(settings.range!=='jewish')return '';
   const {d,m,y}=chosenHeb;
   const months=Object.keys(monthRefs).filter(x=>leap(y)?x!=='adar':!['adar1','adar2'].includes(x));
   return `<div class="ot-line ot-three">
   <select id="ot-day" aria-label="${t.day}">${options(Array.from({length:30},(_,i)=>[i+1,i+1]),d)}</select>
   <select id="ot-month" aria-label="${t.month}">${options(months.map(x=>[x,month(x)]),m)}</select>
   <input id="ot-year" type="number" min="5660" max="5861" value="${y}" aria-label="${t.year}"></div>`;
 }
 function start(){
   if(settings.range==='jewish')return chosenHeb.y>=5660&&chosenHeb.y<=5861?toCivil(chosenHeb):null;
   if(settings.range==='civil')return chosen>='1900-01-01'&&chosen<='2100-12-31'?chosen:null;
   return today();
 }
 function results(){
   const iso=start(),{range,category,code,q}=settings;
   const candidates=search(q,code);
   if(category==='streets')for(const key of candidates)if(!labels.has(key))candidates.delete(key);
   display=select(people,reminders,{...settings,iso,candidates,category:category==='streets'?'':category});
   const found=new Set(display.map(x=>x.key));
   visible=stops.filter(s=>(s.persons||[s.person]).some(k=>found.has(k))&&(!code||s.code===code)&&(category!=='streets'||s.kind!=='site'));
   draw();
   const anchor=iso&&range==='tomorrow'?addDays(iso,1):iso;
   const date=anchor?format(anchor,lang,{day:'numeric',month:'long',year:'numeric'},'hebrew'):'';
   const time=anchor?sunset(anchor,...(cities[code]||geo||cities['3000'])).toLocaleTimeString(lang,{timeZone:'Asia/Jerusalem',hour:'2-digit',minute:'2-digit',hour12:false}):'';
   $('#ot-caption').innerHTML=anchor?`<div class="ot-date">${date}</div><small>${civil(anchor)} · ${t.local} ${cities[code]?townName(code):geo?t.gps:t.base} ${time}</small>`:`<div class="ot-flag">${t.invalid}</div>`;
   $('#ot-results').innerHTML=`<div class="ot-line"><strong>${t.find} · ${display.length}</strong>${range==='all'?'':`<small>${t[range]||({'1':t.today,'7':t.week,'30':t.next})[range]}</small>`}</div>`+
    (category==='streets'||code?`<p class="ot-sub">${t.streetHint}</p>`:'')+
    (display.map(({key,date,entry},i)=>{
      const p=people[key],h=date?hebrew(date):entry;
      const spots=visible.filter(x=>(x.persons||[x.person]).includes(key)).length;
      return `<button class="ot-row" data-card="${i}"><span class="ot-page">${entry?`<b>${h.d}</b>${month(date?h.m:rowDate({...entry,adar:p.adar}))}`:'—'}</span>
       <span><strong dir="auto">${esc(p.names[lang])}</strong><small>${entry?t[p.kind]||t.death:t.unknown}${date?' · '+civil(date):''}</small>
       ${p.low?`<small class="ot-flag">${t.caution}</small>`:''}</span>
       <span class="ot-badge">${spots?'⌖ '+spots:''} ${lang==='he'?'‹':'›'}</span></button>`;
    }).join('')||`<p>${t.none}</p>${range==='all'?'':`<button data-a="any">${t.any}</button>`}`);
   const foot=$('.ot-foot .ot-primary');if(foot)foot.textContent=t.map+' · '+visible.length;
 }
 function list(){
   const {category,code,q,range,options:expanded,policy,low}=settings;
   const sorted=[...towns.keys()].sort((a,b)=>Number(!!cities[b])-Number(!!cities[a])||townName(a).localeCompare(townName(b),lang));
   shell(`<div id="ot-caption"></div><div class="ot-controls">
    <div class="ot-line"><select id="ot-range" aria-label="${t.day}">${options([['1',t.today],['tomorrow',t.tomorrow],['7',t.week],['30',t.next],['civil',t.civil],['jewish',t.jewish],['all',t.any]],range)}</select>
    <select id="ot-kind" aria-label="${t.find}">${options([['',t.all],['hiloula','🕯️ '+(category==='hiloula'&&range!=='1'?t.hiloula:t.now)],['prophets','📖 '+t.prophets],['sages','✡️ '+t.sages],['history','🇮🇱 '+t.history],['streets','📍 '+t.streets]],category)}</select></div>
    ${dateChoice()}<input id="ot-search" dir="auto" aria-label="${t.search}" type="search" value="${esc(q)}" placeholder="${t.search}">
    <select id="ot-town" aria-label="${t.city}">${options([['',t.city],...sorted.map(x=>[x,townName(x)])],code)}</select></div>
    <details id="ot-settings" ${expanded?'open':''}><summary>${t.options}</summary>
      <label><input id="ot-low" type="checkbox" ${low?'checked':''}>${t.low}</label>
      <label>${t.adar}<select id="ot-policy">${options(['adar1','adar2'].map(x=>[x,month(x)]),policy)}</select></label>
      <small>${t.policy} · ${t.alert}</small>
    </details><div id="ot-results" aria-live="polite"></div>`);
   $('#ot-settings').ontoggle=e=>{if(e.target.isConnected)settings.options=e.target.open};
   results();
 }
 function stopCard(s){
   const [lat,lng]=s.path[0],id=esc(s.id),saved=route.includes(s.id);
   const km=geo?mapDistance(geo,[lat,lng]):null;
   const maps='https://www.google.com/maps/search/?api=1&query='+lat+','+lng;
   return `<article class="ot-stop"><small>${s.kind==='site'?t.site:t.address}${s.code?' · '+esc(townName(s.code)):''}</small>
    <h3 dir="auto">${esc(s.label)}</h3>${s.note?`<p dir="rtl" lang="he">${esc(s.note)}</p>`:''}
    <div class="ot-line ot-wrap">
    ${standalone?'':`<button class="ot-primary" data-focus="${id}">${t.open}</button>`}
    <button data-add="${id}" aria-pressed="${saved}">${saved?'✓ '+t.remove:'+ '+t.add}</button></div>
    <div class="ot-line ot-wrap">${link(maps,'Google Maps')}${link('https://www.waze.com/ul?ll='+lat+','+lng+'&navigate=yes','Waze')}
    ${km===null?(denied?`<small>${t.refused}</small>`:`<button data-a="geo">${t.locate}</button>`):`<small>${km.toFixed(1)} ${t.distance}</small>`}</div>
    <details><summary>${t.more}</summary>${refs(s.sources)}
    ${s.photo?link(s.photo,t.photo):''}
    <div class="ot-refs">${link('https://www.openstreetmap.org/copyright','© OpenStreetMap contributors · ODbL')}</div></details></article>`;
 }
 function mapDistance(a,b){
   const r=Math.PI/180,d=(a[0]-b[0])*r,e=(a[1]-b[1])*r;
   return 12742*Math.asin(Math.min(1,Math.sqrt(Math.sin(d/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(e/2)**2)));
 }
 function person(){
   const p=people[page],g=guide[page]||{},entry=reminders[page],source=sites.find(x=>x.person===page);
   const bio=g.bio||source?.bio?.d,detail=g.detail||source?.bio?.x;
   const rows=(labels.get(page)||[]).filter(x=>!settings.code||x.code===settings.code);
   const civilDate=g.civil||p.civil;
   const ref=display.find(x=>x.key===page)?.date;
   const anniversary=page==='יצחק רבין'?toCivil({d:12,m:'cheshvan',y:hebrew(ref||today()).y}):null;
   const memorial=anniversary&&anniversary>='1997-07-17'?rabinMemorial(anniversary):null;
   const stamp=entry?entry.d+' '+month(ref?hebrew(ref).m:rowDate({...entry,adar:p.adar})):'';
   const low=p.low;
   visible=stops.filter(x=>(x.persons||[x.person]).includes(page)&&(!settings.code||x.code===settings.code));
   draw();
   shell(`<div class="ot-line"><span class="ot-badge">${t[p.category]}</span>
     <small class="${low?'ot-flag':''}">${low?t.caution:entry?(g.dateVerified?t[g.confidence]||g.confidence:t.unreviewed):t.unknown}</small></div>
     <h2>${esc(p.names[lang])}</h2>${lang==='he'?'':`<div dir="rtl" lang="he">${esc(page)}</div>`}
     ${entry?`<div class="ot-date">${t[p.kind]||t.death} · ${stamp}</div>`:''}
     ${civilDate?`<small>${civil(civilDate)}</small>`:''}
     ${memorial?`<p class="ot-note">${t.memorial} · ${civil(memorial)}<br><small>${t.death} · ${civil(anniversary)}</small></p>`:''}
     ${bio?`<p lang="he" dir="rtl"><strong>${esc(bio)}</strong></p>`:''}
     ${g.period||g.place?`<p class="ot-sub" dir="rtl" lang="he">${esc([g.period,g.place].filter(Boolean).join(' · '))}</p>`:''}
     ${detail?`<details open><summary>${t.guide}</summary><div lang="he" dir="rtl"><p>${esc(detail)}</p>
     ${g.fact?`<p class="ot-note">${esc(g.fact)}</p>`:''}</div>
     ${!g.detail?`<div class="ot-refs">${link('https://he.wikipedia.org/wiki/'+encodeURIComponent(source.bio.t),'ויקיפדיה · CC BY-SA')}</div>`:''}
     <div class="ot-line ot-wrap">${'speechSynthesis' in window?`<button data-a="audio">▷ ${t.listen}</button>`:''}${g.portrait?link(g.portrait.url,t.photo):''}</div></details>`:''}
     ${g.question?`<details><summary>${t.quiz}</summary><p dir="rtl" lang="he">${esc(g.question)}</p><details><summary lang="he">תשובה</summary><p dir="rtl" lang="he">${esc(g.answer)}</p></details></details>`:''}
     ${visible.map(stopCard).join('')||`<p class="ot-sub">${t.noPin}</p>`}
     ${rows.length?`<details><summary>${t.streets} · ${rows.length}</summary><p class="ot-sub">${t.streetHint}</p>
       ${rows.map(r=>`<p dir="auto">${esc(r.label)} · ${esc(r.town)} ${ambiguousStreet(r.label)?'⚠':''}</p>`).join('')}</details>`:''}
     ${g.sources?.length?`<details><summary>${t.checked} · ${g.sources.filter(x=>!x.parallel).length}</summary>${refs(g.sources.filter(x=>!x.parallel))}${g.portrait?refs([g.portrait]):''}</details>`:''}
     <details><summary>${t.origin} · ${p.sources.length+(g.sources||[]).filter(x=>x.parallel).length}</summary>
     <p class="ot-sub" lang="fr" dir="ltr">${esc([p.place,p.note,p.streetCaution].filter(Boolean).join(' · '))}</p>
     ${refs([...p.sources,...(g.sources||[]).filter(x=>x.parallel)])}</details>`);
 }
 function planned(){
   visible=route.map(id=>byId.get(id));draw();
   const coords=visible.map(x=>x.path[0].join(','));
   const directions=coords.length>1?'https://www.google.com/maps/dir/'+coords.join('/'):'';
   shell(`<h2>${t.route} · ${route.length}</h2>
     ${directions?link(directions,'Google Maps'):''}${visible.map(stopCard).join('')||`<p>${t.plan}</p>`}`);
 }
 function quiet(){
   if(speaking)window.speechSynthesis.cancel();
   speaking=false;
 }
 function refresh(keep=false){
   const pos=keep?$('.ot-body')?.scrollTop:0;
   quiet();
   if(!page)list();else if(page==='@')planned();else person();
   $('.ot-body').scrollTop=pos||0;
 }
 let savedScroll=0;
 function openPerson(key){
   if(!page)savedScroll=$('.ot-body')?.scrollTop||0;
   page=key;mini=false;refresh();
 }
 function collapse(value){
   mini=value;
   root.classList.toggle('ot-mini',mini);
   const b=$('[data-a=mini]');
   if(b){b.textContent=mini?'＋':'−';b.setAttribute('aria-label',mini?t.find:t.map)}
   if(mini&&map){
     showMap();
     if(visible.length) map.fitBounds(L.latLngBounds(visible.flatMap(s=>s.path)),{maxZoom:16,paddingTopLeft:[22,Math.min(innerHeight*.35,document.getElementById('top')?.offsetHeight||50)],paddingBottomRight:[22,Math.min(innerHeight*.3,150)],animate:false});
   }
 }
 root.addEventListener('input',e=>{if(e.target.id==='ot-search'){settings.q=e.target.value;results()}});
 root.addEventListener('change',e=>{
   const {id,value,checked}=e.target;
   switch(id){
     case 'ot-lang':lang=value;t=dictionary(lang);if(trigger)trigger.textContent='📅 '+t.title;break;
     case 'ot-range':
       settings.range=value;
       if(value==='jewish'&&chosen&&chosen>='1900-01-01'&&chosen<='2100-12-31')chosenHeb=hebrew(chosen);
       if(value==='civil')chosen=toCivil(chosenHeb)||today();
       break;
     case 'ot-kind':
       settings.category=value;
       if(value==='hiloula')settings.range='1';
       if(value==='streets')settings.range='all';
       break;
     case 'ot-town':settings.code=value;break;
     case 'ot-low':settings.low=checked;results();return;
     case 'ot-policy':settings.policy=value;results();return;
     case 'ot-civil':chosen=value;results();return;
     case 'ot-day':chosenHeb.d=Number(value);results();return;
     case 'ot-month':chosenHeb.m=value;results();return;
     case 'ot-year':
       chosenHeb.y=Number(value);
       if(chosenHeb.m.startsWith('adar'))chosenHeb.m=leap(chosenHeb.y)?(chosenHeb.m==='adar'?'adar1':chosenHeb.m):'adar';
       break;
     default:return;
   }
   refresh();
 });
 root.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b){if(mini&&e.target.closest('header'))collapse(false);return}
   const {a,card,add,focus:id}=b.dataset;
   if(card!=null){openPerson(display[+card].key);return}
   if(add){
     route=route.includes(add)?route.filter(x=>x!==add):[...route,add];
     storage.set(routeKey,JSON.stringify(route));refresh(true);return;
   }
   if(id){
     collapse(true);const s=byId.get(id);
     map.setView(s.path[0],17,{animate:false});draw();return;
   }
   if(a==='audio'){
     if(speaking){quiet();b.textContent='▷ '+t.listen;return}
     const speech=new SpeechSynthesisUtterance([page,guide[page]?.detail||sites.find(s=>s.person===page)?.bio.x].join('. '));
     speech.lang='he-IL';speech.onend=()=>{b.textContent='▷ '+t.listen;speaking=false};
     speech.onerror=()=>{b.hidden=true;speaking=false};
     speaking=true;b.textContent='■ '+t.stop;window.speechSynthesis.speak(speech);return;
   }
   if(a==='geo'){
     const fail=()=>{denied=true;if(active)refresh(true)};
     if(!navigator.geolocation){fail();return}
     navigator.geolocation.getCurrentPosition(p=>{geo=[p.coords.latitude,p.coords.longitude];if(active)refresh(true)},fail,{timeout:10000});
     return;
   }
   if(a==='close'){close();return}
   if(a==='mini'){collapse(!mini);return}
   if(a==='plan'){if(!page)savedScroll=$('.ot-body').scrollTop;page='@';refresh();return}
   if(a==='back'){page='';refresh();$('.ot-body').scrollTop=savedScroll;return}
   if(a==='any'){settings.range='all';refresh()}
 });
 root.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.stopPropagation();if(page){page='';refresh()}else if(!standalone)close()}
 });
 let previousDay;
 return {toggle(value){
   if(active===value)return;
   active=value;root.hidden=!active;
   if(active){
     mini=false;
     if(map){onMap.addTo(map);paths.addTo(map);map.on('moveend',draw)}
     previousDay=today();refresh();
     timer=setInterval(()=>{const next=today();if(next!==previousDay){previousDay=next;if(!page)results()}},30000);
   }else{
     quiet();clearInterval(timer);denied=false;geo=null;
     if(map){map.off('moveend',draw);map.removeLayer(onMap);map.removeLayer(paths)}
   }
 }};
}
