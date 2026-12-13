import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const root=new URL('../',import.meta.url),read=p=>JSON.parse(fs.readFileSync(new URL(p,root),'utf8'));
const data=read('public/rtg/sites.json'),catalog=read('public/rtg/catalog.json'),docs=new Map(catalog.docs.map(d=>[d.id,d]));
test('primary guides and brochure groups exclude reports and mere mentions',()=>{
 assert.equal(data.sites.length,50);assert.equal(new Set(data.sites.map(s=>s.id)).size,50);const included=[];
 for(const s of data.sites){assert.ok(s.sources.some(d=>d.id===s.primaryDocumentId&&(s.guideId?d.type==='guide':d.type==='brochure')));assert.ok(['extraction_to_review','selected_passages_checked'].includes(s.contentStatus));assert.equal(s.fullyAudited,false);for(const d of s.sources){assert.ok(docs.has(d.id));assert.equal(docs.get(d.id).gs,s.id);assert.ok(['guide','brochure','map'].includes(d.type));assert.equal(d.associationStatus,'source_identity_checked');assert.match(d.evidence.pdfSha256,/^[a-f0-9]{64}$/);assert.ok(d.evidence.page>0);assert.equal(new URL(d.evidence.source).hostname.endsWith('parks.org.il'),true);included.push(d.id);}}
 assert.equal(new Set(included).size,63);assert.ok(!included.includes('efad1c0e33c3'),'Nahal Prat activity mentioning Apollonia is not a primary source');
});
test('map coordinates carry explicit evidence and are never represented as entrances',()=>{
 const checked=data.sites.filter(s=>s.coordinate);assert.equal(checked.length,50);for(const s of checked){let c=s.coordinate;assert.equal(c.status,'published_source_checked');assert.equal(c.purpose,'site_reference_not_entrance');assert.ok(c.lat>=29&&c.lat<=34&&c.lon>=34&&c.lon<=36.8);assert.ok(c.evidence&&c.checkedAt&&c.source);assert.ok(['en.wikipedia.org','he.wikipedia.org','amudanan.co.il','www.hefer.org.il','www.openstreetmap.org'].includes(new URL(c.source).hostname));}
 assert.equal(data.sites.filter(s=>!s.coordinate).length,0);assert.equal(data.sites.find(s=>s.id==='apollonia').navigation.query,'גן לאומי מבצר אפולוניה חניה');
});
test('regional coverage exposes zero coverage and separates geographic checks from content audit',()=>{
 const c=data.coverage;assert.equal(c.groups,50);assert.equal(c.associatedDocuments,63);assert.equal(c.priorityDocumentsTotal,102);assert.equal(c.sourceCheckedCoordinates,50);assert.equal(c.fullyAuditedContent,0);assert.equal(c.regions.reduce((n,r)=>n+r.groups,0),50);assert.ok(c.regions.find(r=>r.id==='jerusalem').groups===0);assert.ok(c.regions.every(r=>r.fullyAuditedContent===0));
 assert.deepEqual(read('content/rtg/national-coverage.json').reviewedCoverage,c);
});
test('verified regional corrections persist independently of automatic reclassification',()=>{
 const corr=read('content/rtg/corrections.json').documents;
 for(const id of ['84ac7ba1e956','7ceae8bd0b7f','359f22ca4c1d']){assert.equal(docs.get(id).rg,corr[id].regionVerified);assert.equal(docs.get(id).rga,null);assert.equal(corr[id].regionEvidence.scope,'region_only');assert.ok(corr[id].regionEvidence.source);}
 assert.equal(docs.get('84ac7ba1e956').rg,'מישור החוף');
});
test('site builder reproduces published data without inferred coordinates',()=>{
 const before=fs.readFileSync(new URL('public/rtg/sites.json',root),'utf8');execFileSync(process.execPath,['tools/rtg/build-sites.mjs'],{cwd:root,stdio:'pipe'});assert.equal(fs.readFileSync(new URL('public/rtg/sites.json',root),'utf8'),before);
});
test('new pages load their own assets, link to existing exercises and remain in the offline cache',()=>{
 const read=p=>fs.readFileSync(new URL(p,root),'utf8'),html=read('public/rtg-sites.html'),sw=read('public/sw.js');for(const asset of ['rtg-sites.js','rtg-sites.css','rtg/sites.json'])assert.ok(sw.includes('./'+asset));assert.match(html,/rtg-sheet\.js/);assert.match(read('public/rtg-sites.js'),/rtg\.html#\/q\//);assert.match(read('public/map.html'),/rtg-sites\.html/);assert.match(read('public/rtg.html'),/rtg-sites\.html/);for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(m[1].trim())assert.doesNotThrow(()=>new Function(m[1]));
});

test('north and south expansions distinguish Avdat from Ein Avdat and remove the Nimrod association',()=>{
 assert.equal(data.sites.filter(s=>s.guideId).length,10);
 const avdat=data.sites.find(s=>s.id==='avdat'),dan=data.sites.find(s=>s.id==='tel-dan');
 assert.equal(avdat.region,'negev_south');assert.equal(dan.region,'upper_galilee');
 assert.ok(!avdat.sources.some(s=>s.id==='393d6fabdc5e'));
 assert.ok(!docs.get('08d4706c710e').ln);assert.equal(docs.get('989314676c9f').rg,'הנגב הדרומי');
 assert.deepEqual(data.coverage.associatedDocumentsByType,{guide:10,brochure:50,map:3});
 assert.equal(data.coverage.selectedPassagesChecked,49);
});
test('new summaries and answers carry bounded page evidence, without a whole-document verification claim',()=>{
 for(const id of ['08d4706c710e','989314676c9f','04fbdfd52b59','11e950d9cf0b','9b6c301b71c8','159ca3f67084']){
  const f=read('public/rtg/facts/'+id+'.json'),d=docs.get(id);
  assert.equal(f.items.length,5);assert.equal(f.questions.length,3);assert.equal(f.stations.length,3);
  assert.equal(f.review.status,'selected_passages_checked');
  for(const x of [...f.items,...f.stations]){assert.ok(x.page>0&&x.page<=d.pg);assert.ok(f.review.pages.includes(x.page));}
  for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);}
  for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length);assert.ok(q.evidenceItems.length);for(const i of q.evidenceItems){assert.ok(f.items[i]);assert.ok(q.refs.includes(f.items[i].page));}}
  assert.deepEqual(f,read('content/rtg/facts/'+id+'.json'));
 }
});

test('Hula reserve is the primary visit, not Agamon or a nearby Rosh Pina mention',()=>{
 const s=data.sites.find(s=>s.id==='hula-reserve');assert.equal(s.primaryDocumentId,'04fbdfd52b59');assert.equal(s.region,'upper_galilee');
 assert.deepEqual(docs.get(s.primaryDocumentId).ln.map(l=>l.site),['hula_reserve']);assert.equal(s.relatedSiteDistinction.relation,'different_visit_site_not_a_primary_source');
 assert.equal(new URL(s.relatedSiteDistinction.source).hostname,'agamon-hula.co.il');assert.equal(s.sources.length,1);
});
test('Yotvata safari closure stays dated practical information, separate from learning answers',()=>{
 const s=data.sites.find(s=>s.id==='hai-bar-yotvata'),n=s.practicalNotice;
 assert.equal(s.region,'arava_eilat');assert.equal(docs.get(s.primaryDocumentId).rg,'הערבה ואילת');assert.equal(n.scope,'safari_route_only');
 assert.equal(n.validFrom,'2026-11-08');assert.equal(n.validThrough,'2026-11-12');assert.equal(n.checkedAt,'2026-11-08');
 assert.equal(n.source,'https://www.parks.org.il/category/newsflash');
 const f=read('public/rtg/facts/'+s.primaryDocumentId+'.json');assert.ok(!JSON.stringify(f.questions).includes('2026'));
 assert.equal(data.coverage.missingCoordinates,0);assert.equal(data.coverage.regions.find(r=>r.id==='arava_eilat').groups,1);
});

test('catalog and game map expose grouped brochure links without hard-coded document allowlists',()=>{
 const places=read('public/rtg/places.json').places;
 const hula=places.find(p=>p.key==='exam:upper_galilee:hula_reserve');
 assert.equal(hula.docs.find(d=>d.id==='04fbdfd52b59').gs,'hula-reserve');
 const unrelated=places.find(p=>p.key==='exam:upper_galilee:rosh_pina');
 assert.ok(!unrelated.docs.some(d=>d.id==='04fbdfd52b59'));
 for(const d of catalog.docs.filter(d=>d.gs))assert.ok(data.sites.some(s=>s.id===d.gs&&s.sources.some(x=>x.id===d.id)));
});

test('Carmel editions form one place distinct from Yotvata and Kursi retains its unreviewed content status',()=>{
 const s=data.sites.find(s=>s.id==='hai-bar-carmel');assert.equal(s.region,'haifa_carmel');assert.deepEqual(s.sources.map(d=>d.language).sort(),['ar','en','he']);
 assert.ok(!s.sources.some(d=>d.id==='11e950d9cf0b'));assert.equal(s.sources.find(d=>d.language==='en').driveCopyIdentityChecked,true);
 const k=data.sites.find(s=>s.id==='kursi');assert.equal(k.region,'golan_south');assert.equal(k.contentStatus,'extraction_to_review');assert.ok(!k.contentReview);assert.ok(!read('content/rtg/facts/6ec9f0263969.json').review);
});
test('Banias removes the nearby Nimrod association and distinguishes the springs marker from the waterfall sector',()=>{
 const s=data.sites.find(s=>s.id==='banias');assert.ok(!docs.get(s.primaryDocumentId).ln);assert.match(s.practicalNotice.text,/לא במפל/);
 assert.equal(s.coordinate.source,'https://en.wikipedia.org/wiki/Banias');assert.equal(s.region,'golan_north');assert.ok(s.practicalNotice.source.includes('parks.org.il'));
 assert.equal(data.coverage.regions.filter(r=>r.groups>0).length,15);assert.equal(data.coverage.regions.filter(r=>r.groups===0).length,1);
});

test('four guide reference points distinguish beach, khan and internal station identities',()=>{
 const byId=id=>data.sites.find(s=>s.id===id);
 for(const id of ['shaar-hagai','beit-yanai','palmachim','yarkon-sources']){const s=byId(id),c=s.coordinate;assert.ok(c.label&&c.identityEvidence);assert.equal(c.identitySource,s.officialSite);assert.equal(c.checkedAt,'2026-11-09');assert.equal(s.contentStatus,'selected_passages_checked');assert.equal(s.fullyAudited,false);}
 const beach=byId('beit-yanai').coordinate;assert.deepEqual([beach.lat,beach.lon],[32.3873,34.86428]);assert.equal(beach.sourceLocator.scope,'coordinate_only_not_pedagogical_source');assert.equal(beach.sourceLocator.page,6);assert.equal(beach.sourceLocator.row,8);
 const mill=byId('yarkon-sources').coordinate;assert.equal(mill.referenceKind,'station');assert.equal(mill.source,'https://amudanan.co.il/w/P913410');assert.deepEqual(mill.identityDocument,{id:'40132a61a194',page:19,section:'תחנה 4 — טחנת הקמח אל־מיר'});
 assert.match(byId('yarkon-sources').practicalNotice.text,/לא את תל אפק/);assert.equal(byId('shaar-hagai').regionStatus,'provisional');
 assert.equal(data.sites.filter(s=>s.guideId&&s.contentStatus==='extraction_to_review').length,0);
});
test('regional map totals do not turn geographic completion into national content coverage',()=>{
 assert.equal(data.coverage.sourceCheckedCoordinates,50);assert.equal(data.coverage.missingCoordinates,0);assert.equal(data.coverage.regions.find(r=>r.id==='coast').sourceCheckedCoordinates,6);
 assert.equal(data.coverage.regions.find(r=>r.id==='central').sourceCheckedCoordinates,3);assert.equal(data.coverage.regions.find(r=>r.id==='jerusalem_hills').sourceCheckedCoordinates,4);
 assert.equal(data.coverage.selectedPassagesChecked,49);assert.equal(data.coverage.fullyAuditedContent,0);assert.equal(data.coverage.regions.filter(r=>r.groups===0).length,1);
 const corr=read('content/rtg/corrections.json').documents;for(const id of ['694d7c79feee','4e67c0fdb83d','40132a61a194']){assert.equal(docs.get(id).rg,corr[id].regionVerified);assert.equal(corr[id].regionEvidence.scope,'region_only');}
});

