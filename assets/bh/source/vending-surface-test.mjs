// Verify the fast cabinet path against real ink tags and the generic
// outside material. Run with --gpu to exercise Three and read back pixels.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { buildSync } from "esbuild";
import { unfilterMesh } from "./kumiko.mjs";

const source = readFileSync(new URL("./izakaya.js", import.meta.url), "utf8");
const bundle = (exports, format) => buildSync({
  stdin: {
    contents: source + "\nexport { " + exports + " };",
    resolveDir: fileURLToPath(new URL(".", import.meta.url)),
  },
  bundle: true, write: false, format, globalName: format === "iife" ? "kit" : undefined,
}).outputFiles[0].text;
const mod = {};
new Function("module", bundle("cabinetOnly", "cjs"))(mod);
const { cabinetOnly } = mod.exports;
const compressed = readFileSync(new URL("../yoi.bin", import.meta.url));
const buffer = unfilterMesh(Uint8Array.from(gunzipSync(compressed)).buffer);
const count = new DataView(buffer).getUint32(4, true);
const ink = new Uint8Array((count + 1) * 4);
for (let i = 0; i < count; i++) ink.set(new Uint8Array(buffer, 12 + i * 16 + 11, 4), i * 4);
ink[count * 4] = 34; // The generated tin shares the cabinet material.
assert(cabinetOnly(ink));
for (let tag = 0; tag < 20; tag++) {
  ink[count * 4] = tag;
  assert.equal(cabinetOnly(ink), [0, 3, 7, 10].includes(tag));
}
console.log("Cabinet ink and fallback passed", count);

if (process.argv.includes("--gpu")) {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    await page.route("http://127.0.0.1:8126/**", route => {
      const path = new URL(route.request().url()).pathname;
      if (path === "/") return route.fulfill({ contentType: "text/html", body: "<body></body>" });
      if (!/\/(bounce|yoi)\.bin$/.test(path)) return route.abort();
      return route.fulfill({ path: fileURLToPath(new URL("../" + path.split("/").pop(), import.meta.url)) });
    });
    await page.goto("http://127.0.0.1:8126/");
    await page.addScriptTag({ content: bundle("T, geometry, surface, labels, canChoice, dispenser", "iife") });
    const result = await page.evaluate(async () => {
      const { T, geometry, surface, labels, canChoice, dispenser } = kit;
      const [machine] = await geometry();
      const renderer = new T.WebGLRenderer();
      const target = new T.WebGLRenderTarget(240, 360);
      renderer.setRenderTarget(target);
      const camera = new T.PerspectiveCamera(54, 2/3, .03, 30);
      const props = { printMap: { value: labels() }, noise: { value: labels() },
        canChoice, mirror: { value: false }, beerTap: { value: -1 } };
      const fast = surface(props, machine);
      const full = surface(props, machine);
      full.defines.CABINET_ONLY = false;
      const object = new T.Mesh(machine, fast);
      dispenser(object);
      const scene = new T.Scene();
      scene.add(object);
      const frame = material => {
        object.material = object.children[0].material = material;
        // The first pass toggles the can in the render callback.
        renderer.render(scene, camera);
        renderer.render(scene, camera);
        const pixels = new Uint8Array(240 * 360 * 4);
        renderer.readRenderTargetPixels(target, 0, 0, 240, 360, pixels);
        return pixels;
      };
      let peak = 0, total = 0, changed = 0;
      for (let i = 0; i <= 4; i++) {
        canChoice.value = i;
        const y = i === 4 ? .6 : 1.49;
        camera.position.set(-.6 + i * .112, y, 3.4 - i * .1);
        camera.lookAt(-2.39, y, 2.72);
        const a = frame(fast), b = frame(full);
        for (let j = 0; j < a.length; j++) {
          if (a[j] && j % 4 !== 3) total++;
          peak = Math.max(peak, Math.abs(a[j] - b[j]));
          if (a[j] !== b[j]) changed++;
        }
      }
      return { total, peak, changed };
    });
    assert.deepEqual(errors, []);
    assert(result.total > 100000 && result.peak <= 1, JSON.stringify(result));
    console.log("Cabinet render equivalence", result);
  } finally { await browser.close(); }
}
