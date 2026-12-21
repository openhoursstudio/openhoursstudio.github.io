// The camera rides a level rail. Knots are [travel, eye xyz, aim xyz,
// vertical field of view]. Legacy lane knots may have a final roll field,
// intentionally ignored. At every scroll coordinate the pose is unique,
// including when reversing or dragging straight to a chapter.
const samples = 768,
  stride = 7;
const paths = new WeakMap();
const mix = (a, b, u) => a + (b - a) * u;

// Interpolate angles instead of aim points. A short focus pull therefore
// cannot accelerate a pan. The polar axis is -Z, with no rotation about
// the optical axis. Unwrap the turn through each doorway before smoothing.
function frame(keys) {
  let previous;
  return keys.map(([t, x, y, z, ax, ay, az, fov]) => {
    const dx = ax - x,
      dy = ay - y,
      dz = az - z;
    let yaw = Math.atan2(-dx, -dz);
    if (previous !== undefined) {
      const delta = yaw - previous;
      yaw = previous + Math.atan2(Math.sin(delta), Math.cos(delta));
    }
    previous = yaw;
    return [
      t,
      x,
      y,
      z,
      yaw,
      Math.atan2(dy, Math.hypot(dx, dz)),
      Math.hypot(dx, dy, dz),
      fov,
    ];
  });
}

// A centred three-pass box filter is a quadratic B-spline in the limit.
// Reflect about each endpoint so the camera reaches the exact rail and
// eyeline at the door. No timer, spring, or frame-rate-dependent lag.
function soften(line, tmp, radius) {
  for (let pass = 0; pass < 3; pass++) {
    const first = line[0],
      last = line[samples],
      width = radius * 2 + 1;
    let sum = first * width;
    tmp[0] = first;
    for (let i = 1; i < samples; i++) {
      const left = i - radius - 1,
        right = i + radius;
      const add =
        right > samples ? 2 * last - line[2 * samples - right] : line[right];
      const remove = left < 0 ? 2 * first - line[-left] : line[left];
      sum += add - remove;
      tmp[i] = sum / width;
    }
    tmp[samples] = last;
    line.set(tmp);
  }
}

function makePath(keys) {
  const start = keys[0][0],
    span = keys.at(-1)[0] - start;
  const lane = span === 1;
  // The side lanes are flat: a level rail between the two sills keeps
  // their long lateral pans free of repeated shoulder-height rises.
  const knots = frame(
    lane
      ? keys.map(([t, x, y, ...rest]) => [
          t,
          x,
          mix(keys[0][2], keys.at(-1)[2], t * t * (3 - 2 * t)),
          ...rest,
        ])
      : keys,
  );
  const path = new Float64Array((samples + 1) * stride);
  const line = new Float64Array(samples + 1),
    tmp = new Float64Array(samples + 1);
  // Preserve the close-up optics. Ease the faster street pans over a longer
  // distance. These spans are in scroll space, independent of screen size.
  const widths = lane ? [27, 44, 25] : span < 1 ? [14, 21, 15] : [9, 13, 11];
  for (let k = 1; k <= stride; k++) {
    let knot = 0;
    for (let j = 0; j <= samples; j++) {
      const t = start + (span * j) / samples;
      while (knot < knots.length - 2 && t > knots[knot + 1][0]) knot++;
      const a = knots[knot],
        b = knots[knot + 1];
      const before = knots[knot - 1] || a,
        after = knots[knot + 2] || b;
      const dt = b[0] - a[0],
        x = (t - a[0]) / dt;
      const l = ((b[k] - before[k]) * dt) / (b[0] - before[0]);
      const r = ((after[k] - a[k]) * dt) / (after[0] - a[0]);
      line[j] =
        mix(a[k], b[k], x * x * (3 - 2 * x)) +
        x * (1 - x) * (l * (1 - x) - r * x);
    }
    soften(line, tmp, widths[k < 4 ? 0 : k <= 5 ? 1 : 2]);
    for (let j = 0; j <= samples; j++) path[j * stride + k - 1] = line[j];
  }
  paths.set(keys, path);
  return path;
}

