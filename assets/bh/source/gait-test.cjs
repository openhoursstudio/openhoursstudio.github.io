// Bound the two-link solve over a full cycle and through a greeting at
// any stride phase. Distances here are in metres, before world transforms.
const assert = require("node:assert/strict");
const { outputFiles } = require("esbuild").buildSync({
  absWorkingDir: __dirname,
  bundle: true,
  entryPoints: ["gait.js"],
  write: false,
  platform: "node",
  format: "cjs",
});
const result = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(result, result.exports);
const gait = result.exports.createGait();
let poses = 0,
  worstError = 0,
  minClearance = 1,
  maxClearance = 0,
  planted = 0;
for (const morning of [0, 1]) {
  const period = morning ? 1.17 : 1.11;
  for (const greeting of [-1, 0.08, 0.18, 0.32, 1, 2.22]) {
    const prev = {};
    for (let i = 0; i <= 2000; i++) {
      const time = (period * i) / 2000;
      gait.pose(time, morning, greeting);
      const { torso } = gait.uniforms;
      for (const side of ["R", "L"]) {
        const foot = gait.uniforms["boot" + side].value,
          knee = gait.uniforms["knee" + side].value;
        const offset = foot.z < 0 ? -0.205 : 0.097;
        const clearance =
          foot.x - offset * Math.sin(foot.z) + 0.09 * (1 - Math.cos(foot.z));
        minClearance = Math.min(minClearance, clearance);
        maxClearance = Math.max(maxClearance, clearance);
        const shin = Math.hypot(knee.x - 0.092 - foot.x, knee.y - foot.y);
        const thigh = Math.hypot(
          0.846 + torso.value.y - knee.x,
          foot.w - knee.y,
        );
        worstError = Math.max(
          worstError,
          Math.abs(shin - Math.hypot(0.357, 0.03)),
          Math.abs(thigh - Math.hypot(0.397, 0.03)),
        );
        const phase = (i / 2000 + morning * 0.5 + (side === "L" ? 0.5 : 0)) % 1;
        if (phase > 0.01 && phase < 0.53) {
          const anchor =
            foot.y -
            0.09 * Math.sin(foot.z) -
            offset * (1 - Math.cos(foot.z)) -
            time * 1.1;
          if (prev[side] !== undefined)
            assert.ok(Math.abs(prev[side] - anchor) < 0.000001);
          prev[side] = anchor;
          planted++;
        } else prev[side] = undefined;
      }
      poses++;
    }
  }
}
console.log({ poses, planted, minClearance, maxClearance, worstError });
assert.ok(poses === 24012 && planted > 24000);
assert.ok(minClearance >= -1e-7 && maxClearance > 0.025);
assert.ok(worstError < 0.001);
