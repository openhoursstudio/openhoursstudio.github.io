// CMU Graphics Lab performances 113_02, 18_08 and 19_08. See GESTURE.md.
// Decoded once. No bone textures, network fetch, or per-frame allocation.
import tracks from "./gesture-tracks.json";

function unpack(encoded, scale) {
  const bytes = atob(encoded);
  const table = new Float32Array(bytes.length);
  for (let i = 0; i < table.length; i++) {
    table[i] = ((bytes.charCodeAt(i) - 128) * scale[i % 4]) / 127;
  }
  return table;
}

const bow = unpack(tracks.staff, tracks.staffScale);
const left = unpack(tracks.left, tracks.guestScale);
const right = unpack(tracks.right, tracks.guestScale);

// Monotone cubic Hermite interpolation. A tangent vanishes at a reversal,
// keeping the eyes and held drink inside their authored angular limits.
const slope = (a, b) => (a * b > 0 ? (2 * a * b) / (a + b) : 0);

function sample(data, position, loop, out) {
  const frame = Math.floor(position);
  const t = position - frame;
  const i = frame * 4;
  const n = data.length;
  const prev = i > 0 ? i - 4 : loop ? n - 4 : 0;
  const next = (i + 4) % n;
  const after = loop ? (i + 8) % n : Math.min(i + 8, n - 4);
  const blend = t * t * (3 - 2 * t);
  const s0 = t * (1 - t) * (1 - t);
  const s1 = t * t * (t - 1);
  for (let c = 0; c < 4; c++) {
    const a = data[i + c];
    const b = data[next + c];
    const d = b - a;
    out.setComponent(
      c,
      a +
        blend * d +
        s0 * slope(a - data[prev + c], d) +
        s1 * slope(d, data[after + c] - b),
    );
  }
}

// Radians: trunk forward, neck down relative to trunk, head yaw, head roll.
// The return to work is clipped at zero velocity, including reverse entry.
export function sampleBow(since, motion) {
  const phase = (since - 0.21) / 1.48;
  if (!(phase > 0 && phase < 1)) {
    motion.set(0, 0, 0, 0);
    return;
  }
  sample(bow, phase * (bow.length / 4 - 1), false, motion);
}

// The actors were recorded together. Advance both against the shot's
// dialogue clock. The caller fades these deltas during the interactive toast.
export function sampleConversation(seconds, guestA, guestB) {
  const phase = Number.isFinite(seconds) ? seconds / 13.46 : 0;
  const count = left.length / 4;
  const position = ((phase - Math.floor(phase)) * count) % count;
  sample(left, position, true, guestA);
  sample(right, position, true, guestB);
}
