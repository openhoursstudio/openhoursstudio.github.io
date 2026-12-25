// Inspect the production loader, including the Blender-authored accessory
// ranges, then run settleHair on those exact vertices in WebGL2.
import { buildSync } from "esbuild";
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { Triangle, Vector3 } from "three";
import { locks } from "./hair-inertia.mjs";

// A 200 ms turn to the counter, then a stop. A physically consistent
// response agrees at frame boundaries across 30, 60 and 120 Hz.
function turn(hz) {
  const follow = locks();
  const frames = [];
  for (let i = 0; i <= 2 * hz; i++) {
    const t = i / hz;
    const yaw = .63 * Math.min(1, t / .2);
    follow.pose(t, yaw, -yaw * .5);
    const v = [...follow.output.value];
    follow.pose(t, -3, 5); // a mirror is still the same animation instant
    assert.deepEqual([...follow.output.value], v);
    if (i % (hz / 30) === 0) frames.push(v);
  }
  assert(frames[6][0] < -.25 && frames[6][2] < frames[6][0]);
  assert(frames[11][0] > 0, "missing inertial return");
  assert(frames.at(-1).every(v => Math.abs(v) < 1e-5));
  follow.pose(0, 0, 0);
  assert(follow.output.value.every(v => v === 0));
  follow.pose(.02, .87, .31);
  assert(follow.output.value.some(v => v !== 0));
  follow.pose(9, .18, .32);
  assert(follow.output.value.every(v => v === 0));
  return frames;
}
const mobile = turn(30);
for (const hz of [60, 120]) {
  const replay = turn(hz);
  mobile.forEach((v, i) => {
    v.forEach((k, j) => assert(Math.abs(replay[i][j] - k) < 1e-5));
  });
}

const { outputFiles } = buildSync({
  stdin: {
    resolveDir: fileURLToPath(new URL(".", import.meta.url)),
    contents:
      'export { characterMesh } from "./kanpai"; export { groomPose } from "./groom";',
  },
  write: false,
  platform: "node",
  format: "cjs",
  bundle: true,
});
const M = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(M, M.exports);
const { characterMesh, groomPose } = M.exports;
const bytes = (name) =>
  Uint8Array.from(
    gunzipSync(readFileSync(new URL("../" + name + ".bin", import.meta.url))),
  ).buffer;
const kit = bytes("chef"),
  split = 8 + new DataView(kit).getUint32(4, true);
