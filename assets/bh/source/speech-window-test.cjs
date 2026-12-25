// Exercise the real speech scheduler against a deterministic audio device.
// The browser's acting.cjs independently observes the actual GPU uniforms.
const assert = require("node:assert/strict");
const lines = require("./speech-cues.json");
const bundled = require("esbuild").buildSync({
  absWorkingDir: __dirname,
  stdin: {
    contents: 'export * from "./performance"; export { createFoley } from "./foley";',
    resolveDir: __dirname,
  },
  bundle: true, write: false, platform: "node", format: "cjs",
});
const load = new Function(
  "module", "exports", "document", "performance", "fetch",
  bundled.outputFiles[0].text,
);
const flush = () => new Promise(resolve => setImmediate(resolve));
const near = (a, b) => assert(Math.abs(a - b) < 1e-6, a + " vs " + b);

function fixture(missingShops = false) {
  const document = { hidden: false, dispatchEvent() {} };
  const requests = [], starts = [], details = [];
  let release;
  const reel = new Promise(resolve => { release = resolve; });
  const m = { exports: {} };
  load(m, m.exports, document, { now: () => 1000 }, async (url, opts) => {
    const name = url.split("/").pop();
    requests.push([name, opts.priority]);
    if (missingShops && name === "shikii.mp3") return { ok: false };
    if (name === "yokocho.mp3") await reel;
    return { ok: true, arrayBuffer: async () => ({ name, duration: 22 }) };
  });
  const param = () => ({
    setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {},
    setTargetAtTime() {}, cancelScheduledValues() {},
  });
  const node = () => ({
    connect: out => out, disconnect() {},
    gain: param(), frequency: param(), delayTime: param(), Q: param(),
    playbackRate: param(), pan: param(),
    start(t, offset, duration) {
      if (this.buffer?.name === "shikii.mp3")
        details.push({ offset, duration, node: this });
      if (this.buffer?.name !== "yokocho.mp3") return;
      const id = lines.findIndex(([at]) => Math.abs(at - .05 - offset) < 1e-6);
      starts.push({ id, t, node: this });
    },
    stop(at) { this.stopAt = at; },
  });
  const ctx = {
    currentTime: 10, state: "running",
    createBufferSource: node, createGain: node, createStereoPanner: node,
    createBiquadFilter: node, createDelay: node,
    createBuffer: (_, n, sr) => ({
      duration: n / sr, getChannelData: () => new Float32Array(n),
    }),
    decodeAudioData: async x => x,
  };
  const player = m.exports.createFoley(ctx, node(), { duration: 1 });
  const cue = kind => {
    m.exports.act(kind, ctx.currentTime);
    player.cue(kind);
  };
  return { ...m.exports, ctx, player, starts, details, requests, release, cue, document };
}

async function checkShopSounds() {
  const camera = { cinema: true, position: -1, travel: .5, hero: 0, y: 0 };
  for (const [shop, offset] of Object.entries({
    bar: 3.4, hotaru: 4.3, kaede: 6.1, bloom: 6.7, vinyl: 8, kissaten: 9,
  })) {
    const f = fixture();
    const slide = n => {
      f.ctx.currentTime += .04;
      f.player.door({ slide: n, z: -7, side: -1, shop });
    };
    const requests = () => f.requests.filter(([name]) => name === "shikii.mp3");
    f.player.tick("gate", camera);
    assert.deepEqual(requests(), []);
    f.player.tick("lane", camera);
    slide(0); slide(1);
    await flush();
    assert.deepEqual(f.details, [], "no replay on late decode");
    f.player.tick("lane", camera);
    assert.deepEqual(requests(), [["shikii.mp3", "low"]]);
    f.ctx.currentTime += 2;
    for (const n of [0, .12, .5, .82, 1, .7, .82, .25, 0, .15, .55, 1, 0]) slide(n);
    const bell = ["kaede", "bloom", "kissaten"].includes(shop);
    assert.deepEqual(f.details.map(x => x.offset),
      bell ? [0, 1.8, offset, 1] : [0, offset, 1], shop);
    assert(f.details.every(x => x.duration > 0 && x.offset + x.duration <= 11.4));
    f.player.pause();
    assert(f.details.every(x => x.node.stopAt === f.ctx.currentTime));
    f.document.hidden = true;
    f.ctx.currentTime += 10;
    slide(0); slide(1);
    assert.equal(f.details.length, bell ? 4 : 3);
  }
  const offline = fixture(true);
  offline.player.tick("lane", camera);
  await flush();
  for (const slide of [0, .5, 1]) offline.player.door({ slide, z: -2, shop: "bar" });
  assert.deepEqual(offline.details, []);
}

(async () => {
  await checkShopSounds();
  const a = fixture();
  assert.deepEqual(a.requests[0], ["yokocho.mp3", "high"]);
  // The reel finishes decoding mid-bow. The greeting must still land at
  // its authored position rather than starting another 260 ms countdown.
  a.cue("greet");
  a.ctx.currentTime += .198;
  a.release();
  await flush();
  assert.equal(a.starts[0].id, 0);
  near(a.starts[0].t, 10.26);
  a.ctx.currentTime = 11;
  a.cue("dish");
  a.cue("host");
  near(a.starts[1].t, 11.06);
  near(a.starts[2].t, 12.12);
  // A direct jump to another counter can precede the next score tick.
  a.ctx.currentTime = 11.04;
  a.cue("regular-bar");
  a.cue("talk1");
  assert(!a.inDialogue(), "a guest may not mime a different speaker's recommendation");
  a.cue("coffee");
  await flush();
  assert.deepEqual(a.starts.map(s => s.id), [0, 7, 8, 10]);
  assert(a.starts[2].node.stopAt < a.starts[2].t);
  a.player.pause();
  assert(!a.inDialogue() && !a.player.speaking());

  for (const reason of ["late", "hidden", "paused", "changed room"]) {
    const b = fixture();
    b.cue("host");
    b.ctx.currentTime += reason === "late" ? .2 : .03;
    if (reason === "hidden") b.document.hidden = true;
    if (reason === "paused") b.player.pause();
    if (reason === "changed room") b.cue("welcome");
    b.release();
    await flush();
    assert.deepEqual(b.starts.map(s => s.id), reason === "changed room" ? [9] : [], reason);
  }

  const c = fixture();
  c.voiceStart(c.ctx, 3, 10);
  c.ctx.currentTime = 10.46;
  c.ctx.getOutputTimestamp = () => ({ contextTime: 10.31, performanceTime: 990 });
  c.articulate(8, .016);
  near(c.tableLine.age, .336);
  // A jittery Bluetooth timestamp must never rewind a syllable.
  c.ctx.getOutputTimestamp = () => ({ contextTime: 10.29, performanceTime: 999 });
  c.articulate(8, .016);
  near(c.tableLine.age, .336);
  c.ctx.currentTime = 10.95;
  c.ctx.baseLatency = .012;
  c.ctx.outputLatency = .09;
  c.ctx.getOutputTimestamp = () => ({ contextTime: 10.1, performanceTime: 567 });
  c.articulate(8, .42);
  near(c.tableLine.age, .95 - .102 + .026);
  c.ctx.state = "suspended";
  c.articulate(8, .016);
  assert.equal(c.tableLine.id, -1);
  assert(!c.inDialogue());
  console.log("Speech timing, six shop entrances, reversal, cold decode, cancellation, jitter and pause passed");
})().catch(err => { console.error(err); process.exitCode = 1; });
