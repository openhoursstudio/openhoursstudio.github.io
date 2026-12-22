// Rest-space combing on the existing 7-ring strips. Measurements in mm,
// +Y up, +Z toward the nose. Two arcs follow the front of each bob.
// Kaede tucks her right side behind her ear. Nao has a longer right side.
const cheek = [
  [48, 66, 43],
  [59, 43, 54],
  [64, 14, 61],
  [66, -13, 63],
  [69, -39, 61],
  [74, -65, 54],
  [78, -82, 38],
];
const outer = [
  [60, 58, 17],
  [75, 33, 27],
  [83, 4, 31],
  [90, -31, 32],
  [99, -67, 27],
  [101, -105, 19],
  [86, -143, 12],
];
const tucked = [
  [51, 56, 32],
  [64, 39, 43],
  [73, 23, 36],
  [80, 11, 18],
  [85, -1, 0],
  [83, -19, -16],
  [78, -46, -26],
];
const falls = [
  // blend, width, length variation, curl
  [-0.023, 1.41, -11, 1],
  [0.057, 3.6, 4, -4],
  [0.099, 4.2, 9, 2],
  [0.172, 6.7, -4, 1],
  [0.232, 1.88, 7, 0],
  [0.299, 5.8, -1, -4],
  [0.427, 7.4, 6, -4],
  [0.502, 2.7, 5, -6],
  [0.631, 7.3, -2, 1],
  [0.719, 3.2, 9, 1],
  [0.84, 5.3, 4, -2],
  [0.94, 1.65, -6, 6],
];
const profile = [0.31, 0.81, 0.94, 1, 0.94, 0.628, 0.103];
function fringe(start, side, lock, nao, pos, normal) {
  const behind = !nao && side === 1;
  const [f, width, length, curl] = falls[lock];
  const variant = Math.sin(1.3 + lock * 4.21 + side);
  for (let ring = 0; ring < 7; ring++) {
    const t = ring / 6;
    const end = t * t * t,
      wave = t * (1 - t) * 4;
    let [x, y, z] = behind ? tucked[ring] : cheek[ring];
    if (behind) {
      x += f * (6 - 14 * t);
      z -= f * (22 + 11 * t);
      y -= 13 * f;
    } else {
      const [a, b, c] = outer[ring];
      x += (a - x) * f;
      z += (c - z) * f + wave * (1.2 + 1.2 * variant);
      y += (b - y) * f;
      if (!nao) {
        x += t * (10 + 2 * f);
        z += 1.6 * t;
      } else if (side < 0) {
        x -= 1.2 * t;
        z -= 4.4 * wave;
        y += 8 * end;
      } else {
        x += 4.6 * t;
        y -= 3 * end;
      }
    }
    x += curl * end + 1.68 * variant * wave;
    y -= length * end;
    z += end * (curl - 11 * f * f);
    // Keep projected width at frontal and grazing angles. Rest normals
    // follow the curve of the hair, independent of triangle winding.
    const tilt = behind ? 0.26 - 0.55 * t : 0.71 - 0.33 * f + 0.09 * variant;
    const angle = Math.sqrt(1 - tilt * tilt);
    const ny = 0.49 - 0.71 * t;

    for (let k = 0; k < 2; k++) {
      const i = 3 * (start + 2 * ring + k);
      const d = (0.5 - k) * side * width * profile[ring];
      const a = side * (x + tilt * d),
        b = z - angle * d;
      const nx = side * (angle - 0.04 * d),
        nz = tilt + 0.04 * d;
      const scale = 127 / Math.hypot(nx, ny, nz);
      if (nao) {
        // Inverse of the seated scan registration in crossing.mjs.
        pos[i] = 2.156 - 0.001 * b;
        pos[i + 1] = 0.764 + 0.93 * (0.744 + 0.001 * y);
        pos[i + 2] = 0.95 + 0.001 * a;
        normal[i] = Math.round(-nz * scale);
        normal[i + 2] = Math.round(nx * scale);
      } else {
        pos[i] = 0.001 * a;
        pos[i + 1] = 1.508 + 0.001 * y;
        pos[i + 2] = 0.099 + 0.001 * b;
        normal[i] = Math.round(nx * scale);
        normal[i + 2] = Math.round(nz * scale);
      }
      normal[i + 1] = Math.round(ny * scale);
    }
  }
}

// Hold the roots. Relax the remaining curved strips by a fraction of
// their second difference. Broaden thin locks just before the final taper.
export function dressLocks(starts, pos, normal) {
  const pair = starts.length === 104,
    solo = starts.length === 56;
  for (let j = 0; j < starts.length; j++) {
    const i = starts[j];
    const nao = pair && j >= 48;
    const side = nao || solo ? (j - (nao ? 48 : 0)) % 28 : -1;
    if (side >= 10 && side < 10 + falls.length) {
      fringe(i, j < (nao ? 76 : 28) ? -1 : 1, side - 10, nao, pos, normal);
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
  if (!pair && count !== 56) return;
  const ix = pair ? 2 : 0;
  for (let j = 0; j < rig.length; j += 2) {
    if (rig[j + 1] !== 10 || (pair && rig[j] < 16)) continue;
    const i = 3 * (j / 2);
    const x = pos[i + ix] - (pair ? 0.95 : 0);
    const span = Math.abs(x);
    if (span < 0.064) continue;
    const y = pair ? (pos[i + 1] - 0.764) / 0.93 - 0.744 : pos[i + 1] - 1.508;
    if (y > -0.031) continue;
    const z = pair ? 2.156 - pos[i] : pos[i + 2] - 0.099;
    const temple = ease((span - 0.064) / 0.031);
    const ends = temple * ease((-0.031 - y) / 0.11);
    const curl = ends * ends;
    const w =
      0.57 * Math.sin(128 * z + 31 * y) + 0.43 * Math.sin(207 * z - 29 * x);
    pos[i + ix] -= Math.sign(x) * (0.009 * curl - 0.001 * w * ends);
    pos[i + 1] += ends * (0.0021 * w - 0.0015);
    pos[i + 2 - ix] += (pair ? 1 : -1) * 0.002 * curl;
  }
}
