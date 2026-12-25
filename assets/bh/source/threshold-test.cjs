// Exercise every production doorway in both directions without a GPU.
const assert = require("node:assert/strict");
const build = require("esbuild").buildSync({
  stdin: {
    resolveDir: __dirname,
    contents: `
      export {cuts, last, barPull, barExit} from "./route";
      export {doors,lanes,throughDoor,barDoorTime,carryInside,sillEnter,sillLeave,glassTime} from "./second-shift";
      export {follow,filmCamera} from "./dolly";
      export {clearsDoor} from "./door";
      export {PerspectiveCamera,Vector3} from "three/src/Three.js";
    `,
  },
  platform: "node",
  bundle: true,
  format: "cjs",
  write: false,
});
const lib = { exports: {} };
new Function("module", "exports", build.outputFiles[0].text)(lib, lib.exports);
const { doors, lanes, throughDoor, follow, filmCamera, PerspectiveCamera,
  clearsDoor, Vector3 } = lib.exports;
const street = new PerspectiveCamera(45, 1, 0.06, 68);
const room = street.clone();
const ray = new Vector3();
assert.equal(lib.exports.barDoorTime(0.956), 1, "no overlay on the first indoor frame");
assert.equal(lib.exports.barDoorTime(0.879), 0);
assert(lib.exports.barDoorTime(0.956 - Number.EPSILON) < 1);
const snapshot = eye => [
  ...eye.position.toArray(), ...eye.quaternion.toArray(),
  eye.fov, ...eye.projectionMatrix.elements,
];
let count = 0;
for (const mobile of [false, true]) {
  street.aspect = room.aspect = mobile ? 390 / 844 : 16 / 9;
  for (let k = 0; k < doors.length; k++) {
    for (const leaving of [true, false]) {
      if (leaving && k === doors.length - 1) continue;
      const first = k === 0 && !leaving;
      let fast = 0;
      const sample = amount => {
        const position = 0.879 + amount * 0.077;
        if (first) filmCamera(street, Math.min(0.956 - 1e-12, position), mobile);
        else if (leaving) follow(lanes[k], 0.31 * (1 - amount), street);
        else follow(lanes[k - 1], 0.675 + amount * 0.325, street);
        if (!first && mobile) {
          street.fov += 7;
          street.updateProjectionMatrix();
        }
        if (clearsDoor(street, doors[k][0], doors[k][1], amount, ray)) {
          assert(amount >= 0.9, "never cull a visible leaf");
          fast++;
        }
        filmCamera(room, first ? 0.956 : 2.13, mobile);
        const base = snapshot(room);
        const origin = room.position.clone();
        const before = snapshot(street);
        if (first) filmCamera(room, position, mobile, true);
        throughDoor(room, street, doors[k], amount, first);
        assert.deepEqual(snapshot(street), before, "do not alter exterior");
        assert(room.position.distanceTo(origin) <= (first ? 0.48 : 0.25));
        if (amount === 1) assert.deepEqual(snapshot(room), base, "exact handoff");
        return snapshot(room);
      };
      const path = Array.from({ length: 501 }, (_, i) => sample(i / 500));
      assert(fast > 25, "fast path near the cut");
      assert(path[0][7] > path[500][7] + 3, "use full focal pull");
      for (let i = 500; i >= 0; --i) {
        assert.deepEqual(sample(i / 500), path[i], "reverse scrub");
        if (i === 0) continue;
        const step = path[i].map((v, n) => v - path[i - 1][n]);
        assert(step.every(Number.isFinite));
        assert(Math.hypot(...step.slice(0, 3)) < 0.0028);
        assert(step[7] <= 0 && step[7] > -0.018);
      }
      if (first) {
        // Match the incoming velocity as well as position, including
        // the opposing horizontal reframes on wide and portrait screens.
        const eps = 1e-6;
        const before = sample(1 - eps);
        const seam = sample(1);
        filmCamera(room, 0.956 + 0.077 * eps, mobile);
        const after = snapshot(room);
        after.forEach((v, n) => assert(
          Math.abs((v - 2 * seam[n] + before[n]) / eps) < 1e-4,
          "bar lens velocity mismatch " + n,
        ));
      }
      count++;
    }
  }
}
// The zoom and forward motion must cross each cut with a matching,
// nonzero derivative. Without the interior extension both used to vanish.
const {cuts, last, barPull, barExit, carryInside, sillEnter, sillLeave, glassTime} = lib.exports;
for (let i=0; i<cuts.length; ++i) {
  const exit=i%2===0, index=exit?i:i+1;
  const span=(cuts[index]??last)-(cuts[index-1]??0);
  const duration=exit?sillLeave*(cuts[i+1]-cuts[i]):sillEnter*(cuts[i]-cuts[i-1]);
  const delta=1e-5;
  const outer=room.clone(), inner=room.clone();
  const amount=1-delta/duration;
  const external=throughDoor(outer,street,doors[index/2],amount);
  const internal=carryInside(inner,index,exit?1-delta/span:delta/span);
  assert(external > 0 && Math.abs(external+internal)<1e-10);
  assert(inner.fov < room.fov && Math.abs(inner.fov+outer.fov-2*room.fov)<1e-9);
}
for (const screens of [2.4,3.1,3.45]) {
  const end=barPull(1,screens);
  assert(Math.abs(end-barExit(0))<1e-9);
  for (let k=1;k<=1000;k++) {
    const t=k/1000;
    assert(barPull(t,screens) > barPull(t-.001,screens));
    assert(barExit(t) > barExit(t-.001));
    assert(glassTime(t) > glassTime(t-.001) && glassTime(t)<=1);
  }
}
// An ultrawide lens with the same eye position still sees the frame.
street.aspect = 8;
follow(lanes[0], 0, street);
assert.equal(clearsDoor(street, 1, doors[0][1], 1, ray), false);
console.log(count, "wide/portrait entries and exits, exact handoffs and reverse scrub passed");
