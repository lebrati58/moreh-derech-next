// Software rasterizer for the two Negev models on devices without WebGL 2.
// Uses the same geometry, orbit camera, picking, periods and labels as WebGL.
import * as T from 'three';

export function canvasRenderer(){
  const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d',{alpha:false});
  const matrix=new T.Matrix4(),last=new T.Matrix4(), normal=new T.Vector3();
  const sun=new T.Vector3(-.68,.65,.34).normalize();
  let w,h,depth,pixels,image,background,cache,first;
  function resize(width,height){
    const k=Math.min(1.6,Math.sqrt(1200000/(width*height)));
    canvas.width=w=Math.round(width*k);canvas.height=h=Math.round(height*k);
    canvas.style.width=width+'px';canvas.style.height=height+'px';
    image=ctx.createImageData(w,h);pixels=new Uint32Array(image.data.buffer);
    depth=new Float32Array(w*h);background=new Uint32Array(w*h);
    for(let i=0;i<w*h;i++){
      const t=Math.round(9*(i/(w*h)-.5)+((Math.imul(i,2654435761)>>>27)-16)*.32);
      background[i]=rgb(232+t,201+t,158+t);
    }
    first=null;
  }
  function rgb(r,g,b){return (255<<24)|(Math.min(255,b)<<16)|(Math.min(255,g)<<8)|Math.min(255,r)}
  function bake(world){
    const data=[];
    world.updateMatrixWorld(true);
    world.traverse(o=>{
      if(!o.isMesh)return;
      const geom=o.geometry, pos=geom.attributes.position.clone().applyMatrix4(o.matrixWorld);
      const normals=geom.attributes.normal, rot=new T.Matrix3().getNormalMatrix(o.matrixWorld);
      const color=o.material.color.getHex(), textured=!!o.material.map;
      const R=(color>>16)*(textured?.91:1),G=((color>>8)&255)*(textured?.808:1),B=(color&255)*(textured?.674:1);
      const colors=new Uint32Array(pos.count/3);
      for(let i=0;i<pos.count;i+=3){
        normal.fromBufferAttribute(normals,i).applyNormalMatrix(rot);
        const f=.58+.44*Math.max(0,normal.dot(sun))+.09*normal.y;
        colors[i/3]=rgb(R*f,G*f,B*f);
      }
      data.push([pos.array,colors]);
    });
    return data;
  }
  function triangle(ax,ay,az,bx,by,bz,cx,cy,cz,color,shadow){
    const det=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
    if(det>=-.02)return;
    const l=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),r=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)));
    const top=Math.max(0,Math.ceil(Math.min(ay,by,cy))),bottom=Math.min(h-1,Math.floor(Math.max(ay,by,cy)));
    if(l>r||top>bottom)return;
    const du=(cy-ay)/det,dv=(ay-by)/det,uy=(ax-cx)/det,vy=(bx-ax)/det;
    for(let y=top;y<=bottom;y++){
      let u=(l-ax)*du+(y-ay)*uy,v=(l-ax)*dv+(y-ay)*vy;
      for(let x=l,i=y*w+l;x<=r;x++,i++,u+=du,v+=dv){
        if(u<-.00001||v<-.00001||u+v>1.00001)continue;
        if(shadow){if(!depth[i])pixels[i]=0xff746f89;continue}
        const z=az+u*(bz-az)+v*(cz-az);
        if(z>depth[i]){depth[i]=z;pixels[i]=color}
      }
    }
  }
  function render(world,camera){
    camera.updateMatrixWorld();
    matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    if(first===world.children[0]&&last.equals(matrix))return;
    last.copy(matrix);
    if(first!==world.children[0]){cache=bake(world);first=world.children[0]}
    depth.fill(0);pixels.set(background);
    const m=matrix.elements, v=new Float64Array(9);
    for(const [p,c] of cache)for(let i=0;i<p.length;i+=9){
      for(let pass=0;pass<2;pass++){
        let visible=true;
        for(let j=0;j<9;j+=3){
          let x=p[i+j],y=p[i+j+1],z=p[i+j+2];
          if(pass){x-=y*sun.x/sun.y;z-=y*sun.z/sun.y;y=0}
          const d=x*m[3]+y*m[7]+z*m[11]+m[15];
          if(d<.5){visible=false;break}
          v[j]=w*.5*(1+(x*m[0]+y*m[4]+z*m[8]+m[12])/d);
          v[j+1]=h*.5*(1-(x*m[1]+y*m[5]+z*m[9]+m[13])/d);
          v[j+2]=1/d;
        }
        if(visible)triangle(v[0],v[1],v[2],v[3],v[4],v[5],v[6],v[7],v[8],c[i/9],pass);
      }
    }
    ctx.putImageData(image,0,0);
  }
  return {domElement:canvas,setSize:resize,render,software:true};
}
