// End-to-end checks for the lantern entrance. Use the same origin as alley.cjs.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";
// A late layout sheet must not hide the first image behind a blank frame.
async function earlyPaint(b) {
  const p = await b.newPage({ viewport: { width: 375, height: 812 } });
  let resume;
  const paused = new Promise((r) => (resume = r));
  await p.route("**/studio-entry.css", async (route) => {
    await paused;
    await route.continue().catch(() => {});
  });
  try {
    await p.goto(origin + "?lang=en", { waitUntil: "commit", timeout: 35000 });
    await p.waitForFunction(
      () => {
        const node = document.querySelector("#andon[lang=en] .andon-paper");
        return (
          node &&
          node.getBoundingClientRect().height > 0 &&
          performance.getEntriesByName("first-contentful-paint").length &&
          getComputedStyle(node).backgroundImage.includes("data:image/webp;base64,")
        );
      },
      null,
      { timeout: 8500 },
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.dataset.dusk),
      "waiting",
    );
    console.log(
      "Andon before page styles",
      await p.evaluate(() =>
        Math.round(
          performance.getEntriesByName("first-contentful-paint")[0].startTime,
        ),
      ),
      "ms",
    );
    resume();
    await p.waitForLoadState("domcontentloaded");
  } finally {
    resume();
    await p.close();
  }
}
// The studio entry script and UI can arrive after a user has already
// skipped the static lantern. Street rendering must start without a scroll.
async function lateCode(b) {
  const page = await b.newPage({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
  });
  let release;
  const gate = new Promise((ok) => { release = ok; });
  try {
    await page.route(/\/(?:andon|runtime\/ui)\.js$/, async (route) => {
      await gate;
      await route.continue().catch(() => {});
    });
    await page.goto(origin + "?lang=ja", {waitUntil:"commit"});
    await page.locator(".andon-pass").tap();
    assert.equal(await page.evaluate(() => document.documentElement.dataset.dusk), undefined);
    release();
    await page.waitForSelector(".paper-lights.painted", { state: "attached", timeout: 80000 });
    assert.equal(await page.evaluate(() => scrollY), 0);
    console.log("Street prepared after early skip with deferred UI and no scrolling");
  } finally {
    release();
    await page.close();
  }
}
async function run(b, width, height, mode, lang = "ja") {
  const mobile = width < 741;
  const p = await b.newPage({
    viewport: { width, height },
    hasTouch: mobile,
    isMobile: mobile,
    reducedMotion: mode === "reduce" ? "reduce" : "no-preference",
  });
  const errors = [],
    requests = [];
  p.setDefaultTimeout(20000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("request", (r) => requests.push(r.url()));
  await p.addInitScript((mode) => {
    if (mode === "disabled") localStorage.setItem("bh-motion", "off");
    if (mode === "still") window.DecompressionStream = undefined;
    window.firstLight = { events: [], milestones: [] };
    for (const name of ["tether", "bh:foyer", "bh:prepared", "bh:reveal", "bh:opened", "bh:still"]) {
      document.addEventListener(name, () => firstLight.events.push(name), {
        once: true,
        capture: true,
      });
    }
    const observer = new MutationObserver((list) => {
      for (const entry of list) {
        const node = entry.target;
        if (node.matches?.(".andon-meter"))
          firstLight.milestones.push(+node.ariaValueNow);
        if (node.id === "andon" && node.open) firstLight.seen = true;
      }
    });
    observer.observe(document, {
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-valuenow", "open"],
    });
  }, mode);
  let release;
  const wait = new Promise((resolve) => {
    release = resolve;
  });
  const hold = ["complete", "skip", "escape", "timeout", "change"].includes(
    mode,
  );
  if (hold)
    await p.route("**/wagasa.bin", async (route) => {
      await wait;
      if (!p.isClosed()) await route.continue().catch(() => {});
    });
  try {
    await p.goto(origin + "?lang=" + lang + (mode === "direct" ? "#top" : ""), {
      waitUntil: "domcontentloaded",
    });
    const modal = p.locator("#andon[open]");
    if (hold) {
      await modal.waitFor();
      await p.waitForFunction(
        () => Number(document.querySelector(".andon-meter")?.ariaValueNow) > 0,
      );
      assert.equal(await modal.getAttribute("lang"), lang);
      const label = await p.locator(".andon-pass").textContent();
      assert.equal(label.trim(), lang === "ja" ? "スキップ" : "Skip");
      const layout = await p.evaluate(() => {
        const q = (s) => document.querySelector(s).getBoundingClientRect();
        const body = q("#andon");
        const hook = q(".andon-paper"),
          base = q(".andon-base");
        return (
          body.width === innerWidth &&
          hook.bottom < base.top + 5 &&
          q(".andon-pass").height >= 44 &&
          document.documentElement.scrollWidth === innerWidth
        );
      });
      assert(layout, "The moving lamp must clear the status rail at " + width);
      if (mode === "complete") {
        await p.waitForFunction(
          () => document.querySelector(".andon-meter")?.ariaValueNow === "70",
        );
        await p.waitForTimeout(460);
        assert.equal(await p.locator(".andon-count span").textContent(), "70");
        if (mobile) await p.locator(".andon-paper").tap({ force: true });
        else await p.mouse.move(width / 2, height * 0.42);
        assert(
          await p
            .locator(".andon-paper")
            .evaluate((n) => n.getAnimations().length > 0),
        );
        release();
      } else if (mode === "skip") await p.locator(".andon-pass").tap();
      else if (mode === "escape") await p.keyboard.press("Escape");
      else if (mode === "change")
        await p.emulateMedia({ reducedMotion: "reduce" });
    }
    await p.locator("#andon").waitFor({ state: "detached" });
    const r = await p.evaluate(() => ({
      ...firstLight,
      flag: document.documentElement.dataset.dusk,
    }));
    assert.equal(r.flag, undefined);
    if (hold && mode !== "complete") assert(!r.events.includes("bh:prepared"));
    assert(r.milestones.every((n, i, a) => n <= 100 && (!i || n >= a[i - 1])));
    if (mode === "complete") {
      assert(r.events.includes("tether") && r.events.includes("bh:foyer"));
      // Only start the 3D street when both independent entry jobs finished.
      assert.deepEqual(r.events.slice(-3), ["bh:prepared", "bh:reveal", "bh:opened"]);
      assert.equal(r.milestones.at(-1), 100);
      assert.equal(
        requests.filter((s) => s.endsWith("/chouchin.webp")).length,
        1,
      );
      assert.equal(requests.filter((s) => s.endsWith("/wagasa.bin")).length, 1);
      await p.waitForSelector(".hero.live-plaza");
      await p.click(".lang");
      assert.equal(
        await p.locator("html").getAttribute("lang"),
        lang === "ja" ? "en" : "ja",
      );
      await p.goto(origin + "?lang=" + lang, { waitUntil: "domcontentloaded" });
      await p.locator("#andon").waitFor({ state: "detached" });
      assert(!(await p.evaluate(() => firstLight.seen)));
    } else if (["reduce", "direct", "disabled"].includes(mode)) {
      assert(!r.seen);
      assert(!requests.some((s) => s.endsWith("/chouchin.webp")));
    } else if (mode === "still") assert(r.events.includes("bh:still"));
    else assert(!r.milestones.includes(100));
    assert.deepEqual(errors, []);
    console.log("Andon", width, height, lang, mode, r.milestones.join("/"));
  } finally {
    release();
    await p.close();
  }
}
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  try {
    await earlyPaint(b);
    for (const settings of [
      [375, 812, "complete"],
      [1280, 800, "complete", "en"],
      [320, 690, "skip", "en"],
      [844, 390, "escape"],
      [390, 844, "change"],
      [390, 844, "reduce"],
      [768, 1024, "disabled"],
      [375, 740, "direct"],
      [375, 812, "still"],
      [390, 844, "timeout"],
    ])
      await run(b, ...settings);
    await lateCode(b);
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