export function follow(keys, t, camera) {
  const path = paths.get(keys) || makePath(keys);
  const start = keys[0][0],
    span = keys.at(-1)[0] - start;
  const progress = Math.min(1, Math.max(0, (t - start) / span)) * samples;
  const index = Math.min(samples - 1, Math.floor(progress));
  const f = progress - index,
    offset = index * stride;
  const value = (k) => mix(path[offset + k], path[offset + k + stride], f);
  camera.position.set(value(0), value(1), value(2));
  camera.rotation.set(value(4), value(3), 0, "YXZ");
  camera.fov = value(6);
  camera.updateProjectionMatrix();
  return value(5);
}
const alley = (m) => [
  [0, 0.45, 4.53, 10.64, -0.4, 2.22, 3.8, 57],
  [0.115, 0.16, 2.25, 7.88, -0.34, 2.16, 1.39, 55],
  [0.188, 0.02, 1.49, 5.84, m ? -0.78 : -1.32, 1.37, 2.14, 52],
  [0.269, -0.63, 1.31, 3.92, -1.92, 1.41, 2.74, m ? 54 : 47],
  [0.323, -0.79, 1.255, 3.37, -1.93, 1.42, 2.76, m ? 52 : 42],
  [0.389, -0.49, 1.13, 3.11, m ? -1.86 : -1.66, 0.92, 1.23, 54],
  [0.468, 0.09, 0.43, 2.48, -0.07, 0.15, -0.43, 54],
  [0.538, 0.28, 0.39, 1.92, 0.16, 0.48, -2.14, 49],
  // The phone sits on the right edge of the rail. Keep her eyeline in
  // frame on portrait screens, then let the red lantern take over.
  [0.634, 0.25, 1.32, 1.55, m ? 1.68 : 1.18, 1.18, -1.73, 49],
  [0.661, m ? 0.52 : 0.26, 1.39, 1.33, m ? 1.79 : 1.23, 1.21, -1.82, 47],
  [
    0.735,
    m ? 1.19 : 0.035,
    m ? 0.86 : 1.75,
    m ? 1.45 : -0.64,
    m ? 1.32 : 0.035,
    m ? 0.86 : 1.75,
    -5,
    43,
  ],
  [
    0.815,
    m ? 1.34 : 0.14,
    m ? 0.82 : 1.84,
    m ? 0.96 : -0.93,
    m ? 1.32 : 0.14,
    m ? 0.97 : 1.84,
    -5,
    42,
  ],
  [
    0.857,
    m ? 0.96 : 0.31,
    m ? 1.23 : 1.72,
    m ? -0.56 : -1.65,
    m ? 1.63 : 1.21,
    1.58,
    -4.67,
    47,
  ],
  [0.882, 0.54, 1.48, -2.31, 2.1, 1.63, -4.19, 53],
  [0.904, 0.67, 1.56, -3.13, 2.86, 1.66, -3.84, 56],
  [0.925, 1.08, 1.53, -3.6, 3.45, 1.57, -3.75, 58],
  [0.956, 2.28, 1.49, -3.75, 4, 1.49, -3.75, m ? 67 : 60],
];
// Meet the regulars at eye level, with the shoji on the right, before moving
// laterally to the dish, then ease the height down to the glass.
const cafe = (m) => [
  [0.956, 1.57, 1.69, 3.55, 2.49, 1.51, 0.42, m ? 63 : 58],
  [1.073, 1.49, 1.566, 3.26, 1.86, 1.365, 0.901, m ? 60 : 49],
  [1.169, 1.21, 1.485, 2.952, 1.757, 1.352, 0.914, m ? 62 : 46],
  [1.248, 0.565, 1.47, 2.791, m ? 2.102 : 1.929, 1.42, 0.682, m ? 60 : 50],
  // Leave space for the bow. Carry the face across the middle of the
  // frame, then let the stir trace the downward pull to the dish.
  [1.311, -0.237, 1.506, 2.49, 0.567, 1.433, -0.691, m ? 46 : 39],
  [1.365, -0.493, 1.522, 2.214, 0.38, 1.469, -0.903, m ? 31 : 26],
  [1.409, -0.732, 1.516, 2.024, 0.263, 1.434, -0.84, m ? 34 : 29],
  [1.477, -0.611, 1.464, 1.61, 0.22, 1.236, 0.09, m ? 52 : 47],
  [1.536, -0.14, 1.363, 0.979, 0.266, 1.151, 0.178, m ? 48 : 41],
  [
    1.574,
    0.047,
    1.32,
    m ? 0.947 : 0.817,
    m ? 0.292 : 0.317,
    1.146,
    0.203,
    m ? 51 : 38,
  ],
  [
    1.61,
    0.182,
    1.277,
    m ? 1.043 : 0.79,
    m ? 0.439 : 0.471,
    1.147,
    0.197,
    m ? 56 : 38,
  ],
  [
    1.636,
    0.306,
    1.247,
    m ? 0.917 : 0.786,
    m ? 0.593 : 0.625,
    1.165,
    0.165,
    m ? 52 : 38,
  ],
  [1.661, 0.423, 1.232, 0.784, m ? 0.666 : 0.735, 1.179, 0.147, m ? 48 : 38],
  [1.727, 0.656, 1.192, 0.657, m ? 0.622 : 0.718, 1.174, 0.158, m ? 48 : 37],
  [1.816, 1.116, 1.336, 1.035, m ? 0.59 : 0.68, 1.244, 0.053, m ? 52 : 42],
  [1.95, 1.789, 1.52, 1.956, 0.33, 1.424, -0.331, m ? 58 : 49],
  [2.13, 2.13, 1.62, 2.67, 0.12, 1.469, -0.409, m ? 60 : 51],
];
const tracks = [
  [alley(false), cafe(false)],
  [alley(true), cafe(true)],
];
export function filmCamera(camera, t, mobile) {
  return follow(tracks[+mobile][+(t >= 0.956)], t, camera);
}
