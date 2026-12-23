// Exercise the public scene only. Monitor the uniforms actually sent to the GPU
// and the decoded Japanese dialogue sent to the same Web Audio context as rain.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const origin =
  process.argv[2] || process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";
function instrument() {
  const data = (window.clips = { events: [], play: [], pose: {} });
  document.addEventListener("bh-encounter", (e) => data.events.push(e.detail));
  const src = AudioBufferSourceNode.prototype,
    start = src.start;
  src.start = function (...args) {
    if (Math.abs(this.buffer?.duration - 20.78) < 0.075 && args.length === 3)
      data.play.push(Math.round(args[1] * 100) / 100);
    return start.apply(this, args);
  };
  const proto = WebGL2RenderingContext.prototype,
    names = new WeakMap();
  const lookup = proto.getUniformLocation;
  proto.getUniformLocation = function (program, name) {
    const id = lookup.call(this, program, name);
    if (
      id &&
      this.canvas.classList?.contains("paper-lights") &&
      [
        "pet",
        "beerTap",
        "cheers",
        "greet",
        "splashHit",
        "footTime",
        "lampX",
        "since",
        "guestTime",
      ].includes(name)
    )
      names.set(id, name);
    return id;
  };
  for (const method of ["uniform1f", "uniform3f"]) {
    const send = proto[method];
    proto[method] = function (id, ...args) {
      if (names.has(id)) data.pose[names.get(id)] = args.at(-1);
      return send.call(this, id, ...args);
    };
  }
}
async function inspect(b, touch) {
  const width = touch ? 390 : 1280,
    height = touch ? 844 : 800;
  const p = await b.newPage({
    viewport: { width, height },
    hasTouch: touch,
    isMobile: touch,
    deviceScaleFactor: touch ? 2 : 1,
  });
  const errors = [],
    voices = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(-450));
  });
  p.on("request", (r) => {
    if (r.url().endsWith("yokocho.mp3")) voices.push(r.url());
    if (!r.url().startsWith(origin) || r.method() !== "GET")
      errors.push(r.url());
  });
  await p.addInitScript(instrument);
  p.setDefaultTimeout(30000);
  const get = () => p.evaluate(() => clips);
  const seek = async (n) => {
    await p.evaluate((n) => {
      const anchor = document.querySelector(n < 0 ? ".flight" : ".walk");
      scrollTo({
        top:
          anchor.offsetTop +
          Math.abs(n) * document.querySelector(".vista").offsetHeight,
        behavior: "instant",
      });
    }, n);
    await p.waitForTimeout(320);
  };
  const action = async (name) => {
    const a = p.locator('.bh-invite[data-act="' + name + '"]');
    await a.waitFor({ state: "visible", timeout: 4000 });
    const r = await a.boundingBox();
    assert.ok(
      r.height >= 44 &&
        r.height < 60 &&
        r.x >= 0 &&
        r.x + r.width <= width &&
        r.y >= 0 &&
        r.y + r.height <= height,
      JSON.stringify(r),
    );
    return a;
  };
  const hit = (x, y) =>
    touch
      ? p.touchscreen.tap(x * width, y * height)
      : p.mouse.click(x * width, y * height);
  const expect = async (name, time = 0) => {
    await p.waitForFunction(([k, t]) => clips.pose[k] > t, [name, time], {
      timeout: 3550,
    });
  };
  try {
    await p.goto(origin + (touch ? "?lang=ja#walk" : "?lang=en#walk"), {
      timeout: 65000,
    });
    await p.waitForSelector(
      ".paper-lights[data-bar=ready][data-bartender=ready][data-kanpai=ready][data-amagasa=ready][data-neko=ready][data-hotaru=ready][data-kaede=ready]",
      { state: "attached" },
    );
    assert.equal(voices.length, 0);
    await p.locator(".bh-score").click();
    await p.waitForFunction(
      () =>
        document.body.dataset.sound === "on" &&
        performance
          .getEntriesByType("resource")
          .some((r) => r.name.endsWith("yokocho.mp3")),
    );
    await seek(-0.4);
    await seek(-1.42);
    await action("greet");
    if (!touch) await hit(0.53, 0.54);
    await expect("greet", 0.56);
    assert.equal(
      await p.locator(".bh-whisper").textContent(),
      touch ? "こんばんは。" : "Good evening.",
    );
    const step = (await get()).pose.footTime;
    await p.waitForTimeout(395);
    assert.ok(
      Math.abs((await get()).pose.footTime - step) < 0.035,
      "foot moved during bow",
    );
    await p.waitForFunction(() => clips.pose.greet > 2.23);
    assert.equal((await get()).events.filter((v) => v === "greet").length, 1);
    await seek(-2.8);
    await action("pet");
    // The cat projects lower in frame since the lens stays at eye level.
    await hit(touch ? .291 : .406, .686);
    await expect("pet");
    await seek(-3.39);
    const water = await action("splash");
    if (touch) await hit(0.5, 0.763);
    else await water.press("Enter");
    await expect("splashHit");
    await seek(-4.18);
    const lamp = await action("lamp");
    if (touch) await lamp.tap();
    // After the focus pull to the right-hand shop, the lantern is near
    // (600,280) at 1280x800. Exercise its mesh, not the shop window.
    else await hit(0.47, 0.35);
    await p.waitForFunction(
      () => Math.abs(clips.pose.lampX - 1.33) > 0.15,
      undefined,
      { timeout: 2200 },
    );
    await seek(-7.04);
    const toast = await action("cheers");
    assert.equal(
      await toast.textContent(),
      touch ? "一緒に乾杯" : "Join the toast",
    );
    await p.waitForFunction(() => clips.events.includes("talk0"), undefined, {
      timeout: 2500,
    });
    await p.waitForTimeout(627);
    assert.ok((await p.locator(".bh-line").textContent()).length > 2);
    await p.waitForTimeout(613);
    if (!touch) {
      await p.mouse.move(590, 398);
      await p.mouse.down();
      await p.mouse.move(634, 400);
      await p.mouse.up();
      assert.ok(!(await get()).events.includes("cheers"));
      await toast.press("Space");
    } else await hit(0.5, 0.5);
    await expect("cheers", 0.12);
    await hit(0.5, 0.52);
    await expect("cheers", 0.8);
    assert.equal((await get()).events.filter((x) => x === "cheers").length, 1);
    assert.equal(
      await p.locator(".bh-whisper").textContent(),
      touch ? "乾杯！" : "Kanpai!",
    );
    await seek(-8.3);
    await p.waitForFunction(() => clips.events.includes("host"));
    await p.waitForFunction(() =>
      document
        .querySelector(".bh-line")
        .textContent.includes(
          document.documentElement.lang === "en" ? "Have a seat" : "お好きな",
        ),
    );
    await seek(-8.36);
    assert.equal((await get()).events.filter((v) => v === "host").length, 1);
    await seek(-10.06);
    await action("beerTap");
    await hit(0.475, 0.51);
    await expect("beerTap", 0.15);
    await seek(3.72);
    await expect("since", 0.1);
    await seek(6.97);
    await action("greet");
    await expect("greet", 0.59);
    const box = await p.locator(".bh-whisper").boundingBox();
    assert.ok(box && box.y < height * 0.26 && box.height < 60);
    assert.equal(
      await p.locator(".bh-whisper").textContent(),
      touch ? "おはようございます。" : "Good morning.",
    );
    await seek(8.19);
    await expect("since", 0.1);
    await seek(9.34);
    assert.equal(await p.locator(".bh-invite").isVisible(), false);
    const evidence = await get();
    for (const name of [
      "greet",
      "pet",
      "splash",
      "lamp",
      "cheers",
      "beerTap",
      "welcome",
      "morning",
      "coffee",
    ])
      assert.ok(evidence.events.includes(name), name);
    assert.equal(voices.length, 1);
    for (const offset of [0, 1, 2, 7, 8, 11].map(
      (i) => require("./speech-cues.json")[i][0] - 0.05,
    ))
      assert.ok(
        evidence.play.some((v) => Math.abs(v - offset) < 0.02),
        JSON.stringify(evidence.play),
      );
    await p.locator(".bh-score").click();
    await p.waitForFunction(() => document.body.dataset.sound !== "on");
    await seek(-7.04);
    await p.waitForTimeout(520);
    assert.equal((await get()).play.length, evidence.play.length);
    assert.deepEqual(errors, []);
    console.log("Encounters passed", width, JSON.stringify(evidence));
  } catch (e) {
    console.log(
      width,
      JSON.stringify(await get()),
      errors,
      await p.locator(".bh-invite").textContent(),
    );
    throw e;
  } finally {
    await p.close();
  }
}
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const touch of [true, false]) await inspect(b, touch);
  } finally {
    await b.close();
  }
})();
