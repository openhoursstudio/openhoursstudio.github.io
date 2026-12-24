// Snapshot the existing counter geometry in its authored coordinates so
// the Blender files include the working room, not just the additions.
const { chromium } = require("playwright-core");
const { build } = require("esbuild");
const fs = require("node:fs"),
  path = require("node:path");
const out = process.argv[2];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const script = (
    await build({
      stdin: {
        contents:
          'export {bloom} from "./bloom";export {vinyl} from "./vinyl";',
        resolveDir: __dirname,
      },
      platform: "browser",
      format: "iife",
      globalName: "plates",
      bundle: true,
      write: false,
    })
  ).outputFiles[0].text;
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    await page.route("**/*", (route) => {
      const file = new URL(route.request().url()).pathname;
      if (file === "/")
        return route.fulfill({
          contentType: "text/html",
          body: "<body></body>",
        });
      if (file === "/assets/bh/counter-study.bin")
        return route.fulfill({
          path: path.join(__dirname, "..", "counter-study.bin"),
        });
      return route.fulfill({ status: 404, body: "" });
    });
    await page.goto("http://127.0.0.1/");
    await page.addScriptTag({ content: script });
    for (const name of ["bloom", "vinyl"]) {
      const record = await page.evaluate(async (id) => {
        const { scene } = await plates[id]();
        const { geometry: g, material: m } = scene.children[0];
        const data = Object.fromEntries(
          ["position", "normal", "uv", "color", "kind"].map((k) => [
            k,
            Array.from(g.attributes[k].array),
          ]),
        );
        return {
          ...data,
          index: Array.from(g.index.array),
          sheet: m.uniforms.sheet.value.image.toDataURL(),
        };
      }, name);
      fs.writeFileSync(
        path.join(out, name + ".png"),
        Buffer.from(record.sheet.split(",")[1], "base64"),
      );
      delete record.sheet;
      fs.writeFileSync(path.join(out, name + ".json"), JSON.stringify(record));
      console.log(name, record.index.length / 3, record.position.length / 3);
    }
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
