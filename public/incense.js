// A historical sequence, not a trail. The segments join reference points only.
// UNESCO nomination, table p. 8, ICOMOS evaluation and OSM local anchors.
// The Graffon latitude in the nomination table is inconsistent with the Negev.
// Its OSM location is used instead. The three existing towns use their 3D anchors.
(function(root){
'use strict';
const unesco='https://whc.unesco.org/en/list/1107/';
const report='https://whc.unesco.org/archive/advisory_body_evaluation/1107rev.pdf';
const nomination='https://whc.unesco.org/uploads/nominations/1107rev.pdf#page=8';
const stops=[
 ['moa','מואה','Moa',30.541111,35.160833,'חאן ומצד','מעל החאן ששירת את השיירות ניצב מצד על גבעה. מכאן נעה הדרך מערבה מן הערבה אל ההרים.','Un fort dominait le caravansérail. Les caravanes quittaient ici la Arava pour monter vers les hauteurs du Néguev.',nomination],
 ['qazra','מצד קצרה','Qasra',30.55987,35.08799,'מצד','מעל נחל קצרה ניצב מצד קטן ורבוע. מיקומו הגבוה מאפשר להבין את הקשר בין תצפית לדרך.','Ce petit fort carré domine le wadi Qasra. Sa position haute permet de surveiller le passage.','https://mapcarta.com/12933426'],
 ['nekarot','מצד נקרות','Nekarot',30.57525,35.01165,'מצד ומאגר','ליד המגדל והחצר הוכשר מאגר נסתר לאיסוף מי שיטפונות. זו דרך לאגור מים גם בלי מעיין קבוע.','Près de la tour et de sa cour, un réservoir dissimulé recueillait les eaux des crues.','https://mapcarta.com/29228662'],
 ['saharonim','חאן סהרונים','Saharonim',30.60409,34.93850,'חאן ליד מעיין','החאן ליד עין סהרונים שירת את השיירות במכתש רמון. נמצאו בו חדרי מגורים, מטבחים ובתי מלאכה.','Dans le makhtesh Ramon, ce relais proche de la source comprenait des pièces de séjour, des cuisines et des ateliers.','https://mapcarta.com/he/W1162100301'],
 ['mahmal','מצד מחמל','Mahmal',30.68757,34.92859,'מעלה ומצד','הדרך עלתה אל השפה הצפונית של מכתש רמון. סמוך למצד המרובע נאגרו מי שיטפונות בבריכה.','La montée franchissait le rebord nord du makhtesh Ramon. Un bassin recueillait les crues près du fort carré.','https://mapcarta.com/fr/13231080'],
 ['grafon','מצד גרפון','Grafon',30.72364,34.88467,'מצד','מצד נוסף בדרך לרמת עבדת. שיטת הבנייה דומה לזו של מצד מחמל.','Autre fort sur la route du plateau d’Avdat. Sa construction rappelle celle du fort de Mahmal.','https://mapcarta.com/he/N9269176117'],
 ['avdat','עבדת','Avdat',30.794096,34.7731819,'עיר','כאן מסתיים הקטע הרציף שהוכרז בין מואה לעבדת. הדרך המסחרית המשיכה צפונה ומערבה אל חוף הים התיכון.','Ici se termine le tronçon continu inscrit depuis Moa. Les échanges se poursuivaient vers le littoral méditerranéen.','https://en.parks.org.il/reserve-park/avdat-national-park/',true],
 ['haluza','חלוצה','Haloutza · Elusa',31.09666667,34.65472222,'עיר','חלוצה שכנה בהמשך הציר לעזה. בתקופה הביזנטית הייתה לעיר גדולה ובה רחובות עמודים, מרחצאות וכנסיות.','Sur l’axe vers Gaza, Haloutza est devenue une grande ville byzantine avec thermes, rues à portiques et églises.','https://whc.unesco.org/en/list/1107/maps/',true],
 ['shivta','שבטה','Shivta',30.88137,34.63082,'עיר ממערב לציר','שבטה שוכנת ממערב לציר הראשי. הבריכות הציבוריות ובורות המים בחצרות הבתים ממחישים כיצד התקיים יישוב חקלאי במדבר.','À l’ouest de l’axe principal, les bassins publics et les citernes privées illustrent la vie agricole dans le désert.','https://en.parks.org.il/reserve-park/shivta-national-park/',true],
 ['mamshit','ממשית','Mamshit',31.02537,35.06432,'עיר על ציר אחר','ממשית נקשרה לציר מפטרה לדמשק. היא נכללת באתר המורשת לצד שלוש הערים האחרות, אך אינה תחנה ברצף מואה–עבדת.','Mamshit se trouvait sur l’axe Pétra–Damas. Elle fait partie des quatre villes inscrites, en dehors du tronçon Moa–Avdat.','https://en.parks.org.il/reserve-park/mamshit-national-park/',true]
].map(([slug,title,fr,lat,lon,type,he,description,url,model],i)=>({
  slug,title,fr,lat,lon,type,he,description,url,model:!!model,
  kind:'incense',layer:'incense',id:'incense:'+slug,key:'incense:'+slug,placed:[{name:title,lat,lon}],number:i<8?i+1:0
}));
function create({map,L,open,close,esc,norm,bar,head,body,fit}) {
  let group=null,last='',active=null;
  const filtered=q=>stops.filter(p=>!q||norm([p.title,p.fr,p.slug,p.type,'דרך הבשמים נבטים route de l’encens incense nabatéens'].join(' ')).includes(q));
  const ll=p=>[p.lat,p.lon];
  const badge=p=>p.number||'◆';
  const title=p=>badge(p)+' · '+p.title;
  const button=p=>'<button type="button" data-ir="'+p.slug+'">'+esc(title(p))+'</button>';
  const find=id=>stops.find(p=>p.id===id);
  function choose(e){
    const b=e.target.closest('[data-ir]');
    if(!b)return;
    const p=find('incense:'+b.dataset.ir);
    if(p)open(p);
    else if(b.dataset.ir==='all'){if(active)close();fit(stops.map(ll));}
  }
  bar.addEventListener('click',choose);
  body.addEventListener('click',choose);
  function sync(enabled,q,selected){
    active=selected?.kind==='incense'?selected:null;
    if(!enabled){
      if(group)map.removeLayer(group);
      group=null;last='';bar.hidden=true;return [];
    }
    const list=filtered(q),key=JSON.stringify([q,active?.id]);
    if(group&&key===last)return list.map(ll);
    last=key;
    if(group)map.removeLayer(group);
    group=L.layerGroup().addTo(map);
    const scroll=bar.scrollLeft;
    bar.hidden=false;
    bar.innerHTML='<button type="button" data-ir="all" class="ir-all">🐪 דרך הבשמים · כל המפה</button>'+list.map(button).join('');
    bar.scrollLeft=scroll;
    if(active)bar.querySelector('[data-ir="'+active.slug+'"]')?.setAttribute('aria-pressed','true');
    if(!q||list.length===stops.length){
      const line=(items,col,dash)=>{
        const pts=items.map(ll);
        L.polyline(pts,{weight:7,color:'#432718',opacity:.74,dashArray:dash,interactive:false}).addTo(group);
        L.polyline(pts,{weight:3,color:col,dashArray:dash,opacity:1,interactive:false}).addTo(group);
      };
      line(stops.slice(0,7),'#ffbe49','10 6');
      line(stops.slice(6,8),'#fff0ce','2 9');
    }
    list.forEach(p=>{
      const html='<span class="ir-pin'+(p.number?'':' ir-city')+(p===active?' ir-active':'')+'">'+badge(p)+'</span>';
      const icon=L.divIcon({className:'ir-marker',html,iconAnchor:[15,15],iconSize:[30,30]});
      const marker=L.marker(ll(p),{icon,keyboard:true,alt:title(p),title:title(p),riseOnHover:true,zIndexOffset:p===active?1900:1200});
      marker.bindTooltip(esc(p.title)+' · '+esc(p.fr),{direction:'top',offset:[0,-15]});
      marker.on('click',()=>open(p)).addTo(group);
    });
    return list.map(ll);
  }
  function sheet(p){
    const n=p.number;
    head.innerHTML='<span class="tnum" style="--c:#ffbf54">'+badge(p)+'</span><div><div class="sub">דרך הבשמים · '+p.type+'</div><h2 id="sheetTitle">'+esc(p.title)+' · <bdi>'+esc(p.fr)+'</bdi></h2></div><button type="button" class="close" id="closeSheet" aria-label="סגירה">✕</button>';
    const prev=n>1?stops[n-2]:null,next=n&&n<8?stops[n]:null;
    const link=p.model?'<a class="play" href="site3d.html?site='+p.slug+'&amp;from=incense">🏛️ '+esc(p.title)+' · תלת־ממד / 3D</a>':'';
    body.innerHTML='<div class="cta-zone">'+link+'<div class="ir-actions">'+(prev?button(prev):'')+'<button data-ir="all" type="button">כל המסלול</button>'+(next?button(next):'')+'</div></div>'+
     '<div class="tk-ref" style="border-color:#ffbf54"><b>'+esc(p.type)+'</b><p>'+esc(p.he)+'</p><p lang="fr" dir="ltr">'+esc(p.description)+'</p></div>'+
     '<div class="notice">פטרה ← מואה ← עבדת ← חלוצה ← עזה<br>קו מקווקו זהוב מציין את הקטע מואה–עבדת. הנקודות הבהירות מראות את ההמשך לחלוצה. ◆ ערים נוספות ברשת המסחר.<br>מפה סכמטית — גבולות ומיקומים מקורבים. לא לניווט בשטח.</div>'+
     '<p dir="ltr" lang="fr" class="notice">Pétra → Moa → Avdat → Haloutza → Gaza. Les tirets relient les étapes de Moa à Avdat. Les points clairs indiquent la direction de Haloutza. Les losanges signalent les villes associées. Tracé indicatif, impropre à la navigation.</p>'+
     '<div class="links">'+[[p.url,'מקור מקומי'],[report,'ICOMOS'],[unesco,'UNESCO']].map(([url,label])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>').join(' · ')+'</div>';
    head.querySelector('#closeSheet').onclick=()=>close();
    body.scrollTop=0;
  }
  function cards(q){
    const list=filtered(q);
    return !list.length?'':'<div class="sec-title">🐪 דרך הבשמים · פטרה ועזה דרך הנגב</div>'+list.map(p=>
      '<button type="button" class="tcard" data-place="'+p.id+'"><span class="tnum" style="--c:#ffbf54">'+badge(p)+'</span><span class="tbody"><b>'+esc(p.title)+' · <bdi>'+esc(p.fr)+'</bdi></b><small>'+esc(p.type)+(p.model?' · 3D':'')+'</small></span></button>').join('');
  }
  return {sync,sheet,find,cards,points:()=>stops.map(ll)};
}
root.MDIncense={create,stops};
})(typeof window==='undefined'?globalThis:window);
