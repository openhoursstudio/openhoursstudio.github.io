// Measure the production reflection field without the albedo and direct
// lights. Every fragment sees the same source mesh pose at a given angle.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");
const path = require("node:path");

function evaluate({ roomReflection }) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 4;
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl.createProgram();
  function add(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
  }
  add(
    gl.VERTEX_SHADER,
    `
    void main(){
      gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
    }
  `,
  );
  add(
    gl.FRAGMENT_SHADER,
    `
    uniform vec3 point, car, ray;
    uniform vec4 actor;
    uniform float sweep;
    out vec4 pixel;
    ${roomReflection}
    void main(){
      vec3 V=vec3(0.,0.,1.);
      float d=(gl_FragCoord.x/256.-.5)*sweep;
      vec3 R=normalize(ray+vec3(0.,d*.28,d));
      vec3 n=normalize(R+V);
      pixel=vec4(roomGlint(vec3(0.),point,n,V,actor.x,actor.y,
        vec2(actor.z,.5),actor.w,car),1.);
    }
  `,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.disable(gl.DITHER);
  const loc = (n) => gl.getUniformLocation(program, n);
  const face = [1.85, 1.09, 0.75],
    axle = [1, 0, 0.2],
    dark = [0, 0, 1];
  function render(
    role,
    kind,
    ray = axle,
    car = dark,
    p = face,
    sweep = 0,
    uv = 0.5,
    blink = 0,
  ) {
    gl.uniform3fv(loc("point"), p);
    gl.uniform3fv(loc("car"), car);
    gl.uniform3fv(loc("ray"), ray);
    gl.uniform4f(loc("actor"), role, kind, uv, blink);
    gl.uniform1f(loc("sweep"), sweep);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const data = new Uint8Array(256 * 4);
    gl.readPixels(0, 2, 256, 1, gl.RGBA, gl.UNSIGNED_BYTE, data);
    if (gl.getError() !== gl.NO_ERROR) throw Error("reflection readback");
    return Array.from(data);
  }
  function rgb(...args) {
    return render(...args).slice(0, 3);
  }
  const sweeps = [];
  const poses = [
    [0.38, 1.3, -0.73],
    face,
    [0.07, 1.26, -0.12],
    [2.2, 1.34, 0.9],
    [0.04, 0.61, -0.53],
  ];
  for (let id = 0; id < poses.length; ++id) {
    const sw = (t) => render(id, 4, axle, dark, poses[id], t);
    const forward = sw(3),
      reverse = sw(-3);
    let jump = 0,
      error = 0,
      low = 255,
      high = 0;
    for (let i = 0; i < 256; ++i)
      for (let j = 0; j < 3; ++j) {
        const x = forward[4 * i + j];
        high = Math.max(high, x);
        low = Math.min(low, x);
        if (i > 0) jump = Math.max(jump, Math.abs(x - forward[4 * i + j - 4]));
        error = Math.max(error, Math.abs(x - reverse[4 * (255 - i) + j]));
      }
    sweeps.push({ jump, error, low, high });
  }
  return {
    sweeps,
    dusk: rgb(1, 4),
    shift: rgb(1, 4, axle, dark, [1.85, 1.09, 0.121]),
    head: rgb(1, 4, axle, [1.104, 1, 1]),
    tail: rgb(1, 4, axle, [4.754, 1, 1]),
    dim: rgb(1, 10),
    eye: rgb(1, 10, axle, dark, face, 0, 0.375),
    shut: rgb(1, 10, axle, dark, face, 0, 0.375, 1),
    oral: rgb(1, 12),
    kitchen: rgb(2, 4, [-1.37, 0.02, 2.06], dark, poses[2]),
    lantern: rgb(2, 4, [0.95, 0.36, 0.48], dark, poses[2]),
    cafe: rgb(4, 6, axle, dark, poses[4]),
    cafeCar: rgb(4, 6, axle, [1.104, 1, 1], poses[4]),
  };
}

(async () => {
  const m = {};
  const build = buildSync({
    entryPoints: [path.join(__dirname, "room-reflection.js")],
    bundle: true,
    format: "cjs",
    write: false,
  });
  new Function("module", build.outputFiles[0].text)(m);
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const r = await page.evaluate(evaluate, m.exports);
    console.log(r);
    for (const s of r.sweeps) {
      assert(s.error <= 1, "view reversal must reproduce the same pixel");
      assert(s.high - s.low > 12, "missing view response");
      assert(s.jump < 36, "unfiltered seam");
    }
    assert(r.head[2] > r.dusk[2] + 12, "headlight off the pane");
    assert(r.tail[0] > r.dusk[0] + 12, "taillight off the pane");
    assert(r.shift[0] !== r.dusk[0], "glazing parallax");
    assert(r.eye[0] > r.dim[0] + 6, "dry eye");
    assert.deepEqual(r.shut, r.dim);
    assert.deepEqual(r.oral, [0, 0, 0]);
    assert(r.kitchen[2] > r.kitchen[0], "missing street light");
    assert(r.lantern[0] > r.lantern[2], "missing lantern");
    assert(r.cafe[0] > r.cafe[2], "cool cafe light");
    assert.deepEqual(r.cafe, r.cafeCar);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
