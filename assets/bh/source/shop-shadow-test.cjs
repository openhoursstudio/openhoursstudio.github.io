// Exercise actual shadow functions and maple artwork on a tiny offscreen
// WebGL2 target. Sample in light coordinates to make camera cuts irrelevant.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const { outputFiles } = require("esbuild").buildSync({
  entryPoints: ["shop-shadow.js"], absWorkingDir: __dirname, bundle: true,
  platform: "browser", write: false, globalName: "shadows",
});

async function render() {
  const { garden, maple, branchWind, bowlShade, shojiHem, shojiRail } = shadows;
  const canvas = document.createElement("canvas");
  const size = canvas.width = canvas.height = 128;
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl.createProgram();
  function shader(type, code) {
    const s = gl.createShader(type);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
  }
  shader(gl.VERTEX_SHADER, `
    void main(){ gl_Position=vec4(gl_VertexID==1?3.:-1., gl_VertexID==2?3.:-1.,0.,1.); }
  `);
  shader(gl.FRAGMENT_SHADER, garden + bowlShade + shojiHem + shojiRail + `
    out vec4 pixel;
    uniform float phase;
    void main(){
      vec2 uv=gl_FragCoord.xy/128.-.5;
      float cloth=cottonShade(vec2(uv.x*2.79,2.15+.70*uv.y),1.+.053*phase);
      float light=railLight(vec3(2.99,1.45+1.8*uv.y,0.));
      float leaves=leafLight(uv*vec2(1.05,.54)+vec2(.55,.71),2.45);
      float rims=cedarShade(uv*vec2(.50,.33)+vec2(.26,.33),
        vec2(.24+.028*sin(2.92*phase),.201));
      pixel=vec4(cloth,light,leaves,rims);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.disable(gl.DITHER);
  const binding = gl.TEXTURE_2D;
  gl.bindTexture(binding, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const map = maple();
  if(map!==maple() || map.image.width!==256) throw Error("Foliage map not shared");
  gl.texImage2D(binding, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, map.image);
  gl.generateMipmap(binding);
  gl.texParameteri(binding, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const speed = gl.getUniformLocation(program, "breeze");
  const time = gl.getUniformLocation(program, "phase");
  const breeze = { set(x, y){ gl.uniform2f(speed, x, y); } };
  const frame = (phase) => {
    branchWind(breeze, phase);
    gl.uniform1f(time, phase);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const pixels = new Uint8Array(size * size * 4);
    gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    if (gl.getError() !== gl.NO_ERROR) throw Error("Readback failed");
    return pixels;
  };
  const a = frame(.12), b = frame(1.45), back = frame(.12);
  const channels = Array.from({ length: 4 }, () => ({
    moved: 0, min: 255, max: 0, peakDelta: 0, fixedEdges: true,
  }));
  for (let i=0; i<a.length; i++) {
    if(a[i]!==back[i]) throw Error("Different on reverse");
    const ch = channels[i%4], d=Math.abs(a[i]-b[i]);
    if(d>1) ch.moved++;
    ch.min=Math.min(ch.min,a[i]);
    ch.max=Math.max(ch.max,a[i]);
    ch.peakDelta=Math.max(ch.peakDelta,d);
    if((i<4*size || i>=a.length-4*size)&&d>1) ch.fixedEdges=false;
  }
  return channels;
}

(async()=>{
  const browser = await chromium.launch({channel:"chrome",args:["--enable-unsafe-swiftshader"]});
  try{
    const page = await browser.newPage();
    await page.addScriptTag({ content: outputFiles[0].text });
    const [hem, rails, canopy, bowl] = await page.evaluate(render);
    console.log({hem, rails, canopy, bowl});
    assert(hem.moved>300 && hem.fixedEdges);
    assert(rails.moved===0 && rails.max-rails.min>60);
    assert(canopy.moved>512 && canopy.min>=160 && canopy.peakDelta<100);
    assert(bowl.moved>96 && bowl.fixedEdges && bowl.peakDelta<40);
  } finally { await browser.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
