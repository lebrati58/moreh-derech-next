// Avdat · évocation pédagogique. Les mesures de construction sont schématiques.
// Origine de chaque groupe sur le repère OSM indiqué dans site.json. Le relief
// suit la grille Skadi. On échantillonne les soubassements pour épouser la pente.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { box, archWall } from '../../jerusalem3d/models.js';
import { stone, flat, wood } from '../../jerusalem3d/materials.js';

// Regrouper les volumes par matériau pour limiter les appels GPU sur mobile.
function compact(g) {
  const batches = new Map();
  g.updateMatrixWorld(true);
  g.traverse(o => {
    if (!o.isMesh) return;
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    geo.applyMatrix4(o.matrixWorld);
    if (!batches.has(o.material)) batches.set(o.material, []);
    batches.get(o.material).push(geo);
  });
  const out = new T.Group();
  for (const [mat, geos] of batches) {
    out.add(new T.Mesh(mergeGeometries(geos), mat));
    geos.forEach(geo => geo.dispose());
  }
  return out;
}

export function buildAvdat(sh, period, point, ground) {
  const at = point(sh.at);
  if (!at) return null;
  const [x,z] = at, yaw = -sh.bearing * Math.PI/180;
  const y = ground(x,z);
  const floor = (u,v) => ground(x + u*Math.cos(yaw) + v*Math.sin(yaw),z - u*Math.sin(yaw) + v*Math.cos(yaw)) - y;
  const g = new T.Group(), wall = stone('ashlar',{tint:'#ffdfb7'});
  const white = stone('limestone'), paving = stone('paving'), roof = flat('#ad5535');
  const dark = flat('#432a21'), clay = flat('#c79262'), sand = flat('#c9ac7e');
  const ruin = period === 4 || (period === 3 && ['camp','settlement','farm'].includes(sh.part));
  const signs = [-1,1];
  function block(u,h,v,w,H,d,mat=wall) {
    const o = box(w,H,d,mat,u,h,v); g.add(o); return o;
  }
  function cyl(u,h,v,r,H,mat=white,r2=r) {
    const o = new T.Mesh(new T.CylinderGeometry(r2,r,H,16),mat);
    o.position.set(u,h+H/2,v); g.add(o); return o;
  }
  function arch(u,h,v,w,span,rise,rot=0) {
    const o = archWall(w,rise,span,.65,wall,.35);
    o.position.set(u,h,v); o.rotation.y=rot; g.add(o);
  }
  function pad(u,v,w,d,mat=paving) {
    const ys = [floor(u,v)];
    for (const a of signs) for (const b of signs) ys.push(floor(u+a*w/2,v+b*d/2));
    const top = Math.max(...ys)+.16, low = Math.min(...ys)-.5;
    block(u,low,v,w,top-low,d,wall);
    block(u,top,v,w,.12,d,mat);
    return top+.12;
  }
  function pillar(u,h,v,H,r) {
    block(u,h,v,2.9*r,.32,2.9*r,white);
    cyl(u,h+.32,v,r,H-.6,white,.85*r);
    block(u,h+H-.28,v,2.8*r,.28,2.8*r,white);
  }
  function house(u,v,w,d,H,seed) {
    const h=pad(u,v,w,d), high=ruin ? .55+(seed%4)*.28 : H;
    for (const s of signs) {
      block(u+s*(w/2-.3),h,v,.6,high,d);
      block(u+s*(w/4+.42),h,v+d/2-.3,w/2-.85,high,.6);
    }
    block(u,h,v-d/2+.3,w,high,.6);
    if (ruin) return;
    block(u,h+2.1,v+d/2-.3,1.75,H-2.1,.6);
    block(u,h,v+d/2-.6,1.7,2.1,.12,wood());
    block(u,h+H-.48,v,w-.8,.26,d-.75,sand);
    for (const s of signs) block(u+s*w*.31,h+1.9,v+d/2,.7,.8,.06,dark);
  }
  function press(u,v) {
    const h=pad(u,v,13,11);
    block(u,h,v-1.3,12,.96,7.7,wall);
    block(u,h+.96,v-1.3,11.8,.08,7.5,white);
    for (let i=-2;i<=2;i++) block(u+i*2.8,h+1,v-4,.36,1.1,2.2);
    block(u,h+1,v-5,11.5,1.1,.35);
    for (const s of signs) {
      block(u+s*5.8,h+1,v,.34,.38,5.2);
      const b=u+s*2.7;
      block(b,h+.02,v+3.95,3.4,.05,2.3,dark);
      for (const side of signs) {
        block(b+side*1.75,h,v+3.95,.28,.74,2.6,white);
        block(b,h,v+3.95+side*1.16,3.5,.74,.28,white);
      }
      block(b,h+1,v+2.23,.32,.06,1.1,clay);
    }
  }
  // Local scale cue: a colonnaded courtyard and a run of paving stones.
  function court(u,v,w,d) {
    const a=pad(u,v,w,d);
    for(const s of signs){
      block(u,a,v+s*d/2,w,ruin ? .58 : 3.4,.55);
      for(let j=0;j<4;j++)pillar(u+(j-1.5)*w/4,a,v+s*(d/2-2.35),
        ruin? .9+(j%3)*.87:3.35,.23);
      if(!ruin) block(u,a+3.32,v+s*(d/2-1.17),w,.35,2.95,wall);
    }
    for(let j=0;j<3;j++)block(u-w/2-.32*j,a-.13*j,v,.88,.18,3.8,white);
  }
  function church(L,W) {
    court(-L/2-7.65,0,15,W+1);
    const h=pad(0,0,L+1,W+1);
    const end=L/2-.3, H=ruin?1.2:6.2;
    for (const s of signs) {
      block(0,h,s*W/2,L,H,.58,wall);
      if (!ruin) {
        block(0,h+.72,s*W/2,L,.23,.89,white);
        block(0,h+5.8,s*W/2,L,.24,.88,white);
        for(let j=-2;j<=2;j++){
          const u=j*(L-3)/5;
          block(u,h+3.28,s*(W/2+.31),.8,1.48,.09,dark);
          block(u,h+4.76,s*(W/2+.33),1.22,.19,.25,white);
          block(u,h+3.17,s*(W/2+.33),1.16,.17,.25,white);
        }
      }
      block(-end,h,s*(W/4+.65),.65,H,W/2-1.3,white);
      for (let j=0;j<6;j++) pillar(-end+2+j*(L-4)/5,h,s*W*.22,
        ruin ? [3.8,1.8,4.4,1.4,3.5,2.8][j] : 5.75,.33);
    }
    const radius=W*.225;
    for (let i=0;i<14;i++) {
      const a=Math.PI*((i+.5)/14-.5);
      block(end+radius*Math.cos(a),h,radius*Math.sin(a),.56,H,.25*radius,white).rotation.y=-a;
    }
    for (const s of signs) block(end,h,s*(W/4+radius/2),.6,H,W/2-radius,white);
    if (sh.part==='north') {
      const b=pad(-16,10,7,5.4);
      for (const [u,r] of [[-17,1.16],[-14,.61]]) {
        cyl(u,b,10,r,.52,white);
        cyl(u,b+.52,10,r*.79,.02,dark);
      }
    }
    if (ruin) return;
    cyl(end,h+H,0,radius+.35,1.5,roof,.05);
    arch(-end,h,0,3,2.5,4.8,Math.PI/2);
    for (let j=-14;j<=14;j++) for(const s of signs) {
      const u=j*L/29;
      block(u,h+9.72,s*W*.126,.106,.13,W*.28,clay).rotation.x=s*.39;
      block(u,h+6.83,s*W*.376,.104,.11,W*.328,clay).rotation.x=s*.27;
    }
    block(0,h+5.72,0,L,3.3,W*.46,white);
    for (const s of signs) {
      for (let j=0;j<7;j++) block((j-3)*(L-3)/7,h+7.05,s*W*.231,.82,1.28,.12,dark);
      block(0,h+9.55,s*W*.126,L+.9,.28,W*.293,roof).rotation.x=s*.39;
      block(0,h+6.69,s*W*.376,L+.7,.22,W*.328,roof).rotation.x=s*.27;
    }
  }
  // Schéma de circulation sur l’acropole. Les dalles suivent la pente
  // entre les repères et ne prétendent pas tracer une rue fouillée.
  function pavingRun(u,v,U,V,w) {
    const len=Math.hypot(U-u,V-v), n=Math.ceil(len/1.7);
    for(let i=0;i<n;i++){
      const f=(i+.5)/n, a=u+(U-u)*f,b=v+(V-v)*f;
      block(a,floor(a,b)-.21,b,w,.39,len/n+.03,paving).rotation.y=Math.atan2(U-u,V-v);
    }
  }
  // Each camel is built from jointed limbs, a single hump and two packs.
  function camel(u,v,i) {
    const h=floor(u,v), coat=flat(['#915d36','#b98147','#855338'][i%3]);
    function oval(a,b,c,w,H,d,mat=coat,rot=0) {
      const o=new T.Mesh(new T.SphereGeometry(1,10,7),mat);
      o.position.set(u+a,h+b,v+c);o.scale.set(w,H,d);o.rotation.z=rot;g.add(o);
    }
    function limb(a,b,c,A,B,C,r,mat=coat) {
      const p=new T.Vector3(a,b,c), q=new T.Vector3(A,B,C), delta=q.clone().sub(p);
      const mesh=new T.Mesh(new T.CylinderGeometry(r*.78,r,delta.length()+.05,8),mat);
      mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
      mesh.position.copy(p.lerp(q,.5)).add(new T.Vector3(u,h,v));g.add(mesh);
    }
    oval(0,1.42,0,.99,.47,.38);oval(-.15,1.82,0,.47,.41,.35);
    limb(.68,1.47,0,1.18,1.54,0,.24);limb(1.18,1.54,0,1.52,2.26,0,.17);
    oval(1.65,2.27,0,.28,.16,.14);oval(1.9,2.22,0,.16,.1,.11);
    for(const s of signs) {
      oval(1.55,2.43,s*.08,.05,.1,.05);
      oval(1.72,2.32,s*.132,.032,.032,.02,dark);
      for(const k of signs) {
        const foot=s*k*(i%2?1:-1)*.18, a=s*.63, z0=k*.21;
        limb(a,1.45,z0,a-.075,.68,z0,.12);
        limb(a-.075,.7,z0,a+foot,.08,z0,.078);
        oval(a+foot+.045,.066,z0,.14,.07,.096,dark);
      }
      oval(-.08,1.62,s*.39,.58,.37,.22,flat(i%2?'#9b3826':'#35686b'));
      block(u-.08,h+1.33,v+s*.6,.075,.6,.04,sand);
    }
    limb(-.86,1.55,0,-1.04,.86,.06,.045,dark);
  }
  switch (sh.part) {
    case 'caravan':
      for (let i=0;i<7;i++) camel(4*(i-3),Math.sin(i)*.67,i);
      break;
    case 'temple': {
      const courtyard=pad(0,18.75,18,13.3);
      for (const side of signs) {
        block(side*8.8,courtyard,18.75,.42,2.1,13.3);
        for (let j=0;j<4;j++) pillar(side*6.55,courtyard,14+j*3.2,3.6,.3);
        block(side*7.6,courtyard+3.59,18.75,3,.3,13.5,white);
        block(side*5.66,courtyard,25,6.5,1.4,.55);
      }
      arch(0,courtyard,25,5,3,2.4);
      for (let j=0;j<9;j++) block(0,courtyard-.16*(j+1),25.6+j*.39,4,.23,.46,white);
      const h=pad(0,0,19,23);
      block(0,h,0,16,1.45,18,white);
      for (let i=0;i<6;i++) block(0,h,11-i*.42,10,.24*(i+1),.46,white);
      block(0,h+1.45,-2,12.5,6.6,12,wall);
      block(0,h+1.45,4,3.2,4.9,.22,wood());
      for (const s of [-3,-1,1,3]) pillar(s*2.05,h+1.45,7.3,6.6,.49);
      block(0,h+8,0,15.2,.65,17,white);block(0,h+8.65,0,15.8,.23,17.6,clay);
      for (const s of signs) for (let i=0;i<4;i++)
        block(s*(6.5+i*.12),h+8.87+i*.43,7.3,2.1-i*.46,.44,1.8,white);
      break;
    }
    case 'north': church(23,14); break;
    case 'south': church(22,12.5); break;
    case 'tower': {
      const h=pad(0,0,8,8), H=ruin?4.1:9.6;
      for (const s of signs) block(s*3.5,h,0,.8,H,7.5);
      block(0,h,-3.5,7.5,H,.8);arch(0,h,3.5,7.5,2.2,2.22);
      block(0,h+3.67,3.5,7.5,H-3.67,.7);
      if(!ruin) {block(0,h+H-.9,0,6.8,.25,6.8);for(const s of signs)block(s*2,h+6,3.88,.65,1.6,.12,dark);}
      break;
    }
    case 'fort':
    case 'camp': {
      const military=sh.part==='camp', W=military?87:63, D=military?91:38;
      const h=ruin ? .86 : military ? 3.5 : 5.6;
      function span(u,v,w,d) {
        const a=floor(u,v);
        block(u,a-1.2,v,w,h+1.2,d);
        if (!ruin && !military) block(u,a+h,v,w+.13,.26,d+.13,white);
      }
      for (const s of signs) {
        for (let j=0;j<20;j++) {
          const u=W*((j+.5)/20-.5);
          if(s<0 || Math.abs(u)>W/20)span(u,s*D/2,W/20+.02,1.45);
          span(s*W/2,D*((j+.5)/20-.5),1.45,D/20+.02);
        }
        for (const t of signs) {
          const u=s*W/2,v=t*D/2;
          const H=ruin?1.8:h+3.4, b=pad(u,v,6.4,6.4);
          for(const a of signs){
            block(u+a*2.7,b,v,.92,H,6.38);
            block(u,b,v+a*2.7,5.2,H,.95);
          }
          if(!ruin) {
            block(u,b+H-.85,v,5,.25,5);
            for(let j=-1;j<2;j++)block(u+j*1.75,b+H,v+2.7,1,.65,1);
          }
        }
        for(let j=-2;j<=2;j++) if(s<0 || j!==0)house(j*W*.145,s*(D/2-5.2),W*.139,7,military?3.2:4,3+j);
      }
      if(!military) {
        pavingRun(0,19,0,25,3);
        pavingRun(-59,25,34,25,3.2);
        for (let i=0;i<6;i++) house(-36.5-i*6.25,-14,6.1,8.5,3.5,i);
        for (const side of signs) for(let j=0;j<4;j++)
          block(side*2.6,floor(side*2.6,18+j*1.9),18+j*1.9,.55,.45,1.9);

        for (const side of signs) for(let j=0;j<4;j++)
          house(side*26,(j-1.5)*5,8,4.85,3.75,j);
        for (let j=-2;j<=2;j++) {
          block(0,floor(0,j*4)-.14,j*4,3.9,.32,4.07,paving);
        }
      }
      if(!ruin) arch(0,floor(0,D/2)-.45,D/2,W*.11,4.1,3.1);
      if(military && !ruin) for (const s of signs) for(let j=-2;j<=2;j++)
        house(s*23,j*9,24,6.5,3,j+3);
      break;
    }
    case 'water': {
      const h=pad(0,0,10,4);
      cyl(-2.7,h,0,1.35,.15,dark);
      for(let j=0;j<22;j++){
        const a=j*Math.PI/11;
        if(j===0)continue;
        block(-2.7+1.45*Math.cos(a),h,1.45*Math.sin(a),.44,.65,.45,white).rotation.y=-a;
      }
      for(const s of signs)block(1.8,h,s*.37,6.3,.43,.24);
      block(1.8,h,0,6.3,.05,.45,clay);break;
    }
    case 'farm': house(-6,-2,13,13,4,3);press(8,2);break;
    case 'press': press(0,0);break;
    case 'quarter':
    case 'settlement': {
      const q=sh.part==='quarter';
      for(let i=-2;i<=2;i++) for(let j=-2;j<=2;j++) {
        if (i===0 || (q && j===2 && i<0) || (!q && j===-2 && i>0)) continue;
        house(i*8.6,j*8,8.1,7.7,3.4+((i+j+4)%3)*.62,6+i+j);
      }
      if(q) {
        for(let i=-5;i<-2;i++) for(let j=-2;j<=0;j++) {
          house(i*8.6,j*8,8.1,7.5,4.1+(i%2)*.65,9+i+j);
        }
        const h=pad(-10,16,12,7);
        for(let i=-1;i<=1;i++)arch(-10+i*3.7,h,16,7,5.25,1.2,Math.PI/2);
        for(let j=-3;j<=3;j++) for(const s of signs)
          block(2+s*.31,floor(2,j*5),j*5,.2,.4,5.05);
      }
      break;
    }
    default: throw new Error('Unknown Avdat part '+sh.part);
  }
  const out=compact(g);
  out.position.set(x,y,z);out.rotation.y=yaw;
  const bb=new T.Box3().setFromObject(out);
  return [out,[x,bb.max.y+3,z]];
}
