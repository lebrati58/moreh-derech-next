/* Geological Survey of Israel, 1:50,000. Direct public queries, no copied GIS assets. */
(function (root) {
  'use strict';
  const base = 'https://egozi.gsi.gov.il/arcgis/rest/services/Hosted/map50000lbl211026/FeatureServer/';
  const gsi = 'https://www.gov.il/en/pages/map-1-50000';
  const plateau = 'https://link.springer.com/article/10.1007/s41982-025-00208-3';
  const senonian = 'https://www.gov.il/BlobFolder/reports/reports-1991/he/report_1991_Minster-T-Carbon-Sulfur-Marine-Senonian-Organic-Rich-Iron-Poor-Sediments-Israel-GSI-Rep-MNI-1991.pdf#page=25';
  const ages = 'https://stratigraphy.org/chart';
  const presets = [
    ['עין עבדת',30.83,34.77], ['מצפה רמון',30.608,34.801],
    ['הרי אילת',29.593,34.912], ['תמנע',29.78778,34.98889],
    ['ים המלח',31.455,35.383], ['הכרמל',32.735,35.043]
  ];
  // Regional references, not age guesses from a map symbol or GPS coordinates.
  const avdat = [
    [77,'מטרד','גיר מסיבי','Calcaire massif'],
    [65,'חורשה','קירטון','Craie'],
    [75,'ניצנה','גיר וגיר קירטוני','Calcaire et calcaire crayeux'],
    [195,'מור','קירטון ובו גושי צור','Craie à nodules de silex']
  ];
  const scopus = [
    [32,'ע׳רב','קירטון, לעיתים ביטומני, וחוואר','Craie parfois bitumineuse et marne'],
    [26,'מישאש','צור ושכבות עשירות בפוספט','Silex et niveaux phosphatés'],
    [19,'מנוחה','קירטון','Craie']
  ];
  function context(unit) {
    for (const rows of [avdat,scopus]) {
      const r=rows.find(row=>row[0]===Number(unit.code_geo50));
      if(r) return rows===avdat ?
        {r,rows,src:plateau,title:'רמת עבדת',age:'אאוקן · Éocène',ma:'56–33.9'} :
        {r,rows,src:senonian,title:'חבורת הר הצופים בצפון הנגב',age:'קרטיקון עליון · Crétacé supérieur',ma:'100.5–66'};
    }
    return null;
  }
  const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link = (url,t) => '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'</a>';
  const key = p => String(p.code_geo50);
  const name = p => esc(String(p.name_heb||'').trim()||p.name_eng||p.symbol||'יחידה ללא שם');
  const code = p => '<bdi dir="ltr">'+esc(p.symbol)+'</bdi>';
  function palette(metadata){
    const out={};
    for(const item of metadata.drawingInfo.renderer.uniqueValueInfos){
      const rgb=item.symbol.color.slice(0,3);
      if(rgb.length===3 && rgb.every(n=>Number.isInteger(n)&&n>=0&&n<=255))
        out[item.value]='rgb('+rgb.join(',')+')';
    }
    return out;
  }
  function query(layer,box,zoom){
    const point=box.length===2;
    const args=new URLSearchParams({
      f:'geojson',geometry:box.join(','),geometryType:point?'esriGeometryPoint':'esriGeometryEnvelope',
      inSR:'4326',outSR:'4326',spatialRel:'esriSpatialRelIntersects',
      outFields:layer===13?'fid,code_geo50,name_heb,name_eng,symbol,ordercode,mapcode,mapname_he,referenceh':'fault,name_heb',
      resultRecordCount:'2000'
    });
    if(point) args.set('returnGeometry','false');
    else {
      args.set('geometryPrecision','6');
      args.set('maxAllowableOffset',(180/(256*2**zoom)).toFixed(7));
    }
    return base+layer+'/query?'+args;
  }
  async function json(url,signal){
    const res=await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if(!res.ok) throw Error('HTTP '+res.status);
    const j=await res.json();
    if(j.error||(!j.features&&!j.drawingInfo)) throw Error('GIS');
    if(j.properties?.exceededTransferLimit||j.exceededTransferLimit) throw Error('limit');
    return j;
  }
  function inRing(r,x,y){
    let hit=false;
    for(let i=0,j=r.length-1;i<r.length;j=i++){
      const [a,b]=r[i], [c,d]=r[j];
      if((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a) hit=!hit;
    }
    return hit;
  }
  function contains(g,x,y){
    if(!g||!['Polygon','MultiPolygon'].includes(g.type))return false;
    const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;
    return polys.some(([outer,...holes])=>outer && inRing(outer,x,y) && !holes.some(r=>inRing(r,x,y)));
  }
  function inside([w,s,e,n],x,y){return w<=x&&x<=e&&s<=y&&y<=n;}
  function unique(features){
    return [...new Map(features.map(f=>[key(f.properties),f.properties])).values()]
      .sort((a,b)=>a.ordercode-b.ordercode);
  }
  // One explicitly saved viewport. IndexedDB survives normal app-shell cache rotation.
  function area(action,record){
    return new Promise((resolve,reject)=>{
      const open=indexedDB.open('mdl-geology-v1',1);
      open.onupgradeneeded=()=>open.result.createObjectStore('area');
      open.onerror=()=>reject(open.error);
      open.onsuccess=()=>{
        const db=open.result, tx=db.transaction('area',action==='get'?'readonly':'readwrite');
        const table=tx.objectStore('area');
        const req=action==='put'?table.put(record,1):table[action](1);
        tx.oncomplete=()=>{db.close();resolve(req.result);};
        tx.onabort=()=>{db.close();reject(tx.error);};
      };
    });
  }
  function column(c,selected){
    return '<details><summary>עמודה סטרטיגרפית · '+c.title+'</summary><small>חתך אזורי סכמטי, מהצעיר לעתיק. העובי להמחשה בלבד.</small><div class="geo-strata">'+
      c.rows.map(([id,n,he,fr])=>'<i></i><div>'+(selected===id?'◀ ':'')+'<b>'+n+'</b> · '+he+'<small lang="fr" dir="ltr">'+fr+'</small></div>').join('')+
      '</div>'+link(c.src,'מקור לחתך')+'</details>';
  }
  function fieldNote(ll,map){
    if(map.distance(ll,[30.83,34.77])>2200)return '';
    return '<details><summary>עין עבדת · מה רואים במצוק?</summary>'+
      '<p>חפשו את פסי הצור הכהים בתוך הגיר הבהיר בחלק העליון של הקניון. יחידת הסלע בראש המצוק יכולה להיות שונה מזו שבקרקעית.</p>'+
      '<p lang="fr" dir="ltr">Repère les lits sombres de silex dans le calcaire clair en haut des parois. La carte indique une unité en surface. À la verticale, le canyon en expose plusieurs.</p>'+
      link('https://static.parks.org.il/wp-content/uploads/2018/06/en-avdat-eng.pdf#page=2','רשות הטבע והגנים')+'</details>';
  }
  function courseNote(ll,data,map){
    if(!data)return '';
    const nearest=data.places.map(p=>({p,d:map.distance(ll,[p.lat,p.lon])})).sort((a,b)=>a.d-b.d)[0];
    if(!nearest||nearest.d>15000)return '';
    const {p,d}=nearest, fact=p.facts[0], src=data.sources.find(s=>s.id===fact.src);
    return '<details><summary>מהקורס · '+esc(p.n.he)+' · '+(d/1000).toFixed(1)+' ק״מ</summary><p>'+esc(fact.text)+'</p><small>אתר סמוך. התיאור מתייחס לאתר שבקורס.</small>'+
      (src&&src.url.startsWith('https://docs.google.com/')?link(src.url,src.title):'')+'</details>';
  }
  function lesson(p){
    const c=context(p);
    if(!c){
      const examples={
        482:['קוורץ דיוריט רודד · סלע מגמתי','Diorite quartzique de Roded, roche magmatique. Une datation publiée pour cette unité donne 634 ± 5 millions d’années.','תיארוך שפורסם ליחידה · <bdi dir="ltr">634 ± 5</bdi> מיליון שנה','https://www.gov.il/BlobFolder/reports/winkler-report-2015/he/report_2015_Winkler-D-Silicate-Sediments-Dissolution-Interaction-Seawater-GSI-01-2015-MSc-Thesis-BGU.pdf#page=20'],
        139:['דולומיט בחתך מכתש רמון','Une couche de dolomie du Ramon est attribuée à l’Albien. Cet âge concerne le niveau étudié.','בחתך רמון תואר דולומיט מגיל אלביאן, בקרטיקון התחתון.','https://www.gov.il/BlobFolder/reports/sandler-et-al-report-2002/he/report_2002_18%20Sandler-A-K-Ar-Ar-Ar-Dating-Sedimentary-K-Bearing-Minerals-Mesozoic-Sequences-Israel-GSI-18-2002.pdf#page=16'],
        356:['צור בכרמל','Des affleurements de cette formation ont fourni du silex aux groupes préhistoriques du mont Carmel.','מחשופי התצורה שימשו מקור לצור לאדם הקדמון בכרמל.','https://www.sciencedirect.com/science/article/abs/pii/S2352409X20302017'],
        1:['משקעי שטח','Les alluvions sont transportées par l’eau. Les colluvions s’accumulent sur les pentes ou à leur pied.','אלוביום מוסע במים. קולוביום מצטבר במדרון או למרגלותיו.',base+'13'],
        101:['קונגלומרט טרסה','Un conglomérat est une roche formée de galets liés entre eux. Ici, il est cartographié sur une terrasse.','חלוקים שהתלכדו לסלע, כאן ביחידת טרסה.',base+'13']
      };
      const ex=Object.hasOwn(examples,key(p))?examples[key(p)]:null;
      return ex?'<div class="geo-card"><h3>'+ex[0]+'</h3><p>'+ex[2]+'</p><p lang="fr" dir="ltr">'+ex[1]+'</p>'+link(ex[3],'מקור ליחידה')+'</div>':'';
    }
    return '<div class="geo-card"><h3>'+c.r[2]+'</h3><p lang="fr" dir="ltr">'+c.r[3]+'.</p>'+
      '<p>'+c.age+' · <bdi dir="ltr">'+c.ma+'</bdi> מיליון שנה</p><small>טווח התקופה כולה, לא גיל מדוד של הסלע. '+link(ages,'סולם הזמן')+'</small></div>'+column(c,+p.code_geo50);
  }
  function quiz(p){
    const c=p&&context(p);
    const questions=[
      ['מה מייצג צבע במפת המסלע?', 'יחידה גיאולוגית','גובה מעל פני הים','כמות המשקעים'],
      ['מה אפשר ללמוד מקו העתק במפה?', 'היכן מופה שבר עם תזוזה','מתי תתרחש רעידה','היכן יש מעיין פעיל'],
      ['מה מציינת תצורה במפה?', 'יחידת סלע שניתן למפות','שביל מסומן','אזור אקלים']
    ];
    if(p)questions[0]=['מה מסמלת היחידה '+String(p.symbol||p.name_eng)+' במפה?',String(p.name_heb||p.name_eng),'קו גובה','גבול שמורת טבע'];
    if(c){
      questions[1]=['מה מאפיין את תצורת '+c.r[1]+'?',c.r[2],'גרניט אדום','בזלת עמודית'];
      questions[2]=['איזו תצורה קדומה יותר בחתך האזורי?',c.rows.at(-1)[1],c.rows[0][1],c.rows[1][1]];
    }
    return '<details class="geo-quiz"><summary>תרגול · 3 שאלות</summary>'+questions.map(([q,...a],i)=>
      '<p>'+esc(q)+'</p><div class="row">'+[1,2,0].map((_,j)=>(j+i+1)%3).map(n=>'<button data-answer="'+(n===0)+'">'+esc(a[n])+'</button>').join('')+'</div><output aria-live="polite"></output>').join('')+'</details>';
  }

  function mount(map,bar,course,prepare,filters){
    const L=root.L;
    const dialog=document.createElement('dialog');
    dialog.id='geo-field'; dialog.dir='rtl';dialog.setAttribute('aria-labelledby','geo-title');
    dialog.innerHTML='<header><h2 id="geo-title"></h2><button data-do="close" aria-label="סגירה">✕</button></header><div class="geo-content"></div>';
    document.body.append(dialog);
    const content=dialog.querySelector('.geo-content'), launch=document.createElement('button');
    const hint=document.createElement('span'), gps=document.createElement('button');
    hint.className='geo-hint';hint.textContent='געו במפה לזיהוי סלע';
    launch.type=gps.type='button';
    gps.className='geo-gps';gps.textContent='⌖ במיקום שלי';
    gps.setAttribute('aria-label','זיהוי סלע במיקום שלי');
    gps.setAttribute('aria-haspopup','dialog');
    launch.className='geo-launch';launch.textContent='אפשרויות';
    launch.setAttribute('aria-haspopup','dialog');
    const privacy='בזיהוי מקוון הנקודה נשלחת למכון הגיאולוגי לישראל.';
    gps.title=privacy;
    const pane=map.createPane('geo-units');
    pane.style.zIndex='350'; pane.style.pointerEvents='none';
    const canvas=L.canvas({pane:'geo-units',padding:.1});
    const faultsCanvas=L.canvas({pane:'geo-units',padding:.1});
    const credit=link(gsi,'המכון הגיאולוגי לישראל · 1:50,000');
    let active=false, show=true, faults=true, alpha=62, status='בחרו אזור', focus='', mode='', data, saved=false;
    let polygons, lines, marker, ctrl, timer, pointCtrl, seq=0, pointSeq=0, colors, dispose;
    const statusText=()=>show?status:'צבעי המפה כבויים';
    function update(){
      const msg=content.querySelector('[data-status]');
      if(msg) msg.textContent=statusText();
    }
    function open(title,html,view){
      if(dispose){dispose();dispose=null;}
      mode=view;
      dialog.querySelector('h2').textContent=title;
      content.innerHTML=html;
      if(!dialog.open)dialog.showModal();
      dialog.scrollTop=0;
    }
    function clear(){
      for(const layer of [polygons,lines])if(layer)layer.remove();
      polygons=lines=null;
    }
    function fill(p){return data.colors[key(p)]||'#aba396';}
    function swatch(p){return '<span class="swatch" style="background:'+fill(p)+'"></span>';}
    function style(f){
      const dim=focus && key(f.properties)!==focus;
      return {color:'#192e34',weight:dim?0:.65,opacity:.48,fillColor:fill(f.properties),fillOpacity:dim ? .06 : 1};
    }
    function clip(){
      if(!data){pane.style.clipPath='';return;}
      // ArcGIS returns whole polygons, including parts beyond the query box.
      const [w,s,e,n]=data.box;
      const a=map.latLngToLayerPoint([n,w]),b=map.latLngToLayerPoint([s,e]);
      pane.style.clipPath='polygon('+[a.x+'px '+a.y+'px',b.x+'px '+a.y+'px',b.x+'px '+b.y+'px',a.x+'px '+b.y+'px'].join(',')+')';
    }
    function paint(){
      clear(); if(!show||!data)return;
      clip();pane.style.opacity=alpha/100;
      const opt={interactive:false,pane:'geo-units',smoothFactor:.35};
      polygons=L.geoJSON(data.units,{...opt,renderer:canvas,style}).addTo(map);
      if(faults && data.faults){
        lines=L.geoJSON(data.faults,{...opt,renderer:faultsCanvas,style:f=>({
          color:'#b61231',weight:+f.properties.fault===10?3:1.9,opacity:1,
          dashArray:[2,4].includes(+f.properties.fault)?'6 5':null
        })}).addTo(map);
      }
    }
    function display(next,isSaved){
      data=next; saved=isSaved;focus='';
      status=(saved?'שמור · ':'')+(data.units.features.length?unique(data.units.features).length+' יחידות':'אין כיסוי');
      if(!data.faults)status+=' · ללא העתקים';
      paint();update();
      if(dialog.open&&mode==='tools')tools();
    }
    function cancel(){
      clearTimeout(timer);ctrl?.abort();seq++;
    }
    function schedule(){
      cancel();
      if(!active||!show)return;
      if(saved){
        clip();const c=map.getCenter();
        status=inside(data.box,c.lng,c.lat)?'אזור שמור':'מחוץ לאזור השמור';update();return;
      }
      const z=map.getZoom(), b=map.getBounds();
      if(z<12 || !b.intersects([[29.45,34.2],[33.36,35.99]])){
        clear(); data=null;
        status=z<12?'התקרבו או בחרו אזור':'מחוץ לכיסוי';update();return;
      }
      clip();if(data&&data.z===z&&inside(data.box,b.getWest(),b.getSouth())&&inside(data.box,b.getEast(),b.getNorth()))return;
      clear();data=null;status='בטעינה…';update();
      const id=seq, box=b.pad(.08).toBBoxString().split(',').map(v=>Number(Number(v).toFixed(6)));
      timer=setTimeout(async()=>{
        ctrl=new AbortController();
        const current=ctrl, timeout=setTimeout(()=>current.abort(),25000);
        const get=url=>json(url,current.signal);
        try{
          const [units,breaks,rgb]=await Promise.all([
            get(query(13,box,z)),get(query(5,box,z)).catch(()=>null),
            colors||get(base+'13?f=json').then(palette).catch(()=>({}))
          ]);
          if(id!==seq)return;
          if(Object.keys(rgb).length)colors=rgb;
          display({box,z,center:[b.getCenter().lat,b.getCenter().lng],units,faults:breaks,colors:rgb,time:Date.now()},false);
        }catch(err){
          if(id!==seq)return;
          status=err.message==='limit'?'התקרבו עוד':'אין חיבור · נסו שוב';update();
        }finally{clearTimeout(timeout);}
      },350);
    }
    function tools(){
      pointSeq++;pointCtrl?.abort();
      const list=data?unique(data.units.features):[];
      const btn=(act,t,pressed)=>'<button data-do="'+act+'" '+(pressed==null?'':'aria-pressed="'+pressed+'"')+'>'+t+'</button>';
      const refresh=dialog.open&&mode==='tools', scroll=refresh?dialog.scrollTop:0;
      const expanded=refresh?[...content.querySelectorAll('details[open]')].map(d=>d.id):[];
      const previous=refresh&&document.activeElement?.dataset.do;
      open('אפשרויות גיאולוגיה',
        '<div class="row">'+btn('center','זיהוי במרכז המפה')+btn('terrain','תבליט 3D')+'</div>'+
        '<details id="geo-sites"><summary>סינון אתרי הקורס</summary></details>'+
        '<details id="geo-areas"><summary>מעבר לאזור אחר</summary><div class="row">'+presets.map(([t],i)=>btn('go'+i,t)).join('')+'</div></details>'+
        (list.length?'<details id="geo-legend"><summary>צבעי הסלעים במפה</summary>'+
        (data.faults?'<p><i class="faultline"></i>העתק · מקווקו משוער או מכוסה</p>':'')+
        (!Object.keys(data.colors).length?'<p>צבעי המקרא אינם זמינים.</p>':'')+
        '<small>לחיצה מדגישה יחידה. לחיצה נוספת מחזירה את כולן.</small>'+
        list.map(p=>'<button class="unit" data-unit="'+esc(key(p))+'" aria-pressed="'+(focus===key(p))+'">'+swatch(p)+code(p)+' · '+name(p)+'</button>').join('')+'</details>':'')+
        '<details id="geo-display"><summary>הגדרות תצוגה</summary>'+
        '<div class="row">'+btn('units','צבעי סלעים',show)+btn('faults','העתקים',faults)+'</div>'+
        '<label class="range">עוצמת הצבע<input dir="ltr" type="range" min="0" max="100" value="'+alpha+'"><output>'+alpha+'%</output></label></details>'+
        '<details id="geo-offline"><summary>שמירה במכשיר</summary><p class="note">שמירת מסלע והעתקים של התצוגה הנוכחית תחליף את האזור הקודם. מפות רקע ותבליט דורשים חיבור.</p>'+
        '<div class="row">'+(list.length&&!saved?btn('save','שמירת האזור'):'')+btn('restore','פתיחת אזור שמור')+btn('remove','מחיקת השמירה')+'</div><output id="geo-response" aria-live="polite"></output></details>'+
        '<div class="row"><small data-status aria-live="polite">'+statusText()+'</small>'+btn('retry',saved?'חזרה למפה מקוונת':'טעינה מחדש')+'</div>'+
        '<small>'+privacy+'</small><details id="geo-sources"><summary>מקורות</summary>'+credit+' · '+link(base+'13','יחידות')+' · '+link(base+'5','העתקים')+' · '+link('https://gmap.israelgmap.com/','Gmap')+'</details>'+
        '<div class="row"><button class="primary" data-do="close">חזרה למפה</button></div>','tools');
      if(filters)content.querySelector('#geo-sites').append(filters);
      for(const id of expanded)content.querySelector('#'+id)?.setAttribute('open','');
      if(previous)content.querySelector('[data-do="'+previous+'"]')?.focus({preventScroll:true});
      dialog.scrollTop=scroll;
    }
    launch.onclick=tools;
    gps.onclick=locate;
    function locate(){
      const id=++pointSeq;
      const failed=err=>{
        if(id!==pointSeq||!active||!dialog.open)return;
        const reason=err?.code===1?'אין הרשאה למיקום.':'המיקום לא זמין כרגע.';
        open('המיקום שלי','<p>'+reason+' אפשר לגעת בכל נקודה במפה לזיהוי הסלע.</p>'+
          '<div class="row"><button class="primary" data-do="close">בחירה במפה</button><button data-do="gps">נסו שוב</button></div>','gps');
      };
      open('המיקום שלי','<p role="status">מאתר מיקום…</p><small>'+privacy+'</small>','gps');
      if(!navigator.geolocation)return failed();
      navigator.geolocation.getCurrentPosition(({coords})=>{
        if(id!==pointSeq||!active||!dialog.open)return;
        const ll=L.latLng(coords.latitude,coords.longitude);
        prepare();show=true;map.setView(ll,15,{animate:false});paint();schedule();identify(ll,coords.accuracy);
      },failed,{timeout:12000,enableHighAccuracy:true,maximumAge:10000});
    }
    function identify(ll,accuracy){
      if(!active)return;
      pointCtrl?.abort();
      const id=++pointSeq;
      marker?.remove();
      marker=L.circleMarker(ll,{interactive:false,radius:7,color:'#fff',fillColor:'#152d44',fillOpacity:1,weight:3}).addTo(map);
      const label='<small><bdi dir="ltr">'+ll.lat.toFixed(5)+', '+ll.lng.toFixed(5)+'</bdi></small>';
      const fallback=()=>data&&inside(data.box,ll.lng,ll.lat)?data.units.features.filter(f=>contains(f.geometry,ll.lng,ll.lat)):[];
      function finish(matches,rough){
        if(id!==pointSeq||!active)return;
        const list=unique(matches), p=list[0];
        let html='';
        if(!p)html+='<p>'+(rough?'אין כרגע נתונים לנקודה הזו. בדקו את החיבור או חזרו לאזור ששמרתם.':'אין מידע בנקודה הזו. נסו נקודה סמוכה.')+'</p>';
        if(p&&rough)html+='<p class="note">זיהוי משוער לפי המפה שבמכשיר.</p>';
        if(list.length>1)html+='<p>הנקודה סמוכה לגבול בין כמה יחידות סלע.</p>';
        for(const unit of list){
          const c=context(unit);
          html+='<div class="geo-card"><h3>'+(data&&data.colors[key(unit)]?swatch(unit):'')+
            (c?c.r[2]:name(unit))+'</h3>'+(c?'<p>'+name(unit)+' · '+c.age.split(' · ')[0]+'</p>':'')+'</div>';
        }
        if(p)html+='<small>המפה מתארת את הסלעים באזור. לזיהוי אבן בודדת נדרשת בדיקה בשטח.</small>';
        if(accuracy)html+='<small>דיוק המיקום כ־'+Math.round(accuracy)+' מ׳</small>';
        html+='<div class="row"><button class="primary" data-do="close">חזרה למפה</button><button data-do="tools">אפשרויות</button></div>';
        if(p){
          html+='<details><summary>מידע נוסף ומקורות</summary>'+label;
          for(const unit of list){
            html+='<p>'+name(unit)+' · '+code(unit)+'</p><div dir="ltr">'+esc(unit.name_eng)+'</div>'+
              '<small>'+esc(unit.mapname_he)+' · <bdi dir="ltr">'+esc(unit.mapcode)+'</bdi></small>'+
              lesson(unit)+'<small>'+esc(unit.referenceh)+'</small>';
          }
          html+=credit+fieldNote(ll,map)+courseNote(ll,course(),map)+quiz(list.length===1?p:null)+'</details>';
        }
        open('מה יש כאן?',html,'point');
      }
      if(saved||!navigator.onLine)return finish(fallback(),true);
      open('מה יש כאן?','<p role="status">מחפש במפה הגיאולוגית…</p><small>'+privacy+'</small>','point');
      pointCtrl=new AbortController();
      const request=pointCtrl, timeout=setTimeout(()=>request.abort(),12000);
      json(query(13,[+ll.lng.toFixed(6),+ll.lat.toFixed(6)]),request.signal)
        .then(j=>{if(dialog.open)finish(j.features,false);},()=>{if(dialog.open)finish(fallback(),true);}).finally(()=>clearTimeout(timeout));
    }
    dialog.addEventListener('close',()=>{
      if(dialog.open)return;
      pointSeq++;pointCtrl?.abort();marker?.remove();dispose?.();dispose=null;mode='';
    });
    dialog.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation();});
    dialog.addEventListener('input',e=>{
      if(!e.target.closest('.range'))return;
      alpha=Number(e.target.value);pane.style.opacity=alpha/100;
      e.target.nextElementSibling.textContent=alpha+'%';
    });
    dialog.addEventListener('click',async e=>{
      if(e.target===dialog){dialog.close();return;}
      const btn=e.target.closest('button');if(!btn)return;
      const {do:act,answer,unit}=btn.dataset;
      if(answer){
        const ok=answer==='true';
        btn.parentNode.nextElementSibling.textContent=ok?'נכון!':'נסו שוב';
        btn.setAttribute('aria-pressed',String(ok));return;
      }
      if(unit!=null){
        focus=focus===unit?'':unit;polygons?.setStyle(style);
        dialog.querySelectorAll('[data-unit]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.unit===focus)));
        return;
      }
      if(!act)return; // course filters handle their own clicks
      if(act==='close')return dialog.close();
      if(act==='tools')return tools();
      if(act==='units'){show=!show;if(!show){cancel();clear();}else{paint();schedule();}update();return tools();}
      if(act==='faults'){faults=!faults;paint();return tools();}
      if(act==='retry'){show=true;data=null;saved=false;schedule();return tools();}
      if(act.startsWith('go')){
        const [,lat,lng]=presets[Number(act.slice(2))];
        prepare();dialog.close();saved=false;show=true;map.setView([lat,lng],13,{animate:false});schedule();return;
      }
      if(act==='center'){if(!show){show=true;paint();schedule();}return identify(map.getCenter());}
      if(act==='gps')return locate();
      if(act==='terrain'){
        open('תבליט סביב מרכז המפה','<p role="status">טוען נתוני גובה…</p><button data-do="tools">חזרה</button>','terrain');
        const id=++pointSeq;
        try{
          const module=await import('./terrain.js?v=1');
          if(id!==pointSeq||!dialog.open)return;
          dispose=module.render(content,map.getCenter());
        }catch{if(id===pointSeq)content.querySelector('p').textContent='התבליט אינו זמין';}
        return;
      }
      const response=content.querySelector('#geo-response');
      try{
        if(act==='save'&&data){
          await area('put',data);response.textContent='האזור נשמר במכשיר';return;
        }
        if(act==='restore'){
          const record=await area('get');
          if(!dialog.open||mode!=='tools')return;
          if(!record){response.textContent='אין אזור שמור';return;}
          prepare();cancel();show=true;display(record,true);dialog.close();
          map.setView(record.center,record.z,{animate:false});return;
        }
        if(act==='remove'){await area('delete');response.textContent='השמירה נמחקה';}
      }catch{if(response)response.textContent='הפעולה לא הצליחה. בדקו מקום פנוי והרשאות אחסון.';}
    });
    function sync(next){
      if(next&&!bar.contains(launch))bar.prepend(hint,gps,launch);
      if(active===next)return;
      active=next;
      if(active){
        map.attributionControl.addAttribution(credit);
        map.on('moveend resize',schedule);schedule();update();
      }else{
        map.attributionControl.removeAttribution(credit);
        map.off('moveend resize',schedule);cancel();clear();data=null;saved=false;
        if(dialog.open)dialog.close();
        marker?.remove();pointSeq++;pointCtrl?.abort();
      }
    }
    return {sync,identify};
  }
  const api={mount,query,contains,context,unique,palette,inside,lesson};
  root.MDGeology=api;
})(typeof window==='object'?window:globalThis);