test('new valley and Lower Galilee groups distinguish station markers, editions and limited content checks',()=>{
 for(const [slug,ids,region,lat,lon] of [['beit-shean',['05b66ff5f227','99df2734a062'],'valleys',32.501509302816,35.501524046134],['tzippori',['30acb401a568','8aea669f3849'],'lower_galilee',32.752222,35.281111]]){
  const s=data.sites.find(s=>s.id===slug);assert.deepEqual(s.sources.map(x=>x.id),ids);assert.equal(s.region,region);assert.equal(s.regionStatus,'source_checked');assert.equal(s.coordinate.referenceKind,'station');assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[lat,lon]);assert.ok(s.coordinate.identityDocument.page>0);
  for(const id of ids){assert.equal(docs.get(id).gs,slug);assert.equal(docs.get(id).rga,null);assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).ty,'brochure');assert.ok(docs.get(id).ln.every(l=>l.region===region));}
  const r=data.coverage.regions.find(x=>x.id===region);const n=region==='valleys'?5:3;assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[n,n,n,0]);
 }
 assert.equal(data.coverage.associatedDocumentsByType.brochure,50);assert.equal(data.coverage.regions.filter(r=>r.groups===0).length,1);assert.equal(data.coverage.fullyAuditedContent,0);
});

test('place reader shows course-review limits for new manual brochures and retains legacy links only for separate selections',async()=>{
 const {default:vm}=await import('node:vm');
 for(const slug of ['tzippori','beit-shean']){
  const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',hidden:false,value:'',append(){}});return nodes.get(id);};
  const context={document:{getElementById:node,createElement(){return {}; }},window:{scrollTo(){},addEventListener(){}},location:{hash:'#/s/'+slug,search:''},URL,URLSearchParams,fetch:async url=>({ok:true,json:async()=>read('public/'+url)})};
  vm.runInNewContext(fs.readFileSync(new URL('public/rtg-sheet.js',root),'utf8'),context);context.MDRtgSheet=context.window.MDRtgSheet;vm.runInNewContext(fs.readFileSync(new URL('public/rtg-sites.js',root),'utf8'),context);
  await new Promise(resolve=>setImmediate(resolve));const s=data.sites.find(s=>s.id===slug),html=node('detail').innerHTML;
  assert.ok(html.includes(s.contentReview.note));assert.equal(html.includes('לכל החילוץ הקיים'),slug==='beit-shean');assert.ok(node('site-content').innerHTML.includes('3 שאלות'));
 }
});

test('Mamshit and Herodium reduce empty regions without promoting mention links or provisional geography',()=>{
 const m=data.sites.find(x=>x.id==='mamshit'),h=data.sites.find(x=>x.id==='herodium');assert.equal(m.region,'negev');assert.equal(m.regionStatus,'source_checked');assert.equal(h.region,'judea_samaria');assert.equal(h.regionStatus,'provisional');
 assert.deepEqual([m.coordinate.lat,m.coordinate.lon],[31.025,35.064]);assert.deepEqual([h.coordinate.lat,h.coordinate.lon],[31.66583,35.24139]);for(const s of [m,h]){assert.equal(s.coordinate.referenceKind,'site');assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(s.coordinate.identityDocument.page,2);assert.equal(s.coordinate.checkedAt,'2026-11-10');assert.equal(data.coverage.regions.find(r=>r.id===s.region).selectedPassagesChecked,s.region==='negev'?4:2);}
 assert.deepEqual(docs.get('6c9188fcb4cc').ln.map(l=>l.site),['herodium']);assert.ok(docs.get('6c9188fcb4cc').ln.every(l=>l.auto===false));assert.ok(!docs.get('5e6a5842db94').ln);assert.equal(docs.get('5e6a5842db94').rg,'הנגב הצפוני');assert.equal(docs.get('6c9188fcb4cc').rg,null);
 assert.deepEqual(data.coverage.regions.filter(r=>r.groups===0).map(r=>r.id),['jerusalem']);assert.equal(data.coverage.fullyAuditedContent,0);
});

test('Nahal Taninim daily sheet keeps the brochure as its only source and leaves out facts disputed by the course',()=>{
 const id='7a7765facbe1',s=data.sites.find(x=>x.id==='nahal-taninim'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.region,'coast');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_library_copy_with_inventory_sha256_match');
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.5475,34.915]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');
 assert.equal(f.review.method,'manual_read_of_rendered_pdf_pages');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.equal(f.stations.length,3);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote&&f.review.pages.includes(x.page));}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);assert.deepEqual(q.refs,[2]);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/194/);assert.ok(!/רומאים|הרומי|1922|1926|המאה הרביעית/.test(text),'builder and drainage dates are disputed by the course documents');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['taninim']);assert.ok(docs.get(id).ln.every(l=>l.auto===false));assert.equal(docs.get(id).rg,'מישור החוף');
 const place=read('public/rtg/places.json').places.find(p=>p.key==='exam:coast:taninim');assert.equal(place.docs[0].id,id);assert.equal(place.docs[0].fx,true);assert.equal(place.docs[0].gs,'nahal-taninim');
});

test('Nebi Samuel daily sheet reclassifies the official brochure and leaves out the height disputed by the course',()=>{
 const id='68a01dbb8966',s=data.sites.find(x=>x.id==='nebi-samuel'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.region,'jerusalem_hills');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(read('content/rtg/corrections.json').documents[id].type,'brochure');assert.equal(docs.get(id).rg,'הרי ירושלים וסובב ירושלים');
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.83298,35.18163]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.equal(f.stations.length,3);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote&&f.review.pages.includes(x.page));}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/לפי המסורת/);assert.ok(!/885|908|16:00|17:00/.test(text),'height is disputed by the course documents; opening hours are not taken from the brochure');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['nebi_samuel']);assert.ok(docs.get(id).ln.every(l=>l.auto===false));
 const place=read('public/rtg/places.json').places.find(p=>p.key==='exam:jerusalem_hills:nebi_samuel');assert.equal(place.docs[0].id,id);assert.equal(place.docs[0].fx,true);assert.equal(place.docs[0].gs,'nebi-samuel');
});

test('Tel Beer Sheva daily sheet keeps the brochure as its only source and leaves out details disputed by the course',()=>{
 const id='05006cbba25a',s=data.sites.find(x=>x.id==='tel-beer-sheva'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.region,'negev');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_library_copy_with_inventory_sha256_match');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).rg,'הנגב הצפוני');assert.equal(docs.get(id).rga,null);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.24472,34.84083]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.equal(f.stations.length,3);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote&&f.review.pages.includes(x.page));}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[3].he,/יש המקשרים/);assert.ok(!/חזקיהו|בית המחסנים|בית המרתפים|17 מ|20 מ|300|08:00|16:00|17:00/.test(text),'reform date, find-spot of the altar stones, house count and shaft depth are disputed; opening hours are not taken from the brochure');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['tel_beer_sheva']);assert.ok(docs.get(id).ln.every(l=>l.auto===false));
 const place=read('public/rtg/places.json').places.find(p=>p.key==='exam:negev:tel_beer_sheva');assert.equal(place.docs[0].id,id);assert.equal(place.docs[0].fx,true);assert.equal(place.docs[0].gs,'tel-beer-sheva');
});

test('Ein Gedi daily sheet keeps the reserve brochure as its only source and leaves out dates disputed by the course',()=>{
 const id='d5f1465bbdfb',s=data.sites.find(x=>x.id==='ein-gedi'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.region,'judean_desert');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).rg,'מדבר יהודה וים המלח');assert.equal(docs.get(id).rga,null);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.46667,35.39389]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.match(s.practicalNotice.text,/לא בית הכנסת העתיק/);
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.equal(f.stations.length,3);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote&&f.review.pages.includes(x.page));}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[1].he,/לפי המסופר במקרא/);assert.match(f.items[1].he,/אין כל ממצא ארכאולוגי/);assert.match(f.items[4].he,/ייתכן שהסוד/);
 assert.ok(!/המאה השישית|המאה השביעית|614|5,000|429|700|68|8:00|16:00|17:00|15:30/.test(text),'end and start of the settlement are disputed by the course documents; numbers whose place in the extracted text is uncertain and opening hours are not taken from the brochure');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['ein_gedi_synagogue']);assert.ok(docs.get(id).ln.every(l=>l.auto===false));
 const place=read('public/rtg/places.json').places.find(p=>p.key==='exam:judean_desert:ein_gedi_synagogue');assert.equal(place.docs[0].id,id);assert.equal(place.docs[0].fx,true);assert.equal(place.docs[0].gs,'ein-gedi');
 assert.equal(data.coverage.regions.find(r=>r.id==='judean_desert').selectedPassagesChecked,4);
});

test('Caesarea daily sheet keeps the park brochure as its only source, serves both map places and leaves out details disputed by the course',()=>{
 const id='56fe96942b3a',s=data.sites.find(x=>x.id==='caesarea'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.region,'coast');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_library_copy_with_inventory_sha256_match');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).rg,null);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.5,34.89167]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.match(s.practicalNotice.text,/לא שער הכניסה/);
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.equal(f.stations.length,3);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote&&f.review.pages.includes(x.page));}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[3].he,/נראה כי המדרגה התחתונה/);
 assert.ok(!/בלטינית|ביוונית|1265|1291|3,700|7000|מטרים|40,000|מעיינות|צברין|מיתר|17:00|16:00|15:30/.test(text),'details disputed between the brochure and the course documents (language of the name Sebastos, depth of the sunken harbour, theatre seats, aqueduct springs, Mithraeum, final destruction) and opening hours are not published');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['caesarea_herod','caesarea_palace']);assert.ok(docs.get(id).ln.every(l=>l.auto===false));
 const places=read('public/rtg/places.json').places;for(const key of ['exam:coast:caesarea_herod','exam:coast:caesarea_palace']){const place=places.find(p=>p.key===key);assert.equal(place.docs[0].id,id);assert.equal(place.docs[0].fx,true);assert.equal(place.docs[0].gs,'caesarea');}
 assert.ok(!places.find(p=>p.key==='exam:coast:taninim').docs.some(d=>d.id===id),'the Caesarea brochure only mentions Nahal Taninim');
});

