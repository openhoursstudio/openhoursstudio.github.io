// Standalone, in-memory check. Leaves the stage runtime untouched.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const { gzipSync } = require("node:zlib");

const limits = require("./gesture-tracks.json");
const packed = buildSync({
  absWorkingDir: __dirname,
  bundle: true,
  minify: true,
  format: "esm",
  write: false,
  entryPoints: ["gesture.js"],
}).outputFiles[0].contents;
const close = (a, b, tol = 1e-5) =>
  assert(Math.abs(a - b) < tol, a + " vs " + b);

function check(v, scale) {
  for (let i = 0; i < 4; i++) {
    const value = v.getComponent(i);
    assert(Number.isFinite(value) && Math.abs(value) <= scale[i] + 1e-7);
  }
}
(async () => {
  const { Vector4 } = await import("three");
  const vector = () => new Vector4(0, 0, 0, 0);
  const zero = vector();
  const { sampleBow, sampleConversation } = await import(
    "data:text/javascript;base64," + Buffer.from(packed).toString("base64")
  );
  const bow = vector(),
    a = vector(),
    b = vector();
  const peak = { bend: 0, bendTime: 0, neck: 0, neckTime: 0 };
  for (let i = -240; i < 600; i++) {
    const t = i / 240;
    sampleBow(t, bow);
    check(bow, limits.staffScale);
    if (t <= 0.21 || t >= 1.69) assert(bow.equals(zero));
    if (bow.x > peak.bend) {
      peak.bend = bow.x;
      peak.bendTime = t;
    }
    if (bow.y > peak.neck) {
      peak.neck = bow.y;
      peak.neckTime = t;
    }
  }
  close(peak.bend, 0.236, 0.002);
  close(peak.neck, 0.088, 0.002);
  assert(peak.bendTime > 0.6 && peak.bendTime < 1);
  assert(peak.neckTime > peak.bendTime + 0.06);
  const oldA = vector(),
    oldB = vector();
  const period = 13.46,
    count = 6400;
  let maxRate = 0,
    difference = 0;
  sampleConversation(0, oldA, oldB);
  for (let i = 1; i <= count; i++) {
    sampleConversation((i / count) * period, a, b);
    check(a, limits.guestScale);
    check(b, limits.guestScale);
    maxRate = Math.max(
      maxRate,
      (oldA.sub(a).length() * count) / period,
      (oldB.sub(b).length() * count) / period,
    );
    difference += Math.abs(a.y - b.y) / count;
    oldA.copy(a);
    oldB.copy(b);
  }
  assert(maxRate < 4);
  assert(difference > 0.02);
  for (const t of [0, 0.001, 3.4, 7.4, 13.459, -0.04]) {
    sampleConversation(t, oldA, oldB);
    sampleConversation(t + period, a, b);
    close(oldA.sub(a).length(), 0);
    close(oldB.sub(b).length(), 0);
  }
  for (const t of [-1, 0, NaN, Infinity]) {
    sampleBow(t, bow);
    assert(bow.equals(zero));
    sampleConversation(t, a, b);
    check(a, limits.guestScale);
    check(b, limits.guestScale);
  }
  console.log("CMU retarget OK", peak, {
    maxRate,
    difference,
    bytes: packed.length,
    gzip: gzipSync(packed).length,
  });
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
