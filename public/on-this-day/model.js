import {addDays,hebrew,matches} from './calendar.js?v=1';

// Index by Hebrew name, not by street. Two streets never create two alerts.
export function select(people, reminders, {iso,range='7',category='',candidates,policy='adar1',low=false}) {
  const all = range==='all';
  if (!iso && !all) return [];
  const days=all?[]:Array.from({length:['7','30'].includes(range)?Number(range):1},(_,i)=>{
    const date=addDays(iso,i+(range==='tomorrow'?1:0));
    return {date, heb:hebrew(date)};
  });
  const rows=[];
  for (const [key,p] of Object.entries(people)) {
    if (candidates && !candidates.has(key)) continue;
    if (category==='hiloula' ? p.kind!=='hiloula' : category && category!==p.category) continue;
    const entry=reminders[key];
    if (!low && (p.low||p.initialConfidence==='LOW')) continue;
    const day=entry && days.find(x=>matches({...entry,adar:p.adar},x.heb,policy));
    if (!all && !day) continue;
    rows.push({key, date:day?.date,entry});
  }
  return rows.sort((a,b)=> (a.date||'').localeCompare(b.date||'') || Number(!a.entry)-Number(!b.entry) || a.key.localeCompare(b.key,'he'));
}

// Curated matches against the existing graves layer. Require BOTH catalogue
// identity and the expected Hebrew site name. A marker denotes a site only.
const accepted={
 'n278473196':'הרצל','n278473935':'וייצמן','n1069857426':'בן-גוריון',
 'n2404045955':'רמב"ם','n3560807035':'מנחם בגין','n3560888686':'הרב קוק',
 'n5944266787':'רבי עקיבא','n6083584820':'יצחק ולאה רבין','n6654558127':"זאב ויוענה ז'בוטינסקי",
 'n8449473505':'יצחק שמיר','n8449473508':'גולדה מאיר','n8449473509':'לוי אשכול',
 'n8449473510':'יוסף שפרינצק','n8449473511':'אליעזר קפלן','n8449509423':'שניאור זלמן',
 'n14056739843':'הארי','n14059256928':'זכריה בן הקצב','w493703983':'שמעון בר יוחאי',
 'q18192136':'חבקוק','q133042':'שמואל יוסף עגנון','q208477':'משה שרת','q111087':'עפרה חזה',
 'q128894':'יצחק בן צבי','q319015':'יגאל אלון','q138007':'לאה גולדברג','q380425':'אחד העם',
 'q467167':'אדמונד','q467177':'דוד אלעזר','q238719':'נעמי שמר','q469664':'הנרייטה סאלד','q2360762':'שושנה דמארי'
};
const renamed={q133042:'ש"י עגנון',q18192136:'חבקוק הנביא',n14059256928:'זכריה בן הקצב'};
export function sitesFor(people,graves){
  const sites=[];
  for(const g of graves.places){
    const person=renamed[g.id]||g.bio?.t;
    if(!accepted[g.id] || !people[person] || !g.n.he?.includes(accepted[g.id]) ||
       g.bio?.k!=='person' || !Number.isFinite(g.lat) || !Number.isFinite(g.lon)) continue;
    const url=g.id[0]==='q'?'https://www.wikidata.org/wiki/Q'+g.id.slice(1):
      'https://www.openstreetmap.org/'+(g.id[0]==='n'?'node/':'way/')+g.id.slice(1);
    sites.push({person,id:g.id,label:g.n.he,kind:'site',path:[[g.lat,g.lon]],sources:[url],bio:g.bio,
      photo:g.wk?.img?.n?'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(g.wk.img.n):null});
  }
  return sites;
}

// A single stop for three prophets, so the itinerary and marker are unique.
export function traditionalSites(graves){
 const known={
   w1302819576:['קבר הנביא שמואל',['שמואל הנביא'],'נבי סמואל · מקום המיוחס לפי המסורת לשמואל הנביא'],
   w288284733:['קבר זכריה',['זכריה בן יהוידע'],'מצבה בנחל קדרון · ייחוס מסורתי לזכריה בן יהוידע, לא לזכריה הנביא'],
   n4902738128:['מערת הנביאים',['זכריה הנביא','חגי הנביא','מלאכי הנביא'],'מערת קבורה בהר הזיתים · ייחוס מאוחר לחגי, לזכריה הנביא ולמלאכי']
 };
 return graves.places.filter(g=>known[g.id]?.[0]===g.n.he && known[g.id] && Number.isFinite(g.lat) && Number.isFinite(g.lon)).map(g=>{
   const [label,persons,note]=known[g.id];
   return {id:g.id,kind:'site',label,note,persons,person:persons[0],path:[[g.lat,g.lon]],
     sources:['https://www.openstreetmap.org/'+(g.id[0]==='n'?'node/':'way/')+g.id.slice(1)]};
 });
}

export function effectiveCatalog(people,base,guide){
 const reminders={...base},profiles={};
 for(const [key,p] of Object.entries(people)){
   const g=guide[key]||{};
   profiles[key]={...p,low:p.initialConfidence==='LOW'||g.confidence==='LOW'};
   if(g.reminder&&g.dateVerified&&!base[key])reminders[key]=g.reminder;
 }
 return {reminders,profiles};
}

// Statutory observance is distinct from an anniversary and from event times.
export function rabinMemorial(anniversary){
 const weekday=new Date(anniversary+'T12:00:00Z').getUTCDay();
 return weekday===5||weekday===6?addDays(anniversary,4-weekday):anniversary;
}