const samples = [];
for (const [name, raw, expected, perimeter, compact] of [
  ["bar", bytes("bartender"), 48, 16, 0],
  ["pair", bytes("kanpai"), 104, 48, 6],
  ["hotaru", kit.slice(8, split), 48, 16, 0],
  ["kaede", kit.slice(split), 56, 32, 6],
]) {
  const geo = characterMesh(raw);
  const { guide, position, rig, normal, tint } = geo.attributes;
  assert(guide.normalized && guide.count === position.count);
  const locks = new Map();
  for (let i = 0; i < guide.count; i++) {
    if (rig.getY(i) !== 13) {
      assert.equal(guide.getZ(i), 0);
      continue;
    }
    const seed = guide.getZ(i);
    assert(seed > 0);
    if (!locks.has(seed)) locks.set(seed, []);
    locks.get(seed).push(i);
    const role =
      name === "bar"
        ? 0
        : name === "pair"
          ? rig.getX(i) > 15
            ? 3
            : 1
          : name === "hotaru"
            ? 2
            : 4;
    const pair = name === "pair";
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i);
    const nx = normal.getX(i),
      ny = normal.getY(i),
      nz = normal.getZ(i);
    const v =
      (tint.array[i * 4 + 1] * 16 + (tint.array[i * 4 + 2] & 15)) / 4095;
    samples.push(
      // Undo the translated, mirrored seating before evaluating the
      // angular response around the centre of each actor's own head.
      pair ? z - (role === 3 ? .95 : .915) : x,
      role === 3 ? (y - .764) / .93 - .744 : y - 1.508,
      pair ? (role === 3 ? 2.156 - x : x - 1.452) : z - .099,
      pair ? nz : nx,
      ny,
      pair ? (role === 3 ? -nx : nx) : nz,
      guide.getX(i),
      guide.getY(i),
      seed,
      role,
      v,
    );
  }
  const fitted = (seed) => seed * 255 > 199.5;
  assert.equal([...locks.keys()].filter(fitted).length, perimeter);
  assert.equal(
    [...locks.keys()].filter((s) => s * 255 > 139.5 && !fitted(s)).length,
    compact ? 24 : 0,
  );
  assert.equal(locks.size, expected + perimeter);
  const { full, short, end, near, nearShort } = geo.userData;
  const tri = new Triangle(),
    closest = new Vector3(),
    delta = new Vector3();
  // Frontal clumps reuse the ten original slots on each side. In the
  // paired scan the 48 cropped guides precede the 56 bob guides.
  let chart = 0;
  let frontCount = 0;
  for (const [seed, group] of locks) {
    assert.equal(group.length, 14);
    for (let k = 0; k < 14; k++) {
      assert.equal(guide.getX(group[k]), k % 2);
      assert(Math.abs(guide.getY(group[k]) - Math.floor(k / 2) / 6) < 0.002);
    }
    const authored = seed * 255 < 139.5;
    const width = (i) => {
      const [a, b] = group.slice(i, i + 2);
      return Math.hypot(
        ...[0, 1, 2].map(
          (k) => position.array[3 * a + k] - position.array[3 * b + k],
        ),
      );
    };
    const second = name === "pair" && chart >= 48;
    const stride = second || name === "kaede" ? 28 : 24;
    const slot = (chart++ - (second ? 48 : 0)) % stride;
    if (authored && slot < 10) {
      // Detect a missing UV projection or fallback to the old, plate-like
      // fringe even if all the guide counts and root depths are correct.
      const v = (k) => tint.array[4 * group[k] + 1] / 256;
      assert(v(0) > .076 && v(0) < .108 && v(12) > .17 && v(12) < .41);
      for (let k = 2; k <= 12; k += 2) assert(v(k) > v(k - 2));
      assert(width(4) > .00088 && width(4) < .003);
      assert(width(12) < .05 * width(4) && width(12) > 0);
      assert(slot % 2 ? width(4) < .0014 : width(4) > .0019);
      frontCount++;
    }
    if (!authored) {
      assert(width(6) > 0.0006 && width(6) < 0.0051);
      assert(width(12) > 0 && width(12) < 0.1 * width(6));
    }
    // Independent world-space check against the unpacked head. Both
    // sides of a root have to be buried before movement begins.
    for (const root of group.slice(0, 2)) {
      const p = new Vector3().fromBufferAttribute(position, root);
      const n = new Vector3().fromBufferAttribute(normal, root);
      let min = Infinity,
        depth;
      for (let j = 0; j < short; j += 3) {
        const ix = geo.index.array,
          a = ix[j];
        if (rig.getY(a) !== 10 || rig.getX(a) !== rig.getX(root)) continue;
        tri.a.fromBufferAttribute(position, a);
        tri.b.fromBufferAttribute(position, ix[j + 1]);
        tri.c.fromBufferAttribute(position, ix[j + 2]);
        tri.closestPointToPoint(p, closest);
        const d = delta.subVectors(closest, p).lengthSq();
        if (d < min) {
          min = d;
          depth = delta.dot(n);
        }
      }
      assert(
        depth > (authored ? 0.0005 : 0.00065) &&
          Math.sqrt(min) < (authored ? 0.005 : 0.003),
        name + " root offset " + depth,
      );
    }
    if (authored) continue;
    for (const i of group) {
      assert.equal(rig.getX(i), rig.getX(group[0]));
      assert(
        Math.abs(
          Math.hypot(normal.getX(i), normal.getY(i), normal.getZ(i)) - 1,
        ) < 0.008,
      );
    }
  }
  assert.equal(frontCount, name === "pair" ? 40 : 20);
  for (const [offset, span, cards] of [
    [0, full, perimeter],
    [0, short, compact],
    [end, near, perimeter],
    [end, nearShort, compact],
  ]) {
    let used = 0;
    for (let j = offset; j < offset + span; j += 3)
      if (fitted(guide.getZ(geo.index.array[j]))) used++;
    assert.equal(used, cards * 12);
  }
  geo.dispose();
}

