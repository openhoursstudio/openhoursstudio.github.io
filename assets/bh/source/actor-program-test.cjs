// Compare the optimized station shaders against their multi-role equivalents.
// Use real compressed meshes, colors, portrait tiers and speech poses.
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");
const assert = require("node:assert/strict");
const path = require("node:path");

async function compare() {
  const renderer = new A.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  const scene = new A.Scene(), camera = new A.PerspectiveCamera(20, 1, .05, 32);
  const size = 320;
  renderer.setSize(size, size);
  const gl = renderer.getContext();
  const props = {
    guestTime: {value: .41}, cheers: {value: -1}, noise: {value: new A.Texture()},
    car: {value: new A.Vector3(.2,.6,.1)}, compact: {value: innerWidth < 720},
  };
  const time = { value: 0 };
  const ramen = A.attendant(scene, time, props.noise, false);
  const coffee = A.attendant(scene, time, props.noise, true);
  const bar = A.bartender(scene, props, document.body);
  const res = await fetch("kanpai.bin");
  A.patrons(scene, await new Response(res.body.pipeThrough(
    new DecompressionStream("gzip"))).arrayBuffer(), props);
  for (let n = 0; ; n++) {
    if (scene.children.length === 4 && scene.children.every(o =>
      o.material.uniforms.filmWeight.value === 1 && ["houseReady","scanned","woven","acting"].every(k => o.material.uniforms[k].value))) break;
    if (n > 600) throw Error("Incomplete material or geometry");
    await new Promise(resolve => setTimeout(resolve, 20));
  }
  function reference(actor) {
    const source = actor.material, uniforms = source.uniforms;
    if(source.defines.FITTED_ORBIT!==1)throw Error("Missing eyelid geometry on "+actor.name);
    const multi = text => text
      .replace("uniform bool bar;", "const bool bar=" + !!uniforms.bar?.value + ";")
      .replace("const float table=1.;", "float table=palette.z;")
      .replace("return floor(palette.z+.5);", uniforms.bar?.value ? "return 0.;" : "return floor(palette.z+.5);");
    return new A.ShaderMaterial({
      vertexShader: multi(source.vertexShader),
      fragmentShader: multi(source.fragmentShader),
      defines: { SEPARATE_LOCKS: 1, FITTED_ORBIT: source.defines.FITTED_ORBIT }, uniforms, side: A.DoubleSide,
    });
  }
  const pixels = (actor, material) => {
    actor.material = material;
    renderer.render(scene, camera);
    if (renderer.info.render.calls !== 1) throw Error("Unexpected draw count");
    const result = new Uint8Array(size * size * 4);
    gl.readPixels(0,0,size,size,gl.RGBA,gl.UNSIGNED_BYTE,result);
    return result;
  };
  const refs = new Map(), stats = [];
  for (const [name, tile, ...xyz] of [
    ["House bartender", 0, .38,1.495,.29,.374,1.500,.15],
    ["Kaede barista", 4, .24,.63,.36,.02,.61,-.71],
    ["Hotaru master", 2, -.11,1.61,.8,.06,1.59,-.23],
    ["Late regulars", null, 2.132,1.5,1.573,1.47,1.494,.94],
    ["Late regulars", null, 1.31,1.43,1.49,2.14,1.43,.95],
  ]) {
    for (const o of scene.children) o.visible = o.name === name;
    const actor = scene.children.find(o => o.visible);
    const fixed = actor.material, def = fixed.defines;
    if (tile === null ? def.COUNTER_PAIR !== 1 : def.STAFF_TILE !== undefined || fixed.uniforms.bar.value !== (tile === 0))
      throw Error("Wrong portrait program for " + name);
    if (tile && fixed.uniforms.cafe.value !== (tile === 4)) throw Error("Wrong service station");
    if (def.SEPARATE_LOCKS || def.LEGACY_HEAD) throw Error("Unexpected legacy model");
    if (!refs.has(actor)) refs.set(actor, reference(actor));
    camera.position.set(...xyz.slice(0,3));
    camera.lookAt(...xyz.slice(3));
    for (let i=0; i<26; i++) {
      time.value = props.guestTime.value = i / 60;
      props.cheers.value = i / 60;
      if (tile === null) actor.userData.preparePose();
      if (tile === 0) bar(1.34, {time: time.value});
      if (tile === 2) ramen(.12);
      if (tile === 4) coffee(.12);
    }
    const a = pixels(actor, refs.get(actor)), b = pixels(actor, fixed);
    fixed.uniforms.filmWeight.value = 0;
    const unlit = pixels(actor, fixed);
    fixed.uniforms.filmWeight.value = 1;
    let diff = 0, active = 0, peak = 0, relit = 0;
    for (let i=0; i<a.length; i++) {
      if ((i & 3) === 3) continue;
      const d = Math.abs(a[i] - b[i]);
      if (a[i] > 4) active++;
      if (Math.abs(b[i] - unlit[i]) > 2) relit++;
      diff += d;
      peak = Math.max(peak,d);
    }
    stats.push({name, active, peak, relit, mean: diff / Math.max(active, 1)});
  }
  if (gl.getError() !== gl.NO_ERROR) throw Error("WebGL error during material comparison");
  return stats;
}
(async () => {
  const bundle = buildSync({
    stdin: {resolveDir: __dirname, contents:
      'export * from "./chef"; export * from "./kanpai"; export * from "three/src/Three.js";'},
    bundle:true, globalName:"A", format:"iife", write:false,
  }).outputFiles[0].text;
  const browser = await chromium.launch({channel:"chrome"});
  try {
    for (const width of [375,1280]) {
      const page = await browser.newPage({viewport:{width,height:844}});
      const issues = [];
      page.on("pageerror", e => issues.push(e.message));
      page.on("console", m => {
        if (m.type() === "error" || /shader warning/i.test(m.text())) issues.push(m.text());
      });
      const base = "http://127.0.0.1:8126/";
      await page.route(base+"**", r => {
        const name = new URL(r.request().url()).pathname;
        return r.fulfill(name === "/" ? {contentType:"text/html", body:"<body></body>"} :
          {path:path.join(__dirname, "..", path.basename(name))});
      });
      await page.goto(base);
      await page.addScriptTag({content:bundle});
      const stats = await page.evaluate(compare);
      console.log(width, stats);
      assert.deepEqual(issues, []);
      for (const {name,active,mean,relit} of stats) {
        assert(active > 8000);
        assert(relit > 10, "No visible Cycles contribution on " + name);
        // Allow sub-code-value driver rounding, never visible recoloring.
        assert(mean < .2);
      }
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(err => {console.error(err); process.exitCode = 1;});
