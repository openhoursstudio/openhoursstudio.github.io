// The main GPU suite checks closure on the actual meshes. Here a UV strip
// isolates the dental and tongue shading, down to a 17 × 5 px aperture.
const { buildSync } = require("esbuild");
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const path = require("node:path");

function sample({ oralMotion, oralLight }) {
  const canvas = document.createElement("canvas");
  canvas.width = 129;
  canvas.height = 65;
  const gl = canvas.getContext("webgl2");
  const program = gl.createProgram();
  function shader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
  }
  shader(
    gl.VERTEX_SHADER,
    `uniform float actor;
    uniform vec4 say;
    out vec3 palette, p, normal0;
    out vec4 eyes;
    void main(){
      vec2 st=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
      float u=.42+.16*st.x, lower=st.y;
      float opening=say.x*(1.-say.w), smile=.12, inside=1.;
      vec3 shift=vec3(0.);
      ${oralMotion}
      palette=vec3(u,lower,actor);
      p=vec3(st*vec2(.054,-.014),0.);
      gl_Position=vec4(st*2.-1.,0.,1.);
    }`,
  );
  shader(
    gl.FRAGMENT_SHADER,
    `in vec3 palette, p, normal0;
    in vec4 eyes;
    out vec4 pixel;
    uniform vec3 lamp;
    ${oralLight}
    void main(){
      pixel=vec4(mouthLight(p,normalize(normal0),vec3(0.,0.,1.),lamp),1.);
    }`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.disable(gl.DITHER);
  const actor = gl.getUniformLocation(program, "actor"),
    say = gl.getUniformLocation(program, "say"),
    lamp = gl.getUniformLocation(program, "lamp");
  const stats = [];
  for (const [w, h] of [[129, 65], [17, 5]]) {
    gl.viewport(0, 0, w, h);
    function read(open, wide, round, stop, lit = true) {
      gl.uniform4f(say, open, wide, round, stop);
      gl.uniform3f(lamp, 0, 0, lit ? 1 : -1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const rgba = new Uint8Array(4 * w * h);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, rgba);
      if (gl.getError() !== gl.NO_ERROR) throw Error("Oral shader readback");
      return rgba;
    }
    for (let id = 0; id < 5; id++) {
      gl.uniform1f(actor, id);
      const closed = read(0, 0, 0, 0);
      const sealed = read(1, 0, 0, 1);
      const open = read(.85, 0, 0, 0);
      const rounded = read(.85, 0, 1, 0);
      const spread = read(.85, 1, 0, 0);
      const shade = read(.85, 0, 0, 0, false);
      const at = (x, y) => (Math.floor(y * h) * w + Math.floor(x * w)) * 4;
      const crown = at(.565, .28), tip = at(.565, .56), edge = at(.94, .28);
      stats.push({
        id, w,
        sealed: closed.every((c, i) => c === sealed[i]),
        edge: open[crown] - open[edge],
        round: open[crown] - rounded[crown],
        lamp: open[crown] - shade[crown],
        tongue: spread[tip] - open[tip],
        warmth: open[at(.565, .74)] - open[at(.565, .74) + 1],
      });
    }
  }
  return stats;
}

(async () => {
  const m = {};
  const result = buildSync({
    entryPoints: [path.join(__dirname, "counter-mouth.js")],
    bundle: true,
    format: "cjs",
    write: false,
  });
  new Function("module", result.outputFiles[0].text)(m);
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const stats = await page.evaluate(sample, m.exports);
    for (const s of stats) {
      const detail = JSON.stringify(s);
      assert(s.sealed, "Sealed mouth must return to rest " + detail);
      assert(s.edge > 65, "Corners must remain occluded " + detail);
      assert(s.round > 40, "Rounded vowel must hide enamel " + detail);
      assert(s.lamp > 15, "Enamel must follow the lamp " + detail);
      assert(s.tongue > 18, "Tongue must rise for a spread vowel " + detail);
      assert(s.warmth > 34, "Tongue should read warm " + detail);
    }
    console.log(stats.length, "oral passes, five actors at two screen scales");
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
