# Recalculate city-to-site driving estimates; run python tools/exam-city-drive.py then node tools/exam-practical.mjs.
import json,pathlib,urllib.request,urllib.parse,math,concurrent.futures
R=pathlib.Path(__file__).resolve().parent.parent;cache=json.loads((R/'content/exam/geo-cache.json').read_text());reg=json.loads((R/'public/exam/regions.json').read_text());pr=json.loads((R/'content/exam/practical.json').read_text())
# Explicit regional urban hubs; no claim of an exhaustive population ranking.
names=['תל אביב-יפו','חיפה','נתניה','ירושלים','באר שבע','עפולה','נהריה','טבריה']
cities=[dict(cache['wiki:he:'+n],he=n) for n in names]
def dist(a,b):return ((a['lat']-b['lat'])**2+((a['lon']-b['lon'])*math.cos(math.radians(a['lat'])))**2)**.5
def fetch(r):
 d=json.loads((R/'public/exam'/r['file']).read_text());ss=d['sites'];pts=cities+ss;coords=';'.join(str(p['lon'])+','+str(p['lat']) for p in pts)
 u='https://router.project-osrm.org/table/v1/driving/'+coords+'?sources='+ ';'.join(map(str,range(len(cities))))+'&destinations='+';'.join(map(str,range(len(cities),len(pts))))+'&annotations=duration,distance'
 try:
  j=json.load(urllib.request.urlopen(u,timeout=55));assert j['code']=='Ok',j
  out={}
  for i,s in enumerate(ss):
   # Closest regional urban hub by computed driving time, not straight-line distance.
   options=[(j['durations'][k][i],k) for k in range(len(cities)) if j['durations'][k][i] is not None]
   if not options:continue
   sec,k=min(options);c=cities[k];km=round(j['distances'][k][i]/1000,1);mins=max(1,round(sec/60));rounded=max(5,round(mins/5)*5)
   url='https://www.google.com/maps/dir/?api=1&origin='+str(c['lat'])+','+str(c['lon'])+'&destination='+str(s['lat'])+','+str(s['lon'])+'&travelmode=driving'
   # Map coordinates are site reference points, not surveyed vehicle entrances.
   out[s['id']]={'he':f"מ{c['he']}: כ־{rounded} דקות ברכב, {km:g} ק״מ. אומדן ללא פקקים; מנקודת הייחוס בעיר לנקודת האתר במפה, לא בהכרח לכניסת הרכב.",'city':c['he'],'cityLat':c['lat'],'cityLon':c['lon'],'cityCoordinateSource':c['url'],'minutes':mins,'displayMinutes':rounded,'km':km,'method':'OSRM driving; fastest among listed regional urban hubs','traffic':False,'checkedAt':'2026-11-29','routeUrl':url,'src':'practical_driving'}
  return r['id'],out,None
 except Exception as e:return r['id'],{},str(e)
res=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
 for r,ss,err in ex.map(fetch,[r for r in reg['regions'] if r.get('file')]):
  res.append({'region':r,'sites':len(ss),'error':err})
  for id,v in ss.items():pr['sites'].setdefault(id,{}).setdefault('logistics2',{})['cityDrive']=v
pr['sources']['practical_driving']={'title':'זמן נסיעה בכבישים — OSRM / OpenStreetMap','url':'https://project-osrm.org/','kind':'routing','publisher':'OSRM / OpenStreetMap','checkedAt':'2026-11-29'}
pr['drivingPolicy']={'he':'עיר מרכזית קרובה: המסלול הקצר בזמן מבין מרכזי הערים ברשימה המפורשת; לא דירוג אוכלוסייה ולא חיפוש של כל הערים בישראל. ללא פקקים; נקודות ייחוס במפה ולא כניסות רכב מדודות.','cities':cities,'results':res}
(R/'content/exam/practical.json').write_text(json.dumps(pr,ensure_ascii=False,indent=2)+'\n');print(json.dumps(res,ensure_ascii=False))
