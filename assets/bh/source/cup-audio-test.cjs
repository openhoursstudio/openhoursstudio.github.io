// Follow the real decoded foley reel with Chrome output muted. No changes
// to the user's sound level or production code.
const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
function sounds() {
  const bytes=new WeakSet(), clips=new WeakSet();
  const read=Response.prototype.arrayBuffer, decode=BaseAudioContext.prototype.decodeAudioData;
  const start=AudioBufferSourceNode.prototype.start;
  window.effects=[];
  Response.prototype.arrayBuffer=async function(...args) {
    const data=await read.apply(this,args);
    if(this.url.endsWith("/ichiban.mp3")) bytes.add(data);
    return data;
  };
  BaseAudioContext.prototype.decodeAudioData=function(...args) {
    const job=decode.apply(this,args);
    if(bytes.has(args[0]))job.then(b=>{ clips.add(b); window.readyReel=b.duration; },()=>{});
    return job;
  };
  AudioBufferSourceNode.prototype.start=function(...args) {
    if(clips.has(this.buffer)) {
      const stamp=this.context.getOutputTimestamp?.();
      const lead=stamp?.performanceTime && stamp.contextTime ?
        this.context.currentTime-stamp.contextTime-(performance.now()-stamp.performanceTime)/1000 : NaN;
      const latency=lead>=0 && lead<=.18 ? lead :
        Math.min(.18,(this.context.baseLatency||0)+(this.context.outputLatency||0));
      const fx={at:document.querySelector(".first-pour").currentTime, offset:args[1],latency,ended:false};
      window.effects.push(fx);
      this.addEventListener("ended",()=>fx.ended=true);
      // Independent cross-check of the output sample estimate. This is
      // not a microphone or a measurement of a phone's speaker delay.
      if (fx.offset>=1) window.cupClock=()=>{
        const stamp=this.context.getOutputTimestamp?.();
        const video=document.querySelector(".first-pour");
        if (!stamp?.performanceTime || fx.ended || video.paused || video.seeking) return;
        const now=stamp.contextTime+(performance.now()-stamp.performanceTime)/1000;
        return (now-args[0])*this.playbackRate.value+fx.offset-1-video.currentTime;
      };
    }
    return start.apply(this,args);
  };
}
(async()=>{
  const b=await chromium.launch({channel:"chrome",args:["--mute-audio"]});
  try {
    const page=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
    page.setDefaultTimeout(45000);
    await page.addInitScript(sounds);
    let requests=0;
    page.on("request",r=>{if(r.url().endsWith("/ichiban.mp3"))requests++});
    await page.goto((process.env.BH_TEST_ORIGIN||"http://127.0.0.1:18901/")+"?lang=ja#morning",
      {waitUntil:"domcontentloaded"});
    await page.locator(".lightwell .live").waitFor();
    assert.equal(requests,0);
    await page.locator(".bh-score").tap();
    await page.waitForFunction(()=>window.readyReel>10);
    await page.locator(".noren-handle:enabled").tap();
    await page.waitForFunction(()=>effects.some(f=>f.offset>=1));
    await page.waitForFunction(()=>document.querySelector(".first-pour").currentTime>2);
    const drift=await page.evaluate(async()=>{
      const samples=[];
      for (let i=0;i<9;i++) {
        const offset=window.cupClock?.();
        if (Number.isFinite(offset)) samples.push(Math.abs(offset));
        await new Promise(resolve=>setTimeout(resolve,65));
      }
      return samples.sort((a,b)=>a-b);
    });
    if (drift.length) {
      const median=drift[Math.floor(drift.length/2)];
      console.log("Estimated median absolute output gap during pour (ms)",Math.round(median*1000));
      assert(median<.04,"output clock should follow video within 40 ms");
    }
    const film=page.locator(".first-pour");
    await film.evaluate(v=>v.pause());
    await page.waitForFunction(()=>effects.every(f=>f.ended));
    const pausedAt=await film.evaluate(v=>v.currentTime);
    const before=await page.evaluate(()=>effects.length);
    await film.evaluate(v=>v.play());
    await page.waitForFunction(n=>effects.length>n,before);
    assert(await page.evaluate(t=>effects.at(-1).offset>=1+t,pausedAt));
    await page.locator(".bh-score").tap();
    await page.waitForFunction(()=>effects.every(f=>f.ended));
    const mutedAt=await film.evaluate(v=>v.currentTime);
    await page.locator(".bh-score").tap();
    await page.waitForFunction(t=>effects.at(-1).offset>=1+t && !effects.at(-1).ended,mutedAt);
    const fx=await page.evaluate(()=>effects);
    assert.equal(fx.filter(f=>f.offset===0).length,1);
    assert(fx.filter(f=>f.offset>=1).every(f=>Math.abs(f.offset-1-f.at-f.latency)<.04));
    await page.locator(".brew-close").tap();
    await page.waitForFunction(()=>effects.every(f=>f.ended));
    assert.equal(requests,1);
    console.log("OK one opted-in reel and curtain cue, latency-adjusted playback, pause, unmute and close",fx);
  } finally {await b.close()}
})().catch(err=>{console.error(err); process.exitCode=1});
