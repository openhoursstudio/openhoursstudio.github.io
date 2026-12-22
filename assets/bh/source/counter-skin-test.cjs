// Exercise the actual shader with a moving lamp on a fixed patch of cheek.
// No secrets or network. A flat comparison isolates the five relief maps
// from the existing pore atlas and changes in the base pigment.
const { buildSync } = require("esbuild");
const { chromium } = require("playwright-core");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

async function sample({ source, pixels }) {
  const canvas = document.createElement("canvas");
  const size = 192;
  canvas.width = canvas.height = size;
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl.createProgram();
  function compile(type, body) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n" + body);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  compile(gl.VERTEX_SHADER, `
    out vec2 uv;
    void main() {
      vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
      uv=vec2(.5,.55)+v*vec2(.29,-.29);
      gl_Position=vec4(v,0.,1.);
    }`);
  compile(gl.FRAGMENT_SHADER, `
    in vec2 uv;
    out vec4 outputColor;
    uniform sampler2D captured, houseMap;
    uniform bool houseReady, scanned;
    uniform float id, side;
    float softSpot(vec2 d){return exp(-dot(d,d));}
    ${source}
    void main() {
      vec2 tile=vec2(mod(id,3.),floor(id/3.));
      vec3 p=vec3(uv.x,-uv.y,0.);
      vec3 n=normalize(vec3(uv.x-.5,.55-uv.y,.48));
      vec3 l=normalize(vec3(side,.56,.68));
      vec3 dye=texture(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
      vec3 c=roomSkin(dye,uv,id,tile,p,p,n,vec3(0.,0.,1.),l,
                     vec3(1.,.64,.32),vec3(.22,.65,.84));
      outputColor=vec4(c,1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const image = new Image();
  image.src = "data:image/webp;base64," + pixels;
  await image.decode();
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.disable(gl.DITHER);
  const loc = (n) => gl.getUniformLocation(program, n);
  function draw(role, lamp, detailed, n) {
    gl.uniform1f(loc("id"), role);
    gl.uniform1f(loc("side"), lamp);
    gl.uniform1i(loc("houseReady"), Number(detailed));
    gl.viewport(0, 0, n, n);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const out = new Uint8Array(n * n * 4);
    gl.readPixels(0, 0, n, n, gl.RGBA, gl.UNSIGNED_BYTE, out);
    if (gl.getError() !== gl.NO_ERROR) throw Error("readback error");
    return out;
  }
  const results = [];
  for (let i = 0; i < 5; ++i) {
    const key = draw(i, .74, true, size);
    const base = draw(i, .74, false, size);
    const fill = draw(i, -.74, true, size);
    let changed = 0, lamps = 0, hot = 0;
    for (let j = 0; j < key.length; j += 4) {
      if (Math.abs(key[j] - base[j]) > 2) ++changed;
      if (Math.abs(key[j] - fill[j]) > 10) ++lamps;
      if (key[j] === 255) ++hot;
    }
    const far = draw(i, .74, true, 12);
    const flat = draw(i, .74, false, 12);
    results.push({ changed, lamps, hot, quiet: far.every((v,j) => v === flat[j]) });
  }
  return results;
}

(async () => {
  const m = {};
  const build = buildSync({
    entryPoints: [path.join(__dirname, "counter-skin.js")],
    bundle: true, format: "cjs", write: false,
  });
  new Function("module", build.outputFiles[0].text)(m);
  const browser = await chromium.launch({
    channel: "chrome", args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    for (const name of ["counter", "counter-small"]) {
      const pixels = readFileSync(path.join(__dirname,"..",name+".webp")).toString("base64");
      const results = await page.evaluate(sample, { source: m.exports.skinResponse, pixels });
      console.log(name, results);
      for (const { changed, lamps, hot, quiet } of results) {
        assert(changed > 900 && lamps > 8000, "missing relief or direct light");
        assert(hot < 350, "clipped skin");
        assert(quiet, "unresolved relief on distant actors");
      }
    }
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exitCode = 1; });
