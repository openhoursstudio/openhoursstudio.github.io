// Run against the local static site. Count work for the alley WebGL context
// only. rAF intervals in headless Chrome are diagnostic, not phone benchmarks.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const origin = "http://127.0.0.1:8117/";

function probe() {
  const state = (window.alleyPerf = { draws: 0, triangles: 0, mirrors: 0 });
  for (const key of [
    "drawArrays",
    "drawElements",
    "drawArraysInstanced",
    "drawElementsInstanced",
    "bindFramebuffer",
  ]) {
    const proto = WebGL2RenderingContext.prototype;
    const original = proto[key];
    proto[key] = function (...args) {
      if (this.canvas.classList?.contains("paper-lights")) {
        if (key === "bindFramebuffer") {
          if (args[1]) state.mirrors++;
        } else {
          state.draws++;
          if (args[0] === this.TRIANGLES)
            state.triangles +=
              (args[key.includes("Elements") ? 1 : 2] *
                (key.includes("Instanced") ? args.at(-1) : 1)) /
              3;
        }
      }
      return original.apply(this, args);
    };
  }
}
async function run(browser, width, height) {
  const touch = width < 600,
    errors = [];
  const p = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: touch ? 2 : 1,
    isMobile: touch,
    hasTouch: touch,
  });
  p.on("pageerror", (err) => errors.push(err.message));
  p.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text().slice(0, 320));
  });
  p.setDefaultTimeout(10000);
  await p.addInitScript(probe);
  await p.goto(origin + (touch ? "?lang=ja" : "?lang=en"));
  await p.waitForSelector(".dot span");
  await p.waitForTimeout(300);
  assert.equal(
    await p.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .some((r) => r.name.endsWith("shop-atlas.webp")),
    ),
    false,
  );
  await p.evaluate(() => scrollTo({ top: 74, behavior: "instant" }));
  await p.waitForSelector(".paper-lights.painted", { state: "attached" });
  assert.equal(await p.locator(".passage").getAttribute("data-travel"), "0");
  await p.evaluate(async () => {
    await document.fonts.ready;
    const s = document.querySelector(".flight");
    window.seekAlley = (t) =>
      scrollTo({
        top:
          s.offsetTop +
          (0.22 + t * 0.78) *
            (2.65 / 3.37) *
            (s.offsetHeight - s.querySelector(".vista").offsetHeight),
        behavior: "instant",
      });
    window.seekAlley(0.32);
  });
  await p.waitForSelector(".paper-lights.painted");
  const report = await p.evaluate(async () => {
    const el = document.querySelector(".paper-lights");
    const wait = () => new Promise((r) => requestAnimationFrame(r));
    const stats = window.alleyPerf;
    const sizes = [el.width, el.height];
    await wait();
    await wait();
    let prev = await wait();
    const d = [];
    stats.draws = stats.triangles = stats.mirrors = 0;
    for (let i = 0; i < 48; i++) {
      window.seekAlley(0.24 + (i < 36 ? i : 70 - i) * 0.015);
      const t = await wait();
      d.push(t - prev);
      prev = t;
    }
    await wait();
    await wait();
    await wait();
    const counts = { ...stats };
    for (let i = 0; i < 6; i++) await wait();
    d.sort((a, b) => a - b);
    return {
      sizes,
      quality: el.dataset.quality,
      medianMs: Math.round(d[24] * 10) / 10,
      p90Ms: Math.round(d[43] * 10) / 10,
      draws: counts.draws / 48,
      triangles: Math.round(counts.triangles / 48),
      mirrors: counts.mirrors,
      idle: stats.draws - counts.draws,
    };
  });
  console.log(width, report);
  assert.ok(report.sizes[0] * report.sizes[1] <= (touch ? 530000 : 1460000));
  assert.ok(report.mirrors >= 42 && report.draws > 5 && report.draws < 32);
  assert.ok(report.triangles < 100000);
  assert.equal(report.idle, 0);
  // Cross the fully occluded frame in both directions. The cloth uses one
  // draw after entry and the bar must never acquire a second background.
  const scrub = async (t) =>
    p.evaluate(async (t) => {
      const raf = () =>
        new Promise((resolve) => requestAnimationFrame(resolve));
      const { draws, mirrors } = window.alleyPerf;
      window.seekAlley(t);
      await raf();
      await raf();
      await raf();
      const room = document.querySelector(".room");
      const style = getComputedStyle(room);
      return {
        top: Math.round(room.getBoundingClientRect().top),
        scale: style.getPropertyValue("--room-scale"),
        interior: Number(style.getPropertyValue("--interior")),
        oldPlate: getComputedStyle(document.querySelector(".pin .city"))
          .display,
        draws: window.alleyPerf.draws - draws,
        mirrors: window.alleyPerf.mirrors - mirrors,
        x: document.documentElement.scrollWidth,
      };
    }, t);
  const crossing = await scrub(1.11);
  assert.equal(crossing.top, 0);
  assert.equal(crossing.interior, 1);
  assert.equal(crossing.oldPlate, "none");
  assert.equal(crossing.mirrors, 0);
  assert.equal(crossing.draws, 1);
  assert.equal(crossing.x, width);
  const behind = await scrub(0.916);
  assert.equal(behind.mirrors, 1);
  const returned = await scrub(1.11);
  assert.deepEqual(returned, crossing);
  assert.equal((await scrub(1.325)).top, 0);
  await scrub(0.62);
  console.log("threshold reversal passed");
  const loss = await p.evaluate(() => {
    const gl = document.querySelector(".paper-lights").getContext("webgl2");
    const ext = (window.alleyLoss = gl.getExtension("WEBGL_lose_context"));
    if (ext) ext.loseContext();
    return Boolean(ext);
  });
  if (loss) {
    await p.waitForSelector(".paper-lights:not(.painted)", {
      state: "attached",
    });
    await p.waitForTimeout(140);
    await p.evaluate(() => window.alleyLoss.restoreContext());
    await p.waitForSelector(".paper-lights.painted");
    await p.evaluate(() => window.seekAlley(0.7));
    await p.waitForFunction(
      () => getComputedStyle(document.querySelector(".late")).opacity > 0.95,
    );
    console.log("context restored");
  }
  assert.deepEqual(errors, []);
  await p.close();
}
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    await run(b, 390, 844);
    await run(b, 1280, 800);
  } finally {
    await b.close();
  }
})();
