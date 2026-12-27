// Real decoded rain loop and AudioParam values in a muted Chrome process.
// BH_TEST_ORIGIN must be the root of the local site or isolated preview.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
const lane = [0, 5250, 0];
const counters = [
  [.65, -16, 890, -.32], [4.96, -12, 1440, .27], [9.34, -15, 1050, -.25],
  [13.66, -13, 1240, .32], [18.05, -19, 720, -.29], [22.94, -14, 1080, .25],
];
const alleys = [2.69, 6.99, 11.46, 15.85, 20.36];

function probe() {
  const outputs = new WeakMap(), bytes = new WeakSet(), clips = new WeakSet();
  const response = Response.prototype.arrayBuffer;
  Response.prototype.arrayBuffer = async function (...args) {
    const data = await response.apply(this, args);
    if (this.url.endsWith("/kosame.mp3")) bytes.add(data);
    return data;
  };
  const decode = BaseAudioContext.prototype.decodeAudioData;
  BaseAudioContext.prototype.decodeAudioData = function (...args) {
    const job = decode.apply(this, args);
    if (bytes.has(args[0])) job.then(clip => clips.add(clip), () => {});
    return job;
  };
  const connect = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (...args) {
    const target = connect.apply(this, args);
    if (!outputs.has(this)) outputs.set(this, []);
    outputs.get(this).push(args[0]);
    return target;
  };
  const start = AudioBufferSourceNode.prototype.start;
  window.rainStarts = 0;
  AudioBufferSourceNode.prototype.start = function (...args) {
    if (clips.has(this.buffer)) {
      window.rainStarts++;
      window.bhRainProbe = () => {
        const [level] = outputs.get(this);
        const [filter] = outputs.get(level);
        const [wide, mono] = outputs.get(filter);
        const [side] = outputs.get(wide);
        const gain = wide.gain.value + mono.gain.value;
        return {
          time: this.context.currentTime, state: this.context.state,
          db: 20 * Math.log10(gain), hz: filter.frequency.value,
          pan: side.pan.value, narrow: mono.gain.value / gain,
          loop: this.loop, level: level.gain.value,
          downmix: mono.channelCount === 1 && mono.channelCountMode === "explicit",
        };
      };
    }
    return start.apply(this, args);
  };
}
async function check(browser, width) {
  const mobile = width < 720;
  const page = await browser.newPage({
    viewport: { width, height: mobile ? 844 : 800 }, isMobile: mobile, hasTouch: mobile,
  });
  const requests = [], errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("request", r => { if (r.url().endsWith("/kosame.mp3")) requests.push(r.url()); });
  page.setDefaultTimeout(95000);
  await page.addInitScript(probe);
  await page.goto(origin + (mobile ? "?lang=ja#walk" : "?lang=en#walk"), { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".paper-lights[data-bar=ready]", { state: "attached" });
  const seek = async x => page.evaluate(x => {
    const q = s => document.querySelector(s), h = q(".vista").offsetHeight;
    const w = q(".walk").offsetTop, a = q(".flight").offsetTop;
    const top = x < 0
      ? a + (q(".feature").offsetTop - h - a) * (.583 + 5.65 * -x) / 10.245
      : w + (q(".work").offsetTop - w) * x / 24.9;
    scrollTo({ top, behavior: "instant" });
  }, x);
  await seek(5);
  await page.waitForSelector(".paper-lights[data-kissaten=ready][data-hotaru=ready][data-bloom=ready][data-vinyl=ready][data-kaede=ready]", { state: "attached" });
  assert.equal(requests.length, 0);
  const toggle = page.locator(".bh-score");
  await toggle.click();
  await page.waitForFunction(() => window.bhRainProbe?.().level > 0);
  let samples = 0;
  async function checkAt([x, db, hz, pan]) {
    await seek(x);
    try {
      await page.waitForFunction(([db, hz, pan]) => {
        const r = bhRainProbe();
        return Math.abs(r.db - db) < .24 && Math.abs(r.hz - hz) < 38 &&
          Math.abs(r.pan - pan) < .014 && Math.abs(r.narrow - (pan ? .83 : 0)) < .023;
      }, [db, hz, pan], { timeout: 8500 });
    } catch (e) {
      console.error("At", width, x, await page.evaluate(() => [bhRainProbe(), document.querySelector(".passage").dataset.walk]));
      throw e;
    }
    const r = await page.evaluate(() => bhRainProbe());
    assert.ok(r.downmix && r.loop && r.level > 0 && r.state === "running");
    samples++;
  }
  const route = [[-.85, ...lane]];
  counters.forEach((counter, i) => {
    route.push(counter);
    if (i < alleys.length) route.push([alleys[i], ...lane]);
  });
  for (const stop of route) await checkAt(stop);
  for (const stop of route.slice(0, -1).reverse()) await checkAt(stop);
  await toggle.click();
  await page.waitForFunction(() => bhRainProbe().state === "suspended");
  await seek(18.05);
  await page.waitForSelector('.walk[data-view="vinyl"]', { state: "attached" });
  await toggle.click();
  await checkAt(counters[4]);
  await toggle.click();
  assert.equal(requests.length, 1);
  assert.equal(await page.evaluate(() => rainStarts), 1);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width, samples, "real rain gain, filter, stereo width, bearing, return and silent seek passed");
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome", args: ["--mute-audio"] });
  try {
    const widths = process.argv.slice(2).map(Number);
    for (const width of widths.length ? widths : [390, 1280]) await check(browser, width);
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
