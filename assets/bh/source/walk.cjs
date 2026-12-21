// Run with an optional isolated QA origin, never submit anything externally.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const origin =
  process.argv[2] || process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";
async function exercise(
  b,
  width,
  height,
  lang,
  reduced = false,
  blocked = false,
) {
  const errors = [];
  const mobile = width <= 720;
  const p = await b.newPage({
    viewport: { width, height },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  p.setDefaultTimeout(20000);
  p.on("pageerror", (err) => errors.push(err.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(-270));
  });
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  p.on("request", (r) => {
    if (!r.url().startsWith(origin) || r.method() !== "GET")
      errors.push(r.method() + " " + r.url());
  });
  // A late image load triggers the studio's layout refresh. Release a real
  // response while the first button-driven trip is underway.
  let release;
  if (blocked) {
    const gate = new Promise((resolve) => {
      release = resolve;
    });
    await p.route("**/torii.svg", async (r) => {
      await gate;
      await r.continue();
    });
  }
  if (blocked)
    await p.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (t, ...opts) {
        return t === "webgl2" ? null : orig.call(this, t, ...opts);
      };
    });
  try {
    const at = async (n) => {
      await p.evaluate((n) => {
        const el = document.querySelector(n < 0 ? ".flight" : ".walk");
        scrollTo({
          top:
            el.offsetTop +
            (n < 0 ? 0.583 - 5.65 * n : n) *
              document.querySelector(".vista").offsetHeight,
          behavior: "instant",
        });
      }, n);
      await p.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() =>
              requestAnimationFrame(() => requestAnimationFrame(r)),
            ),
          ),
      );
    };
    const button = (s) => p.locator(s);
    const tap = async (x, y) =>
      mobile
        ? p.touchscreen.tap(width * x, height * y)
        : p.mouse.click(width * x, height * y);
    const live = !reduced && height > 660;
    await p.goto(origin + "?lang=" + lang + "#walk", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await button(".rename").waitFor();
    // Independent imports can arrive in either order on a cold network.
    await button(".bh-score").waitFor();
    assert.equal(await button(".mini-cover strong").innerText(), "PROPAGANDA");
    assert.equal(await p.evaluate(() => document.body.dataset.sound), "off");
    if (live && !blocked) {
      await p.waitForSelector(
        ".paper-lights[data-bar=ready][data-hotaru=ready][data-kaede=ready]",
        { state: "attached", timeout: 45000 },
      );
      await at(-0.3);
      await tap(0.5, 0.46);
      await button(".vend-machine .drink").waitFor();
      assert.match(await button(".vend-machine small").innerText(), /¥/);
      await button(".vend-machine button").nth(3).click();
      await at(0.65);
    }
    await button(".rename").click();
    await button("#edit-name").fill("Moon 月");
    await button(".shop-edit input[type=file]").setInputFiles(
      require("node:path").resolve(__dirname, "../../../apple-touch-icon.png"),
    );
    await button(".logo-tools img").waitFor();
    await button(".shop-edit [value=apply]").click();
    await button(".mini-crest img").waitFor();
    assert.equal(await button(".mini-cover strong").innerText(), "Moon 月");
    await button(".swatch").nth(1).click();
    assert.equal(
      await button(".swatch").nth(1).getAttribute("aria-pressed"),
      "true",
    );
    await button(".times button").last().click();
    await button(".book").click();
    assert.match(await button(".book").innerText(), /21:00/);
    await button(".rename").click();
    await button("#edit-name").fill("Test");
    await p.keyboard.press("Escape");
    assert.equal(await button(".mini-cover strong").innerText(), "Moon 月");
    if (live) {
      // Keyboard cancellation must leave the user where they stopped.
      if (!blocked && !mobile) {
        await button(".walk-route button").nth(4).click();
        await p.waitForFunction(
          () =>
            document.querySelector(".walk").dataset.destination === "4" &&
            +document.querySelector(".passage").dataset.walk > 1.3,
        );
        await p.keyboard.press("Escape");
        const stop = await p.evaluate(() => scrollY);
        await p.evaluate(
          () =>
            new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(r)),
            ),
        );
        assert.equal(await p.evaluate(() => scrollY), stop);
        assert.equal(
          await p.locator(".walk").getAttribute("data-destination"),
          null,
        );
        await at(0.65);
      }
      const startAt = await p.evaluate(() => scrollY);
      await button(".walk-route button").nth(1).click();
      if (blocked) {
        await p.waitForFunction((y) => scrollY > y + 60, startAt);
        release();
      }
      await button(".stub").waitFor();
      await p.waitForFunction(
        () =>
          !document.querySelector(".walk").hasAttribute("data-destination") &&
          Math.abs(
            Number(document.querySelector(".passage").dataset.walk) - 4.96,
          ) < 0.01,
      );
      if (!blocked) {
        await at(4);
        await tap(0.5, 0.51);
        await p.waitForFunction(() =>
          document.querySelector("#menu-slip").textContent.includes("¥"),
        );
        await at(4.96);
        await tap(mobile ? 0.5 : 0.67, mobile ? 0.32 : 0.53);
        await p.waitForFunction(
          () => document.querySelector(".stub strong").textContent === "042",
        );
        assert.equal(await button(".stub strong").innerText(), "042");
        await button(".stub button").click();
      }
    }
    await button(".stub button").click();
    assert.equal(await button(".stub strong").innerText(), "042");
    if (live) {
      await button(".walk-route button").nth(2).click();
      await button(".member").waitFor();
    }
    if (live && !blocked) await tap(mobile ? 0.5 : 0.68, mobile ? 0.29 : 0.48);
    else await button(".member button").click();
    await p.waitForFunction(
      () => document.querySelectorAll(".stamps svg").length === 4,
    );
    await button(".member button").click();
    assert.equal(await button(".stamps svg").count(), 5);
    await button(".member button").click();
    assert.equal(await button(".stamps svg").count(), 0);
    if (live) await button(".walk-route button").nth(3).click();
    await button('[data-example="bloom"] [role=group] button').nth(1).click();
    await button(".hold").click();
    assert.match(await button(".hold").innerText(), /15:00/);
    await button(".hold").click();
    if (live) await button(".walk-route button").nth(4).click();
    await button('[data-example="vinyl"] [role=group] button').last().click();
    await button(".spin").click();
    await p.waitForFunction(
      () =>
        document.body.dataset.sound === "on" &&
        document.body.dataset.track === "2",
    );
    await button(".spin").click();
    await p.waitForFunction(() => document.body.dataset.sound === "off");
    if (live) {
      for (const step of [
        24.75, 22.94, 21.28, 20.4, 19.45, 18.05, 16.65, 15.06, 13.66, 12.26,
        11.4, 10.7, 9.34, 7.91, 7, 6.26, 4.96, 3.53, 2.77, 1.94, 0.65,
      ]) {
        await at(step);
        const state = await p.evaluate(() => {
          const rect = document
            .querySelector(".paper-lights")
            .getBoundingClientRect();
          return [
            document.querySelector(".walk").dataset.view,
            Math.round(rect.top),
            document.documentElement.scrollWidth,
          ];
        });
        assert.ok(Math.abs(state[1]) < 3, JSON.stringify(state));
        assert.equal(state[2], width);
      }
      assert.equal(await button(".mini-cover strong").innerText(), "Moon 月");
      assert.match(await button(".book").innerText(), /21:00/);
      await button(".walk-route button").nth(1).click();
      await button(".stub").waitFor();
      assert.equal(await button(".stub strong").innerText(), "042");
    }
    await p.evaluate(() =>
      document.querySelector("[data-lang-toggle]").click(),
    );
    await p.waitForFunction(
      (lang) => document.documentElement.lang !== lang,
      lang,
    );
    await p.waitForFunction(
      (en) =>
        document
          .querySelector(".rename")
          .textContent.includes(en ? "Name" : "店名"),
      lang !== "en",
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    if (live && !blocked) {
      await p.waitForSelector(
        ".paper-lights[data-rail=ready][data-bloom=ready][data-vinyl=ready][data-kissaten=ready]",
        { state: "attached" },
      );
    }
    await p.evaluate(() =>
      scrollTo({
        top: document.getElementById("product").offsetTop,
        behavior: "instant",
      }),
    );
    const dealer = button("#handset-demo .hs-dealers button"),
      send = button("#handset-demo .send");
    await dealer.first().click();
    const preview = async (units, yen, code, subtotal) => {
      await send.click();
      const text = await button(".hs-stub").innerText();
      assert.ok(text.includes(code) && text.includes(subtotal), text);
      assert.match(
        await button(".hs-total b").innerText(),
        new RegExp("^" + units + "\\D"),
      );
      assert.equal(
        await button(".hs-total [aria-live],.hs-total strong").textContent(),
        "¥" + yen,
      );
      await send.click();
    };
    await preview(26, "6,100", "1024", "¥5,600");
    await button(".hs-unit button").last().click();
    await dealer.last().click();
    await preview(14, "3,010", "1025", "¥2,550");
    await dealer.first().click();
    await preview(27, "6,350", "1024", "¥750");
    const close = async (t) =>
      p.evaluate((t) => {
        const end = document.querySelector("footer");
        scrollTo({ top: end.offsetTop + t * innerHeight, behavior: "instant" });
        return new Promise((r) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() =>
              r([
                ...["--distance", "--write", "--ask"].map(
                  (k) =>
                    +document
                      .querySelector(".final-reel")
                      .style.getPropertyValue(k),
                ),
                document.documentElement.scrollWidth,
              ]),
            ),
          ),
        );
      }, t);
    const zoom = await close(0),
      final = await close(1.09);
    if (live) assert.ok(zoom[0] > 2 && zoom[1] === 0, JSON.stringify(zoom));
    assert.ok(
      final[0] === 1 && final[1] === 1 && final[2] > 0.99 && final[3] === width,
      JSON.stringify(final),
    );
    assert.deepEqual(errors, []);
    console.log("OK", width, height, lang, { reduced, blocked });
  } catch (e) {
    console.error(width, errors);
    throw e;
  } finally {
    release?.();
    await p.close();
  }
}
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    await exercise(b, 390, 844, "ja");
    await exercise(b, 1280, 800, "en");
    await exercise(b, 360, 760, "en", true);
    await exercise(b, 320, 640, "ja");
    await exercise(b, 390, 844, "en", false, true);
  } finally {
    await b.close();
  }
})();
