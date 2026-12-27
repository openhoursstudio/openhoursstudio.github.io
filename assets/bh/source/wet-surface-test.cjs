// Probe the real water functions against an analytical reflection target.
// The R/G gradient encodes the position sampled on the mirrored image.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");
const out = {};
new Function("module", buildSync({
  absWorkingDir: __dirname,
  entryPoints: ["wet-surface.js"],
  format: "cjs",
  write: false,
}).outputFiles[0].text)(out);

function check(wet) {
  const canvas = document.createElement("canvas");
  const size = 192;
  canvas.width = canvas.height = size;
  const gl = canvas.getContext("webgl2", {antialias:false});
  const program = gl.createProgram();
  const attach = (type, code) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n#define texture2D texture\n"+code);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
  };
  attach(gl.VERTEX_SHADER,`
    void main(){
      gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
    }
  `);
  attach(gl.FRAGMENT_SHADER,wet+`
    uniform sampler2D ramp;
    uniform float stamp,footprint,pool;
    uniform bool compact;
    out vec4 result;
    void main(){
      vec2 uv=gl_FragCoord.xy/192.;
      vec3 ring=rainMark(uv*2.8-1.4,stamp,footprint,pool);
      vec4 projected=vec4((uv*2.-1.)*vec2(.934,.892),0.,1.);
      vec3 c=wetImage(ramp,projected,mat4(1.),vec3(.0,.8,.6),ring.xy*.15,2.,.035,compact);
      float response=waterReturn(uv.x,pool,mix(.72,.072,pool),.75);
      result=vec4(c.xy,response,.5+ring.z*.5);
    }
  `);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const image = new Uint8Array(256*256*4);
  for(let j=0;j<256;j++)for(let i=0;i<256;i++){
    const k=(j*256+i)*4;
    image[k]=i;
    image[k+1]=j;
  }
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,image);
  const param = key => gl.getUniformLocation(program,key);
  function sample(t,p,mobile,foot){
    const data = new Uint8Array(size*size*4);
    gl.uniform1i(param("compact"),+mobile);
    gl.uniform1f(param("stamp"),t);
    gl.uniform1f(param("footprint"),foot);
    gl.uniform1f(param("pool"),p);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.readPixels(0,0,size,size,gl.RGBA,gl.UNSIGNED_BYTE,data);
    if(gl.getError()) throw Error("Wet surface WebGL error");
    return data;
  }
  return [false,true].map(mobile=>{
    const a=sample(2.25,1,mobile,.002), b=sample(2.42,1,mobile,.002);
    const dry=sample(2.25,0,mobile,.002), far=sample(2.25,1,mobile,.06);
    const c=sample(2.25,1,mobile,.002);
    let movement=0, wetPower=0, dryPower=0, filtered=0, margin=256;
    for(let k=0;k<a.length;k+=4){
      if(Math.abs(a[k]-b[k])+Math.abs(a[k+1]-b[k+1])>3)movement++;
      wetPower+=Math.abs(a[k+3]-127.5);
      dryPower+=Math.abs(dry[k+3]-127.5);
      filtered=Math.max(filtered,Math.abs(far[k+3]-127.5));
      margin=Math.min(margin,a[k],a[k+1],255-a[k],255-a[k+1]);
    }
    return {mobile,movement,wetPower,dryPower,filtered,margin,
      repeat:c.every((x,i)=>x===a[i]),grazing:a[2],face:a[4*size-2],dry:dry[4*size-2]};
  });
}
(async()=>{
  const browser = await chromium.launch({channel:"chrome",args:["--enable-unsafe-swiftshader"]});
  try {
    const p = await browser.newPage();
    for(const state of await p.evaluate(check,out.exports.wetSurface)){
      console.log("Wet street",state);
      assert(state.repeat && state.movement>100 && state.margin>0);
      assert(state.wetPower>state.dryPower*2 && state.filtered<1);
      assert(state.grazing>state.face && state.face>state.dry);
    }
  } finally {
    await browser.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1});
