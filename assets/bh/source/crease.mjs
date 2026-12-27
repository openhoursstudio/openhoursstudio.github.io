import { pressure } from "./crease-data.mjs";

// Three signed displacements and the signed fold height, all at 1/24 mm.
// The phone scans are welded in Blender, then expanded back to every UV
// island so the load cannot pull open a split seam. No CPU pose updates.
export function corrective(role, count) {
  const packed = atob(pressure[role]);
  const field = new Int8Array(count * 4);
  let at = 0;
  for (let i = 0; i < packed.length;) {
    let skip = packed.charCodeAt(i++);
    if (skip === 255)
      skip = packed.charCodeAt(i++) | (packed.charCodeAt(i++) << 8);
    at += 4 * skip;
    if (at + 4 > field.length) return field.fill(0);
    for (let j = 0; j < 4; ++j) field[at++] = packed.charCodeAt(i++);
  }
  return field;
}

// A single corrective before skinning. The sleeve follows elbow load,
// the waist responds to shoulder lift, the free hem moves with the wind.
export const tug = `
attribute vec4 pleat;
varying float ridge;
void compressWool(inout vec3 v, float load){
  // Signed normalised bytes. Our baked field never uses the -128 alias.
  vec4 shift=pleat*(127.*clamp(load,0.,1.)/24000.);
  v+=shift.xyz;
  ridge=shift.w;
}
`;

// Surface gradient on the actual posed triangle. No UV tangent frame,
// no new texture. Work in metres and gently limit near edge-on slopes.
export const nap = `
varying float ridge;
void pressNormal(inout vec3 n, vec3 pos) {
  vec3 dx=dFdx(pos),dy=dFdy(pos);
  float u=dFdx(ridge),v=dFdy(ridge);
  vec3 a=cross(dy,n),b=cross(n,dx);
  float det=dot(dx,a);
  vec3 grad=u*a+v*b;
  n=normalize(n-grad*det/(det*det+7.*dot(grad,grad)+1.e-18));
}
`;
