// Run the actual indoor shader fields offscreen. Read a fixed set of
// radiance probes and a reversible dolly/car sweep, in the native colour
// space of each room. No assets, timers or network access are required.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const bundle = require("esbuild").buildSync({
  absWorkingDir: __dirname,
  entryPoints: ["shop-light.js"], bundle: true,
  write: false, platform: "node", format: "cjs",
});
const m = { exports: {} };
new Function("module", bundle.outputFiles[0].text)(m);

async function probe(result) {
  const canvas = document.createElement("canvas");
  const n = 256;
  canvas.width = n + 1;
  canvas.height = 8;
  const gl = canvas.getContext("webgl2", { antialias:false });
  const program = gl.createProgram();
  function attach(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n"+source);
    gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);
  }
  attach(gl.VERTEX_SHADER, `
    void main(){
      gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
    }`);
  const patch = new Set();
  let fields = "";
  for(const source of Object.values(result)){
    const once=source.match(/float returnPatch[^}]+}/)?.[0];
    fields+=once && patch.has(once)?source.replace(once,""):source;
    if(once)patch.add(once);
  }
  attach(gl.FRAGMENT_SHADER, fields+`
    out vec4 pixel;
    uniform bool returning;
    void main(){
      int row=int(gl_FragCoord.y);
      float x=(gl_FragCoord.x-.5)/256.;
      if(returning)x=1.-x;
      float y=2.*x-1.;
      vec3 N=vec3(0.,y,sqrt(max(0.,1.-y*y)));
      vec3 c=vec3(0.);
      if(row==0) c=barSpill(vec3(0.,1.22,0.),N,vec3(1.,.34,.2),1.,1.);
      if(row==1) c=barSpill(vec3(-2.5,1.85,0.),N.yxz,vec3(.95,.6,.1),.7,.61);
      if(row==2) c=paperTrail(vec3(2.55,1.03,(x-.5)*8.),vec3(0.,1.,1.));
      if(row==3) c=vec3(candlePool(vec2(-3.+x*6.,x<.25?.016:x>.8?.148:-.23)));
      if(row==4) c=kitchenSpill(vec3(.30,1.11,.32),N);
      if(row==5) c=kaedeSpill(vec3(1.52,.72,.37),N.yxz,.6);
      if(row==6) c=deskSpill(vec3(-.315,.125,-.109),N,vec2(1.,1.),.34);
      if(row==7) c=vec3(shadeSheen(vec3(0.,1.,0.),normalize(vec3(x-.5,1.,0.)),.011));
      bool bad=any(isnan(c))||any(isinf(c))||any(lessThan(c,vec3(0.)));
      pixel=vec4(.72*c,bad?0.:1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.disable(gl.DITHER);
  const loc=gl.getUniformLocation(program,"returning");
  function run(reverse){
    gl.uniform1i(loc, reverse);
    gl.drawArrays(gl.TRIANGLES,0,3);
    const pixels=new Uint8Array(canvas.width*canvas.height*4);
    gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    if(gl.getError()!==gl.NO_ERROR)throw Error("Readback failed");
    return Array.from({length:8},(_,y)=>Array.from({length:n+1},(_,x)=>{
      const i=4*(y*canvas.width+(reverse?n-x:x));
      return Array.from(pixels.subarray(i,i+4));
    }));
  }
  return [run(false),run(true)];
}

(async()=>{
  const browser=await chromium.launch({channel:"chrome",args:["--enable-unsafe-swiftshader"]});
  try{
    const p=await browser.newPage();
    const [rows,back]=await p.evaluate(probe,m.exports);
    assert.deepEqual(rows,back);
    for(const row of rows)assert(row.every(c=>c[3]===255));
    const [cedar,window,pass,wick,kitchen,cafe,desk,gloss]=rows;
    const last=256;
    for(const row of [cedar,kitchen,desk]){
      assert(row[0][0]>row[last][0]+24);
      assert(row[0][0]>row[0][2]*1.6);
    }
    assert(window[0][2]>window[last][2]+20);
    assert(cafe[last][2]>cafe[last][0] && cafe[last][2]>cafe[0][2]);
    const peak = k => pass.reduce((best, v, i) => v[k] > pass[best][k] ? i : best, 0);
    const warm = peak(0);
    const cool = peak(2);
    assert(Math.abs((cool-warm)/32-3.65)<.06);
    for(const x of [-2.41,-.056,1.44,2.39]){
      const i=Math.round(256*(x+3)/6);
      assert(wick[i][0]>166);
      assert(wick[i][0]>wick[i-9][0]*2 && wick[i][0]>wick[i+9][0]*2);
    }
    assert(gloss[128][0]>gloss[194][0]*3);
    console.log("Four shops, 2056 irradiance samples, reverse, 4 candles and car spacing passed");
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
