import * as T from "three/src/Three.js";

// Each knot is [travel, eye xyz, subject xyz, vertical field of view, roll].
// Nonuniform Hermite tangents slow the camera at the details without
// restarting the whole move at each stop.
const subject = new T.Vector3(),
  pose = new Float32Array(8);
function follow(keys, t, camera) {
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
  subject.fromArray(pose, 3);
  camera.lookAt(subject);
  camera.rotateZ(pose[7]);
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
  [0.956, 1.34, 1.57, -2.47, 2.92, 1.45, -4.04, 48, -0.008],
];
const cafe = (m) => [
  [0.956, -2.32, 1.69, 3.89, -0.34, 1.36, -0.62, m ? 64 : 58, 0],
  [1.108, -1.69, 1.54, 3.39, 0.03, 1.43, -0.54, m ? 60 : 54, 0],
  [1.186, -1.14, 1.39, 2.48, 0.11, 1.37, -0.395, m ? 54 : 50, 0],
  [1.27, -0.29, 1.27, 1.35, 0.58, 1.23, 0.08, m ? 50 : 43, 0],
  [1.361, 0.423, 1.232, 0.784, m ? 0.688 : 0.735, 1.185, 0.147, m ? 48 : 38, 0],
  [1.427, 0.656, 1.192, 0.657, m ? 0.622 : 0.718, 1.174, 0.158, m ? 48 : 37, 0],
  [1.516, 1.116, 1.336, 1.035, m ? 0.59 : 0.68, 1.244, 0.053, m ? 52 : 42, 0],
  [1.65, 1.789, 1.52, 1.956, 0.33, 1.424, -0.331, m ? 58 : 49, 0],
  [1.83, 2.13, 1.62, 2.67, 0.12, 1.469, -0.409, m ? 60 : 51, 0],
];
const tracks = [
  [alley(false), cafe(false)],
  [alley(true), cafe(true)],
];
export function filmCamera(camera, t, mobile) {
  return follow(tracks[+mobile][+(t >= 0.956)], t, camera);
}
