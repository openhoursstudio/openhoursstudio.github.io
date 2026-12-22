// Hold the roots. Relax the remaining curved strips by a fraction of
// their second difference. Broaden thin locks just before the final taper.
export function dressLocks(starts, pos) {
  const pair = starts.length === 104,
    solo = starts.length === 56;
  for (let j = 0; j < starts.length; j++) {
    const i = starts[j];
    const nao = pair && j >= 48;
    const side = nao || solo ? (j - (nao ? 48 : 0)) % 28 : -1;
    if (side >= 10 && side < 22) {
      // Trace these against the actual temples after both LODs are ready.
      continue;
    }
    const thin = j % 2 === 1;
    for (let k = 1; k <= 6; k++) {
      for (let axis = 0; axis < 3; axis++) {
        const a = 3 * i + k * 6 + axis;
        const half = (pos[a + 3] - pos[a]) * (thin ? 0.21 : -0.05);
        const bend = k < 6 ? pos[a - 6] + pos[a + 6] - 2 * pos[a] : 0;
        const offset = (thin ? 0.205 : 0.116) * bend;
        pos[a] += offset - half;
        pos[a + 3] += offset + half;
      }
      // The six nape guides turn back into the volume, following the
      // underside of the photographed bob, clear of the collar.
      if (side >= 22 && k > 3) {
        const d = (k - 3) ** 2;
        for (let a = 3 * i + k * 6; a < 3 * i + k * 6 + 6; a += 3) {
          pos[a + 1] += d * 0.0026;
          pos[a + (nao ? 0 : 2)] += d * (nao ? -0.0018 : 0.0018);
        }
      }
    }
  }
}

function ease(x) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}

// Mobile LOD may skip the loose strips. Shape the bulk under the tips
// once, including the additional focus samples. This is a continuous
// spatial warp, so duplicate vertices along the UV seam stay together.
export function turnUnder(count, rig, pos) {
  const pair = count === 104;
  if (!pair && count !== 56 && count !== 48) return;
  const ix = pair ? 2 : 0;
  for (let j = 0; j < rig.length; j += 2) {
    if (rig[j + 1] !== 10 && rig[j + 1] !== 13) continue;
    const i = 3 * (j / 2);
    const nao = pair && rig[j] >= 16,
      bob = nao || count === 56;
    // The polar singularity of the original chart comes to a raised
    // point at the rear. Compress just the crest. Include all attached
    // cards in the same monotone deformation.
    const y = pair
      ? (pos[i + 1] - 0.764) / (nao ? 0.93 : 1) - 0.744
      : pos[i + 1] - 1.508;
    const crest = Math.max(0, y - (bob ? 0.091 : 0.118));
    if (crest > 0) pos[i + 1] -= (0.28 * crest * crest) / (crest + 0.008);
    if (!bob || y > -0.031) continue;
    const x = pos[i + ix] - (pair ? 0.95 : 0);
    const span = Math.abs(x);
    if (span < 0.064) continue;
    const z = pair ? 2.156 - pos[i] : pos[i + 2] - 0.099;
    const temple = ease((span - 0.064) / 0.031);
    const ends = temple * ease((-0.031 - y) / 0.11);
    const curl = ends * ends;
    const w =
      0.57 * Math.sin(128 * z + 31 * y) + 0.43 * Math.sin(207 * z - 29 * x);
    pos[i + ix] -= Math.sign(x) * (0.009 * curl - 0.001 * w * ends);
    const tip = Math.max(0, -0.093 - y);
    const lift = ((0.36 * tip * tip) / (tip + 0.009)) * temple;
    pos[i + 1] += ends * (0.0021 * w - 0.0015) + lift;
    pos[i + 2 - ix] += (pair ? 1 : -1) * 0.002 * curl;
  }
}
