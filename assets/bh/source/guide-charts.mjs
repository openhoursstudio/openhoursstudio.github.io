// The photographed UV remains intact. Give each of Blender's seven-ring
// ribbons its own local width, root distance and stable highlight phase.
// A cached plate with a different layout keeps the scalp comb instead.
export function combGuides(index, triangles, rig, tint) {
  const out = new Uint8Array((rig.length / 2) * 3);
  const row = (v) => tint[4 * v + 1] * 16 + (tint[4 * v + 2] & 15);
  let serial = 0;
  for (let j = 0; j + 36 <= triangles * 3; j += 3) {
    if (rig[index[j] * 2 + 1] !== 13) continue;
    let start = index[j];
    for (let k = 1; k < 6; k++) start = Math.min(start, index[j + k]);
    let valid = start + 14 <= rig.length / 2;
    for (let k = 0; k < 36; k++) {
      const v = index[j + k],
        first = start + 2 * Math.floor(k / 6);
      if (v < first || v > first + 3 || rig[2 * v + 1] !== 13) valid = false;
    }
    for (let k = 0; k < 14; k += 2) {
      const i = start + k;
      if (row(i) !== row(i + 1) || (k && row(i) <= row(i - 2))) valid = false;
    }
    if (!valid) continue;
    const phase = 1 + ((serial * 73 + 19) % 254);
    for (let k = 0; k < 14; k++) {
      const i = 3 * (start + k);
      out[i] = (k & 1) * 255;
      out[i + 1] = Math.round((Math.floor(k / 2) * 255) / 6);
      out[i + 2] = phase;
    }
    serial++;
    j += 33;
  }
  return out;
}
