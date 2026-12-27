// Deterministic scroll and Web Audio routing checks. No browser, device or network.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const moduleText = buildSync({
  stdin: {
    contents: `
      export { rainRoom } from "./rain-room";
      export { cuts, last, place, shot, stops } from "./route";
      export { createFoley } from "./foley";
    `,
    resolveDir: __dirname,
  },
  platform: "node", format: "cjs", bundle: true, write: false,
}).outputFiles[0].text;
const load = new Function("module", "exports", "document", "fetch", moduleText);
function fixture(offline = false) {
  const m = { exports: {} };
  load(m, m.exports, { hidden: false, dispatchEvent() {} }, async (name) => ({
    ok: !offline, arrayBuffer: async () => ({ name, duration: 23 }),
  }));
  return m.exports;
}
const { rainRoom, cuts, last, place, shot, stops } = fixture();
const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-6, x + " vs " + y);
const camera = x => rainRoom(place[shot(x)], 2, x, true);
const street = camera(2.69);
assert.deepEqual(street, { gain: 1, hz: 5250, pan: 0, narrow: 0 });

// First approach in travel units. All other doors are in #walk heights.
const through = [d => rainRoom(d < 0 ? "lane" : "bar", .956 + d / 5.65, -1, true)];
cuts.forEach((cut, i) => through.push(d => camera(cut + (i % 2 ? d : -d))));
const rooms = [...stops, 22.94].map(camera);
assert.equal(rooms.length, 6);
assert.deepEqual(rooms.map(r => Math.round(20 * Math.log10(r.gain))), [-16, -12, -15, -13, -19, -14]);
for (const [i, sample] of through.entries()) {
  const room = rooms[Math.floor(i / 2)];
  const strip = Array.from({ length: 101 }, (_, k) => sample(k / 100 - .4));
  assert.deepEqual(strip[0], street);
  assert.deepEqual(strip[100], room);
  for (let k = strip.length - 1; k > 0; --k) {
    const a = strip[k - 1], b = strip[k];
    assert.deepEqual(sample(k / 100 - .4), b);
    assert.ok(b.gain <= a.gain && a.gain - b.gain < .04);
    assert.ok(b.hz <= a.hz && a.hz - b.hz < 160);
    assert.ok(b.narrow >= a.narrow && Math.abs(b.pan - a.pan) < .01);
  }
}
rooms.forEach((r, i) => {
  assert.deepEqual(rainRoom(place[2 * i], 0, -1, false), r);
  assert.equal(Math.sign(r.pan), i % 2 ? 1 : -1);
});
assert.deepEqual(rainRoom("lane", 0, -1, false), street);
assert.equal(camera(last).gain, 0);
for (const scene of ["gallery", "dawn", "footer"])
  assert.equal(rainRoom(scene, 2, last, true).gain, 0);

// Keep a graph of actual connections, downmix modes and automation targets.
async function graph(offline) {
  const sources = [], filters = [], dest = {};
  const param = () => ({
    value: 1, count: 0,
    setValueAtTime(v) { this.value = v; this.count++; },
    setTargetAtTime(v, t, tau) { this.setValueAtTime(v); this.tau = tau; },
    cancelScheduledValues() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {},
  });
  const node = () => ({
    outputs: [],
    gain: param(), frequency: param(), Q: param(), playbackRate: param(), delayTime: param(), pan: param(),
    connect(n) { this.outputs.push(n); return n; },
    start() { sources.push(this); },
    disconnect() {}, stop() {},
  });
  const ctx = {
    state: "running", currentTime: 32,
    createBufferSource: node, createOscillator: node, createDelay: node,
    createGain: node, createStereoPanner: node,
    createBiquadFilter() { const n = node(); filters.push(n); return n; },
    createBuffer: (_, n, sr) => ({ duration: n / sr, getChannelData: () => new Float32Array(n) }),
    decodeAudioData: async x => x,
  };
  const noise = { duration: 1 };
  const f = fixture(offline).createFoley(ctx, dest, noise);
  await new Promise(resolve => setImmediate(resolve));
  const tick = x => f.tick(place[shot(x)], {
    position: x, travel: 2, y: x, hero: 1, cinema: true,
  });
  tick(2.69);
  const input = filters.find(n => n.outputs.length === 2);
  const [wide, mono] = input.outputs, bearing = wide.outputs[0];
  assert.equal(mono.channelCount, 1);
  assert.equal(mono.channelCountMode, "explicit");
  assert.equal(mono.outputs[0], bearing);
  assert.deepEqual(bearing.outputs, [dest]);
  function routed(n) {
    return n === input || n.outputs?.some(routed) || false;
  }
  const loop = sources.filter(s => s.buffer?.name?.endsWith("kosame.mp3"));
  assert.equal(loop.length, offline ? 0 : 1);
  if (!offline) assert.equal(loop[0].outputs[0].outputs[0], input);
  const wet = filters.find(n => n.frequency.value === 1580);
  assert.ok(routed(wet) && wet.outputs[0].gain.value > 0);
  const n = sources.length;
  f.canopy(.5);
  f.traffic();
  assert.ok(sources.length >= n + 4 && sources.slice(n).every(routed));
  ctx.currentTime += .1;
  tick(18.05);
  const r = rooms[4];
  close(wide.gain.value + mono.gain.value, r.gain);
  close(mono.gain.value / r.gain, r.narrow);
  close(input.frequency.value, r.hz);
  close(bearing.pan.value, r.pan);
  assert.ok(wide.gain.tau > 0 && wide.gain.tau < .15);
  if (!offline) assert.ok(loop[0].outputs[0].gain.value > .035, "the loop must not be gated twice");
  const count = wide.gain.count;
  tick(18.05);
  assert.equal(wide.gain.count, count);
  const before = sources.length;
  f.cue("dish");
  assert.ok(sources.length > before && sources.slice(before).every(s => !routed(s)));
  f.pause();
  tick(2.69);
  close(wide.gain.value, 1);
  close(mono.gain.value, 0);
  close(input.frequency.value, 5250);
  close(bearing.pan.value, 0);
}
Promise.all([graph(true), graph(false)]).then(() => {
  console.log("Rain: six rooms, 11 crossings, reverse, static, silent seek, traffic, downmix and missing recording passed");
}).catch(e => { console.error(e); process.exitCode = 1; });
