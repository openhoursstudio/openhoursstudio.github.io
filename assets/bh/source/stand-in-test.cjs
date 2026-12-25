// Exercise both real bind poses and the portrait atlas on the same renderer.
// No test-only program, extra GL context, network or production bundle.
const assert = require("node:assert/strict");
const path = require("node:path");
const { buildSync } = require("esbuild");
const { chromium } = require("playwright-core");

async function draw() {
  const { Scene, PerspectiveCamera, WebGLRenderer, Mesh, ShaderMaterial } = A;
  const scene = new Scene();
  const camera = new PerspectiveCamera(18, 1, .05, 30);
  const renderer = new WebGLRenderer({ alpha: true });
  const size = 240;
  renderer.setSize(size, size);
  const gl = renderer.getContext();
  const pixels = new Uint8Array(size * size * 4);
  const weights = () => ({ value: new A.Vector4() });
  const uniforms = { ...A.wardrobe(), speechA: weights(), speechB: weights() };
  const cast = await Promise.all(["bartender", "kanpai"].map(async (name, role) => {
    const raw = await fetch(name + ".bin");
    const bytes = await new Response(raw.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    const geometry = A.characterMesh(bytes, role);
    if (geometry.userData.headDefines.LEGACY_HEAD) throw Error("Unexpected legacy portrait shader");
    const actor = new Mesh(geometry, new ShaderMaterial({
      uniforms: role ? uniforms : { ...uniforms, speech: weights() },
    }));
    actor.name = role === 0 ? "House bartender" : "Late regulars";
    if (role === 0) {
      actor.position.set(.38, .103, -1.02);
      actor.rotation.y = -.19;
    }
    const preview = A.standIn(actor);
    if (preview.geometry !== actor.geometry || preview.material === actor.material ||
        preview.material.uniforms.speechA !== (role ? uniforms.speechA : actor.material.uniforms.speech) ||
        (role && preview.material.uniforms.speechB !== uniforms.speechB) ||
        preview.material.uniforms.houseMap !== uniforms.houseMap ||
        preview.material.uniforms.houseReady !== uniforms.houseReady ||
        !preview.position.equals(actor.position) || !preview.quaternion.equals(actor.quaternion) ||
        !preview.scale.equals(actor.scale)) throw Error("Preview resource or transform mismatch");
    scene.add(preview);
    return preview;
  }));
  const start = performance.now();
  while (!uniforms.houseReady.value) {
    if (performance.now() - start > 10000) throw Error("Portrait atlas unavailable");
    await new Promise(resolve => requestAnimationFrame(resolve));
  }
  const views = [
    [0, .38, 1.56, .26, .38, 1.58, -.86],
    [1, 2.132, 1.5, 1.573, 1.47, 1.494, .94],
    [1, 1.31, 1.43, 1.49, 2.14, 1.43, .95],
  ];
  const stats = [];
  for (const [role, x, y, z, ax, ay, az] of views) {
    cast.forEach((mesh, i) => { mesh.visible = i === role; });
    camera.position.set(x, y, z);
    camera.lookAt(ax, ay, az);
    const t0 = performance.now();
    renderer.render(scene, camera);
    gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    const ms = Math.round(performance.now() - t0);
    if (renderer.info.programs.length !== 1 || renderer.info.render.calls !== 1 ||
        gl.getError() !== gl.NO_ERROR) throw Error("Expected one shared preview program");
    // Hair, skin and eye regions must cover the centre, with distinct tones.
    let count = 0, lo = 255, hi = 0;
    for (let j = 70; j < 170; j++) for (let i = 70; i < 170; i++) {
      const k = 4 * (j * size + i);
      if (!pixels[k + 3]) continue;
      count++;
      lo = Math.min(lo, pixels[k]);
      hi = Math.max(hi, pixels[k]);
    }
    if (count < 7200 || hi - lo < 65 || hi < 110)
      throw Error("Missing portrait " + JSON.stringify({ role, count, lo, hi }));
    // Lock the camera, light and respiration. Only speech may change
    // these pixels. Check each seat independently, including its mirror.
    const weight = cast[role].material.uniforms[stats.length === 2 ? "speechB" : "speechA"].value;
    weight.set(.88, .22, .06, 0);
    renderer.render(scene, camera);
    const open = new Uint8Array(pixels.length);
    gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, open);
    let changed = 0;
    for (let j = 0; j < pixels.length; j += 4)
      if (Math.abs(open[j] - pixels[j]) > 8) changed++;
    weight.set(0,0,0,0);
    if (changed < 20 || changed > size * size / 5)
      throw Error("Vowel did not stay localized on actor " + stats.length + " pixels " + changed);
    stats.push({ ms, count, lo, hi, changed });
  }
  for (const mesh of cast) {
    scene.remove(mesh);
    mesh.material.dispose();
  }
  if (renderer.info.programs.length !== 0 || renderer.info.memory.geometries !== 2)
    throw Error("Preview release should retire only its program");
  renderer.dispose();
  return stats;
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
  try {
    const source = buildSync({
      stdin: {
        resolveDir: __dirname,
        contents: 'export { wardrobe } from "./atelier"; export { characterMesh } from "./kanpai"; export { standIn } from "./stand-in"; export { Scene, PerspectiveCamera, WebGLRenderer, Mesh, ShaderMaterial, Vector4 } from "three/src/Three.js";',
      },
      format: "iife", globalName: "A", bundle: true, write: false,
    }).outputFiles[0].text;
    for (const width of [390, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 844 } });
      const issues = [];
      page.on("pageerror", e => issues.push(e.message));
      page.on("console", m => {
        if (m.type() === "error" || /shader warning/i.test(m.text())) issues.push(m.text());
      });
      const origin = "http://127.0.0.1:8126/";
      await page.route(origin + "**", route => {
        const name = new URL(route.request().url()).pathname;
        return route.fulfill(name === "/" ? { contentType: "text/html", body: "<body></body>" } :
          { path: path.join(__dirname, "..", path.basename(name)) });
      });
      await page.goto(origin);
      await page.addScriptTag({ content: source });
      const stats = await page.evaluate(draw);
      assert.deepEqual(issues, []);
      console.log(width, stats);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
