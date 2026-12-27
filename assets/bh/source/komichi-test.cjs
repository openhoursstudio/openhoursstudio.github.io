// node komichi-test.cjs [preview URL] — native Chrome H.264, no third-party actions.
const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
const origin=process.argv[2]||process.env.BH_TEST_ORIGIN||"http://127.0.0.1:18901/";
const stops=[["lane",-.092],["propaganda",-.77],["hotaru",2.76],
  ["kaede",7.01],["hanabiyori",11.52],["onkei",15.84],["asa",20.41]];
async function run(browser,width,mode="normal"){
  const mobile=width<500;
  const page=await browser.newPage({viewport:{width,height:mobile?829:802},isMobile:mobile,hasTouch:mobile,
    reducedMotion:mode==="reduce"?"reduce":"no-preference"});
  const errors=[],requested=[];
  page.setDefaultTimeout(45000);
  page.on("pageerror",err=>errors.push(err.message));
  page.on("request",r=>{if(r.url().includes("/komichi/"))requested.push(r.url().split("/").pop())});
  page.on("response",r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
  if(mode==="save")await page.addInitScript(()=>Object.defineProperty(navigator.connection,"saveData",{get:()=>true}));
  const q=s=>page.locator("#yoin "+s);
  const at=x=>page.evaluate(x=>{
    const ref=document.querySelector(x<0?".flight":".walk");
    scrollTo({top:ref.offsetTop+(x<0?.583-5.65*x:x)*document.querySelector(".vista").offsetHeight,behavior:"instant"});
  },x);
  const shot=async label=>{
    if(process.env.BH_STILLS)await page.screenshot({path:process.env.BH_STILLS+"/"+width+label+".jpg",quality:88});
  };
  const playing=async(name,modal=false)=>{
    await page.waitForFunction(([selector,url])=>{
      const v=document.querySelector(selector);
      return v&&v.currentSrc.endsWith("/"+url)&&v.currentTime>0&&!v.paused&&v.muted&&v.playsInline&&v.loop;
    },[modal?"#yoin [data-projected] video":".passage[data-komichi] .komichi-take[data-projected] video",name+(mobile?"-m":"")+".mp4"]);
    assert.equal(await page.locator("video.yoin-player").count(),1);
    const dimensions=await page.locator("video.yoin-player").evaluate(v=>[v.videoWidth,v.videoHeight]);
    if(stops.some(([take])=>take===name)){
      if(mobile)assert.deepEqual(dimensions,[648,1188],"Expected the portrait master for "+name);
      else assert(dimensions[0]>dimensions[1],"Expected landscape for "+name);
    }
    // A decoded frame can still be dissolving over the previous poster.
    if(!modal)await page.waitForFunction(()=> {
      const shot=document.querySelector(".komichi-take[data-projected]");
      return shot && getComputedStyle(shot).opacity==="1";
    });
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  };
  try{
    const home=origin+"?lang="+(mobile?"ja":"en");
    if(mode!=="normal"){
      await page.goto(home+"&film=lane#walk",{waitUntil:"domcontentloaded"});
      await page.locator("#yoin[open]").waitFor();
      await page.waitForTimeout(500);
      assert(!requested.some(x=>x.endsWith(".mp4")));
      await q(".transport").click();
      await playing("lane",true);
      await q(".dismiss").click();
      await at(-.092);
      await page.waitForTimeout(650);
      assert.equal(await page.locator(".komichi video").count(),0);
    }else{
      await page.goto(home,{waitUntil:"domcontentloaded"});
      await page.locator(".hero.live-plaza").waitFor();
      await page.waitForFunction(()=>!document.querySelector("#andon[open]"));
      assert(!requested.some(x=>x.endsWith(".mp4")));
      await shot("hero");
      for(const [name,x] of stops){
        await at(x);
        await playing(name);
        assert.equal(await page.locator(".bh-invite:visible").count(),0);
        await shot(name);
        console.log(width,name);
        if(name==="lane"){
          await page.locator(".komichi-open").click();
          await playing("lane",true);
          await q(".next").click();await playing("propaganda",true);
          await q(".inside").click();await playing("rocks",true);
          await q(".outside").click();await playing("propaganda",true);
          await q(".dismiss").click();await playing("lane");
          await at(-.248);
          await page.locator(".komichi").waitFor({state:"hidden"});
        }
        if(name==="propaganda"){
          await at(.65);
          await page.locator(".komichi").waitFor({state:"hidden"});
          await page.locator("[data-example=bar] .yoin-open").waitFor();
        }
      }
      await at(7.01);await playing("kaede");
      await at(4.96);
      await page.locator(".komichi").waitFor({state:"hidden"});
      assert.equal(await page.locator(".passage[data-insert],.passage[data-komichi]").count(),0);
      assert.deepEqual([...new Set(requested.filter(n=>n.endsWith(".mp4")))].sort(),
        stops.map(([name])=>name+(mobile?"-m":"")+".mp4").sort());
      await page.goto(home+"&film=lane#walk",{waitUntil:"domcontentloaded"});
      await playing("lane",true);
      // First key on a hash deep link, before any click or tap on controls.
      await page.keyboard.press("ArrowRight");
      await playing("propaganda",true);
      await page.keyboard.press("ArrowLeft");
      await playing("lane",true);
      await page.keyboard.press("Escape");
      await page.locator("#yoin[open]").waitFor({state:"detached"});
      for(const x of [-.151,2.4,3.17]){
        await at(x);
        await page.waitForTimeout(1000);
        const opacity=await page.locator(".komichi").evaluate(el=>getComputedStyle(el).opacity);
        assert(["0","1"].includes(opacity),"Held between exposures "+x);
      }
    }
    assert.deepEqual(errors,[]);
    console.log("OK",width,mode);
  }catch(err){
    console.error(width,mode,errors,requested.slice(-6),await page.evaluate(()=>[
      document.querySelector(".passage")?.dataset,document.querySelector(".komichi")?.dataset,
      document.querySelector("video.yoin-player")?.currentSrc,document.querySelector("#yoin")?.open]));
    throw err;
  }finally{await page.close()}
}
(async()=>{
  const opts={channel:"chrome",args:["--mute-audio","--enable-unsafe-swiftshader"]};
  if(process.env.BH_PROXY)opts.proxy={server:process.env.BH_PROXY};
  const b=await chromium.launch(opts);
  try{
    await run(b,393);await run(b,1366);
    await run(b,375,"reduce");await run(b,390,"save");
  }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
