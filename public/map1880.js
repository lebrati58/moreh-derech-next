/* « מפת 1880 » : la carte PEF de 1880 et les récits des voyageurs, sur la vraie carte. Mode opt-in, dans מורשת.
   Présentation claire inspirée du site source (feuille blanche, titres en serif, onglets) ; données ouvertes :
   https://map1880.com/developers/he/ — données CC BY 4.0, tuiles CC BY 3.0 (Levin 2013, PANGAEA). */
(function(root){
  'use strict';
  const origin='https://map1880.com';
  const tiles='https://tiles.map1880.com/pef1880/{z}/{x}/{y}.webp';
  const credit='PEF travel map (map1880.com), CC BY 4.0';
  const tileCredit='PEF map: Levin 2013, PANGAEA, CC-BY 3.0';
  const T={
    he:{chip:'מפת 1880',title:'ארץ ישראל, 1880',exit:'יציאה ממפת 1880',size:'הגדלה או הקטנה של החלון',today:'היום',slider:'מעבר בין מפת היום למפת 1880',search:'חיפוש מקום',tabs:['מקומות','סינון','אודות'],
      near:'מקומות באזור המפה',found:'תוצאות חיפוש',more:n=>'עוד '+n+' מקומות. קרבו את המפה או חפשו שם.',none:'אין כאן מקומות. הזיזו את המפה או חפשו שם.',noFound:'לא נמצא מקום בשם הזה.',loading:'טוען…',fail:'הטעינה נכשלה. בדקו את החיבור.',retry:'לנסות שוב',back:'לכל המקומות',
      quotes:n=>n===1?'ציטוט אחד':n+' ציטוטים',survey:'תיאור מסקר PEF',pef:'בסקר ה־PEF',sheet:'גיליון',visit:'ביקור',scan:'עמוד סרוק',approx:'קישור משוער',region:'מיקום משוער',orig:'טקסט המקור',machine:'תרגום מכונה',caution:'תיאור של נוסע מערבי: ייתכנו בו טעויות ודעות קדומות.',moreQ:'עוד ציטוטים',noQ:'אין ציטוטים למקום הזה.',onSite:'המקום באתר המקור',
      types:'איזה מקומות להציג?',all:'הכול',dots:'להציג את המקומות על המפה',pins:'להציג גם את הסיכות של מורה דרך',
      about:['המפה היא סקר ארץ ישראל המערבית של הקרן לחקר ארץ ישראל (PEF), שפורסם ב־1880.','הנקודות מובילות לציטוטים מספרי נוסעים בני המאה ה־19.','הציטוטים, המיקומים והתרגומים נאספו בידי AI מסריקות ולא נבדקו בידי אדם. לפני שמצטטים, משווים לעמוד הסרוק.'],site:'לאתר המקור',tileFail:'חלק מהמפה לא נטען. בדקו את החיבור.',
      type:{ruin:'חורבה',town:'עיר',tell:'תל',village:'כפר',spring:'מעיין',building:'מבנה',crossing:'מעבר',tomb:'קבר',shrine:'מקום קדוש',pool:'בריכה',peak:'פסגה',other:'אחר'}},
    fr:{chip:'Carte 1880',title:'La Terre d’Israël en 1880',exit:'Quitter la carte de 1880',size:'Agrandir ou réduire le panneau',today:'Actuel',slider:'Passer de la carte actuelle à celle de 1880',search:'Chercher un lieu',tabs:['Lieux','Filtrer','À propos'],
      near:'Lieux dans cette zone',found:'Résultats',more:n=>'Encore '+n+' lieux. Zoomez ou cherchez un nom.',none:'Aucun lieu ici. Déplacez la carte ou cherchez un nom.',noFound:'Aucun lieu à ce nom.',loading:'Chargement…',fail:'Chargement impossible. Vérifiez la connexion.',retry:'Réessayer',back:'Tous les lieux',
      quotes:n=>n+(n>1?' citations':' citation'),survey:'Description du relevé PEF',pef:'Nom PEF',sheet:'feuille',visit:'visite',scan:'Page scannée',approx:'lien approximatif',region:'Position approximative',orig:'Texte original',machine:'traduction automatique',caution:'Récit d’un voyageur occidental : erreurs et préjugés possibles.',moreQ:'Autres citations',noQ:'Aucune citation pour ce lieu.',onSite:'Voir sur le site source',
      types:'Quels lieux afficher ?',all:'Tous',dots:'Afficher les lieux sur la carte',pins:'Afficher aussi les repères de Moreh Derech',
      about:['La carte est le relevé de la Palestine occidentale du Palestine Exploration Fund (PEF), publié en 1880.','Les points mènent à des citations de voyageurs du XIXe siècle.','Citations, positions et traductions ont été recueillies par une IA à partir de scans, sans relecture humaine. Comparez à la page scannée avant de citer.'],site:'Site source',tileFail:'Une partie de la carte n’a pas chargé. Vérifiez la connexion.',
      type:{ruin:'Ruine',town:'Ville',tell:'Tel',village:'Village',spring:'Source',building:'Bâtiment',crossing:'Passage',tomb:'Tombeau',shrine:'Lieu saint',pool:'Bassin',peak:'Sommet',other:'Autre'}},
    en:{chip:'1880 map',title:'The Land of Israel in 1880',exit:'Leave the 1880 map',size:'Expand or shrink the panel',today:'Today',slider:'Switch between today’s map and 1880',search:'Find a place',tabs:['Places','Filter','About'],
      near:'Places in this area',found:'Search results',more:n=>n+' more places. Zoom in or search by name.',none:'No places here. Move the map or search by name.',noFound:'No place by that name.',loading:'Loading…',fail:'Could not load. Check your connection.',retry:'Try again',back:'All places',
      quotes:n=>n+(n===1?' quote':' quotes'),survey:'PEF survey description',pef:'PEF name',sheet:'sheet',visit:'visited',scan:'Scanned page',approx:'approximate link',region:'Approximate location',orig:'Original text',machine:'machine translation',caution:'A Western traveller’s account: may contain errors and prejudice.',moreQ:'More quotes',noQ:'No quotes for this place.',onSite:'View on the source site',
      types:'Which places to show?',all:'All',dots:'Show places on the map',pins:'Also show Moreh Derech pins',
      about:['The map is the Palestine Exploration Fund (PEF) Survey of Western Palestine, published in 1880.','The dots lead to quotes from 19th-century travellers’ books.','Quotes, locations and translations were collected by AI from scans, with no human review. Compare with the scanned page before quoting.'],site:'Source site',tileFail:'Part of the map did not load. Check your connection.',
      type:{ruin:'Ruin',town:'Town',tell:'Tell',village:'Village',spring:'Spring',building:'Building',crossing:'Crossing',tomb:'Tomb',shrine:'Shrine',pool:'Pool',peak:'Peak',other:'Other'}},
    ru:{chip:'Карта 1880',title:'Земля Израиля в 1880 году',exit:'Закрыть карту 1880 года',size:'Развернуть или свернуть панель',today:'Сегодня',slider:'От современной карты к карте 1880 года',search:'Найти место',tabs:['Места','Фильтр','О карте'],
      near:'Места на этом участке',found:'Результаты поиска',more:n=>'Ещё мест: '+n+'. Приблизьте карту или введите название.',none:'Здесь нет мест. Сдвиньте карту или введите название.',noFound:'Такого места не найдено.',loading:'Загрузка…',fail:'Не удалось загрузить. Проверьте соединение.',retry:'Повторить',back:'Все места',
      quotes:n=>'цитат: '+n,survey:'Описание съёмки PEF',pef:'Название PEF',sheet:'лист',visit:'посещение',scan:'Скан страницы',approx:'ссылка приблизительная',region:'Положение приблизительное',orig:'Исходный текст',machine:'машинный перевод',caution:'Рассказ западного путешественника: возможны ошибки и предубеждения.',moreQ:'Ещё цитаты',noQ:'Для этого места нет цитат.',onSite:'На сайте-источнике',
      types:'Какие места показывать?',all:'Все',dots:'Показывать места на карте',pins:'Показывать и метки «Море Дерех»',
      about:['Карта — съёмка Западной Палестины Фонда исследования Палестины (PEF), изданная в 1880 году.','Точки ведут к цитатам из книг путешественников XIX века.','Цитаты, координаты и переводы собраны ИИ по сканам и не проверены человеком. Перед цитированием сверяйтесь со сканом.'],site:'Сайт-источник',tileFail:'Часть карты не загрузилась. Проверьте соединение.',
      type:{ruin:'Руины',town:'Город',tell:'Телль',village:'Деревня',spring:'Источник',building:'Здание',crossing:'Переправа',tomb:'Гробница',shrine:'Святыня',pool:'Водоём',peak:'Вершина',other:'Другое'}}
  };
  function safeUrl(v){try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}}
  function validFeature(f){const c=f?.geometry?.coordinates,p=f?.properties;return f?.geometry?.type==='Point'&&Array.isArray(c)&&c.length>=2&&Number.isFinite(c[0])&&Number.isFinite(c[1])&&Math.abs(c[0])<=180&&Math.abs(c[1])<=90&&typeof p?.id==='string'&&/^[\w.-]+$/.test(p.id);}
  function matches(p,q){return [p.name,p.name_he,p.name_ar,...(Array.isArray(p.aliases)?p.aliases:[])].some(s=>String(s||'').toLocaleLowerCase().includes(q.toLocaleLowerCase().trim()));}
  const typeOf=p=>Object.prototype.hasOwnProperty.call(T.he.type,p.type)?p.type:'other';
  const years=p=>p.first_year?(p.last_year&&p.last_year!==p.first_year?p.first_year+'–'+p.last_year:String(p.first_year)):'';
  const CSS=`
#md1880Btn{border-color:#d9b98a;color:#f6e7cc}
#layers [data-group="heritage"][data-md1880-active="true"]{border-color:#d9b98a;box-shadow:inset 0 -2px #d9b98a}
body.list-view #md1880Btn,body.list-view .m80,body.list-view .m80-cmp{display:none!important}
body.md1880-on:not(.list-view) :is(#layers,#searchRow,#chips,#irBar,#svReady,.tk-bar,.sc-find,.hil-bar,.itl,.itl-open,.count-pill,.base-pick,#fit,.light-fab,.g-fab){display:none!important}
body.md1880-on:not(.md1880-pins) .leaflet-marker-pane,body.md1880-solid .leaflet-tile-pane,body.md1880-solid .leaflet-mdHeLabels-pane{visibility:hidden}
body.md1880-solid #map{background:#eee4d0}
body.md1880-on .leaflet-control-attribution{background:#ffffffd9!important;color:#4a3d30!important;font-size:9.5px;line-height:1.3}body.md1880-on .leaflet-control-attribution a{color:#4a3d30!important}
body.md1880-on .sheet:not(.peek):not(.full){box-shadow:none}
body.md1880-on .leaflet-bottom{bottom:var(--m80-h,0px)!important}
body.md1880-on:not(.list-view) .map-fab.me-fab{inset-inline:auto 12px!important;bottom:calc(var(--m80-h,0px) + 28px)!important}
body.md1880-on:not(.list-view) .cf-fab{bottom:calc(var(--m80-h,0px) + 28px)!important}
.m80,.m80-cmp{--ink:#23180f;--soft:#6d5f50;--line:#e6dccb;--cream:#fbf7ef;--wine:#a3264a;color:var(--ink);color-scheme:light;font:15px/1.5 system-ui,sans-serif;box-sizing:border-box}
.m80 *,.m80-cmp *{box-sizing:border-box}
.m80{position:fixed;z-index:960;inset-inline:0;bottom:0;height:var(--m80-size,176px);max-height:calc(100dvh - 84px);display:flex;flex-direction:column;background:#fff;border-radius:20px 20px 0 0;box-shadow:0 -6px 26px #0006;overflow:hidden;transition:height .22s ease-out}
.m80[hidden],.m80-cmp[hidden]{display:none}
.m80 button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}
.m80 :is(button,a,input,summary):focus-visible,.m80-cmp input:focus-visible{outline:3px solid #2f6fd6;outline-offset:1px}
.m80 .grab{display:block;width:100%;height:20px;flex:none;touch-action:none}
.m80 .grab::before{content:"";display:block;width:46px;height:5px;border-radius:9px;background:#d8ccb8;margin:8px auto 0}
.m80 .hd{flex:none;display:flex;align-items:center;gap:8px;padding:0 16px 6px;touch-action:none}
.m80 h2,.m80 h3,.m80 blockquote,.m80 .row b{font-family:"Frank Ruhl Libre","Noto Serif Hebrew","David Libre",Georgia,"Times New Roman",serif}
.m80 h2{flex:1;margin:0;font-size:21px;line-height:1.2;font-weight:700}
.m80 .x{width:40px;height:40px;border-radius:50%;background:var(--cream);display:grid;place-items:center;font-size:18px;line-height:1}
.m80 .find{flex:none;padding:0 16px 6px}
.m80 input[type=search]{width:100%;height:44px;border:1px solid var(--line);border-radius:12px;background:var(--cream);color:var(--ink);font:inherit;font-size:16px;padding:0 14px}
.m80 input::placeholder{color:#837565}
.m80 .tabs{flex:none;display:flex;border-bottom:1px solid var(--line)}
.m80 .tabs button{flex:1;height:44px;display:grid;place-items:center;font-weight:600;color:var(--soft);border-bottom:3px solid transparent}
.m80 .tabs button[aria-selected=true]{color:var(--ink);border-color:var(--wine)}
.m80 .body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px 16px calc(20px + env(safe-area-inset-bottom,0px))}
.m80 .cap{margin:0 0 4px;font-size:13px;font-weight:600;color:var(--soft)}
.m80 .row{display:flex;width:100%;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--line)}
.m80 .row span{flex:1;min-width:0}.m80 .row b{display:block;font-size:18px;line-height:1.25}.m80 .row small{display:block;font-size:13px;color:var(--soft)}
.m80 .row::after{content:"›";font-size:24px;line-height:1;color:#a89a86}.m80[dir=rtl] .row::after{content:"‹"}
.m80 .back{min-height:40px;color:var(--wine);font-weight:600}
.m80 h3{margin:2px 0 4px;font-size:28px;line-height:1.2;font-weight:700}
.m80 .meta{margin:0;font-size:14px;color:var(--soft)}
.m80 article{margin-top:14px;padding-top:14px;border-top:1px solid var(--line);overflow-wrap:anywhere}
.m80 blockquote{margin:0 0 8px;font-size:18px;line-height:1.6;unicode-bidi:plaintext}
.m80 article p{margin:0 0 4px;font-size:14px;line-height:1.5;color:var(--soft)}.m80 article cite{font-style:italic}
.m80 a{color:var(--wine)}
.m80 details{margin-top:4px;font-size:14px;color:var(--soft)}.m80 summary{cursor:pointer;min-height:32px;display:list-item;padding-top:4px}.m80 details div{padding:6px 0;unicode-bidi:plaintext;color:var(--ink)}
.m80 .warn{font-size:13px!important;color:#8a4b12!important}
.m80 .dark{display:inline-grid;place-items:center;min-height:44px;padding:0 18px;margin-top:12px;border-radius:10px;background:var(--ink);color:#fff;font-weight:600}
.m80 .types{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 14px}
.m80 .types button{min-height:40px;padding:0 14px;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:99px;background:var(--cream);font-weight:600;font-size:14px}
.m80 .types small{font-weight:400;color:var(--soft)}
.m80 .types button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}.m80 .types [aria-pressed=true] small{color:#e6dccb}
.m80 label.sw{display:flex;align-items:center;gap:12px;min-height:48px;border-top:1px solid var(--line)}
.m80 input[type=checkbox]{width:22px;height:22px;accent-color:var(--wine);flex:none}
.m80 .about p{margin:0 0 10px}.m80 .about small{display:block;margin-top:8px;color:var(--soft);font-size:13px}
.m80-cmp{position:fixed;z-index:940;bottom:calc(var(--m80-h,0px) + 32px);inset-inline:78px;max-width:330px;margin-inline:auto;height:46px;display:flex;align-items:center;gap:9px;padding:0 15px;border-radius:99px;background:#fff;box-shadow:0 3px 12px #0005;font-size:13.5px;font-weight:700}
.m80-cmp input{flex:1;min-width:0;height:44px;margin:0;accent-color:var(--wine)}
body.md1880-full .m80-cmp,body.md1880-full .me-fab,body.md1880-full .cf-fab{visibility:hidden}
.m80-pin{display:grid;place-items:center}.m80-pin i{display:block;width:var(--d);height:var(--d);border-radius:50%;background:#a3264a;border:2px solid #fff;box-shadow:0 1px 4px #0007}
.m80-pin.on i{background:#23180f;box-shadow:0 0 0 4px #a3264a99,0 1px 4px #0007}
.m80-cl{display:grid;place-items:center;color:#fff;background:#a3264ae6;border:2px solid #fff;border-radius:50%;font:700 13px/1 system-ui,sans-serif;box-shadow:0 1px 5px #0006}
@media(min-width:900px){.m80{inset-inline:auto 14px;top:96px;bottom:14px;width:400px;height:auto!important;max-height:none;border-radius:18px}.m80 .grab{height:10px;visibility:hidden}.m80-cmp{inset-inline:14px 428px}body.md1880-on:not(.list-view) .map-fab.me-fab{inset-inline:auto 428px!important}}
@media(prefers-reduced-motion:reduce){.m80{transition:none}}
`;
  function attach(map,L){
    let lang='he'; try{lang=localStorage.getItem('mdl_mode_lang')||localStorage.getItem('mdl_lang')||'he';}catch{}
    if(!T[lang])lang='en';
    const t=T[lang],d=document,body=d.body;
    const el=(tag,txt,cls)=>{const n=d.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;};
    const button=(label,fn,cls)=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);return b;};
    const link=(label,url,cls)=>{const a=el('a',label,cls),u=safeUrl(url);if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';}return a;};
    const css=el('style');css.textContent=CSS;d.head.append(css);

    // Bouton dans מורשת : un appui ouvre directement la vieille carte et ses lieux
    const btn=button('🗺️ '+t.chip,()=>active?close():open());btn.id='md1880Btn';btn.className='lyr';btn.setAttribute('aria-pressed','false');
    const heritage=d.getElementById('lg_heritage');if(heritage)heritage.insertBefore(btn,heritage.firstChild);else body.append(btn);

    // Feuille : titre, recherche, onglets, contenu
    const panel=el('section',undefined,'m80');panel.id='md1880Panel';panel.hidden=true;panel.dir=lang==='he'?'rtl':'ltr';panel.setAttribute('aria-label',t.title);panel.setAttribute('data-i18n-skip','');
    const grab=button('',()=>{if(!dragged)size(sizeName==='half'?'full':sizeName==='full'?'peek':'half');},'grab');grab.setAttribute('aria-label',t.size);
    const head=el('div',undefined,'hd'),x=button('✕',()=>close(),'x');x.setAttribute('aria-label',t.exit);x.title=t.exit;head.append(el('h2',t.title),x);
    const find=el('div',undefined,'find'),search=el('input');search.type='search';search.placeholder=t.search;search.setAttribute('aria-label',t.search);search.autocomplete='off';search.enterKeyHint='search';find.append(search);
    const tabs=el('div',undefined,'tabs');tabs.setAttribute('role','tablist');
    const main=el('div',undefined,'body');main.id='md1880Body';main.setAttribute('role','tabpanel');
    const tabBtns=t.tabs.map((n,i)=>{const b=button(n,()=>{if(sizeName==='peek')size('half');show(i);});b.setAttribute('role','tab');b.setAttribute('aria-controls',main.id);tabs.append(b);return b;});
    panel.append(grab,head,find,tabs,main);body.append(panel);
    // Curseur « aujourd'hui ⟷ 1880 », toujours visible au-dessus de la feuille
    const cmp=el('label',undefined,'m80-cmp');cmp.hidden=true;cmp.dir=panel.dir;cmp.setAttribute('data-i18n-skip','');
    const slider=el('input');slider.type='range';slider.min='0';slider.max='100';slider.value='100';slider.setAttribute('aria-label',t.slider);cmp.append(el('span',t.today),slider,el('span','1880'));body.append(cmp);
    slider.addEventListener('input',()=>{raster.setOpacity(Number(slider.value)/100);solid();});

    const pane=map.createPane('md1880Tiles');pane.style.zIndex='250';pane.style.pointerEvents='none';
    map.createPane('md1880Pins').style.zIndex='610';
    const raster=L.tileLayer(tiles,{pane:'md1880Tiles',tileSize:512,zoomOffset:-1,minZoom:9,maxZoom:18,minNativeZoom:10,maxNativeZoom:15,bounds:[[31.14,34.27],[33.37,35.75]],opacity:1,attribution:'<a href="https://map1880.com/developers/he/" target="_blank" rel="noopener">'+tileCredit+'</a>'});
    let tileFail=false;raster.on('tileerror',()=>{if(!tileFail){tileFail=true;if(tab===0&&!place)renderList();}});raster.on('load',()=>{tileFail=false;});
    const group=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:46,disableClusteringAtZoom:15,spiderfyOnMaxZoom:false,chunkedLoading:true,clusterPane:'md1880Pins',iconCreateFunction:c=>{const n=c.getChildCount(),s=n>99?42:n>9?36:30;return L.divIcon({className:'m80-cl',html:String(n),iconSize:[s,s]});}});
    const attribution='<a href="https://map1880.com/" target="_blank" rel="noopener">'+credit+'</a>';

    let active=false,sizeName='peek',dragged=false,tab=0,place=null,data=null,loading=null,failed=false,type='',dots=true,token=0;const markers=new Map();
    const wide=()=>root.matchMedia&&root.matchMedia('(min-width:900px)').matches;
    const heights=()=>({peek:176,half:Math.round(root.innerHeight*.54),full:root.innerHeight-84});
    function setH(h){panel.style.setProperty('--m80-size',h+'px');d.documentElement.style.setProperty('--m80-h',active&&!wide()?h+'px':'0px');}
    function size(n){sizeName=n;setH(heights()[n]);body.classList.toggle('md1880-full',active&&n==='full'&&!wide());grab.setAttribute('aria-expanded',String(n!=='peek'));}
    function solid(){body.classList.toggle('md1880-solid',active&&Number(slider.value)>=100);}
    // Glisser la poignée ou le titre pour agrandir / réduire
    [grab,head].forEach(h=>h.addEventListener('pointerdown',e=>{if(e.target===x||wide())return;const y0=e.clientY,h0=panel.offsetHeight;dragged=false;
      const mv=ev=>{const dy=y0-ev.clientY;if(Math.abs(dy)>6)dragged=true;if(dragged){panel.style.transition='none';setH(Math.max(120,Math.min(heights().full,h0+dy)));}};
      const up=()=>{root.removeEventListener('pointermove',mv);root.removeEventListener('pointerup',up);root.removeEventListener('pointercancel',up);panel.style.transition='';if(dragged){const H=heights(),now=panel.offsetHeight;size(Object.keys(H).sort((a,b)=>Math.abs(H[a]-now)-Math.abs(H[b]-now))[0]);setTimeout(()=>{dragged=false;},0);}};
      root.addEventListener('pointermove',mv);root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);}));
    root.addEventListener('resize',()=>{if(active)size(sizeName);});
    panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();if(place)back();else close();}});

    function open(){
      active=true;panel.hidden=cmp.hidden=false;body.classList.add('md1880-on');btn.setAttribute('aria-pressed','true');d.querySelector('#layers [data-group="heritage"]')?.setAttribute('data-md1880-active','true');
      raster.addTo(map);solid();size('peek');
      const c=map.getCenter();if(c.lat<31.14||c.lat>33.37||c.lng<34.27||c.lng>35.75)map.setView([31.9,35.05],10);else if(map.getZoom()<10)map.setZoom(10);
      map.attributionControl?.addAttribution(attribution);show(0);loadPlaces();
    }
    function close(){
      if(!active)return;active=false;token++;place=null;panel.hidden=cmp.hidden=true;body.classList.remove('md1880-on','md1880-solid','md1880-full');btn.setAttribute('aria-pressed','false');d.querySelector('#layers [data-group="heritage"]')?.setAttribute('data-md1880-active','false');
      map.removeLayer(raster);map.removeLayer(group);map.attributionControl?.removeAttribution(attribution);setH(176);mark(null);btn.focus({preventScroll:true});
    }
    function mark(id){d.querySelectorAll('.m80-pin.on').forEach(n=>n.classList.remove('on'));if(id)markers.get(id)?.getElement()?.classList.add('on');}

    async function request(path){
      const res=await fetch(origin+path,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)});
      if(!res.ok)throw Error('HTTP '+res.status);
      return res.json();
    }
    function loadPlaces(){
      if(data){syncDots();return;}if(loading)return loading;failed=false;renderList();
      return loading=(async()=>{try{
        const raw=await request('/data/v1/places.geojson');if(!Array.isArray(raw.features))throw Error('GeoJSON');
        data=raw.features.filter(validFeature);
        data.forEach(f=>{const p=f.properties,c=f.geometry.coordinates,n=p.quotes||0,s=n>20?20:n>4?16:12;
          const m=L.marker([c[1],c[0]],{pane:'md1880Pins',icon:L.divIcon({className:'m80-pin',html:'<i style="--d:'+s+'px"></i>',iconSize:[30,30]}),title:name(p),alt:name(p),bubblingMouseEvents:false});
          m.on('click',()=>openPlace(p));m.on('add',()=>{if(place&&place.id===p.id)m.getElement()?.classList.add('on');});markers.set(p.id,m);});
        fillDots();
      }catch{failed=true;}finally{loading=null;if(active){syncDots();if(tab===0&&!place)renderList();else if(tab===1)renderFilter();}}})();
    }
    const shown=()=>data?(type?data.filter(f=>typeOf(f.properties)===type):data):[];
    function fillDots(){group.clearLayers();group.addLayers(shown().map(f=>markers.get(f.properties.id)));}
    function syncDots(){if(active&&dots&&data)group.addTo(map);else map.removeLayer(group);}
    function name(p){return (lang==='he'&&p.name_he)||p.name||p.name_he||p.id;}
    const kind=p=>typeOf(p)==='other'?'':t.type[typeOf(p)];
    const sub=(...a)=>a.filter(Boolean).join(' · ');

    function show(i){tab=i;token++;place=null;mark(null);tabBtns.forEach((b,k)=>b.setAttribute('aria-selected',String(k===i)));main.scrollTop=0;[renderList,renderFilter,renderAbout][i]();}
    function failBox(fn){const w=el('div');w.append(el('p',t.fail,'cap'),button(t.retry,fn,'dark'));return w;}
    function renderList(){
      if(tab!==0||place)return;const q=search.value.trim();
      if(!data){main.replaceChildren(failed?failBox(loadPlaces):el('p',t.loading,'cap'));return;}
      const c=map.getCenter(),dist=f=>{const g=f.geometry.coordinates;return (g[1]-c.lat)**2+((g[0]-c.lng)*.85)**2;},b=map.getBounds();
      const all=(q?shown().filter(f=>matches(f.properties,q)):shown().filter(f=>b.contains([f.geometry.coordinates[1],f.geometry.coordinates[0]]))).map(f=>[dist(f),f]).sort((a,z)=>a[0]-z[0]).map(a=>a[1]);
      const out=[];if(tileFail)out.push(el('p',t.tileFail,'cap warn'));
      out.push(el('p',all.length?(q?t.found:t.near)+' · '+all.length:(q?t.noFound:t.none),'cap'));
      all.slice(0,40).forEach(f=>{const p=f.properties,r=button('',()=>openPlace(p,true),'row'),s=el('span');s.append(el('b',name(p)),el('small',sub(kind(p),p.quotes?t.quotes(p.quotes):p.survey_quotes?t.survey:'',years(p))));r.append(s);out.push(r);});
      if(all.length>40)out.push(el('p',t.more(all.length-40),'cap'));
      main.replaceChildren(...out);
    }
    function renderFilter(){
      if(tab!==1)return;const out=[el('p',t.types,'cap')],w=el('div',undefined,'types'),n={};
      (data||[]).forEach(f=>{const k=typeOf(f.properties);n[k]=(n[k]||0)+1;});
      const chip=(k,label,c)=>{const b=button(label,()=>{type=k;fillDots();renderFilter();});b.setAttribute('aria-pressed',String(type===k));b.append(el('small',String(c)));w.append(b);};
      if(data){chip('',t.all,data.length);Object.keys(n).sort((a,b)=>(a==='other')-(b==='other')||n[b]-n[a]).forEach(k=>chip(k,t.type[k],n[k]));}else w.append(failed?failBox(loadPlaces):el('p',t.loading,'cap'));
      out.push(w);
      const sw=(label,on,fn)=>{const l=el('label',undefined,'sw'),c=el('input');c.type='checkbox';c.checked=on;c.addEventListener('change',()=>fn(c.checked));l.append(c,el('span',label));out.push(l);};
      sw(t.dots,dots,v=>{dots=v;syncDots();});sw(t.pins,body.classList.contains('md1880-pins'),v=>body.classList.toggle('md1880-pins',v));
      main.replaceChildren(...out);
    }
    function renderAbout(){const w=el('div',undefined,'about');t.about.forEach(s=>w.append(el('p',s)));w.append(link(t.site+' ↗',origin+'/','dark'));w.lastChild.style.cssText='color:#fff;text-decoration:none';const s=el('small');s.append(link(credit,origin+'/developers/he/'));const s2=el('small');s2.append(link(tileCredit,'https://creativecommons.org/licenses/by/3.0/'));w.append(s,s2);main.replaceChildren(w);}
    function back(){show(0);}

    function article(q){
      const a=el('article'),he=lang==='he'&&q.translations?.he?.text,en=lang!=='he'&&q.language!=='en'&&q.translations?.en?.text,tr=he||en;
      a.append(el('blockquote',tr||q.text||''));
      const by=el('p');by.append(d.createTextNode(q.source==='survey'?t.survey+' · ':''),d.createTextNode((q.author||'')+(q.title?', ':'')),el('cite',q.title||''));a.append(by);
      const ln=el('p');if(q.visited||q.year)ln.append(d.createTextNode((q.source==='survey'?'':t.visit+' ')+(q.visited&&!(lang!=='en'&&/[a-z]{3}/i.test(q.visited))?q.visited:q.year||'')));
      if(safeUrl(q.scan_url)){if(ln.childNodes.length)ln.append(d.createTextNode(' · '));ln.append(link(t.scan+(q.page?' '+q.page:'')+(q.scan_page_approximate?' ('+t.approx+')':''),q.scan_url));}a.append(ln);
      if(q.caution)a.append(el('p',t.caution,'warn'));
      if(tr&&q.text){const x=el('details'),v=el('div',q.text);v.dir='auto';x.append(el('summary',t.orig+(q.translations?.[he?'he':'en']?.status==='reviewed'?'':' · '+t.machine)),v);a.append(x);}
      return a;
    }
    async function openPlace(p,go){
      const my=++token;place=p;tab=0;tabBtns.forEach((b,k)=>b.setAttribute('aria-selected',String(k===0)));
      if(sizeName!=='half')size('half');search.blur();
      const f=data?.find(o=>o.properties.id===p.id);
      if(f){const z=Math.max(map.getZoom(),go?13:0),ll=[f.geometry.coordinates[1],f.geometry.coordinates[0]],off=wide()?0:(heights().half-76)/2;map.setView(map.unproject(map.project(ll,z).add([0,off]),z),z);}
      mark(p.id);
      const top=[button((lang==='he'?'→ ':'← ')+t.back,back,'back'),el('h3',name(p)),el('p',sub(kind(p),name(p)!==p.name&&p.name?t.pef+': \u2068'+p.name+'\u2069':'',p.sheet>=1&&p.sheet<=26?t.sheet+' '+p.sheet:''),'meta')];
      if(p.precision==='region')top.push(el('p',t.region,'meta warn'));
      main.scrollTop=0;main.replaceChildren(...top,el('p',t.loading,'cap'));
      try{const r=await request('/place/'+encodeURIComponent(p.id)+'.json');if(my!==token||!active)return;
        const list=Array.isArray(r.quote_list)?r.quote_list:[],box=el('div');let n=0;
        const more=button(t.moreQ,()=>add(),'dark');const add=()=>{more.remove();list.slice(n,n+10).forEach(q=>box.append(article(q)));n+=10;if(n<list.length)box.append(more);};
        main.replaceChildren(...top,el('p',sub(list.length?t.quotes(list.length):t.noQ,years(r)),'meta'),box);add();
        const s=el('p',undefined,'cap');s.style.marginTop='16px';s.append(link(t.onSite+' ↗',r.url||origin+'/place/'+p.id));main.append(s);
      }catch{if(my===token&&active)main.replaceChildren(...top,failBox(()=>openPlace(p)));}
    }
    let timer=0;search.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(tab!==0||place)show(0);else renderList();},120);});
    search.addEventListener('focus',()=>{if(sizeName==='peek')size('half');if(tab!==0||place)show(0);});
    map.on('moveend',()=>{if(active&&tab===0&&!place&&!search.value.trim())renderList();});
    if(root.location?.search&&new URLSearchParams(root.location.search).get('history')==='1880')open();
    return {raster,group,panel,open,close};
  }
  root.MDMap1880={attach,validFeature,matches,safeUrl,tiles,typeOf,years,T};
})(typeof window!=='undefined'?window:globalThis);
