// Measure the secondary tissue field alone so motion of the camera, torso,
// jaw and neck cannot make an inactive expression pass. Baked scans, lip
// pairs and real audio are exercised separately in counter-motion-test.cjs.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");

function evaluate({ field, probes, cases }) {
  const gl = document.createElement("canvas").getContext("webgl2");
  const program = gl.createProgram();
  const attach = (kind, body) => {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n" + body);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  };
  attach(
    gl.VERTEX_SHADER,
    `
    layout(location=0) in vec2 uv;
    out vec3 delta,normalDelta;
    uniform vec4 say,mood,context;
    ${field}
    void main(){
      delta=vec3(0.);
      normalDelta=vec3(0.);
      facialAction(delta,normalDelta,uv,say,mood,context.x,context.y,
                   say.x*(1.-say.w),context.zw);
      delta*=1000.;
      gl_Position=vec4(0.,0.,0.,1.);
    }`,
  );
  attach(gl.FRAGMENT_SHADER, "out vec4 c;void main(){c=vec4(0.);}");
  gl.transformFeedbackVaryings(
    program,
    ["delta", "normalDelta"],
    gl.INTERLEAVED_ATTRIBS,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const vertices = Object.values(probes);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array(vertices.flat()),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const output = new Float32Array(
    5 * vertices.length * Object.keys(cases).length * 6,
  );
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, buf);
  gl.bufferData(
    gl.TRANSFORM_FEEDBACK_BUFFER,
    output.byteLength,
    gl.STREAM_READ,
  );
  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, buf);
  const loc = (name) => gl.getUniformLocation(program, name);
  const zero = [0, 0, 0, 0];
  gl.enable(gl.RASTERIZER_DISCARD);
  gl.beginTransformFeedback(gl.POINTS);
  for (let id = 0; id < 5; ++id) {
    for (const { say = zero, mood = zero, t = 0, eye = 0 } of Object.values(
      cases,
    )) {
      gl.uniform4fv(loc("say"), say);
      gl.uniform4fv(loc("mood"), mood);
      gl.uniform4f(loc("context"), id, t - id * 2.41, eye, 0);
      gl.drawArrays(gl.POINTS, 0, vertices.length);
    }
  }
  gl.endTransformFeedback();
  gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, output);
  if (gl.getError() !== gl.NO_ERROR)
    throw Error("Facial transform feedback failed");
  return [...output];
}

const probes = {
  temple: [0.789, 0.51],
  scalp: [0.5, 0.25],
  throat: [0.5, 0.9],
  archL: [0.35, 0.416],
  archR: [0.65, 0.416],
  inner: [0.57, 0.416],
  bag: [0.625, 0.537],
  cheekL: [0.36, 0.58],
  cheekR: [0.64, 0.58],
  ala: [0.545, 0.623],
  fold: [0.594, 0.655],
  inset: [0.58, 0.655],
  upper: [0.56, 2866 / 4095],
  lower: [0.56, 2868 / 4095],
  cavity: [0.56, 0.7],
  chin: [0.515, 0.77],
};
const cases = {
  rest: {},
  smile: { mood: [0, 0.24, 0, 0.68] },
  blink: { mood: [1, 0.24, 0, 0.68] },
  arch: { mood: [0, 0, 0.42, 0] },
  frown: { mood: [0, 0, -0.32, 0] },
  seal: { say: [1, 0, 0, 1] },
  pucker: { say: [0.6, 0, 1, 0] },
  stretch: { say: [0.6, 1, 0, 0] },
  look: { eye: 0.009 },
  pause: { t: 3.39 },
  resume: { t: 4.32 },
  rewind: { t: 3.39 },
};

(async () => {
  const m = {};
  const bundle = buildSync({
    entryPoints: [require.resolve("./counter-expression.js")],
    format: "cjs",
    bundle: true,
    write: false,
  });
  new Function("module", bundle.outputFiles[0].text)(m);
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const raw = await page.evaluate(evaluate, {
      field: m.exports.facialActions,
      probes,
      cases,
    });
    let i = 0;
    const record = (map, fn) =>
      Object.fromEntries(Object.keys(map).map((k) => [k, fn()]));
    for (let id = 0; id < 5; id++) {
      const frames = record(cases, () =>
        record(probes, () => {
          const sample = raw.slice(i, i + 6);
          i += 6;
          return sample;
        }),
      );
      const {
        rest,
        smile,
        blink,
        arch,
        frown,
        seal,
        pucker,
        stretch,
        look,
        pause,
        resume,
        rewind,
      } = frames;
      assert.deepEqual(rest, resume);
      assert.deepEqual(pause, rewind);
      assert(pause.inner[1] > 0.1);
      assert(look.archR[1] > 0.22 && look.archL[1] === 0);
      assert(arch.archR[1] > 1 && arch.archL[1] > 1);
      assert(Math.abs(arch.archL[1] - arch.archR[1]) > 0.8);
      assert(frown.inner[0] < -0.8 && frown.inner[1] < -1);
      assert(smile.cheekL[1] > 2 && smile.cheekR[1] > 2);
      assert(Math.abs(smile.cheekL[1] - smile.cheekR[1]) > 0.5);
      assert(smile.bag[1] - blink.bag[1] > 0.5);
      assert(smile.ala[1] > 0.92 && smile.fold[2] < -0.31);
      assert(smile.inset[3] > 0.025);
      assert(seal.chin[2] > 2 && pucker.chin[2] > 1);
      assert(stretch.cheekR[1] > pucker.cheekR[1]);
      for (const pose of Object.values(frames)) {
        assert.deepEqual(pose.upper, pose.lower);
        assert.deepEqual(pose.upper, pose.cavity);
        for (const name of ["temple", "scalp", "throat"])
          assert(pose[name].every((v) => v === 0));
        for (const data of Object.values(pose)) {
          assert(Math.hypot(...data.slice(0, 3)) < 6);
          assert(Math.hypot(...data.slice(3)) < 0.32);
        }
      }
      console.log(
        id,
        "cheek lift (mm)",
        smile.cheekL[1].toFixed(2),
        smile.cheekR[1].toFixed(2),
      );
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
