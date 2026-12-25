import { Vector4 } from "three/src/math/Vector4.js";
import curves from "./articulation.json";

// Shared across all passes, mirrors and mobile detail levels. Decode exactly
// once, never perform spectrum analysis or joint searches on a visitor's device.
const table = curves.map((str) => {
  const bytes = atob(str);
  const data = new Float32Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) data[i] = bytes.charCodeAt(i) / 255;
  return data;
});
const role = [
  "walker",
  "regularA",
  "regularB",
  "regularA",
  "regularA",
  "regularB",
  "regularB",
  "bar",
  "bar",
  "hotaru",
  "kaede",
  "morning",
];
const faces = {};
export const speaking = {};
for (const name of role) {
  if (faces[name]) continue;
  const uniform = { value: new Vector4(0, 0, 0, 0) };
  faces[name] = { uniform, lead: -1, next: -1, cue: 0, after: 0, audio: null, sample: -1 };
  speaking[name] = uniform;
}
const roster = Object.values(faces);

// Shared clock for the listener and the lips. A missed, stopped or
// pre-empted line must never produce a reaction of its own.
export const tableLine = { id: -1, age: 0 };

function clear(f) {
  if (f.lead === tableLine.id) tableLine.id = -1;
  f.lead = f.next = -1;
  f.audio = null;
  f.uniform.value.set(0, 0, 0, 0);
}

// A double line belongs to one speaker, not two overlapping timers.
function start(id, at, audio) {
  const f = faces[role[id]];
  if (id === 8 && f.lead === 7 && f.audio === audio) {
    f.next = id;
    f.after = at;
  } else {
    f.lead = id;
    f.next = -1;
    f.cue = at;
    f.audio = audio;
    f.sample = -1;
    f.uniform.value.set(0, 0, 0, 0);
  }
}
// A single set of cue offsets for the muted performance and Web Audio.
export const casting = {
  greet: [[0, 0.26]],
  morning: [[11, 0.26]],
  cheers: [
    [1, 0.36],
    [2, 0.45],
  ],
  talk0: [[3, 0]],
  talk1: [[4, 0]],
  talk2: [[5, 0]],
  talk3: [[6, 0]],
  host: [
    [7, 0.06],
    [8, 1.12],
  ],
  welcome: [[9, 0]],
  coffee: [[10, 0]],
};
export function act(kind, time) {
  const cues = casting[kind];
  if (!cues) return;
  for (const f of roster) if (f.lead >= 0) clear(f);
  // With sound off the very same performances play against scene time.
  for (const [id, delay] of cues) start(id, time + delay, null);
}
export function voiceStart(ctx, id, time) {
  start(id, time, ctx);
}
export function voiceStop(ctx) {
  for (const f of roster) if (f.audio === ctx) clear(f);
}
export function inDialogue() {
  for (const f of roster) if (f.lead >= 0) return true;
  return false;
}
export function resetCast() {
  for (const f of roster) clear(f);
}
function audibleTime(ctx, frame) {
  const now = ctx.currentTime;
  const ts = ctx.getOutputTimestamp?.();
  // The face sampled here is seen only on a subsequent display refresh.
  // Look ahead at most one short frame, even after a long shader upload.
  const lead = Math.min(0.026, Math.max(0, frame));
  if (ts && ts.contextTime > 0 && ts.performanceTime > 0) {
    const elapsed = (performance.now() - ts.performanceTime) * 0.001;
    const sample = ts.contextTime + elapsed;
    // Audio hardware may report the last pre-suspend timestamp. Its
    // projection can look plausible for hundreds of ms after resuming.
    if (elapsed >= -0.03 && elapsed <= 0.25 &&
        sample <= now + 0.03 && sample >= now - 0.75)
      return Math.min(now, sample) + lead;
  }
  const latency = (ctx.baseLatency || 0) + (ctx.outputLatency || 0);
  return now - Math.min(0.35, Math.max(0, latency)) + lead;
}
// A pose every 20 ms, with a 60 ms animation handle and a 50 ms audio
// handle. Interpolate subframes. A delayed frame seeks instead of catching up.
export function articulate(sceneTime, frameSeconds = 0) {
  tableLine.id = -1;
  let context, audible;
  for (const f of roster) {
    if (f.lead < 0) continue;
    let now = sceneTime;
    if (f.audio) {
      if (f.audio.state !== "running") {
        clear(f);
        continue;
      }
      if (context !== f.audio) {
        context = f.audio;
        audible = audibleTime(context, frameSeconds);
      }
      // Route changes and coarse output timestamps must not replay a vowel.
      now = f.sample = Math.max(f.sample, audible);
    }
    if (f.next >= 0 && now >= f.after) {
      f.lead = f.next;
      f.cue = f.after;
      f.next = -1;
    }
    const data = table[f.lead];
    const u = (now - f.cue + 0.01) * 50;
    const a = Math.floor(u),
      offset = 4 * a;
    const v = f.uniform.value;
    if (offset + 7 >= data.length) {
      if (f.next === -1) clear(f);
      else v.set(0, 0, 0, 0);
    } else if (a < 0) v.set(0, 0, 0, 0);
    else {
      if (f.lead >= 3 && f.lead <= 6) {
        tableLine.id = f.lead;
        tableLine.age = now - f.cue;
      }
      const k = u - a,
        j = 1 - k;
      v.set(
        j * data[offset] + k * data[offset + 4],
        j * data[offset + 1] + k * data[offset + 5],
        j * data[offset + 2] + k * data[offset + 6],
        j * data[offset + 3] + k * data[offset + 7],
      );
    }
  }
}