test('Nimrod Fortress daily sheet keeps the park brochure as its only source and leaves out the founding and the attacks disputed by the course',()=>{
 const id='28662b2bb5c6',s=data.sites.find(x=>x.id==='nimrod'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.region,'golan_north');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).t,'דפדפת גן לאומי מבצר נמרוד');assert.equal(docs.get(id).rg,'מרכז וצפון הגולן והחרמון');assert.equal(docs.get(id).rga,null);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[33.25278,35.71472]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.match(s.practicalNotice.text,/לא שער הכניסה/);
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.equal(f.stations.length,3);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote&&f.review.pages.includes(x.page));}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[2].he,/על פי האגדה/);assert.match(f.items[3].he,/1275/);
 assert.ok(!/1227|1228|1230|1253|1759|מועט|כאמל|עות|הרס|420|08:00|16:00|17:00/.test(text),'who founded the fortress and when, the 1230 stage, the Crusader attempt, the cause of the destruction (all disputed between the brochure and the course exercises), dimensions and opening hours are not published');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['nimrod']);assert.ok(docs.get(id).ln.every(l=>l.auto===false));
 const place=read('public/rtg/places.json').places.find(p=>p.key==='exam:golan_north:nimrod');assert.equal(place.docs[0].id,id);assert.equal(place.docs[0].fx,true);assert.equal(place.docs[0].gs,'nimrod');
 assert.ok(!docs.get(data.sites.find(x=>x.id==='banias').primaryDocumentId).ln,'the Banias brochure still has no link to the Nimrod place');
 assert.equal(data.coverage.regions.find(r=>r.id==='golan_north').selectedPassagesChecked,3);
});

test('Tel Hebron daily sheet keeps the site brochure as its only source, is not presented as a Machpela sheet and leaves out what the course disputes',()=>{
 const id='0be4807f5402',s=data.sites.find(x=>x.id==='tel-hebron'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.region,'judea_samaria');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_library_copy_with_inventory_sha256_match');assert.match(s.name,/תל חברון/);assert.ok(!/מכפלה/.test(s.name));
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'תל חברון (תל רומיידה)');assert.ok(!docs.get(id).sitea);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.52509,35.10222]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(s.coordinate.checkedAt,'2026-11-25');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש/);assert.match(s.practicalNotice.text,/לא שער הכניסה/);
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['החומה הכנענית','מקווה מזרחי','החדר השרוף']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote&&f.review.pages.includes(x.page));}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/לפי המסורת המקראית/);assert.match(f.items[1].he,/לפי העלון אולי/);
 assert.ok(!/הורדוס|מכפלה|2000|1500|חמישי|שישי|08:00|15:00|16:00|17:00/.test(text),'who built the Machpela enclosure (disputed between the brochure and the course), Middle Bronze year ranges and the brochure opening days and hours are not published');
 assert.ok(!/חמישי|08:00|17:00/.test(s.practicalNotice.text),'opening days differ between the brochure and the official page');
 assert.ok(docs.get(id).ln.every(l=>l.auto===true),'no manual game link: the game has no separate Tel Hebron place, and the brochure only mentions Machpela and Herodium');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);const m=places.find(p=>p.key==='exam:judea_samaria:machpela');assert.deepEqual(m.docs.map(d=>[d.id,d.gs]),[[id,'tel-hebron']]);
 const h=places.find(p=>p.key==='exam:judea_samaria:herodium');assert.equal(h.docs[0].id,'6c9188fcb4cc');assert.equal(h.docs[0].gs,'herodium');
 assert.equal(data.coverage.regions.find(r=>r.id==='judea_samaria').selectedPassagesChecked,2);
});

test('Beit She\'arim daily sheet keeps the park brochure as its only source, adds one map place for the necropolis and leaves out what the course disputes',()=>{
 const id='45c1e3f33344',s=data.sites.find(x=>x.id==='beit-shearim'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.region,'lower_galilee');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי בית שערים');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,null,'the region is not presented as verified');
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.70222,35.12694]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(s.coordinate.checkedAt,'2026-10-26');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/לא נקרא/);assert.ok(!/\d{1,2}:\d{2}|04-/.test(s.practicalNotice.text),'no hours or phone numbers from the brochure');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['מערת רבי יהודה הנשיא','מערת הארונות','מערת המוזיאון']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote&&f.review.pages.includes(x.page));}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/היו שסברו/);assert.match(f.items[3].he,/בסבירות רבה/);assert.match(f.items[1].he,/2015/);
 assert.ok(!/משנה|זייד|זכוכית|חרבה|נשרפה|220|135|300|1936|1938|8\.8|10:00|04-/.test(text),'where the Mishnah was sealed, how Zaid found the site, the glass block date (all disputed between the brochure and the course), the destruction, numbers whose place in the extracted text is uncertain and guided-tour hours are not published');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['beit_shearim_necropolis']);assert.ok(docs.get(id).ln.every(l=>l.auto===false));
 const places=read('public/rtg/places.json').places,place=places.find(p=>p.key==='exam:lower_galilee:beit_shearim_necropolis');assert.deepEqual(place.docs.map(d=>[d.id,d.fx,d.gs]),[[id,true,'beit-shearim']]);assert.ok(!places.some(p=>p.key==='exam:lower_galilee:beit_shearim_town'),'the town hill is not linked: the sheet is about the necropolis');
 assert.ok(!docs.get('450d9885d25b').gs,'the English edition was not read and is not a source of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='lower_galilee');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[3,3,3,0]);
});

test('Eshkol (Besor park) daily sheet keeps the park brochure as its only source, has no game place and drops the automatic Tel Beer Sheva link',()=>{
 const id='413d75c28ab3',s=data.sites.find(x=>x.id==='eshkol'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי פארק הבשור (אשכול)');assert.equal(s.region,'negev');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);assert.match(s.contentReview.note,/לפי מיקום האותיות/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי פארק הבשור (אשכול)');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,null,'the region is not presented as verified');assert.equal(docs.get(id).gs,'eshkol');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.30807,34.4895]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'en.wikipedia.org');assert.match(s.coordinate.evidence,/עותק שמור/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/לא נקרא/);assert.ok(!/\d{1,2}:\d{2}|08-|3639/.test(s.practicalNotice.text),'no hours or phone numbers from the brochure');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['נביעות עין בשור','אתר עין בשור','גבעת המצפור (גבעת שלאלה)']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote&&f.review.pages.includes(x.page));}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[1].he,/אין ודאות/);assert.match(f.items[1].he,/רוב החוקרים נוטים/);assert.match(f.items[2].he,/31 באוקטובר 1917/);assert.match(f.items[4].he,/561/);assert.match(f.items[4].he,/ביקשו להאמין/);
 assert.ok(!/3,?650|3,?500|2,?000|1,?300|1750|1550|3300|2200|634|דתין|מלריה|1918|1927|מרחבים|08-|241/.test(text),'stream and park figures, period year ranges, the Dathin battle, the malaria hypothesis, the railway dates, road numbers and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'no game place for the park; the automatic Tel Beer Sheva link (a nearby-sites mention) is removed');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 const tbs=places.find(p=>p.key==='exam:negev:tel_beer_sheva');assert.equal(tbs.docs[0].id,'05006cbba25a');assert.equal(tbs.docs[0].gs,'tel-beer-sheva');
 const r=data.coverage.regions.find(x=>x.id==='negev');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[4,4,4,0]);
});

test('Beit Alpha daily sheet keeps the Hebrew park brochure as its only source, adds one map place, drops the automatic Ma\'ayan Harod link and leaves out what the documents dispute',()=>{
 const id='5b4c68359f9f',s=data.sites.find(x=>x.id==='beit-alpha'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי בית אלפא');assert.equal(s.region,'valleys');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);assert.match(s.sources[0].evidence.retrievalNote,/המהדורה האנגלית אינה מקור/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי בית אלפא');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'העמקים, הגלבוע ובית שאן');assert.equal(read('content/rtg/corrections.json').documents[id].regionEvidence.scope,'region_only');assert.equal(docs.get(id).gs,'beit-alpha');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.51899,35.42697]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'en.wikipedia.org');assert.match(s.coordinate.evidence,/עותק שמור/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/שעה לפני שעת הסגירה/);assert.ok(!/\d{1,2}:\d{2}|04-|3639/.test(s.practicalNotice.text),'no hours or phone numbers');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['חצר (אטריום)','פרוזדור (נארתקס)','אפסיס']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.equal(x.page,2);assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[1].he,/1929/);assert.match(f.items[1].he,/1962/);assert.match(f.items[2].he,/עמד, כנראה, ארון הקודש/);assert.match(f.items[4].he,/לצורכי קישוט בלבד/);assert.match(f.items[4].he,/נהרס, כנראה, ברעידת אדמה/);
 assert.ok(!/1928|517|528|סוסים|שוורים|ארמית|יוונית|נשים היו|עזרת|עזרות|04-|3639/.test(text),'the discovery year and discoverers, the chariot animals, the language of the zodiac names, the women\'s gallery, which inscription says what (all disputed between the documents), the reign years given by the brochure and the phone number are not published');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['beit_alpha']);assert.ok(docs.get(id).ln.every(l=>l.auto===false));
 const places=read('public/rtg/places.json').places,place=places.find(p=>p.key==='exam:valleys:beit_alpha');assert.equal(places.length,50);assert.deepEqual(place.docs.map(d=>[d.id,d.fx,d.gs]),[[id,true,'beit-alpha']]);
 const harod=places.find(p=>p.key==='exam:valleys:ein_harod');assert.ok(harod&&!harod.docs.some(d=>d.id===id),'the brochure only lists Ma\'ayan Harod as a nearby site');
 assert.ok(!docs.get('8d19bbb9a175').gs,'the English edition was only looked at for comparison and is not a source of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='valleys');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[5,5,5,0]);
});

test('Arbel daily sheet keeps the Hebrew park brochure as its only source, is not placed on the game map and leaves out the brochure references and figures it does not rely on',()=>{
 const id='87008ee28bf6',s=data.sites.find(x=>x.id==='arbel'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי ושמורת טבע ארבל');assert.equal(s.region,'lower_galilee');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי ושמורת טבע ארבל');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,null,'the provisional region is not written as a verified document region');assert.equal(docs.get(id).gs,'arbel');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.82455,35.49994]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'en.wikipedia.org');assert.match(s.coordinate.evidence,/עותק שמור/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/שעה לפני שעת הסגירה/);assert.match(s.practicalNotice.text,/הכניסה לבית הכנסת אסורה/);assert.ok(!/\d{1,2}:\d{2}|04-|3639/.test(s.practicalNotice.text),'no hours or phone numbers');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['מצפור החרוב','מבצר המערות','בית הכנסת העתיק']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok([1,2].includes(x.page));assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/181 מטר/);assert.match(f.items[0].he,/לפי העלון, המצוק נוצר/);assert.match(f.items[1].he,/מסורת מהתקופה החשמונאית/);assert.match(f.items[2].he,/38 לפני הספירה/);assert.match(f.items[2].he,/לפי תיאורו/);assert.match(f.items[3].he,/תומכת בהשערה/);assert.match(f.items[4].he,/בנה, כנראה, עלי בק/);
 assert.ok(!/הקיסר|אנטוניוס|421|קדמוניות|10,?000|18\.65|20\.30|1852|1211|2012|אחרית הימים|המשיח|מיחראב|חורבת ורדים|קלעת|צ'לבי|צ׳לבי|04-|3639/.test(text),'the title the brochure gives Antony, its book references, the reserve and synagogue figures, the end-of-days tradition, the researchers\' hypotheses on the south wall, the Arabic name of the fortress and the phone number are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Arbel place');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 assert.ok(!docs.get('9d6f7de93689').gs,'the English edition is not a source of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='lower_galilee');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[3,3,3,0]);
});

