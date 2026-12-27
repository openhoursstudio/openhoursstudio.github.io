// node hito-test.cjs [origin/] [screenshot folder] [393|1366|375|390|320]
// Run against the compiled site. Uses actual inline H.264 playback and native controls.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const origin = process.argv[2] || process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
const dir = path.resolve(process.argv[3] || process.env.BH_HITO_DIR || path.join(require("node:os").tmpdir(),"bh-hito"));
const cast = ["bar","kanpai","hotaru","kaede","hanabiyori","onkei"];
const cases = [[393,829,"normal"],[1366,800,"normal"],[375,812,"reduce"],[390,844,"blocked"],[320,640,"save"]];
fs.mkdirSync(dir,{recursive:true});

async function tour(browser,[width,height,mode]) {
  const phone=width<500, lang=phone?"ja":"en";
  const page=await browser.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,
    reducedMotion:mode==="reduce"?"reduce":"no-preference"});
  page.setDefaultTimeout(30000);
  const errors=[], files=[], blocked=[];
  page.on("pageerror",err=>errors.push(err.message));
  page.on("response",r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
  page.on("request",r=>{
    const url=new URL(r.url());
    if(url.pathname.includes("/hito/")&&url.pathname.endsWith(".mp4"))files.push(path.basename(url.pathname));
  });
  if(mode==="save")await page.addInitScript(()=>Object.defineProperty(navigator.connection,"saveData",{get:()=>true}));
  if(mode==="blocked")await page.route("**/hito/kaede.mp4*",r=>{
    blocked.push(r.request().url());
    return r.abort();
  });
  const host=page.locator("#yoin"), view=host.locator(".yoin-view");
  const hit=locator=>phone?locator.tap():locator.click();
  const press=name=>hit(host.locator("."+name));
  const opened=()=>page.locator("#yoin.people-film[open]").waitFor();
  async function shot(label) {
    await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>
      a.effect?.target?.matches("#yoin,.hito-open")&&a.effect.getTiming().iterations===1
    ).map(a=>a.finished.catch(()=>{}))));
    await page.screenshot({path:path.join(dir,width+"-"+label+".png")});
  }
  async function layout() {
    const issues=await page.evaluate(()=>{
      const dialog=document.querySelector("#yoin[open]");
      const bad=[];
      if(document.documentElement.scrollWidth>innerWidth)bad.push("page overflow");
      if(dialog.scrollWidth>dialog.clientWidth+1)bad.push("dialog overflow");
      const visible=[];
      for(const node of dialog.querySelectorAll("button,h2")){
        const box=node.getBoundingClientRect();
        if(!box.width||!box.height||getComputedStyle(node).visibility==="hidden")continue;
        if(box.x<-.5||box.y<-.5||box.right>innerWidth+.5||box.bottom>innerHeight+.5)
          bad.push(node.outerHTML.slice(0,100));
        if(node.tagName!=="BUTTON")continue;
        for(const [prev,b] of visible)if(Math.min(box.right,b.right)-Math.max(box.left,b.left)>1 &&
          Math.min(box.bottom,b.bottom)-Math.max(box.top,b.top)>1)bad.push(node.className+" overlaps "+prev);
        visible.push([node.className,box]);
      }
      return bad;
    });
    assert.deepEqual(issues,[]);
  }
  async function still(name) {
    await opened();
    assert.equal(await host.locator(".people").getAttribute("aria-pressed"),"true");
    assert.equal(await view.getAttribute("data-reel"),name);
    const url=await view.evaluate(async node=>{
      const match=getComputedStyle(node).backgroundImage.match(/url\(["']?([^)"']+)["']?\)/);
      if(!match)return "";
      const img=new Image();
      img.src=match[1];
      await img.decode();
      return img.src;
    });
    assert(new URL(url).pathname.endsWith("/hito/"+name+".webp"),url);
    await layout();
  }
  async function playing(name) {
    await opened();
    await page.waitForFunction(name=>{
      const video=document.querySelector("#yoin [data-projected] video");
      return video && new URL(video.currentSrc).pathname.endsWith("/hito/"+name+".mp4") &&
        video.currentTime>0 && video.muted && video.playsInline && !video.paused;
    },name);
    assert.equal(await view.getAttribute("data-reel"),name);
    assert.equal(await page.locator("video.yoin-player").count(),1);
    assert.equal(await host.locator("video").count(),1);
    assert(await host.locator("video").evaluate(v=>Math.abs(v.videoWidth/v.videoHeight-4/3)<.03));
    await layout();
  }
  async function approach(position,name) {
    await page.evaluate(n=>{
      const start=document.querySelector(n<0?".flight":".walk").offsetTop;
      scrollTo({top:start+Math.abs(n)*document.querySelector(".vista").offsetHeight,behavior:"instant"});
    },position);
    await page.waitForFunction(n=>{
      const data=document.querySelector(".passage").dataset;
      return n<0?Math.abs(+data.travel-(-n-.583)/5.65)<.006:Math.abs(+data.walk-n)<.025;
    },position);
    const button=page.locator(".hito-open:visible");
    await button.waitFor();
    const box=await button.boundingBox();
    assert(box && box.width>=44 && box.height>=44 && box.x>=0 && box.y>=0 &&
      box.x+box.width<=width+.5 && box.y+box.height<=height+.5,JSON.stringify(box));
    await shot("walk-"+name);
    await hit(button);
    await playing(name);
    await shot("film-"+name);
  }
  async function close() {
    await press("dismiss");
    await host.waitFor({state:"hidden"});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  }
  try {
    const home=new URL("?lang="+lang,origin).href;
    const direct=home+"&film=people-kaede#walk";
    if(mode==="normal"){
      await page.goto(home,{waitUntil:"domcontentloaded"});
      await page.waitForFunction(()=>document.querySelector(".flight.night-run .komichi") &&
        !document.querySelector("#andon[open]"));
      assert.deepEqual(files,[]);
      await approach(-8.3,"bar");
      assert.deepEqual([...new Set(files)],["bar.mp4"]);
      await press("transport");
      assert(await view.locator("video").evaluate(v=>v.paused));
      await press("transport");
      await playing("bar");
      for(const name of cast.slice(1)){
        await press("next");
        await playing(name);
        await shot("film-"+name);
      }
      assert.deepEqual([...new Set(files)],cast.map(n=>n+".mp4"));
      await press("next");
      await playing("bar");
      await press("prev");
      await playing("onkei");
      for(const key of ["outside","inside"]){
        await press(key);
        assert.equal(await host.locator("."+key).getAttribute("aria-pressed"),"true");
        await page.waitForFunction(dir=>{
          const v=document.querySelector("#yoin [data-projected] video");
          return v&&v.currentSrc.includes(dir)&&!v.paused;
        },key==="outside"?"/komichi/":"/yoin/");
        assert.equal(await page.locator("video.yoin-player").count(),1);
      }
      await press("people");
      const name=await view.getAttribute("data-reel");
      assert(cast.includes(name));
      await playing(name);
      await close();
      await approach(-7.04,"kanpai");
      await close();
      await approach(3.72,"hotaru");
      await close();
      await approach(8.22,"kaede");
      await close();
      await approach(12.62,"hanabiyori");
      await close();
      await approach(17.02,"onkei");
      await close();
      await page.goto(direct,{waitUntil:"domcontentloaded"});
      await playing("kaede");
      await close();
    }else{
      await page.goto(direct,{waitUntil:"domcontentloaded"});
      await still("kaede");
      if(mode==="blocked"){
        await page.waitForFunction(()=>document.querySelector("#yoin .transport")?.getAttribute("aria-label")==="再生");
        assert(blocked.length>0);
        assert.equal(await host.locator("[data-projected]").count(),0);
        await shot("blocked");
        await press("next");
        await playing("hanabiyori");
      }else{
        await shot(mode);
        assert.deepEqual(files,[]);
        await press("transport");
        await playing("kaede");
        await press("next");
        await still("hanabiyori");
        assert.equal(await host.locator("video").count(),0);
        assert.deepEqual([...new Set(files)],["kaede.mp4"]);
      }
      await close();
    }
    assert.deepEqual(errors,[]);
    assert.equal(await page.evaluate(()=>document.body.dataset.sound),"off");
    console.log("OK",width,lang,mode,[...new Set(files)].join(", "));
  }catch(error){
    console.error(width,mode,errors,files);
    await page.screenshot({path:path.join(dir,width+"-failure.png")}).catch(()=>{});
    throw error;
  }finally{await page.close()}
}
(async()=>{
  const selected=cases.filter(([w])=>!process.argv[4]||+process.argv[4]===w);
  assert(selected.length,"Unknown test viewport");
  const browser=await chromium.launch({channel:"chrome",...(process.env.BH_PROXY?{proxy:{server:process.env.BH_PROXY}}:{}),args:["--mute-audio","--enable-unsafe-swiftshader"]});
  try{for(const scenario of selected)await tour(browser,scenario)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
