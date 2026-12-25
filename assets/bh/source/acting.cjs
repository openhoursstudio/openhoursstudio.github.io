// Through a touch layout, correlate all 12 real Web Audio starts with the
// four lip weights received by WebGL. No internal scene access or fake clocks.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const base =
  process.argv[2] || process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";
const cuts = require("./speech-cues.json");
// Compare the first GPU mouth opening with each take's first actual
// vowel, not with the start of the reel (breath/lead-in varies by take).
// This measures command submission on the Web Audio clock. It does not
// include speaker, display or Bluetooth presentation latency.
const onset = require("./articulation.json").map((packed) => {
  const values = Buffer.from(packed, "base64");
  const threshold = .04 * 255;
  for (let j = 0; j < values.length; j += 4) {
    if (values[j] <= threshold) continue;
    if (!j) return 0;
    const partial = (threshold - values[j-4]) / (values[j] - values[j-4]);
    return Math.max(0, 20 * (j / 4 - 1 + partial) - 10);
  }
  throw Error("No mouth opening in cue");
});
function instrument({cuts, onset}) {
  const roles = [
    "nightLine",
    "speechA",
    "speechB",
    "speechA",
    "speechA",
    "speechB",
    "speechB",
    "speech",
    "speech",
    "speech",
    "speech",
    "dayLine",
  ];
  const log = (window.review = {
    events: [],
    errors: [],
    starts: [],
    frames: cuts.map(() => 0),
    firstPoseDeltaMs: cuts.map(() => null),
    peaks: cuts.map(() => 0),
    last: {},
    moving: {},
    active: {},
    fabric: {},
    motionPeaks: {},
    dishOrder: [],
  });
  document.addEventListener("bh-encounter", (e) => log.events.push(e.detail));
  const playing = new Map(),
    names = new WeakMap();
  const audio = AudioBufferSourceNode.prototype,
    start = audio.start;
  audio.start = function (...args) {
    if (args.length === 3 && Math.abs(this.buffer?.duration - 20.78) < 0.075) {
      const id = cuts.findIndex(([t]) => Math.abs(t - 0.05 - args[1]) < 0.01);
      if (id === -1) log.errors.push("unknown offset " + args[1]);
      const list = playing.get(roles[id]) || [];
      list.push({
        id,
        ctx: this.context,
        start: args[0],
        end: args[0] + args[2],
      });
      playing.set(roles[id], list);
      log.starts.push(id);
    }
    return start.apply(this, args);
  };
  const gl = WebGL2RenderingContext.prototype,
    lookup = gl.getUniformLocation,
    send = gl.uniform4f;
  gl.getUniformLocation = function (program, name) {
    const id = lookup.call(this, program, name);
    if (id && this.canvas.classList.contains("paper-lights"))
      names.set(id, name);
    return id;
  };
  const integer = gl.uniform1i,
    vectors = gl.uniform4fv;
  gl.uniform1i = function (id, x) {
    const name = names.get(id);
    if (x && ["acting", "scanned", "painted", "woven", "houseReady"].includes(name))
      log.active[name] = true;
    return integer.apply(this, arguments);
  };
  gl.uniform4fv = function (id, values) {
    const key = names.get(id)?.replace(/\[0\]$/, "");
    if (["listenA", "listenB", "sightA", "sightB", "loadA", "loadB", "tidalA", "tidalB", "dish"].includes(key)) {
      if (!Array.from(values).every(Number.isFinite)) log.errors.push(key);
      const peak = log.motionPeaks[key] ||= [0,0,0,0];
      for (let j=0; j<4; j++) {
        if (key === "dish" && values[j] > .5 && peak[j] <= 500) {
          log.dishOrder.push(j);
        }
        peak[j] = Math.max(peak[j], Math.ceil(1000 * Math.abs(values[j])));
      }
    }
    if (["hemMotion", "knit", "guestFolds", "workFolds"].includes(key)) {
      if (!Array.from(values).every(Number.isFinite))
        log.errors.push(key + " contains a non-finite value");
      if (Array.from(values).some((v) => Math.abs(v) > 0.00001))
        log.fabric[key] = (log.fabric[key] || 0) + 1;
    }
    return vectors.apply(this, arguments);
  };
  gl.uniform4f = function (id, x, y, z, w) {
    const key = names.get(id);
    if (roles.includes(key)) {
      const clips = playing.get(key) || [];
      const it = clips.findLast((c) => c.ctx.currentTime >= c.start - 0.015);
      if (it) {
        const now = it.ctx.currentTime;
        if (now < it.end + 0.18 && x > 0.04) {
          log.firstPoseDeltaMs[it.id] ??= Math.round(1000 * (now-it.start) - onset[it.id]);
          log.frames[it.id]++;
          log.peaks[it.id] = Math.max(log.peaks[it.id], Math.round(x * 1000));
        }
        // Three caches uniform values. The last write must bring the mouth
        // to rest even when the final samples in a clip are silent.
        log.last[it.id] = Math.round((x + y + z + w) * 1000);
      }
    }
    if (
      ["guestA", "guestB", "motion", "torso"].includes(key) &&
      Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) > 0.01
    )
      log.moving[key] = (log.moving[key] || 0) + 1;
    return send.call(this, id, x, y, z, w);
  };
}
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(-220));
  });
  await p.addInitScript(instrument, {cuts, onset});
  p.setDefaultTimeout(22000);
  const at = (n) =>
    p.evaluate((n) => {
      const el = document.querySelector(n < 0 ? ".flight" : ".walk");
      scrollTo({
        top:
          el.offsetTop +
          Math.abs(n) * document.querySelector(".vista").offsetHeight,
        behavior: "instant",
      });
    }, n);
  const played = async (id, extra = 0) => {
    await p.waitForFunction((id) => review.starts.includes(id), id);
    await p.waitForTimeout(cuts[id][1] * 1000 + 400 + extra);
  };
  try {
    await p.goto(base + "?lang=ja#walk", { timeout: 65000 });
    await p.waitForSelector(
      ".paper-lights[data-bartender=ready][data-kanpai=ready][data-amagasa=ready][data-kaede=ready][data-hotaru=ready]",
      { state: "attached" },
    );
    await p.locator(".bh-score").tap();
    await p.waitForFunction(
      () =>
        document.body.dataset.sound === "on" &&
        performance
          .getEntriesByType("resource")
          .some((r) => r.name.endsWith("yokocho.mp3")),
    );
    if (process.argv.includes("--cafe-first")) {
      // Skip the ramen scene. A shared staff program must also work
      // when the first scene to actually draw it is the café.
      await p.waitForTimeout(1100);
      await at(8.22);
      await played(10,340);
      const result = await p.evaluate(() => review);
      assert.deepEqual(result.starts, [10]);
      assert(result.frames[10] > 4);
      const delta = result.firstPoseDeltaMs[10];
      assert(Number.isFinite(delta) && Math.abs(delta) < 160, "Café first pose offset " + delta + " ms");
      assert.deepEqual(errors.concat(result.errors), []);
      console.log("Direct café", result.frames[10], "poses, first offset", delta, "ms");
      return;
    }
    await at(-0.4);
    await p.waitForTimeout(460);
    await at(-1.42);
    await played(0, 460);
    await at(-7.04);
    await played(6);
    await p.locator('.bh-invite[data-act="cheers"]').tap();
    await played(2, 470);
    await at(-8.32);
    await played(8, 1150);
    await at(3.72);
    await played(9);
    await at(6.97);
    await played(11, 490);
    await at(8.22);
    await played(10, 340);
    const result = await p.evaluate(() => review);
    assert.deepEqual(result.starts, [0, 3, 4, 5, 6, 1, 2, 7, 8, 9, 11, 10]);
    assert.ok(result.frames.every((n) => n >= 2));
    assert(result.firstPoseDeltaMs.every(Number.isFinite));
    // A linked shader can still pay first-use costs inside a later room.
    // Counting mouth frames alone misses the loss of an entire syllable.
    for (const [i, delta] of result.firstPoseDeltaMs.entries())
      assert(Math.abs(delta) < 160, "Cue " + i + " first pose offset " + delta + " ms");
    assert.ok(result.peaks.every((n) => n > 120));
    for (const k of ["guestA", "guestB", "motion", "torso"])
      assert.ok(result.moving[k] > 2, k);
    for (const i of [0, 2, 6, 8, 9, 10, 11])
      assert.ok(result.last[i] === 0, "release " + i);
    // Relate the audio sequence above to real GPU uploads. Nao looks
    // first, her head follows, then Kei looks and turns, in that order.
    assert.deepEqual(result.dishOrder, [1,3,0,2]);
    for (const side of ["A","B"]) {
      assert(result.motionPeaks["listen"+side][0] > 45);
      assert(result.motionPeaks["listen"+side][1] > 220);
      assert(result.motionPeaks["tidal"+side][0] > 400);
      assert(result.motionPeaks["load"+side][3] > 6);
    }
    assert.deepEqual(errors.concat(result.errors), []);
    for (const key of ["acting", "scanned", "painted", "woven", "houseReady"])
      assert.ok(result.active[key], key);
    for (const key of ["hemMotion", "knit", "guestFolds", "workFolds"])
      assert.ok(result.fabric[key] > 2, key);
    console.log(
      "12/12 audio starts and corresponding GPU poses",
      JSON.stringify(result),
    );
  } catch (e) {
    console.log(JSON.stringify(await p.evaluate(() => review)), errors);
    throw e;
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
