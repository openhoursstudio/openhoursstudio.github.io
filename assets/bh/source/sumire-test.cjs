// End-to-end counter test. Run with BH_TEST_ORIGIN and optionally
// BH_SUMIRE_SHOTS pointing to a scratch directory outside the web root.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  path = require("node:path");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
const folder = process.env.BH_SUMIRE_SHOTS;
async function test(browser, width, lang, broken) {
  const mobile = width < 721;
  const page = await browser.newPage({
    viewport: { width, height: mobile ? 844 : 800 },
    deviceScaleFactor: 1,
    hasTouch: mobile,
    isMobile: mobile,
  });
  const issues = [],
    assets = [];
  page.on("pageerror", (err) => issues.push(err.message));
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type()))
      issues.push(m.text().slice(-270));
  });
  page.on("request", (r) => {
    if (/sumire[-.]/.test(r.url())) assets.push(r.url());
  });
  if (broken)
    await page.route("**/sumire*", (r) =>
      r.fulfill({ status: 200, body: Buffer.from("broken") }),
    );
  await page.addInitScript(() => {
    window.actorMotion = [];
    const p = WebGL2RenderingContext.prototype,
      use = p.useProgram,
      get = p.getUniformLocation,
      write = p.uniform1f;
    const clocks = new WeakSet(),
      actors = new WeakSet(),
      programs = new WeakMap();
    p.getUniformLocation = function (program, key) {
      const handle = get.call(this, program, key);
      if (key === "florist" && handle) actors.add(program);
      if (key === "clock" && handle) clocks.add(handle);
      return handle;
    };
    p.useProgram = function (program) {
      programs.set(this, program);
      return use.call(this, program);
    };
    p.uniform1f = function (handle, val) {
      if (actors.has(programs.get(this)) && clocks.has(handle))
        actorMotion.push(val);
      return write.call(this, handle, val);
    };
  });
  page.setDefaultTimeout(95000);
  await page.goto(origin + "?lang=" + lang + "#walk", {
    waitUntil: "domcontentloaded",
  });
  const seek = (at) =>
    page.evaluate(
      (u) =>
        scrollTo({
          top:
            document.querySelector(".walk").offsetTop +
            document.querySelector(".vista").offsetHeight * u,
          behavior: "instant",
        }),
      at,
    );
  const wait = (selector) =>
    page.waitForSelector(".paper-lights" + selector, { state: "attached" });
  await wait("[data-bar=ready]");
  assert.equal(assets.length, 0, "new set must not block initial street");
  await seek(6);
  await wait("[data-bloom=ready][data-vinyl=ready]");
  if (!broken) {
    assert.equal(assets.length, 4);
    await wait("[data-bloom-duo=yes][data-vinyl-duo=yes]");
  }
  for (const [shop, at] of [
    ["bloom", 13.66],
    ["vinyl", 18.05],
  ]) {
    const sel = '[data-example="' + shop + '"] ';
    const lens = page.locator(sel + ".shop-lens");
    const shoot = async (name) => {
      if (!folder || broken) return;
      fs.mkdirSync(folder, { recursive: true });
      await page.screenshot({
        path: path.join(folder, shop + "-" + width + "-" + name + ".jpg"),
        quality: 96,
      });
    };
    if (!broken) {
      await seek(at - 0.94);
      await page.waitForTimeout(510);
      await shoot("entry");
    }
    await seek(at);
    await page.waitForTimeout(840);
    assert.equal(await page.locator(".walk").getAttribute("data-view"), shop);
    assert.equal(
      await page
        .locator(".paper-lights")
        .evaluate((e) => e.classList.contains("shop-still")),
      false,
    );
    assert.equal(await lens.isVisible(), !broken);
    if (broken) continue;
    await shoot("people");
    const rects = await page.evaluate((sel) => {
      const list = [sel + ".shop-optics", sel + ".advice", ".bh-score"].map((s) =>
        document.querySelector(s).getBoundingClientRect(),
      );
      const overlap = list.some((r, i) =>
        list
          .slice(i + 1)
          .some(
            (l) =>
              r.right > l.left &&
              l.right > r.left &&
              r.bottom > l.top &&
              l.bottom > r.top,
          ),
      );
      return {
        out: list.some(
          (r) => r.x < 0 || r.right > innerWidth || r.y < 0 || r.height < 43,
        ),
        overlap,
        width: document.documentElement.scrollWidth,
      };
    }, sel);
    assert.deepEqual(rects, { out: false, overlap: false, width });
    await page.evaluate(() => (actorMotion.length = 0));
    await page.waitForTimeout(690);
    const ticks = await page.evaluate(() => new Set(actorMotion).size);
    assert.ok(ticks >= 2, "Animation must continue at rest while muted");
    const show = page.locator(sel + ".shop-display");
    await show.click({timeout:3000});
    await page.waitForTimeout(1450);
    assert.equal(await show.getAttribute("aria-pressed"), "true");
    assert.equal(await lens.getAttribute("data-detail"), "display");
    await shoot("exhibit");
    await lens.click({ timeout: 3000 });
    await page.waitForTimeout(1400);
    assert.equal(await show.getAttribute("aria-pressed"), "false");
    assert.equal(await lens.getAttribute("data-detail"), "yes");
    await shoot("detail");
    await lens.click({ timeout: 3000 });
    await page.waitForTimeout(1320);
    assert.equal(await lens.getAttribute("data-detail"), "no");
    const choice =
      shop === "bloom"
        ? page.locator(sel + ".bouquet-ink")
        : page.locator(sel + "[role=group] button").nth(1);
    await choice.click({ timeout: 3000 });
    await page.waitForTimeout(1260);
    assert.equal(await choice.getAttribute("aria-pressed"), "true");
    assert.equal(await lens.getAttribute("data-detail"), "yes");
    await shoot("choice");
    console.log(shop, width, lang, ticks, "idle poses, portrait, display, main product, choice OK");
  }
  assert.deepEqual(issues, []);
  console.log("Passed", width, lang, broken ? "without layers" : "complete");
  await page.close();
}
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  try {
    await test(b, 390, "ja", false);
    await test(b, 1280, "en", false);
    if (!process.argv.includes("--live")) {
      await test(b, 320, "en", false);
      await test(b, 390, "ja", true);
    }
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
