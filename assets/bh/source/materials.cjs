// Profile the actual shop canvas. Run with an optional isolated preview URL.
// Browser emulation checks workload and fallbacks, not handset FPS.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const origin =
  process.argv[2] || process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";
const district = ["uwakai", "nokiba", "neko", "amagasa", "kanpai", "bartender"];
const visitors = ["message", "call"];
const additions = [
  "roji",
  "spill",
  "bounce",
  "sumi",
  "counter-study",
  "hotaru-set",
  "kaede-set",
  "chef",
  "kissaten",
];
const shots = [
  ["lane", 2.69],
  ["bar", 0.65],
  ["hotaru", 4.96],
  ["kaede", 9.34],
  ["bloom", 13.66],
  ["vinyl", 18.05],
  ["lane", 20.36],
  ["kissaten", 22.94],
];
async function pass(b, missing, noMaps = false) {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 3,
  });
  p.setDefaultTimeout(65000);
  const errors = [];
  const bytes = {};
  p.on("pageerror", (err) => errors.push(err.message));
  p.on("console", (m) => {
    if (m.type() === "error" || /X4000|potentially uninitialized variable/i.test(m.text())) errors.push(m.text().slice(-300));
  });
  p.on("request", (req) => {
    if (req.method() !== "GET" || !req.url().startsWith(origin))
      errors.push(req.url());
  });
  if (noMaps) {
    await p.route(
      /\/(complexions|tailoring|relief|mimic|message|call|counter-small|counter)\.webp$/,
      (r) =>
        r.fulfill({
          status: 200,
          contentType: "image/webp",
          body: Buffer.from("truncated"),
        }),
    );
  }
  if (missing)
    await p.route("**/*.bin", (r) =>
      [...district, ...visitors, ...additions.slice(0, -1)].some((name) =>
        r
          .request()
          .url()
          .endsWith("/" + name + ".bin"),
      )
        ? r.fulfill({ status: 200, body: Buffer.from("truncated") })
        : r.continue(),
    );
  await p.addInitScript(() => {
    window.work = { draws: 0, triangles: 0 };
    const proto = WebGL2RenderingContext.prototype;
    for (const key of [
      "drawArrays",
      "drawElements",
      "drawArraysInstanced",
      "drawElementsInstanced",
    ]) {
      const fn = proto[key];
      proto[key] = function (...args) {
        if (this.canvas.classList?.contains("paper-lights")) {
          work.draws++;
          if (args[0] === this.TRIANGLES)
            work.triangles +=
              (args[key.includes("Elements") ? 1 : 2] *
                (key.endsWith("Instanced") ? args.at(-1) : 1)) /
              3;
        }
        return fn.apply(this, args);
      };
    }
  });
  await p.goto(origin + "?lang=ja#walk", { waitUntil: "domcontentloaded" });
  const ready =
    ".paper-lights[data-bar=ready][data-hotaru=ready][data-kaede=ready]";
  await p.waitForSelector(ready, { state: "attached" });
  await p.evaluate(() =>
    scrollTo({
      top: document.querySelector(".walk").offsetTop + 5 * innerHeight,
      behavior: "instant",
    }),
  );
  await p.waitForSelector(
    ready + "[data-bloom=ready][data-vinyl=ready][data-kissaten=ready]",
    { state: "attached" },
  );
  const expected = missing ? "base" : noMaps ? "tinted" : "ready";
  await p.waitForSelector(
    ready +
      visitors.map((name) => "[data-" + name + "=" + expected + "]").join(""),
    { state: "attached" },
  );
  if (!missing) {
    const sizes = await p.evaluate(
      (names) =>
        names.flatMap((name) =>
          ["bin", "webp"].map((ext) => {
            const hits = performance
              .getEntriesByType("resource")
              .filter((r) => r.name.endsWith("/" + name + "." + ext));
            if (hits.length !== 1)
              throw Error("unexpected requests " + name + "." + ext);
            return hits[0].decodedBodySize;
          }),
        ),
      visitors,
    );
    assert.ok(sizes.reduce((a, b) => a + b, 0) < 625000);
    if (noMaps) assert.equal(sizes[1] + sizes[3], 18);
    console.log("Visitor bytes", sizes, expected);
  }
  for (const [name, at] of shots) {
    const metrics = await p.evaluate(async (at) => {
      const h = document.querySelector(".vista").offsetHeight,
        walk = document.querySelector(".walk");
      const seek = (u) =>
        scrollTo({ top: walk.offsetTop + h * u, behavior: "instant" });
      const raf = () => new Promise((r) => requestAnimationFrame(r));
      const el = document.querySelector(".paper-lights");
      seek(at - 0.024);
      for (let i = 0; i < 6; i++) await raf();
      // Prime the scroll event before resetting. A trailing rAF after
      // twelve measured intervals could count a thirteenth ambient draw.
      seek(at);
      await raf();
      const intervals = 12;
      work.draws = work.triangles = 0;
      for (let i = 1; i <= intervals; i++) {
        seek(at + i * 0.005);
        await raf();
      }
      return {
        scene: walk.dataset.view,
        pixels: el.width * el.height,
        quality: el.dataset.quality,
        missing: el.classList.contains("shop-still"),
        draws: Math.round((10 * work.draws) / intervals) / 10,
        triangles: Math.round(work.triangles / intervals),
      };
    }, at);
    assert.equal(metrics.scene, name);
    assert.equal(metrics.missing, false);
    assert.ok(metrics.pixels <= 810000);
    assert.ok(metrics.draws > 0 && metrics.draws < 33, JSON.stringify(metrics));
    assert.ok(
      metrics.triangles > 0 && metrics.triangles < 125000,
      JSON.stringify(metrics),
    );
    console.log(at, JSON.stringify(metrics));
  }
  assert.equal(
    await p.locator(".paper-lights").getAttribute("data-bounce"),
    missing ? "base" : "baked",
  );
  for (const kit of district) {
    assert.equal(
      await p.locator(".paper-lights").getAttribute("data-" + kit),
      missing ? "base" : "ready",
      kit,
    );
  }
  if (!missing) {
    assert.equal(
      await p.locator(".paper-lights").getAttribute("data-craft"),
      "ready",
    );
    for (const name of [...additions, ...district]) {
      bytes[name] = await p.evaluate(
        (n) =>
          performance
            .getEntriesByType("resource")
            .find((o) => o.name.endsWith("/" + n + ".bin"))?.decodedBodySize,
        name,
      );
      assert.ok(bytes[name] > 1000, name);
    }
    assert.ok(
      bytes.chef < 245000 &&
        additions.reduce((sum, key) => sum + bytes[key], 0) - bytes.chef <
          1300000,
      JSON.stringify(bytes),
    );
    assert.ok(
      district.slice(0, 3).reduce((sum, key) => sum + bytes[key], 0) < 104000 &&
        bytes.amagasa < 122000 &&
        bytes.kanpai < 310000 &&
        bytes.bartender < 161000 &&
        bytes.bartender + bytes.chef + bytes.amagasa + bytes.kanpai < 830000,
      JSON.stringify(bytes),
    );
    console.log("Packed assets", JSON.stringify(bytes));
  }
  if (!missing) {
    const surfaces = await p.evaluate(() =>
      ["urushi", "asphalt", "complexions", "tailoring", "relief", "mimic", "counter-small"].map(
        (n) => {
          const hits = performance
            .getEntriesByType("resource")
            .filter((o) => o.name.endsWith("/" + n + ".webp"));
          if (hits.length !== 1)
            throw new Error(n + " fetched " + hits.length + " times");
          return hits[0].decodedBodySize;
        },
      ),
    );
    if (noMaps) assert.deepEqual(surfaces.slice(2), [9, 9, 9, 9, 9]);
    else
      assert.ok(
        surfaces[2] > 100000 &&
          surfaces[3] > 30000 &&
          surfaces[4] > 20000 &&
          surfaces[5] > 4000 && surfaces[6] > 50000 && surfaces[6] < 115000,
        JSON.stringify(surfaces),
      );
    assert.ok(
      surfaces.every((n) => n > 0) &&
        surfaces[0] + surfaces[1] < 500000 &&
        surfaces[2] + surfaces[3] < 160000 &&
        surfaces[4] + surfaces[5] < 38000,
      JSON.stringify(surfaces),
    );
  }
  assert.deepEqual(errors, []);
  await p.close();
  console.log(
    missing
      ? "Fallback passed"
      : noMaps
        ? "Actors without images passed"
        : "Full materials passed",
  );
}
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    await pass(b, false);
    if (!process.argv[2]) {
      await pass(b, true);
      await pass(b, false, true);
    }
  } finally {
    await b.close();
  }
})();
