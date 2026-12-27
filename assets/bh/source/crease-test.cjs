// Exercise the four production meshes in real WebGL2. Optional first
// argument is a directory to save studio frames for human review.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");

async function checkLamps() {
  const { lanternKey, windowLight } = await import("./lantern-key.mjs");
  const { commuter } = await import("./passing.mjs");
  const { Vector3, Vector4 } = await import("three");
  const { lanternSites } = await import("./alley-lamps.mjs");
  for (const morning of [false, true]) {
    const chest = new Vector3(),
      key = new Vector4(),
      previous = new Vector4();
    assert(lanternSites.includes(windowLight(morning)));
    let low = 2,
      high = 0;
    for (let i = 0; i <= 780; i++) {
      commuter(i / 60, chest, +morning);
      lanternKey(key, chest, morning);
      assert(Math.abs(key.x - (morning ? 1.98 : -1.98)) < 1e-6);
      assert(key.y > 2.18 && key.y < 2.44 && key.w >= 0.52 && key.w < 1.26);
      low = Math.min(low, key.w);
      high = Math.max(high, key.w);
      if (i > 0)
        assert(previous.sub(key).length() < 0.09, "Lamp handoff jumped");
      previous.copy(key);
    }
    assert(high - low > 0.1);
  }
}

async function probe(save) {
  const T = window.people;
  const renderer = new T.WebGLRenderer({ antialias: false });
  const size = save ? 600 : 288;
  renderer.setSize(size, size);
  renderer.setClearColor(0x191f29);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, 1, 0.05, 30);
  const shared = {
    travel: { value: 0 },
    bystanders: { value: new T.Vector2() },
    footTime: { value: 0.41 },
    greet: { value: 0.92 },
    afterRain: { value: 0 },
  };
  const haze = `
    uniform float travel;
    vec3 indirect(vec3 p,vec3 n){return vec3(.16,.135,.14);}
    vec3 mist(vec3 c,vec3 p){return c;}
  `;
  const target = document.createElement("canvas");
  const [base, pair, kitchen] = await Promise.all(
    ["amagasa", "kanpai", "chef"].map(T.plate),
  );
  if (!T.pedestrian(scene, base, shared, haze, pair, kitchen))
    throw Error("Walker unavailable");
  const walker = scene.children[0];
  const u = walker.material.uniforms;
  T.streetVisitors(scene, shared, haze, target)();
  const deadline = performance.now() + 23000;
  while (
    !u.houseReady.value ||
    !u.woven.value ||
    !u.scanned.value ||
    target.dataset.message !== "ready" ||
    target.dataset.call !== "ready"
  ) {
    if (performance.now() > deadline) throw Error("Missing street plate");
    await new Promise(requestAnimationFrame);
  }
  const gl = renderer.getContext();
  const output = [];
  for (const name of ["yoru", "asa", "message", "call"]) {
    const cross = name === "yoru" || name === "asa";
    const day = +(name === "asa");
    const obj = cross ? walker : scene.getObjectByName(name);
    shared.afterRain.value = day;
    for (const child of scene.children) child.visible = child === obj;
    const geo = obj.geometry;
    const field = geo.attributes.pleat;
    if (!field.normalized || field.array.includes(-128)) throw Error("Invalid signed-normalized fold");
    if (field.count !== geo.attributes.position.count)
      throw Error("Missing corrective point");
    const baked = field.array.slice();
    const pins = new Map();
    const q = geo.attributes.position.array;
    let peak = 0,
      moved = 0;
    for (let i = 0; i < field.count; i++) {
      const delta = Math.hypot(...baked.slice(4 * i, 4 * i + 3)) / 24;
      if (delta > 0.1) moved++;
      peak = Math.max(peak, delta);
      if (!cross) {
        if (geo.attributes.uv.getX(i) === 0) {
          if (delta > 0) throw Error("Handset or reflection proxy moved");
          continue;
        }
        const id = q.slice(3 * i, 3 * i + 3).join();
        const value = baked.slice(4 * i, 4 * i + 4).join();
        if (pins.has(id) && pins.get(id) !== value)
          throw Error(
            "Open scan seam " +
              name +
              " " +
              i +
              " " +
              id +
              " " +
              pins.get(id) +
              " " +
              value,
          );
        pins.set(id, value);
      } else if (![1, 3].includes(geo.attributes.skin.getX(i)) && delta > 0) {
        throw Error("Unintended corrective outside the coat");
      }
    }
    const render = (mode) => {
      field.array.set(baked);
      if (mode === "rest") field.array.fill(0);
      field.needsUpdate = true;
      renderer.render(scene, camera);
      if (renderer.info.render.calls !== 1) throw Error("Unexpected draws");
      const data = new Uint8Array(4 * size * size);
      gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, data);
      if (gl.getError() !== gl.NO_ERROR) throw Error("WebGL error");
      return data;
    };
    const changes = (a, b) => {
      let n = 0;
      for (let k = 0; k < a.length; k += 4)
        if (
          Math.abs(a[k] - b[k]) +
            Math.abs(a[k + 1] - b[k + 1]) +
            Math.abs(a[k + 2] - b[k + 2]) >
          2
        )
          n++;
      return n;
    };
    const edits = [],
      pictures = [];
    for (let i = 0; i < 4; i++) {
      shared.greet.value = [0.01, 0.57, 1.08, 1.82][i];
      shared.travel.value = [0.13, 0.77, 1.51, 1.92][i];
      const origin = cross
        ? T.commuter(0.41, new T.Vector3(), day)
        : obj.position;
      const frame = cross ? (i === 3 ? 0.745 : 1.28) : i === 3 ? 0.81 : 1.28;
      const eye = cross
        ? i === 3
          ? origin.y + 0.086
          : origin.y - 0.195
        : name === "call"
          ? i === 3
            ? 1.655
            : 1.42
          : i === 3
            ? 1.434
            : 1.242;
      const side = cross
        ? i === 1
          ? 0.44 * (day ? -1 : 1)
          : 0
        : name === "call"
          ? 0.58
          : -0.59;
      const aim = new T.Vector3(origin.x, eye, origin.z);
      camera.position.copy(aim).add(new T.Vector3(side, 0, 1.56));
      camera.lookAt(aim);
      camera.fov =
        (360 / Math.PI) *
        Math.atan((0.5 * frame) / camera.position.distanceTo(aim));
      camera.updateProjectionMatrix();
      const rest = render("rest"),
        loaded = render("loaded");
      if (save)
        pictures.push(renderer.domElement.toDataURL("image/jpeg", 0.965));
      edits.push(changes(rest, loaded));
      if (changes(loaded, render("replay")) > 0)
        throw Error("Non-deterministic pose");
    }
    output.push({ name, moved, peak, edits, pictures });
  }
  renderer.dispose();
  return output;
}
(async () => {
  await checkLamps();
  const source = buildSync({
    stdin: {
      contents: `
      export * from "./amagasa.js";
      export * from "./visitors.js";
      export { plate } from "./roji.js";
      export * from "three/src/Three.js";
    `,
      resolveDir: __dirname,
    },
    platform: "browser",
    format: "iife",
    globalName: "people",
    bundle: true,
    write: false,
  }).outputFiles[0].text;
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await b.newPage({
      viewport: { width: 375, height: 844 },
      hasTouch: true,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error" || /shader|program info/i.test(m.text()))
        errors.push(m.text());
    });
    await page.route("**/*", (route) => {
      const name = new URL(route.request().url()).pathname;
      if (name === "/")
        return route.fulfill({
          contentType: "text/html",
          body: "<body></body>",
        });
      return route.fulfill({
        path: path.join(__dirname, "..", path.basename(name)),
      });
    });
    await page.goto("http://127.0.0.1/");
    await page.addScriptTag({ content: source });
    const samples = await page.evaluate(probe, !!process.argv[2]).catch((e) => {
      if (errors.length) console.error(errors);
      throw e;
    });
    assert.deepEqual(errors, []);
    for (const { name, moved, peak, edits, pictures } of samples) {
      console.log(name, { moved, peak, edits });
      if (process.argv[2])
        for (const [i, pic] of pictures.entries()) {
          fs.writeFileSync(
            path.join(process.argv[2], name + "-" + i + ".jpg"),
            Buffer.from(pic.split(",")[1], "base64"),
          );
        }
      assert(moved > 30 && peak > 0.65 && peak < 4.8);
      assert(Math.max(...edits) > 200);
    }
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
