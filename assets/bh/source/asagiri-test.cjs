// Run from this directory. The optional target directory gets two JPEG stills.
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const root = path.resolve(__dirname, "../../..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const pane = html.slice(
  html.indexOf('<div class="asagiri">'),
  html.indexOf('<p class="label">03　/　SELECTED WORK'),
);
const code = buildSync({
  absWorkingDir: __dirname,
  bundle: true,
  write: false,
  stdin: {
    resolveDir: __dirname,
    contents: `
    import * as T from "three/src/Three.js";
    import {kissaten} from "./kissaten";
    import {morningReel} from "./asagiri";
    const camera=new T.PerspectiveCamera(42,1,.06,68);
    const gfx=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
    gfx.setPixelRatio(devicePixelRatio);
    document.body.prepend(gfx.domElement);
    const reel=document.querySelector(".asagiri");
    morningReel(reel);
    kissaten().then(set=>{
      window.pose=(t)=>{
        camera.aspect=innerWidth/innerHeight;
        gfx.setSize(innerWidth,innerHeight);
        set.pose(camera,t,innerWidth<=720,1.3);
        gfx.render(set.scene,camera);
        const device=set.scene.children.find(c=>c.material?.uniforms?.handset);
        const phone=device.material.uniforms.handset.value;
        const center=new T.Vector3(0,phone ? .104 : .118686, phone ? -.019 : -.12685).project(camera);
        return {phone,x:center.x,y:center.y,z:center.z};
      };
    });
  `,
  },
}).outputFiles[0].text;

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const mobile of [true, false]) {
      const [width, height] = mobile ? [390, 844] : [1280, 800];
      const p = await browser.newPage({
        viewport: { width, height },
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: mobile ? 2 : 1.5,
      });
      const messages = [];
      p.on("pageerror", (err) => messages.push(err.message));
      p.on("console", (m) => {
        if (["warning", "error"].includes(m.type())) messages.push(m.text());
      });
      await p.route("**/*", (route) => {
        const pathname = new URL(route.request().url()).pathname;
        if (pathname === "/")
          return route.fulfill({
            contentType: "text/html; charset=utf-8",
            body:
              '<!doctype html><html lang="ja"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="assets/bh/site.css"><link rel="stylesheet" href="assets/bh/asagiri.css"><body class="studio play"><main id="work"><div class="work">' +
              pane +
              "</div></main></body></html>",
          });
        const file = path.resolve(root, "." + pathname);
        if (
          !file.startsWith(path.join(root, "assets", "bh") + path.sep) ||
          !fs.existsSync(file)
        )
          return route.abort();
        return route.fulfill({ path: file });
      });
      await p.goto("http://127.0.0.1/");
      await p.addScriptTag({ content: code });
      await p.waitForFunction(() => window.pose !== undefined);
      await p.evaluate(() => document.fonts.ready);
      const still = mobile ? 0.743 : 0.612;
      for (const t of [0.5, still, 0.8, 0.932, 0.98, 0.85, 0.66]) {
        const shot = await p.evaluate((t) => pose(t), t);
        assert.equal(shot.phone, mobile);
        if (t === 0.98)
          assert(
            Math.abs(shot.x) < 0.001 &&
              Math.abs(shot.y) < 0.001 &&
              Math.abs(shot.z) < 1,
          );
        if (t === still && process.argv[2])
          await p.screenshot({
            path: path.resolve(
              process.argv[2],
              mobile ? "kissaten-mobile.jpg" : "kissaten.jpg",
            ),
            quality: 78,
          });
      }
      await p.evaluate(() => document.querySelector("canvas").remove());
      const clock = p.locator(".asagiri-clock span");
      const steps = p.locator(".asagiri-index button");
      const seek = p.locator(".asagiri-index input");
      if (mobile) await seek.tap();
      else await seek.click();
      await p.waitForFunction(() => {
        const range = document.querySelector(".asagiri-index input");
        return Math.abs(range.valueAsNumber - 500) < 10 &&
          getComputedStyle(document.querySelector(".asagiri-glass")).opacity === "1";
      });
      assert.equal(await p.locator(".asagiri-route b").textContent(), await clock.textContent());
      await steps.last().focus();
      await p.keyboard.press("Enter");
      await p.waitForFunction(
        () =>
          document.querySelector(".asagiri-clock span").textContent === "07:00",
      );
      assert.equal(await steps.last().getAttribute("aria-pressed"), "true");
      await p.evaluate(() => {
        scrollTo(0, 0);
      });
      await p.waitForFunction(
        () =>
          document.querySelector(".asagiri-clock span").textContent === "00:00",
      );
      await p.evaluate(() => document.body.classList.remove("play"));
      await seek.waitFor({ state: "hidden" });
      await steps.last().click();
      assert.equal(await clock.textContent(), "07:00");
      assert.equal(
        await p.locator(".asagiri-shot:not([inert]) a").getAttribute("href"),
        "works/kaede-kettle/index.html",
      );
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      assert.deepEqual(messages, []);
      console.log(
        "Asagiri",
        width,
        "lens, device, shaders, reverse, keyboard and still controls passed",
      );
      await p.close();
    }
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
