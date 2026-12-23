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
          rest[0],rest[1],
          mix(keys[0][5], keys.at(-1)[5], t*t*(3-2*t)),
          ...rest.slice(3),
        ])
      : keys,
  );
  // A single, shallow tilt toward the paving. Avoid the old sequence
  // of small pitch reversals when passing signs and the red umbrella.
  // Sightline and water marker meet at both responsive focal lengths.
  if (span < 1 && start === 0) {
    for (const knot of knots) {
      const u = Math.max(0, Math.min(1, (knot[0] - .19) / .62));
      knot[5] = -.053 * Math.sin(Math.PI * u) ** 2;
    }
  }
  const path = new Float64Array((samples + 1) * stride);
  const line = new Float64Array(samples + 1),
    tmp = new Float64Array(samples + 1);
  // Preserve the close-up optics. Ease the faster street pans over a longer
  // distance. These spans are in scroll space, independent of screen size.
  const widths = lane ? [34, 55, 32] : span < 1 ? [17, 23, 17] : [12, 16, 15];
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

export function follow(keys, t, camera, preRoll = 0) {
  const path = paths.get(keys) || makePath(keys);
  const start = keys[0][0],
    span = keys.at(-1)[0] - start;
  // A short negative lead extends the first sampled tangent through a
  // doorway. All ordinary rails still clamp exactly at their endpoints.
  const progress = Math.min(1, Math.max(-preRoll, t - start) / span) * samples;
  const index = Math.max(0, Math.min(samples - 1, Math.floor(progress)));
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
  // The lens stays on a 1.49 m rail. The puddle is now visible ahead
  // in the lower third, without a dive to the pavement or a rise to the
  // hanging lamps. Only yaw and a shallow focus pull guide the visitor.
  [0, .45, 1.49, 10.64, -.4, 1.60, 3.8, 57],
  [.115, .16, 1.49, 7.88, -.34, 1.54, 1.39, 55],
  [.188, .02, 1.49, 5.84, m ? -.78 : -1.32, 1.48, 2.14, 52],
  [.269, -.63, 1.49, 3.92, -1.92, 1.45, 2.74, m ? 54 : 47],
  [.323, -.79, 1.49, 3.37, -1.93, 1.43, 2.76, m ? 52 : 44],
  [.389, -.49, 1.49, 3.11, m ? -1.86 : -1.66, 1.34, 1.23, 54],
  [.458, -.075, 1.49, 2.74, -.22, 1.24, -.09, 57],
  [.501, .132, 1.49, 2.305, .062, 1.178, -.63, 56],
  [.551, .371, 1.49, 1.89, .373, 1.213, -1.67, 51],
  [.628, .31, 1.49, 1.52, m ? 1.54 : 1.16, 1.317, -1.73, 50],
  [.666, m ? .57 : .26, 1.49, 1.32, m ? 1.65 : 1.23, 1.394, -1.82, 47],
  [.732, m ? 1.17 : -.105, 1.49, m ? 1.45 : -.64, m ? 1.36 : -.072, 1.53, -5, 48],
  [.807, m ? 1.352 : .126, 1.49, m ? .883 : -.935, m ? 1.29 : .125, 1.58, -5, 49],
  [.849, m ? .88 : .28, 1.49, m ? -.915 : -1.656, m ? 1.65 : 1.355, 1.58, -4.54, 51],
  [.879, .537, 1.49, -2.252, 2.16, 1.55, -4.14, 54],
  [.901, .672, 1.49, -3.106, 2.86, 1.521, -3.895, 56],
  [.925, 1.243, 1.49, -3.622, 3.45, 1.5, -3.75, m ? 62 : 58],
  [.956, 2.28, 1.49, -3.75, 4, 1.49, -3.75, m ? 67 : 60],
];
// Meet the regulars at eye level, with the shoji on the right, before moving
// laterally to the dish, then ease the height down to the glass.
const cafe = (m) => [
  [0.956, 1.77, 1.65, 3.55, m ? 1.99 : 2.29, 1.437, 0.42, m ? 64 : 58],
  [1.067, 1.523, 1.558, 3.186, 1.817, 1.36, 0.901, m ? 60 : 48],
  [1.165, 1.197, 1.486, 2.914, 1.763, 1.348, 0.914, m ? 63 : 44],
  [1.239, 0.469, 1.48, 2.772, m ? 1.927 : 1.863, 1.411, 0.726, m ? 61 : 48],
  // Leave space for the bow. Carry the face across the middle of the
  // frame, then let the stir trace the downward pull to the dish.
  [1.319, -0.266, 1.51, 2.455, 0.57, 1.414, -0.66, m ? 44 : 38],
  [1.368, -0.493, 1.511, 2.214, 0.38, 1.42, -0.903, m ? 32 : 27],
  [1.419, -0.686, 1.5, 1.973, 0.333, 1.35, -0.76, m ? 37 : 32],
  [1.483, -0.509, 1.473, 1.543, 0.217, 1.218, 0.09, m ? 49 : 44],
  [1.543, -0.126, 1.368, 1.061, 0.253, 1.13, 0.183, m ? 52 : 42],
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
    m ? 0.332 : 0.445,
    1.147,
    0.197,
    m ? 52 : 38,
  ],
  [
    1.636,
    0.306,
    1.247,
    m ? 0.917 : 0.786,
    m ? 0.545 : 0.625,
    1.165,
    0.165,
    m ? 52 : 38,
  ],
  [1.675, 0.476, 1.225, 0.796, m ? 0.656 : 0.735, 1.179, 0.147, m ? 51 : 38],
  [1.727, 0.656, 1.192, 0.657, m ? 0.622 : 0.718, 1.174, 0.158, m ? 48 : 37],
  [1.816, 1.116, 1.336, 1.035, m ? 0.59 : 0.68, 1.244, 0.053, m ? 52 : 42],
  [1.95, 1.789, 1.52, 1.956, 0.33, 1.424, -0.331, m ? 58 : 49],
  [2.13, 2.13, 1.62, 2.67, 0.12, 1.469, -0.409, m ? 60 : 51],
];
const tracks = [
  [alley(false), cafe(false)],
  [alley(true), cafe(true)],
];
export function filmCamera(camera, t, mobile, throughBar = false) {
  return follow(
    tracks[+mobile][+(throughBar || t >= 0.956)], t, camera,
    throughBar ? 0.077 : 0,
  );
}
