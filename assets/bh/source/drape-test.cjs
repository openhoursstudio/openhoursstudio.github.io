// Exercise both crossings and all five seated/standing actors. No browser,
// pack rebuild or network needed. Run "node drape-test.cjs" from source.
const assert = require("node:assert/strict");
const { outputFiles } = require("esbuild").buildSync({
  absWorkingDir: __dirname,
  bundle: true,
  stdin: {
    resolveDir: __dirname,
    contents: `export * from "./drape"; export * from "./gait";
               export * from "./gesture";export {Vector4} from "three/src/Three.js";`,
  },
  write: false,
  platform: "node",
  format: "cjs",
});
const m = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(m, m.exports);
const {
  createStreetFabric,
  createServiceFabric,
  createGuestFabric,
  createGait,
  sampleConversation,
  sampleBow,
  Vector4,
} = m.exports;
let count = 0,
  stretch = 0,
  travel = 0,
  maximum = 0,
  cadenceDifference = 0;
const reference = new Map();
for (const fps of [120, 60, 30, 24, 12]) {
  const street = createStreetFabric();
  const service = [
    createServiceFabric(),
    createServiceFabric(),
    createServiceFabric(),
  ];
  const pair = createGuestFabric();
  const gait = createGait();
  const bow = new Vector4(),
    a = new Vector4(),
    b = new Vector4();
  const scarf = street.uniforms.knit.value;
  const sleeves = [
    pair.uniforms.guestFolds.value,
    ...service.map((s) => s.uniforms.workFolds.value),
  ];
  const peak = [0, 0, 0, 0];
  for (const route of [0, 1]) {
    for (let frame = 0; frame <= fps * 14; frame++) {
      const t = frame / fps;
      const greet = t < 1 || t > 3.5 ? -1 : t - 1;
      const foot = Math.min(t, 1.25) + Math.max(0, t - 3.15);
      gait.pose(foot, route, greet);
      const args = [foot, route, greet, gait.uniforms];
      street.pose(...args);
      const copy = scarf.slice();
      street.pose(...args); // puddle reflection, same simulation tick
      assert.deepEqual(scarf, copy);
      if (!frame) assert.ok(scarf.every((n) => n === 0));
      for (let k = 0; k < 16; k += 4) {
        // +Z is the inside of the coat. Each section is 84 mm long.
        const dx = scarf[k] - (k ? scarf[k - 4] : 0);
        const dy = -0.084 + scarf[k + 1] - (k ? scarf[k - 3] : 0);
        const dz = scarf[k + 2] - (k ? scarf[k - 2] : 0);
        stretch = Math.max(stretch, Math.abs(Math.hypot(dx, dy, dz) - 0.084));
        assert.ok(scarf[k + 2] <= 0 && dy < 0);
      }
      if (frame % (fps / 6) === 0 && fps >= 24) {
        const key = route * 1000 + (frame * 6) / fps;
        if (fps === 120) reference.set(key, copy);
        for (let i = 0; i < 16; i++)
          if (i % 4 !== 3)
            cadenceDifference = Math.max(
              cadenceDifference,
              Math.abs(copy[i] - reference.get(key)[i]),
            );
      }
      travel = Math.max(travel, Math.abs(scarf[12]));
      maximum = Math.max(maximum, -scarf[14]);
      sampleConversation(t, a, b);
      pair.pose(t, greet, a, b);
      sampleBow(greet, bow);
      for (let i = 0; i < 3; i++)
        service[i].pose(t, greet, bow, i === 0, i === 1);
      for (let i = 0; i < sleeves.length; i++) {
        const s = sleeves[i];
        assert.ok(s.every((n) => Number.isFinite(n) && Math.abs(n) <= 1));
        peak[i] = Math.max(peak[i], Math.abs(s[1]));
      }
      count++;
    }
  }
  assert.ok(peak.every((n) => n > 0.02));
  // No stored impulse survives a reversal or a tab suspension.
  street.pose(0, 1, -1, gait.uniforms);
  assert.ok(scarf.every((n) => n === 0));
  street.pose(1.7, 1, -1, gait.uniforms);
  assert.ok(scarf.every((n) => n === 0));
}
console.log({ count, stretch, travel, maximum, cadenceDifference });
assert.ok(stretch < 0.003);
assert.ok(
  travel > 0.01 && travel <= 0.053 && maximum > 0.02 && maximum <= 0.085,
);
assert.ok(cadenceDifference < 0.01);
