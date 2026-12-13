// Angular anchors belong to one panorama image, not a geographic building centroid.
export const wrap = x => ((x + 180) % 360 + 360) % 360 - 180;
const rad = Math.PI / 180;
export function distance(a,b){const x=(a.lon-b.lon)*Math.cos((a.lat+b.lat)*rad/2),y=a.lat-b.lat;return Math.hypot(x,y)*111320;}
export function bearing(a,b){const d=(b.lon-a.lon)*rad,p=a.lat*rad,q=b.lat*rad;return (Math.atan2(Math.sin(d)*Math.cos(q),Math.cos(p)*Math.sin(q)-Math.sin(p)*Math.cos(q)*Math.cos(d))/rad+360)%360;}
export function project(anchor,pov,zoom,width,height){
  const d=wrap(anchor.heading-pov.heading)*rad,p=anchor.pitch*rad,t=pov.pitch*rad;
  const x=Math.cos(p)*Math.sin(d),y=Math.sin(p)*Math.cos(t)-Math.cos(p)*Math.cos(d)*Math.sin(t),z=Math.sin(p)*Math.sin(t)+Math.cos(p)*Math.cos(d)*Math.cos(t);
  if(z<=0.00001)return null;
  const fov=Math.min(175,180/2**Math.max(1,zoom)),f=width/(2*Math.tan(fov*rad/2));
  const out={x:width/2+f*x/z,y:height/2-f*y/z};
  return out.x>=0&&out.x<=width&&out.y>=0&&out.y<=height?out:null;
}
export function validAnchor(a,meta,targetIds){return !!a&&a.panoId===meta.panoId&&a.imageDate===meta.imageDate&&targetIds.includes(a.targetId)&&Number.isFinite(a.heading)&&Number.isFinite(a.pitch)&&a.pitch>=-90&&a.pitch<=90&&Number.isFinite(a.lat)&&Number.isFinite(a.lon)&&distance(a,meta)<2;}
export function anchorsFor(records,meta,ids){return records.filter(a=>validAnchor(a,meta,ids));}
export function replaceAnchor(records,anchor){return records.filter(a=>a.panoId!==anchor.panoId||a.targetId!==anchor.targetId).concat(anchor);}