test('Horshat Tal daily sheet keeps the Hebrew park brochure as its only source, is not placed on the game map and leaves out the age of the oaks, on which two official texts disagree',()=>{
 const id='63795299d22b',s=data.sites.find(x=>x.id==='horshat-tal'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי חורשת טל');assert.equal(s.region,'upper_galilee');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי חורשת טל');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'הגליל העליון והחולה');assert.equal(read('content/rtg/corrections.json').documents[id].regionEvidence.scope,'region_only');assert.equal(docs.get(id).gs,'horshat-tal');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[33.22048,35.62935]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'en.wikipedia.org');assert.match(s.coordinate.evidence,/עותק שמור/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/עמוד רט״ג לא נקרא/);assert.match(s.practicalNotice.text,/הרחצה אסורה ללא פיקוח מציל/);assert.ok(!/\d{1,2}:\d{2}|04-|3639/.test(s.practicalNotice.text),'no hours or phone numbers');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['חורשת אלונים','תעלות הזרימה','יחמור פרסי']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok([1,2].includes(x.page));assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/תהילים קל״ג, 3/);assert.match(f.items[1].he,/לפי העלון, ייתכן שנחל טל/);assert.match(f.items[2].he,/240 עצי אלון התבור/);assert.match(f.items[3].he,/לפי המסורת המקומית/);assert.match(f.items[3].he,/כמסורת, לא כעובדה/);assert.match(f.items[4].he,/קטיפנית האלון/);
 assert.ok(!/ליפשיץ|טבעות|פחות מ־200|350|400|700|שג[׳']רת|סג[׳']רת|\d{1,2}:\d{2}|04-|3639|בונגלו/.test(text),'the age of the oaks (brochure: under 200 years; official trip page: about 350), the park area, the Arabic transliteration, the hours, the phone numbers and the campground details are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Horshat Tal place');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id||d.id==='0765cccde748')),'the sheet is not shown under another place of the map');
 assert.ok(!docs.get('0765cccde748').gs,'the campground map is not a source of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='upper_galilee');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[6,6,6,0]);
});

test('Tel Afek daily sheet uses the Yarkon park brochure for the Tel Afek compound only, stays separate from the Yarkon springs sheet and leaves out what the course contradicts',()=>{
 const id='4168d3fc3933',s=data.sites.find(x=>x.id==='tel-afek'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי ירקון – תל אפק (אנטיפטריס)');assert.equal(s.region,'central');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);assert.match(s.sources[0].evidence.retrievalNote,/גופן ישן/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי ירקון');assert.equal(docs.get(id).gs,'tel-afek');assert.equal(docs.get(id).fx,true);assert.equal(docs.get(id).rg,null,'the automatic region of the document is neither confirmed nor corrected');
 const springs=data.sites.find(x=>x.id==='yarkon-sources');assert.deepEqual(springs.sources.map(x=>x.id),['40132a61a194'],'the Yarkon springs sheet keeps its guide as its only source');assert.equal(docs.get('40132a61a194').gs,'yarkon-sources');
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.105,34.93042]);assert.notDeepEqual([s.coordinate.lat,s.coordinate.lon],[springs.coordinate.lat,springs.coordinate.lon]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'he.wikipedia.org');assert.equal(s.coordinate.checkedAt,'2026-11-25');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש/);
 const tanakh=read('public/tanakh/places.json').places.find(p=>p.id==='aphek');assert.deepEqual([tanakh.lat,tanakh.lon],[s.coordinate.lat,s.coordinate.lon],'the point is the one already stored for the Tanakh layer');
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/עמוד רט״ג לא נקרא/);assert.match(s.practicalNotice.text,/אסור להיכנס למי הנחל/);assert.ok(!/\d{1,2}:\d{2}|03-|9030760/.test(s.practicalNotice.text),'no hours or phone numbers');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['המבנים של מפעל המים המנדטורי','תל אפק','המבצר והקארדו']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.equal(x.page,2);assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/דרך הים/);assert.match(f.items[1].he,/מכתב שלם מאוגרית/);assert.match(f.items[2].he,/לפי המקרא/);assert.match(f.items[3].he,/אנטיפטריס, על שם אביו/);assert.match(f.items[4].he,/מכונה בטעות/);
 assert.ok(!/באשי|הכנענית המאוחרת|הברונזה|1936|1939|1948|13,000|\d{1,2}:\d{2}|03-/.test(text),'the Turkish name of the fortress and the period of the Egyptian palace (brochure and course disagree), the dates of the Mandate water works, the park area, the hours and the phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Tel Afek place');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 const r=data.coverage.regions.find(x=>x.id==='central');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[3,3,3,0]);
});

test('Korazim daily sheet keeps the Hebrew park brochure as its only source, is not placed on the game map, drops the automatic Rosh Pina and Ein Keshatot links and leaves out the age of the basalt, on which the brochure and the course disagree',()=>{
 const id='f5e93e7c2977',s=data.sites.find(x=>x.id==='korazim'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי כורזים');assert.equal(s.region,'upper_galilee');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי כורזים');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,null,'the automatic region of the document is neither confirmed nor corrected');assert.equal(docs.get(id).gs,'korazim');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.91111,35.56278]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'en.wikipedia.org');assert.match(s.coordinate.evidence,/עותק שמור/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/נכון לבדיקה מ־9\.12\.2026/);assert.match(s.practicalNotice.text,/אין להתקרב לשפת המצוק/);assert.ok(!/\d{1,2}:\d{2}|04-|3639|8277/.test(s.practicalNotice.text),'no hours, phone numbers or road number');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['חלונות כורזים','הגת','בית הכנסת']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok([1,2].includes(x.page));assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/סכר טבעי שחסם את הנהר/);assert.match(f.items[1].he,/כפי שהם מסופרים בברית החדשה/);assert.match(f.items[2].he,/מרד בר כוכבא/);assert.match(f.items[3].he,/בנייה חורנית/);assert.match(f.items[4].he,/17 על 24 מטרים/);assert.match(f.items[5].he,/לכיוון ירושלים/);
 assert.ok(!/700|מיליון|החשמונאית|לפנה|1869|וילסון|ייבין|2019|\d{1,2}:\d{2}|04-|3639/.test(text),'the age of the basalt (brochure: about 700,000 years; four different ages in the course), the founding of the village, the identification and excavation years, the hours and the phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Korazim place');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id||d.id==='8737051b869b')),'the sheet is not shown under Rosh Pina, Ein Keshatot or another place of the map');
 assert.ok(!docs.get('8737051b869b').gs,'the English edition is not a source of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='upper_galilee');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[6,6,6,0]);
});

test('Megiddo daily sheet keeps the Hebrew park brochure (read as rendered pages) as its only source, is not placed on the game map, drops the automatic Tel Beer Sheva link and leaves out what the brochure and the course dispute',()=>{
 const id='f2c2f399a654',s=data.sites.find(x=>x.id==='megiddo'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי תל מגידו');assert.equal(s.region,'valleys');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_library_copy_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/הוצגו כתמונה/);assert.equal(s.sources[0].driveComparison.status,'file_hash_identity_with_inventory');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי תל מגידו');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'העמקים, הגלבוע ובית שאן');assert.equal(docs.get(id).gs,'megiddo');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.58528,35.18444]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'he.wikipedia.org');assert.equal(s.coordinate.checkedAt,'2026-11-25');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש ב־9\.12\.2026/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/עמוד רט״ג לא נקרא בבדיקה מ־9\.12\.2026/);assert.match(s.practicalNotice.text,/להישמר מבורות/);assert.ok(!/\d{1,2}:\d{2}|04-|3639|187|77/.test(s.practicalNotice.text),'no hours, phone numbers or step counts');
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['התצפית הדרומית','האורוות הדרומיות','מפעל המים']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok([1,2].includes(x.page));assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/במסורת הנוצרית מגידו מזוהה עם ארמגדון/);assert.match(f.items[1].he,/שבעה חודשים/);assert.match(f.items[2].he,/כמחלוקת בין חוקרים/);assert.match(f.items[2].he,/לפי המקרא, בפקודתו נהרג/);assert.match(f.items[3].he,/לא כל החוקרים מסכימים שאלה אורוות/);assert.match(f.items[4].he,/25 מטרים/);assert.match(f.items[4].he,/70 מטרים/);assert.match(f.items[5].he,/רכב מאסף/);
 assert.ok(!/187|183|180|77 |שישה מכתבים|בירידיה|ירבעם|אחאב|מיתני|1966|190|1918|\d{1,2}:\d{2}|04-|3639/.test(text),'the step counts and the number of Amarna letters (brochure and course disagree), the builders of the stables, the gate and the water system, the park year and area, the hours and the phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Megiddo exam place; the automatic Tel Beer Sheva link is removed');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id||d.id==='95964979d943')),'the sheet is not shown under Tel Beer Sheva or another place of the map');
 assert.ok(!docs.get('95964979d943').gs,'the English edition is not a source of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='valleys');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[5,5,5,0]);
});

test('Ma\'ayan Harod daily sheet keeps the Hebrew park brochure (extracted text only) as its only source, is shown under the existing game place and leaves out what the brochure and the course dispute',()=>{
 const id='735fdb1dd8a1',s=data.sites.find(x=>x.id==='maayan-harod'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי מעיין חרוד');assert.equal(s.region,'valleys');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/העמודים לא הוצגו כתמונה/);assert.equal(s.sources[0].driveComparison.status,'not_compared_brochure_only_inside_library_zip');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי מעיין חרוד');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'העמקים, הגלבוע ובית שאן');assert.equal(docs.get(id).gs,'maayan-harod');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.54861,35.35583]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'he.wikipedia.org');assert.equal(s.coordinate.checkedAt,'2026-11-25');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש ב־9\.12\.2026/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/עמוד רט״ג לא נקרא בבדיקה מ־9\.12\.2026/);assert.match(s.practicalNotice.text,/לקבוצות בלבד ובתיאום מראש/);assert.ok(!/\d{1,2}:\d{2}|04-|3639|6,000/.test(s.practicalNotice.text),'no hours, phone numbers or seat count');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['מערת גדעון','בית חנקין','אחוזת הקבר']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.equal(x.page,2);assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/נובע מתוך מערת גדעון/);assert.match(f.items[1].he,/שלוש מאות איש ליקקו/);assert.match(f.items[1].he,/32,000/);assert.match(f.items[2].he,/בשנת 1260/);assert.match(f.items[2].he,/קוטוז/);assert.match(f.items[3].he,/בשנת 1921/);assert.match(f.items[3].he,/כ־70,000 דונם/);assert.match(f.items[4].he,/לא זכו לגור בבית/);assert.match(f.items[4].he,/בשנת 1942/);assert.match(f.items[4].he,/בשנת 1945/);assert.match(f.items[5].he,/לפי סדר הזמנים/);
 assert.ok(!/360|283|העתק|שכבה|1932|1936|1853|1865|בת 90|ראשוני המתיישבים|ביוזמת גדוד|טצלמסקי|אשבל|6,000|\d{1,2}:\d{2}|04-|3639/.test(text),'the spring discharge and type and the building years of the Hankin house (brochure and course disagree), the birth years, the first-settlers and Gdud HaAvoda initiative claims, the seat count, hours and phone numbers are not published');
 assert.deepEqual(docs.get(id).ln.map(l=>[l.k,l.region,l.site,l.auto]),[['exam','valleys','ein_harod',false]]);
 const places=read('public/rtg/places.json').places,place=places.find(p=>p.key==='exam:valleys:ein_harod');assert.equal(places.length,50);assert.deepEqual(place.docs.slice(0,2).map(d=>[d.id,d.fx,d.gs]),[[id,true,'maayan-harod'],['e60cb805a743',true,undefined]]);
 assert.ok(!docs.get('9af299fd328a').gs,'the English edition is not a source of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='valleys');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[5,5,5,0]);
});

