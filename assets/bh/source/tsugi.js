// Tsugi. The low bit remains the mobile accessory tag. Bits 1-7
// project the two clavicles or the two shins from Blender onto the
// existing analytic FK chains. Old cached buffers produce zero.
export function readWeights(header, plate, count, size) {
  const values = new Uint8Array(size);
  for (let i = 0; i < count; ++i) {
    const tag = header.getUint8(8 + i * 16 + 15) >> 1;
    values[i] = tag * 2 + (tag >> 6);
  }
  // Body edges only occur in the first refinement. All later close-up
  // edges belong to the independently articulated head.
  for (let k = 0; k < plate.extra; ++k) {
    const p = plate.end + 4 * k;
    const a = plate.view.getUint16(p, true);
    const b = plate.view.getUint16(p + 2, true);
    values[count + k] = (values[a] + values[b] + 1) >> 1;
  }
  return values;
}

export const shoulderBlade = `
attribute float bindMix;
// Rotation about the sternoclavicular joint. Local axes are lateral,
// up and forward for all five actors. The angular excursions are
// small (< 6 degrees). Use the second-order form to preserve volume.
void girdle(inout vec3 q, inout vec3 normal0, vec2 reach) {
  float side = sign(q.x);
  vec3 omega = vec3(0.,-side*reach.y,side*reach.x)*bindMix;
  vec3 radius = q-vec3(.034*side,1.305,.069);
  vec3 d = cross(omega,radius), b = cross(omega,normal0);
  q += d+.5*cross(omega,d);
  normal0 += b+.5*cross(omega,b);
}
`;
