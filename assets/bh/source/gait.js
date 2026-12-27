import { Vector4 } from "three/src/Three.js";
import { cycle } from "./gait-capture";

const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Periodic Catmull-Rom, millimetres / milliradians. No allocations per tick.
function track(phase, channel) {
  const s = phase * 32;
  const i = Math.floor(s);
  const t = s - i;
  const a = cycle[((i - 1) & 31) * 12 + channel];
  const b = cycle[(i & 31) * 12 + channel];
  const c = cycle[((i + 1) & 31) * 12 + channel];
  const d = cycle[((i + 2) & 31) * 12 + channel];
  return (
    0.001 *
    (b +
      0.5 *
        t *
        (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))))
  );
}

function foot(ankle, u, channel, stride, walk, hipZ) {
  const air = smooth(0.54, 0.66, u) * (1 - smooth(0.915, 0.99, u));
  const angle = track(u, channel + 2);
  // This boot has a longer, stiffer toe than the subject's foot.
  // On the trailing foot, retain heel lift on a split-stance pause. The
  // visitor settles onto the forward leg without dropping both hips.
  const support =
    smooth(0.29, 0.54, u) * (1 - smooth(0.56, 0.69, u)) +
    0.62 * (1 - smooth(0, 0.09, u) + smooth(0.88, 0.96, u));
  const pitch =
    angle * (angle < 0 ? 0.56 : 0.83) * (walk + support * (1 - walk));
  const pivot = pitch < 0 ? -0.205 : 0.097;
  const sin = Math.sin(pitch);
  const arc = 1 - Math.cos(pitch);
  // Keep the bearing point fixed in world space. The ankle rolls around the
  // heel, then over the toe. Only the free leg can settle during a greeting.
  const plant = (u - 0.25 - smooth(0.67, 0.86, u)) * stride;
  const settle = 1 - 0.66 * (1 - walk) * (1 - smooth(0.8, 0.93, u));
  const swing = track(u, channel) * stride * settle;
  const z =
    plant + air * (swing - plant) + (1 - air) * (0.09 * sin + pivot * arc);
  const floor = pivot * sin - 0.09 * arc;
  const clearance = track(u, channel + 1) * walk;
  const rise = floor + air * Math.max(0.012 * walk, clearance - floor);
  ankle.set(rise, z, pitch, hipZ);
  // Reserve a slight knee bend even when both boots are down.
  return rise + Math.sqrt(0.754 ** 2 - (z - hipZ) ** 2) - 0.754;
}

function solve(angles, ankle, lift) {
  // Sagittal two-link IK using the exact knee, cuff and hip from amagasa.py.
  const dy = 0.754 + lift - ankle.x,
    dz = ankle.w - ankle.y;
  const length = Math.hypot(dy, dz);
  const along = (length * length + 0.357 ** 2 - 0.397 ** 2) / (2 * length);
  const bend = Math.sqrt(Math.max(0, 0.357 ** 2 + 0.03 ** 2 - along * along));
  const ky = (along * dy + bend * dz) / length;
  const kz = (along * dz - bend * dy) / length;
  angles.set(
    ky + 0.092 + ankle.x,
    kz + ankle.y,
    Math.atan2(kz, ky) + Math.atan2(0.03, 0.357),
    Math.atan2(dz - kz, dy - ky) - Math.atan2(0.03, 0.397),
  );
}

function lower(a, b) {
  const overlap = Math.max(0, 0.018 - Math.abs(a - b));
  return Math.min(a, b) - (overlap * overlap) / 0.072;
}

export function createGait() {
  const torso = new Vector4(),
    sleeve = new Vector4();
  const bootR = new Vector4(),
    bootL = new Vector4();
  const kneeR = new Vector4(),
    kneeL = new Vector4();
  let last = -1,
    route,
    weight;
  return {
    uniforms: {
      torso: { value: torso },
      sleeve: { value: sleeve },
      bootR: { value: bootR },
      bootL: { value: bootL },
      kneeR: { value: kneeR },
      kneeL: { value: kneeL },
    },
    pose(time, morning, greet) {
      const pause = smooth(0.04, 0.4, greet) - smooth(1.92, 2.38, greet);
      if (time === last && route === morning && pause === weight) return;
      last = time;
      route = morning;
      weight = pause;
      const walk = 1 - pause;
      const period = morning ? 1.17 : 1.11;
      const clock = time / period + 0.5 * morning;
      const phase = clock - Math.floor(clock);
      const twist = track(phase, 2) * walk;
      const hipZ = 0.08 * Math.sin(twist);
      const right = foot(bootR, phase, 6, 1.1 * period, walk, -hipZ);
      const left = foot(bootL, (phase + 0.5) % 1, 9, 1.1 * period, walk, hipZ);
      const lift = lower(lower(right, left), (track(phase, 1) - 0.025) * walk);
      solve(kneeR, bootR, lift);
      solve(kneeL, bootL, lift);
      // Settle over the forward foot at a stop. Fade through neutral
      // when the feet meet, including the mirrored second crossing.
      const bearing = Math.tanh((bootR.y - bootL.y) * 4.2);
      torso.set(
        track(phase, 0) * walk + 0.019 * bearing * pause,
        lift,
        track(phase, 3) * walk - 0.58 * twist,
        twist,
      );
      sleeve.set(
        (0.1 + 0.93 * track(phase, 4)) * walk,
        0.64 * track(phase, 5) * walk,
        phase * 2 * Math.PI,
        pause,
      );
    },
  };
}