test('Ein Hemed daily sheet keeps the Hebrew park brochure (read as rendered pages) as its only source, is not placed on the game map and leaves out the use of the building, its printed dimensions and the king named with its dates',()=>{
 const id='34c2f675a074',s=data.sites.find(x=>x.id==='ein-hemed'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי עין חמד');assert.equal(s.region,'jerusalem_hills');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_library_copy_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/שני העמודים הוצגו כתמונה/);assert.equal(s.sources[0].driveComparison.status,'file_hash_identity_with_inventory');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי עין חמד');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'הרי ירושלים וסובב ירושלים');assert.equal(docs.get(id).gs,'ein-hemed');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.79619,35.12549]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'he.wikipedia.org');assert.equal(s.coordinate.checkedAt,'2026-12-07');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש ב־9\.12\.2026/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/הרחצה במי הנחל אסורה/);assert.match(s.practicalNotice.text,/הזמנת ביקור מראש/);assert.ok(!/\d{1,2}:\d{2}|02-|3639/.test(s.practicalNotice.text),'no hours or phone numbers');
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['הנביעה העליונה','מעיין ״עין חמד״','המבנה הצלבני המבוצר']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,2,2,2,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/כ־600 מטרים/);assert.match(f.items[0].he,/נחל כיסלון/);assert.match(f.items[0].he,/אקווה־בלה/);assert.match(f.items[1].he,/תצורת שורק/);assert.match(f.items[1].he,/כ־180 מטרים/);assert.match(f.items[1].he,/מעיינות שכבה/);assert.match(f.items[2].he,/ההוספיטלרים/);assert.match(f.items[2].he,/1140–1160/);assert.match(f.items[3].he,/תווי סתתים/);assert.match(f.items[3].he,/בלמונט/);assert.match(f.items[4].he,/תשליך/);assert.match(f.items[5].he,/הכניסה אליו אסורה/);
 assert.ok(!/63|72|פולק|חווה|בית.הבראה|מנזר נשים צלבני|מסורת מקומית|1095|1096|1163|1169|הונגרי|עבדאללה|\d{1,2}:\d{2}|02-|3639/.test(text),'the use of the building (brochure and course disagree), the printed dimensions, the king named with the building years, the First Crusade dates, the 1163-1169 deeds, hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Ein Hemed exam place');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 assert.ok(!docs.get('0d7a2ddf46bb').gs,'the children activity booklet is not a source of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='jerusalem_hills');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[4,4,4,0]);
});

test('Ein Avdat daily sheet keeps the Hebrew park brochure (extracted text only) as its only source, stays distinct from Avdat, is not placed on the game map, drops the automatic Tel Beer Sheva link and leaves out the rock type and the name of the upper spring, on which the brochure and the course disagree',()=>{
 const id='393d6fabdc5e',s=data.sites.find(x=>x.id==='ein-avdat'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי עין עבדת');assert.equal(s.region,'negev_south');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי עין עבדת');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'הנגב הדרומי');assert.equal(docs.get(id).rga,null);assert.equal(docs.get(id).gs,'ein-avdat');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[30.82639,34.76667]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'en.wikipedia.org');assert.match(s.coordinate.evidence,/עותק שמור/);
 assert.match(s.practicalNotice.text,/לא אחת משתי הכניסות/);assert.match(s.practicalNotice.text,/שני גנים לאומיים נפרדים/);assert.match(s.practicalNotice.text,/נכון לבדיקה מ־9\.12\.2026/);assert.match(s.practicalNotice.text,/אין להתקרב לשפת המצוק/);assert.ok(!/\d{1,2}:\d{2}|08-|3639|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['הבריכות התחתונות','חורשת צפצפות הפרת','המצפור']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[2,2,2,2,1,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/400–600 מטרים/);assert.match(f.items[0].he,/כ־15 מטרים/);assert.match(f.items[0].he,/כ־60 מטרים/);assert.match(f.items[1].he,/התחתרות לאחור/);assert.match(f.items[1].he,/שביית נחלים/);assert.match(f.items[1].he,/אפשר להעריך/);assert.match(f.items[2].he,/צפצפות הפרת/);assert.match(f.items[2].he,/כ־250 שנה/);assert.match(f.items[3].he,/נזירים בתקופה הביזנטית/);assert.match(f.items[3].he,/כנראה מגדל/);assert.match(f.items[4].he,/עונת הייחום/);assert.match(f.items[5].he,/אין ירידה לנחל/);
 assert.ok(!/גיר(?!ה)|קירטון|צור |חוואר|מעריף|עריף|1954|1964|\d{1,2}:\d{2}|08-|3639/.test(text),'the rock type of Ramat Avdat (brochure: hard Eocene limestone; course: soft chalk), the name of the upper spring, the Ben-Gurion years, hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Ein Avdat place; the automatic Tel Beer Sheva link is removed');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under Tel Beer Sheva or another place of the map');
 const avdat=data.sites.find(x=>x.id==='avdat');assert.ok(!avdat.sources.some(x=>x.id===id),'Avdat and Ein Avdat stay two separate places');assert.ok(!docs.get('28acd5244eb5').gs,'the children activity booklet is not a source of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='negev_south');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[4,4,4,0]);
});

test('Qumran daily sheet keeps the Hebrew park brochure (read as rendered pages) as its only source, appears under the Qumran exam place and leaves out the confirmation of the Essene identification, the rebuilding after the earthquake, the dwellings, the cemetery and the Bar Kokhba garrison',()=>{
 const id='a5740160b045',s=data.sites.find(x=>x.id==='qumran'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי קומראן');assert.equal(s.region,'judean_desert');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_library_copy_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/שני העמודים הוצגו כתמונה/);assert.equal(s.sources[0].driveComparison.status,'file_hash_identity_with_inventory');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי קומראן');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'מדבר יהודה וים המלח');assert.equal(docs.get(id).gs,'qumran');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.7419,35.45994]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'he.wikipedia.org');assert.equal(s.coordinate.checkedAt,'2026-12-06');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש ב־9\.12\.2026/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/ברישום מראש בלבד/);assert.match(s.practicalNotice.text,/האתר עובר שיפוץ/);assert.ok(!/\d{1,2}:\d{2}|02-|3639|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['בריכות','מגדל','אולם כתיבה']);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[2,2,2,2,2,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/העלון מזהה את אנשי הכת עם האיסיים/);assert.match(f.items[0].he,/קליה–סדום/);assert.match(f.items[1].he,/במאה ה־8 לפנה״ס/);assert.match(f.items[1].he,/31 לפנה״ס/);assert.match(f.items[1].he,/68 לספירה/);assert.match(f.items[2].he,/1947/);assert.match(f.items[2].he,/שבע מגילות/);assert.match(f.items[2].he,/1951/);assert.match(f.items[2].he,/1956/);assert.match(f.items[2].he,/היכל הספר/);assert.match(f.items[3].he,/חיי שיתוף וסיגוף/);assert.match(f.items[4].he,/קסתות הדיו/);assert.match(f.items[4].he,/כנראה/);assert.match(f.items[5].he,/גדרת המקנה \(11\)/);
 assert.ok(!/אישר|ארכילאוס|בר כוכבא|חיל מצב|135|132|סוכות|אוהלים|בית הקברות|מסוף התקופה החשמונאית|\d{1,2}:\d{2}|02-|3639/.test(text),'the confirmation of the Essene identification, the rebuilding under Archelaus (the course says Herod), the dwellings, the cemetery, the Bar Kokhba garrison, hours and phone numbers are not published');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);const place=places.find(p=>p.key==='exam:judean_desert:qumran');assert.equal(place.docs[0].id,id);assert.equal(place.docs[0].fx,true);assert.equal(place.docs[0].gs,'qumran');
 assert.ok(docs.get(id).ln.every(l=>l.auto===true),'the automatic links of the brochure are left unchanged');
 for(const other of ['84d347146f52','6e06ec1214cf','ef9051849be2','5f16b8a71822','03b66af6bd03'])assert.ok(!docs.get(other).gs,'other-language editions and the children booklet are not sources of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='judean_desert');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[4,4,4,0]);
});

test('Shivta daily sheet keeps the Hebrew park brochure (extracted text only) as its only source, is not placed on the game map, keeps a provisional region and leaves out the tower height of the governor house, the Pliny passage, hours and phone numbers',()=>{
 const id='4edafd6a2d48',s=data.sites.find(x=>x.id==='shivta'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי שבטה');assert.equal(s.region,'negev_south');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי שבטה');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).gs,'shivta');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[30.88137,34.63082]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'he.wikipedia.org');assert.match(s.coordinate.identityEvidence,/לא נפתח ב־10\.12\.2026/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/נכון לבדיקה מ־10\.12\.2026/);assert.match(s.practicalNotice.text,/לא נדרש תיאום ביקור/);assert.match(s.practicalNotice.text,/אין לטפס על מבנים/);assert.ok(!/\d{1,2}:\d{2}|04-|3639|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['כיכר הבריכות','הכנסייה הצפונית','הגת המערבית']);assert.deepEqual(f.stations.map(x=>x.page),[1,2,2]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,1,2,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/איסוף מי גשם/);assert.match(f.items[0].he,/15 ביולי 2005/);assert.match(f.items[1].he,/אינה ברורה/);assert.match(f.items[1].he,/במאה ה־4 ובמאה ה־5 לספירה/);assert.match(f.items[1].he,/סוף המאה ה־9/);assert.match(f.items[2].he,/לא הוקפה חומה/);assert.match(f.items[2].he,/170 יחידות מגורים/);assert.match(f.items[3].he,/2,025 מטרים מעוקבים/);assert.match(f.items[3].he,/אוקטובר של שנת 600/);assert.match(f.items[4].he,/העלון מניח/);assert.match(f.items[4].he,/בצורת צלב/);assert.match(f.items[5].he,/הבוסתן/);
 assert.ok(!/בית המושל|21 מטרים|12 מטרים|פליניוס|סבוטה|לח וגשום|\d{1,2}:\d{2}|04-|3639/.test(text),'the tower height of the governor house (the printed number looks wrong), the Pliny passage, the wetter-climate hypothesis, hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Shivta place');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 for(const other of ['avdat','ein-avdat','mamshit'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'Shivta stays a separate place');
 const r=data.coverage.regions.find(x=>x.id==='negev_south');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[4,4,4,0]);
});

test('Tel Hazor daily sheet keeps the Hebrew park brochure (extracted text only) as its only source, is not placed on the game map, drops the automatic Tel Beer Sheva link and leaves out the area in dunams, the count of gate chambers, Ibni-Addu, hours and phone numbers',()=>{
 const id='bafd94da80bd',s=data.sites.find(x=>x.id==='tel-hazor'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי תל חצור');assert.equal(s.region,'upper_galilee');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי תל חצור');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'הגליל העליון והחולה');assert.equal(read('content/rtg/corrections.json').documents[id].regionEvidence.scope,'region_only');assert.equal(docs.get(id).gs,'tel-hazor');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[33.01833,35.56917]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'he.wikipedia.org');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש ב־10\.12\.2026/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/לא נקרא בבדיקה מ־10\.12\.2026/);assert.match(s.practicalNotice.text,/מפעל המים סגור בשל בעיות בטיחות/);assert.match(s.practicalNotice.text,/יש לוודא אותן מול הגן הלאומי/);assert.match(s.practicalNotice.text,/אין לטפס על חומות/);assert.ok(!/\d{1,2}:\d{2}|04-|3639|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['שער שלמה','ארמון מלכי חצור הכנענית','מפעל המים']);assert.deepEqual(f.stations.map(x=>x.page),[2,2,2]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,1,2,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/בעמק החולה, למרגלות הרי הגליל/);assert.match(f.items[0].he,/בעיר העליונה בלבד/);assert.match(f.items[1].he,/כתבי המארות/);assert.match(f.items[1].he,/מארי/);assert.match(f.items[1].he,/אל־עמרנה/);assert.match(f.items[2].he,/^לפי המסופר במקרא/);assert.match(f.items[2].he,/החוקרים עדיין מתווכחים/);assert.match(f.items[3].he,/וכנראה שלמה המלך/);assert.match(f.items[3].he,/732 לפנה״ס/);assert.match(f.items[4].he,/ככל הנראה בימי אחאב/);assert.match(f.items[4].he,/45 מטרים/);assert.match(f.items[5].he,/שלושה מול שלושה/);assert.match(f.items[5].he,/העלון מתארך את השער/);
 assert.ok(!/דונם|שישה תאים|שלוש תאים|אבני|147|\d{1,2}:\d{2}|04-|3639/.test(text),'the area in dunams (brochure: about 800; course: about 790), the count of gate chambers (worded differently in the course), Ibni-Addu (the Hebrew sentence is cut), hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Tel Hazor place; the automatic Tel Beer Sheva link is removed');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under Tel Beer Sheva or another place of the map');
 for(const other of ['megiddo','tel-beer-sheva'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'the three biblical tells stay three separate places');
 for(const other of ['1da1fb8fcaff','69c3148dde4d','387415e8c41c'])assert.ok(!docs.get(other).gs,'the English editions and the children booklet are not sources of the sheet');
 const r=data.coverage.regions.find(x=>x.id==='upper_galilee');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[6,6,6,0]);
});

