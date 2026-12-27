import { serviceFocus, tableFocus } from "./cervical";
import clips from "./counter-tracks.json";

// 113_02, 18_08, 19_08. See GESTURE.md and counter-motion-bake.py. These
// channels follow the same source phases as the existing spine/neck tracks.
const tracks = clips.map(({ scale, data }) => {
  const bytes = atob(data);
  const values = new Float32Array(bytes.length);
  for (let i = 0; i < bytes.length; i++)
    values[i] = (scale[i % scale.length] * (bytes.charCodeAt(i) - 128)) / 127;
  return values;
});

function ease(t) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
}

// Cubic B-spline. The same contact is approached from either direction
// without overshooting its excursion. A non-looping clip has rest handles.
function sample(data, out, phase, loop) {
  if (!Number.isFinite(phase) || (!loop && (phase <= 0 || phase >= 1))) {
    out.fill(0);
    return;
  }
  const d = out.length,
    n = data.length;
  const count = n / d;
  const u = loop
    ? ((phase - Math.floor(phase)) * count) % count
    : phase * (count - 1);
  const k = Math.floor(u),
    t = u - k;
  const b = k * d,
    a = b > 0 ? b - d : loop ? n - d : 0;
  const c = (b + d) % n,
    e = loop ? (c + d) % n : Math.min(c + d, n - d);
  const wa = (1 - t) ** 3 / 6,
    we = t ** 3 / 6;
  const wb = (4 - 6 * t * t + 3 * t ** 3) / 6,
    wc = 1 - wa - wb - we;
  const gain = loop ? 1 : ease(u) * ease(n / d - 1 - u);
  for (let i = 0; i < d; i++) {
    out[i] =
      gain *
      (wa * data[a + i] +
        wb * data[b + i] +
        wc * data[c + i] +
        we * data[e + i]);
  }
}

// A phrase changes the set of the shoulders. Two low-pass stages stop
// consonants from shaking the chest. Input is the *audible* viseme clock,
// including its muted equivalent. A replay clears previous performance energy.
function phrasing(speech) {
  let previous,
    attack = 0,
    weight = 0;
  return (time) => {
    const dt = time - previous;
    previous = time;
    if (dt === 0) return weight;
    const mouth = speech.value;
    const goal = Math.min(1, 1.57 * mouth.x + 0.46 * mouth.y + 0.32 * mouth.z);
    if (!(dt > 0 && dt < 0.32)) {
      attack = weight = 0;
    } else {
      const f = 1 - Math.exp(-dt * (goal > attack ? 11 : 4.5));
      attack += f * (goal - attack);
      weight += (attack - weight) * (1 - Math.exp(-dt * 8.5));
    }
    return weight;
  };
}

const vec = () => ({ value: new Float32Array(4) });
const distance = 1.526;
const steps = 8;
const heading = (u) => -0.19 - 0.67 * Math.sin(u * Math.PI);

// Leaving for the prep station: alternating transfers. For each foot
// lock a mark in room space through the stance phase. Transform it back
// through both the moving counter position and the actor's changing heading.
// Each swing starts and ends at zero velocity, even when scrolling backward.
function step(out, u, side) {
  const cycle = u * steps - (side > 0 ? 1 : 0);
  const k = 2 * Math.floor(cycle * 0.5);
  const first = side > 0 ? k + 1 : k;
  const a = first <= 1 ? 0 : (first - 0.5) / steps;
  const b = first < 0 ? 0 : first >= steps - 2 ? 1 : (first + 1.5) / steps;
  const f = Math.min(1, cycle - k);
  const mark = a + (b - a) * ease(f);
  const yaw = heading(u),
    turn = heading(mark);
  const x = side * 0.125,
    z = -0.035;
  const strideX = x + 0.025 * side * Math.sin(mark * Math.PI);
  const dx =
    distance * (u - mark) + Math.cos(turn) * strideX + Math.sin(turn) * z;
  const dz = -Math.sin(turn) * strideX + Math.cos(turn) * z;
  out[0] = Math.cos(yaw) * dx - Math.sin(yaw) * dz - x;
  out[1] = 0.044 * (4 * f * (1 - f)) ** 2;
  out[2] = Math.sin(yaw) * dx + Math.cos(yaw) * dz - z;
  out[3] = yaw - turn;
}

export function serviceMotion(speech, bar = false) {
  const focusTrack = serviceFocus(bar);
  const voice = phrasing(speech);
  const channel = new Float32Array(8);
  const phonation = { value: 0 };
  const pelvis = vec(),
    upperBody = vec(),
    leftStep = vec(),
    rightStep = vec();
  return {
    uniforms: { pelvis, upperBody, leftStep, rightStep, phonation, ...focusTrack.uniforms },
    pose(t, since, cafe, leave = 0) {
      focusTrack.sample(t, since, cafe, leave);
      sample(tracks[0], channel, (since - 0.21) / 1.48, false);
      const chest = voice(t);
      // Settle into work on one foot, pause for eye contact, transfer once
      // toward the other foot. Leave long still intervals between transfers.
      const phase = (t + (cafe ? 3.52 : 0)) % 12.6;
      const shift =
        ease((phase - 1.69) / 1.9) - ease((phase - 7.21) / 2.6) - 0.43;
      const focus = ease(since / 0.37) - ease((since - 1.79) / 0.88);
      const transfer = shift * (1 - focus) * (cafe ? -0.033 : 0.038);
      const gait = Math.sin(leave * Math.PI);
      const stride = Math.sin(steps * leave * Math.PI);
      const weight = transfer + channel[0] + gait * 0.021 * stride;
      const load = gait * (0.016 + 0.012 * (1 - stride * stride));
      pelvis.value[0] = weight;
      pelvis.value[1] = channel[1] - load;
      pelvis.value[2] = channel[2];
      pelvis.value[3] = channel[3];
      upperBody.value[0] = channel[4];
      upperBody.value[1] = channel[5] - 0.42 * transfer;
      upperBody.value[2] = channel[6] - 1.32 * transfer + 0.037 * gait * stride;
      upperBody.value[3] = channel[7] + 0.69 * transfer;
      phonation.value = chest;
      if (leave > 0 && leave < 1) {
        step(rightStep.value, leave, -1);
        step(leftStep.value, leave, 1);
      } else {
        rightStep.value.fill(0);
        leftStep.value.fill(0);
      }
    },
    place(actor, leave) {
      actor.position.x = 0.38 - distance * leave;
      actor.rotation.y = heading(leave);
    },
  };
}

export function seatedMotion(one, two) {
  const focusTrack = tableFocus();
  const a = phrasing(one),
    b = phrasing(two);
  const near = new Float32Array(5),
    far = new Float32Array(5);
  const turnA = vec(),
    turnB = vec(),
    exchange = vec();
  return {
    uniforms: { turnA, turnB, exchange, ...focusTrack.uniforms },
    pose(time) {
      focusTrack.sample(time);
      const phase = time / 13.46;
      sample(tracks[1], near, phase, true);
      sample(tracks[2], far, phase, true);
      for (let i = 0; i < 4; i++) {
        turnA.value[i] = near[i];
        turnB.value[i] = far[i];
      }
      exchange.value[0] = a(time);
      exchange.value[1] = b(time);
      exchange.value[2] = near[4];
      exchange.value[3] = far[4];
    },
  };
}
