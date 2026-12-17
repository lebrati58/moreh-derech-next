// Local orthographic surface, with elevation from Mapzen Terrarium (Web Mercator).
// Project triangles on canvas so the field viewer also works without WebGL.
export function render(host,center){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),18000);
  let disposed=false;
  const z=12, side=256*2**z, lat=center.lat*Math.PI/180;
  const cx=Math.round((180+center.lng)/360*side), cy=Math.round((1-Math.asinh(Math.tan(lat))/Math.PI)*side/2);
  const step=40075016.69*Math.cos(lat)/side;
  const radius=80;
  const raster=document.createElement('canvas');
  raster.width=raster.height=radius*2+1;
  const ctx=raster.getContext('2d',{willReadFrequently:true});
  async function tile(x,y){
    const url='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/'+z+'/'+x+'/'+y+'.png';
    const res=await fetch(url,{signal:controller.signal,referrerPolicy:'no-referrer'});
    if(!res.ok)throw Error('DEM');
    const im=await createImageBitmap(await res.blob(),{colorSpaceConversion:'none'});
    ctx.drawImage(im,256*x-cx+radius,256*y-cy+radius); im.close();
  }
  const jobs=[];
  for(let i=Math.floor((cx-radius)/256);i<=Math.floor((cx+radius)/256);i++){
    for(let j=Math.floor((cy-radius)/256);j<=Math.floor((cy+radius)/256);j++)jobs.push(tile(i,j));
  }
  Promise.all(jobs).then(()=>{
    if(disposed)return;
    const pixels=ctx.getImageData(0,0,raster.width,raster.width).data;
    function height(x,y){
      const i=4*(y*raster.width+x);
      if(!pixels[i+3])throw Error('Missing DEM');
      return pixels[i]*256+pixels[i+1]+pixels[i+2]/256-32768;
    }
    const vals=[];
    for(let y=0;y<=radius*2;y+=2)for(let x=0;x<=radius*2;x+=2)vals.push(height(x,y));
    const lo=Math.min(...vals),hi=Math.max(...vals), span=Math.max(1,hi-lo);
    const exaggeration=Math.max(1,Math.min(4,Math.floor(step*radius*.95/span)));
    host.innerHTML='<small dir="ltr">'+center.lat.toFixed(4)+'° N · '+center.lng.toFixed(4)+'° E</small>'+
      '<canvas width="780" height="540" aria-label="דגם גובה תלת ממדי סביב מרכז המפה"></canvas>'+
      '<p>גובה במרכז כ־<bdi>'+Math.round(height(radius,radius))+'</bdi> מ׳ · רוחב השטח '+(radius*2*step/1000).toFixed(1)+' ק״מ</p>'+
      '<small>טווח גבהים <bdi>'+Math.round(lo)+' – '+Math.round(hi)+'</bdi> מ׳ · הגזמה אנכית ×'+exaggeration+' · צבע לפי גובה</small>'+
      '<label style="display:flex;align-items:center;gap:12px">סיבוב<input dir="ltr" type="range" min="0" max="360" value="32"><output>32°</output></label>'+
      '<div class="row"><button data-do="tools">חזרה לכלים</button><a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener noreferrer">Mapzen Terrain Tiles · מקורות</a></div>';
    const c=host.querySelector('canvas').getContext('2d'), input=host.querySelector('input');
    function draw(){
      const a=+input.value*Math.PI/180, ca=Math.cos(a), sa=Math.sin(a);
      const scale=Math.min(3.1,480/(radius*2*1.414*.53+span*exaggeration/step*.85));
      const pts=vals.map((v,i)=>{
        const x=(i%(radius+1))*2-radius, y=Math.floor(i/(radius+1))*2-radius;
        const d=sa*x+ca*y;
        return [390+scale*(ca*x-sa*y),270+scale*(d*.53-(v-(hi+lo)/2)*exaggeration/step*.85),d,v];
      });
      const cells=[];
      for(let y=0;y<radius;y++)for(let x=0;x<radius;x++)cells.push(y*(radius+1)+x);
      cells.sort((i,j)=>pts[i][2]-pts[j][2]);
      c.clearRect(0,0,780,540);c.lineWidth=1.15;c.lineJoin='round';
      function triangle(p,q,r){
        const tone=(p[3]-lo)/span;
        const shade=Math.max(-20,Math.min(19,(q[3]+r[3]-2*p[3])*25/step));
        c.fillStyle=c.strokeStyle='hsl('+(180-149*tone)+' 38% '+(34+tone*42+shade)+'%)';
        c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.lineTo(r[0],r[1]);c.closePath();c.fill();c.stroke();
      }
      for(const i of cells){
        const j=i+radius+1;
        triangle(pts[i],pts[i+1],pts[j]);triangle(pts[i+1],pts[j+1],pts[j]);
      }
      const mid=pts[(pts.length-1)/2];
      c.beginPath();c.arc(mid[0],mid[1],7,0,2*Math.PI);c.fillStyle='#ff643b';c.fill();c.strokeStyle='white';c.lineWidth=3;c.stroke();
      c.fillStyle='white';c.font='bold 25px sans-serif';c.textAlign='center';
      c.fillText('N',390+sa*(radius*scale+22),270-ca*(radius*scale*.53+20)-(pts[radius/2][3]-(hi+lo)/2)*exaggeration/step*.85*scale);
      host.querySelector('output').textContent=input.value+'°';
    }
    let frame;
    input.oninput=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);};draw();
  }).catch(()=>{
    if(!disposed)host.innerHTML='<p>נתוני הגובה לא זמינים כרגע. נדרש חיבור לרשת.</p><button data-do="tools">חזרה</button>';
  }).finally(()=>clearTimeout(timeout));
  return ()=>{disposed=true;clearTimeout(timeout);controller.abort();};
}
