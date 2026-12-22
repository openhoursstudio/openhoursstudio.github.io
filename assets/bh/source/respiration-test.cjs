// Motion channels and actual quantised vertices, independent of the room camera.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { gunzipSync } = require("node:zlib");
const { chromium } = require("playwright-core");
const { outputFiles } = require("esbuild").buildSync({
  stdin: {
    resolveDir: __dirname,
    contents: 'export * from "./respiration";export * from "./performance";',
  },
  bundle: true,
  write: false,
  format: "cjs",
});
const m = {};
new Function("module", outputFiles[0].text)(m);
const { speaking, createRespiration, respiration, act, articulate, resetCast } =
  m.exports;
const cast = ["bar", "regularA", "hotaru", "regularB", "kaede"];

function measure(hz, talk, welcome = 13) {
  resetCast();
  const pair = createRespiration(speaking.regularA, speaking.regularB);
  const solo = [speaking.bar, speaking.hotaru, speaking.kaede].map((s) =>
    createRespiration(s),
  );
  const a = pair.uniforms.tidalA.value,
    b = pair.uniforms.tidalB.value;
  const result = [];
  for (let k = 0; k <= hz * 20; k++) {
    const t = k / hz;
    if (talk && k === hz) act("talk0", t);
    if (talk && k === hz * 4) act("talk2", t);
    if (talk && k === hz * 6) act("cheers", t);
    if (talk && k === hz * 9) act("host", t);
    if (talk && k === hz * welcome) act("welcome", t);
    if (talk && k === hz * 15) act("coffee", t);
    articulate(t);
    pair.pose(t);
    const old = [...a, ...b];
    pair.pose(t);
    assert.deepEqual([...a, ...b], old);
    solo.forEach((s) => s.pose(t));
    if (k % (hz / 12) === 0)
      result.push([...old, ...solo.map((s) => s.uniforms.tidalA.value[0])]);
  }
  pair.pose(0);
  assert.deepEqual([...a, ...b], result[0].slice(0, 8));
  return result;
}

function checkTiming() {
  const base = measure(120, false);
  const ref = measure(120, true);
  const difference = (a, b, start, end, i) =>
    Math.max(
      ...a.slice(start, end).map((v, k) => Math.abs(v[i] - b[start + k][i])),
    );
  let drift = 0;
  for (const hz of [24, 60]) {
    const voiced = measure(hz, true);
    for (const i of [0, 1, 2, 4, 5, 6, 8, 9, 10])
      drift = Math.max(drift, difference(voiced, ref, 0, ref.length, i));
  }
  assert(drift < 0.18, "speech rate drift " + drift);
  for (const a of ref) assert(a.every((v) => Math.abs(v) <= 1));
  assert(difference(base, ref, 12, 48, 0) > 0.1);
  assert.equal(difference(base, ref, 12, 48, 4), 0);
  assert(difference(base, ref, 48, 72, 4) > 0.1);
  for (const [i, t] of [
    [8, 9],
    [9, 13],
    [10, 15],
  ]) {
    assert.equal(difference(base, ref, 0, 12 * t, i), 0);
    assert(difference(base, ref, 12 * t, 12 * (t + 3), i) > 0.1);
  }
  // One second earlier Hotaru is already breathing out with the line.
  // A short word there must not restart the whole chest excursion.
  const exhaling = measure(60, true, 12);
  assert(difference(base, exhaling, 12 * 12, 12 * 14, 9) < 0.15);
  assert.deepEqual(base.at(-1), ref.at(-1));
  for (const i of [0, 4, 8, 9, 10]) {
    for (const j of [0, 4, 8, 9, 10])
      if (i < j) assert(base.some((row) => Math.abs(row[i] - row[j]) > 0.65));
    const samples = base.map((row) => row[i]);
    assert(Math.max(...samples) - Math.min(...samples) > 1.18);
    assert(
      Math.max(...samples.map((v, k) => Math.abs(v - (samples[k - 1] ?? v)))) <
        0.21,
    );
  }
  assert(base.some(([x, y, z]) => x > y + 0.08 && z > x + 0.08));
  console.log("24/60/120 Hz, speech and silence, maximum channel drift", drift);
}

