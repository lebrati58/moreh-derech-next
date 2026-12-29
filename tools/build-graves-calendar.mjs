import {readFileSync,writeFileSync} from 'node:fs';
// Factual CC0 dates from Wikidata, not individually researched Hiloulot.
// This is a separate, optional calendar-only layer: no coordinates are inferred.
const base=JSON.parse(readFileSync(new URL('../public/graves/graves.json',import.meta.url)));
const curated=JSON.parse(readFileSync(new URL('../public/graves/expanded.json',import.meta.url)));
const blocked=new Set(base.places.map(o=>o.who).filter(Boolean));
const fold=s=>String(s||'').normalize('NFD').replace(/\p{M}|[׳״'’"\s-]/gu,'').replace(/^(?:הרב|רב|רבי|קבר)/,'').toLowerCase();
const names=new Set([...base.places.filter(o=>o.h).map(o=>o.bio?.t||o.n?.he),...curated.places.map(o=>o.person.he),...curated.anniversaries.map(o=>o.person.he)].map(fold));
const fmt=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long',timeZone:'UTC'});
const hm={tishri:'tishrei',heshvan:'cheshvan',tammuz:'tamuz','adar i':'adar1','adar ii':'adar2'};
const months={tishrei:'תשרי',cheshvan:'חשוון',kislev:'כסלו',tevet:'טבת',shevat:'שבט',adar:'אדר',adar1:'אדר א׳',adar2:'אדר ב׳',nisan:'ניסן',iyar:'אייר',sivan:'סיוון',tamuz:'תמוז',av:'אב',elul:'אלול'};
function heNum(d){const nums=['','א','ב','ג','ד','ה','ו','ז','ח','ט'];let s=d===15?'טו':d===16?'טז':(d>=30?'ל':d>=20?'כ':d>=10?'י':'')+nums[d%10];return s.length===1?s+'׳':s.slice(0,-1)+'״'+s.slice(-1);}
function makeQuery(rabbi){return `SELECT ?person ?date ?he ?fr ?en WHERE {
  { SELECT DISTINCT ?person ?date WHERE {
    ${rabbi?'?person wdt:P106 wd:Q133485.':'?person wdt:P27 wd:Q801; wikibase:sitelinks ?n. FILTER(?n >= 12)'}
    ?person wdt:P31 wd:Q5; wdt:P570 ?date; p:P570/psv:P570 ?dv.
    ?dv wikibase:timeValue ?date; wikibase:timePrecision 11; wikibase:timeCalendarModel wd:Q1985727.
    FILTER(YEAR(?date) >= 1800)
    } LIMIT 2600 }
  ?person rdfs:label ?he. FILTER(LANG(?he)="he")
  OPTIONAL { ?person rdfs:label ?fr. FILTER(LANG(?fr)="fr") }
  OPTIONAL { ?person rdfs:label ?en. FILTER(LANG(?en)="en") }
}`;}
async function get(rabbi){const url='https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent(makeQuery(rabbi));const r=await fetch(url,{headers:{'User-Agent':'MorehDerechCalendar/1.0 (https://github.com/lebrati58/moreh-derech-next)','Accept':'application/sparql-results+json'},signal:AbortSignal.timeout(45000)});if(!r.ok)throw Error('WDQS '+r.status);return (await r.json()).results.bindings;}
const results=await Promise.allSettled([get(true),get(false)]);
const dated=new Map(),conflict=new Set();
for(let i=0;i<results.length;i++){
 const result=results[i];if(result.status==='rejected'){console.warn('Wikidata layer unavailable:',result.reason.message);continue;}
 for(const row of result.value){const id=row.person.value.split('/').pop(),date=row.date.value.slice(0,10),he=row.he.value;
   if(blocked.has(id)||names.has(fold(he))||!/^Q\d+$/.test(id)||!/^\d{4}-\d\d-\d\d$/.test(date))continue;
   if(dated.has(id)){if(dated.get(id).died!==date)conflict.add(id);continue;}
   const p=Object.fromEntries(fmt.formatToParts(new Date(date+'T12:00:00Z')).map(x=>[x.type,x.value])),m=hm[p.month.toLowerCase()]||p.month.toLowerCase(),d=Number(p.day);if(!months[m]||d<1||d>30)continue;
   dated.set(id,{id:'wd-'+id,person:{he,fr:row.fr?.value||row.en?.value||he},category:i===0?'rabbi':'israel',dateBasis:'wikidata',h:{d,m,k:'y',he:heNum(d)+' ב'+months[m]},died:date,sources:['https://www.wikidata.org/wiki/'+id]});
 }
}
const anniversaries=[...dated.entries()].filter(([id])=>!conflict.has(id)).map(([,x])=>x);
if(!anniversaries.length)throw Error('No supplementary records — retaining bundled empty fallback');
writeFileSync(new URL('../public/graves/wikidata-anniversaries.json',import.meta.url),JSON.stringify({license:'CC0',generatedAt:new Date().toISOString(),anniversaries}));
console.log('Wikidata supplementary date records:',anniversaries.length);
