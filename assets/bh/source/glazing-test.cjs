// Sample the real window and shadow programs in world coordinates. Build
// the little leaf projection directly from the shipping geometry in Chrome.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const bundle = require("esbuild").buildSync({
  stdin: { resolveDir: __dirname, contents: `
    import {build} from "./yokocho";
    import {Scene,MeshBasicMaterial} from "three/src/Three.js";
    import {bambooMask,gardenShade,streetShade} from "./street-shadow";
    import {glazing} from "./glazing";
    import {wetWindow} from "./street-irradiance";
    const detail = build(new Scene(), new MeshBasicMaterial());
    window.leaves = bambooMask(detail).image;
    window.shader = wetWindow + glazing + gardenShade + streetShade;
  ` },
  bundle: true, format: "iife", write: false,
});
async function check() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl.createProgram();
  function attach(type, part) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n"+part);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  attach(gl.VERTEX_SHADER,`void main(){
    gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
  }`);
  attach(gl.FRAGMENT_SHADER, window.shader + `
    uniform float t;
    uniform int test;
    out vec4 result;
    void main(){
      vec2 uv=gl_FragCoord.xy/128.;
      float a=0.;
      if(test==0 || test==1 || test==2){
        vec4 d=rainOnPane(uv*.49,t,test==1?0.:1.,test==2?.02:.003);
        a=d.z+d.w;
      }else if(test==3 || test==4){
        a=leaves(vec3(-2.84,uv.y*1.52,uv.x*1.44+(test==3?-1.73:1.9)),t*.24);
      }else if(test==5){
        a=kasaShadow(uv*5.-vec2(3.,1.),vec2(-.546,.86+1.1*t),0.);
      }else if(test==6){
        vec3 view=normalize(vec3(-1.,uv-.5));
        vec3 p=vec3(2.58,1.78,-5.);
        vec3 ray=reflect(-view,vec3(-1.,0.,0.));
        a=glassReturn(p,ray,glassPath(view),.12,paneReflectance(abs(view.x)),1.33+t,0.).r;
      }else if(test==7){
        a=latticeLight(vec2(1.5+uv.x,uv.y*3.-1.),t*.24,.003);
      }else{
        a=paneReflectance(uv.x);
      }
      result=vec4(a,a,a,1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.disable(gl.DITHER);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,window.leaves);
  gl.generateMipmap(gl.TEXTURE_2D);
  function draw(i,t) {
    gl.uniform1f(gl.getUniformLocation(program, "t"),t);
    gl.uniform1i(gl.getUniformLocation(program, "test"),i);
    gl.drawArrays(gl.TRIANGLES,0,3);
    const out=new Uint8Array(canvas.width*canvas.height*4);
    gl.readPixels(0,0,128,128,gl.RGBA,gl.UNSIGNED_BYTE,out);
    if(gl.getError())throw Error("WebGL error");
    return out.filter((x,k)=>k%4===0);
  }
  const diff=(a,b)=>a.reduce((n,x,i)=>n+(x!==b[i]),0);
  return Array.from({length:9},(_,i)=>{
    const t=i===7?1.22:0, a=draw(i,t), b=draw(i,t+.43);
    if(diff(a,draw(i,t)))throw Error("Changed on rewind "+i);
    return [Math.max(...a),diff(a,b)];
  });
}
(async () => {
  const browser = await chromium.launch({channel:"chrome",args:["--enable-unsafe-swiftshader"]});
  try {
    const p=await browser.newPage();
    await p.addScriptTag({content:bundle.outputFiles[0].text});
    const rows=await p.evaluate(check);
    console.log("Glass and shade [peak, changed pixels]",rows);
    for(const i of [0,3,5,6,7]) assert(rows[i][1]>32,"Motion missing for "+i);
    for(const i of [1,2,4]) assert.deepEqual(rows[i],[0,0]);
    assert(rows[8][0]>240 && rows[8][1]===0);
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
