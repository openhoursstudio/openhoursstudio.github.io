// Real page, clock and opt-in. The browser output device alone is muted.
const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18773/";
(async () => {
  const b = await chromium.launch({channel:"chrome",args:["--mute-audio"]});
  try {
    const page = await b.newPage({
      viewport:{width:390,height:844}, isMobile:true, hasTouch:true,
    });
    const files=[], errors=[];
    page.setDefaultTimeout(75000);
    page.on("pageerror", e => errors.push(e.message));
    page.on("request", r => {
      if (r.url().endsWith(".mp3")) files.push(r.url().split("/").pop());
    });
    await page.addInitScript(() => {
      window.lines=[];
      document.addEventListener("bh-local-voice", e => {
        if (e.detail) window.lines.push(e.detail);
      });
    });
    await page.goto(origin+"?lang=ja", {waitUntil:"domcontentloaded"});
    await page.waitForSelector(".bh-score");
    await page.waitForFunction(()=>!document.documentElement.hasAttribute("data-andon"));
    assert.deepEqual(files,[]);
    const sound=page.locator(".bh-score");
    await sound.click();
    await page.waitForFunction(()=>window.lines.includes("gate"));
    for (const name of ["kosame","amayo","shizuku"]) assert(files.includes(name+".mp3"));
    assert(!files.includes("asane.mp3"));
    assert.match(await page.locator(".local-voice").textContent(),/雨宿り/);
    await sound.click();
    await page.waitForFunction(()=>!document.querySelector(".local-voice").textContent);
    await sound.click();
    await page.waitForSelector(".walk.running", {state:"attached"});
    await page.evaluate(()=>scrollTo({top:document.querySelector(".walk").offsetTop +
      22.05 * document.querySelector(".vista").offsetHeight,behavior:"instant"}));
    await page.waitForFunction(()=>window.lines.includes("kissaten"));
    assert.match(await page.locator(".local-voice").textContent(),/窓際/);
    await page.waitForResponse(r=>r.url().endsWith("/asane.mp3"),{timeout:5000}).catch(()=>{});
    assert(files.includes("asane.mp3"));
    await page.evaluate(()=>scrollTo({top:document.body.scrollHeight,behavior:"instant"}));
    await page.waitForFunction(()=>window.lines.includes("footer"),null,{timeout:15000});
    assert.deepEqual(await page.evaluate(()=>window.lines), ["gate","kissaten","footer"]);
    assert.equal(files.length,new Set(files).size);
    await sound.click();
    assert.deepEqual(errors,[]);
    console.log("Opt-in, three JP invitations, quiet rain, two scores and no repeat",files);
  } finally {await b.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
