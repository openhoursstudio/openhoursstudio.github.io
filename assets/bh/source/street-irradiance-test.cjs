// Read the production binary and sample the actual GLSL, including old and
// unavailable bakes. Keep the outer rows at the edge of the two depth slabs.
const assert = require("node:assert/strict");
const path = require("node:path");
const { readFileSync } = require("node:fs");
const { gunzipSync } = require("node:zlib");
const { chromium } = require("playwright-core");
const bundle = require("esbuild").buildSync({
  stdin: {
    contents: 'export {lightVolume} from "./roji"; export * from "./street-irradiance";',
    resolveDir: __dirname,
  },
  bundle: true, platform: "node", format: "cjs", write: false,
});
const m = { exports: {} };
new Function("module", bundle.outputFiles[0].text)(m);
const { lightVolume, irradiance, wetWindow, probeCount } = m.exports;
const raw = gunzipSync(readFileSync(path.join(__dirname, "../spill.bin")));
assert.equal(raw.length, probeCount * 8);

async function sample({ shader, width, height, depth, data }) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 10;
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl.createProgram();
  function attach(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
  }
  attach(gl.VERTEX_SHADER, `
    void main(){ gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.); }`);
  attach(gl.FRAGMENT_SHADER, `
    uniform float dawn;
    ${shader}
    out vec4 color;
    void main(){
      int row=int(gl_FragCoord.y);
      float x=gl_FragCoord.x/128.;
      vec3 p=vec3(1.87,1.4,x*43.-32.);
      vec3 n=vec3(1.,0.,0.);
      if(row<2) n.x=row==0?1.:-1.;
      if(row==2){ p=vec3(0.,3.8,p.z); n=vec3(0.,1.,0.); }
      if(row>=3 && row<=6){
        p.x=x*5.-2.5;
        p.z=row==3?12.:row==4?400.:row==5?-33.:-400.;
      }
      if(row>=7){
        vec3 ray=normalize(vec3(row==8?1.:-1.,0.,.3));
        color=vec4(windowImage(p,ray,row==9?1.:0.,1.),1.);
      } else color=vec4(indirect(p,n)*3.,1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const target = gl.TEXTURE_3D;
  gl.bindTexture(target, gl.createTexture());
  gl.texImage3D(target, 0, gl.RGBA8, width, height, depth, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(data));
  for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R])
    gl.texParameteri(target, wrap, gl.CLAMP_TO_EDGE);
  for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(target, filter, gl.LINEAR);
  gl.disable(gl.DITHER);
  function render(dawn) {
    gl.uniform1f(gl.getUniformLocation(program, "dawn"), dawn);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const pixels = new Uint8Array(canvas.width * canvas.height * 4);
    gl.readPixels(0, 0, 128, 10, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    if (gl.getError()) throw Error("WebGL sampling failed");
    return Array.from({ length: 10 }, (_, i) => Array.from(pixels.slice(i * 512, (i + 1) * 512)));
  }
  return [render(0), render(1), render(0)];
}

(async () => {
  const browser = await chromium.launch({channel: "chrome", args: ["--enable-unsafe-swiftshader"]});
  try {
    const page = await browser.newPage();
    const sum = (row, channel = 0) => row.reduce((v, x, i) => v + (i % 4 === channel ? x : 0), 0);
    for (const [size, expected] of [[raw.length, 194], [raw.length / 2, 97], [3, 1], [0, 1]]) {
      const tex = lightVolume(size ? Uint8Array.from(raw.subarray(0, size)).buffer : null);
      const { width, height, depth, data } = tex.image;
      assert.deepEqual([width, height, depth], expected === 1 ? [1, 1, 1] : [13, 9, expected]);
      const [night, morning, reverse] = await page.evaluate(sample, {
        shader: irradiance + wetWindow, width, height, depth, data: Array.from(data),
      });
      assert.deepEqual(night, reverse);
      assert.deepEqual(night[3], night[4]);
      assert.deepEqual(night[5], night[6]);
      assert(sum(morning[2]) > sum(night[2]));
      if (depth === 194) {
        const delta = night[0].reduce((v, x, i) => v + Math.abs(x - night[1][i]), 0);
        assert(delta > 500);
        assert(sum(night[7]) > sum(night[9]) && sum(night[9]) > 0);
        assert.equal(sum(night[8]), 0);
      }
      tex.dispose();
    }
    console.log("Street irradiance, Z limits, window rays, reverse, legacy and fallback passed");
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