test('Tel Arad daily sheet keeps the Hebrew park brochure (course-folder copy with the inventory hash, read as rendered pages) as its only source, is shown under the two Arad places of the game, drops the automatic Tel Beer Sheva link and leaves out what the brochure and the course dispute',()=>{
 const id='cee6972fa1b0',s=data.sites.find(x=>x.id==='tel-arad'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי תל ערד');assert.equal(s.region,'negev');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_course_copy_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/הוצגו כתמונה/);assert.equal(s.sources[0].driveComparison.status,'file_hash_identity_with_inventory');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'גן לאומי תל ערד');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,null,'the brochure says eastern Negev: the region stays provisional');assert.equal(docs.get(id).gs,'tel-arad');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.28083,35.125]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'he.wikipedia.org');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש ב־12\.12\.2026/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה/);assert.match(s.practicalNotice.text,/נקרא ב־12\.12\.2026/);assert.match(s.practicalNotice.text,/שעה לפני שעת הסגירה/);assert.match(s.practicalNotice.text,/אין להתקרב לשפת המצוק/);assert.ok(!/\d{1,2}:\d{2}|08-|3639|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['בתי מגורים','שער מערבי','תל המצודות']);assert.deepEqual(f.stations.map(x=>x.page),[2,2,2]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,1,2,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/בנגב המזרחי, בבקעת ערד/);assert.match(f.items[1].he,/^לפי המקרא/);assert.match(f.items[1].he,/925 לפנה״ס/);assert.match(f.items[1].he,/בולט היעדרם של שרידי יישוב/);assert.match(f.items[2].he,/מי נגר עילי/);assert.match(f.items[2].he,/נחושת/);assert.match(f.items[3].he,/אולי הכוונה לבית המקדש/);assert.match(f.items[3].he,/כנראה באיום אדומי/);assert.match(f.items[4].he,/היכל ודביר/);assert.match(f.items[4].he,/כנראה מפקד המצודה/);assert.match(f.items[5].he,/ככל הנראה שימש ארמון/);assert.match(f.items[5].he,/כ־16 מטרים/);
 assert.ok(!/דונם|2\.4|2650|1,?500|1,?176|מצבה|חומת סוגרים|שכבות|למעלה ממאה|כתשעים|מאגרי מים|בסיס אבן|צמדי|\d{1,2}:\d{2}|08-|3639/.test(text),'the wall width, the areas, the dates of the Canaanite city, the number of ostraca, of fortress layers and of standing stones, the wall type, the fortress cisterns and the stone of the Arad house (brochure and course disagree), hours and phone numbers are not published');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['tel_arad_city','arad_fortress']);assert.ok(docs.get(id).ln.every(l=>l.auto===false&&l.region==='negev'),'manual links to the two Arad places; the automatic Tel Beer Sheva link is removed');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.deepEqual(places.filter(p=>p.docs.some(d=>d.id===id)).map(p=>p.key).sort(),['exam:negev:arad_fortress','exam:negev:tel_arad_city']);
 for(const other of ['tel-beer-sheva','mamshit','eshkol'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'Tel Arad stays a separate place');
 const r=data.coverage.regions.find(x=>x.id==='negev');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[4,4,4,0]);
});

test('Makhtesh Ramon daily sheet keeps the Hebrew brochure (Drive library copy with the inventory hash, read as rendered pages) as its only source, is not placed on the game map, drops the automatic Tel Beer Sheva link and leaves out the ages, the ridge name and the Nabataean dates on which the brochure and the course disagree',()=>{
 const id='f5307c696ee8',s=data.sites.find(x=>x.id==='makhtesh-ramon'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'מכתש רמון');assert.equal(s.region,'negev_south');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_library_copy_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/הוצגו כתמונה/);assert.match(s.sources[0].evidence.retrievalNote,/במבט כללי בלבד/);assert.equal(s.sources[0].driveComparison.status,'file_hash_identity_with_inventory');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'מכתש רמון');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'הנגב הדרומי');assert.equal(docs.get(id).rga,null);assert.equal(docs.get(id).gs,'makhtesh-ramon');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[30.57861,34.81778]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'en.wikipedia.org');assert.match(s.coordinate.identityEvidence,/אינה מרכז המבקרים/);
 assert.match(s.practicalNotice.text,/לא מרכז המבקרים, לא כניסה/);assert.match(s.practicalNotice.text,/נקרא ב־12\.12\.2026/);assert.match(s.practicalNotice.text,/תיאום מראש/);assert.match(s.practicalNotice.text,/חמישה ליטר מים/);assert.match(s.practicalNotice.text,/אין לאסוף מאובנים/);assert.ok(!/\d{1,2}:\d{2}|08-|3639|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['מרכז המבקרים מכתש רמון','המנסרה','עין סהרונים']);assert.deepEqual(f.stations.map(x=>x.page),[2,2,2]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,1,1,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/40 קילומטרים/);assert.match(f.items[0].he,/עד כדי 9 קילומטרים/);assert.match(f.items[0].he,/1,037 מטרים/);assert.match(f.items[0].he,/פרשת המים הארצית/);assert.match(f.items[1].he,/קמר רמון/);assert.match(f.items[1].he,/בלשון העלון: ״השבר הסורי־אפריקני״/);assert.match(f.items[1].he,/תצורת חתירה/);assert.match(f.items[2].he,/כ־100 מ״מ/);assert.match(f.items[2].he,/אזובית הרמון/);assert.match(f.items[3].he,/בשנת 1983/);assert.match(f.items[3].he,/14 פרטים/);assert.match(f.items[3].he,/\(1964\)/);assert.match(f.items[4].he,/המאה הרביעית לפסה״נ/);assert.match(f.items[4].he,/ח׳אן שער רמון/);assert.match(f.items[5].he,/״נאפו״/);assert.match(f.items[5].he,/הרחצה במקום אסורה/);
 assert.ok(!/מיליון|רכס רמון|רכס מחמל|קוורציט|דייק|חרתת|רבאל|פומפיוס|המאה הראשונה|220|500 מטר|80 קילומטר|10 מעלות|כ־100 פרא|20 שנה|המלך דוד|שלמה|2017|\d{1,2}:\d{2}|08-|3639/.test(text),'the ages in million years (brochure and course disagree, and the brochure gives 220 and about 200 for the oldest rocks), the name and length of the ridge, the rock name and heat source of the Minsara, the Nabataean kings and road dating, the onager counts, the David and Solomon claim, hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no Makhtesh Ramon exam place; the automatic Tel Beer Sheva link is removed');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id||d.id==='9613e8d5d341')),'the sheet is not shown under Tel Beer Sheva or another place of the map');
 assert.ok(!docs.get('9613e8d5d341').gs,'the English edition is not a source of the sheet');
 for(const other of ['avdat','ein-avdat','shivta'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'Makhtesh Ramon stays a separate place');
 const r=data.coverage.regions.find(x=>x.id==='negev_south');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[4,4,4,0]);
});

test('Euthymius monastery daily sheet keeps the Hebrew brochure (Drive library copy with the inventory hash, a scan read as rendered pages) as its only source, is not placed on the game map and leaves out the excavation dates, the century of the conquests and the ages of Euthymius, on which the brochure is not consistent',()=>{
 const id='7dc9a6404a54',s=data.sites.find(x=>x.id==='euthymius'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'מנזר אבתימיוס (ח׳אן אלאחמר)');assert.equal(s.region,'judean_desert');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_library_copy_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/הוצגו כתמונה/);assert.match(s.sources[0].evidence.retrievalNote,/אין בו שכבת טקסט/);assert.match(s.sources[0].evidence.retrievalNote,/בזיהוי תווים/);assert.equal(s.sources[0].driveComparison.status,'file_hash_identity_with_inventory');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'מנזר אבתימיוס (ח׳אן אלאחמר)');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'מדבר יהודה וים המלח');assert.equal(docs.get(id).rga,null);assert.equal(docs.get(id).gs,'euthymius');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.79222,35.33611]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'en.wikipedia.org');assert.match(s.coordinate.identityEvidence,/אין אימות כניסה, חניה או מסלול/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה ולא החניון/);assert.match(s.practicalNotice.text,/נקרא ב־12\.12\.2026/);assert.match(s.practicalNotice.text,/רק בתיאום מראש/);assert.match(s.practicalNotice.text,/30 איש ומעלה/);assert.match(s.practicalNotice.text,/אין לחרות עליהן/);assert.ok(!/\d{1,2}:\d{2}|02-|6338230|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['שער הכניסה','הכנסייה','מאגר המים התת קרקעי']);assert.deepEqual(f.stations.map(x=>x.page),[1,1,1]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,1,2,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);assert.match(x.he,/^לפי העלון/);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/בשנת 377/);assert.match(f.items[0].he,/בשנת 405/);assert.match(f.items[0].he,/בשנת 428/);assert.match(f.items[0].he,/בשנת 473/);assert.match(f.items[0].he,/מנזר מתבודדים \(לאורה\)/);assert.match(f.items[1].he,/בשבעה במאי בשנת 482/);assert.match(f.items[1].he,/מארטיריוס/);assert.match(f.items[1].he,/ולדבריו נשמרו/);assert.match(f.items[2].he,/ככל הנראה, ברעידת אדמה שאירעה בשנת 660/);assert.match(f.items[2].he,/1106–1108/);assert.match(f.items[2].he,/תחנת דרכים \(ח׳אן\)/);assert.match(f.items[3].he,/65 על 54 מטרים/);assert.match(f.items[3].he,/ככל הנראה, אכסניה לעולי רגל/);assert.match(f.items[3].he,/4 בורות מים ענקיים/);assert.match(f.items[4].he,/״מדבר ירושלים״/);assert.match(f.items[4].he,/בשנת 330/);assert.match(f.items[5].he,/נראה שהייתה במקום מערכת לשאיבת מים, אנטיליה/);
 assert.ok(!/1928|צ׳יטי|Chitty|שנות השבעים|המאה ה־ז|המאה ה־ו|המאה השביעית|המאה השישית|בן 29|בגיל 97|הילאריון|329|אבדוקיה|יוסטיניאנוס|השומרונים|\d{1,2}:\d{2}|02-|6338230/.test(text),'the start of the excavations (1928 on page 1, the seventies on page 2), the century of the conquests (mid-seventh on page 1, early sixth on page 2), the ages of Euthymius (29 and 97 do not match the years given), Hilarion, the emperors, hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no exam place for the monastery');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 for(const other of ['qumran','ein-gedi','nebi-samuel'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'the monastery stays a separate place');
 const r=data.coverage.regions.find(x=>x.id==='judean_desert');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[4,4,4,0]);
});

