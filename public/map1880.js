/* Historical overlay, opt-in. Source: https://map1880.com/developers/he/ */
(function(root){
  'use strict';
  const origin='https://map1880.com';
  const tiles='https://tiles.map1880.com/pef1880/{z}/{x}/{y}.webp';
  const credit='PEF travel map (map1880.com), CC BY 4.0';
  const tileCredit='PEF map: Levin 2013, PANGAEA, CC-BY 3.0';
  const phrases={
    he:['מפת 1880','סגירה','מפת PEF משנת 1880','שקיפות','מקומות היסטוריים','חיפוש מקום (עברית / שם היסטורי)','טוען…','לא ניתן לטעון. נסו שוב.','מקומות','ציטוטים','תחזרו לרשימה','מקור סרוק','מיקום משוער / דיוק','הציטוטים נאספו ב-AI וב-OCR ולא נבדקו בידי אדם. יש להשוות למקור הסרוק; ייתכנו דעות קדומות.','תרגום מכונה לעברית','עמוד','אין תוצאות','נסו שוב','עוד ציטוטים','המפה מכסה רק את אזור הסקר; התקרבו לזום 10 ומעלה.','שם מקור','עמוד סרוק משוער','מקור הנתונים','המפה לא נטענה; בדקו את החיבור.'],
    fr:['Carte 1880','Fermer','Carte PEF de 1880','Opacité','Lieux historiques','Chercher un lieu (hébreu / nom historique)','Chargement…','Chargement impossible. Réessayez.','lieux','citations','Retour aux lieux','Scan original','Précision / localisation','Citations issues d’IA et d’OCR, non vérifiées humainement. Comparez au scan ; certains témoignages reflètent les préjugés de leur époque.','Traduction automatique en hébreu','page','Aucun résultat','Réessayer','Autres citations','Couverture limitée à la zone du relevé ; zoomez à 10 ou plus.','Source','Page scannée approximative','Source des données','Carte non chargée ; vérifiez la connexion.'],
    en:['1880 map','Close','1880 PEF map','Opacity','Historical places','Find a place (Hebrew / historical name)','Loading…','Could not load. Try again.','places','quotes','Back to places','Original scan','Location / accuracy','AI and OCR extracted these quotations; no human review. Check the scan; historical accounts may contain prejudice.','Machine translation into Hebrew','page','No results','Retry','More quotes','Map covers the survey area only; zoom to 10 or above.','Source','Approximate scanned page','Data source','Map could not load; check connection.']
  };
  function safeUrl(v){try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}}
  function validFeature(f){const c=f?.geometry?.coordinates,p=f?.properties;return f?.geometry?.type==='Point'&&Array.isArray(c)&&c.length>=2&&Number.isFinite(c[0])&&Number.isFinite(c[1])&&Math.abs(c[0])<=180&&Math.abs(c[1])<=90&&typeof p?.id==='string'&&/^[\w.-]+$/.test(p.id);}
  function matches(p,q){return [p.name,p.name_he,p.name_ar,...(Array.isArray(p.aliases)?p.aliases:[])].some(s=>String(s||'').toLocaleLowerCase().includes(q.toLocaleLowerCase().trim()));}
  function attach(map,L){
    let lang='he'; try{lang=localStorage.getItem('mdl_mode_lang')||localStorage.getItem('mdl_lang')||'he';}catch{}
    const t=phrases[lang]||phrases.en, d=document;
    function el(tag,txt,cls){const n=d.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;}
    function link(label,url){const a=el('a',label);const u=safeUrl(url);if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';}return a;}
    function button(label,fn){const b=el('button',label);b.type='button';b.addEventListener('click',fn);return b;}
    const css=el('style');css.textContent=`
      #md1880Btn{border-color:#c9a7ff;color:#e3e9ff}
      #md1880Btn[aria-expanded=true],#md1880Btn[data-active="true"]{background:#c9a7ff;color:#0f1740;border-color:#fff}
      #layers [data-group="heritage"][data-md1880-active="true"]{border-color:#c9a7ff;box-shadow:inset 0 -2px #c9a7ff}
      body.list-view #md1880Btn{display:none!important}
      #md1880Panel{position:fixed;z-index:2450;inset-inline:12px;bottom:calc(134px + var(--safe-b,0px));max-width:440px;max-height:min(58dvh,520px);overflow:auto;overscroll-behavior:contain;background:#111a3d;color:#f4f6ff;border:1px solid #8296c7;border-radius:16px;padding:12px;box-shadow:0 8px 28px #000a;font:15px/1.45 system-ui,sans-serif}
      #md1880Panel[hidden],body.list-view #md1880Panel{display:none!important}
      #md1880Panel button,#md1880Panel input{font:inherit;color:inherit}
      #md1880Panel button{min-height:44px;border:1px solid #8296c7;border-radius:10px;background:#243362;padding:5px 9px;cursor:pointer}
      #md1880Panel header{position:sticky;top:-12px;z-index:1;background:#111a3d;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 0}
      #md1880Panel label{display:flex;align-items:center;gap:8px;min-height:44px}
      #md1880Panel input[type=checkbox]{width:24px;height:24px;accent-color:#ffd66e}
      #md1880Panel input[type=range]{flex:1;min-width:60px;min-height:44px;accent-color:#ffd66e}
      #md1880Panel input[type=search]{width:100%;min-height:44px;border:1px solid #8296c7;border-radius:8px;background:#081027;padding:8px}
      #md1880Panel a{color:#ffd66e;overflow-wrap:anywhere}
      #md1880Panel p{margin:6px 0}#md1880Panel small{color:#c2d0ef;display:block;overflow-wrap:anywhere}
      #md1880Results{display:grid;gap:6px;margin-top:8px;scroll-margin-top:60px}
      #md1880Results>button{text-align:start}
      #md1880Results article{border-top:1px solid #8296c7;padding:8px 0;overflow-wrap:anywhere}
      .md1880-pin{background:#a65c27;border:2px solid #fff5ca;border-radius:50%;box-shadow:0 1px 4px #0008}
      .md1880-cluster{display:grid;place-items:center;color:#fff;background:#784721;border:2px solid #ffdf9c;border-radius:50%;font-weight:800}
      @media(max-width:360px){#md1880Panel{inset-inline:6px;max-height:55dvh}}
    `;d.head.append(css);
    const btn=button('🗺️ '+t[0],()=>setOpen(panel.hidden));btn.id='md1880Btn';btn.className='lyr';btn.setAttribute('aria-label',t[0]);btn.title=t[0];btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','md1880Panel');const heritage=d.getElementById?.('lg_heritage');if(heritage)heritage.insertBefore(btn,heritage.firstChild);else d.body.append(btn);
    const panel=el('section');panel.id='md1880Panel';panel.hidden=true;panel.dir=lang==='he'?'rtl':'ltr';panel.setAttribute('aria-label',t[0]);panel.setAttribute('data-i18n-skip','');d.body.append(panel);
    const head=el('header');head.append(el('strong',t[0]),button(t[1],()=>setOpen(false)));panel.append(head);
    function setOpen(on){panel.hidden=!on;btn.setAttribute('aria-expanded',String(on));if(!on)btn.focus({preventScroll:true});}
    panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();setOpen(false);}});
    function check(label,fn){const l=el('label'),c=el('input');c.type='checkbox';c.addEventListener('change',()=>fn(c.checked));l.append(c,el('span',label));panel.append(l);return c;}
    const pane=map.createPane('md1880Tiles');pane.style.zIndex='250';pane.style.pointerEvents='none';
    const raster=L.tileLayer(tiles,{pane:'md1880Tiles',tileSize:512,zoomOffset:-1,minZoom:10,maxZoom:18,minNativeZoom:10,maxNativeZoom:15,bounds:[[31.14,34.27],[33.37,35.75]],opacity:.65,attribution:'<a href="https://map1880.com/developers/he/" target="_blank" rel="noopener">'+tileCredit+'</a>'});
    const tileStatus=el('small',t[19]);raster.on('tileerror',()=>tileStatus.textContent=t[23]);raster.on('loading',()=>tileStatus.textContent=t[19]);
    function markActive(){const active=map.hasLayer?.(raster)||map.hasLayer?.(group)||false;btn.setAttribute('data-active',String(active));const groupBtn=d.querySelector?.('#layers [data-group="heritage"]');if(groupBtn)groupBtn.setAttribute('data-md1880-active',String(active));}
    function toggleRaster(on){if(on)raster.addTo(map);else map.removeLayer(raster);tileStatus.hidden=!on;markActive();}
    const rasterCheck=check(t[2],toggleRaster);
    const slider=el('input');slider.type='range';slider.min='0';slider.max='100';slider.value='65';slider.setAttribute('aria-label',t[3]);const val=el('output','65%'),sl=el('label');sl.append(el('span',t[3]),slider,val);panel.append(sl);slider.addEventListener('input',()=>{val.textContent=slider.value+'%';raster.setOpacity(Number(slider.value)/100);});tileStatus.hidden=true;panel.append(tileStatus);
    const group=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:40,chunkedLoading:true,iconCreateFunction:c=>L.divIcon({className:'md1880-cluster',html:String(c.getChildCount()),iconSize:[34,34]})});
    let data=null, loading=null, detailToken=0, busy=false;
    const placesCheck=check(t[4],async on=>{if(!on){map.removeLayer(group);markActive();map.attributionControl?.removeAttribution(attribution);detailToken++;results.replaceChildren();search.hidden=true;return;}map.attributionControl?.addAttribution(attribution);search.hidden=false;await loadPlaces();if(placesCheck.checked&&data){group.addTo(map);markActive();renderList();}});
    const attribution='<a href="https://map1880.com/" target="_blank" rel="noopener">'+credit+'</a>';
    const search=el('input');search.type='search';search.placeholder=t[5];search.setAttribute('aria-label',t[5]);search.hidden=true;panel.append(search);search.addEventListener('input',renderList);
    const results=el('div');results.id='md1880Results';results.setAttribute('aria-live','polite');
    const warn=el('small',t[13]);warn.style.marginBlock='6px';panel.append(warn);
    const cr=el('small');cr.append(link(credit,origin+'/developers/he/'),d.createTextNode(' · '),link(tileCredit,'https://creativecommons.org/licenses/by/3.0/'));panel.append(cr,results);
    async function request(path){
      const res=await fetch(origin+path,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)});
      if(!res.ok)throw Error('HTTP '+res.status);
      return res.json();
    }
    async function loadPlaces(){
      if(data)return;if(loading)return loading;
      results.replaceChildren(el('p',t[6]));
      loading=(async()=>{try{
        const raw=await request('/data/v1/places.geojson');
        if(!Array.isArray(raw.features))throw Error('GeoJSON');
        data=raw.features.filter(validFeature);const markers=data.map(f=>{
          const p=f.properties,c=f.geometry.coordinates,m=L.marker([c[1],c[0]],{icon:L.divIcon({className:'md1880-pin',iconSize:[18,18]}),title:name(p),alt:name(p),bubblingMouseEvents:false});
          m.on('click',()=>openPlace(p));return m;
        });group.addLayers(markers);
      }catch{if(placesCheck.checked)results.replaceChildren(el('p',t[7]),button(t[17],async()=>{await loadPlaces();if(placesCheck.checked&&data){group.addTo(map);renderList();}}));}finally{loading=null;}})();return loading;
    }
    function name(p){return (lang==='he'&&p.name_he)||p.name||p.name_he||p.id;}
    function renderList(){detailToken++;if(!data||!placesCheck.checked)return;const q=search.value;const matching=data.filter(f=>matches(f.properties,q));const nearby=q?matching:matching.filter(f=>map.getBounds().contains([f.geometry.coordinates[1],f.geometry.coordinates[0]]));results.replaceChildren(el('small',nearby.length+' '+t[8]));
      if(!nearby.length)results.append(el('p',t[16]));
      nearby.slice(0,40).forEach(f=>results.append(button(name(f.properties)+' · '+(f.properties.quotes||0)+' '+t[9],()=>{map.setView([f.geometry.coordinates[1],f.geometry.coordinates[0]],Math.max(map.getZoom(),13));openPlace(f.properties);})));
    }
    async function openPlace(p){
      if(!placesCheck.checked||busy)return;busy=true;const token=++detailToken;setOpen(true);results.replaceChildren(el('p',t[6]));
      try{const r=await request('/place/'+encodeURIComponent(p.id)+'.json');if(token!==detailToken||!placesCheck.checked)return;
        const heading=el('strong',name(r));results.replaceChildren(button(t[10],renderList),heading,el('small',r.name_he&&r.name_he!==name(r)?r.name_he:r.name!==name(r)?r.name:''),el('small',t[12]+': '+[r.precision,r.precision_m!=null?r.precision_m+' m':'',r.position_source].filter(Boolean).join(' · ')),link(t[22]+' · '+credit,r.url),el('small',t[13]));
        const list=Array.isArray(r.quote_list)?r.quote_list:[];let count=0;
        function append(){
          more.remove();for(const q of list.slice(count,count+10)){
            const a=el('article');a.append(el('strong',[q.author,q.year].filter(Boolean).join(' · ')),el('small',[q.title,q.page?t[15]+' '+q.page:''].filter(Boolean).join(' · ')));
            if(lang==='he'&&q.translations?.he?.text){const h=el('p',q.translations.he.text);h.dir='rtl';a.append(el('small',t[14]),h);}
            const quote=el('p',q.text||'');quote.dir='auto';a.append(quote);
            if(safeUrl(q.scan_url))a.append(link(q.scan_page_approximate?t[21]:t[11],q.scan_url));
            if(safeUrl(q.url))a.append(d.createTextNode(' · '),link('Map1880',q.url));
            results.append(a);
          }count+=10;if(count<list.length)results.append(more);
        }
        const more=button(t[18],append);append();if(!list.length)results.append(el('p',t[16]));results.scrollIntoView({block:'start',behavior:'instant'});
      }catch{if(token===detailToken)results.replaceChildren(button(t[10],renderList),el('p',t[7]),button(t[17],()=>openPlace(p)));}finally{busy=false;}
    }
    if(root.location?.search&&new URLSearchParams(root.location.search).get('history')==='1880'){
      setOpen(true);rasterCheck.checked=true;toggleRaster(true);
      const center=map.getCenter();if(center.lat<31.14||center.lat>33.37||center.lng<34.27||center.lng>35.75)map.setView([32.25,35.01],10);
      else if(map.getZoom()<10)map.setZoom(10);
    }
    return {raster,group,panel};
  }
  root.MDMap1880={attach,validFeature,matches,safeUrl,tiles};
})(typeof window!=='undefined'?window:globalThis);
