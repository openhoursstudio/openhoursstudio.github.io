// End-to-end preview check. All inputs are local demo interactions.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const origin =
  process.argv[2] || process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";
async function journey(b, width, height) {
  const touch = width < 700;
  const p = await b.newPage({
    viewport: { width, height },
    isMobile: touch,
    hasTouch: touch,
    deviceScaleFactor: 1,
  });
  p.setDefaultTimeout(40000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(-440));
  });
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + r.url());
  });
  p.on("request", (r) => {
    if (r.method() !== "GET" || !r.url().startsWith(origin))
      errors.push(r.method() + r.url().slice(0, 100));
  });
  await p.addInitScript(() => {
    window.cues = { hits: 0, car: 0, slide: [], audio: 0 };
    const cue = window.cues;
    // Observe what the canvas actually paints on both sides of release.
    const draw = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (image, ...args) {
      if (this.canvas.id === "thread" && image?.id === "crane") {
        const pose = this.getTransform();
        cue.bird = { x: pose.e, y: pose.f, width: args[2], at: scrollY };
      }
      return draw.call(this, image, ...args);
    };
    document.addEventListener("canopy-hit", () => cue.hits++);
    document.addEventListener("slider", (e) => cue.slide.push(e.detail.slide));
    document.addEventListener("car-pass", () => cue.car++);
    const Audio = window.AudioContext;
    window.AudioContext = class extends Audio {
      constructor(...args) {
        super(...args);
        cue.audio++;
        window.soundContext = this;
      }
    };
  });
  await p.goto(origin + (touch ? "?lang=ja" : "?lang=en"), { timeout: 65000 });
  await p.waitForSelector(".hero.live-plaza");
  await p.waitForSelector(".bh-score");
  assert.equal(await p.evaluate(() => cues.audio), 0);
  await p.locator(".bh-score").click();
  await p.waitForFunction(
    () => document.body.dataset.sound === "on" && cues.hits > 1,
  );
  const seek = async (selector, n) => {
    await p.evaluate(
      ([s, v]) =>
        scrollTo({
          top:
            document.querySelector(s).offsetTop +
            v * document.querySelector(".vista").offsetHeight,
          behavior: "instant",
        }),
      [selector, n],
    );
    await p.waitForTimeout(186);
  };
  const moving = async (name) => {
    const clip = {
      x: Math.floor(width * 0.45),
      y: Math.floor(height * 0.14),
      width: Math.floor(width * 0.44),
      height: Math.floor(height * 0.48),
    };
    const a = await p.screenshot({ clip });
    await p.waitForTimeout(510);
    assert.ok(
      !a.equals(await p.screenshot({ clip })),
      name + " should move between frames",
    );
  };
  await seek(".journey", 1.14);
  await moving("Wagasa");
  const sample = async (position) => {
    await seek(".flight", position);
    // A cold WebGL setup can span several frames on emulated devices.
    // Wait for the renderer to consume the exact native scroll sample.
    await p.waitForFunction(
      (v) => {
        const expected =
          document.querySelector(".flight").offsetTop +
          v * document.querySelector(".vista").offsetHeight;
        return (
          Math.abs(scrollY - expected) < 1 &&
          (v < 0
            ? cues.bird?.at === scrollY &&
              document.querySelector("#crane").style.opacity === "0"
            : document.querySelector("#crane").style.opacity === "")
        );
      },
      position,
      { timeout: 5500 },
    );
    return p.evaluate(() => ({
      ...cues.bird,
      visible: getComputedStyle(document.querySelector("#crane")).opacity,
    }));
  };
  const pin = await sample(-1.58),
    lift = await sample(-1.04),
    wide = await sample(-0.3);
  assert.ok(
    pin.width > 12 && lift.width > pin.width && wide.width > lift.width,
    JSON.stringify({ pin, lift, wide }),
  );
  assert.equal(pin.visible, "0");
  assert.equal((await sample(0.01)).visible, "1");
  const backwards = await sample(-1.04);
  assert.ok(
    Math.hypot(lift.x - backwards.x, lift.y - backwards.y) < 0.5,
    "release route changed on reversal",
  );
  await seek(".flight", 3.17);
  await p.waitForSelector(".paper-lights[data-bar=ready][data-rail=ready]", {
    state: "attached",
  });
  await moving("Street rain");
  for (const t of [0.888, 0.9, 0.915, 0.931, 0.951])
    await seek(".flight", 0.583 + 5.65 * t);
  const samples = await p.evaluate(() => cues.slide);
  assert.ok(
    samples.some((x) => x === 1) && samples.some((x) => x > 0 && x < 1),
    JSON.stringify(samples),
  );
  await seek(".flight", 0.583 + 5.65 * 1.12);
  await p.waitForFunction(() => cues.car > 0, {}, { timeout: 13000 });
  await seek("#product", 0.2);
  await p.waitForSelector(".hs-mesh[data-chassis=blender]");
  await seek("#walk", 4.96);
  await p.waitForSelector(
    ".paper-lights[data-hotaru=ready][data-kissaten=ready]",
    { state: "attached" },
  );
  await moving("Ramen steam");
  await seek("#walk", 22.94);
  assert.equal(await p.locator(".walk").getAttribute("data-view"), "kissaten");
  await moving("Coffee steam");
  await seek("#work", 0);
  await p.locator(".desk-tools [href='#archive']").click();
  await p.waitForFunction(
    () => document.querySelector(".desk-tools").dataset.on === "#archive",
  );
  await p.locator(".bh-score").click();
  await p.waitForFunction(() => window.soundContext.state === "suspended");
  await p.evaluate(() =>
    scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await p.waitForTimeout(300);
  await p.evaluate(() => {
    window.path = [];
    const read = () => {
      path.push([performance.now(), scrollY]);
      if (scrollY > 0) requestAnimationFrame(read);
    };
    document
      .querySelector(".foot a:last-child")
      .addEventListener("click", read, { once: true });
  });
  await p.locator(".foot a:last-child").click();
  await p.waitForFunction(() => scrollY <= 1);
  const result = await p.evaluate(() => ({
    samples: path.length,
    first: path[0][1],
    middle: path[Math.floor(path.length / 2)][1],
    width: document.documentElement.scrollWidth,
    audio: cues.audio,
    car: cues.car,
    hits: cues.hits,
  }));
  assert.equal(result.width, width);
  assert.ok(
    result.samples > 5 && result.middle / result.first < 0.4,
    JSON.stringify(result),
  );
  assert.deepEqual(errors, []);
  console.log(width, JSON.stringify(result));
  await p.close();
}
(async () => {
  let b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    await journey(b, 390, 844);
    await journey(b, 1360, 820);
  } finally {
    await b.close();
  }
})();
