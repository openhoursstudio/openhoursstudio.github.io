import * as T from "three/src/Three.js";

// Knots are [travel, eye xyz, subject xyz, vertical field of view, roll].
// Convert a rigid spline into a stabilized travelling shot once. Filtering the
// *path* instead of the frame time makes interrupted scroll fully reversible.
const subject = new T.Vector3(),
  right = new T.Vector3(),
  up = new T.Vector3(0, 1, 0);
const weights = [20, 15, 6, 1];
const samples = 480,
  paths = new WeakMap();
const mix = (a, b, u) => a + (b - a) * u;
function makePath(keys) {
  const raw = new Float64Array((samples + 1) * 8);
  const path = new Float32Array((samples + 1) * 9);
  const start = keys[0][0],
    span = keys.at(-1)[0] - start;
  const lane = span === 1;
  let knot = 0;
  for (let j = 0; j <= samples; j++) {
    const t = start + (span * j) / samples;
    while (knot < keys.length - 2 && t > keys[knot + 1][0]) knot++;
    const a = keys[knot],
      b = keys[knot + 1],
      before = keys[knot - 1] || a,
      after = keys[knot + 2] || b;
    const dt = b[0] - a[0],
      x = (t - a[0]) / dt;
    for (let k = 1; k <= 8; k++) {
      const l = ((b[k] - before[k]) * dt) / (b[0] - before[0]);
      const r = ((after[k] - a[k]) * dt) / (after[0] - a[0]);
      raw[j * 8 + k - 1] =
        mix(a[k], b[k], x * x * (3 - 2 * x)) +
        x * (1 - x) * (l * (1 - x) - r * x);
    }
  }
  let metres = 0;
  for (let j = 0; j <= samples; j++) {
    // The operator turns their head a moment before shifting weight.
    const blend = Math.min(1, j / 30, (samples - j) / 30);
    const radius = (lane ? 33 : span < 1 ? 10 : 8) * blend;
    const base = 9 * j;
    for (let k = 0; k < 8; k++) {
      const aim = k >= 3 && k < 6;
      const centre = j + (aim ? (lane ? 4 : 1.45) : 0) * blend;
      const width = radius * (aim ? 1.27 : 1);
      let value = 0;
      // Symmetric seven-point kernel. Narrow it to zero at each door.
      for (let d = -3; d <= 3; d++) {
        const sample = Math.max(0, Math.min(samples, centre + (width * d) / 3));
        const i = Math.min(samples - 1, Math.floor(sample));
        const weight = weights[Math.abs(d)] / 64;
        value += weight * mix(raw[i * 8 + k], raw[i * 8 + k + 8], sample - i);
      }
      path[base + k] = value;
    }
    if (j)
      metres += Math.hypot(
        path[base] - path[base - 9],
        path[base + 2] - path[base - 7],
      );
    path[base + 8] = metres;
  }
  paths.set(keys, path);
  return path;
}
export function follow(keys, t, camera) {
  const path = paths.get(keys) || makePath(keys);
  const start = keys[0][0],
    span = keys.at(-1)[0] - start;
  const fraction = Math.min(1, Math.max(0, (t - start) / span));
  const index = Math.min(samples - 1, Math.floor(fraction * samples));
  const f = fraction * samples - index,
    offset = index * 9;
  const value = (k) => mix(path[offset + k], path[offset + k + 9], f);
  camera.position.set(value(0), value(1), value(2));
  subject.set(value(3), value(4), value(5));
  const metres = value(8);
  const focus = camera.position.distanceTo(subject);
  const travel = metres * (Math.PI / 0.717) + 0.21 * Math.sin(metres * 1.93);
  const ease = Math.min(1, fraction * 8, (1 - fraction) * 8);
  // Dampen the operator's stride as the lens dips to the street or closes
  // on a small object. Move on the camera's right axis through each turn.
  const balance =
    ease *
    ease *
    (3 - 2 * ease) *
    Math.min(1, focus * 0.45) *
    Math.min(1, camera.position.y * 0.86) *
    (start === 0 ? 1 : 0.49);
  const sway =
    (0.018 * Math.sin(travel) + 0.0045 * Math.sin(0.63 * metres)) * balance;
  const rise =
    (0.009 * Math.cos(2 * travel - 0.54) + 0.0027 * Math.sin(travel + 0.49)) *
    balance;
  right.subVectors(subject, camera.position).cross(up).normalize();
  camera.position.addScaledVector(right, sway);
  camera.position.y += rise;
  subject.addScaledVector(right, 0.58 * sway);
  subject.y += 0.61 * rise;
  camera.lookAt(subject);
  camera.rotateZ(value(7) * 0.78 + 0.0032 * balance * Math.sin(travel - 0.56));
  camera.fov = value(6);
  camera.updateProjectionMatrix();
  return camera.position.distanceTo(subject);
}
const alley = (m) => [
  [0, 0.45, 4.53, 10.64, -0.4, 2.22, 3.8, 57, -0.11],
  [0.115, 0.16, 2.25, 7.88, -0.34, 2.16, 1.39, 55, -0.043],
  [0.188, 0.02, 1.49, 5.84, m ? -0.78 : -1.32, 1.37, 2.14, 52, 0.024],
  [0.269, -0.63, 1.31, 3.92, -1.92, 1.41, 2.74, m ? 54 : 47, 0.04],
  [0.323, -0.79, 1.255, 3.37, -1.93, 1.42, 2.76, m ? 52 : 42, 0.017],
  [0.389, -0.49, 1.13, 3.11, m ? -1.86 : -1.66, 0.92, 1.23, 54, -0.036],
  [0.468, 0.09, 0.43, 2.48, -0.07, 0.15, -0.43, 54, -0.058],
  [0.538, 0.28, 0.39, 1.92, 0.16, 0.48, -2.14, 49, -0.034],
  [0.644, -0.19, 1.54, 1.44, 0.49, 1.93, -4.76, 47, 0.015],
  [
    0.735,
    m ? 1.19 : 0.035,
    m ? 0.86 : 1.75,
    m ? 1.45 : -0.64,
    m ? 1.32 : 0.035,
    m ? 0.86 : 1.75,
    -5,
    43,
    0,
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
    0,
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
    -0.017,
  ],
  [0.882, 0.54, 1.48, -2.31, 2.1, 1.63, -4.19, 53, -0.009],
  [0.904, 0.67, 1.56, -3.13, 2.86, 1.66, -3.84, 56, 0.005],
  [0.925, 1.08, 1.53, -3.6, 3.45, 1.57, -3.75, 58, 0.003],
  [0.956, 2.28, 1.49, -3.75, 4, 1.49, -3.75, m ? 67 : 60, 0],
];
// Meet the regulars at eye level, with the shoji on the right, before moving
// laterally to the dish, then ease the height down to the glass.
const cafe = (m) => [
  [0.956, 1.57, 1.69, 3.55, 2.49, 1.51, 0.42, m ? 63 : 58, 0.003],
  [1.073, 1.49, 1.566, 3.26, 1.86, 1.365, 0.901, m ? 60 : 49, -0.013],
  [1.169, 1.21, 1.485, 2.952, 1.757, 1.352, 0.914, m ? 62 : 46, -0.008],
  [
    1.248,
    0.565,
    1.47,
    2.791,
    m ? 2.39 : 1.947,
    1.42,
    0.682,
    m ? 60 : 50,
    0.004,
  ],
  [1.341, -0.594, 1.512, 2.43, 0.72, 1.38, -0.225, m ? 55 : 52, 0.014],
  [1.408, -0.952, 1.533, 2.2, 0.08, 1.33, -0.294, m ? 54 : 51, 0.008],
  [1.477, -0.611, 1.464, 1.61, 0.22, 1.236, 0.09, m ? 52 : 47, -0.004],
  [1.536, -0.14, 1.363, 0.979, 0.266, 1.151, 0.178, m ? 48 : 41, -0.012],
  [
    1.574,
    0.047,
    1.32,
    m ? 0.947 : 0.817,
    m ? 0.292 : 0.317,
    1.146,
    0.203,
    m ? 51 : 38,
    -0.008,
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
    0.001,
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
    0.005,
  ],
  [
    1.661,
    0.423,
    1.232,
    0.784,
    m ? 0.666 : 0.735,
    1.179,
    0.147,
    m ? 48 : 38,
    0.006,
  ],
  [1.727, 0.656, 1.192, 0.657, m ? 0.622 : 0.718, 1.174, 0.158, m ? 48 : 37, 0],
  [
    1.816,
    1.116,
    1.336,
    1.035,
    m ? 0.59 : 0.68,
    1.244,
    0.053,
    m ? 52 : 42,
    -0.006,
  ],
  [1.95, 1.789, 1.52, 1.956, 0.33, 1.424, -0.331, m ? 58 : 49, 0],
  [2.13, 2.13, 1.62, 2.67, 0.12, 1.469, -0.409, m ? 60 : 51, 0],
];
const tracks = [
  [alley(false), cafe(false)],
  [alley(true), cafe(true)],
];
export function filmCamera(camera, t, mobile) {
  return follow(tracks[+mobile][+(t >= 0.956)], t, camera);
}
