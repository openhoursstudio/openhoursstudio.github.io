// Run the actual three.js walker vertex shader in WebGL2. Use transform
// feedback before its regular indexed draw. No simplified copy of the rig.
import { strict as assert } from "node:assert";
import { chromium } from "playwright-core";
import { buildSync } from "esbuild";
import { fileURLToPath } from "node:url";
import { stridePose } from "./aruki.mjs";
import { Vector2, Vector4 } from "three";
import path from "node:path";

const root = fileURLToPath(new URL(".", import.meta.url));
for (const day of [0, 1]) {
  const pose = new Vector4(),
    fit = new Vector2();
  stridePose(day, 0, pose, fit);
  const a = pose.clone();
  stridePose(day, 2 * Math.PI, pose, fit);
  assert(a.equals(pose));
  assert(fit.x > 0.95 && fit.x < 1.05);
  for (let i = 1; i <= 180; i++) {
    a.copy(pose);
    stridePose(day, (2 * Math.PI * i) / 180, pose, fit);
    assert(pose.clone().sub(a).length() < 0.009);
  }
}
async function inspect() {
  const T = window.actor;
  const renderer = new T.WebGLRenderer(),
    gl = renderer.getContext();
  const scene = new T.Scene(),
    eye = new T.PerspectiveCamera(52, 1, 0.05, 30);
  const props = {
    footTime: { value: 0.1 },
    afterRain: { value: 0 },
    greet: { value: -1 },
  };
  const read = async (n) =>
    new Response(
      (await fetch(n + ".bin")).body.pipeThrough(
        new DecompressionStream("gzip"),
      ),
    ).arrayBuffer();
  const data = await Promise.all(["amagasa", "kanpai", "chef"].map(read));
  const fog =
    "vec3 indirect(vec3 p,vec3 n){return vec3(.2);} vec3 mist(vec3 c,vec3 p){return c;}";
  if (!T.pedestrian(scene, data[0], props, fog, data[1], data[2]))
    throw Error("missing walker");
  const actor = scene.children[0],
    geo = actor.geometry;
  const { skin, position } = geo.attributes,
    length = position.count;
  const u = actor.material.uniforms;
  for (let t = 0; t < 500 && !u.houseReady.value; t++)
    await new Promise(requestAnimationFrame);
  if (!u.houseReady.value) throw Error("missing portrait");
  const buffer = gl.createBuffer(),
    frame = new Float32Array(length * 3);
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, buffer);
  gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER, frame.byteLength, gl.STREAM_READ);
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, null);
  const link = gl.linkProgram.bind(gl),
    draw = gl.drawElements.bind(gl);
  gl.linkProgram = (program) => {
    gl.transformFeedbackVaryings(program, ["p"], gl.INTERLEAVED_ATTRIBS);
    link(program);
  };
  gl.drawElements = (...args) => {
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, buffer);
    gl.enable(gl.RASTERIZER_DISCARD);
    gl.beginTransformFeedback(gl.POINTS);
    gl.drawArrays(gl.POINTS, 0, length);
    gl.endTransformFeedback();
    gl.disable(gl.RASTERIZER_DISCARD);
    gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, frame);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
    draw(...args);
  };
  const report = [];
  for (const day of [0, 1]) {
    props.afterRain.value = day;
    let low = 10,
      high = -10,
      peak = 0,
      minAnkle = 10,
      maxGripError = 0;
    for (let i = 0; i < 36; i++) {
      const t = i < 16 ? 0.14 + i * 0.07 : 1.04;
      props.footTime.value = t;
      props.greet.value = i < 16 ? -1 : (i - 16) * 0.121;
      const c = T.commuter(t, new T.Vector3(), day);
      eye.position.set(c.x, 1.32, c.z + 2.28);
      eye.lookAt(c.x, 1.26, c.z);
      renderer.render(scene, eye);
      if (
        renderer.info.render.calls !== 1 ||
        gl.getError() ||
        !frame.every(Number.isFinite)
      )
        throw Error("walker draw failed");
      const { start, count } = geo.drawRange;
      peak = Math.max(peak, count / 3);
      let z = 0,
        m = 0;
      const shaft = [];
      for (let j = start; j < start + count; j++) {
        const id = geo.index.array[j],
          q = skin.getX(id);
        if (q === 9) {
          z += frame[3 * id + 1];
          m++;
        }
        if (q === 2) minAnkle = Math.min(minAnkle, frame[3 * id + 1]);
        if (
          q === 5 &&
          skin.getY(id) !== 218 &&
          skin.getY(id) !== 237 &&
          position.getY(id) < 1.3
        )
          shaft.push(id);
      }
      low = Math.min(low, z / m);
      high = Math.max(high, z / m);
      if (!m || shaft.length < 6) throw Error("missing posed geometry");
      // Undo the lane yaw and anisotropic fit before measuring rigidity.
      const yaw = u.laneYaw.value,
        cs = Math.cos(yaw),
        sn = Math.sin(yaw);
      for (const b of shaft) {
        const a = shaft[0],
          x = frame[3 * b] - frame[3 * a],
          y = frame[3 * b + 1] - frame[3 * a + 1],
          sz = frame[3 * b + 2] - frame[3 * a + 2];
        const extent = Math.hypot(
          (cs * x - sn * sz) / u.stature.value.x,
          y / u.stature.value.y,
          sn * x + cs * sz,
        );
        const length0 = Math.hypot(
          position.getX(b) - position.getX(a),
          position.getY(b) - position.getY(a),
          position.getZ(b) - position.getZ(a),
        );
        maxGripError = Math.max(maxGripError, Math.abs(extent - length0));
      }
    }
    report.push({ day, low, high, peak, minAnkle, maxGripError });
  }
  renderer.dispose();
  return report;
}
const code = buildSync({
  stdin: {
    contents:
      'export * from "./amagasa.js";export * from "three/src/Three.js";',
    resolveDir: root,
  },
  bundle: true,
  platform: "browser",
  format: "iife",
  globalName: "actor",
  write: false,
}).outputFiles[0].text;
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" || /shader|program info/i.test(m.text()))
      errors.push(m.text());
  });
  await page.route("**/*", (route) => {
    const loc = new URL(route.request().url()).pathname;
    return loc === "/"
      ? route.fulfill({ contentType: "text/html", body: "<body></body>" })
      : route.fulfill({ path: path.join(root, "..", path.basename(loc)) });
  });
  await page.goto("http://127.0.0.1/");
  await page.addScriptTag({ content: code });
  const arms = await page.evaluate(inspect);
  console.log(arms);
  assert.deepEqual(errors, []);
  for (const a of arms) {
    assert(a.high - a.low > 0.47);
    assert(a.minAnkle > -0.006 && a.minAnkle < 0.006);
    assert(a.peak < 15500);
    assert(a.maxGripError < 0.00001);
  }
} finally {
  await browser.close();
}
