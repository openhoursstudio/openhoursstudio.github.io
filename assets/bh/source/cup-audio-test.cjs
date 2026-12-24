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
      const fx={at:document.querySelector(".first-pour").currentTime, offset:args[1],ended:false};
      window.effects.push(fx);
      this.addEventListener("ended",()=>fx.ended=true);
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
    const fx=await page.evaluate(()=>effects);
    assert.equal(fx.filter(f=>f.offset===0).length,1);
    assert(fx.filter(f=>f.offset>=1).every(f=>Math.abs(f.offset-1-f.at)<.04));
    await page.locator(".brew-close").tap();
    await page.waitForFunction(()=>effects.every(f=>f.ended));
    assert.equal(requests,1);
    console.log("OK one opted-in stereo reel, curtain cue, pour follows video and stops on close",fx);
  } finally {await b.close()}
})().catch(err=>{console.error(err); process.exitCode=1});
