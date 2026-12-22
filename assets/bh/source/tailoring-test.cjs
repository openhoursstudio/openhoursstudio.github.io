// Isolate the production fabric pass on every shipped vertex. This checks
// *cloth-induced* movement before the animated grip and skeletal transforms.
// Run node tailoring-test.cjs. No network, server or stage build required.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { gunzipSync } = require("node:zlib");
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");

const bundle = buildSync({
  stdin: {
    resolveDir: __dirname,
    contents: [
      'export * from "./drape";',
      'export * from "./gesture";',
      'export * from "./counter-motion";',
      'export { Vector4 } from "three/src/math/Vector4.js";',
      'export { characterMesh } from "./kanpai";',
    ].join("\n"),
  },
  write: false,
  format: "cjs",
  platform: "node",
  bundle: true,
});
const mod = {};
new Function("module", bundle.outputFiles[0].text)(mod);
const M = mod.exports;
const asset = (file) =>
  gunzipSync(fs.readFileSync(path.join(__dirname, "..", file + ".bin")));
const kit = asset("chef"),
  split = kit.readUInt32LE(4) + 8;
const meshes = [
  asset("bartender"),
  kit.subarray(split),
  kit.subarray(8, split),
  asset("kanpai"),
];

function input(data, role) {
  const pair = role === 3;
  const geo = M.characterMesh(
    data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
  );
  const { position, normal, rig } = geo.attributes;
  const vertices = [];
  for (let i = 0; i < position.count; i++) {
    const b = pair && rig.getX(i) >= 16 ? 1 : 0;
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i);
    vertices.push(
      pair ? (x - (b ? 2.255 : 1.353)) * (1 - 2 * b) : x,
      pair ? 0.764 + (y - 0.764) / (1 - 0.07 * b) : y,
      pair ? z - (b ? 0.975 : 0.94) : z,
      normal.getX(i) * (1 - 2 * b),
      normal.getY(i),
      normal.getZ(i),
      rig.getX(i) - 16 * b,
      rig.getY(i),
      b,
    );
  }
  const a = new M.Vector4(),
    b = new M.Vector4();
  const voice = { value: new M.Vector4(0, 0, 0, 0) };
  const body = pair ? M.seatedMotion(voice, voice) : M.serviceMotion(voice);
  const cloth = pair ? M.createGuestFabric() : M.createServiceFabric();
  const frames = [];
  for (let i = 0; i <= 480; i++) {
    const t = i / 60,
      since = t - 1;
    voice.value.x = Math.max(0, Math.sin(t * 4));
    if (pair) {
      M.sampleConversation(t, a, b);
      body.pose(t);
      cloth.pose(t, since, a, b, body.uniforms);
    } else {
      M.sampleBow(since, a);
      body.pose(
        t,
        since,
        role === 1,
        role === 0 ? Math.min(1, Math.max(0, (t - 3) / 3)) : 0,
      );
      cloth.pose(t, since, a, role === 0, role === 1, body.uniforms);
    }
    if (!(i % 20))
      frames.push(
        Object.fromEntries(
          Object.entries(cloth.uniforms).map(([k, u]) => [
            k,
            Array.from(u.value),
          ]),
        ),
      );
  }
  const faces = [];
  for (let i = 0; i < geo.index.count; i += 3) {
    if (i>=geo.userData.full && i<geo.userData.end) continue;
    const index = geo.index.array[i];
    if (
      [0, 3, 5].includes(rig.getY(index)) &&
      [1, 4, 5, 6].includes(rig.getX(index) % 16)
    ) {
      faces.push(...geo.index.array.subarray(i, i + 3));
    }
  }
  return {
    pair,
    vertices,
    faces,
    frames,
    vertex: pair ? M.guestFabric : M.serviceFabric,
    fragment: M.tailoredFabric,
  };
}

