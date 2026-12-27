// The same clip must reach the same viseme irrespective of render cadence,
// Web Audio output latency or the time base used while muted.
const assert = require("node:assert/strict");
const bundled = require("esbuild").buildSync({
  absWorkingDir: __dirname,
  bundle: true,
  entryPoints: ["performance.js"],
  write: false,
  platform: "node",
  format: "cjs",
});
const instance = { exports: {} };
new Function("module", "exports", bundled.outputFiles[0].text)(
  instance,
  instance.exports,
);
const {
  act,
  voiceStart,
  voiceStop,
  articulate,
  speaking,
  resetCast,
  inDialogue,
} = instance.exports;
const schedule = {
  greet: [[0, 0.26, "walker"]],
  morning: [[11, 0.26, "morning"]],
  talk0: [[3, 0, "regularA"]],
  talk1: [[4, 0, "regularA"]],
  talk2: [[5, 0, "regularB"]],
  talk3: [[6, 0, "regularB"]],
  cheers: [
    [1, 0.36, "regularA"],
    [2, 0.45, "regularB"],
  ],
  host: [
    [7, 0.06, "bar"],
    [8, 1.12, "bar"],
  ],
  welcome: [[9, 0, "hotaru"]],
  coffee: [[10, 0, "kaede"]],
};
const snapshot = () =>
  Object.values(speaking).flatMap((u) => u.value.toArray());
function idle() {
  assert.ok(!inDialogue());
  assert.ok(snapshot().every((v) => v === 0));
}
const ctx = { currentTime: 0, outputLatency: 0.09, state: "running" };
const peaks = Array(12).fill(0);
let checks = 0;
for (const [cue, lines] of Object.entries(schedule)) {
  resetCast();
  const ref = [];
  act(cue, 3);
  for (let i = 0; i <= 300; i++) {
    const t = i / 100;
    articulate(3 + t);
    const s = snapshot();
    ref.push(s);
    assert.ok(s.every((x) => x >= 0 && x <= 1));
    for (const [role, { value }] of Object.entries(speaking)) {
      const current = lines
        .filter(([id, delay, name]) => name === role && delay <= t)
        .at(-1);
      if (!current) assert.ok(value.lengthSq() < 1e-12);
      else {
        const id = current[0];
        peaks[id] = Math.max(peaks[id], value.x);
      }
    }
  }
  idle();
  act(cue, 3);
  for (const [id, delay] of lines) voiceStart(ctx, id, 10 + delay);
  // Jump over a block of frames and never advance the scene clock.
  for (let i = 0; i <= 300; i += i === 120 ? 43 : 1) {
    ctx.currentTime = 10 + i / 100 + 0.09;
    articulate(3);
    assert.ok(
      snapshot().every((v, j) => Math.abs(v - ref[i][j]) < 0.00001),
      cue + " at " + i,
    );
    checks++;
  }
  idle();
}
assert.ok(
  peaks.every((p) => p > 0.27),
  JSON.stringify(peaks),
);
voiceStart(ctx, 7, 0);
ctx.getOutputTimestamp = () => ({
  contextTime: 0.456,
  performanceTime: performance.now(),
});
ctx.currentTime = 0.625;
articulate(10);
assert.ok(
  speaking.bar.value.w > 0.92 && speaking.bar.value.x < 0.06,
  "m in irasshaimase",
);
ctx.getOutputTimestamp = () => ({
  contextTime: 0.1,
  performanceTime: performance.now() - 5000,
});
ctx.currentTime = 0.619;
articulate(10);
assert.ok(speaking.bar.value.x > 0.35, "stale output timestamp uses latency");
voiceStop(ctx);
idle();
voiceStart(ctx, 0, 0.5);
ctx.state = "suspended";
articulate(100);
idle();
act("cheers", 1);
articulate(1.89);
assert.ok(speaking.regularB.value.x > 0.35);
act("coffee", 3);
assert.equal(speaking.regularB.value.lengthSq(), 0);
resetCast();
idle();
console.log({ checks, peakJaw: peaks.map((x) => x.toFixed(2)) });
