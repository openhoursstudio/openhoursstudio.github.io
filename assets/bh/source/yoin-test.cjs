// Serve repo root, then node yoin-test.cjs [origin]. Real browser H.264 playback.
const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
const origin=process.argv[2]||process.env.BH_TEST_ORIGIN||"http://127.0.0.1:18901/";
const films=["rocks","noodle","latte","petals","needle","fold"];
async function run(browser,width,mode="normal"){
  const phone=width<500,lang=phone?"ja":"en";
  const page=await browser.newPage({viewport:{width,height:phone?829:802},isMobile:phone,hasTouch:phone,
    reducedMotion:mode==="reduced"?"reduce":"no-preference"});
  const errors=[],files=[];
  const film=s=>s.includes("/yoin/")&&s.endsWith(".mp4");
  page.setDefaultTimeout(45000);
  page.on("pageerror",err=>errors.push(err.message));
  page.on("request",r=>{if(film(r.url()))files.push(r.url().split("/").pop())});
  page.on("response",r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
  if(mode==="economy")await page.addInitScript(()=>Object.defineProperty(navigator.connection,"saveData",{get:()=>true}));
  const q=s=>page.locator("#yoin "+s);
  const showing=async name=>{
    const url=name+(phone?"-m":"")+".mp4";
    await page.waitForFunction(url=>{
      const v=document.querySelector("#yoin [data-projected] video");
      return v&&v.currentSrc.endsWith("/"+url)&&v.currentTime>0&&!v.paused&&v.muted&&v.playsInline&&v.loop;
    },url);
    assert.equal(await page.locator("video.yoin-player").count(),1);
    assert.equal(await q(".yoin-view").getAttribute("data-reel"),name);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  };
  try{
    await page.goto(origin+"?lang="+lang+"&film=rocks#walk",{waitUntil:"domcontentloaded"});
    await page.locator("#yoin[open]").waitFor();
    assert.equal(await q("h2").textContent(),phone?"氷の音":"On the rocks");
    if(mode!=="normal"){
      await page.waitForTimeout(620);
      assert.deepEqual(files,[]);
      await q(".transport").click();
      await showing("rocks");
      await q(".next").click();
      await page.waitForTimeout(330);
      assert.equal(await q("video").count(),0);
      assert.deepEqual([...new Set(files)],["rocks-m.mp4"]);
    } else {
      await showing(films[0]);
      await q(".transport").click();
      assert.equal(await q("video").evaluate(v=>v.paused),true);
      await q(".transport").click();
      await showing(films[0]);
      for(let i=1;i<films.length;i++){
        if(i===1){
          await page.mouse.move(width*.8,300);
          await page.mouse.down();
          await page.mouse.move(width*.42,300,{steps:5});
          await page.mouse.up();
        }else if(i===2)await page.keyboard.press("ArrowRight");
        else await q(".next").click();
        await showing(films[i]);
      }
      assert.deepEqual([...new Set(files)],films.map(n=>n+(phone?"-m":"")+".mp4"));
      await q(".next").click();
      await showing("rocks");
      await page.keyboard.press("Escape");
      await page.locator("#yoin[open]").waitFor({state:"detached"});
      const open=page.locator("[data-example=bar] .yoin-open");
      await open.waitFor();
      await page.waitForSelector(".glass-take[data-projected] video");
      await open.click();
      await showing("rocks");
      await q(".dismiss").click();
      await page.waitForFunction(()=>document.activeElement?.classList.contains("yoin-open"));
      // Detail / room must round trip without remounting the demo.
      for (const [shop,stop,name] of [["hotaru",4.96,"noodle"],["kaede",9.34,"latte"]]) {
        await page.evaluate(n=>scrollTo({
          top:document.querySelector(".walk").offsetTop+n*document.querySelector(".vista").offsetHeight,
          behavior:"instant"}),stop);
        const section=page.locator("[data-example="+shop+"]");
        const room=section.locator(".yoin-return");
        const screen=section.locator(".counter-take[data-reel="+name+"][data-projected]");
        await screen.waitFor();
        await room.click();
        await section.locator(".counter-take video").waitFor({state:"detached"});
        await room.click();
        await screen.waitFor();
      }
      assert.equal(await page.evaluate(()=>document.body.dataset.sound),"off");
    }
    assert.deepEqual(errors,[]);
    console.log("OK",width,lang,mode,[...new Set(files)].join(", "));
  }finally{await page.close()}
}
(async()=>{
  const browser=await chromium.launch({channel:"chrome",args:["--mute-audio","--enable-unsafe-swiftshader"]});
  try {
    await run(browser,393);
    await run(browser,1366);
    await run(browser,375,"reduced");
    await run(browser,390,"economy");
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
