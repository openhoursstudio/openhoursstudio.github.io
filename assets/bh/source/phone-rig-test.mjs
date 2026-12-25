// node phone-rig-test.mjs. Probe the actual visitor vertex shader without
// a build or a network request. Keep the 3.7m split and mirror budgets intact.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { chromium } from "playwright-core";
import { buildSync } from "esbuild";
import { phoneMotion, phoneRig, fitHandset } from "./phone-rig.mjs";
import { streetCurves } from "./street-curves.mjs";
import { decodeVisitor } from "./visitor-mesh.mjs";

const source = readFileSync(new URL("./visitors.js", import.meta.url), "utf8");
const { outputFiles } = buildSync({
  stdin: {
    resolveDir: import.meta.dirname,
    contents: source + "\nexport { vertexShader, visitorPose };",
  },
  bundle: true, write: false, format: "cjs", platform: "node",
});
const mod = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(mod, mod.exports);
const { vertexShader, visitorPose } = mod.exports;

function motion(name) {
  const caller = name === "call";
  const mesh = decodeVisitor(Uint8Array.from(gunzipSync(
    readFileSync(new URL("../" + name + ".bin", import.meta.url)),
  )).buffer);
  const n = mesh.xyz.length / 3;
  const before = mesh.near;
  const far = mesh.indices.slice(mesh.near);
  mesh.flex = phoneRig(name, n);
  assert(phoneRig(name, n - 1).every(v => v === 0));
  const caseIDs = caller
    ? [...new Set(mesh.indices.subarray(0, mesh.near))].filter(i => mesh.uv[2*i] === 0)
    : Array.from({ length: 32 }, (_, i) => n+i);
  assert.equal(caseIDs.length, caller ? 84 : 32);
  if (!caller) fitHandset(mesh);
  const m = streetCurves(mesh, caller ? 0 : 30);
  assert.equal(m.close, before + 950 * 6);
  assert.deepEqual(m.indices.slice(m.near, m.near + m.far), far);
  assert.equal(m.xyz.length * 4, m.flex.length * 3);
  assert(m.indices.every(i => i < m.xyz.length / 3));
  assert(caseIDs.every(i => m.flex[4*i+1] === 255));
  const seam = new Map();
  for (let i=0; i<n; i++) {
    const key = m.xyz.slice(3*i, 3*i+3).join();
    const weights = m.flex.slice(4*i, 4*i+4);
    if (seam.has(key)) assert.deepEqual(weights, seam.get(key));
    seam.set(key, weights);
  }
  const input = [];
  for (let i = 0; i < m.xyz.length / 3; i++)
    input.push(...m.xyz.slice(3*i, 3*i+3), ...m.flex.slice(4*i, 4*i+4),
      m.uv[i*2] ? 1 : 0);
  const set = fn => ({set: (...a) => fn(a)});
  const states = [];
  for (let k=0;k<37;k++) {
    const t = k*.24;
    let gesture, attention;
    phoneMotion(set(v => gesture=v), t, caller);
    visitorPose(set(v => attention=v), t, caller);
    states.push({gesture,attention,travel:t*.24});
  }
  return { caller, caseIDs, input, states };
}

function check({ vertexShader, scans }) {
  const gl = document.createElement("canvas").getContext("webgl2");
  const program = gl.createProgram();
  const identity = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
  const prefix = `
#define varying out
#define attribute in
uniform mat4 modelMatrix, projectionMatrix, viewMatrix;
in vec3 position, normal;
in vec2 uv;
`;
  for (const [type, text] of [[gl.VERTEX_SHADER,prefix+vertexShader],
    [gl.FRAGMENT_SHADER,"out vec4 c; void main(){ c=vec4(0.); }"]]) {
    const sh=gl.createShader(type);
    gl.shaderSource(sh, "#version 300 es\nprecision highp float;\n"+text);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program,sh);
  }
  gl.transformFeedbackVaryings(program,["p"],gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const location = name => gl.getUniformLocation(program,name);
  for (const name of ["modelMatrix","projectionMatrix","viewMatrix"])
    gl.uniformMatrix4fv(location(name),false,identity);
  gl.enable(gl.RASTERIZER_DISCARD);
  return scans.map(({caller, input, caseIDs, states}) => {
    const vertices = new Float32Array(input);
    for(let i=0;i<vertices.length;i++) if(i%8>=3&&i%8<7) vertices[i]/=255;
    gl.uniform1i(location("caller"),Number(caller));
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    for(const [name,n,offset] of [["position",3,0],["flex",4,12],["uv",1,28]]) {
      const index=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index,n,gl.FLOAT,false,32,offset);
    }
    const size = vertices.length/8;
    const out=new Float32Array(3*size);
    const target=gl.createBuffer();
    gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,target);
    gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,out.byteLength,gl.STREAM_READ);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,target);
    const run = motion => {
      gl.uniform4fv(location("gesture"),motion);
      gl.beginTransformFeedback(gl.POINTS);
      gl.drawArrays(gl.POINTS,0,size);
      gl.endTransformFeedback();
      gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER,0,out);
      if (gl.getError() || !out.every(Number.isFinite)) throw Error("GPU pose");
    };
    const gap = (src, stride, i, j) => Math.hypot(
      src[stride*i]-src[stride*j], src[stride*i+1]-src[stride*j+1],
      src[stride*i+2]-src[stride*j+2]);
    let warp=0, slide=0, sweep=0, cloth=0;
    for(const {travel,gesture,attention} of states){
      gl.uniform1f(location("travel"),travel);
      gl.uniform4fv(location("attention"),attention);
      run([0,0,0,0]);
      const still=out.slice();
      run(gesture);
      for(const i of caseIDs)
        for(const j of caseIDs)
          warp=Math.max(warp,Math.abs(gap(vertices,8,i,j)-gap(out,3,i,j)));
      for(let i=0;i<size;i++) {
        const d=Math.hypot(...[0,1,2].map(a=>out[3*i+a]-still[3*i+a]));
        if(vertices[8*i+6]>.5) cloth=Math.max(cloth,d);
        if(vertices[8*i+(caller?5:4)]>.7) sweep=Math.max(sweep,d);
        if(vertices[8*i+1]<.04)
          for(let a=0;a<3;a++) slide=Math.max(slide,Math.abs(out[3*i+a]-vertices[8*i+a]));
      }
    }
    return {caller,warp,slide,sweep,cloth};
  });
}
const scans = ["message","call"].map(motion);
const browser = await chromium.launch({channel:"chrome",args:["--enable-unsafe-swiftshader"]});
try {
  const page = await browser.newPage();
  const results = await page.evaluate(check,{vertexShader,scans});
  console.log(results);
  for(const {warp,slide,sweep,cloth} of results){
    // 20 microns is below the scan stream’s 1/15 mm position quantum.
    assert(warp<.00002 && slide<.000001);
    assert(sweep>.004 && sweep<.068);
    assert(cloth>.002 && cloth<.024);
  }
} finally {
  await browser.close();
}
