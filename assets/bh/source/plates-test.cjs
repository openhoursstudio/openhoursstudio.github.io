// An arrival uses one format throughout. A missing AVIF must not cost
// the visitor their street. Use real decoders, including the backup WebP.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";
async function run(browser, width, mode) {
  const page = await browser.newPage({
    viewport: { width, height: 844 }, isMobile: width <= 720, hasTouch: width <= 720,
  });
  const errors = [], files = [], posters = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("request", r => {
    const name = new URL(r.url()).pathname.split("/").pop();
    if (/^(plaza(-mobile)?|shop-atlas|stone)\.(avif|webp)$/.test(name)) files.push(name);
    if (/^(ramen|coffee|hotaru-desk|kaede-kettle-desk|line-order-phone)\.webp$/.test(name))
      posters.push(name);
  });
  try {
    if (mode === "fallback") {
      // The image service can be unavailable even on AVIF-capable browsers.
      await page.route("**/*.avif", route => route.fulfill({
        status: 200, contentType: "image/avif", body: "bad stream",
      }));
    }
    if (mode === "webp") {
      // Restrict the capability check only. No timing or network stubs.
      await page.addInitScript(() => {
        const image = HTMLImageElement.prototype;
        const descriptor = Object.getOwnPropertyDescriptor(image, "src");
        Object.defineProperty(image, "src", {
          ...descriptor, set(value) {
            descriptor.set.call(this, value.startsWith("data:image/avif;") ? "data:," : value);
          },
        });
      });
    }
    await page.goto(origin + (width > 720 ? "?lang=en" : "?lang=ja"), {waitUntil:"commit"});
    await page.waitForSelector(".hero.live-plaza", {timeout: 30000});
    await page.waitForSelector(".paper-lights.painted", {state:"attached",timeout: 60000});
    await page.waitForSelector("#andon", {state:"detached"});
    const plate = width <= 720 ? "plaza-mobile" : "plaza";
    const format = mode === "modern" ? "avif" : "webp";
    const display = await page.evaluate(() => ({
      film: document.documentElement.dataset.film,
      css: getComputedStyle(document.querySelector(".hero .city")).backgroundImage,
    }));
    console.log(width, mode, display.film, files);
    assert.deepEqual(errors, []);
    assert.deepEqual(posters, [], "Portfolio transfer before first scroll");
    if (mode === "modern") {
      const checkFrame = () => page.locator("#cases .project div").first()
        .evaluate(el => el.getBoundingClientRect().height);
      const before = await checkFrame();
      await page.evaluate(() => scrollTo({top: 84, behavior: "instant"}));
      await page.waitForFunction(() => !document.documentElement.hasAttribute("data-foyer"));
      assert(Math.abs(before - await checkFrame()) <= 1, "Portfolio shifted on reveal");
      await page.locator("#cases img").first().evaluate(async el => {
        el.loading = "eager";
        await el.decode();
        if (getComputedStyle(el).display === "none") throw Error("Hidden after reveal");
      });
      assert(posters.includes("hotaru-desk.webp"));
    }
    assert.equal(display.film, format);
    assert(display.css.includes(plate + "." + format));
    const expected = ["stone.webp", plate + "." + format, "shop-atlas." + format];
    if (mode === "fallback") expected.push(plate + ".avif", "shop-atlas.avif");
    // Chrome can emit another request event for a CSS memory-cache hit.
    // Require one transfer of each successful plate, including on retry.
    const transfers = await page.evaluate(() => performance.getEntriesByType("resource")
      .filter(e => e.transferSize > 0 && e.encodedBodySize > 10)
      .map(e => new URL(e.name).pathname.split("/").pop())
      .filter(name => /^(plaza(-mobile)?|shop-atlas|stone)\.(avif|webp)$/.test(name)));
    assert.deepEqual([...new Set(files)].sort(), expected.sort());
    assert.deepEqual(transfers.sort(), ["stone.webp", plate + "." + format,
      "shop-atlas." + format].sort());
  } finally { await page.close(); }
}
(async () => {
  const browser = await chromium.launch({channel: "chrome"});
  try {
    for (const [width, mode] of [[390,"modern"], [1280,"modern"], [375,"webp"], [390,"fallback"]])
      await run(browser, width, mode);
  } finally { await browser.close(); }
})().catch(err => {console.error(err); process.exitCode = 1;});
