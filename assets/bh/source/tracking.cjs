// Sample the shipped poses at equal scroll distances, then reverse them.
// The two spaces either side of a door have different local coordinates.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
async function main() {
  const { outputFiles } = buildSync({
    stdin: {
      contents: `
      export {follow,filmCamera} from "./dolly";
      export {lanes,laneTime} from "./second-shift";
      export {PerspectiveCamera} from "three/src/Three.js";
    `,
      resolveDir: __dirname,
    },
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
  });
  const api = await import(
    "data:text/javascript;base64," +
      Buffer.from(outputFiles[0].contents).toString("base64")
  );
  const { PerspectiveCamera, follow, filmCamera, lanes, laneTime } = api;
  const eye = new PerspectiveCamera(45, 1, 0.06, 68);
  function audit(id, move) {
    const trace = [];
    let step = 0,
      angle = 0,
      zoom = 0;
    for (let i = 0; i <= 1000; i++) {
      const focus = move(i / 1000);
      assert.ok(focus > eye.near && focus < eye.far);
      const next = [
        eye.position.clone(),
        eye.quaternion.clone(),
        eye.fov,
        focus,
      ];
      if (i) {
        const prev = trace.at(-1);
        step = Math.max(step, prev[0].distanceTo(next[0]));
        angle = Math.max(angle, (prev[1].angleTo(next[1]) * 180) / Math.PI);
        zoom = Math.max(zoom, Math.abs(prev[2] - next[2]));
      }
      trace.push(next);
    }
    for (let i = 1000; i >= 0; i--) {
      const focus = move(i / 1000),
        [position, orientation, fov, dist] = trace[i];
      assert.ok(
        position.equals(eye.position) && orientation.equals(eye.quaternion),
      );
      assert.equal(eye.fov, fov);
      assert.equal(focus, dist);
    }
    console.log(
      id,
      "peak mm",
      (1000 * step).toFixed(2),
      "turn deg",
      angle.toFixed(3),
      "fov deg",
      zoom.toFixed(3),
    );
    assert.ok(angle < 1.85 && step < 0.075 && zoom < 0.36);
    if (id.startsWith("lane")) assert.ok(angle < 0.7 && step < 0.025);
  }
  for (const mobile of [false, true]) {
    eye.aspect = mobile ? 390 / 844 : 16 / 9;
    audit("arrival " + mobile, (t) => filmCamera(eye, t * 0.955999, mobile));
    audit("bar " + mobile, (t) => filmCamera(eye, 0.956 + t * 1.174, mobile));
  }
  lanes
    .slice(0, 5)
    .forEach((keys, i) =>
      audit("lane " + i, (t) => follow(keys, laneTime(t), eye)),
    );
}
main().catch((e) => {
  console.error(String(e).slice(0, 280));
  process.exitCode = 1;
});
