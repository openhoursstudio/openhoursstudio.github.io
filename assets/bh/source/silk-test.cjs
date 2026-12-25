// Probe the real hair and cloth fragment functions at portrait and street
// scales. No server, scene build, or downloads. Run node silk-test.cjs.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const { outputFiles } = require("esbuild").buildSync({
  stdin: {
    resolveDir: __dirname,
    contents:
      'export {groomLight} from "./groom";export {fibres} from "./fibres";export {tailoredFabric} from "./drape";',
  },
  write: false,
  bundle: true,
  platform: "node",
  format: "cjs",
});
const shaders = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(
  shaders,
  shaders.exports,
);

function probe({ groomLight, fibres, tailoredFabric }) {
  const canvas = document.createElement("canvas");
  const w = (canvas.width = 128),
    h = (canvas.height = 24);
  const gl = canvas.getContext("webgl2", { antialias: false });
  gl.disable(gl.DITHER);
  const program = gl.createProgram();
  function attach(stage, source) {
    const shader = gl.createShader(stage);
    gl.shaderSource(
      shader,
      "#version 300 es\nprecision highp float;\n" + source,
    );
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  attach(
    gl.VERTEX_SHADER,
    `
    out vec3 fabricState;
    void main(){
      vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
      gl_Position=vec4(2.*p-1.,0.,1.);
      fabricState=vec3(.25,.0,.8);
    }`,
  );
  attach(
    gl.FRAGMENT_SHADER,
    `
    #define varying in
    uniform float zoom,id,turn;
    out vec4 shade;
    const vec3 palette=vec3(0.);
    ${groomLight}
    ${fibres}
    ${tailoredFabric}
    void main(){
      vec2 p=gl_FragCoord.xy-vec2(64.,12.);
      // Repeat identical patches on even pixel boundaries to keep each
      // derivative quad on one card, even with ten-pixel-wide guides.
      if(zoom>1.)p=mod(gl_FragCoord.xy,vec2(8.))-4.;
      p*=zoom;
      vec3 world=vec3(.00035*p,0.);
      vec3 V=normalize(vec3(turn,0.,1.)-world);
      vec3 L=normalize(vec3(.28,.56,1.));
      vec3 N=normalize(vec3(0.,.32,1.));
      vec3 key=vec3(1.,.68,.4),rim=vec3(.41,.58,.85);
      vec3 c;
      if(id<5.) c=styleHair(vec3(.19),vec3(.18),.00064*p+vec2(.67,.13),id,world,N,V,L,key,rim,13.,vec3(0.));
      else if(id==8.){
        // Packed guide coordinates for an eight-pixel-wide dark lock.
        vec3 comb=vec3(mod(gl_FragCoord.x,8.)*.125,gl_FragCoord.y/24.,.71);
        c=styleHair(vec3(.15),vec3(.15),.00064*p+vec2(.86,.39),3.,world,N,V,L,key,rim,13.,comb);
      }
      else if(id==5.) c=locks(vec3(.00073*p+vec2(.12,.5),.73),vec3(.07),N,V,L,key,rim,.5);
      else if(id==6.) c=clothLight(vec3(.43),world,N,V,L,.5);
      else c=styleHair(vec3(.4),vec3(.18),.00064*p+vec2(.5,.47),0.,world,N,V,L,key,rim,10.,vec3(0.));
      shade=vec4(c,1.);
    }`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  function draw(id, zoom, turn) {
    for (const [k, v] of Object.entries({ id, zoom, turn }))
      gl.uniform1f(gl.getUniformLocation(program, k), v);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const bytes = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
    if (gl.getError() !== gl.NO_ERROR) throw Error("GL readback");
    return bytes.filter((_, i) => !(i % 4));
  }
  function contrast(red) {
    let sum = 0;
    for (let i = 1; i < red.length; i++)
      if (i % 8) sum += Math.abs(red[i] - red[i - 1]);
    return sum / ((w - w / 8) * h);
  }
  const lock = draw(8, 1, 0),
    moved = draw(8, 1, -0.6);
  if (
    !lock.every((r) => r > 0 && r < 255) ||
    !lock.some((r, i) => r !== moved[i])
  )
    throw Error("guide highlights failed");
  const face = draw(7, 1, 0);
  if (!face.every((r) => r === 102)) throw Error("hair leaked onto cheek");
  return Array.from({ length: 7 }, (_, id) => {
    const near = draw(id, 1, 0),
      far = draw(id, 33, 0),
      turn = draw(id, 1, -0.6);
    const output = [...near, ...far, ...turn];
    return {
      id,
      near: contrast(near),
      far: contrast(far),
      min: Math.min(...output),
      max: Math.max(...output),
      shift:
        near.reduce((s, v, i) => s + Math.abs(v - turn[i]), 0) / near.length,
    };
  });
}

(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const rows = await (
      await browser.newPage()
    ).evaluate(probe, shaders.exports);
    console.table(rows);
    for (const r of rows) {
      assert(r.min > 0 && r.max < 255, "black or clipped highlights");
      assert(r.near > 1 && r.far < r.near, "threads must merge on withdrawal");
      assert(r.shift > 0.1, "lighting must track the viewer");
    }
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
