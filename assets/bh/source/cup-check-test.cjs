// npm run test:cup-check -- [webkit] [slow|rescue]
// Use BH_WEBKIT_PATH for a locally provisioned WebKit executable. This
// checks browser behavior, not the physical screen or a speaker.
const {chromium,webkit}=require("playwright-core");
const assert=require("node:assert/strict");
const origin=process.env.BH_TEST_ORIGIN||"http://127.0.0.1:18901/";
const wk=process.argv.includes("webkit"), slow=process.argv.includes("slow");
const rescue=process.argv.includes("rescue");
const shots=process.env.BH_AKARI_SHOTS;

(async()=>{
  const b=wk ? await webkit.launch({executablePath:process.env.BH_WEBKIT_PATH}) :
    await chromium.launch({channel:"chrome",args:["--mute-audio"]});
  try {
    const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},deviceScaleFactor:2});
    const errors=[];
    p.setDefaultTimeout(40000);
    p.on("pageerror",e=>errors.push(e.message));
    let release, primary=false, parts=0;
    if(slow || rescue) {
      const hold=new Promise(r=>release=r);
      await p.route("**/ichiban-mobile.mp4",async route=>{
        if(!primary){primary=true;await hold}
        else if (rescue) {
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
    assert.equal(rows.length,6);
    assert.match(rows[0],/^\d+ ms$/);
    assert.match(rows[1],/^\d+ ms$/);
    assert.equal(rows[4],hasAudio?"On":"No cue");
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