test('Ein Prat daily sheet keeps the Hebrew reserve brochure (extracted text only) as its only source, is not placed on the game map, drops the automatic Qumran link and leaves out the first year of the British pumping, on which the course documents disagree, as well as hours and phone numbers',()=>{
 const id='ff33a1e19a72',s=data.sites.find(x=>x.id==='ein-prat'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'שמורת טבע עין פרת');assert.equal(s.region,'judean_desert');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);assert.equal(s.sources[0].driveComparison.status,'not_compared_brochure_only_inside_library_zip');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'שמורת טבע עין פרת');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'מדבר יהודה וים המלח');assert.equal(docs.get(id).rga,null);assert.equal(docs.get(id).gs,'ein-prat');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[31.83391,35.30138]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'www.openstreetmap.org');assert.match(s.coordinate.evidence,/לא נפתח מסביבת העבודה/);assert.match(s.coordinate.identityEvidence,/אין אימות כניסה, חניה או מסלול/);
 const swim=read('public/swim/swim.json'),spring=JSON.stringify(swim).includes('"id":"n6575574085","lat":31.83391,"lon":35.30138');assert.ok(spring,'the reference point is the spring already stored in the swim layer of the game');
 assert.match(s.practicalNotice.text,/לא שער הכניסה ולא החניון/);assert.match(s.practicalNotice.text,/נקרא ב־12\.12\.2026/);assert.match(s.practicalNotice.text,/ברישום מראש בלבד/);assert.match(s.practicalNotice.text,/השתייה ממי המעיינות אסורה/);assert.match(s.practicalNotice.text,/בתיאום מראש בלבד עם המנזר/);assert.ok(!/\d{1,2}:\d{2}|02-|052-|5715859|5399075|3639|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['בית המשאבות','מנזר פארן','עין פרת']);assert.deepEqual(f.stations.map(x=>x.page),[2,2,2]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,1,2,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);assert.match(x.he,/^לפי העלון/);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/לאורך 28 ק״מ/);assert.match(f.items[0].he,/770 מטרים מעל פני הים/);assert.match(f.items[0].he,/395 מטרים מתחת לפני הים/);assert.match(f.items[1].he,/כ־1,500 מ״ק מים ביממה/);assert.match(f.items[2].he,/בנו הבריטים/);assert.match(f.items[2].he,/בשנת 1970 הופסקה השאיבה/);assert.match(f.items[3].he,/המאה ה־2 לפני הספירה/);assert.match(f.items[3].he,/בשנת 1919/);assert.match(f.items[3].he,/הוצע לזהות/);assert.match(f.items[4].he,/״ראשון המנזרים של מדבר יהודה״/);assert.match(f.items[4].he,/לפי המסורת הנוצרית/);assert.match(f.items[4].he,/לפי העלון, המנזר נוסד בשנת 330/);assert.match(f.items[4].he,/בשנת 614/);assert.match(f.items[5].he,/בתיאום מראש/);assert.match(f.items[5].he,/הכניסה למערות אסורה/);
 assert.ok(!/1927|1926|1928|1931|אפרת|קבורת רחל|הראשון בעולם|עקבת ג׳בר|\d{1,2}:\d{2}|02-|052-|5715859|5399075|3639/.test(text),'the first year of the pumping (1927 in the brochure and the tour sheet, 1926–1928 in the recording summary), the Ephrat suggestion, hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the automatic link to Qumran (a mere mention in the list of nearby sites) is removed');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 for(const other of ['75634f93b441','4f493ca84e2d'])assert.ok(!docs.get(other).gs,'the English edition and the map of the whole Nahal Prat reserve are not sources of the sheet');
 for(const other of ['qumran','euthymius','ein-gedi'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'Ein Prat stays a separate place');
 const r=data.coverage.regions.find(x=>x.id==='judean_desert');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[4,4,4,0]);
});

test('Yehudiya Forest daily sheet keeps the Hebrew reserve brochure (extracted text only) as its only source, is not placed on the game map, and leaves out the two waterfall heights on which the brochure contradicts itself, trail durations, the dog rule, hours and phone numbers',()=>{
 const id='331a9d546a1e',s=data.sites.find(x=>x.id==='yehudiya'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'שמורת טבע יער יהודיה');assert.equal(s.region,'golan_north');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);assert.equal(s.sources[0].driveComparison.status,'not_compared_brochure_only_inside_library_zip');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'שמורת טבע יער יהודיה');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'מרכז וצפון הגולן והחרמון');assert.equal(docs.get(id).rga,null);assert.equal(docs.get(id).gs,'yehudiya');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.93778,35.70417]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(s.coordinate.source,'https://en.wikipedia.org/wiki/Yehudiya');assert.match(s.coordinate.identityEvidence,/לא חניון יהודיה/);assert.match(s.coordinate.identityEvidence,/אין אימות כניסה, חניה או מסלול/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה ולא החניון/);assert.match(s.practicalNotice.text,/נקרא ב־12\.12\.2026/);assert.match(s.practicalNotice.text,/הירידה למפל זוויתן סגורה/);assert.match(s.practicalNotice.text,/כניסת כלבים אסורה/);assert.match(s.practicalNotice.text,/הקפיצה לבריכות אסורה/);assert.ok(!/\d{1,2}:\d{2}|04-|6962817|6862817|6822282|3639|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['כפר יהודיה','נחל יהודיה עליון','ברכת המשושים']);assert.deepEqual(f.stations.map(x=>x.page),[2,2,2]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,2,2,1]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);assert.match(x.he,/^לפי העלון/);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/הגולן התיכון, שבו נמצאת שמורת יער יהודיה/);assert.match(f.items[0].he,/1,000 מטר/);assert.match(f.items[0].he,/330 מטר/);assert.match(f.items[1].he,/66 קמ״ר/);assert.match(f.items[1].he,/כף יד שמאל/);assert.match(f.items[1].he,/שישה נחלים/);assert.match(f.items[1].he,/דולמנים/);assert.match(f.items[2].he,/אלון התבור/);assert.match(f.items[2].he,/10%/);assert.match(f.items[2].he,/״יער־פארק״/);assert.match(f.items[2].he,/גלי אבנים/);assert.match(f.items[3].he,/עמודי בזלת מרשימים בצורת משושים/);assert.match(f.items[3].he,/עין נטף/);assert.match(f.items[4].he,/מנורה בעלת חמישה קנים/);assert.match(f.items[4].he,/67 לספירה/);assert.match(f.items[4].he,/בשנת 1968/);assert.match(f.items[5].he,/מאז שנת 1967/);assert.match(f.items[5].he,/הקפיצה לבריכות אסורה/);
 assert.ok(!/15 מטר|72 מטר|51 מטר|27 מטר|הגבוה ביותר|גוטמן|134|20 קמ״ר|15 קמ״ר|כלבים|\d{1,2}:\d{2}|04-|6962817|6862817|6822282|3639/.test(text),'the two waterfall heights (15 m for the Gamla fall called the highest, 72 m for the Zavitan fall), the excavator name, the forest areas, the dog rule, hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no exam place for the Yehudiya forest');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 for(const other of ['77617f233e92','5f3dda0a6f30','ce281dd551f4','da5fcaea7e5d'])assert.ok(!docs.get(other).gs,'the children booklets and the Gamla brochure are not sources of the sheet');
 for(const other of ['nimrod','banias','kursi'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'the Yehudiya forest stays a separate place');
 const r=data.coverage.regions.find(x=>x.id==='golan_north');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[3,3,3,0]);
});

test('Kokhav HaYarden daily sheet keeps the Hebrew park brochure (course-folder copy with the inventory hash, read as rendered pages) as its only source, is shown under the existing game place with a provisional region, and leaves out where the knights went, the list of Jordan crossings, the level of the Jordan, cistern sizes, hours and phone numbers',()=>{
 const id='0a26bd209faa',s=data.sites.find(x=>x.id==='kokhav-hayarden'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'גן לאומי כוכב הירדן');assert.equal(s.region,'valleys');assert.equal(s.regionStatus,'provisional');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'drive_course_copy_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/הוצגו כתמונה/);assert.match(s.sources[0].evidence.retrievalNote,/במבט כללי בלבד/);assert.equal(s.sources[0].driveComparison.status,'file_hash_identity_with_inventory');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).t,'דפדפת גן לאומי כוכב הירדן');assert.equal(docs.get(id).site,'גן לאומי כוכב הירדן');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,null,'the brochure names no region: it stays provisional');assert.equal(docs.get(id).gs,'kokhav-hayarden');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.59556,35.52139]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'he.wikipedia.org');assert.match(s.coordinate.identityEvidence,/לא נפתח מחדש ב־12\.12\.2026/);assert.match(s.coordinate.identityEvidence,/אין אימות כניסה, חניה או מסלול/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה ולא החניון/);assert.match(s.practicalNotice.text,/לא נקרא בבדיקה מ־12\.12\.2026/);assert.match(s.practicalNotice.text,/הבערת אש אסורה/);assert.ok(!/\d{1,2}:\d{2}|04-|6587166|6581766|3639|₪/.test(s.practicalNotice.text),'no hours, prices or phone numbers');
 assert.equal(f.review.method,'manual_read_of_rendered_official_pdf');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['מצפור','שער כניסה ראשי','החצר המרכזית']);assert.deepEqual(f.stations.map(x=>x.page),[1,1,2]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,1,2,1]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);assert.match(x.he,/^לפי העלון/);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/312 מטר מעל פני הים/);assert.match(f.items[0].he,/כ־550 מטר מעל הבקעה/);assert.match(f.items[1].he,/בשנת 1168/);assert.match(f.items[1].he,/ההוספיטלרי/);assert.match(f.items[1].he,/״בלוואר״/);assert.match(f.items[2].he,/בשנת 1187/);assert.match(f.items[2].he,/שנה וחצי של מצור/);assert.match(f.items[2].he,/בשנת 1220/);assert.match(f.items[3].he,/״קונצנטרי״/);assert.match(f.items[3].he,/ה״ברביקן״/);assert.match(f.items[4].he,/״דונז׳ון״/);assert.match(f.items[4].he,/40 על 40 מטרים/);assert.match(f.items[4].he,/״תו סתתים״/);assert.match(f.items[5].he,/המשקוף בנוי בזלת והקשת בנויה גיר/);
 assert.ok(!/לצור|לצידון|צינברי|צנברי|נהריים|220 מטר|250 מטר|מתחת לפני הים|שמן רותח|קוקט|ולאס|בן דב|480|שומרון|בור מים גדול|\d{1,2}:\d{2}|04-|6587166|6581766|3639/.test(text),'where the knights went (Tyre or Sidon), the list of Jordan crossings, the level of the Jordan, the boiling oil, the nickname Coquet, the excavator, the wall perimeter, cistern sizes, hours and phone numbers are not published');
 assert.deepEqual(docs.get(id).ln.map(l=>l.site),['kokhav_hayarden']);assert.ok(docs.get(id).ln.every(l=>l.auto===false&&l.region==='valleys'),'manual link to the game place of the fortress');
 const places=read('public/rtg/places.json').places,place=places.find(p=>p.key==='exam:valleys:kokhav_hayarden');assert.equal(places.length,50);assert.equal(place.docs[0].id,id);assert.equal(place.docs[0].fx,true);assert.equal(place.docs[0].gs,'kokhav-hayarden');assert.deepEqual(places.filter(p=>p.docs.some(d=>d.id===id)).map(p=>p.key),['exam:valleys:kokhav_hayarden']);
 for(const other of ['11e710201393','30dc0a371282'])assert.ok(!docs.get(other).gs,'the children booklets are not sources of the sheet');
 for(const other of ['beit-shean','maayan-harod','beit-alpha'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'Kokhav HaYarden stays a separate place');
 const r=data.coverage.regions.find(x=>x.id==='valleys');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[5,5,5,0]);
});

