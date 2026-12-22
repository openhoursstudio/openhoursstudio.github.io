import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { streetHands } from "./street-hands.mjs";
import { actorIndices } from "./portrait-mask.mjs";
import { streetCurves } from "./street-curves.mjs";

function rigged(raw) {
  const d = new DataView(raw),
    n = d.getUint16(4, true),
    count = d.getUint16(6, true);
  const indices = actorIndices(raw, 0x4b534131, 13, n, count);
  const xyz = new Float32Array(n * 3),
    normals = new Int8Array(n * 3),
    skin = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const b = 8 + i * 13;
    for (let j = 0; j < 3; j++) {
      xyz[3 * i + j] = d.getInt16(b + j * 2, true) / 12000;
      normals[3 * i + j] = d.getInt8(b + 6 + j);
    }
    for (let j = 0; j < 4; j++) skin[4 * i + j] = d.getUint8(b + 9 + j);
  }
  return { xyz, normals, indices, skin, near: 3 * count };
}
const raw = Uint8Array.from(
  gunzipSync(readFileSync(new URL("../amagasa.bin", import.meta.url))),
).buffer;
const mesh = rigged(raw);
const first = mesh.indices.length;
const input = streetCurves(mesh);
const old = input.indices.length;
const result = streetHands(input, first);
assert.notEqual(input, result, "Hand remeshing skipped");
assert.equal(result.indices.length, first + result.close);
assert(result.indices.length <= old);
assert.equal(result.xyz.length, input.xyz.length);
assert.deepEqual(
  result.indices.slice(mesh.near, first),
  mesh.indices.slice(mesh.near),
);
for (const i of mesh.indices.slice(mesh.near)) {
  assert.deepEqual(
    result.xyz.slice(3 * i, 3 * i + 3),
    mesh.xyz.slice(3 * i, 3 * i + 3),
  );
  assert.deepEqual(
    result.normals.slice(3 * i, 3 * i + 3),
    mesh.normals.slice(3 * i, 3 * i + 3),
  );
}
const ids = result.indices.slice(mesh.near - 4800, mesh.near);
assert.deepEqual(ids, result.indices.slice(-4800));
const { xyz, normals, skin } = result;
for (const joint of [9, 5]) {
  const edges = new Map();
  const vertices = new Set();
  let contacts = 0,
    minimum = 10;
  for (let i = 0; i < ids.length; i += 3) {
    const a = ids[i];
    if (skin[a * 4] !== joint || skin[a * 4 + 1] === 237) continue;
    for (let k = 0; k < 3; k++) {
      const u = ids[i + k],
        v = ids[i + ((k + 1) % 3)];
      const edge = Math.min(u, v) * 65536 + Math.max(u, v);
      edges.set(edge, (edges.get(edge) || 0) + 1);
      vertices.add(u);
      assert(Math.hypot(...normals.slice(3 * u, 3 * u + 3)) > 124);
    }
  }
  for (const n of edges.values())
    assert.equal(n, 2, "Open or non-manifold seam");
  assert.equal(vertices.size, joint === 9 ? 368 : 406);
  assert.equal(vertices.size - edges.size / 3, 2);
  if (joint === 5)
    for (const i of vertices) {
      const [x, y, z] = xyz.slice(i * 3, i * 3 + 3),
        u = (y - 1.111) / 0.144;
      const gap =
        Math.hypot(x - 0.188 + 0.025 * u, z + 0.268 - 0.032 * u) -
        0.016 -
        0.002 * u;
      minimum = Math.min(minimum, gap);
      if (gap < 0.001) contacts++;
    }
  console.log({
    joint,
    vertices: vertices.size,
    ...(joint === 5 ? { contacts, minimum } : {}),
  });
  if (joint === 5)
    assert(contacts >= 8 && minimum > 0.0002 && minimum < 0.0007);
}
console.log({ trianglesSaved: (old - result.indices.length) / 3 });

