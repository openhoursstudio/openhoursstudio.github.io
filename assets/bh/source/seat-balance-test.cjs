// Sweep the room clock in both directions, then feed the packed sitting
// meshes to the production balance shader with WebGL transform feedback.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { gunzipSync } = require("node:zlib");
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");

const mod = {};
new Function(
  "module",
  buildSync({
    stdin: {
      contents:
        'export * from "./seat-balance"; export * from "./counter-motion"; export { upholstery } from "./contact-set";',
      resolveDir: __dirname,
    },
    bundle: true,
    format: "cjs",
    write: false,
  }).outputFiles[0].text,
)(mod);
const { createBalance, seatBalance, seatedMotion, upholstery } = mod.exports;
const still = { value: { x: 0, y: 0, z: 0 } };
const body = seatedMotion(still, still);
const seat = createBalance();
const pose = (t, toast = -1, acting) => {
  body.pose(t);
  seat.pose(t, toast, body.uniforms, acting);
  const { loadA, loadB } = seat.uniforms;
  return [...loadA.value, ...loadB.value];
};

const marks = [];
let rate = 0,
  prior;
for (let frame = 0; frame <= 40 * 120; ++frame) {
  const a = pose(frame / 120);
  if (frame % 20 === 0) marks.push(a);
  if (frame > 0) {
    for (const j of [2, 3, 6, 7]) {
      rate = Math.max(rate, Math.abs(a[j] - prior[j]) * 120);
    }
  }
  prior = a;
}
assert(rate < 0.09, "velocity spike at a load change");
for (const hz of [24, 30, 60]) {
  for (let i = 0; i <= 40 * hz; ++i) {
    const v = pose(i / hz);
    if (i % (hz / 6) === 0) assert.deepEqual(v, marks[(6 * i) / hz]);
  }
}
for (let i = marks.length - 1; i >= 0; --i)
  assert.deepEqual(pose(i / 6), marks[i]);
// Table elbow takes the weight first. The shoulders finish settling later.
for (const [t, j] of [
  [3.1, 0],
  [9.45, 4],
]) {
  const a = pose(t);
  assert(a[j + 3] / 0.332 > a[j + 1] + 0.01);
  const values = marks.map((v) => v[j + 3]);
  assert(Math.max(...values) - Math.min(...values) > 0.016);
}
const response = { listenA: { value: [0, 0, 0, 0.02] } };
assert(pose(4, -1, response)[2] > pose(4)[2]);
for (const t of [0, 1.7, 4.2, 8.89, 10.68, 24.2]) {
  assert.deepEqual(pose(t, 0), pose(t));
  assert.deepEqual(pose(t, 2.5), pose(t));
  assert.deepEqual(pose(t, 1.2), pose(0, 1.2));
}

async function probe({ shader, vertices, frames }) {
  const gl = document.createElement("canvas").getContext("webgl2");
  const p = gl.createProgram();
  function attach(kind, src) {
    const s = gl.createShader(kind);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  attach(
    gl.VERTEX_SHADER,
    shader +
      `
    layout(location=0) in vec4 inputPoint;
    out vec4 delta;
    void main(){
      float side=step(16.,inputPoint.w);
      vec3 xyz=inputPoint.xyz, N=vec3(1.,0.,0.);
      balancePose(xyz,N,inputPoint.xyz,inputPoint.w-16.*side,side);
      vec3 cushion=vec3(mix(1.353,2.255,side),.764,mix(.94,.975,side));
      vec3 offset=vec3(0.,0.,.133);
      delta=vec4(xyz-inputPoint.xyz,cushionContact(cushion-offset)-cushionContact(cushion+offset));
      gl_Position=vec4(xyz,1.);
    }`,
  );
  attach(gl.FRAGMENT_SHADER, "out vec4 c;void main(){c=vec4(1.);}");
  gl.transformFeedbackVaryings(p, ["delta"], gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(0);
  const n = vertices.length / 4;
  const out = new Float32Array(n * frames.length * 4);
  const dst = gl.createBuffer();
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, dst);
  gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER, out.byteLength, gl.STREAM_READ);
  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, dst);
  gl.enable(gl.RASTERIZER_DISCARD);
  gl.beginTransformFeedback(gl.POINTS);
  gl.uniform1i(gl.getUniformLocation(p, "occupied"), 1);
  for (const v of frames) {
    for (const id of ["load", "seatTilt"]) {
      gl.uniform4fv(gl.getUniformLocation(p, id + "A"), v.slice(0, 4));
      gl.uniform4fv(gl.getUniformLocation(p, id + "B"), v.slice(4));
    }
    gl.drawArrays(gl.POINTS, 0, n);
  }
  gl.endTransformFeedback();
  gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, out);
  if (gl.getError() !== gl.NO_ERROR) throw Error("feedback read failed");
  let pinned = 0,
    rigid = 0,
    drop = 0,
    rise = 0;
  for (let k = 0; k < frames.length; ++k) {
    for (let i = 0; i < n; ++i) {
      const j = vertices[4 * i + 3],
        y = vertices[4 * i + 1],
        bone = j % 16;
      const a = (k * n + i) * 4,
        x = out[a],
        d = out[a + 1],
        z = out[a + 2];
      const lateral = frames[k][j < 16 ? 1 : 5];
      if (Math.abs(lateral) > 0.022 && !(lateral * out[a + 3] > 0))
        throw Error("Contact lost on loaded side");
      if ((bone === 0 && y < 0.57) || (bone === 6 && y < 1.135)) {
        pinned = Math.max(pinned, Math.hypot(x, d, z));
      } else if (bone === 5 || bone === 2 || (bone === 1 && y > 1.25)) {
        const q = j < 16 ? 2 : 6;
        rigid = Math.max(
          rigid,
          Math.hypot(x - frames[k][q], d, z - frames[k][q + 1]),
        );
      } else if (bone === 0 && y >= 0.72 && y < 0.79) {
        drop = Math.max(drop, -d);
        rise = Math.max(rise, d);
      }
    }
  }
  return { n, pinned, rigid, drop, rise };
}

(async () => {
  const mesh = require("./plate-test.cjs")(gunzipSync(
    fs.readFileSync(path.join(__dirname, "../kanpai.bin")),
  ));
  const vertices = [];
  for (let i = 0; i < mesh.readUInt16LE(4); ++i) {
    const k = 8 + 16 * i,
      j = mesh[k + 9],
      other = j >= 16;
    vertices.push(
      (mesh.readInt16LE(k) / 12000 - (other ? 2.255 : 1.353)) *
        (other ? -1 : 1),
      (mesh.readInt16LE(k + 2) / 12000 - 0.764) / (other ? 0.93 : 1) + 0.764,
      mesh.readInt16LE(k + 4) / 12000 - (other ? 0.975 : 0.94),
      j,
    );
  }
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const frames = [
      pose(0),
      pose(1.6),
      pose(3.58),
      pose(5.3),
      pose(9.96),
      pose(10.85),
      pose(3.58, 0.48),
      pose(3.58, 0.98),
      pose(3.58, 1.79),
    ];
    const r = await page.evaluate(probe, {
      shader: seatBalance + upholstery,
      vertices,
      frames,
    });
    assert(r.pinned === 0 && r.rigid < 1e-6);
    assert(
      r.drop > 0.002 && r.drop < 0.00481 && r.rise > 0.002 && r.rise < 0.00331,
    );
    console.log(
      "Seated contact, replay, 24/30/60/120 Hz, load lead and grip",
      r,
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
