// node morning-street-test.cjs [--chrome] with BH_TEST_ORIGIN at the site root.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const src = buildSync({
  absWorkingDir: __dirname, entryPoints: ["morning-street.js"],
  bundle: true, write: false, format: "cjs", platform: "node",
}).outputFiles[0].text;

async function graph(offline) {
  const m = {}, doc = {hidden: false}, requests = [], starts = [];
  new Function("module", "document", "fetch", src)(m, doc, async url => {
    requests.push(url);
    return {ok: !offline, arrayBuffer: async () => ({duration: 24.2})};
  });
  const param = () => ({
    value: 0, cancelScheduledValues() {},
    setTargetAtTime(v) {this.value = v;}, setValueAtTime(v) {this.value = v;},
  });
  const node = () => ({
    outputs: [], gain: param(), frequency: param(), pan: param(), Q: param(), playbackRate: param(),
    connect(n) {this.outputs.push(n); return n;}, disconnect() {},
    start(t, offset, length) {starts.push({n:this, t, offset, length});},
    stop(t) {this.stopAt = t;},
  });
  const ctx = {
    currentTime: 1, createBufferSource: node, createGain: node,
    createStereoPanner: node, createBiquadFilter: node, decodeAudioData: async x => x,
  };
  const sound = m.exports.morningStreet(ctx, node());
  function tick(aperture, moving=true, duck=1) {
    ctx.currentTime += .055;
    sound.tick(aperture == null ? undefined : {aperture, moving, approach:0, remaining:1}, duck);
  }
  tick();
  assert.equal(requests.length, 0);
  tick(0); tick(.5); tick(1);
  sound.pause();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(starts.length, 0, "decode callback started audio after pause");
  tick(1);
  assert.deepEqual(requests, ["assets/bh/asagao.mp3"]);
  if (offline) return assert.equal(starts.length, 0);
  assert.equal(starts.length, 1, "late entry must not make a slide");
  const loop = starts[0].n, filter = loop.outputs[0];
  assert.deepEqual([loop.loop, loop.loopStart, loop.loopEnd], [true,2,24]);
  function at(x, duck) {
    tick(x, true, duck);
    const [wide,mono] = filter.outputs;
    return [wide.gain.value+mono.gain.value, filter.frequency.value, wide.gain.value];
  }
  const open = at(1);
  assert.equal(at(1,.44)[0], open[0]*.44);
  const reverse = Array.from({length:41}, (_,i) => at((40-i)/40));
  reverse.slice(1).forEach((a,i) => a.forEach((v,j) => assert(v < reverse[i][j])));
  assert.deepEqual(reverse.reverse(), Array.from({length:41}, (_,i) => at(i/40)));
  assert.equal(starts.length, 3, "one loop, one close, one open");
  assert(starts.slice(1).every(s => s.offset + s.length <= 1.7));
  tick(0); tick(1); tick(1,false); tick(0); tick(1,false);
  assert.equal(starts.length, 3, "silent jumps and static view");
  tick(); ctx.currentTime += .6; tick();
  assert.equal(loop.stopAt, ctx.currentTime);
  tick(1,false);
  assert.equal(starts.length,4);
  assert(starts[3].offset > 2 && starts[3].offset < 24);
  doc.hidden = true;
  sound.pause();
  assert.equal(starts[3].n.stopAt, ctx.currentTime);
  assert.equal(requests.length, 1);
}

