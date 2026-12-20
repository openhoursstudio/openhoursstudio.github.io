import * as T from "three/src/Three.js";

// Each knot is [travel, eye xyz, subject xyz, vertical field of view, roll].
// Nonuniform Hermite tangents slow the camera at the details without
// restarting the whole move at each stop.
const subject = new T.Vector3(),
  pose = new Float32Array(8);
export function follow(keys, t, camera) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i],
    b = keys[i + 1],
    before = keys[i - 1] || a,
    after = keys[i + 2] || b;
  const dt = b[0] - a[0],
    x = Math.min(1, Math.max(0, (t - a[0]) / dt));
  for (let k = 1; k <= 8; k++) {
    const l = ((b[k] - before[k]) * dt) / (b[0] - before[0]),
      r = ((after[k] - a[k]) * dt) / (after[0] - a[0]);
    pose[k - 1] =
      a[k] +
      (b[k] - a[k]) * x * x * (3 - 2 * x) +
      x * (1 - x) * (l * (1 - x) - r * x);
  }
  camera.position.fromArray(pose);
  // A small, continuous sway of the rig. Zero at both ends of each track.
  const scale = Math.sin(
    Math.PI *
      Math.min(
        1,
        Math.max(0, (t - keys[0][0]) / (keys[keys.length - 1][0] - keys[0][0])),
      ),
  );
  // Travel distance, not time, controls the footfall. A lateral rock
  // every two strides and a subtler vertical impulse on each step.
  const street = keys[0][0] === 0;
  const gait = t * (street && keys[keys.length - 1][0] === 1 ? 17.95 : 31.6);
  const drift = (street ? 0.019 : 0.005) * scale * Math.sin(gait);
  camera.position.x += drift;
  camera.position.y +=
    scale *
    ((street ? 0.01 : 0.002) * Math.cos(2 * gait) + 0.002 * Math.sin(23 * t));
  subject.fromArray(pose, 3);
  subject.x += drift * 0.36;
  camera.lookAt(subject);
  camera.rotateZ(
    pose[7] + (street ? 0.0038 : 0.0015) * scale * Math.sin(gait - 0.4),
  );
  camera.fov = pose[6];
  camera.updateProjectionMatrix();
  return camera.position.distanceTo(subject);
}
const alley = (m) => [
  [0, 0.45, 4.76, 10.64, -0.4, 1.04, 3.8, 56, -0.11],
  [0.115, 0.16, 2.38, 7.88, -0.34, 1.64, 1.39, 53, -0.043],
  [0.188, 0.02, 1.49, 5.84, -1.32, 1.37, 2.14, 52, 0.024],
  [0.269, -0.63, 1.31, 3.92, -1.92, 1.41, 2.74, m ? 54 : 47, 0.04],
  [0.323, -0.79, 1.255, 3.37, -1.93, 1.42, 2.76, m ? 52 : 42, 0.017],
  [0.389, -0.49, 1.13, 3.11, -1.52, 1.05, 1.23, 54, -0.036],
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
    m ? 1.31 : -0.93,
    m ? 1.32 : 0.14,
    m ? 0.82 : 1.84,
    -5,
    42,
    0,
  ],
  [
    0.875,
    m ? 1.21 : 0.39,
    m ? 1.03 : 1.78,
    m ? 0.87 : -1.64,
    m ? 1.56 : 1.12,
    1.55,
    -4.9,
    42,
    -0.017,
  ],
  [0.901, 0.57, 1.56, -2.99, 2.69, 1.72, -3.85, 56, 0.006],
  [0.925, 1.08, 1.53, -3.6, 3.45, 1.57, -3.75, 58, 0.003],
  [0.956, 2.28, 1.49, -3.75, 4, 1.49, -3.75, m ? 67 : 60, 0],
];
// Open on the shoji. Let the car cross behind the slats before moving
// laterally to the dish, then ease the height down to the glass.
const cafe = (m) => [
  [0.956, 1.56, 1.71, 3.46, 3.44, 1.64, 0.09, m ? 63 : 58, 0.003],
  [1.093, 1.35, 1.605, 2.85, 3.36, 1.71, 0.06, m ? 61 : 54, -0.013],
  [1.177, 0.98, 1.514, 2.57, m ? 3.16 : 2.87, 1.65, 0.09, m ? 58 : 51, -0.008],
  [1.244, 0.42, 1.46, 2.46, m ? 2.54 : 2.12, 1.59, -0.035, m ? 56 : 51, 0.004],
  [1.341, -0.653, 1.519, 2.38, 0.69, 1.4, -0.31, m ? 55 : 52, 0.014],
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
