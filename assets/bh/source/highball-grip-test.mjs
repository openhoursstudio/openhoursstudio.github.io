import { shapeHighballs } from "./highball-grip.mjs";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { openContour } from "./contours.mjs";
import assert from "node:assert/strict";
const bytes = gunzipSync(
  readFileSync(new URL("../kanpai.bin", import.meta.url)),
);
const view = new DataView(openContour(Uint8Array.from(bytes).buffer).raw);
const n = view.getUint16(4, true);
const rig = new Uint8Array(n * 2),
  pos = new Float32Array(n * 3),
  normal = new Int8Array(n * 3);
for (let i = 0; i < n; i++) {
  const k = 8 + i * 16;
  rig[2 * i] = view.getUint8(k + 9);
  rig[2 * i + 1] = view.getUint8(k + 10);
  for (let j = 0; j < 3; j++) {
    pos[3 * i + j] = view.getInt16(k + j * 2, true) / 12000;
    normal[3 * i + j] = view.getInt8(k + j + 6);
  }
}
const original = pos.slice();
shapeHighballs(pos, normal, rig, n);
const seat = [[], []];
for (let i = 0; i < n; i++) {
  const joint = rig[2 * i],
    code = rig[2 * i + 1],
    d = code % 8;
  const distance = Math.hypot(
    ...[0, 1, 2].map((k) => 1000 * (pos[3 * i + k] - original[3 * i + k])),
  );
  if ((joint !== 5 && joint !== 21) || code < 32 || d === 4) {
    assert.equal(distance, 0);
    continue;
  }
  const b = joint === 21;
  const s = b ? -1 : 1,
    h = b ? 0.93 : 1;
  const offset = [0, 1, 2].map(
    (k) => (view.getUint8(8 + i * 16 + 11 + k) - 128) / 16,
  );
  const pad = (seat[+b][d] ??= {
    minGap: 10,
    minRelaxed: 10,
    maxShift: 0,
    support: 0,
  });
  pad.maxShift = Math.max(pad.maxShift, distance);
  const x = (1000 * pos[3 * i] - (b ? 2255 : 1353)) * s - 377;
  const y = (1000 * pos[3 * i + 1] - 764) / h + 764;
  const z = 1000 * pos[3 * i + 2] - (b ? 975 : 940) - 177;
  const gap = (w) =>
    Math.hypot(x + w * offset[0], z + w * offset[2]) -
    34 -
    (y + w * offset[1] - 1112) / 31;
  pad.minGap = Math.min(pad.minGap, gap(0));
  pad.minRelaxed = Math.min(pad.minRelaxed, gap(1));
  if (Math.hypot(...offset) === 0 && gap(0) < 0.625) pad.support++;
}
for (const hand of seat) {
  assert.equal(hand.length, 4);
  for (const d of hand) {
    assert(d.minGap > 0.25 && d.minGap < 0.46 && d.minRelaxed > 0.25);
    assert(d.maxShift > 2.4 && d.maxShift < 11);
    assert(d.support >= 1);
  }
}
console.log(
  "Eight finger pads seated against both glasses. Contact range (mm)",
  Math.min(...seat.flat().map((p) => p.minGap)).toFixed(3),
  Math.max(...seat.flat().map((p) => p.minGap)).toFixed(3),
);