function measure({ samples, groomPose }) {
  const gl = document.createElement("canvas").getContext("webgl2");
  const program = gl.createProgram();
  function shader(stage, body) {
    const code = gl.createShader(stage);
    gl.shaderSource(code, "#version 300 es\nprecision highp float;\n" + body);
    gl.compileShader(code);
    if (!gl.getShaderParameter(code, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(code));
    gl.attachShader(program, code);
  }
  shader(
    gl.VERTEX_SHADER,
    `
    #define attribute in
    in vec3 p,n;in vec2 role;
    out vec3 offset;
    uniform float clock;
    vec3 palette;
    ${groomPose}
    void main(){
      palette=vec3(0.,role.y,role.x);
      vec3 q=p,N=n;
      settleHair(q,N,role.x,clock,vec4(0.,0.,.48,0.));
      offset=q-p;
      gl_Position=vec4(q,1.);
    }`,
  );
  shader(gl.FRAGMENT_SHADER, "out vec4 shade;void main(){shade=vec4(1.);}");
  gl.transformFeedbackVaryings(program, ["offset"], gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(samples), gl.STATIC_DRAW);
  for (const [key, bytes] of [
    ["p", 0],
    ["guide", 24],
    ["role", 36],
  ]) {
    const loc = gl.getAttribLocation(program, key);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(
      loc,
      key === "role" ? 2 : 3,
      gl.FLOAT,
      false,
      44,
      bytes,
    );
  }
  const count = samples.length / 11;
  const data = new Float32Array(3 * count);
  const feedback = gl.createBuffer();
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, feedback);
  gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER, data.byteLength, gl.STREAM_READ);
  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, feedback);
  gl.enable(gl.RASTERIZER_DISCARD);
  const first = new Float32Array(data.length);
  let drift = 0,
    peak = 0,
    wave = 0,
    replay = 0;
  for (const t of [0, 1, 1.5, 3, 0]) {
    gl.uniform1f(gl.getUniformLocation(program, "clock"), t);
    gl.beginTransformFeedback(gl.POINTS);
    gl.drawArrays(gl.POINTS, 0, count);
    gl.endTransformFeedback();
    gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, data);
    if (!peak) first.set(data);
    for (let i = 0; i < count; i++) {
      const r = samples[i * 11 + 7];
      const mm = 1000 * Math.hypot(...data.subarray(i * 3, i * 3 + 3));
      if (!r) drift = Math.max(drift, mm);
      peak = Math.max(peak, mm);
      const delta = 1000 * Math.abs(data[i * 3] - first[i * 3]);
      if (r === 1) wave = Math.max(wave, delta);
      if (t === 0) replay = Math.max(replay, delta);
    }
  }
  // Drive Nao only. The other four actors share the same draw format,
  // but no root or tip on an adjacent actor may move in response.
  gl.uniform4fv(gl.getUniformLocation(program, "combB"), [-.28,.13,-.51,.25]);
  gl.beginTransformFeedback(gl.POINTS);
  gl.drawArrays(gl.POINTS, 0, count);
  gl.endTransformFeedback();
  gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, data);
  const responses = new Set();
  for (let i = 0; i < count; i++) {
    const amount = samples[11 * i + 7], actor = samples[11 * i + 9];
    const delta = data[3 * i] - first[3 * i];
    if (!amount || actor !== 3) {
      if (delta !== 0) throw Error("Root drift or cross-actor inertia");
    } else if (amount === 1 && i%2===0) {
      const other = data[3*i+3]-first[3*i+3];
      responses.add(Math.round(5e5*(delta+other)));
    }
  }
  if (responses.size < 30) throw Error("Locks moved in unison");
  // At equal yaw lag, hair on opposite temples must sweep in opposing
  // depth directions. A world-space side translation would fail this.
  gl.uniform4fv(gl.getUniformLocation(program, "combB"), [.56,0,.56,0]);
  gl.beginTransformFeedback(gl.POINTS);
  gl.drawArrays(gl.POINTS, 0, count);
  gl.endTransformFeedback();
  gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, data);
  const temples = [0, 0];
  let maxSkew = 0;
  for (let i=0;i<count;i+=2) {
    const x=samples[11*i], amount=samples[11*i+7], actor=samples[11*i+9];
    const move=(j) => data[j]-first[j];
    if (actor!==3 || amount!==1 || Math.abs(x)<.061) continue;
    const a=3*i;
    const dz=move(a+2);
    if (x*dz>=0) throw Error("The tips did not follow head rotation");
    temples[+(x>0)]++;
    maxSkew=Math.max(maxSkew,1000*Math.hypot(
      move(a)-move(a+3), move(a+1)-move(a+4), move(a+2)-move(a+5),
    ));
  }
  if (Math.min(...temples)<5 || maxSkew>.25)
    throw Error("Separated guide edges or missing temple response");
  if (gl.getError() !== gl.NO_ERROR) throw Error("guide transform failed");
  return { locks: count / 14, drift, peak, wave, replay, independent: responses.size, temples, maxSkew };
}
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const values = await (
    await browser.newPage()
  ).evaluate(measure, { samples, groomPose });
  console.log("Groom motion (mm)", values);
  assert.equal(values.drift, 0);
  assert.equal(values.replay, 0);
  assert(values.peak < 4.5 && values.wave > 1.5);
} finally {
  await browser.close();
}
