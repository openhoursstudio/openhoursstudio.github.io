// Run against Chrome with H.264 support. No production debug hooks.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
const shots = process.env.BH_AKARI_SHOTS;
async function check(browser,width,height,mode) {
  const page = await browser.newPage({viewport:{width,height},isMobile:width<550,
    hasTouch:width<550,reducedMotion:mode==="still"?"reduce":"no-preference"});
  const errors = [], req = [], res = [];
  const video = page.locator(".lightwell video");
  const frame = page.locator(".lightwell img");
  page.setDefaultTimeout(45000);
  page.on("pageerror",err=>errors.push(err.message));
  page.on("request",r=>{if(/asa(?:-mobile)?\.mp4|asagao\.mp3/.test(r.url())) req.push(r.url())});
  page.on("response",r=>{if(/asa(?:-mobile)?\.mp4$/.test(r.url())) res.push(r.status())});
  if (mode==="saver") await page.addInitScript(()=>{
    Object.defineProperty(navigator.connection,"saveData",{get:()=>true});
  });
  if (mode==="error") await page.route("**/asa*.mp4",route=>route.abort());
  const seek = sel => page.evaluate(sel=>{
    const el = document.querySelector(sel);
    scrollTo({top:el.getBoundingClientRect().top + scrollY,behavior:"instant"});
  },sel);
  const started = () => page.waitForFunction(()=>{
    const v=document.querySelector(".lightwell video.live");
    return v && !v.paused && v.currentTime>.38 && getComputedStyle(v).opacity==="1";
  },null,{timeout:16000});
  const stopped = () => page.waitForFunction(()=>{
    const v=document.querySelector(".lightwell video");
    return v.paused && getComputedStyle(v).opacity==="0";
  });
  try {
    await page.goto(origin+"?lang="+(width<550?"ja":"en")+(mode==="journey"?"#studio":"#morning"),
      {waitUntil:"domcontentloaded"});
    await page.waitForSelector(".dot span",{state:"attached"});
    await page.evaluate(()=>document.fonts.ready);
    if (mode==="journey"){
      await seek("#studio");
      await stopped();
      assert.equal(req.length,0,"no movie before approaching the chapter");
      await seek("#process");
      await page.waitForFunction(()=>document.querySelector(".lightwell video").hasAttribute("src"));
      await stopped();
      await page.locator(".knock").click();
    }
    await page.waitForFunction(()=>document.querySelector(".lightwell img").naturalWidth>0,null,{timeout:13000});
    await frame.evaluate(i=>i.decode());
    if (["still","saver","error"].includes(mode)) {
      await seek("#morning");
      if (mode==="error") await page.waitForFunction(()=>!!document.querySelector(".lightwell video").error);
      await page.waitForTimeout(420);
      assert.equal(await video.evaluate(v=>!v.classList.contains("live")&&v.paused),true);
      if (mode!=="error") assert.equal(req.length,0);
      assert(await frame.isVisible());
      console.log(mode,width,"poster retained",req.length);
      return;
    }
    await started();
    const metrics = await video.evaluate(v=>{
      const css = getComputedStyle(v);
      const img = v.parentElement.querySelector("img");
      return {inline:v.playsInline && v.muted && v.loop, s:v.currentTime, duration:v.duration,
        crop:css.objectFit==="cover" && css.objectPosition===getComputedStyle(img).objectPosition &&
         img.clientWidth===v.clientWidth && img.clientHeight===v.clientHeight, width:v.videoWidth};
    });
    assert(metrics.inline && metrics.crop && metrics.width===(width<550?1280:1672) && metrics.duration===12);
    assert.deepEqual(errors,[]);
    assert(!req.some(a=>a.endsWith("asagao.mp3")));
    assert(res.some(n=>[200,206].includes(n)));
    const q0 = await video.evaluate(v=>v.getVideoPlaybackQuality().droppedVideoFrames);
    await page.waitForTimeout(2300);
    const quality = await video.evaluate(v=>{
      const q = v.getVideoPlaybackQuality();
      return {t:v.currentTime,total:q.totalVideoFrames,dropped:q.droppedVideoFrames};
    });
    assert((quality.t-metrics.s+12)%12 > .5);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
    if (shots) await page.screenshot({path:shots+"/"+width+"-asa.jpg",quality:90});
    console.log("playing",width,mode,res,quality,"drops after reveal",quality.dropped-q0);
    assert(req.every(r=>r.endsWith(width<550?"/asa-mobile.mp4":"/asa.mp4")));
    if (mode==="direct") {
      const current = await video.evaluate(v=>v.currentSrc);
      const requests = req.length;
      for (const viewport of [{width:height,height:width},{width,height}]) {
        await page.setViewportSize(viewport);
        await page.waitForFunction(()=>Math.abs(document.querySelector("#morning")
          .getBoundingClientRect().top)<3,null,{timeout:5500});
        await started();
      }
      assert.equal(await video.evaluate(v=>v.currentSrc), current);
      assert.equal(req.length,requests,"rotation did not request another movie");
      console.log("portrait, landscape, portrait",width,"same playback source");
    }
    if (mode==="journey"){
      await seek("#process"); await stopped();
      await seek("#morning"); await started();
      await seek("#days"); await stopped();
      await seek("#morning"); await started();
      // The visible motion switch lives in the hero. Exercise its event
      // while the player is onscreen without scrolling back to the hero.
      const toggle = () => page.locator("button.motion").evaluate(button=>button.click());
      await toggle();
      await stopped();
      await toggle();
      await seek("#morning"); await started();
    }
    assert.deepEqual(errors,[]);
  } catch(e) {
    console.error(width,mode,req,res,errors,await video.evaluate(v=>({ready:v.readyState,
      error:v.error?.message,at:v.getBoundingClientRect().top,t:v.currentTime,
      clock:document.querySelector(".daybreak").dataset.clock,body:document.body.className})));
    throw e;
  } finally { await page.close() }
}
(async()=>{
  const b = await chromium.launch({channel:"chrome",args:["--mute-audio"]});
  if (shots) require("node:fs").mkdirSync(shots,{recursive:true});
  try {
    for(const args of [[390,844,"direct"],[1280,800,"journey"],[375,812,"still"],
      [360,740,"saver"],[412,835,"error"]]){
      try{await check(b,...args)}catch(e){console.error(e);process.exitCode=1}
    }
  } finally {await b.close()}
})()
