import { profiles } from "./portrait-depth.mjs";
import { refine } from "./contours.mjs";

// Generate the detailed topology once, before the first GPU upload. Every
// inserted vertex is shared across the edge. Unaffected indices can be
// drawn through the exact same material and speech controller.
export function mapPortrait(plate, index, meta, rig, tint) {
  const n=rig.length/2-plate.extra;
  const seen=new Set(), add=[];
  const view=plate.view;
  for(let i=0;i<plate.extra;i++){
    const at=plate.end+4*i;
    seen.add(view.getUint16(at,true)*n+view.getUint16(at+2,true));
  }
  // Count undirected edges. The lip banks are open boundaries and the
  // chart seam is open too. Splitting either would expose a pinhole.
  const degree=new Map();
  for(let j=0;j<meta.short;j+=3){
    if(rig[index[j]*2+1]!==10)continue;
    for(let k=0;k<3;k++){
      const a=index[j+k], b=index[j+(k+1)%3];
      const key=a<b?a*n+b:b*n+a;
      if(!seen.has(key))degree.set(key,(degree.get(key)||0)+1);
    }
  }
  for(const [key,d] of degree){
    if(d!==2)continue;
    const a=Math.floor(key/n), b=key%n;
    const u=(tint[4*a]+tint[4*b])/512, v=(tint[4*a+1]+tint[4*b+1])/512;
    if(v<.1||v>.91||Math.abs(u-.5)>.385)continue;
    // The return inside the ear is captured from the other side of
    // the helix. Keep the fairing from the offline topology there.
    if(Math.abs(u-.5)>.285 && v>.54 && v<.748)continue;
    if(rig[2*a]!==rig[2*b]||rig[2*a+1]!==rig[2*b+1])continue;
    add.push(a,b);
  }
  if(!add.length||n+plate.extra+add.length/2>65535)return;
  const extra=plate.extra+add.length/2;
  const data=new Uint8Array(extra*4);
  data.set(new Uint8Array(view.buffer,view.byteOffset+plate.end,plate.extra*4));
  const packed=new DataView(data.buffer);
  for(let i=0;i<add.length;i++)packed.setUint16(4*plate.extra+2*i,add[i],true);
  return {view:packed,end:0,extra};
}

function sample(s,x,y) {
  const b=s.charCodeAt((81*y+x)>>1);
  const v=((x+y)&1?b&15:b>>4)-8;
  return v*Math.abs(v)*(.0022/49);
}
function deviation(s,u,v) {
  const x=(u-.23)*80/.54, y=(v-.29)*88/.56;
  if(x<=0||x>=80||y<=0||y>=88)return 0;
  const i=x|0, j=y|0, dx=x-i, dy=y-j;
  return (sample(s,i,j)*(1-dx)+sample(s,i+1,j)*dx)*(1-dy)
      +(sample(s,i,j+1)*(1-dx)+sample(s,i+1,j+1)*dx)*dy;
}

export function detailedIndex(fine, base, index, curved, pos, normal, rig, tint, meta, role) {
  const info={full:meta.full,short:meta.short};
  const hi=refine(fine,index,pos,normal,rig,tint,info);
  if(!hi)return false;
  const n=rig.length/2-fine.extra;
  const maps=[atob(profiles[role]),role===1?atob(profiles[3]):null];
  // Reintroduce the source residual on the additional facial edges
  // only. Existing silhouette samples and both eyelid margins stay put.
  for(let j=base.extra;j<fine.extra;j++){
    const i=n+j;
    const u=(tint[4*i]*16+(tint[4*i+2]>>4))/4095;
    const v=(tint[4*i+1]*16+(tint[4*i+2]&15))/4095;
    const x=Math.abs(u-.5);
    if((Math.abs(v-.7)<.009&&x<.1)||(Math.abs(x-.125)<.055&&Math.abs(v-.5)<.011))continue;
    const a=fine.view.getUint16(4*j,true), b=fine.view.getUint16(4*j+2,true);
    let sag=0, d2=0;
    for(let k=0;k<3;k++){
      const p=pos[3*a+k], q=pos[3*b+k];
      sag+=(pos[3*i+k]-.5*(p+q))*normal[3*i+k]/127;
      d2+=(p-q)*(p-q);
    }
    const range=Math.min(.00134,.114*Math.sqrt(d2));
    const offset=deviation(maps[rig[2*i]>>4],u,v);
    // Only correct the measured longitudinal component. The predicted
    // tangent already contributes part of the surface curvature.
    // Radius residuals predate the mandible refit. Blend toward the
    // curved tangent prediction under the chin to avoid putting the
    // coarse scan's pressure ridge back on the new silhouette.
    const residual=1-.86*Math.max(0,Math.min(1,(v-.726)*22));
    const step=Math.min(range,Math.max(-range,residual*(.84*offset-.35*sag)));
    for(let k=0;k<3;k++)pos[3*i+k]+=step*normal[3*i+k]/127;
  }
  const out=new Uint16Array(curved.length+info.near);
  out.set(curved);
  out.set(hi.subarray(info.end),curved.length);
  meta.focus=curved.length;
  meta.focusFull=info.near;
  meta.focusShort=info.nearShort;
  return out;
}

// Project the skull, not the entire bounding sphere of the seated pair.
// Hysteresis avoids LOD pumping near the edge of a shot. No allocation.
export function inFocus(geo,renderer,cam,x,y,z) {
  const v=cam.matrixWorldInverse?.elements,p=cam.projectionMatrix?.elements;
  if(!v||!p||!renderer?.domElement||!geo.userData.focus)return false;
  const dist=-(x*v[2]+y*v[6]+z*v[10]+v[14]);
  const pixels=.114*renderer.domElement.height*p[5]/Math.max(.13,dist);
  const narrow=cam.aspect<.85;
  const enter=narrow?226:134, exit=narrow?194:113;
  if(dist<=0 || pixels<=(geo.drawRange.start===geo.userData.focus?exit:enter))return false;
  // An actor can still intersect the frustum by a sleeve while the
  // head has moved behind the door. Skip the dense range in that case.
  const cx=x*v[0]+y*v[4]+z*v[8]+v[12], cy=x*v[1]+y*v[5]+z*v[9]+v[13];
  const reach=geo.userData.focusFull>1e5?.55:.24;
  return Math.abs(cx*p[0]-p[8]*dist)<=dist+p[0]*reach &&
         Math.abs(cy*p[5]-p[9]*dist)<=dist+p[5]*.23;
}
