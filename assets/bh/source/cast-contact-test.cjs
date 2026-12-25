// Render the same wraps as the production fragment shader on a cylinder.
// Check the seam, palm/free side, occluder motion and missing atlas path.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");
const { readFileSync } = require("node:fs");
const path = require("node:path");

async function probe({ pixels, shader }) {
  const canvas = document.createElement("canvas");
  canvas.width = 232;
  canvas.height = 148;
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl.createProgram();
  function attach(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
  }
  attach(gl.VERTEX_SHADER, `
    out vec2 surface;
    out vec3 blocker;
    uniform float gap;
    void main(){
      surface=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
      blocker=vec3(0.,gap,0.);
      gl_Position=vec4(surface,0.,1.);
    }`);
  attach(gl.FRAGMENT_SHADER, `
    #define varying in
    in vec2 surface;
    uniform float id;
    uniform sampler2D houseMap;
    uniform bool houseReady;
    out vec4 pixel;
    ${shader}
    void main(){
      float angle=3.14159265*surface.x;
      vec2 radial=vec2(sin(angle),cos(angle))*.037;
      float pressure=palmShade(radial,surface.y*.057,id);
      float jaw=castShadows(vec3(1.),vec3(0.),id,1.,1.).r;
      float cloth=castShadows(vec3(1.),vec3(0.,1.16,.351),2.,5.,6.).g;
      pixel=vec4(pressure,jaw,cloth,1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const img = new Image();
  img.src = "data:image/webp;base64," + pixels;
  await img.decode();
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.disable(gl.DITHER);
  const out = [];
  const u = (n) => gl.getUniformLocation(program, n);
  function draw(id, ready, gap) {
    gl.uniform1f(u("id"), id);
    gl.uniform1i(u("houseReady"), +ready);
    gl.uniform1f(u("gap"), gap);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const rgba = new Uint8Array(232*148*4);
    gl.readPixels(0,0,232,148,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
    if (gl.getError() !== gl.NO_ERROR) throw Error("contact readback");
    return rgba;
  }
  for (let i=0; i<5; ++i) {
    const active = draw(i,true,0);
    const far = draw(i,true,.18);
    const absent = draw(i,false,0);
    const back = draw(i,true,0);
    let strongest=0, lost=0, edge=0, clean=0, seam=0;
    for (let y=0; y<148; ++y){
      const start=4*232*y;
      seam=Math.max(seam,Math.abs(active[start]-active[start+4*231]));
      for (let x=0; x<232; ++x){
        const j=start+4*x;
        strongest=Math.max(strongest,active[j]);
        if(active[j]<10) ++clean;
        lost=Math.max(lost,absent[j]);
        if(y===0||y===147) edge=Math.max(edge,active[j]);
      }
    }
    out.push({ strongest,lost,edge,clean,seam,jaw:far[1]-active[1],
               cloth:far[2]-active[2],reverse:back.every((v,j)=>v===active[j]) });
  }
  return out;
}

(async () => {
  const m={};
  const bundle=buildSync({ entryPoints:[path.join(__dirname,"cast-contact.js")],
    bundle:true,format:"cjs",write:false });
  new Function("module",bundle.outputFiles[0].text)(m);
  const b=await chromium.launch({channel:"chrome",args:["--enable-unsafe-swiftshader"]});
  try {
    const page=await b.newPage();
    for(const name of ["counter","counter-small"]){
      const pixels=readFileSync(path.join(__dirname,"..",name+".webp")).toString("base64");
      const rows=await page.evaluate(probe,{pixels,shader:m.exports.castContact});
      for(const r of rows){
        const info=JSON.stringify(r);
        assert(r.strongest>150 && r.clean>2600 && r.clean<30000,info);
        assert(r.lost===0 && r.edge===0 && r.seam<36,info);
        assert(r.reverse && r.jaw>50 && r.cloth>65,info);
      }
      console.log(name,rows.length,"wraps: coverage, seam, jaw, cloth, fallback and reversal passed");
    }
  } finally {await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
