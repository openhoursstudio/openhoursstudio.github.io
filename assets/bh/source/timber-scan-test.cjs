// Run with node. Sample the actual compressed material before and after upload.
const assert = require('node:assert/strict');
const path = require('node:path');
const { readFileSync } = require('node:fs');
const { chromium } = require('playwright-core');
const bundle = require('esbuild').buildSync({
  entryPoints: [path.join(__dirname, 'timber-scan.js')],
  bundle: true, globalName: 'Timber', format: 'iife', write: false,
});
async function sample(src) {
  const pending = Timber.timberSurface({loadAsync: () => Promise.reject(Error("Offline"))});
  const image = new Image();
  image.src = src;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 96;
  const gl = canvas.getContext("webgl2", {antialias:false});
  const program = gl.createProgram();
  function add(type, code) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, '#version 300 es\nprecision highp float;\n'+code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  add(gl.VERTEX_SHADER, 'void main(){gl_Position=vec4((gl_VertexID==1)?3.:-1.,(gl_VertexID==2)?3.:-1.,0.,1.);}');
  add(gl.FRAGMENT_SHADER, '#define texture2D texture\n' + Timber.timberScan +
    'uniform bool post; out vec4 outColor; void main(){vec3 p=vec3(2.59,gl_FragCoord.xy/240.);'+
    'vec3 n=vec3(1.,0.,0.);outColor=vec4(carvedPine(vec3(.4),p,n,n,post,.85),1.);}');
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  function render(post) {
    gl.uniform1i(gl.getUniformLocation(program,'post'), post);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const pixels = new Uint8Array(96*96*4);
    gl.readPixels(0,0,96,96,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    if (gl.getError()) throw Error('Sampling failed');
    return pixels.filter((x,i) => i%4===0);
  }
  const flat = pending.value.image;
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, flat.width, flat.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, flat.data);
  const base = render(true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  const post = render(true), rail = render(false);
  const diff = post.reduce((sum,x,i)=>sum+Math.abs(x-rail[i]),0)/post.length;
  return [Math.min(...base),Math.max(...base),Math.min(...post),Math.max(...post),diff];
}

(async () => {
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page = await browser.newPage();
    await page.addScriptTag({content:bundle.outputFiles[0].text});
    const bytes = readFileSync(path.join(__dirname,'../pine.webp'));
    assert(bytes.length<100000);
    const [low,high,min,max,delta] = await page.evaluate(sample,'data:image/webp;base64,'+bytes.toString('base64'));
    console.log({low,high,min,max,delta});
    assert.equal(low,102);
    assert.equal(high,102);
    assert(min>0 && max<255 && max-min>20 && delta>3);
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
