// Mamshit & Shivta. Educational volumes in metres. +x east, +z south.
// Only the site and Shivta's two end churches have geodetic anchors.
// Other positions use the visitor plans. Infill depicts density, not individual finds.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {box, archWall} from '../jerusalem3d/models.js';
import {stone, flat} from '../jerusalem3d/materials.js';

function batch(group) {
  const bins=new Map(), result=new T.Group();
  group.updateMatrixWorld(true);
  group.traverse(o=>{
    if(!o.isMesh)return;
    const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;
    g.applyMatrix4(o.matrixWorld);
    if(!bins.has(o.material))bins.set(o.material,[]);
    bins.get(o.material).push(g);
  });
  for(const [mat,gs] of bins){
    result.add(new T.Mesh(mergeGeometries(gs),mat));
    gs.forEach(g=>g.dispose());
  }
  return result;
}
export function buildNegev(sh,period,point,ground) {
  const [x,z]=point(sh.at), g=new T.Group(), ruin=period===2, p=sh.part;
  const wall=stone('ashlar',{tint:'#f4d7b2'}), trim=stone('limestone'), floor=stone('paving');
  const earth=flat('#c59463'), sand=flat('#dcb887'), tile=flat('#a44e2d'), dark=flat('#422a1f'), water=flat('#498486'), sides=[-1,1];
  let seed=137;
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function put(o,a,h,b,r=0){o.position.set(a,h,b);o.rotation.y=r;g.add(o);return o}
  function B(a,h,b,w,H,d,m=wall,r=0){return put(box(w,H,d,m),a,h+H/2,b,r)}
  function C(a,h,b,r,H,m=trim,rt=r){return put(new T.Mesh(new T.CylinderGeometry(rt,r,H,16),m),a,h+H/2,b)}
  function arch(a,b,w,h,span,rot=0,y=0){put(archWall(w,h,span,.8,wall,.35),a,y,b,rot)}
  function col(a,b,h,y=.22){
    B(a,y,b,.95,.3,.95,trim);C(a,y+.3,b,.36,h-.5,trim,.3);B(a,y+h-.2,b,.91,.21,.91,trim)
  }
  function line(a,b,w,d,H,y=.14){
    if(!ruin){B(a,y,b,w,H,d);return}
    const n=Math.ceil(Math.max(w,d)/3);
    for(let i=0;i<n;i++){
      const f=(i+.5)/n-.5;
      B(a+(w>d?f*w:0),y,b+(d>=w?f*d:0),w>d?w/n:w,.42+rand()*Math.min(H*.65,2.6),d>=w?d/n:d);
    }
  }
  function room(a,b,w,d,h,top=true){
    B(a,0,b,w,.16,d,floor);
    for(const s of sides){
      line(a+s*(w-.62)/2,b,.62,d,h);
      line(a+s*(w+1.55)/4,b+d/2-.32,(w-1.55)/2,.64,h);
    }
    line(a,b-d/2+.31,w,.62,h);
    if(ruin)return;
    B(a,2.3,b+d/2-.31,1.6,h-2.15,.64);
    B(a,2.26,b+d/2,2.18,.3,.36,trim);
    B(a,.16,b+d/2-.59,1.56,2.14,.08,dark);
    if(top)B(a,h-.32,b,w-.85,.25,d-.83,rand()>.5?earth:sand);
    for(const s of sides)if(w>5)B(a+s*w*.3,1.9,b+d/2,.64,.68,.05,dark);
  }
  function well(a,b){C(a,.14,b,1.15,.52,trim);C(a,.67,b,.82,.04,dark)}
  function tower(a,b,w,h){
    room(a,b,w,w,ruin?5:h);
    if(ruin){B(a,.16,b-w/2+.36,w,h*.53,.8);B(a-w/2+.35,.16,b,.7,h*.52,w);arch(a,b,w-1,2.25,w-2);return}
    for(let j=1;j<h/3.7;j++){
      B(a,3.55*j,b,w+.25,.22,w+.25,trim);
      for(const s of sides)for(const k of sides){
        B(a+k*w*.23,j*3.55+1.22,b+s*w/2,.66,1.15,.08,dark);
        B(a+s*w/2,j*3.55+1.22,b+k*w*.23,.08,1.15,.66,dark);
      }
    }
  }
  function font(a,b){
    B(a,.25,b,4,.4,4,trim);
    for(const s of sides){B(a+s*1.22,.65,b,1.12,.55,3.5);B(a,.65,b+s*1.2,1.3,.55,1.12)}
    B(a,.66,b,3,.05,.82,dark);B(a,.67,b,.82,.05,3,dark);
  }
  function church(){
    const small=p==='central', W=small?16:23, D=small?11:16, east=W/2, west=-east;
    const atr=small?0:p==='north'?19:12, h=small?5:6.6, n=small?4:6;
    B(0,0,0,W,.26,D,floor);B(0,.26,0,W-.55,.05,D*.42,trim);
    for(const s of sides){
      line(0,s*(D/2-.33),W,.72,h,.25);
      for(let i=0;i<n;i++){
        const a=west+2+i*(W-4)/(n-1);
        col(a,s*D*.224,ruin && (i+(s+1))%4===0?1+rand()*2:h-.4,.31);
        if(!ruin)B(a,h+1.25,s*D*.225,1.12,1.5,.42,dark);
      }
      if(!ruin){
        B(0,h-.1,s*D*.224,W,3.6,.32);
        B(0,h+.48,s*D*.38,W+.65,.32,D*.323,tile).rotation.x=s*.23;
        B(0,h+4.25,s*D*.122,W+.66,.32,D*.27,tile).rotation.x=s*.36;
      }
    }
    for(const k of [-1,0,1]){
      const a=k*D/3, r=D/6-.32, high=ruin?(p==='south'?6.4:p==='north'?8:2.4):h+.05;
      if(!ruin)arch(west,a,D/3,2.65,2.15,Math.PI/2,.25);
      else for(const s of sides)B(west,.25,a+s*1.62,.74,1.4,.72);
      if(k && (p==='nilus'||p==='martyrs'||p==='elusaB')){room(east+1.9,a,4,D/3,h);continue}
      C(east,.01,a,r+.33,.26,floor);
      for(let i=0;i<14;i++){
        const t=(i+.5)*Math.PI/14-Math.PI/2;
        B(east+r*Math.cos(t),.22,a+r*Math.sin(t),.69,high-(ruin?rand()*.62:0),r*.235,wall,-t);
      }
      if(!ruin)C(east,h+.22,a,r+.44,1.15,tile,.04);
    }
    if(!ruin)for(const end of [west,east]){
      B(end,4.25,0,.75,h-4,D);B(end,h,0,.8,3.55,D*.45);
      for(let i=0;i<7;i++)B(end,h+3.55+i*.18,0,.8,.19,D*.46*(7-i)/7);
    }
    if(atr){
      B(west-atr/2,0,0,atr,.23,D+1,floor);
      for(const s of sides){
        line(west-atr/2,s*D/2,atr,.62,3.8,.23);
        for(let i=0;i<4;i++)col(west-1.6-i*(atr-3)/3,s*(D/2-2),ruin?.7+rand()*2.8:3.6);
        if(!ruin)B(west-atr/2,3.86,s*(D/2-1),atr,.28,2.95,sand);
      }
      if(p==='nilus'||p==='martyrs')well(west-atr/2,0);
      if(p==='north'){room(west-atr/2,-11,atr,6,7);room(west-atr/2,11,atr,6,6)}
      if(p==='martyrs'){
        for(let i=0;i<6;i++)B(west-atr-.31-i*.59,-.01,0,.6,.28-i*.043,7,trim)
      }
    }
    if(['south','north','martyrs'].includes(p)){
      const f=p==='south'?-1:1;
      B(0,.01,f*11.3,11,.24,6.4,floor);line(0,f*14.3,11,.55,3.4,.25);
      for(const s of sides)line(s*5.25,f*11.3,.55,6,3,.25);
      font(0,f*11.3);
      if(p==='martyrs'){B(3.4,.25,11.4,1.62,.8,1.62,trim);B(3.4,1.05,11.4,1.1,.02,1.1,dark)}
    }
  }
  function pool(a,b,w,d){
    B(a,0,b,w,.16,d,floor);
    B(a,.17,b,w-1,ruin?.03:.76,d-1,ruin?earth:water);
    for(const s of sides){
      B(a+s*w/2,0,b,.88,1.14,d+.8);B(a,0,b+s*d/2,w,1.14,.88);
    }
    for(let i=0;i<6;i++)B(a-w/2+1+i*.6,.15,b, .62,1-i*.15,3,trim);
  }
  switch(p){
    case 'south':case 'north':case 'central':case 'nilus':case 'martyrs':church();break;
    case 'gate':
      for(const s of sides){
        tower(7*s,0,8,10);line(s*19,0,16,1.7,5);
      }
      if(!ruin)arch(0,0,6.5,3.1,4.4);
      B(0,0,0,5.45,.11,19,floor);break;
    case 'tower':tower(0,0,11,11.2);break;
    case 'governor':tower(4,0,9,11.8);room(-5,-1,9,12,4.5);break;
    case 'pool':pool(0,0,10,18);break;
    case 'pools':pool(-8,4,14,20);pool(8,-3,15,21);break;
    case 'bath':
      for(let i=-1;i<=1;i++){
        room(i*6,0,6,10,4.5);
        if(!ruin)put(new T.Mesh(new T.SphereGeometry(2.86,18,10,0,Math.PI*2,0,Math.PI/2),sand),i*6,4.1,0);
      }break;
    case 'street':
      B(0,0,0,6,.12,46,floor);
      for(let j=-4;j<=4;j++)for(const s of sides){
        const k=g.children.length;room(0,0,5,7,3.7);
        for(const o of g.children.slice(k)){o.position.applyAxisAngle(new T.Vector3(0,1,0),-s*Math.PI/2);o.position.x+=s*6.44;o.position.z+=j*5.1;o.rotation.y-=s*Math.PI/2;}
        if(!ruin)B(s*2.45,2.58,j*5.1,1.7,.12,4.73,j%2?tile:sand).rotation.z=s*.29;
      }break;
    case 'fort':
      if(ruin){room(0,0,18,13,4);B(0,0,-5,18,5,3);B(0,5,-5,18.5,.3,3.5,trim)}
      else{for(const s of sides){room(s*10,0,7,24,6);room(0,s*9,13,6,5)}tower(-9,-8,8,10)}
      break;
    case 'nabatu':case 'villa':case 'stable':{
      const w=p==='nabatu'?38:p==='villa'?27:20,d=w*.84;
      B(0,0,0,w,.1,d,floor);
      for(const s of sides){
        for(let i=-1;i<=1;i++)room(s*(w/2-3.15),i*d/3,6.22,d/3-.05,i===1?4.3:ruin?3.8:6.9);
        room(s*(w/4-2.3),d/2-2.48,w/2-8.08,5,3.8);
      }
      room(0,-d/2+3,w-12.6,6,p==='villa'?7:4.2);
      well(-1,1);
      if(p!=='villa')for(let i=0;i<(p==='nabatu'?8:3);i++)for(const k of sides)
        B((i-(p==='nabatu'?3.5:1))*1.65,.21,k*(d/2-6.55),1.4,.68,.73,trim);
      break;
    }
    case 'mosque':B(0,0,0,12,.2,10,floor);for(const s of sides){line(s*6,0,.7,10,2);line(0,s*5,12,.75,2);for(let j=-1;j<=1;j++)col(j*3,s*1.85,1.1+rand())}break;
    case 'square':B(0,0,0,36,.12,29,floor);room(0,-12,22,6,4);for(const s of sides)B(s*11,0,0,.96,.7,16);break;
    case 'press':pool(0,0,14,12);B(0,.94,0,13.4,.17,11.3,trim);for(let j=-2;j<=2;j++)B(j*3,1,-4,.36,.85,3);for(const s of sides)pool(3*s,8,3,3);break;
    case 'vaults':B(0,0,0,9,.2,14,floor);for(let i=-2;i<=2;i++)arch(0,i*3,9,1.6,7);for(let i=0;i<6;i++)B(0,5.46,-6+i,9,.26,.97,trim);break;
    case 'elusaTheatre': {
      // Stage on the urban side. Segmented cavea with radial stairs.
      const tiers=ruin?5:13;
      for(let j=0;j<tiers;j++){
        const radius=10+j*1.36, H=(j+1)*(ruin?.17:.63);
        for(let i=0;i<44;i++){
          if(ruin && (i+j*2)%11===0)continue;
          const t=Math.PI*(i+.5)/44;
          B(radius*Math.cos(t),0,radius*Math.sin(t),1.44,H,radius*.073,i%9===4?earth:trim,-t);
        }
      }
      B(0,0,-3,45,ruin?.32:1.3,7,floor);
      if(ruin)line(0,-7,46,1.45,1.6);
      else {
        for(let j=-5;j<=5;j++){
          arch(j*4.1,-7,4.1,4.25,2.76,0,1.28);
          col(j*4.1,-5.75,6.2,1.3);
        }
        B(0,7.27,-7,46,1.25,3.6,trim);
        for(const s of sides)room(s*24,-3,5,10,9);
      }
      break;
    }
    case 'elusaWay':{
      B(0,0,0,135,.12,15,floor);
      for(const s of sides){
        for(let j=-16;j<=16;j++)col(4*j,s*4.4,ruin?.37+rand():4.4,.12);
        line(0,s*8,132,.55,4.5);
        if(!ruin)B(0,4.52,s*6.25,132,.36,4.85,sand);
      }break;
    }
    case 'elusaCourt':{
      B(0,0,0,60,.12,60,floor);
      for(const s of sides){
        for(let i=-4;i<=4;i++){
          col(i*4.22,s*18,ruin?.36+rand():4.8,.12);
          col(s*19,i*4,ruin?.36+rand():4.8,.12);
        }
        for(let j=-3;j<=3;j++){
          room(j*8.5,s*26.5,8.42,7,5.65);
          room(s*27,j*6.4,6,6.32,5.65);
        }
        if(!ruin){B(0,4.92,s*20.6,49,.33,5.8,sand);B(s*21.7,4.92,0,6,.33,35.5,sand)}
      }
      break;
    }
    case 'elusaA':case 'elusaB':{
      church();
      const q=p==='elusaA'?18:21;
      g.scale.set((p==='elusaA'?40:41)/38,1,q/17);break;
    }
    case 'elusaBath':{
      B(0,0,0,53,.14,46,floor);
      for(let i=-2;i<=2;i++){
        room(i*10.5,-15,10.4,15,i%2?7:6);
        if(!ruin && Math.abs(i)<2)put(new T.Mesh(new T.SphereGeometry(4.8,18,8,0,Math.PI*2,0,Math.PI/2),sand),i*10.5,i%2?7:6,-15);
        for(const s of sides)col(i*4.2,7+s*9,ruin?.64:4);
      }
      for(const s of sides){
        for(let j=-1;j<=1;j++){
          room(20*s,7+j*10,12.8,9.9,4.95);
          col(10*s,7+j*4.5,ruin?.72:4);
        }
        if(!ruin){B(s*11.8,4.2,7,4,.35,19,sand);B(0,4.2,7+s*11,27.5,.35,4,sand)}
      }
      line(0,22,27,.8,3.5);break;
    }
    case 'elusaWell':
      C(0,0,0,5,.24,floor);C(0,.23,0,2,ruin?.35:1,trim);C(0,ruin?.59:1.24,0,1.52,.04,dark);
      if(!ruin){for(const s of sides)B(s*2,0,0,.45,4,.45);B(0,4,0,5,.35,.5,dark)}
      break;
    case 'infill':
      for(const [u,v,n,d,rot] of sh.blocks){
        const r=rot*Math.PI/180;
        for(let a=0;a<n;a++)for(let b=0;b<d;b++){
          if((a%3===1&&b%3===1)||rand()<.09)continue;
          const X=(a-(n-1)/2)*8.6,Z=(b-(d-1)/2)*8.1;
          const A=u+X*Math.cos(r)-Z*Math.sin(r),D=v+Z*Math.cos(r)+X*Math.sin(r);
          if(sh.exclude?.some(box=>A+x>=box.min.x && A+x<=box.max.x && D+z>=box.min.z && D+z<=box.max.z))continue;
          const h=ruin?.45+rand()*1.3:3+rand()*2.7;
          const putLocal=(i,y,j,w,H,l,m)=>B(A+i*Math.cos(r)-j*Math.sin(r),y,D+j*Math.cos(r)+i*Math.sin(r),w,H,l,m,-r);
          if(!ruin){
            putLocal(0,0,0,8.35,h,7.8,wall);
            putLocal(0,h,0,8.45,.24,7.9,rand()<.5?earth:sand);
            putLocal(0,0,3.92,1.3,2.15,.07,dark);
          }
          for(const s of sides){
            putLocal(s*3.92,ruin?0:h,0,.51,ruin?h:.51,7.8,wall);
            putLocal(0,ruin?0:h,s*3.7,7.7,ruin?h*.77:.51,.43,wall);
          }
        }
      }break;
    default:throw Error(p);
  }
  const out=batch(g);out.rotation.y=-sh.bearing*Math.PI/180;out.position.set(x,ground(x,z),z);
  return [out,[x,new T.Box3().setFromObject(out).max.y+2,z]];
}
