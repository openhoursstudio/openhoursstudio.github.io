import { shapes } from "./hands-data.mjs";

// Generated in Blender in the post-highball bind frame, before subdivision.
// Validate the plate before touching any vertex. A cached plate with different
// finger tags or ordering falls back to its own hands, even if its size matches.
function landmark(rig, tint, count) {
  let mark = 0;
  for (let i=0; i<count; i++) {
    const tag=rig[2*i+1];
    if (tag>=32) mark=(Math.imul(mark,31)+i+tag*257+rig[2*i]+tint[4*i])|0;
  }
  return mark;
}

export function fitHands(pos, normal, rig, tint, count) {
  const shape=shapes[count];
  if (!shape || landmark(rig,tint,count)!==shape[0]) return;
  const data=atob(shape[1]);
  // Each record stores the next vertex, signed displacement in 1/16 mm
  // and a folded octahedral normal. No extra vertex attributes or passes.
  let i=-1;
  for (let k=0; k<data.length;) {
    const step=data.charCodeAt(k++);
    if (!step) { i+=255; continue; }
    i+=step;
    const p=i*3;
    for (let j=0; j<3; j++) pos[p+j]+=(data.charCodeAt(k++)-128)/16000;
    let x=data.charCodeAt(k++)-127,y=data.charCodeAt(k++)-127;
    const z=127-Math.abs(x)-Math.abs(y);
    if (z<0) {
      x+=x<0?-z:z;
      y+=y<0?-z:z;
    }
    const s=127/Math.sqrt(x*x+y*y+z*z);
    normal[p]=Math.round(x*s);
    normal[p+1]=Math.round(y*s);
    normal[p+2]=Math.round(z*s);
  }
}
