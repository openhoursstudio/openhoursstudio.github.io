// node street-eyes-test.cjs. Exercise the same gaze clock and both scanned
// lid surfaces without loading the scene, making a build or accessing a URL.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const { outputFiles } = require("esbuild").buildSync({
  absWorkingDir: __dirname,
  stdin: {
    resolveDir: __dirname,
    contents: 'export * from "./street-eyes"; export { commuterFit } from "./commuter-detail";',
  },
  bundle: true,
  write: false,
  platform: "node",
  format: "cjs",
});
const lib = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(lib, lib.exports);
const { visitorPose, scanOrbit, scanEyes, commuterFit } = lib.exports;
function pose(time, caller) {
  let sample;
  visitorPose({ set(...values) { sample = values; } }, time, caller);
  return sample;
}
for (const caller of [true, false]) {
  let prev = pose(0, caller);
  let closures = 0;
  for (let i = 1; i <= 8570; ++i) {
    const now = pose(i / 1000, caller);
    assert(now.every(Number.isFinite));
    assert(now[0] >= 0 && now[0] <= 1 && Math.abs(now[1]) < 3);
    assert(Math.abs(now[2]) < 2 && Math.abs(now[3]) < 1.5);
    assert(now.every((v, k) => Math.abs(v - prev[k]) < 0.043));
    if (now[0] > 0.5 && prev[0] <= 0.5) ++closures;
    prev = now;
  }
  assert.equal(closures, 3);
  assert(pose(0, caller).every((v, k) => Math.abs(v - prev[k]) < 1e-12));
}

function probe({ scanOrbit, scanEyes, commuterFit, states }) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 64;
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl.createProgram();
  function compile(type, text) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n" + text);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  compile(gl.VERTEX_SHADER, `
    ${commuterFit}
    out vec3 fitted;
    void main(){
      vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
      gl_Position=vec4(2.*p-1.,0.,1.);
      int id=gl_VertexID;
      float tag=id==0?5.:id==1?22.:id==2?3.:id==3?1.:9.;
      vec3 rest=vec3(-.249,1.352,-.082),n=vec3(0.,0.,1.);
      if(id==0)rest=vec3(.162,1.225,-.242);
      if(id==1)rest=vec3(.014,1.47,-.148);
      if(id==3)rest=vec3(.209,1.134,-.189);
      if(id==4)rest=vec3(-.243,.815,-.069);
      if(id>=5)rest=vec3(-.236,.68,-.074);
      fitted=rest;
      if(id>=4)swingDigits(fitted,n,id==6?1.:0.,.84);
      commuterCut(fitted,rest,tag,vec3(.86,.59,.47));
      fitted-=rest;
    }`);
  compile(gl.FRAGMENT_SHADER, `
    out vec4 pixel;
    uniform vec3 centre;
    uniform bool caller;
    ${scanOrbit}
    ${scanEyes}
    void main() {
      vec3 p=centre+vec3((gl_FragCoord.xy-vec2(64.,32.))*.0004,0.);
      vec3 view=vec3(0.,0.,1.);
      pixel=vec4(gazeDetail(vec3(.4,.16,.1),p,caller,view,view,view,1.),1.);
    }`);
  gl.transformFeedbackVaryings(program, ["fitted"], gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const fit = new Float32Array(21);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, buffer);
  gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER, fit.byteLength, gl.STREAM_READ);
  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, buffer);
  gl.enable(gl.RASTERIZER_DISCARD);
  gl.beginTransformFeedback(gl.POINTS);
  gl.drawArrays(gl.POINTS, 0, 7);
  gl.endTransformFeedback();
  gl.disable(gl.RASTERIZER_DISCARD);
  gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, fit);
  // The umbrella grip and its cuff, plus the UV-encoded face, must never
  // be moved by the shoulder or neck correction. Only fingertips flex.
  if (!fit.every(Number.isFinite) || fit.slice(0,6).some(Boolean) ||
      fit.slice(9,12).some(Boolean) || fit[6] < .02 || fit[7] > -.01 ||
      Math.abs(fit[14]) > .0001 || fit[20] < .009 || fit[20] > .026)
    throw Error("Commuter fitting moved a fixed joint " + fit);
  const bytes = new Uint8Array(128 * 64 * 4);
  return states.map(({ caller, eye, open, shut }) => {
    gl.uniform3fv(gl.getUniformLocation(program, "centre"), eye);
    gl.uniform1i(gl.getUniformLocation(program, "caller"), caller);
    const render = (state) => {
      gl.uniform4fv(gl.getUniformLocation(program, "attention"), state);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.readPixels(0, 0, 128, 64, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
      return bytes.slice();
    };
    const a = render(open), b = render(shut);
    let changes = 0;
    for (let i = 0; i < a.length; i += 4) {
      if (Math.abs(a[i] - b[i]) > 15) changes++;
    }
    return changes;
  });
}
(async () => {
  const states = [
    [true, [-0.0142, 1.7141, 0.079]], [true, [0.05, 1.7164, 0.063]],
    [false, [-0.069, 1.4741, 0.117]], [false, [-0.018, 1.4785, 0.145]],
  ].map(([caller, eye]) => ({ caller, eye, open: pose(1.5, caller), shut: pose(caller ? 1.77 : 2.004, caller) }));
  const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage();
    const differences = await page.evaluate(probe, { scanOrbit, scanEyes, commuterFit, states });
    assert(differences.every(n => n > 150 && n < 3000), String(differences));
    console.log("Street clocks, fixed grip, shoulder, fingertip and four eyelids passed", differences);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