function points(role) {
  const seat = role % 2;
  const name = seat ? "kanpai" : role ? "chef" : "bartender";
  let mesh = gunzipSync(readFileSync(join(__dirname, "../" + name + ".bin")));
  if (name === "chef") {
    const split = 8 + mesh.readUInt32LE(4);
    mesh = role === 2 ? mesh.subarray(8, split) : mesh.subarray(split);
  }
  mesh = require("./plate-test.cjs")(mesh);
  const result = [];
  for (let i = 0; i < mesh.readUInt16LE(4); i++) {
    const k = 8 + i * 16,
      joint = mesh[k + 9];
    if (seat && joint >= 16 !== (role === 3)) continue;
    let [x, y, z] = [0, 2, 4].map((j) => mesh.readInt16LE(k + j) / 12000);
    if (seat) {
      x = role === 1 ? x - 1.353 : 2.255 - x;
      z -= role === 1 ? 0.94 : 0.975;
      y = 0.764 + (y - 0.764) / (role === 1 ? 1 : 0.93);
    }
    result.push(x, y, z, joint % 16);
  }
  return result;
}

function probe([shader, meshes]) {
  const g = document.createElement("canvas").getContext("webgl2");
  const p = g.createProgram();
  function link(type, src) {
    const s = g.createShader(type);
    g.shaderSource(s, "#version 300 es\nprecision highp float;\n" + src);
    g.compileShader(s);
    if (!g.getShaderParameter(s, g.COMPILE_STATUS))
      throw Error(g.getShaderInfoLog(s));
    g.attachShader(p, s);
  }
  link(
    g.VERTEX_SHADER,
    shader +
      `
    in vec4 anchor;
    uniform float role;
    out vec3 delta;
    void main(){
      vec3 v=anchor.xyz,n=vec3(0.,0.,1.);
      float b=role==3.?1.:0.;
      breathePose(v,n,anchor.xyz,anchor.w,b,breathing(b),role==1.||role==3.);
      delta=1000.*(v-anchor.xyz);
      gl_Position=vec4(0.,0.,0.,1.);
    }`,
  );
  link(g.FRAGMENT_SHADER, "out vec4 c;void main(){c=vec4(0.);}");
  g.transformFeedbackVaryings(p, ["delta"], g.INTERLEAVED_ATTRIBS);
  g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS))
    throw Error(g.getProgramInfoLog(p));
  g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  const a = g.getAttribLocation(p, "anchor");
  g.enableVertexAttribArray(a);
  g.vertexAttribPointer(a, 4, g.FLOAT, false, 0, 0);
  g.enable(g.RASTERIZER_DISCARD);
  g.bindBufferBase(g.TRANSFORM_FEEDBACK_BUFFER, 0, g.createBuffer());
  return meshes.map((data, id) => {
    g.uniform1f(g.getUniformLocation(p, "role"), id);
    g.uniform4f(g.getUniformLocation(p, "tidalA"), 1, 1, 1, 0.4);
    g.uniform4f(g.getUniformLocation(p, "tidalB"), -1, -1, -1, -0.4);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(data), g.STATIC_DRAW);
    const result = new Float32Array((data.length * 3) / 4);
    g.bufferData(g.TRANSFORM_FEEDBACK_BUFFER, result.byteLength, g.STREAM_READ);
    g.beginTransformFeedback(g.POINTS);
    g.drawArrays(g.POINTS, 0, data.length / 4);
    g.endTransformFeedback();
    g.getBufferSubData(g.TRANSFORM_FEEDBACK_BUFFER, 0, result);
    if (g.getError() !== g.NO_ERROR) throw Error("WebGL feedback failed");
    let rigid = 0,
      peak = 0,
      wrong = 0;
    for (let k = 0, i = 0; k < data.length; k += 4, i += 3) {
      const joint = data[k + 3];
      const d = Math.hypot(result[i], result[i + 1], result[i + 2]);
      if (joint === 1) peak = Math.max(peak, d);
      if (
        joint === 0 ||
        joint === 5 ||
        (joint === 4 && !(id % 2)) ||
        (joint === 6 && data[k + 1] < 1.15)
      )
        rigid = Math.max(rigid, d);
      if (joint === 2 || joint === 3 || joint >= 7)
        wrong = Math.max(
          wrong,
          Math.abs(result[i + 1] - (id === 3 ? -1.48 : 1.48)),
        );
    }
    return { rigid, peak, wrong };
  });
}

(async () => {
  checkTiming();
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const page = await b.newPage();
    const rows = await page.evaluate(probe, [
      respiration,
      cast.map((_, i) => points(i)),
    ]);
    for (const [i, { rigid, peak, wrong }] of rows.entries()) {
      console.log(
        cast[i],
        "pinned, torso peak, head drift (mm)",
        rigid,
        peak,
        wrong,
      );
      assert(rigid === 0 && peak < 6 && peak > 3 && wrong < 0.001);
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