test('Nahal Me\'arot daily sheet keeps the Hebrew reserve brochure (extracted text only) as its only source, is not placed on the game map, loses the two automatic links to places the brochure merely mentions, and leaves out the Natufian end date, the Aurignacian duration and settlement gap on which the brochure does not add up, the northernmost/southernmost claim, trails, hours and phone numbers',()=>{
 const id='bcc6e6a0ee55',s=data.sites.find(x=>x.id==='nahal-mearot'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'שמורת טבע נחל מערות');assert.equal(s.region,'haifa_carmel');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);assert.equal(s.sources[0].driveComparison.status,'not_compared_brochure_only_inside_library_zip');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'שמורת טבע נחל מערות');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'חיפה והכרמל');assert.equal(docs.get(id).rga,null);assert.equal(docs.get(id).gs,'nahal-mearot');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[32.67,34.9653]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'en.wikipedia.org');assert.match(s.coordinate.identityEvidence,/לא שער הכניסה ולא החניון/);assert.match(s.coordinate.identityEvidence,/אין אימות כניסה, חניה או מסלול/);
 assert.match(s.practicalNotice.text,/לא שער הכניסה ולא החניון/);assert.match(s.practicalNotice.text,/נקרא ב־13\.12\.2026/);assert.match(s.practicalNotice.text,/מכיוון גבע כרמל/);assert.match(s.practicalNotice.text,/כניסת כלבים אסורה/);assert.match(s.practicalNotice.text,/האכילה מותרת בחניון שבכניסה בלבד/);assert.ok(!/\d{1,2}:\d{2}|04-|9841750|9843144|3639|₪|@/.test(s.practicalNotice.text),'no hours, prices, phone numbers or e-mail');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['מערת התנור','מערת הנחל','מערת הגדי']);assert.deepEqual(f.stations.map(x=>x.page),[1,2,2]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,2,2,1]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);assert.match(x.he,/^לפי העלון/);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/נחל מערות שבכרמל/);assert.match(f.items[0].he,/כ־500 אלף שנים/);assert.match(f.items[0].he,/כרוב כריתי/);assert.match(f.items[1].he,/בשנת 2012/);assert.match(f.items[1].he,/״אתר מורשת עולמית בעל ערך אוניברסאלי יוצא מן הכלל לחקר התפתחות האדם״/);assert.match(f.items[1].he,/קריטריון 3/);assert.match(f.items[1].he,/קריטריון 5/);assert.match(f.items[2].he,/דורותי גארוד/);assert.match(f.items[2].he,/כ־25 מטרים/);assert.match(f.items[2].he,/האשלית/);assert.match(f.items[2].he,/האשלו־יברודית/);assert.match(f.items[2].he,/המוסטרית/);assert.match(f.items[2].he,/״טכניקת לבלואה״/);assert.match(f.items[3].he,/90 מטרים/);assert.match(f.items[3].he,/האוריניאקית, שהחלה לפני כ־40 אלף שנה/);assert.match(f.items[3].he,/הנטופית, שהחלה לפני כ־15 אלף שנה/);assert.match(f.items[4].he,/מלפני כ־100,000 שנים/);assert.match(f.items[4].he,/חזיר בר/);assert.match(f.items[5].he,/״מצוק האצבע״/);assert.match(f.items[5].he,/כמאה מיליון שנה/);
 assert.ok(!/4,000|10,000|11,000|20 אלף|שמונת אלפים|8,000|200,000|הצפוני ביותר|הדרומי ביותר|ביהודה|כבארה|היפופוטם|קרנף|חווה להב|מצפה עופר|שביל ישראל|\d{1,2}:\d{2}|04-|9841750|9843144|3639|@/.test(text),'the Natufian end date, the Aurignacian duration, the settlement gap, the date of modern humans in Africa, the northernmost/southernmost claim, the Kebara skeletons, trails, hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no exam place for Nahal Me\'arot, and the automatic links to Tel Beer Sheva and Nahal Taninim are removed');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 assert.ok(!docs.get('202bb5d7c9ed').gs,'the children booklet is not a source of the sheet');
 for(const other of ['hai-bar-carmel','nahal-taninim','tel-beer-sheva'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'Nahal Me\'arot stays a separate place');
 const r=data.coverage.regions.find(x=>x.id==='haifa_carmel');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[2,2,2,0]);
});

test('Nahal Snir daily sheet keeps the Hebrew reserve brochure (extracted text only) as its only source, is not placed on the game map, and leaves out the mandate border paragraph on which the brochure and the course disagree, the straight-line length, hours, prices and phone numbers',()=>{
 const id='e3d5ccf57917',s=data.sites.find(x=>x.id==='nahal-snir'),f=read('content/rtg/facts/'+id+'.json');
 assert.deepEqual(f,read('public/rtg/facts/'+id+'.json'));assert.deepEqual(s.sources.map(x=>x.id),[id]);assert.equal(s.name,'שמורת טבע נחל שניר (חצבני)');assert.equal(s.region,'upper_galilee');assert.equal(s.regionStatus,'source_checked');assert.equal(s.fullyAudited,false);assert.equal(s.contentStatus,'selected_passages_checked');
 assert.equal(s.sources[0].evidence.pdfSha256.slice(0,12),id);assert.equal(s.sources[0].evidence.retrieval,'official_pdf_downloaded_by_github_workflow_with_inventory_sha256_match');assert.match(s.sources[0].evidence.retrievalNote,/לא הוצגו כתמונה/);assert.equal(s.sources[0].driveComparison.status,'not_compared_brochure_only_inside_library_zip');
 assert.equal(docs.get(id).ty,'brochure');assert.equal(docs.get(id).site,'שמורת טבע נחל שניר (חצבני)');assert.ok(!docs.get(id).sitea);assert.equal(docs.get(id).rg,'הגליל העליון והחולה');assert.equal(docs.get(id).rga,null);assert.equal(read('content/rtg/corrections.json').documents[id].regionEvidence.scope,'region_only');assert.equal(docs.get(id).gs,'nahal-snir');assert.equal(docs.get(id).fx,true);
 assert.deepEqual([s.coordinate.lat,s.coordinate.lon],[33.23135,35.62398]);assert.equal(s.coordinate.purpose,'site_reference_not_entrance');assert.equal(new URL(s.coordinate.source).hostname,'www.openstreetmap.org');assert.match(s.coordinate.evidence,/לא נפתח מסביבת העבודה/);assert.match(s.coordinate.identityEvidence,/לא שער הכניסה ולא מגרש החניה/);assert.match(s.coordinate.identityEvidence,/אין אימות כניסה, חניה או מסלול/);
 const field=read('public/field/field.json').places.find(p=>p.id==='w1564746251');assert.deepEqual([field.lat,field.lon],[33.23135,35.62398],'the reference point is the one already stored in the game field layer');
 assert.match(s.practicalNotice.text,/לא שער הכניסה ולא מגרש החניה/);assert.match(s.practicalNotice.text,/נקרא ב־13\.12\.2026/);assert.match(s.practicalNotice.text,/כניסת כלבים אסורה/);assert.match(s.practicalNotice.text,/הרחצה במים והקפיצה לתוכם אסורות בהחלט/);assert.match(s.practicalNotice.text,/״7\.22״/);assert.ok(!/\d{1,2}:\d{2}|04-|6950064|3639|₪|@/.test(s.practicalNotice.text),'no hours, prices, phone numbers or e-mail');
 assert.equal(f.review.method,'manual_read_of_extracted_official_pdf_text');assert.deepEqual(f.review.pages,[1,2]);assert.equal(f.items.filter(x=>x.kind==='fact').length,5);assert.equal(f.items.filter(x=>x.kind==='tip').length,1);assert.deepEqual(f.stations.map(x=>x.he),['בריכת השכשוך','מאגר הטאפליין','מצפור נחל שניר']);assert.deepEqual(f.stations.map(x=>x.page),[2,2,2]);assert.deepEqual(f.questions.map(q=>q.level),[1,2,3]);
 assert.deepEqual(f.items.map(x=>x.page),[1,1,1,1,2,2]);for(const x of f.items){assert.equal(x.reviewStatus,'source_passage_checked');assert.ok(x.quote);assert.match(x.he,/^לפי העלון/);}
 for(const q of f.questions){assert.equal(q.reviewStatus,'answer_source_checked');assert.ok(q.expected.length>0);for(const i of q.evidenceItems)assert.ok(q.refs.includes(f.items[i].page));}
 const text=JSON.stringify(f);assert.match(f.items[0].he,/נהר אל־חצבני/);assert.match(f.items[0].he,/אורכו כ־60 ק״מ/);assert.match(f.items[0].he,/640 קמ״ר/);assert.match(f.items[0].he,/כ־30 מיליון מ״ק/);assert.match(f.items[1].he,/עין אל־ווזאני, ברום של 280 מטרים/);assert.match(f.items[1].he,/כ־40–50 מיליון מ״ק/);assert.match(f.items[1].he,/1,600 מטרים/);assert.match(f.items[1].he,/2\.2%/);assert.match(f.items[2].he,/130 מיליון מ״ק/);assert.match(f.items[2].he,/כרבע ממי הירדן/);assert.match(f.items[2].he,/פי 400/);assert.match(f.items[2].he,/שדה נחמיה/);assert.match(f.items[3].he,/הדולב והערבה/);assert.match(f.items[3].he,/החלביב היווני/);assert.match(f.items[3].he,/11\.5 מטרים/);assert.match(f.items[3].he,/הלוטרה/);assert.match(f.items[4].he,/150,000 שנה/);assert.match(f.items[4].he,/מטולה \(1896\)/);assert.match(f.items[4].he,/תל חי \(1918\)/);assert.match(f.items[4].he,/תחנה הידרואלקטרית/);assert.match(f.items[5].he,/חמישה מסלולי טיול/);assert.match(f.items[5].he,/17 מעלות/);assert.match(f.items[5].he,/22 מעלות/);
 assert.ok(!/1922|1923|1924|1967|1978|2000|ניוקומב|המנדט|קו אווירי|שלומית|שולמית|שפרירית|קיקיון|גן הצפון|\d{1,2}:\d{2}|04-|6950064|3639|@/.test(text),'the mandate border paragraph (its date differs from the course), the straight-line length, the fern spelled two ways, hours and phone numbers are not published');
 assert.equal(docs.get(id).ln,undefined,'the game has no exam place for Nahal Snir');
 const places=read('public/rtg/places.json').places;assert.equal(places.length,50);assert.ok(!places.some(p=>p.docs.some(d=>d.id===id)),'the sheet is not shown under another place of the map');
 assert.ok(!docs.get('428cbb96965b').gs,'the children booklet is not a source of the sheet');
 for(const other of ['tel-dan','horshat-tal','banias'])assert.ok(!data.sites.find(x=>x.id===other).sources.some(x=>x.id===id),'Nahal Snir stays a separate place');
 const r=data.coverage.regions.find(x=>x.id==='upper_galilee');assert.deepEqual([r.groups,r.sourceCheckedCoordinates,r.selectedPassagesChecked,r.fullyAuditedContent],[6,6,6,0]);
});