function measure({ pair, vertices, faces, frames, vertex, fragment }) {
  const gl = document.createElement("canvas").getContext("webgl2");
  const program = gl.createProgram();
  function attach(stage, code) {
    const shader = gl.createShader(stage);
    gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n" + code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  attach(
    gl.VERTEX_SHADER,
    [
      "#define varying out",
      "in vec3 pos, norm, rig; out vec3 q,n;",
      vertex,
      "void main(){q=pos;n=norm;",
      pair
        ? "guestDrape(q,n,rig.x,rig.y,rig.z);"
        : "serviceDrape(q,n,rig.x,rig.y);",
      "gl_Position=vec4(q,1.);}",
    ].join("\n"),
  );
  attach(
    gl.FRAGMENT_SHADER,
    [
      "#define varying in",
      "in vec3 q,n; out vec4 shade;",
      fragment,
      "void main(){shade=vec4(clothLight(vec3(.5),q,n,vec3(0.,0.,1.),vec3(0.,1.,0.),.5),1.);}",
    ].join("\n"),
  );
  gl.transformFeedbackVaryings(
    program,
    ["q", "n", "fabricState"],
    gl.INTERLEAVED_ATTRIBS,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const input = new Float32Array(vertices),
    samples = new Float32Array(input.length);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, input, gl.STATIC_DRAW);
  for (const [attr, offset] of [
    ["pos", 0],
    ["norm", 12],
    ["rig", 24],
  ]) {
    const id = gl.getAttribLocation(program, attr);
    gl.enableVertexAttribArray(id);
    gl.vertexAttribPointer(id, 3, gl.FLOAT, false, 36, offset);
  }
  const out = gl.createBuffer();
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, out);
  gl.bufferData(
    gl.TRANSFORM_FEEDBACK_BUFFER,
    samples.byteLength,
    gl.STREAM_READ,
  );
  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, out);
  gl.enable(gl.RASTERIZER_DISCARD);
  const stats = Array.from({ length: pair ? 2 : 1 }, () => ({
    anchored: 0,
    drift: 0,
    front: 0,
    arm: 0,
    normal: 0,
    tension: 0,
    shoulder: 0,
    collar: 0,
    flex: 0,
    accessory: 0,
    towel: 0,
    flipped: 0,
    triangles: 0,
  }));
  function triangle(data, a, b, c) {
    const x = data[b] - data[a],
      y = data[b + 1] - data[a + 1],
      z = data[b + 2] - data[a + 2];
    const u = data[c] - data[a],
      v = data[c + 1] - data[a + 1],
      w = data[c + 2] - data[a + 2];
    return [y * w - z * v, z * u - x * w, x * v - y * u];
  }
  const initial = new Float32Array(samples.length);
  for (const frame of frames) {
    for (const [k, value] of Object.entries(frame))
      gl.uniform4fv(gl.getUniformLocation(program, k), value);
    gl.beginTransformFeedback(gl.POINTS);
    gl.drawArrays(gl.POINTS, 0, input.length / 9);
    gl.endTransformFeedback();
    gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, samples);
    if (frame === frames[0]) initial.set(samples);
    if (gl.getError() !== gl.NO_ERROR || !samples.every(Number.isFinite))
      throw Error("Invalid fabric pose");
    for (let i = 0; i < faces.length; i += 3) {
      const a = 9 * faces[i],
        b = 9 * faces[i + 1],
        c = 9 * faces[i + 2];
      const s = stats[input[a + 8]];
      const [x, y, z] = triangle(input, a, b, c);
      if (x * x + y * y + z * z < 1e-16) continue;
      const [u, v, w] = triangle(samples, a, b, c);
      if (x * u + y * v + z * w <= 0) {s.flipped++;s.edge=[a/9,b/9,c/9];}
      s.triangles++;
    }
    for (let i = 0; i < input.length; i += 9) {
      const x = input[i],
        y = input[i + 1],
        z = input[i + 2];
      const joint = input[i + 6],
        kind = input[i + 7],
        s = stats[input[i + 8]];
      const delta =
        Math.hypot(samples[i] - x, samples[i + 1] - y, samples[i + 2] - z) *
        1000;
      const pinned =
        ![0, 3, 5].includes(kind) ||
        joint === 0 ||
        joint === 2 ||
        (pair && joint === 5 && x >= 0.212) ||
        (pair && joint === 6 && z <= -0.39) ||
        (!pair && joint === 5) ||
        (!pair && joint === 4 && z <= 0.34) ||
        (joint === 1 && (y <= 0.938 || y >= 1.332));
      // The range between cap and armpit used to be almost rigid.
      // Check real motion across frames, independent of the bind offset.
      const side = Math.abs(pair ? z : x);
      if ([0, 5].includes(kind) && joint === 1 && y >= 1.332)
        s.collar = Math.max(s.collar, delta);
      const sleeve = pair ? joint === 4 : joint === 1;
      if (sleeve && [0, 5].includes(kind) && side >= .175 &&
          y >= 1.268 && y <= 1.304) {
        s.shoulder = Math.max(s.shoulder, delta);
        s.flex = Math.max(s.flex, 1000 * Math.hypot(
          samples[i] - initial[i],
          samples[i + 1] - initial[i + 1],
          samples[i + 2] - initial[i + 2],
        ));
      }
      if (pinned) {
        s.anchored++;
        s.drift = Math.max(s.drift, delta);
      } else if (!pair && joint === 4) {
        s.towel = Math.max(s.towel, delta);
      } else if (joint === 1 && Math.abs(pair ? z : x) < 0.117) {
        if (kind === 3) s.accessory = Math.max(s.accessory, delta);
        else if ((pair ? x : z) > 0.13) s.front = Math.max(s.front, delta);
      } else {
        s.arm = Math.max(s.arm, delta);
        s.normal = Math.max(
          s.normal,
          Math.hypot(
            samples[i + 3] - input[i + 3],
            samples[i + 4] - input[i + 4],
            samples[i + 5] - input[i + 5],
          ),
        );
      }
      s.tension = Math.max(s.tension, samples[i + 7]);
    }
  }
  return stats;
}

(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const roles = ["bar", "kaede", "hotaru", "regularA", "regularB"];
    for (const [i, mesh] of meshes.entries()) {
      const records = await page.evaluate(measure, input(mesh, i));
      for (const [k, s] of records.entries()) {
        console.log(roles[i + k], s);
        assert(s.anchored > 1000 && s.drift === 0);
        assert(s.collar === 0 && s.shoulder < 6 && s.flex > 1 && s.flex < 6,
          "shoulder should yield under load without disturbing the collar");
        assert(s.triangles > 0 && s.flipped === 0);
        assert(s.front > 1 && s.front < 10);
        assert(s.arm > 1 && s.arm < 11 && s.normal > 0.08);
        assert(s.tension > 0.35 && s.tension <= 1.001);
        assert(s.towel <= 22);
        assert(s.accessory < 10);
      }
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
