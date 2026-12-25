// Sample actual Three.js projections at identical scroll positions on both
// sides of a scene cut. Measurements are per 1/1000 of the named shot,
// independent of how fast a visitor moves a thumb, wheel or keyboard.
const assert = require("node:assert/strict");
const { outputFiles } = require("esbuild").buildSync({
  stdin: {
    resolveDir: __dirname,
    contents: `
      export {follow,filmCamera} from "./dolly";
      export {lanes,laneTime} from "./second-shift";
      export {menuTime} from "./route";
      export {PerspectiveCamera,Vector3} from "three/src/Three.js";
    `,
  },
  platform: "node",
  format: "cjs",
  bundle: true,
  write: false,
});
const m = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(m, m.exports);
const { PerspectiveCamera, Vector3, follow, filmCamera, lanes, laneTime, menuTime } =
  m.exports;

// Reference measured by tracking.cjs on 57ed149. Keep the figures local
// so this test works from an archive or shallow checkout.
const before = {
  approach: [[36.85, .894, .180], [54.96, .959, .265]],
  bar: [[16.67, .445, .331], [16.67, .441, .339]],
  lanes: [.493, .478, .488, .497, .488],
};
const eye = new PerspectiveCamera(45, 1, .06, 68);
function peaks(move) {
  move(0);
  const origin = eye.position.clone(), turn = eye.quaternion.clone();
  let mm = 0, angle = 0, zoom = 0, fov = eye.fov;
  for (let i = 1; i <= 1000; ++i) {
    move(i / 1000);
    mm = Math.max(mm, 1000 * origin.distanceTo(eye.position));
    angle = Math.max(angle, 180 / Math.PI * turn.angleTo(eye.quaternion));
    zoom = Math.max(zoom, Math.abs(fov - eye.fov));
    assert.equal(eye.rotation.z, 0);
    origin.copy(eye.position);
    turn.copy(eye.quaternion);
    fov = eye.fov;
  }
  return [mm, angle, zoom];
}
for (const mobile of [false, true]) {
  eye.aspect = mobile ? 390 / 844 : 16 / 9;
  for (const [name, start, span] of [
    ["approach", 0, .955999],
    ["bar", .956, 1.174],
  ]) {
    const result = peaks(t => filmCamera(eye, start + span * t, mobile));
    const old = before[name][+mobile];
    console.log(mobile ? "portrait" : "wide", name, old, "=>", result);
    result.forEach((value, i) => assert(value < old[i], name + " peak " + i));
  }

  filmCamera(eye, .501, mobile);
  for(let i=0;i<=1000;i++){
    filmCamera(eye, .955999*i/1000, mobile);
    assert(Math.abs(eye.position.y-1.49) < 1e-8, "level approach");
    assert(Math.abs(eye.rotation.x) < 1e-8, "fixed horizon for the entire approach");
  }
  filmCamera(eye,.501,mobile);
  const plane = new Vector3(.075, 0, -1.58);
  eye.updateMatrixWorld();
  plane.project(eye);
  assert(Math.abs(plane.x) < .72 && Math.abs(plane.y) < .87);

  // The incoming portrait used to lose Kei outside the left edge.
  // Keep the visual centre of each face on screen even at first contact.
  for (let i = 0; i <= 100; i++) {
    filmCamera(eye, .956 + i * .002, mobile);
    eye.updateMatrixWorld();
    for (const [x, y] of [[1.49, 1.5], [2.1, 1.45]]) {
      const mark = new Vector3(x, y, .93).project(eye);
      assert(Math.abs(mark.x) < .88 && Math.abs(mark.y) < .48);
    }
  }
}
for (let i = 0; i < 5; i++) {
  const keys = lanes[i];
  const [, turn] = peaks(t => {
    follow(keys,laneTime(t),eye);
    assert(Math.abs(eye.position.y-1.49)<1e-8, "level between shops");
    assert(Math.abs(eye.rotation.x)<1e-8,"no bob or pitch between shops");
    assert(Math.abs(eye.fov-60)<1e-8, 'no lens breathing on the street');
  });
  assert(turn < .8 * before.lanes[i]);
  for (const t of [0, 1]) {
    follow(keys, laneTime(t), eye);
    const mark = keys.at(-t).slice(1, 4);
    assert(eye.position.distanceTo(new Vector3(...mark)) < 1e-8);
  }
}
const eps = 1e-6;
for (let i = 0; i <= 1000; i++) {
  const u = i / 1000;
  if (u >= .145 && u <= .222) assert.equal(menuTime(u), .16);
  assert(menuTime(u + eps) >= menuTime(u));
  assert(laneTime(u + eps) > laneTime(u));
}
for (const u of [.145, .222, .4]) {
  const gap = (menuTime(u+eps) - 2 * menuTime(u) + menuTime(u-eps)) / eps;
  assert(Math.abs(gap) < .0001);
}
console.log("Guest sight lines, water, five opposing doors and ticket velocity passed");