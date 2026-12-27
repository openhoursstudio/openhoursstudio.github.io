// Exercise the actual shader with a moving lamp on a fixed patch of cheek.
// No secrets or network. A flat comparison isolates the five relief maps
// from the existing pore atlas and changes in the base pigment.
const { buildSync } = require("esbuild");
const { chromium } = require("playwright-core");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

async function sample({ source, projection, pixels, relief, transport }) {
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
    uniform float id, side, rotated;
    uniform bool blockers;
    uniform float grainScale;
    mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    ${projection}
    float softSpot(vec2 d){return exp(-dot(d,d));}
    ${source}
    void main() {
      vec2 tile=vec2(mod(id,3.),floor(id/3.));
      vec3 p=vec3(uv.x,-uv.y,0.);
      vec3 n=normalize(vec3(uv.x-.5,.55-uv.y,.48));
      vec3 l=normalize(vec3(side,.56,.68));
      // Measure the additional film separately from relief and albedo.
      // Keep the lamp and UV sample fixed as the encounter recedes.
      if(grainScale<0.){
        // Black out the shelf to isolate one source. Packed target shows
        // linear energy at 4x exposure to catch subtle channel transport.
        vec2 chart=vec2(.5+1.4*(uv.x-.5),uv.y);
        float aperture=1.-smoothstep(.046,.083,abs(chart.x-.5));
        float lip=aperture*(1.-smoothstep(.009,.033,abs(uv.y-.701)+.09*abs(chart.x-.5)));
        vec3 light=transmittedSkin(chart,id,vec3(0.,0.,1.),vec3(0.,0.,1.),
          vec3(0.,0.,side),vec3(0.,0.,1.),1.,lip,0.,vec3(.67,.43,.31));
        outputColor=vec4(4.*light,1.);
        return;
      }
      if(grainScale>0.){
        vec3 base=vec3(.39,.27,.15);
        vec3 result=livingSkin(base,uv,id,grainScale,n,vec3(0.,0.,1.),l,1.,.0);
        outputColor=vec4(8.*abs(result-base),1.);
        return;
      }
      if(blockers){
        // Sweep a 106 mm strip of cheek just below each nose. Rotate
        // the frame with the key. Head-relative shadows must stay put.
        float h=id==0.?-.023:id==1.?-.036:id==2.?-.032:id==3.?-.041:-.038;
        vec3 cheek=vec3((uv.x-.5)*.184,h-.014,.084);
        vec3 key=normalize(vec3(side,.59,.61));
        key.xz=turn(-rotated)*key.xz;
        vec3 local=headRay(key,vec3(0.,rotated,0.));
        float shade=portraitShade(cheek,local,id,0.);
        outputColor=vec4(tissueKey(shade),1.);
        return;
      }
      vec3 dye=texture(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
      vec3 c=roomSkin(dye,uv,id,tile,p,p,n,vec3(0.,0.,1.),l,
                     vec3(1.,.64,.32),vec3(.22,.65,.84),l);
      outputColor=vec4(c,1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.disable(gl.DITHER);
  const loc = (n) => gl.getUniformLocation(program, n);
  for (const [unit, name, data] of [
    [0, "houseMap", pixels],
    [1, "captured", relief],
    [2, "portraitTransport", transport],
  ]) {
    const image = new Image();
    image.src = "data:image/webp;base64," + data;
    await image.decode();
    if (name === "portraitTransport" && (image.width !== 672 || image.height !== 352))
      throw Error("Transport study does not match the live UV chart");
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.uniform1i(loc(name), unit);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }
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
    // Exercise the same scan UV and light response with a front and rear
    // key. Do not light the eye or turn the dark hair over the ear red.
    gl.uniform1f(loc("grainScale"),-1);
    const front = draw(i, 1, true, size);
    const back = draw(i, -1, true, size);
    const read = (chartX, chartY) => {
      const col = Math.round(((chartX-.5)/(.29*1.4)+1)*size/2-.5);
      const row = Math.round((1-(chartY-.55)/.29)*size/2-.5);
      const pos = 4*(row*size+col);
      return Array.from(back.slice(pos,pos+3));
    };
    const [red,green,blue] = read(.547,.607);
    const helix = read(.851,.546)[0];
    if((i<3 ? helix<45 : helix>2) || front.some((v,j)=> j%4!==3 && v!==0) ||
       !(red>green && green>blue && red>12) ||
       read(.625,.50)[0]>2 || read(.50,.70)[0]>2 ||
       read(.5,.36)[0]>2)
      throw Error("Light leaked outside thin skin "+JSON.stringify({i,red,green,blue,helix,eye:read(.625,.50),mouth:read(.50,.70)}));
    gl.uniform1f(loc("grainScale"),.000004);
    const portrait=draw(i,.74,true,size);
    const repeat=draw(i,.74,true,size);
    gl.uniform1f(loc("grainScale"),.0004);
    const distance=draw(i,.74,true,size);
    let responsive=0;
    for(let j=0;j<portrait.length;j+=4){
      if(portrait[j]>5) responsive++;
      for(let k=0;k<3;k++){
        if(portrait[j+k]!==repeat[j+k])throw Error("Unstable skin film");
        if(distance[j+k])throw Error("Unresolved grain on distant skin");
      }
    }
    if(responsive<500)throw Error("Missing skin film in close-up");
    // Nao and Kaede use livingSkin() under the umbrellas as well.
    // Exercise that shared branch separately from the interior response.
    if (i >= 3) {
      gl.uniform1i(loc("transportReady"), 1);
      gl.uniform1f(loc("grainScale"), .000004);
      const canopy = draw(i, .74, true, size);
      gl.uniform1f(loc("grainScale"), .0024);
      const canopyFar = draw(i, .74, true, 12);
      gl.uniform1i(loc("transportReady"), 0);
      if (!canopy.some((v,j) => Math.abs(v - portrait[j]) > 2))
        throw Error("Street portrait lost its baked light");
      if (canopyFar.some((v,j) => j%4 !== 3 && v))
        throw Error("Street shading remained active outside portrait range");
    }
    gl.uniform1f(loc("grainScale"),0);
    gl.uniform1i(loc("blockers"),1);
    gl.uniform1f(loc("rotated"),0);
    const left = draw(i, .74, false, size);
    const right = draw(i, -.74, false, size);
    gl.uniform1f(loc("rotated"),.91);
    const turn = draw(i, .74, false, size);
    const darkest = row => {
      let index=0;
      for (let j=4; j<4*size; j+=4) if(row[j]<row[index])index=j;
      if(row[index]>205 || row[index+2]>=row[index])throw Error("Lost soft tissue shadow");
      return index/4;
    };
    if(darkest(left)>=size*.45||darkest(right)<=size*.55)
      throw Error("Shadow points toward the lamp");
    if(left.some((v,k)=>Math.abs(v-turn[k])>1))throw Error("Unstable head projection");
    gl.uniform1i(loc("blockers"),0);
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
    // Enable the actual relief atlas and verify its registered layer
    // independently of the face dye and authored per-sitter curvature.
    gl.uniform1i(loc("scanned"), 1);
    const close = draw(i, .74, true, size);
    const again = draw(i, .74, true, size);
    const distant = draw(i, .74, true, 12);
    // Same program with the actual Blender visibility and thickness
    // study bound. A missing map must restore the same relief exactly.
    gl.uniform1i(loc("transportReady"), 1);
    const lit = draw(i, .74, true, size);
    const repeatLit = draw(i, .74, true, size);
    const distantLit = draw(i, .74, true, 12);
    gl.uniform1i(loc("transportReady"), 0);
    const fallback = draw(i, .74, true, size);
    if (lit.some((v,j) => v !== repeatLit[j])) throw Error("Unstable portrait transport");
    if (distantLit.some((v,j) => v !== distant[j])) throw Error("Unresolved portrait transport");
    if (fallback.some((v,j) => v !== close[j])) throw Error("Missing portrait map changed relief");
    let shaded = 0, peak = 0, saturated = 0;
    for (let k = 0; k < lit.length; k++) {
      if (k % 4 === 3) continue;
      const step = Math.abs(lit[k] - close[k]);
      if (step > 2) shaded++;
      peak = Math.max(peak, step);
      if (lit[k] === 255) saturated++;
    }
    if (shaded < 500 || peak > 36 || saturated >= 350)
      throw Error("Portrait transport out of range " + JSON.stringify({i, shaded, peak, saturated}));
    gl.uniform1i(loc("scanned"), 0);
    if (again.some((v,j) => v !== close[j])) throw Error("Unstable skin relief");
    if (distant.some((v,j) => v !== far[j])) throw Error("Distant skin relief did not fade");
    let resolved = 0, clipped = 0;
    for (let j = 0; j < key.length; j += 4) {
      if (Math.abs(close[j] - key[j]) > 2) resolved++;
      if (close[j] === 255) clipped++;
    }
    if (resolved < 500 || clipped >= 350)
      throw Error("Invalid skin relief " + JSON.stringify({i, resolved, clipped}));
    results.push({ responsive, changed, lamps, hot, resolved, clipped, shaded, peak, saturated,
      quiet: far.every((v,j) => v === flat[j]) });
  }
  return results;
}

(async () => {
  const m = {};
  const build = buildSync({
    stdin: {
      resolveDir: __dirname,
      contents: 'export {skinResponse} from "./counter-skin"; export {headProjection} from "./portrait-key";',
    },
    bundle: true, format: "cjs", write: false,
  });
  new Function("module", build.outputFiles[0].text)(m);
  const browser = await chromium.launch({
    channel: "chrome", args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const relief = readFileSync(path.join(__dirname, "..", "relief.webp")).toString("base64");
    const data = readFileSync(path.join(__dirname, "..", "portrait-transport.webp"));
    assert(data.length < 100000, "Portrait transport exceeds the mobile budget");
    const transport = data.toString("base64");
    for (const name of ["counter", "counter-small"]) {
      const pixels = readFileSync(path.join(__dirname,"..",name+".webp")).toString("base64");
      const results = await page.evaluate(sample, { source: m.exports.skinResponse,
        projection: m.exports.headProjection, pixels, relief, transport });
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
