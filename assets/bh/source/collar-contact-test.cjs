// Chrome WebGL2. Exercise the same fragments and bind coordinates as
// the live rigs, including the seated offset and interpolated actor IDs.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const { outputFiles } = require("esbuild").buildSync({
  stdin: {
    contents: 'export { tailoredFabric } from "./drape"; export { neckLight } from "./cervical";',
    resolveDir: __dirname,
  },
  globalName: "Wardrobe", bundle: true, write: false,
});

function sample() {
  const canvas = document.createElement("canvas");
  canvas.width = 80;
  // Two rows per collar so derivatives never span different actors.
  canvas.height = 10;
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl.createProgram();
  function add(type, source) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, "#version 300 es\nprecision highp float;\n" + source);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program, sh);
  }
  add(gl.VERTEX_SHADER, `
    out vec2 throat;
    out vec3 fabricState;
    void main(){
      throat=vec2(.3,.1);
      fabricState=vec3(.02,.4,.7);
      gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
    }`);
  add(gl.FRAGMENT_SHADER, `
    #define varying in
    ${Wardrobe.tailoredFabric}
    ${Wardrobe.neckLight}
    out vec4 pixel;
    uniform float bone, kind, error, pitch;
    uniform bool lit, back;
    void main(){
      int i=int(gl_FragCoord.y*.5);
      float id=float(i);
      // Front contact samples at z=122 mm on the five dipped necklines.
      float tops[5]=float[](1.3671,1.3632,1.3431,1.3771,1.3602);
      // Heights at the nape follow the fitted roll, not the lower throat.
      float rear[5]=float[](1.389,1.397,1.370,1.400,1.395);
      float y=back?rear[i]:tops[i];
      vec3 q=vec3(.0,y+pitch*(gl_FragCoord.x-.5),back?.008:.122);
      vec3 v=vec3(.0,.0,1.);
      vec3 l=normalize(vec3(.4,.6,.7));
      vec3 c=lit?throatLight(vec3(.45,.32,.232),v,v,l,vec3(.25,.74,.92),q,.4):vec3(.5);
      if(i==1||i==3) q.x-=.025;
      pixel=vec4(collarContact(c,q,v,v,l,.5,bone,kind,id+error),1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  function render(bone, kind, pitch, error = 0, lit = false, back = false) {
    for (const [key, value] of Object.entries({ bone, kind, pitch, error }))
      gl.uniform1f(gl.getUniformLocation(program, key), value);
    gl.uniform1i(gl.getUniformLocation(program, "lit"), lit);
    gl.uniform1i(gl.getUniformLocation(program, "back"), back);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const pixels = new Uint8Array(80 * 10 * 4);
    gl.readPixels(0, 0, 80, 10, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    if (gl.getError()) throw Error("Collar sampling failed");
    return Array.from({ length: 5 }, (_, i) =>
      Array.from(pixels.slice(640*i,640*i+320).filter((_,j)=>j%4===0)));
  }
  return {
    skin: render(1, 1, .001), slight: render(1, 1, .001, -.000001),
    sleeve: render(4, 1, .001), hair: render(1, 2, .001),
    near: render(1, 0, -.001), far: render(1, 0, -.004),
    lit: render(1, 1, .001, 0, true), rear: render(1, 1, .001, 0, false, true),
  };
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage();
    await page.addScriptTag({ content: outputFiles[0].text });
    const { skin, slight, sleeve, hair, near, far, lit, rear } = await page.evaluate(sample);
    assert.deepEqual(skin, slight);
    for (let i=0; i<5; i++) {
      const row = skin[i];
      assert(row[0] > 81 && row[0] < 109);
      assert(row[4] > row[0] && row[20] > row[4]);
      assert(Math.abs(row[48]-127.5) <= .5);
      assert(row.slice(1).every((v,j) => Math.abs(v-row[j]) < 7));
      assert(sleeve[i].every(v=>v===row[48]) && hair[i].every(v=>v===row[48]));
      assert(near[i][4] >= far[i][1] + 5);
      assert(lit[i].every(v=>v>25 && v<215));
      const nape = rear[i];
      assert(nape[0] < 105 && nape[6] > nape[0] + 11);
      // Bob hair shadows the nape even above the roll.
      if (i < 3) assert(nape[36] > nape[6]);
      else assert(nape[36] > nape[0] + 9 && nape[36] < 110);
      assert(nape.slice(1).every((v,j) => Math.abs(v-nape[j]) < 8));
    }
    console.log("Five front and rear collar gradients, skin response, ID roundoff, material isolation and subpixel roll passed.");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
