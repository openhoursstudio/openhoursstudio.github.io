// npm run test:cup-check -- [webkit] [prime|slow|rescue] [one-frame]
// Use BH_WEBKIT_PATH for a locally provisioned WebKit executable. This
// checks browser behavior, not the physical screen or a speaker.
const {chromium,webkit}=require("playwright-core");
const assert=require("node:assert/strict");
const origin=process.env.BH_TEST_ORIGIN||"http://127.0.0.1:18901/";
const wk=process.argv.includes("webkit"), slow=process.argv.includes("slow");
const prime=process.argv.includes("prime");
const rescue=process.argv.includes("rescue");
const oneFrame=process.argv.includes("one-frame");
const shots=process.env.BH_AKARI_SHOTS;

(async()=>{
  const b=wk ? await webkit.launch({executablePath:process.env.BH_WEBKIT_PATH}) :
    await chromium.launch({channel:"chrome",args:["--mute-audio"]});
  try {
    const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},deviceScaleFactor:2});
    const errors=[];
    p.setDefaultTimeout(40000);
    p.on("pageerror",e=>errors.push(e.message));
    if(oneFrame) await p.addInitScript(()=>{
      // Reproduce the iPhone's final "0 / 1" without affecting playback.
      const read=HTMLVideoElement.prototype.getVideoPlaybackQuality;
      HTMLVideoElement.prototype.getVideoPlaybackQuality=function(){
        return this.classList.contains("first-pour")
          ? {totalVideoFrames:this.ended?1:0,droppedVideoFrames:0} : read?.call(this);
      };
    });
    let release, parts=0;
    if(prime) {
      // Hold the first request as long as the slow iPhone sample. The
      // lane should hide the transfer without starting the coffee reel.
      assert(!wk && !rescue && !slow);
      await p.route("**/ichiban-mobile.mp4",async route=>{
        if(++parts===1) await new Promise(resolve=>setTimeout(resolve,2046));
        await route.continue().catch(()=>{});
      });
    }
    if(slow || rescue) {
      const hold=new Promise(r=>release=r);
      await p.route("**/ichiban-mobile.mp4",async route=>{
        // A preloaded movie may issue more than one native byte probe.
        // Only let the recovery fetches through while the decoder is held.
        if(!rescue || route.request().resourceType()!=="fetch") await hold;
        else {
          const range=/^bytes=(\d+)-(\d+)$/.exec(route.request().headers().range);
          assert(range && +range[2]-range[1]<65536);
          parts++;
        }
        await route.continue().catch(()=>{});
      });
    }
    const clip=p.locator(".first-pour"), result=p.locator(".cup-check");
    const snap=async name=>{
      if(shots) await p.screenshot({path:shots+"/"+(wk?"webkit":"chrome")+"-"+name+".jpg",quality:90});
    };
    await p.goto(origin+"?lang=en&cupcheck=1#morning",{waitUntil:"domcontentloaded"});
    await result.waitFor({state:"attached"});
    const hasAudio=await p.evaluate(()=>!!(window.AudioContext||window.webkitAudioContext));
    if(hasAudio) {
      await p.locator(".bh-score").tap();
      await p.waitForSelector(".bh-score[aria-pressed=true]");
    }
    const handle=p.locator(".noren-handle:enabled");
    await handle.waitFor();
    await p.waitForFunction(()=>document.querySelector(".brew-still")?.naturalWidth>0);
    if(prime) {
      assert(parts>0,"no film preload during the lane");
      assert(await clip.evaluate(v=>v.paused && v.readyState>=2 && v.played.length===0));
    }
    await handle.tap();
    await p.locator(".brew.inside").waitFor();
    if(slow) {
      await p.locator(".noren-sweep").waitFor({state:"hidden"});
      await p.waitForTimeout(540);
      assert(await p.locator(".brew-still").evaluate(e=>e.src.endsWith("ichiban-start.webp")
        &&getComputedStyle(e).visibility==="visible"&&e.naturalWidth>0));
      await snap("hold");
      release();
    }
    await p.waitForFunction(()=>document.querySelector(".first-pour.visible")?.currentTime>1.3);
    if(rescue) {
      release();
      assert(await clip.evaluate(v=>v.src.startsWith("blob:")));
      assert.equal(parts,Math.ceil(require("node:fs").statSync(require("node:path")
        .join(__dirname,"../ichiban-mobile.mp4")).size/61440));
    }
    await snap("live");
    if(!slow && !rescue) {
      await p.evaluate(()=>window.dispatchEvent(new Event("pagehide")));
      const before=await clip.evaluate(v=>v.currentTime);
      assert(await clip.evaluate(v=>v.paused));
      await p.waitForTimeout(160);
      await p.evaluate(()=>window.dispatchEvent(new Event("pageshow")));
      await p.waitForFunction(t=>document.querySelector(".first-pour").currentTime>t+.25,before);
    }
    await result.waitFor({state:"visible"});
    const rows=await result.locator("dd").allTextContents();
    assert.equal(rows.length,8);
    assert.match(rows[0],/^\d+ ms$/);
    assert.match(rows[1],/^\d+ ms$/);
    const labels=await result.locator("dt").allTextContents();
    assert.notEqual(rows[2],"0 / 1");
    if(oneFrame) assert.equal(labels[2],"Frames observed");
    if(oneFrame && !wk) assert(Number(rows[2])>1,"frame callbacks must remain available");
    assert.equal(rows[4],hasAudio?"On":"No cue");
    assert.match(rows[6],/^(\d+ ms|—)$/);
    if(prime) assert.equal(rows[6],"0 ms","first motion should precede the end of the curtain");
    if(!wk && (slow || rescue)) assert(parseInt(rows[6])>=450,"measure the delay after the curtain");
    assert.match(rows[7],/^\d+ ms$/);
    assert(parseInt(rows[7])<=parseInt(rows[0]));
    assert(await clip.evaluate(v=>v.ended && v.playsInline));
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await snap("results");
    console.log(wk?"WebKit":"Chrome", rescue?"recovered":slow?"late film":"pagehide / pageshow",rows);
    await result.locator("button").tap();
    await result.waitFor({state:"hidden"});
    await p.locator(".brew-replay").tap();
    await p.waitForFunction(()=>document.querySelector(".first-pour.visible")?.currentTime>.18);
    await p.locator(".brew-close").tap();
    await handle.waitFor();
    await p.waitForFunction(()=>!document.querySelector(".lightwell video").paused);
    assert.equal(await result.isVisible(),false);
    assert.deepEqual(errors,[]);
  } finally {await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
