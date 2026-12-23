// Run against the local static site. Count work for the alley WebGL context
// only. rAF intervals in headless Chrome are diagnostic, not phone benchmarks.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";

const loadTimeout = Number(process.env.BH_LOAD_TIMEOUT_MS) || (/^https:/.test(origin) ? 60000 : 10000);

function probe() {
  const state = (window.alleyPerf = {
    cast: 0,
    draws: 0,
    triangles: 0,
    mirrors: 0,
  });
  const protoGL = WebGL2RenderingContext.prototype;
  const lookup = protoGL.getUniformLocation,
    send = protoGL.uniform1f;
  const names = new WeakMap();
  // Identify the two character programs by their pose uniforms. A recut
  // garment or a different hair LOD changes the index count, not the role.
  const cast = new WeakSet(), programs = new WeakMap();
  const use = protoGL.useProgram;
  protoGL.useProgram = function (program) {
    programs.set(this, program);
    return use.call(this, program);
  };
  state.clocks = { footTime: 0, railTime: 0, travel: 0 };
  protoGL.getUniformLocation = function (program, name) {
    const id = lookup.call(this, program, name);
    if (id && (name === "guestA" || name === "phonation")) cast.add(program);
    if (
      id &&
      Object.hasOwn(state.clocks, name) &&
      this.canvas.classList?.contains("paper-lights")
    )
      names.set(id, name);
    return id;
  };
  protoGL.uniform1f = function (id, value) {
    const name = names.get(id);
    if (name) state.clocks[name] = value;
    return send.call(this, id, value);
  };
  let active = null,
    last = null;
  for (const key of [
    "drawArrays",
    "drawElements",
    "drawArraysInstanced",
    "drawElementsInstanced",
    "bindFramebuffer",
  ]) {
    const proto = WebGL2RenderingContext.prototype;
    const original = proto[key];
    proto[key] = function (...args) {
      if (this.canvas.classList?.contains("paper-lights")) {
        if (key === "bindFramebuffer") {
          active = args[1];
        } else {
          // Count one complete display frame, including every mirror pass.
          // A slow context restore can fit a second ambient render into
          // scrub's three-rAF settling window. Never sum different frames.
          const sample = state.sample;
          if (sample) {
            sample.time ??= document.timeline.currentTime;
            if (sample.time === document.timeline.currentTime) {
              sample.draws++;
              if (active && active !== last) sample.mirrors++;
            }
          }
          // Allocating a new target can bind it several times without drawing.
          if (active && active !== last) {
            // In the bar, two captures start each render. A delayed scroll
            // can also include ambient renders between the 48 inputs.
            if (state.barFrames && state.mirrors % 2 === 0)
              state.barFrames.push(0);
            state.mirrors++;
          }
          last = active;
          if (key === "drawElementsInstanced" && args[1] === 11 * 7 * 6)
            state.atmosphere = args.at(-1);
          if (state.observe && !state.resumed)
            state.resumed = performance.now();
          state.draws++;
          if (
            key === "drawElements" &&
            args[0] === this.TRIANGLES &&
            cast.has(programs.get(this))
          )
            state.cast += args[1] / 3;
          if (args[0] === this.TRIANGLES) {
            const triangles =
              (args[key.includes("Elements") ? 1 : 2] *
                (key.includes("Instanced") ? args.at(-1) : 1)) /
              3;
            state.triangles += triangles;
            const frames = state.barFrames;
            if (frames?.length) frames[frames.length - 1] += triangles;
          }
        }
      }
      return original.apply(this, args);
    };
  }
}
async function run(browser, width, height) {
  const touch = width < 600,
    errors = [];
  const p = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: touch ? 2 : 1,
    isMobile: touch,
    hasTouch: touch,
  });
  p.on("pageerror", (err) => errors.push(err.message));
  p.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text().slice(0, 320));
  });
  p.setDefaultTimeout(loadTimeout);
  await p.addInitScript(probe);
  await p.goto(origin + (touch ? "?lang=ja" : "?lang=en"));
  await p.waitForSelector(".dot span");
  await p.waitForTimeout(300);
  // The entrance deliberately prepares the wall texture while the lantern
  // is visible. It should never require a second decode/network request.
  const entrance = await p.evaluate(() => ({
    lantern: document.documentElement.dataset.dusk,
    painted: !!document.querySelector(".paper-lights.painted"),
    counterReady: document.querySelector(".andon-meter")?.ariaValueNow === "100",
    requests: performance.getEntriesByType("resource")
      .filter((r) => /\/shop-atlas\.(avif|webp)$/.test(r.name)).length,
  }));
  if (entrance.lantern && entrance.painted) assert(entrance.counterReady);
  assert(entrance.requests <= 1);
  await p.evaluate(() => scrollTo({ top: 74, behavior: "instant" }));
  await p.waitForSelector(".paper-lights.painted", { state: "attached" });
  assert.equal(await p.locator(".passage").getAttribute("data-travel"), "0");
  assert.equal(await p.evaluate(() => performance.getEntriesByType("resource")
    .filter((r) => /\/shop-atlas\.(avif|webp)$/.test(r.name)).length), 1);
  await p.evaluate(async () => {
    await document.fonts.ready;
    const s = document.querySelector(".flight");
    window.seekAlley = (t) =>
      scrollTo({
        top:
          s.offsetTop +
          ((0.583 + t * 5.65) / 10.245) *
            (s.offsetHeight - s.querySelector(".vista").offsetHeight),
        behavior: "instant",
      });
    window.seekAlley(0.32);
  });
  await p.waitForSelector(".paper-lights.painted");
  await p.waitForFunction(
    () => document.querySelector(".paper-lights").dataset.bar === "ready",
  );
  const measure = (start) =>
    p.evaluate(async (first) => {
      const el = document.querySelector(".paper-lights");
      const wait = () => new Promise((r) => requestAnimationFrame(r));
      const stats = window.alleyPerf;
      const sizes = [el.width, el.height];
      await wait();
      await wait();
      let prev = await wait();
      const d = [];
      stats.cast = stats.draws = stats.triangles = stats.mirrors = 0;
      stats.barFrames = first > 1 ? [] : null;
      let release;
      for (let i = 0; i < 48; i++) {
        if (i === 47) release = performance.now();
        window.seekAlley(
          first + (i < 36 ? i : 70 - i) * (first > 1 ? 0.009 : 0.015),
        );
        const t = await wait();
        d.push(t - prev);
        prev = t;
      }
      await wait();
      await wait();
      await wait();
      const counts = { ...stats };
      stats.barFrames = null;
      // lanterns.js schedules ambient motion 205 ms after the last move.
      // Under load six frames can run past that deadline. Test the actual
      // quiet interval AND require the first ambient draw to arrive.
      stats.resumed = 0;
      stats.observe = true;
      let early = 0;
      for (let i = 0; i < 6 || !stats.resumed; i++) {
        await wait();
        if (stats.resumed && stats.resumed - release < 200)
          early = stats.draws - counts.draws;
        if (performance.now() - release > 1800) break;
      }
      stats.observe = false;
      const wake = stats.resumed - release;
      if (!(wake >= 200 && wake < 1800))
        throw new Error("Unexpected first ambient draw in ms: " + wake);
      d.sort((a, b) => a - b);
      return {
        sizes,
        quality: el.dataset.quality,
        medianMs: Math.round(d[24] * 10) / 10,
        p90Ms: Math.round(d[43] * 10) / 10,
        cast: counts.cast,
        peakBarTriangles: counts.barFrames && Math.max(...counts.barFrames),
        totalTriangles: counts.triangles,
        draws: counts.draws / 48,
        triangles: Math.round(counts.triangles / 48),
        mirrors: counts.mirrors,
        idle: early,
        firstAmbientMs: Math.round(wake),
      };
    }, start);
  // Pause and scrub backwards. No input must be needed to keep the
  // pedestrian moving and the rail service must not follow scroll direction.
  await p.waitForSelector(
    ".paper-lights[data-uwakai=ready][data-nokiba=ready][data-neko=ready][data-amagasa=ready]",
    { state: "attached" },
  );
  const clocks = () => p.evaluate(() => window.alleyPerf.clocks);
  const beforePause = await clocks();
  await p.waitForFunction(
    (t) => window.alleyPerf.clocks.footTime > t + 0.17,
    beforePause.footTime,
  );
  const later = await clocks();
  assert.ok(later.railTime > beforePause.railTime);
  await p.evaluate(() => window.seekAlley(0.25));
  await p.waitForFunction(
    (t) => window.alleyPerf.clocks.footTime > t,
    later.footTime,
  );
  console.log("Street clocks advancing at rest and on reversal", width);
  const report = await measure(0.24);
  console.log(width, report);
  assert.ok(report.sizes[0] * report.sizes[1] <= (touch ? 810000 : 1460000));
  assert.ok(report.mirrors >= 42 && report.draws > 5 && report.draws < 32);
  assert.ok(report.triangles < 100000);
  assert.equal(report.idle, 0);
  // Cross the sliding door in both directions. The street render and
  // framebuffer capture must disappear once we are fully inside.
  const scrub = async (t) =>
    p.evaluate(async (t) => {
      const raf = () =>
        new Promise((resolve) => requestAnimationFrame(resolve));
      window.alleyPerf.atmosphere = 0;
      // Ignore the previous view's ambient tick. Sample from the actual
      // camera event before its WebGL draw, not from the scroll request.
      const stage = document.querySelector(".passage");
      const snapshot = () => {
        window.alleyPerf.sample = { draws: 0, mirrors: 0 };
      };
      snapshot();
      stage.addEventListener("travel", snapshot, { capture: true, once: true });
      window.seekAlley(t);
      await raf();
      await raf();
      await raf();
      stage.removeEventListener("travel", snapshot, true);
      const { draws, mirrors } = window.alleyPerf.sample;
      window.alleyPerf.sample = null;
      const room = document.querySelector(".room");
      const style = getComputedStyle(room);
      return {
        top: Math.round(room.getBoundingClientRect().top),
        scale: style.getPropertyValue("--room-scale"),
        interior: Number(style.getPropertyValue("--interior")),
        still: getComputedStyle(room, "::before").display,
        inside: document
          .querySelector(".paper-lights")
          .classList.contains("inside"),
        oldPlate: getComputedStyle(document.querySelector(".pin .city"))
          .display,
        draws,
        mirrors,
        atmosphere: window.alleyPerf.atmosphere,
        quality: document.querySelector(".paper-lights").dataset.quality,
        x: document.documentElement.scrollWidth,
      };
    }, t);
  const crossing = await scrub(1.11);
  assert.equal(crossing.top, 0);
  assert.equal(crossing.still, "none");
  assert.equal(crossing.inside, true);
  assert.equal(crossing.interior, 1);
  assert.equal(crossing.oldPlate, "none");
  assert.equal(crossing.mirrors, 2);
  assert.ok(crossing.draws >= 5 && crossing.draws <= 9);
  assert.equal(crossing.x, width);
  const behind = await scrub(0.916);
  // Two mirrors, then two successive uses of the same optical plate.
  // Eco keeps both targets so the street shaders remain warm.
  assert.equal(behind.mirrors, 4);
  assert.equal(behind.still, "none");
  assert.equal(behind.inside, false);
  const returned = await scrub(1.11);
  assert.deepEqual(returned, crossing);
  assert.equal((await scrub(1.325)).top, 0);
  const bar = await measure(1.18);
  console.log("Inside", width, bar);
  // Only fully rendered frames count towards the per-frame budget.
  const insideFrames = bar.mirrors / 2;
  assert.ok(Number.isInteger(insideFrames));
  const perRender = Math.round(bar.totalTriangles / insideFrames);
  // Separate batches for the two regulars and for the bartender. Neither is in a reflection.
  const guests = bar.draws * 48 - insideFrames * 5;
  assert.ok(guests > 0 && guests <= insideFrames * 2);
  assert.ok(bar.cast > 0 && bar.cast <= insideFrames * (21942 + 12212));
  console.log("Triangles per frame", { perRender, actors: Math.round(bar.cast / insideFrames) });
  // Keep the 100k mean budget on both paths. Also guard the worst
  // mobile frame, including frames with all three actors visible.
  assert.ok(perRender < 100000);
  assert.ok(bar.peakBarTriangles >= perRender);
  if (touch) assert.ok(bar.peakBarTriangles < 100000);
  assert.ok(perRender - bar.cast / insideFrames < 85000);
  console.log("Indoor triangles per render", perRender);
  const bytes = await p.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .filter((r) => /(yoi\.bin|counter-(light|shadow)\.webp)$/.test(r.name))
      .map((r) => r.decodedBodySize),
  );
  assert.equal(bytes.length, 3);
  assert.ok(
    bytes.every((n) => n > 0) && bytes.reduce((sum, n) => sum + n, 0) < 750000,
  );
  // Sample the lower-right paper window. A headlight must cross it in
  // both directions. Count bright blue pixels to exclude warm pendants.
  const shoji = async (t) => {
    await scrub(t);
    const png = await p.screenshot({
      scale: "css",
      clip: {
        x: Math.floor(width * 0.53),
        y: Math.floor(height * 0.45),
        width: Math.floor(width * 0.41),
        height: Math.floor(height * 0.31),
      },
    });
    return p.evaluate(async (data) => {
      const bitmap = await createImageBitmap(
        await (await fetch("data:image/png;base64," + data)).blob(),
      );
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.drawImage(bitmap, 0, 0, 140, 100);
      bitmap.close();
      const pixels = ctx.getImageData(0, 0, 140, 100).data;
      let bright = 0;
      for (let i = 0; i < pixels.length; i += 4)
        if (pixels[i + 2] > 146 && pixels[i + 2] > pixels[i] + 19) bright++;
      return bright;
    }, png.toString("base64"));
  };
  const before = await shoji(1.186),
    beam = await shoji(1.248),
    after = await shoji(1.318),
    reverse = await shoji(1.248);
  console.log("Shoji", { before, beam, after, reverse });
  assert.ok(beam > Math.max(before, after) + 36);
  assert.ok(Math.abs(reverse - beam) < beam * 0.1 + 5);
  const plate = await scrub(1.566);
  assert.equal(plate.atmosphere, plate.quality === "full" ? 15 : 10);
  assert.equal(plate.draws, 5);
  const close = await scrub(1.717);
  assert.equal(close.inside, true);
  assert.equal(close.draws, 5);
  await scrub(0.313);
  assert.deepEqual(await scrub(1.717), close);
  assert.ok(bar.mirrors >= 84 && bar.draws >= 4 && bar.draws <= 9);
  assert.equal(bar.idle, 0);
  await scrub(0.62);
  console.log("threshold reversal passed");
  const loss = await p.evaluate(() => {
    const gl = document.querySelector(".paper-lights").getContext("webgl2");
    const ext = (window.alleyLoss = gl.getExtension("WEBGL_lose_context"));
    if (ext) ext.loseContext();
    return Boolean(ext);
  });
  if (loss) {
    await p.waitForSelector(".paper-lights:not(.painted)", {
      state: "attached",
    });
    await p.waitForTimeout(140);
    await p.evaluate(() => window.alleyLoss.restoreContext());
    await p.waitForSelector(".paper-lights.painted");
    await p.evaluate(() => window.seekAlley(0.77));
    await p.waitForFunction(
      () => getComputedStyle(document.querySelector(".late")).opacity > 0.95,
    );
    const interior = await scrub(1.37);
    assert.equal(interior.inside, true);
    assert.equal(interior.mirrors, 2);
    console.log("context restored");
  }
  if (touch) {
    // Feed slower scroll events deliberately, without stalling the JS thread.
    // This tests the adaptive decision, not a physical GPU's throughput.
    const slow = await p.evaluate(async () => {
      const el = document.querySelector(".paper-lights");
      const frame = () => new Promise(requestAnimationFrame);
      for (let i = 0; i < 18; i++) {
        window.seekAlley(1.22 + 0.012 * i);
        await frame();
        await new Promise((resolve) => setTimeout(resolve, 35));
      }
      await frame();
      return [el.dataset.quality, el.width, el.height];
    });
    console.log("Slow input", slow);
    assert.equal(slow[0], "eco");
    assert.ok(slow[1] * slow[2] <= 310000);
    const street = await scrub(0.31);
    assert.equal(street.inside, false);
    assert.ok(street.mirrors >= 2, "eco must still use the optical plate");
    const recovered = await scrub(1.72);
    assert.equal(recovered.inside, true);
    assert.equal(recovered.draws, 5);
  }
  assert.deepEqual(errors, []);
  await p.close();
}
async function reducedEntrance(browser) {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const requests = [];
  p.on("request", r => {
    if (/\/shop-atlas\.(avif|webp)$/.test(new URL(r.url()).pathname)) requests.push(r.url());
  });
  try {
    await p.goto(origin + "?lang=ja");
    await p.waitForLoadState("networkidle", { timeout: loadTimeout });
    assert.equal(requests.length, 0, "Reduced motion should skip wall prefetch");
    console.log("Reduced entrance passed");
  } finally {
    await p.close();
  }
}
async function withoutDecoder(browser) {
  const p = await browser.newPage({
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    const errors = [];
    p.on("pageerror", (err) => errors.push(err.message));
    await p.addInitScript(() => {
      window.DecompressionStream = undefined;
    });
    const fallback = p.waitForEvent("console", {
      predicate: (m) => m.text().includes("Bar fallback"),
      timeout: loadTimeout,
    });
    await p.goto(origin + "?lang=ja#next");
    // The hero status dot can already be hidden on a deep link.
    await p.waitForSelector(".dot span", { state: "attached" });
    await p.evaluate(() =>
      scrollTo({
        top: document.querySelector(".flight").offsetTop + innerHeight * 7.5,
        behavior: "instant",
      }),
    );
    await fallback;
    await p.waitForSelector(".paper-lights.painted:not(.inside)");
    assert.match(
      await p
        .locator(".paper-lights")
        .evaluate((el) => getComputedStyle(el).backgroundImage),
      /bar\.webp/,
    );
    assert.deepEqual(errors, []);
    console.log("Model decoder fallback passed");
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
    await reducedEntrance(b);
    await run(b, 390, 844);
    await run(b, 1280, 800);
    await withoutDecoder(b);
  } finally {
    await b.close();
  }
})();
