// Reconstruct both optical axes using the actual seated vertex shader,
// compressed eye centres and basis probes rigidly attached to the skull.
// Run this in isolation so a missing texture cannot affect the result.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { gunzipSync } = require("node:zlib");
const { buildSync } = require("esbuild");
const { chromium } = require("playwright-core");

function rig() {
  const code = fs.readFileSync(path.join(__dirname, "kanpai.js"), "utf8");
  const bundle = buildSync({
    stdin: {
      contents: code.replace("...wardrobe(),", ""),
      resolveDir: __dirname,
    },
    bundle: true,
    write: false,
    platform: "node",
    format: "cjs",
  });
  const mod = {};
  new Function("module", bundle.outputFiles[0].text)(mod);
  const raw = gunzipSync(
    fs.readFileSync(path.join(__dirname, "../kanpai.bin")),
  );
  let pair;
  mod.exports.patrons(
    {
      add(object) {
        pair = object;
      },
    },
    raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length),
    { guestTime: { value: 0 }, cheers: { value: -1 } },
  );
  const { position, rig, tint } = pair.geometry.attributes;
  const points = [];
  for (const b of [0, 1])
    for (const u of [1536, 2559]) {
      const i = Array.from({ length: position.count }, (_, k) => k).find(
        (k) => {
          const t = tint.array,
            j = 4 * k;
          return (
            Math.floor(rig.getX(k) / 16) === b &&
            rig.getY(k) === 10 &&
            t[j] * 16 + (t[j + 2] >> 4) === u &&
            t[j + 1] * 16 + (t[j + 2] & 15) === 2048
          );
        },
      );
      assert(i != null, "missing eye landmark");
      const p = [position.getX(i), position.getY(i), position.getZ(i)];
      const dye = Array.from(
        tint.array.slice(i * 4, i * 4 + 4),
        (v) => v / 255,
      );
      const f = 1 - 2 * b;
      points.push([...p, rig.getX(i), 10, ...dye]);
      // Material 13 is rigid. Tag four witness points at the globe's
      // rotation centre and 10 mm along each local axis.
      for (const [x, y, z] of [
        [0, 0, 0],
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ]) {
        points.push([
          p[0] + f * (0.01 * z - 0.012),
          p[1] + 0.01 * y * (1 - 0.07 * b),
          p[2] + 0.01 * x,
          rig.getX(i),
          13,
          ...dye,
        ]);
      }
    }
  const { uniforms, vertexShader } = pair.material;
  const frames = [];
  function pose(time, toast, mode, cam = [1.49, 1.566, 3.26]) {
    uniforms.guestTime.value = time;
    uniforms.cheers.value = toast;
    pair.userData.preparePose();
    const frame = { cameraPosition: cam };
    for (const [k, { value }] of Object.entries(uniforms))
      frame[k] =
        typeof value === "number"
          ? value
          : (value.toArray?.() ?? Array.from(value));
    // Isolate the desired fixation by holding every other cue constant.
    for (const name of ["sightA", "sightB"])
      frame[name] = [+(mode === "glass"), +(mode === "mouth"), 0, 0];
    frame.dish =
      mode === "plate"
        ? [1, 1, 0, 0]
        : mode === "kei"
          ? [1, 0, 1, 0]
          : mode === "nao"
            ? [0, 1, 0, 1]
            : [0, 0, 0, 0];
    frames.push({ mode, frame });
  }
  for (let i = 0; i < 80; i++) pose((13.46 * i) / 80, -1, "partner");
  for (const mode of ["partner", "glass", "mouth", "plate"]) pose(15, -1, mode);
  for (const cam of [
    [1.49, 1.566, 3.26],
    [1.21, 1.485, 2.952],
  ])
    pose(16, 1.39, "toast", cam);
  for (const mode of ["kei", "nao"]) pose(15, -1, mode);
  frames.push(frames[0]);
  return { vertexShader, frames, points };
}

