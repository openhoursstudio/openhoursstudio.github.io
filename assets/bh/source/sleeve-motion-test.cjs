// Exercise the complete wool loft while the elbow closes. An intact mesh
// at rest can still invert on the inside of the bend or flip a cuff when
// the two rotating forearm axes become nearly antiparallel.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const zlib = require("node:zlib");
const fs = require("node:fs");
const path = require("node:path");
const { outputFiles } = require("esbuild").buildSync({
  absWorkingDir: __dirname,
  stdin: {
    contents: 'export { raglan } from "./raglan"; export { commuterFit } from "./commuter-detail"; export { createGait } from "./gait"; export { streetFabric, createStreetFabric } from "./drape";',
    resolveDir: __dirname,
  },
  platform: "node", format: "cjs", bundle: true, write: false,
});
const library = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(library, library.exports);
const { raglan, commuterFit, createGait, streetFabric, createStreetFabric } = library.exports;
const raw = zlib.gunzipSync(fs.readFileSync(path.join(__dirname, "../amagasa.bin")));
const free = 26 * 12, held = 20 * 12;
const rest = [];
for (const [start, count] of [[4423, free], [5195, held]]) {
  for (let i = start; i < start+count; i++) {
    const k = 8 + i * 13;
    for (let j = 0; j < 3; j++) rest.push(raw.readInt16LE(k+2*j) / 12000);
    for (let j = 0; j < 3; j++) rest.push(raw.readInt8(k+6+j) / 127);
  }
}
function pose({ raglan, commuterFit, streetFabric, rest, samples, free }) {
  const gl = document.createElement("canvas").getContext("webgl2");
  const program = gl.createProgram();
  function attach(type, source){
    const shader = gl.createShader(type);
    gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n"+source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
  }
  attach(gl.VERTEX_SHADER, `
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec4 angles;
    out vec3 point;
    mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    void pivot(inout vec2 p,inout vec2 n,vec2 o,float angle){
      mat2 r=turn(angle);p=o+r*(p-o);n=r*n;
    }
    ${commuterFit}
    ${streetFabric.replace("uniform vec4 hemMotion,knit[4];","layout(location=3) in vec4 hemMotion; uniform vec4 knit[4];")}
    ${raglan}
    void main(){
      vec3 p=position,n=normal;
      bool wave=gl_VertexID<${free};
      streetDrape(p,n,wave?3.:1.);
      if(wave) fittedSleeve(p,n,vec3(-.209,1.327,-.044),vec3(-.253,1.075,.008),
                         angles.x,angles.y,angles.z,angles.w);
      commuterCut(p,position,wave?3.:1.,vec3(.396,.486,.537));
      point=p;
      gl_Position=vec4(0.,0.,0.,1.);
    }`);
  attach(gl.FRAGMENT_SHADER, "out vec4 c;void main(){ c=vec4(0.); }");
  gl.transformFeedbackVaryings(program,["point"],gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  function bind(data){
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
  }
  bind(rest);
  for(let i=0;i<2;i++){
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);
  }
  bind(samples.flat());
  for (const i of [2,3]) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,16*(i-2));
    gl.vertexAttribDivisor(i,1);
  }
  const n=rest.length/6;
  const all=new Float32Array(n*samples.length*3);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,buffer);
  gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,all.byteLength,gl.STREAM_READ);
  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,buffer);
  gl.enable(gl.RASTERIZER_DISCARD);
  gl.beginTransformFeedback(gl.POINTS);
  gl.drawArraysInstanced(gl.POINTS,0,n,samples.length);
  gl.endTransformFeedback();
  gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER,0,all);
  if(!all.every(Number.isFinite)||gl.getError())throw Error("Invalid sleeve feedback");
  function check(start,rows,frames){
    let flipped=0,worst=1,longest=0,jump=0,samples=0,where="";
    const locations={};
    const diff=(a,b)=>a.map((x,i)=>x-b[i]);
    for(let t=0;t<frames;t++){
      const point=(k,r,time=t)=>{
        let i=3*(time*n+start+12*k+(r%12));
        return [all[i],all[i+1],all[i+2]];
      };
      const centers=Array.from({length:rows},(_,k)=>{
        const c=[0,0,0];
        for(let r=0;r<12;r++)point(k,r).forEach((x,i)=>c[i]+=x/12);
        return c;
      });
      for(let k=0;k<rows-1;k++)for(let r=0;r<12;r++){
        const a=point(k,r),b=point(k+1,r);
        longest=Math.max(longest,Math.hypot(...diff(a,b)));
        if(t%144)jump=Math.max(jump,Math.hypot(...diff(a,point(k,r,t-1))));
        const c=point(k+1,r+1),d=point(k,r+1);
        for(const [origin,right,left,center] of [[b,c,a,centers[k+1]],[d,a,c,centers[k]]]){
          const [x,y,z]=diff(right,origin),[u,v,w]=diff(left,origin);
          const normal=[y*w-z*v,z*u-x*w,x*v-y*u];
          const radius=diff(origin,center);
          const face=normal.reduce((a,f,i)=>a+f*radius[i],0)/(Math.hypot(...normal)*Math.hypot(...radius));
          if(face<=0){flipped++;locations[k]=(locations[k]||0)+1;}
          if(face<worst){worst=face;where=[t,k,r];}
          samples++;
        }
      }
    }
    return {flipped,worst,longest,jump,where,samples,locations};
  }
  return [check(0,26,samples.length),check(free,20,1)];
}
const smooth = (x) => (x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
const samples=[];
// Lift from four different stride phases on both crossings. Each
// gesture covers 2.4 seconds including release and cloth settling.
for(let day of [0,1]) for(let start of [0,.3,.69,1.42]){
  const gait=createGait();
  const fabric=createStreetFabric();
  for(let i=0; i<144;i++){
    const t=i/60;
    const phase=(a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)));
    const raise=day?.75*phase(.49,.97,1.47,2.01):phase(.14,.62,1.61,2.19);
    const bend=day?phase(.55,.95,1.55,1.96):phase(.19,.65,1.68,2.11);
    const wave=phase(.49,.68,1.44,1.78)*Math.sin((t-.59)*(8.6-2.32*day));
    gait.pose(start,day,t);
    fabric.pose(start,day,t,gait.uniforms);
    const {x,y}=gait.uniforms.sleeve.value;
    const reach=x+.52*raise;
    samples.push([-.57*raise,reach,reach+y+2.12*bend,.11*bend+.24*wave,
                  ...fabric.uniforms.hemMotion.value]);
  }
}
(async()=>{
  const browser=await chromium.launch({channel:"chrome",args:["--enable-unsafe-swiftshader"]});
  try{
    const page=await browser.newPage();
    const result=await page.evaluate(pose,{raglan,commuterFit,streetFabric,rest,samples,free});
    console.log(result);
    for(const r of result){
      assert.equal(r.flipped,0);
      assert(r.jump<.052 && r.longest<.063);
    }
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
