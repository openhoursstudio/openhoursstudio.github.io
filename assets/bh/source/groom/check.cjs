// Compare the same live mesh with and without its fitted comb. No site
// build or local server. Run guide-charts-test.mjs separately for motion.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { gunzipSync } = require("node:zlib");
const { buildSync } = require("esbuild");
const { chromium } = require("playwright-core");
const root = resolve(__dirname, "..");
const src = readFileSync(resolve(root, "kanpai.js"), "utf8");

function loader(contents) {
  const { outputFiles } = buildSync({
    stdin: { resolveDir: root, contents },
    write: false, platform: "node", format: "cjs", bundle: true,
  });
  const m = { exports: {} };
  new Function("module", "exports", outputFiles[0].text)(m, m.exports);
  return m.exports.characterMesh;
}

function verifyGeometry() {
  const withComb = loader(src);
  const without = loader(src.replace(/applyGroom\(geo,\s*cards\);/, ""));
  const bytes = key =>
    Uint8Array.from(gunzipSync(readFileSync(resolve(root,"..",key+".bin")))).buffer;
  const chef = bytes("chef");
  const split = 8+new DataView(chef).getUint32(4, true);
  for (const [raw, role, count] of [[bytes("bartender"),0,64], [bytes("kanpai"),1,152],
    [chef.slice(8,split),2,64], [chef.slice(split),4,88]]) {
    let ref;
    for (const id of [role, undefined]) {
      const old = without(raw,id);
      const fitted = withComb(raw,id);
      assert.deepEqual(old.userData, fitted.userData);
      assert.deepEqual(old.index.array, fitted.index.array);
      const { rig, guide, position, normal } = fitted.attributes;
      const p = position.array, q = old.attributes.position.array;
      for (const attr of ["guide","tint","rig","bindMix"])
        assert.deepEqual(fitted.attributes[attr].array, old.attributes[attr].array);
      const moves = [];
      let peak = 0, roots = 0, changed = 0;
      for (let i=0; i<position.count; i++) {
        const k = 3*i;
        const d = 1000*Math.hypot(p[k]-q[k], p[k+1]-q[k+1], p[k+2]-q[k+2]);
        if (rig.getY(i) !== 13 || guide.getY(i) === 0) {
          if (rig.getY(i) === 13) roots++;
          assert.equal(d,0);
          for (let j=k; j<k+3; j++) assert.equal(normal.array[j],old.attributes.normal.array[j]);
          continue;
        }
        assert(Number.isFinite(d));
        if (d > 0) changed++;
        peak = Math.max(peak,d);
        moves.push(d);
      }
      assert.equal(roots, count*2);
      assert(changed >= count*11 && peak < 6);
      if (ref) assert.deepEqual(moves, ref);
      ref = moves;
      old.dispose();
      fitted.dispose();
      if (id !== undefined) console.log({role, count, roots, changed, peak});
    }
  }
}

function verifyShader(glsl) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext("webgl2", {antialias:false});
  const prog = gl.createProgram();
  function attach(type, code) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, "#version 300 es\nprecision highp float;\n"+code);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(prog,sh);
  }
  attach(gl.VERTEX_SHADER, `
    void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,.0,1.);}
  `);
  attach(gl.FRAGMENT_SHADER, `
    uniform float chart, tilt;
    out vec4 colour;
    vec4 eyes;
    ${glsl}
    void main(){
      vec2 uv=gl_FragCoord.xy/48.;
      eyes=vec4(mix(uv.x,1.-uv.x,chart),uv.y,.31,0.);
      vec3 N=vec3(0.,0.,1.);
      vec3 L=normalize(vec3(.12,tilt,1.));
      vec2 capture=.57-.15*uv.yy;
      // Same UV across the full width of a moving card.
      vec3 point=vec3(uv*vec2(.002,.047),0.);
      vec3 c=filmLocks(vec3(.13,.092,.057),capture,4.,N,N,L,vec3(.86,.61,.41),1.,
        dFdx(eyes.xy),dFdy(eyes.xy),dFdx(point),dFdy(point));
      colour=vec4(c,1.);
    }
  `);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  gl.disable(gl.DITHER);
  gl.viewport(0,0,48,48);
  function draw(chart, tilt) {
    gl.uniform1f(gl.getUniformLocation(prog,"chart"), chart);
    gl.uniform1f(gl.getUniformLocation(prog,"tilt"), tilt);
    gl.drawArrays(gl.TRIANGLES,0,3);
    const pixels = new Uint8Array(48*48*4);
    gl.readPixels(0,0,48,48,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    if (gl.getError() !== gl.NO_ERROR) throw Error("Failed card draw");
    return pixels;
  }
  const lit = draw(0,.15), reverse = draw(1,.15), away = draw(0,-.96);
  let span = 0, reverseError = 0;
  for (let y=0;y<48;y++) for (let x=0;x<48;x++) {
    const i=4*(48*y+x);
    span+=Math.abs(lit[i]-away[i]);
    reverseError=Math.max(reverseError,Math.abs(lit[i]-reverse[4*(48*y+47-x)]));
  }
  if (span < 5*48*48 || reverseError>1) throw Error("Unexpected lock light or mirrored seam");
  return { meanResponse: span/(48*48), reverseError };
}

(async () => {
  verifyGeometry();
  const source = readFileSync(resolve(root, "film-skin.js"), "utf8");
  const glsl = source.slice(source.indexOf("vec3 filmLocks("),source.indexOf("vec3 headLight("));
  const browser = await chromium.launch({channel:"chrome",args:["--enable-unsafe-swiftshader"]});
  try { console.log(await (await browser.newPage()).evaluate(verifyShader, glsl)); }
  finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
