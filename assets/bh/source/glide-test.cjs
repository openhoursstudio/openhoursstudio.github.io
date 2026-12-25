// Actual browser scroll with live scene cuts. Run with BH_TEST_ORIGIN or a
// static server on 18901. Nothing is posted, including when testing a preview.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
const { outputFiles } = require("esbuild").buildSync({
  stdin: {
    resolveDir: __dirname,
    contents: 'export {cuts, last} from "./route";',
  },
  platform: "node",
  bundle: true,
  format: "cjs",
  write: false,
});
const mod = {};
new Function("module", outputFiles[0].text)(mod);
const { cuts, last } = mod.exports;

async function traverse(browser, width, height, lang) {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: width < 720,
    hasTouch: width < 720,
  });
  const errors = [],
    audio = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type()))
      errors.push(m.text().slice(-240));
  });
  page.on("request", (r) => {
    if (r.url().includes("shikii.mp3")) audio.push(r.url());
  });
  page.setDefaultTimeout(110000);
  await page.goto(origin + "?lang=" + lang + "#walk", {
    waitUntil: "domcontentloaded",
  });
  await page.waitForSelector(".paper-lights[data-bar=ready]", {
    state: "attached",
  });
  await page.evaluate(() =>
    scrollTo({
      top: document.querySelector(".walk").offsetTop + 5 * innerHeight,
      behavior: "instant",
    }),
  );
  await page.waitForSelector(
    ".paper-lights[data-rail=ready][data-hotaru=ready][data-kaede=ready][data-bloom=ready][data-vinyl=ready][data-kissaten=ready]",
    { state: "attached" },
  );
  assert.equal(audio.length, 0, "No door audio before opt-in");
  await page.evaluate(() => {
    window.portals = {};
    document.addEventListener("slider", ({ detail: { shop, side, slide } }) => {
      const r = (portals[shop] ??= { lo: 1, hi: 0, side });
      r.lo = Math.min(r.lo, slide);
      r.hi = Math.max(r.hi, slide);
    });
  });
  const stats = await page.evaluate(
    async ({ cuts, last }) => {
      const q = (s) => document.querySelector(s);
      const v = q(".vista"),
        w = q(".walk"),
        canvas = q(".paper-lights");
      const start = w.offsetTop,
        span = (q(".work").offsetTop - start) / last;
      const next = () => new Promise((r) => requestAnimationFrame(r));
      let samples = 0,
        drift = 0,
        missing = 0;
      async function move(top) {
        scrollTo({ top, behavior: "instant" });
        await next();
        drift = Math.max(drift, Math.abs(v.getBoundingClientRect().top));
        if (canvas.classList.contains("shop-still")) missing++;
        samples++;
      }
      const a = q(".flight").offsetTop,
        b = q(".feature").offsetTop - v.offsetHeight;
      for (let i = 0; i < 26; i++)
        await move(
          a + ((b - a) * (0.583 + 5.65 * (0.85 + i * 0.005))) / 10.245,
        );
      for (const dir of [1, -1]) {
        for (const c of dir > 0 ? cuts : [...cuts].reverse()) {
          for (let i = -16; i <= 16; i++)
            await move(start + span * (c + dir * i * 0.028));
        }
      }
      return {
        samples,
        drift,
        missing,
        transform: getComputedStyle(v).transform,
        overflow: document.documentElement.scrollWidth - innerWidth,
        portals,
      };
    },
    { cuts, last },
  );
  console.log(width, lang, stats);
  assert.equal(stats.transform, "none");
  assert(stats.drift < 1 && stats.overflow <= 1 && !stats.missing);
  assert.equal(Object.keys(stats.portals).length, 6);
  for (const window of Object.values(stats.portals)) {
    assert.equal(Math.abs(window.side), 1);
    assert(window.hi > 0.99 && window.lo < 0.1);
  }
  await page.evaluate(() =>
    scrollTo({
      top:
        document.querySelector(".walk").offsetTop +
        18.05 * document.querySelector(".vista").offsetHeight,
      behavior: "instant",
    }),
  );
  await page.waitForSelector(
    '[data-example="vinyl"] .jacket image[href$="onkei-press.webp"]',
    { state: "attached" },
  );
  assert.equal(audio.length, 0);
  if (lang === "ja" && process.argv.includes("--audio")) {
    // Observe the actual audio sprite starts in a muted test browser. No
    // audio leaves the browser and the user's device volume is untouched.
    await page.evaluate(() => {
      window.starts = [];
      const proto = AudioBufferSourceNode.prototype,
        start = proto.start;
      proto.start = function (...args) {
        if (Math.abs(this.buffer?.duration - 11.4) < 0.04) starts.push(args[1]);
        return start.apply(this, args);
      };
    });
    const sounds = page.waitForResponse((r) => r.url().includes("shikii.mp3"));
    await page.locator(".bh-score").click();
    assert((await sounds).ok());
    await page.waitForSelector('body[data-sound="on"]');
    await page.waitForTimeout(1200);
    const enter = () =>
      page.evaluate(async (edge) => {
        const w = document.querySelector(".walk"),
          h = document.querySelector(".vista").offsetHeight;
        for (let i = 0; i <= 36; i++) {
          scrollTo({
            top: w.offsetTop + (edge - 0.56 + i * 0.017) * h,
            behavior: "instant",
          });
          await new Promise((resolve) =>
            setTimeout(resolve, i === 0 ? 550 : 52),
          );
        }
        await new Promise((r) => setTimeout(r, 340));
        return starts.slice();
      }, cuts[7]);
    const heard = await enter();
    console.log("Vinyl threshold offsets", heard);
    assert.equal(
      heard.filter((v) => v === 8).length,
      1,
      "one record sleeve cue",
    );
    await page.locator(".bh-score").click();
    await page.waitForSelector('body[data-sound="off"]');
    assert.deepEqual(await enter(), heard, "no cues while muted");
    assert.equal(audio.length, 1, "only one optional download");
  }
  assert.deepEqual(errors, []);
  await page.close();
}
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  try {
    await traverse(browser, 390, 844, "ja");
    await traverse(browser, 1280, 800, "en");
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
