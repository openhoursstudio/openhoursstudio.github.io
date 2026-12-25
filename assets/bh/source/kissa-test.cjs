// node kissa-test.cjs [390 1280 375] · Chrome with H.264 support
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
const shots = process.env.BH_AKARI_SHOTS;
const coffee = /ichiban[^/]*\.mp4$/;
const movie = /\/(?:asa(?:-mobile)?|ichiban[^/]*)\.mp4$/;

async function check(browser,width,height,still=false) {
  const phone = width < 550, lang = phone ? "ja" : "en";
  const page = await browser.newPage({viewport:{width,height}, isMobile:phone, hasTouch:phone,
    reducedMotion:still ? "reduce" : "no-preference"});
  page.setDefaultTimeout(45000);
  const errors = [], requests = [];
  page.on("pageerror", e=>errors.push(e.message));
  page.on("request", r=>{
    const path = new URL(r.url()).pathname;
    if (movie.test(path)) requests.push(path);
  });
  const handle = page.locator("button.noren-handle");
  const pour = page.locator("video.first-pour");
  const active = page.locator(".daybreak[data-brewing]");
  const use = button => phone ? button.tap() : button.click();
  const wait = (fn,timeout=45000) => page.waitForFunction(fn,null,{timeout});
  const playing = () => wait(()=>{
    const v = document.querySelector(".lightwell video.live");
    return v && !v.paused && v.readyState >= 2;
  });
  const ready = () => wait(()=>{
    const h = document.querySelector("button.noren-handle");
    if (!h || h.disabled) return false;
    const r = h.getBoundingClientRect();
    return r.width>0 && r.height>0 && getComputedStyle(h).opacity>0 &&
      h.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
  },9000);
  const capture = async name => {
    if (shots) await page.screenshot({path:shots+"/"+width+"-kissa-"+name+".jpg",quality:92});
  };
  const closed = async () => {
    await active.waitFor({state:"detached"});
    await wait(()=>document.querySelector(".first-pour").paused,5000);
  };
  try {
    await page.goto(origin+"?lang="+lang+"#morning",{waitUntil:"domcontentloaded"});
    await page.locator(".dot span").first().waitFor({state:"attached"});
    if (!still) await playing();
    await ready();
    assert.equal(await page.evaluate(()=>document.documentElement.lang),lang);
    await capture("street");
    assert(await pour.evaluate(v=>v.paused && !v.played.length && v.currentTime<.08),"preloading must not play the film");
    if(phone && !still) {
      assert(await pour.evaluate(v=>v.preload==="auto" && v.src.endsWith("ichiban-mobile.mp4")));
      assert(!requests.some(r=>r.endsWith("/ichiban.mp4")),"desktop clip fetched on phone");
    } else assert(!requests.some(r=>coffee.test(r)),"no speculative video on desktop or reduced motion");
    await use(handle);
    await active.waitFor({state:"attached"});
    if (still) {
      const image = page.locator(".brew-still");
      await image.waitFor({state:"visible"});
      await image.evaluate(img=>img.decode());
      await capture("still");
      await use(page.locator(".brew-close"));
      await closed();
      assert.deepEqual(requests,[],"motion preference must prevent both movie requests");
    } else {
      await wait(()=>document.querySelector(".lightwell video").paused,5000);
      await wait(()=>{
        const v = document.querySelector(".first-pour");
        return v.currentTime>2 && !v.paused && v.readyState>=2;
      });
      assert(requests.some(r=>coffee.test(r)),"missing coffee movie");
      assert(await pour.evaluate(v=>v.muted && v.playsInline && !v.loop &&
        Math.abs(v.duration-9)<.1 && v.videoWidth>0));
      await capture("pour");
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
      await wait(()=>document.querySelector(".first-pour").ended);
      await capture("served");
      await use(page.locator(".brew-replay"));
      await wait(()=>{
        const v = document.querySelector(".first-pour");
        return !v.paused && v.currentTime>0 && v.currentTime<5;
      });
      await use(page.locator(".brew-close"));
      await closed();
      await playing();
      await ready();
      await handle.press("Enter");
      await active.waitFor({state:"attached"});
      await page.keyboard.press("Escape");
      await closed();
      await wait(()=>document.activeElement?.matches(".noren-handle"),5000);
      await ready();

      async function touchDrag(vertical) {
        // Native touch dispatch exercises pan-y, pointer capture and cancellation.
        const r = await handle.boundingBox(), x = r.x+r.width/2, y = r.y+r.height/2;
        const cdp = await page.context().newCDPSession(page);
        const touch = (type,dx=0,dy=0) => cdp.send("Input.dispatchTouchEvent",{
          type, touchPoints:type==="touchEnd" ? [] : [{x:x+dx,y:y+dy}]
        });
        await touch("touchStart");
        const dx = vertical ? 0 : (x > 110 ? -12 : 12);
        const dy = vertical ? (y > 140 ? -16 : 16) : 0;
        for(let i=1;i<=8;i++) await touch("touchMove",dx*i,dy*i);
        await touch("touchEnd");
        await cdp.detach();
      }
      if (phone) {
        await touchDrag(false);
      } else {
        const r = await handle.boundingBox(), x = r.x+r.width/2, y = r.y+r.height/2;
        await page.mouse.move(x,y);
        await page.mouse.down();
        await page.mouse.move(x+(x<width-105 ? 96 : -96),y,{steps:10});
        await page.mouse.up();
      }
      await active.waitFor({state:"attached",timeout:5000});
      await page.locator("#days").evaluate(el=>el.scrollIntoView({behavior:"instant"}));
      await closed();
      if (phone) {
        await page.locator("#morning").evaluate(el=>el.scrollIntoView({behavior:"instant"}));
        await playing();
        await ready();
        const before = await page.evaluate(()=>scrollY);
        await touchDrag(true);
        await page.waitForFunction(y=>Math.abs(scrollY-y)>20,before,{timeout:3500});
        assert.equal(await active.count(),0,"vertical swipes scroll without opening the curtain");
      }
    }
    assert.deepEqual(errors,[]);
    console.log("OK",width,lang,still?"reduced-motion still":"pour, replay, close, Escape, drag and scroll exit");
  } catch(e) {
    console.error(width,requests,errors,await page.evaluate(()=>({
      clock:document.querySelector(".daybreak")?.dataset.clock,
      coffee:document.querySelector(".first-pour")?.currentTime,
      focused:document.activeElement?.className
    })));
    throw e;
  } finally {await page.close();}
}

(async()=>{
  const widths = process.argv.slice(2).map(Number);
  if (shots) require("node:fs").mkdirSync(shots,{recursive:true});
  const browser = await chromium.launch({channel:"chrome",args:["--mute-audio"]});
  try {
    for (const c of [[390,844],[1280,800],[375,812,true]]) {
      if (widths.length && !widths.includes(c[0])) continue;
      try {await check(browser,...c);} catch(e){console.error(e);process.exitCode=1;}
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