// Sample actual GPU-skinned hand positions across a closed/open cycle.
// Run with --gpu from the same Chromium environment as street-eyes-test.
if (process.argv.includes("--gpu")) {
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  const { chromium } = require("playwright-core");
  const { outputFiles } = require("esbuild").buildSync({
    entryPoints: [
      fileURLToPath(new URL("commuter-detail.js", import.meta.url)),
    ],
    bundle: true,
    write: false,
    format: "cjs",
  });
  const app = { exports: {} };
  new Function("module", "exports", outputFiles[0].text)(app, app.exports);
  const payload = [];
  for (const id of new Set(ids))
    payload.push(...xyz.slice(id * 3, id * 3 + 3), skin[id * 4]);
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const frames = await page.evaluate(
      ({ fit, payload }) => {
        const gl = document.createElement("canvas").getContext("webgl2");
        const program = gl.createProgram();
        for (const [kind, text] of [
          [
            gl.VERTEX_SHADER,
            fit +
              `
        in vec4 rest;
        out vec3 samplePosition;
        uniform float bend;
        void main(){
          gl_Position=vec4(0.,0.,0.,1.);
          vec3 p=rest.xyz,n=vec3(1.,0.,0.);
          if(rest.w==5.)umbrellaPressure(p,bend);
          else swingDigits(p,n,bend,bend*1.6);
          samplePosition=p;
        }`,
          ],
          [gl.FRAGMENT_SHADER, "out vec4 c;void main(){c=vec4(1.);}"],
        ]) {
          const sh = gl.createShader(kind);
          gl.shaderSource(
            sh,
            "#version 300 es\nprecision highp float;\n" + text,
          );
          gl.compileShader(sh);
          if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
            throw Error(gl.getShaderInfoLog(sh));
          gl.attachShader(program, sh);
        }
        gl.transformFeedbackVaryings(
          program,
          ["samplePosition"],
          gl.INTERLEAVED_ATTRIBS,
        );
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS))
          throw Error(gl.getProgramInfoLog(program));
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array(payload),
          gl.STATIC_DRAW,
        );
        const a = gl.getAttribLocation(program, "rest");
        gl.enableVertexAttribArray(a);
        gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 0, 0);
        const bytes = new Float32Array((payload.length * 3) / 4);
        const target = gl.createBuffer();
        gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, target);
        gl.bufferData(
          gl.TRANSFORM_FEEDBACK_BUFFER,
          bytes.byteLength,
          gl.STREAM_READ,
        );
        gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, target);
        gl.enable(gl.RASTERIZER_DISCARD);
        const out = [];
        for (let sample = 0; sample <= 12; sample++) {
          gl.uniform1f(gl.getUniformLocation(program, "bend"), sample / 12);
          gl.beginTransformFeedback(gl.POINTS);
          gl.drawArrays(gl.POINTS, 0, payload.length / 4);
          gl.endTransformFeedback();
          gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, bytes);
          let grip = 0,
            wave = 0,
            wrist = 0;
          for (let i = 0; i < payload.length / 4; i++) {
            const [x, y, z, joint] = payload.slice(4 * i, 4 * i + 4);
            const delta = Math.hypot(
              x - bytes[3 * i],
              y - bytes[3 * i + 1],
              z - bytes[3 * i + 2],
            );
            const u = (y - 1.111) / 0.144;
            if (joint === 5) {
              if (
                Math.hypot(x - 0.188 + 0.025 * u, z + 0.268 - 0.032 * u) <
                0.017 + 0.002 * u
              )
                grip = Math.max(grip, delta);
            } else if (y > 0.791) wrist = Math.max(wrist, delta);
            else wave = Math.max(wave, delta);
          }
          out.push({ wave, wrist, grip });
        }
        return out;
      },
      { fit: app.exports.commuterFit, payload },
    );
    for (const f of frames)
      assert(
        f.wrist === 0 && f.grip === 0 && f.wave > 0.006 && f.wave < 0.086,
        JSON.stringify(f),
      );
    assert(frames[0].wave > frames.at(-1).wave + 0.01);
    console.log(
      frames.length,
      "GPU frames; fixed shaft and wrist at every bend",
    );
  } finally {
    await browser.close();
  }
}