// Inspect the real decoded MP3 and the browser's audio graph, with no
// production hooks. Track the loop and the separate screen stroke.
function probe() {
  const links = new WeakMap(), bytes = new WeakSet(), clips = new WeakSet();
  const read = Response.prototype.arrayBuffer, decode = BaseAudioContext.prototype.decodeAudioData;
  Response.prototype.arrayBuffer = async function (...args) {
    const data = await read.apply(this,args);
    if (this.url.endsWith("/asagao.mp3")) bytes.add(data);
    return data;
  };
  BaseAudioContext.prototype.decodeAudioData = function (...args) {
    const job = decode.apply(this,args);
    if (bytes.has(args[0])) job.then(b => clips.add(b), () => {});
    return job;
  };
  const connect = AudioNode.prototype.connect, start = AudioBufferSourceNode.prototype.start;
  AudioNode.prototype.connect = function (...args) {
    const result = connect.apply(this,args);
    if (!links.has(this)) links.set(this,[]);
    links.get(this).push(args[0]);
    return result;
  };
  window.slides = 0;
  AudioBufferSourceNode.prototype.start = function (...args) {
    if (clips.has(this.buffer)) {
      if (!this.loop) window.slides++;
      else {
        const [filter] = links.get(this), [wide,mono] = links.get(filter);
        const channel = this.buffer.getChannelData(0), sr = this.buffer.sampleRate;
        const energy = (a,b) => channel.subarray(a*sr,b*sr).reduce((s,x)=>s+x*x,0)/((b-a)*sr);
        const audible = energy(0,1.7) > .00001 && energy(2,24) > .0001;
        let ended = false;
        this.addEventListener("ended", () => {ended=true;});
        window.morningMix = () => ({
          audible, ended, state: this.context.state, slides:window.slides,
          loop:[this.loopStart,this.loopEnd], channels:this.buffer.numberOfChannels,
          gain:wide.gain.value+mono.gain.value, hz:filter.frequency.value, mono:mono.gain.value,
        });
      }
    }
    return start.apply(this,args);
  };
}
async function check(browser,width,quiet) {
  const mobile = width < 720;
  const page = await browser.newPage({viewport:{width,height:mobile?844:800}, isMobile:mobile,
    hasTouch:mobile, reducedMotion: quiet?"reduce":"no-preference"});
  const errors = [], requests = [];
  page.on("pageerror", e=>errors.push(e.message));
  page.on("request", r=>{if(r.url().endsWith("/asagao.mp3")) requests.push(r.url());});
  page.setDefaultTimeout(45000);
  await page.addInitScript(probe);
  const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
  await page.goto(origin+(mobile?"?lang=ja":"?lang=en")+"#process", {waitUntil:"domcontentloaded"});
  const seek = y => page.evaluate(y => {
    const d = document.querySelector(".daybreak");
    const top = d.getBoundingClientRect().top + scrollY;
    scrollTo({top:top+(y === "end" ? d.offsetHeight+50 : innerHeight*y),behavior:"instant"});
  }, y);
  const wait = predicate => page.waitForFunction(predicate,null,{timeout:8500});
  await page.waitForSelector(quiet?".bh-score":".daybreak.parting", {state:"attached"});
  await page.evaluate(()=>document.fonts.ready);
  await seek(0);
  const toggle = page.locator(".bh-score");
  assert.equal(requests.length,0);
  await toggle.click();
  await wait(()=>window.morningMix?.().gain>.01);
  const first = await page.evaluate(()=>morningMix());
  assert(first.audible && first.channels===2 && !first.slides);
  assert.deepEqual(first.loop,[2,24]);
  if (!quiet) {
    assert(first.hz < 950);
    await seek(.58);
    await wait(()=>morningMix().hz>1350 && morningMix().slides===1);
    await seek(.99);
  }
  await wait(()=>morningMix().hz>11600 && morningMix().gain>.11 && morningMix().mono<.001);
  assert.equal(await page.evaluate(()=>slides),quiet?0:1);
  if (!quiet) {
    await seek(.58);
    await wait(()=>morningMix().hz<4800);
    await seek(0);
    await wait(()=>morningMix().hz<875 && morningMix().gain<.023);
  }
  await toggle.click();
  await wait(()=>morningMix().state==="suspended");
  const count = await page.evaluate(()=>slides);
  if (!quiet) await seek(.99);
  await toggle.click();
  await wait(()=>!morningMix().ended && morningMix().gain>.11);
  assert.equal(await page.evaluate(()=>slides),count);
  await seek("end");
  await wait(()=>morningMix().ended && morningMix().gain<.001);
  assert.equal(requests.length,1);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log("Morning MP3",width,quiet?"static":"shoji", "opt-in, filter, mute, resume and exit passed");
}
(async()=>{
  await graph(false); await graph(true);
  console.log("Morning sound curves, direction, missing reel, decode, silent seeks and pause passed");
  if (!process.argv.includes("--chrome")) return;
  const browser = await require("playwright-core").chromium.launch({channel:"chrome",args:["--mute-audio"]});
  try {await check(browser,390); await check(browser,1280); await check(browser,375,true);}
  finally {await browser.close();}
})().catch(err=>{console.error(err); process.exitCode=1;});
