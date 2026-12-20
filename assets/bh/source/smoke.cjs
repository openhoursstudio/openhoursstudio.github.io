const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const origin = "http://127.0.0.1:8117/";
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const errors = [];
    for (const [width, height] of [
      [390, 844],
      [1440, 900],
      [320, 700],
      [768, 1024],
      [1024, 768],
    ]) {
      const p = await b.newPage({
        viewport: { width, height },
        locale: "en-US",
      });
      p.setDefaultTimeout(9000);
      p.on("pageerror", (err) => errors.push(err.message));
      p.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      p.on("request", (r) => {
        if (!r.url().startsWith(origin) || r.method() !== "GET")
          errors.push(r.method() + " " + r.url().slice(0, 100));
      });
      const check = async (lang) => {
        const layout = await p.evaluate(() => [
          document.documentElement.lang,
          document.documentElement.scrollWidth,
        ]);
        assert.deepEqual(layout, [lang, width]);
      };
      await p.goto(origin, { timeout: 30000 });
      await p.waitForSelector(".dot span");
      await p.evaluate(() => document.fonts.ready);
      await check("ja");
      assert.equal(
        await p
          .locator(".intro h1")
          .evaluate((n) => getComputedStyle(n).animationName),
        "rise",
      );
      assert.ok(
        (
          await p
            .locator(".city")
            .first()
            .evaluate((n) => getComputedStyle(n).backgroundImage)
        ).includes(width <= 720 ? "gate-mobile.webp" : "gate.webp"),
      );
      if (width < 941) {
        const menu = p.locator(".burger");
        const path = menu.locator("path").first();
        const closed = await path.getAttribute("d");
        await menu.click();
        await p.locator("nav.open").waitFor();
        await p.waitForFunction(
          (d) => document.querySelector(".burger path").getAttribute("d") !== d,
          closed,
        );
        await p.keyboard.press("Escape");
        assert.equal(await menu.getAttribute("aria-expanded"), "false");
      }
      await p.locator(".lang").click();
      await check("en");
      await p.locator(".motion").click();
      assert.equal(
        await p.locator("body").evaluate((n) => n.classList.contains("play")),
        false,
      );
      await p.locator(".motion").click();
      await p.evaluate(() =>
        window.scrollTo(
          0,
          document.querySelector(".feature").offsetTop + innerHeight,
        ),
      );
      await p.waitForFunction(
        () =>
          Number(getComputedStyle(document.querySelector(".receipt")).opacity) >
          0.9,
      );
      await p.evaluate(() => scrollTo(0, document.body.scrollHeight));
      await p.locator("#eclipse canvas").waitFor();
      await p.goto(origin + "products/orders/", { timeout: 30000 });
      await p.waitForSelector(".ui-sep");
      await check("en");
      await p.locator(".intro .action").click();
      await p.locator("[data-beam]").waitFor();
      const step = p.locator(".stepper button");
      const amount = p.locator('.amount [aria-live="polite"]');
      assert.equal(await amount.textContent(), "¥6,100");
      await step.last().click();
      await p.waitForFunction(
        () =>
          parseFloat(
            document
              .querySelector(".progress div")
              .style.transform.split("(")[1],
          ) > 0.12,
      );
      assert.equal(await amount.textContent(), "¥6,350");
      await p.locator(".preview").click();
      await p.locator(".bars svg").first().waitFor();
      assert.match(await p.locator(".breakdown").innerText(), /24 \+ 3 = 27/);
      assert.equal(await amount.textContent(), "¥6,350");
      await p.locator(".lang").click();
      await p.getByText("卸の受注画面").waitFor();
      await check("ja");
      await p.locator(".preview").click();
      await step.first().click();
      assert.equal(await amount.textContent(), "¥6,100");
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.locator(".motion").waitFor({ state: "hidden" });
      await p.goto(origin);
      await p.waitForSelector(".dot span");
      assert.equal(
        await p
          .locator(".intro h1")
          .evaluate((n) => getComputedStyle(n).animationName),
        "none",
      );
      assert.equal(await p.locator("body.play").count(), 0);
      await p.close();
      console.log(width + " px passed");
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