function read({ vertexShader, frames, points }) {
  const gl = document.createElement("canvas").getContext("webgl2"),
    p = gl.createProgram();
  function attach(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  attach(
    gl.VERTEX_SHADER,
    `
    #define attribute in
    #define varying out
    #define texture2D texture
    in vec3 position,normal;
    uniform vec3 cameraPosition;
    uniform mat4 projectionMatrix,viewMatrix,modelMatrix;
    ${vertexShader}`,
  );
  attach(gl.FRAGMENT_SHADER, "out vec4 colour;void main(){colour=vec4(1.);}");
  gl.transformFeedbackVaryings(p, ["p", "eyes"], gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array(points.flat()),
    gl.STATIC_DRAW,
  );
  for (const [name, n, off] of [
    ["position", 3, 0],
    ["rig", 2, 3],
    ["tint", 4, 5],
  ]) {
    const id = gl.getAttribLocation(p, name);
    gl.enableVertexAttribArray(id);
    gl.vertexAttribPointer(id, n, gl.FLOAT, false, 36, off * 4);
  }
  const values = new Float32Array(7 * points.length * frames.length);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, buffer);
  gl.bufferData(
    gl.TRANSFORM_FEEDBACK_BUFFER,
    values.byteLength,
    gl.STREAM_READ,
  );
  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, buffer);
  gl.enable(gl.RASTERIZER_DISCARD);
  gl.beginTransformFeedback(gl.POINTS);
  for (const { frame } of frames) {
    for (const [name, val] of Object.entries(frame)) {
      const loc = gl.getUniformLocation(p, name);
      if (loc === null) continue;
      if (typeof val === "number") gl.uniform1f(loc, val);
      else if (name === "cameraPosition") gl.uniform3fv(loc, val);
      else gl.uniform4fv(loc, val);
    }
    gl.drawArrays(gl.POINTS, 0, points.length);
  }
  gl.endTransformFeedback();
  gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, values);
  if (gl.getError() !== gl.NO_ERROR) throw Error("invalid eye feedback");
  return frames.map((_, i) =>
    points.map((_, k) => {
      const o = 7 * (i * points.length + k);
      return Array.from(values.slice(o, o + 7));
    }),
  );
}

const minus = (a, b) => a.map((v, i) => v - b[i]);
function degrees(position, direction, target) {
  const desired = minus(target, position);
  const dot = desired.reduce((s, v, i) => s + v * direction[i], 0);
  return (
    (180 / Math.PI) *
    Math.acos(
      Math.min(1, dot / Math.hypot(...desired) / Math.hypot(...direction)),
    )
  );
}
async function run(page) {
  const input = rig(),
    rows = await page.evaluate(read, input);
  assert.deepEqual(rows[0], rows.pop());
  const partner = [],
    toast = [],
    plate = [],
    following = [];
  let converge = 0;
  for (const [j, points] of rows.entries()) {
    const { mode, frame } = input.frames[j];
    for (const i of [0, 5, 10, 15]) {
      const b = +(i >= 10),
        peer = b ? 0 : 10;
      const [u, v] = points[i].slice(3, 5);
      assert(Math.abs(u) <= 0.01051 && Math.abs(v) <= 0.00551);
      const c = points[i + 1].slice(0, 3);
      const axes = points
        .slice(i + 2, i + 5)
        .map((p) => minus(p.slice(0, 3), c));
      const x = u / (b ? 0.0441 : 0.0424),
        y = -v / (b ? 0.0408 : 0.0426),
        z = Math.sqrt(1 - x * x - y * y);
      const direction = c.map(
        (_, k) => x * axes[0][k] + y * axes[1][k] + z * axes[2][k],
      );
      const target = c.map(
        (_, k) => (points[peer][k] + points[peer + 5][k]) / 2,
      );
      if (mode === "partner") {
        partner.push(degrees(c, direction, target));
        if (i % 10 === 0 && u > points[i + 5][3] + 0.001) converge++;
      }
      if (mode === "toast")
        toast.push(degrees(c, direction, frame.cameraPosition));
      if (mode === "kei" || mode === "nao") {
        const follows = +(mode === "nao") === b;
        (follows ? plate : following).push(
          degrees(c, direction, follows ? [1.454, 1.074, 0.21] : target),
        );
      }
    }
  }
  const quantile = (values, q) =>
    values.sort((a, b) => a - b)[Math.floor(q * values.length)];
  const median = quantile(partner, 0.5),
    p90 = quantile(partner, 0.9),
    viewer = quantile(toast, 0.5);
  const food = Math.max(...plate),
    listener = Math.max(...following);
  console.log("Optical axis error in degrees", {
    median,
    p90,
    viewer,
    food,
    listener,
  });
  // Natural eye limits win over contact at the endpoints of wider head turns.
  assert(median < 1.5 && p90 < 5.5 && viewer < 2.5 && converge > 100);
  assert(food < 3 && listener < 4);
  for (const i of [0, 5, 10, 15]) {
    assert(rows[81][i][4] >= rows[80][i][4], "glass below face");
    assert(rows[82][i][4] >= rows[80][i][4], "mouth below eyes");
    assert(rows[83][i][3] < rows[80][i][3], "plate across counter");
  }
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await run(await browser.newPage());
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
