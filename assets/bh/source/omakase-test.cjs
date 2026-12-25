// Serve the test build at BH_TEST_ORIGIN. The five guest picks are fictional.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  try {
    for (const [width, height, lang] of [
      [320, 680, "en"],
      [390, 844, "ja"],
      [1120, 790, "en"],
    ]) {
      const mobile = width < 721;
      const page = await b.newPage({
        viewport: { width, height },
        isMobile: mobile,
        hasTouch: mobile,
        reducedMotion: "reduce",
      });
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      await page.addInitScript(() => {
        window.guestPicks = [];
        window.voiceCues = [];
        const start = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function (...args) {
          if (
            args.length === 3 &&
            args[2] >= 2.5 &&
            args[2] < 3.3 &&
            this.buffer?.duration > 16 &&
            this.buffer.duration < 19
          )
            window.voiceCues.push(Math.round(args[1] * 100));
          return start.apply(this, args);
        };
        document.addEventListener("bh-encounter", (e) => {
          if (typeof e.detail === "string" && e.detail.startsWith("regular-"))
            window.guestPicks.push(e.detail);
        });
      });
      await page.goto(origin + "?lang=" + lang + "#walk", {
        waitUntil: "domcontentloaded",
      });
      await page.waitForSelector(".advice");
      await page.waitForSelector(".bh-score");
      const q = (s) => page.locator(s);
      const click = async (s) => q(s).click();
      if (width === 390) {
        const ready = page.waitForResponse((r) =>
          r.url().endsWith("/okyaku.mp3"),
        );
        await click(".bh-score");
        await (await ready).finished();
        await page.waitForFunction(() => document.body.dataset.sound === "on");
      }
      await q(".vend-machine button").nth(2).click();
      assert.match(await q(".vend-machine small").innerText(), /¥160/);
      await click(".drink");
      assert.equal(await q(".drink").count(), 0);
      assert.equal(await q(".vend-machine").getAttribute("data-picked"), "0");
      const stores = ["bar", "hotaru", "kaede", "bloom", "vinyl"];
      for (const shop of stores) {
        const sel = '[data-example="' + shop + '"] ';
        await click(sel + ".advice");
        const opens = q(sel + ".friend[open]");
        await opens.waitFor();
        if (width === 390)
          await page.waitForFunction(
            (n) => window.voiceCues.length >= n,
            stores.indexOf(shop) + 1,
          );
        assert(await opens.evaluate((d) => d.scrollWidth <= d.clientWidth));
        assert.equal(await opens.locator(".guest-print").count(), 1);
        await opens
          .locator("img")
          .evaluateAll((photos) =>
            Promise.all(photos.map((img) => img.decode())),
          );
        await click(sel + ".use-pick");
        if (shop === "bar") {
          assert.match(await q(".first-round").innerText(), /2/);
          await click(".book");
          assert.match(await q(".book").innerText(), /19:30/);
          await click(".first-round");
        }
        if (shop === "hotaru") {
          assert.match(await q(".show-dishes").innerText(), /1,100/);
          await click(".show-dishes");
          const items = q(".meal-list button");
          assert.equal(await items.count(), 10);
          const bowls = q(".shoku-image img");
          assert.equal(await bowls.count(), 4);
          await bowls.evaluateAll((images) =>
            Promise.all(images.map((img) => img.decode())),
          );
          await q(".firmness button").nth(2).click();
          await items.nth(2).click();
          await items.nth(6).click();
          assert.equal(await q('.meal-list [aria-pressed="true"]').count(), 3);
          assert.match(await q(".meal-total").innerText(), /1,900/);
          assert(
            await q(".kippu").evaluate((d) => d.scrollWidth <= d.clientWidth),
          );
          await click(".meal-total");
          await click(".stub button");
          assert.equal(await q(".stub strong").innerText(), "042");
          assert.match(
            await q(".stub b").innerText(),
            lang === "ja" ? /かため/ : /Firm/,
          );
          assert.equal(await q(".shop-ticket .jacket").count(), 3);
        }
        if (shop === "kaede") assert.equal(await q(".stamps svg").count(), 4);
        if (shop === "bloom") {
          assert.equal(
            await q(".bouquet-ink").getAttribute("aria-pressed"),
            "true",
          );
          await click(".bouquet-ink");
          assert.equal(
            await q(".bouquet-ink").getAttribute("aria-pressed"),
            "false",
          );
        }
        if (shop === "vinyl")
          assert.equal(
            await q(sel + "[role=group] button")
              .first()
              .getAttribute("aria-pressed"),
            "true",
          );
      }
      assert.deepEqual(
        await page.evaluate(() => window.voiceCues),
        width === 390 ? [0, 347, 685, 997, 1352] : [],
      );
      assert.deepEqual(
        await page.evaluate(() => window.guestPicks),
        stores.map((s) => "regular-" + s),
      );
      await page.evaluate(() =>
        document.querySelector("[data-lang-toggle]").click(),
      );
      await page.waitForFunction(
        (t) => document.documentElement.lang !== t,
        lang,
      );
      assert.match(await q(".show-dishes").innerText(), /1,900/);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      assert.deepEqual(errors, []);
      console.log(
        width,
        lang,
        "five local picks, broth + sides, price, queue & language passed",
      );
      await page.close();
    }
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
