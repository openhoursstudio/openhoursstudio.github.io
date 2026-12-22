// SCN1 wraps a complete KNP plate with a list of undirected surface edges.
// It is safe to keep using the previous plate across a cached deployment.
export function openContour(data) {
  if (!(data instanceof ArrayBuffer) || data.byteLength < 8) return false;
  const view = new DataView(data);
  if (view.getUint32(0) !== 0x53434e31) return { raw: data, extra: 0 };
  const end = 8 + view.getUint32(4, true);
  const extra = (data.byteLength - end) / 4;
  if (end < 16 || !Number.isInteger(extra) || extra < 1 || extra > 4096)
    return false;
  return { raw: data.slice(8, end), view, end, extra };
}

// Insert the point once, shared by both adjacent faces. The two tangent
// planes predict a curved midpoint. Cap displacement at creases to prevent
// inflation at the corners of the mouth, the nape and the cuff.
export function refine(plate, index, pos, normal, rig, tint, meta) {
  const n = rig.length / 2 - plate.extra;
  if (!plate.extra) return index;
  const edges = new Map();
  const key = (a, b) => a < b ? a * n + b : b * n + a;
  const component = (i,k) => tint[4*i+k]*16 +
    (k ? tint[4*i+2]&15 : tint[4*i+2]>>4);
  for (let j = 0; j < plate.extra; j++) {
    const a = plate.view.getUint16(plate.end + 4*j, true);
    const b = plate.view.getUint16(plate.end + 4*j + 2, true);
    if (a >= b || b >= n || rig[2*a] !== rig[2*b] ||
        rig[2*a+1] !== rig[2*b+1] || edges.has(key(a,b))) return false;
    const i = n + j;
    edges.set(key(a,b), i);
    const face = rig[2*a+1] === 10;
    rig[i*2] = rig[a*2];
    rig[i*2+1] = rig[a*2+1];
    for(let k=0;k<4;k++) tint[4*i+k]=(tint[4*a+k]+tint[4*b+k]+1)>>1;
    if (face) {
      const u=(component(a,0)+component(b,0)+1)>>1;
      const v=(component(a,1)+component(b,1)+1)>>1;
      tint[4*i]=u>>4;
      tint[4*i+1]=v>>4;
      tint[4*i+2]=((u&15)<<4)|(v&15);
    }
    let l=0, da=0, db=0, size=0;
    for (let k=0;k<3;k++) {
      const d=pos[3*b+k]-pos[3*a+k];
      const na=normal[3*a+k], nb=normal[3*b+k];
      l+=d*d;
      da+=d*na;
      db+=d*nb;
      size+=(na+nb)*(na+nb);
    }
    let radius=0;
    for (let k=0;k<3;k++) {
      const na=normal[3*a+k], nb=normal[3*b+k];
      normal[3*i+k]=Math.round((na+nb)*127/Math.sqrt(Math.max(1,size)));
      const delta=(db*nb-da*na)/(127*127);
      radius+=delta*delta;
      pos[3*i+k]=delta;
    }
    const factor=Math.min(face?.191:.14,
      Math.min(face?.00155:.0041, .105*Math.sqrt(l))/Math.sqrt(radius+1e-15));
    for(let k=0;k<3;k++) pos[3*i+k]=
      (pos[3*a+k]+pos[3*b+k])*.5+pos[3*i+k]*factor;
  }
  // Keep the original high and distant ranges intact. The compact portrait
  // is a prefix of the new list, omitting only the fine accessory pass.
  const out = new Uint16Array(index.length + meta.full + 6*plate.extra);
  out.set(index);
  let offset = index.length;
  function tri(a,b,c) { out[offset++]=a; out[offset++]=b; out[offset++]=c; }
  function split(a,b,c,x,y,z) {
    if (!x) return tri(a,b,c);
    if (z) {
      tri(a,x,z); tri(x,b,y); tri(z,y,c); tri(x,y,z);
    } else {
      tri(a,x,c);
      if (y) { tri(x,b,y); tri(x,y,c); }
      else tri(x,b,c);
    }
  }
  for (let i=0;i<meta.full;i+=3) {
    if (i === meta.short) meta.nearShort = offset-index.length;
    const a=index[i], b=index[i+1], c=index[i+2];
    const x=edges.get(key(a,b)), y=edges.get(key(b,c)), z=edges.get(key(c,a));
    if ((x&&!z) || (x&&y&&z)) split(a,b,c,x,y,z);
    else if (y&&!x) split(b,c,a,y,z,x);
    else split(c,a,b,z,x,y);
  }
  if (offset!==out.length) return false;
  meta.end=index.length;
  meta.near=offset-index.length;
  meta.nearShort ??= meta.near;
  return out;
}
