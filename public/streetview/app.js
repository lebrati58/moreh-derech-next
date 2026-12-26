import {project,bearing,distance,anchorsFor,replaceAnchor,combineAnchors,destination,unproject} from './core.js';
const STORE='mdl_streetview_anchors_v1';
const AUTHOR=new URLSearchParams(location.search).get('author')==='1';
let sourceCatalog=null,sourcePromise=null,currentPlace=null,pointArmed=false;
let records=[];
try { records=JSON.parse(localStorage.getItem(STORE)||'[]'); if(!Array.isArray(records)) records=[]; } catch {}
let root,viewer,projectionHelper,meta=null,catalog=null,tourData=null,activeTour=null,expectedPano=null;
let tourPromise=null;
let targets=[],selected=null,opening=false,shown=true,editing=false,request=0,oldFocus;
let authFailed=false,previousAuthFailure,authFailureHandler;
const q=s=>root.querySelector(s);
// Image labels identify the depicted structure while map names stay canonical.
const targetLabel=t=>t.imageLabelHe||t.name.he;

function loadTours(){
  if(tourData)return Promise.resolve(tourData);
  if(!tourPromise)tourPromise=fetch('streetview/tours.json?v=11').then(r=>{if(!r.ok)throw new Error('data');return r.json();}).then(data=>{tourData=data;return data;}).catch(e=>{tourPromise=null;throw e;});
  return tourPromise;
}
async function renderReadyMenu(){
  const holder=document.getElementById('svReady');if(!holder)return;
  try{
    const data=await loadTours();
    const progress=await fetch('streetview/progress.json?v=14').then(r=>r.ok?r.json():null).catch(()=>null);
    holder.replaceChildren();
    const count=document.createElement('span');count.className='sv-ready-count';
    count.textContent=(data.tours.length===1?'סיור אחד מוכן מהבית':data.tours.length+' סיורים מוכנים מהבית')+(progress?.items?.length?' מתוך '+progress.items.length+' תצפיות':'');holder.append(count);
    if(!data.tours.length)return;
    const select=document.createElement('select');select.setAttribute('aria-label','בחירת סיור מוכן מהבית');
    for(const t of data.tours){const o=document.createElement('option');o.value=t.id;o.textContent=t.title;select.append(o);}holder.append(select);
    const button=document.createElement('button');button.type='button';button.dataset.readytour=select.value;button.textContent='פתיחת הסיור מהבית';holder.append(button);
    select.onchange=()=>button.dataset.readytour=select.value;
    window.dispatchEvent(new Event('resize'));
  }catch{/* Keep the initial ready-tour button when the catalog cannot be loaded. */}
}

