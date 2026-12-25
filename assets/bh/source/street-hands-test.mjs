import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { streetHands, handMotion } from "./street-hands.mjs";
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
const loopIds = new Map();
for (const v of new Set(ids)) {
  if (skin[4 * v] !== 9) continue;
  const loop = skin[4 * v + 3];
  loopIds.set(loop, 1 + (loopIds.get(loop) ?? 0));
}
assert.equal(loopIds.get(0), 123); // Palm and four welded knuckles
for (let d = 0; d < 5; d++) {
  const firstLoop = d === 4 ? 32 : d * 8 + 1;
  for (let r = 0; r < 7; r++)
    assert.equal(loopIds.get(firstLoop + r), r < 6 ? 8 : 1);
}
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
  const vertices = [...new Set(ids)];
  for (const id of vertices)
    payload.push(...xyz.slice(id * 3, id * 3 + 3), skin[id * 4], skin[id * 4 + 3]);
  // Sample every unique edge. Edges within each digit ring must
  // retain their original length even at maximum flexion.
  const lut = new Map(vertices.map((v, i) => [v, i]));
  const edges = [];
  for (let k = 0; k < ids.length; k++) {
    const a = ids[k], b = ids[k + (k % 3 === 2 ? -2 : 1)];
    if (a >= b) continue;
    const rigid = skin[a * 4] === 9 && skin[a * 4 + 3] === skin[b * 4 + 3];
    const span = Math.hypot(
      xyz[3*a] - xyz[3*b], xyz[3*a+1] - xyz[3*b+1], xyz[3*a+2] - xyz[3*b+2],
    );
    edges.push([3*lut.get(a), 3*lut.get(b), span, rigid]);
  }
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const frames = await page.evaluate(
      ({ fit, payload, edges }) => {
        const gl = document.createElement("canvas").getContext("webgl2");
        const program = gl.createProgram();
        for (const [kind, text] of [
          [
            gl.VERTEX_SHADER,
            fit +
              `
        in vec4 rest;
        in float sectionId;
        out vec3 samplePosition;
        uniform float bend,time,phase,day;
        void main(){
          gl_Position=vec4(0.,0.,0.,1.);
          vec3 p=rest.xyz,n=vec3(1.,0.,0.);
          if(rest.w==5.)carryGrip(p,n,bend,phase,day);
          else walkHand(p,n,bend,time,phase,day,sectionId);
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
        gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 20, 0);
        const section = gl.getAttribLocation(program, "sectionId");
        gl.enableVertexAttribArray(section);
        gl.vertexAttribPointer(section, 1, gl.FLOAT, false, 20, 16);
        const bytes = new Float32Array((payload.length * 3) / 5);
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
        const set = (key, x) => gl.uniform1f(gl.getUniformLocation(program, key), x);
        for (let frame = 0; frame < 98; frame++) {
          // A full stride, the greeting transition, then the held wave.
          const sample = frame % 49;
          set("bend", Math.min(1, Math.max(0, (sample - 12) / 12)));
          set("time", (sample - 12) / 24);
          set("phase", sample * Math.PI / 6);
          set("day", Math.floor(frame / 49));
          gl.beginTransformFeedback(gl.POINTS);
          gl.drawArrays(gl.POINTS, 0, payload.length / 5);
          gl.endTransformFeedback();
          gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, bytes);
          let grip = 0,
            wave = 0,
            wrist = 0;
          const tips = [];
          let strain = 0, ringDrift = 0, squeeze = 0;
          for (const [a,b,span,rigid] of edges) {
            const length = Math.hypot(
              bytes[a] - bytes[b],
              bytes[a+1] - bytes[b+1],
              bytes[a+2] - bytes[b+2],
            );
            strain = Math.max(strain, Math.abs(length / span - 1));
            if (rigid) ringDrift = Math.max(ringDrift, Math.abs(length - span));
          }
          for (let i = 0; i < payload.length / 5; i++) {
            const [x, y, z, joint, loop] = payload.slice(5 * i, 5 * i + 5);
            const delta = Math.hypot(
              x - bytes[3 * i],
              y - bytes[3 * i + 1],
              z - bytes[3 * i + 2],
            );
            const u = (y - 1.111) / 0.144;
            if (joint === 5) {
              if (
                Math.hypot(x - 0.188 + 0.025 * u, z + 0.268 - 0.032 * u) <
                0.0189 + 0.002 * u
              )
                grip = Math.max(grip, delta);
              squeeze = Math.max(squeeze, delta);
            } else if (y > 0.791 || loop === 0) wrist = Math.max(wrist, delta);
            else wave = Math.max(wave, delta);
            if (joint === 9 && (loop % 8 === 7 || loop === 38))
              tips[loop >> 3] = [...bytes.slice(3 * i, 3 * i + 3)];
          }
          out.push({ wave, wrist, grip, tips, strain, ringDrift, squeeze });
        }
        if (gl.getError()) throw new Error("Invalid hand feedback");
        return out;
      },
      { fit: app.exports.commuterFit + handMotion, payload, edges },
    );
    for (const f of frames)
      assert(
        f.wrist === 0 && f.grip === 0 && f.wave > 0.006 && f.wave < 0.086 &&
        f.strain < 0.4 && f.ringDrift < 0.000002 && f.squeeze < 0.0025,
        JSON.stringify(f),
      );
    assert(frames[0].wave > frames.at(-1).wave + 0.01);
    for (const start of [0, 49]) {
      const walk = frames.slice(start, start + 12);
      const wave = frames.slice(start + 24, start + 49);
      assert(Math.max(...wave.map((f) => f.squeeze)) > 0.001);
      for (let d = 0; d < 5; d++) {
        const flexion = (window) => {
          const z = window.map((f) => f.tips[d][2]);
          return Math.max(...z) - Math.min(...z);
        };
        assert(flexion(walk) > 0.001);
        assert(flexion(wave) > 0.002);
      }
    }
    assert.notDeepEqual(frames[36].tips, frames[85].tips);
    console.log(
      frames.length,
      "GPU frames with fixed shaft, wrist and webs. Peak ring drift (mm)",
      1000 * Math.max(...frames.map((f) => f.ringDrift)),
    );
  } finally {
    await browser.close();
  }
}
