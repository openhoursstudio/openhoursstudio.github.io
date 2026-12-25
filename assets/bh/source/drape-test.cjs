// Exercise both crossings and all five seated/standing actors. No browser,
// pack rebuild or network needed. Run "node drape-test.cjs" from source.
const assert = require("node:assert/strict");
const { outputFiles } = require("esbuild").buildSync({
  absWorkingDir: __dirname,
  bundle: true,
  stdin: {
    resolveDir: __dirname,
    contents: `export * from "./drape"; export * from "./gait";
               export * from "./counter-motion";export * from "./respiration";export * from "./performance";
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
  createRespiration,
  speaking,
  seatedMotion,
  serviceMotion,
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
const fabricReference = new Map();
let fitCadence = 0,
  maxShear = 0,
  panelCount = 0;
for (const fps of [120, 60, 30, 24, 12]) {
  const street = createStreetFabric();
  const service = [
    createServiceFabric(),
    createServiceFabric(),
    createServiceFabric(),
  ];
  const pair = createGuestFabric();
  const voiceA = { value: new Vector4(0, 0, 0, 0) };
  const voiceB = { value: new Vector4(0, 0, 0, 0) };
  const guests = seatedMotion(voiceA, voiceB);
  const staff = service.map((_, i) => serviceMotion(i === 1 ? voiceB : voiceA));
  const lungs = createRespiration(speaking.regularA, speaking.regularB);
  const hosts = [speaking.bar, speaking.kaede, speaking.hotaru].map(v => createRespiration(v));
  Object.assign(guests.uniforms, lungs.uniforms);
  staff.forEach((s, i) => Object.assign(s.uniforms, hosts[i].uniforms));
  const panels = [
    pair.uniforms.guestFitA.value,
    pair.uniforms.guestFitB.value,
    ...service.map((s) => s.uniforms.workFit.value),
  ];
  const breathing = panels.map(() => [1, 0]);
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
      voiceA.value.x = Math.max(0, Math.sin(2.5 * t));
      voiceB.value.x = Math.max(0, Math.sin(3.2 * t));
      guests.pose(t);
      lungs.pose(t);
      for (const host of hosts) host.pose(t);
      pair.pose(t, greet, a, b, guests.uniforms);
      sampleBow(greet, bow);
      for (let i = 0; i < 3; i++) {
        staff[i].pose(
          t,
          greet,
          i === 1,
          i === 0 ? Math.min(1, Math.max(0, (t - 6) * 0.33)) : 0,
        );
        service[i].pose(t, greet, bow, i === 0, i === 1, staff[i].uniforms);
      }
      // A second render, even across a camera change, cannot spend the
      // same impulse twice. Test the five individual material responses.
      const saved = panels.map((p) => p.slice());
      pair.pose(t, greet, a, b, guests.uniforms);
      for (let i = 0; i < 3; i++)
        service[i].pose(t, greet, bow, i === 0, i === 1, staff[i].uniforms);
      for (const [i, fit] of panels.entries()) {
        assert.deepEqual(fit, saved[i]);
        assert(fit.every((v) => Number.isFinite(v) && Math.abs(v) <= 1));
        if (frame === 0) assert(fit[0] === 0 && fit[1] === 0);
        maxShear = Math.max(maxShear, Math.abs(fit[0] - fit[1]) * 0.006);
        breathing[i][0] = Math.min(breathing[i][0], fit[2]);
        breathing[i][1] = Math.max(breathing[i][1], fit[2]);
        if (fps >= 24 && frame % (fps / 6) === 0) {
          const key = route * 10000 + i * 1000 + (frame * 6) / fps;
          if (fps === 120) fabricReference.set(key, fit.slice());
          const target = fabricReference.get(key);
          // Compare physical displacement of each side in metres.
          for (let side = 0; side < 2; side++)
            fitCadence = Math.max(
              fitCadence,
              Math.abs(fit[side] - target[side]) * 0.006,
            );
        }
        panelCount++;
      }
      for (let i = 0; i < sleeves.length; i++) {
        const s = sleeves[i];
        assert.ok(s.every((n) => Number.isFinite(n) && Math.abs(n) <= 1));
        peak[i] = Math.max(peak[i], Math.abs(s[1]));
      }
      count++;
    }
  }
  assert.ok(peak.every((n) => n > 0.02));
  assert(breathing.every(([min, max]) => min >= 0 && max - min > 0.52));
  for (const seek of [0, 1.1, 4.4, -1]) {
    pair.pose(seek, -1, a, b, guests.uniforms);
    for (let i = 0; i < 3; i++)
      service[i].pose(seek, -1, bow, i === 0, i === 1, staff[i].uniforms);
    assert(panels.every((p) => p[0] === 0 && p[1] === 0));
  }
  // No stored impulse survives a reversal or a tab suspension.
  street.pose(0, 1, -1, gait.uniforms);
  assert.ok(scarf.every((n) => n === 0));
  street.pose(1.7, 1, -1, gait.uniforms);
  assert.ok(scarf.every((n) => n === 0));
}
console.log({ count, stretch, travel, maximum, cadenceDifference });
console.log({ panelCount, maxShear, fitCadence });
assert(maxShear > 0.005 && maxShear < 0.008001);
assert(fitCadence < 0.004);
assert.ok(stretch < 0.003);
assert.ok(
  travel > 0.01 && travel <= 0.053 && maximum > 0.02 && maximum <= 0.085,
);
assert.ok(cadenceDifference < 0.01);