function status(text) {
  q('.sv-status').textContent=authFailed?'גוגל דחתה את מפתח האתר. יש לאשר את הדומיין של מורה דרך בהגדרות המפתח.':text;
}
function persist() { try {localStorage.setItem(STORE,JSON.stringify(records));return true;} catch {return false;} }
function build() {
  if(root) return;
  root=document.createElement('dialog');root.id='md-streetview';root.lang='he';root.dir='rtl';
  root.setAttribute('data-i18n-skip','');
  root.setAttribute('translate','no');
  root.setAttribute('aria-label','סיור מהבית עם שמות המבנים');
  root.innerHTML=`<div class="sv-canvas" aria-label="פנורמת גוגל"></div>
    <svg class="sv-lines" aria-hidden="true"></svg><div class="sv-labels"></div>
    <div class="sv-focus" aria-hidden="true" hidden></div>
    <div class="sv-top"><button type="button" data-close aria-label="חזרה למפה">✕ למפה</button>
      <strong data-title>🔭 סיור מהבית</strong><button type="button" data-labels>הסתרת שמות</button></div>
    <section class="sv-author" hidden><select data-source aria-label="תצפית לעריכה"></select><button type="button" data-next>התצפית הבאה</button><details><summary>נתוני התמונה</summary><output data-source-meta></output></details></section>
    <section class="sv-panel"><p class="sv-status" role="status" aria-live="polite">טוען תמונת רחוב…</p>
      <nav class="sv-sites" aria-label="מבנים בסיור"></nav>
      <div class="sv-row sv-main-actions"><button type="button" data-home>לתצפית המוכנה</button>
        <button type="button" data-guide>על התצפית</button><button type="button" data-edit aria-pressed="false">עריכת סימונים</button></div>
      <p class="sv-hint" data-visit-note>אפשר לסייר מכאן, מכל מקום. אין צורך להגיע לאתר או להפעיל את המצלמה.</p>
      <section class="sv-edit" hidden><div class="sv-row"><select aria-label="בחירת מבנה לסימון"></select>
        <button type="button" data-aim>כיוון למבנה</button><button type="button" data-save class="sv-save">שמירת סימון במרכז</button><button type="button" data-point>סימון בנגיעה בתמונה</button></div>
        <p class="sv-hint">עריכה בלבד: בחרו שם, כוונו את המבנה לעיגול הלבן ושמרו. השינוי נשמר רק במכשיר הזה.</p>
        <div class="sv-row"><button type="button" data-export>ייצוא הסימונים שלי</button><button type="button" data-remove>איפוס הסימון שלי</button></div>
      </section>
      <details><summary>מקורות ודיוק</summary><p>הסימונים המוכנים הוצבו בבדיקה חזותית על תמונת רחוב מסוימת. הם אינם זיהוי אוטומטי או מדידה גאודטית. המעבר לתמונה אחרת אינו מעביר אליה את הסימונים.</p><p data-image-date></p><p>שמות ותיאורים: המאגר הקיים במורה דרך, לפי ויקיפדיה והמפה הפתוחה. תמונות: גוגל, לפי הייחוס שעל המסך. אין צילום או בקשת מיקום מהטלפון.</p></details>
    </section><section class="sv-info" hidden></section>`;
  document.body.append(root);
  new MutationObserver(()=>draw()).observe(q('.sv-canvas'),{subtree:true,attributes:true,attributeFilter:['href']});
  q('[data-close]').onclick=close;
  root.addEventListener('cancel',e=>{e.preventDefault();close();});
  q('.sv-edit select').onchange=e=>{selected=targets.find(t=>t.id===e.target.value);};
  q('[data-aim]').onclick=aim;q('[data-save]').onclick=save;
  q('[data-point]').onclick=()=>{if(!meta||!selected||authFailed)return;pointArmed=true;root.classList.add('sv-point-mode');status('לחצו על המבנה '+targetLabel(selected)+' בתמונה.');};
  q('.sv-canvas').addEventListener('pointerdown',e=>{if(pointArmed){e.preventDefault();e.stopImmediatePropagation();}},true);
  q('.sv-canvas').addEventListener('pointerup',e=>{if(!pointArmed)return;e.preventDefault();e.stopImmediatePropagation();pointArmed=false;root.classList.remove('sv-point-mode');const box=q('.sv-canvas').getBoundingClientRect();const angle=unproject(e.clientX-box.left,e.clientY-box.top,viewer.getPov(),viewer.getZoom(),box.width,box.height,nativeMetrics(box.width,box.height));saveAngle(angle,'editor-image-click');},true);
  if(AUTHOR){q('.sv-author').hidden=false;q('[data-source]').onchange=e=>openSource(e.target.value);q('[data-next]').onclick=()=>{const select=q('[data-source]');if(select.selectedIndex<select.options.length-1){select.selectedIndex++;openSource(select.value);}};}
  q('[data-labels]').onclick=e=>{shown=!shown;e.target.textContent=shown?'הסתרת שמות':'הצגת שמות';draw();};
  q('[data-home]').onclick=()=>{if(activeTour)open({tourId:activeTour.id});};
  q('[data-guide]').onclick=()=>showInfo('תצפית מהבית',activeTour?.review||'תמונת רחוב בסביבת התצפית שבחרתם. הסימונים קיימים רק בתמונות שנבדקו.');
  q('[data-edit]').onclick=()=>setEditing(!editing);
  q('[data-remove]').onclick=()=>{
    if(!meta||!selected)return;
    records=records.filter(a=>a.panoId!==meta.panoId||a.targetId!==selected.id);
    const saved=persist();fill();draw();status(saved?'העריכה המקומית הוסרה. הסימון המוכן מוצג אם קיים.':'הסימון אופס כעת; שמירה בדפדפן חסומה.');
  };
  q('[data-export]').onclick=()=>{
    const blob=new Blob([JSON.stringify({version:1,anchors:records},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='streetview-anchors.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  new ResizeObserver(()=>{if(viewer){google.maps.event.trigger(viewer,'resize');draw();}}).observe(q('.sv-canvas'));
}
function setEditing(value){pointArmed=false;root.classList.remove('sv-point-mode');editing=value;q('.sv-edit').hidden=!value;q('.sv-focus').hidden=!value;q('[data-edit]').setAttribute('aria-pressed',String(value));q('[data-edit]').textContent=value?'סיום עריכה':'עריכת סימונים';}
function currentAnchors() {
  if(!meta) return [];
  const shared=(tourData?.tours||[]).flatMap(t=>t.anchors);
  return anchorsFor(combineAnchors(shared,records),meta,targets.map(t=>t.id));
}
function fill() {
  if(!meta&&AUTHOR)q('[data-source-meta]').textContent='';
  const anchors=currentAnchors();q('.sv-edit select').replaceChildren();
  for(const t of targets){const o=document.createElement('option');o.value=t.id;o.textContent=targetLabel(t)+(anchors.some(a=>a.targetId===t.id)?' · מסומן':' · ללא סימון');q('.sv-edit select').append(o);}
  if(!selected||!targets.some(t=>t.id===selected.id))selected=targets[0]||null;
  if(selected)q('.sv-edit select').value=selected.id;
  q('[data-point]').disabled=authFailed||!selected||!meta;
  q('[data-save]').disabled=authFailed||!selected||!meta;q('[data-aim]').disabled=authFailed||!selected||!meta;
  q('[data-home]').disabled=!activeTour;
  q('.sv-sites').replaceChildren();
  for(const a of anchors){const t=targets.find(t=>t.id===a.targetId);if(!t)continue;const b=document.createElement('button');b.type='button';b.textContent=targetLabel(t);b.onclick=()=>{selected=t;aim();info(t);};q('.sv-sites').append(b);}
  q('[data-image-date]').textContent=meta?.imageDate?'תאריך צילום התמונה: '+meta.imageDate+'. זו תמונה מוקלטת, לא שידור חי.':'';
}
async function syncMeta() {
  const panoId=viewer?.getPano();if(!panoId||panoId!==expectedPano)return;const req=request;
  try{
    const result=await new google.maps.StreetViewService().getPanorama({pano:panoId});
    if(authFailed||req!==request||viewer.getPano()!==panoId||panoId!==expectedPano||!root.open)return;
    const data=result.data,p=data.location.latLng;
    meta={panoId,imageDate:data.imageDate||'',lat:p.lat(),lon:p.lng()};
    targets=(catalog?.targets||[]).filter(t=>t.name?.he&&distance(meta,t)<8000);
    fill();draw();
    if(AUTHOR){setEditing(true);q('[data-source-meta]').textContent=JSON.stringify({...meta,viewpointId:currentPlace?.viewpointId,title:currentPlace?.title,pov:viewer.getPov(),zoom:viewer.getZoom()});}
    const count=currentAnchors().length;
    status(count?`${count} מבנים מסומנים מראש · מסובבים את הנוף או נוגעים בשם`:'לתמונה הזאת אין עדיין סימונים מוכנים. לחצו על ״לתצפית המוכנה״ או בחרו סיור מוכן במפה.');
  }catch{if(req!==request||panoId!==expectedPano)return;meta=null;draw();fill();status('לא ניתן לאמת את פרטי התמונה. הסימונים הוסתרו.');}
}
function aim() {
  if(!selected||!meta||authFailed)return;
  const a=currentAnchors().find(a=>a.targetId===selected.id);
  viewer.setPov(a?{heading:a.heading,pitch:a.pitch}:{heading:bearing(meta,selected),pitch:0});
  viewer.setZoom(Math.max(1,viewer.getZoom()));
  status(a?'הסימון ממורכז על המבנה. אפשר לגעת בשם לקבלת הסבר.':'כיוון כללי בלבד. אין עדיין סימון מוכן למבנה הזה בתמונה הזאת.');
}
function saveAngle(angle,method){
  if(authFailed||!meta||!selected||!Number.isFinite(angle.heading)||!Number.isFinite(angle.pitch))return;
  records=replaceAnchor(records,{...meta,viewpointId:currentPlace?.viewpointId||activeTour?.viewpointId,viewpointTitle:currentPlace?.title||activeTour?.title,targetId:selected.id,heading:angle.heading,pitch:angle.pitch,method,savedAt:new Date().toISOString()});
  const ok=persist();fill();draw();status(ok?'הסימון נשמר במכשיר הזה. בדקו שהנקודה על המבנה.':'הסימון מוצג כעת, אבל הדפדפן חסם שמירה.');
}
function save(){if(viewer)saveAngle(viewer.getPov(),'user-aligned-centre');}
// Estimate focal length from native horizontal projections only. Geographic
// overlay Y coordinates are not the panorama optical centre. The Maps link's
// `y` field is not a documented camera FOV and must not calibrate annotations.
function nativeMetrics(width,height){
 const projection=projectionHelper?.getProjection();if(!projection||!meta)return null;
 const pov=viewer.getPov(),step=5*Math.PI/180,pitch=pov.pitch*Math.PI/180;
 const left=projection.fromLatLngToDivPixel(new google.maps.LatLng(destination(meta,pov.heading-5)));
 const right=projection.fromLatLngToDivPixel(new google.maps.LatLng(destination(meta,pov.heading+5)));
 if(!left||!right)return null;
 const f=(right.x-left.x)*Math.cos(pitch)/(2*Math.tan(step));
 return Number.isFinite(f)&&f>width*.05&&f<width*100?{f,cx:width/2,cy:height/2}:null;
}

function draw() {
  if(!root)return;
  const labels=q('.sv-labels'),lines=q('.sv-lines');labels.replaceChildren();lines.replaceChildren();
  if(!viewer||!meta||!root.open||!shown||authFailed)return;
  const box=q('.sv-canvas').getBoundingClientRect(),metrics=nativeMetrics(box.width,box.height);
  const positions=[];
  for(const a of currentAnchors()){
    const p=project(a,viewer.getPov(),viewer.getZoom(),box.width,box.height,metrics);if(!p)continue;
    const t=targets.find(t=>t.id===a.targetId);if(!t)continue;
    let y=p.y-30;for(const prev of positions)if(Math.abs(prev.x-p.x)<175&&Math.abs(prev.y-y)<45)y=prev.y-50;
    if(y<75)y=p.y+65;positions.push({x:p.x,y});
    const b=document.createElement('button');b.type='button';b.textContent=targetLabel(t);b.style.left=p.x+'px';b.style.top=y+'px';b.onclick=()=>info(t);labels.append(b);
    const ns='http://www.w3.org/2000/svg';if(!lines.querySelector('defs')){const defs=document.createElementNS(ns,'defs'),marker=document.createElementNS(ns,'marker'),tip=document.createElementNS(ns,'path');marker.id='sv-arrow-tip';marker.setAttribute('viewBox','0 0 10 10');marker.setAttribute('refX','9');marker.setAttribute('refY','5');marker.setAttribute('markerWidth','7');marker.setAttribute('markerHeight','7');marker.setAttribute('orient','auto');tip.setAttribute('d','M 0 0 L 10 5 L 0 10 z');tip.setAttribute('fill','#e9bd71');marker.append(tip);defs.append(marker);lines.append(defs);}const path=document.createElementNS(ns,'path');path.setAttribute('marker-end','url(#sv-arrow-tip)');path.setAttribute('d',`M ${p.x} ${y} L ${p.x} ${p.y}`);lines.append(path);
    const c=document.createElementNS(ns,'circle');c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);c.setAttribute('r',4);lines.append(c);
  }
}
function showInfo(title,text,wp,sourceUrl,sourceLabel) {
  const el=q('.sv-info');el.replaceChildren();
  const b=document.createElement('button');b.type='button';b.textContent='סגירה';b.onclick=()=>el.hidden=true;el.append(b);
  const h=document.createElement('h2');h.textContent=title;el.append(h);
  const p=document.createElement('p');p.textContent=text;el.append(p);
  if(sourceUrl?.startsWith('https://')&&sourceLabel){
    const a=document.createElement('a');a.href=sourceUrl;a.target='_blank';a.rel='noopener noreferrer';a.textContent='מקור: '+sourceLabel;el.append(a);
  }else if(wp?.startsWith('he:')){const a=document.createElement('a');a.href='https://he.wikipedia.org/wiki/'+encodeURIComponent(wp.slice(3));a.target='_blank';a.rel='noopener noreferrer';a.textContent='מקור: ויקיפדיה בעברית (CC BY-SA)';el.append(a);}
  el.hidden=false;
}
function info(t){showInfo(targetLabel(t),t.text||'אין עדיין תיאור במאגר.',t.wp,t.textUrl,t.textSrc);}
async function open(place) {
  build();if(opening)return;opening=true;authFailed=false;currentPlace=place;pointArmed=false;root.classList.remove('sv-point-mode');
  if(window.gm_authFailure!==authFailureHandler)previousAuthFailure=window.gm_authFailure;
  authFailureHandler=()=>{authFailed=true;meta=null;viewer?.setVisible(false);draw();fill();status('');previousAuthFailure?.();};
  window.gm_authFailure=authFailureHandler;
  const id=++request;oldFocus=document.activeElement;
  if(!root.open)root.showModal();document.body.classList.add('sv-is-open');
  expectedPano=null;meta=null;draw();q('.sv-info').hidden=true;setEditing(false);fill();status('טוען סיור מהבית…');
  try{
    if(!window.MDL_GMAPS_KEY)throw new Error('missing-key');
    await window.MDGMaps.loadApi();
    catalog ||= await fetch('panorama/panorama.json?v=15').then(r=>{if(!r.ok)throw new Error('data');return r.json();});
    await loadTours();
    if(authFailed||id!==request)return;
    activeTour=tourData.tours.find(t=>t.id===place.tourId||t.viewpointId===place.viewpointId)||null;
    if(place.tourId&&!activeTour)throw new Error('unknown-tour');
    q('[data-title]').textContent=activeTour?'🔭 '+activeTour.title:'🔭 '+(place.title||'סיור מהבית — תמונת רחוב');
    if(AUTHOR){await loadSources();const select=q('[data-source]');if(!select.options.length)for(const v of sourceCatalog){const o=document.createElement('option');o.value=v.id;o.textContent=v.n.he;select.append(o);}if(place.viewpointId)select.value=place.viewpointId;}
    const query=activeTour?{pano:activeTour.panoId}:{location:{lat:place.lat,lng:place.lon},radius:100,preference:google.maps.StreetViewPreference.NEAREST};
    const result=await new google.maps.StreetViewService().getPanorama(query);
    if(authFailed||id!==request)return;
    // A curated visit must never silently switch to a nearby, uncalibrated image.
    if(activeTour&&(result.data.location.pano!==activeTour.panoId||result.data.imageDate!==activeTour.imageDate))throw new Error('changed-image');
    expectedPano=result.data.location.pano;
    const pov=activeTour?{heading:activeTour.heading,pitch:activeTour.pitch}:{heading:270,pitch:0};
    if(!viewer){
      viewer=new google.maps.StreetViewPanorama(q('.sv-canvas'),{pano:result.data.location.pano,pov,zoom:activeTour?.zoom||1,clickToGo:false,linksControl:false,motionTracking:false,motionTrackingControl:false,fullscreenControl:false,addressControl:true});
      for(const event of ['pov_changed','zoom_changed'])viewer.addListener(event,()=>{if(viewer.getZoom()<1)viewer.setZoom(1);draw();});
      viewer.addListener('pano_changed',()=>{meta=null;draw();fill();syncMeta();});
      viewer.addListener('position_changed',syncMeta);
      class ProjectionHelper extends google.maps.OverlayView{onAdd(){}onRemove(){}draw(){draw();}}
      projectionHelper=new ProjectionHelper();projectionHelper.setMap(viewer);
    }else{viewer.setPano(result.data.location.pano);viewer.setPov(pov);viewer.setZoom(activeTour?.zoom||1);}
    viewer.setVisible(true);requestAnimationFrame(()=>{google.maps.event.trigger(viewer,'resize');syncMeta();});
  }catch(e){
    if(authFailed||id!==request)return;
    const messages={'unknown-tour':'הסיור המבוקש לא נמצא במאגר. בחרו סיור מוכן מהרשימה במפה.','missing-key':'מפתח גוגל טרם הוגדר בפריסת מורה דרך.','data':'לא ניתן לטעון את מאגר הסיור.','changed-image':'גוגל החליפה את תמונת הסיור. הסימונים מוסתרים עד לבדיקה חדשה.'};
    status(messages[e.message]||(e.code==='ZERO_RESULTS'||String(e.message).includes('ZERO_RESULTS')?'לא נמצאה תמונת רחוב מתאימה. הסיור לא הוחלף בתמונה אחרת.':'הטעינה נכשלה. בדקו את החיבור או נסו שוב.'));
  }finally{if(id===request)opening=false;}
}
function close() {
  if(window.gm_authFailure===authFailureHandler)window.gm_authFailure=previousAuthFailure;
  ++request;opening=false;viewer?.setVisible(false);root.close();document.body.classList.remove('sv-is-open');oldFocus?.focus();
}
function loadSources(){if(sourceCatalog)return Promise.resolve(sourceCatalog);sourcePromise ||= Promise.all([fetch('views/views.json').then(r=>r.json()),fetch('streetview/progress.json?v=14').then(r=>r.json())]).then(([views,progress])=>{const order=new Map(progress.items.filter(x=>x.status!=='ready').map((x,i)=>[x.viewpointId,i]));sourceCatalog=views.places.slice().sort((a,b)=>(order.get(a.id)??99999)-(order.get(b.id)??99999));return sourceCatalog;});return sourcePromise;}
async function openSource(id){const list=await loadSources(),v=list.find(v=>v.id===id);if(!v)return;await open({lat:v.lat,lon:v.lon,viewpointId:v.id,title:v.n.he});}
window.MDStreetView={open,close};
document.addEventListener('click',e=>{
  const ready=e.target.closest('[data-readytour]');if(ready){open({tourId:ready.dataset.readytour});return;}
  const b=e.target.closest('[data-streetview]');if(!b)return;
  const lat=Number(b.dataset.lat),lon=Number(b.dataset.lon);
  if(Number.isFinite(lat)&&Number.isFinite(lon))open({lat,lon,viewpointId:b.dataset.viewpointId});
});
const initialTour=new URLSearchParams(location.search).get('sv');
renderReadyMenu();
if(initialTour&&/^[a-z0-9_-]{1,80}$/.test(initialTour))open({tourId:initialTour});

const initialSource=new URLSearchParams(location.search).get('source');
if(AUTHOR&&initialSource)openSource(initialSource);
