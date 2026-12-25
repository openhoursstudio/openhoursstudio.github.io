// Isolate the material in Chrome using the production rig, two real atlas
// resolutions and a fixed street bounce. Test the crossing shader in one
// draw without touching any published assets or starting a server.
const assert = require("node:assert/strict");
const path = require("node:path");
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");

async function probe() {
  const T = window.actor;
  const read = async (id) => {
    const data = (await fetch(id + ".bin")).body;
    return new Response(
      data.pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer();
  };
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(18, 1, 0.05, 30);
  const renderer = new T.WebGLRenderer({ antialias: false });
  const size = 320;
  renderer.setSize(size, size);
  const props = {
    footTime: { value: 0.41 },
    greet: { value: 0.01 },
    afterRain: { value: 0 },
  };
  const haze = `
    vec3 indirect(vec3 p,vec3 n){return vec3(.16,.135,.14);}
    vec3 mist(vec3 c,vec3 p){return c;}
  `;
  const [base, pair, kitchen] = await Promise.all(
    ["amagasa", "kanpai", "chef"].map(read),
  );
  if (!T.pedestrian(scene, base, props, haze, pair, kitchen))
    throw Error("Missing walker");
  const mat = scene.children[0].material;
  // One definition and one call. Separate scan and ribbon calls can
  // duplicate all of the eye and fibre work when the GPU compiler inlines.
  if (mat.fragmentShader.match(/\bunderCanopy\s*\(/g)?.length !== 2)
    throw Error("Expected shared portrait lighting");
  const u = mat.uniforms;
  const deadline = performance.now() + 15000;
  while (
    !["houseReady", "scanned", "acting", "woven"].every((key) => u[key].value)
  ) {
    if (performance.now() > deadline) throw Error("Wardrobe atlas unavailable");
    await new Promise(requestAnimationFrame);
  }
  // The comparison switch can only scale DOWN the real distance fade.
  const needle = "if(part==32.){";
  if (!mat.fragmentShader.includes(needle))
    throw Error("Update comparison point");
  mat.fragmentShader =
    "uniform float probeGain;\n" +
    mat.fragmentShader.replace(needle, "closeUp*=probeGain;" + needle);
  u.probeGain = { value: 1 };
  const gl = renderer.getContext();
  const draw = (gain, pores = true) => {
    u.probeGain.value = gain;
    u.scanned.value = pores;
    renderer.render(scene, camera);
    if (renderer.info.render.calls !== 1) throw Error("Unexpected draw count");
    const rgb = new Uint8Array(4 * size * size);
    gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, rgb);
    if (gl.getError() !== gl.NO_ERROR) throw Error("GPU readback failed");
    return rgb;
  };
  function difference(a, b) {
    let delta = 0;
    for (let i = 0; i < a.length; i += 4)
      if (
        Math.abs(a[i] - b[i]) +
          Math.abs(a[i + 1] - b[i + 1]) +
          Math.abs(a[i + 2] - b[i + 2]) >
        2
      )
        ++delta;
    return delta;
  }
  const results = [];
  for (const day of [0, 1]) {
    props.afterRain.value = day;
    const origin = T.commuter(0.41, new T.Vector3(), day);
    const aim = (y, x, fov, distance = 1.23) => {
      camera.position.set(
        origin.x + x * (day ? 1 : -1),
        (y * origin.y) / 1.42,
        origin.z + distance,
      );
      camera.lookAt(camera.position.x, camera.position.y, origin.z);
      camera.fov = fov;
      camera.updateProjectionMatrix();
    };
    aim(1.548, 0, 13);
    const face = draw(1);
    const head = difference(face, draw(0));
    const relief = difference(face, draw(1, false));
    const restored = difference(face, draw(1));
    aim(1.215, 0.182, 11);
    const knuckles = difference(draw(1), draw(1, false));
    aim(0.917, 0, 26);
    const tailoring = difference(draw(1), draw(0));
    aim(1.22, 0, 13, 4.2);
    const distance = difference(draw(1), draw(0));
    // A cached body can arrive ahead of the optional skin and wool maps.
    // Its fallback portrait must survive that interval and switch back.
    aim(1.548, 0, 13);
    u.houseReady.value = u.painted.value = u.woven.value = false;
    const simple = draw(1, false);
    const fallback = difference(simple, new Uint8Array(simple.length));
    u.houseReady.value = u.painted.value = u.woven.value = true;
    const rebound = difference(face, draw(1));
    results.push({
      day,
      head,
      relief,
      restored,
      knuckles,
      tailoring,
      distance,
      fallback,
      rebound,
    });
  }
  renderer.dispose();
  return results;
}

(async () => {
  const source = buildSync({
    stdin: {
      contents:
        'export * from "./amagasa.js"; export * from "three/src/Three.js";',
      resolveDir: __dirname,
    },
    platform: "browser",
    format: "iife",
    globalName: "actor",
    bundle: true,
    write: false,
  }).outputFiles[0].text;
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [375, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 844 } });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error" || /shader|program info/i.test(m.text()))
          errors.push(m.text());
      });
      await page.route("**/*", (route) => {
        const url = new URL(route.request().url());
        if (url.pathname === "/")
          return route.fulfill({
            contentType: "text/html",
            body: "<body></body>",
          });
        return route.fulfill({
          path: path.join(__dirname, "..", path.basename(url.pathname)),
        });
      });
      await page.goto("http://127.0.0.1/");
      await page.addScriptTag({ content: source });
      const samples = await page.evaluate(probe);
      console.log(width, samples);
      assert.deepEqual(errors, []);
      for (const s of samples) {
        assert(
          s.head > 1000 &&
            s.relief > 100 &&
            s.knuckles > 100 &&
            s.tailoring > 1000,
        );
        assert.equal(s.restored, 0);
        assert.equal(s.distance, 0);
        assert(s.fallback > 20000);
        assert.equal(s.rebound, 0);
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
