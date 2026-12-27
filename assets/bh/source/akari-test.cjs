// The last station clock, doors, journal, studio links and quiet fallback.
const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
const path = require("node:path"), fs = require("node:fs");
const shots = process.env.BH_AKARI_SHOTS;
if (shots) fs.mkdirSync(shots,{recursive:true});
async function check(browser,width,height,lang,quiet) {
  const page = await browser.newPage({viewport:{width,height}, isMobile:width<750, hasTouch:width<750,
    reducedMotion: quiet?"reduce":"no-preference"});
  page.setDefaultTimeout(75000);
  const errors = [];
  page.on("pageerror", e=>errors.push(e.message));
  page.on("console", m=>{ if(m.type()==="error") errors.push(m.text().slice(-160)); });
  page.on("response", r=>{ if(r.status()>=400 && r.url().includes("akari")) errors.push(r.url()) });
  await page.goto(origin+"?lang="+lang+"#process",{waitUntil:"domcontentloaded"});
  const q = sel => page.locator(sel);
  const see = async name => {
    if (shots) await page.screenshot({path:path.join(shots,width+"-"+lang+"-"+name+".jpg"),quality:92});
  };
  await q(".dot span").first().waitFor({state:"attached"});
  if(!quiet) await q(".akari-book.bound").waitFor({state:"attached"});
  await page.evaluate(()=>document.fonts.ready);
  const seek = async (target,offset=0)=>{
    await page.evaluate(async ([selector,n])=>{
      const el=document.querySelector(selector);
      const dest=scrollY+el.getBoundingClientRect().top + (selector===".akari-book"?el.offsetHeight-innerHeight:innerHeight)*n;
      scrollTo({top:dest,behavior:"instant"});
      for(let j=0;j<4;j++) await new Promise(r=>requestAnimationFrame(r));
    },[target,offset]);
  };
  await seek("#process");
  assert.equal(await page.evaluate(()=>document.documentElement.lang),lang);
  if(!quiet){
    await page.waitForFunction(()=>getComputedStyle(document.querySelector(".dial")).opacity>.95);
    await page.evaluate(()=>Promise.all([...document.querySelectorAll(".shoji img")].map(el=>el.decode())));
    await see("door");
    await q(".knock").click();
    await page.waitForFunction(()=>+document.querySelector(".daybreak").dataset.clock>=.94);
    await page.waitForTimeout(300);
  } else {
    assert.equal(await q(".book-select").isVisible(),false);
    assert.equal(await q(".dial").isVisible(),false);
  }
  await q(".lightwell img").evaluate(el=>el.decode());
  await see("morning");
  if(!quiet) {
    await seek("#process",.54);
    const glass = ()=>page.evaluate(()=>document.querySelector(".shoji div").getBoundingClientRect().right);
    const at = await glass();
    assert(at>0 && at<width*.5,"sliding seam: "+at);
    await see("half");
    await seek("#process",.91);
    assert(await glass()<1);
    await seek("#process",.54);
    assert(Math.abs(await glass()-at)<1);
  }
  await seek("#days");
  await q(".print img").first().evaluate(el=>el.decode());
  assert.equal(await q(".day-story").count(),4);
  if(!quiet) {
    for(const n of [1,2,3,4,3,2,1]){
      await seek(".akari-book",(n-.5)/4);
      const metrics = await page.evaluate(n=>{
        const el=document.querySelector(".akari-book");
        const box=s=>el.querySelector(s).getBoundingClientRect();
        const sel="li:nth-child("+n+") ";
        const h=box(".book-head"), f=box(sel+"figure"), t=box(sel+".day-story"), r=box(".book-select");
        return {day:+el.dataset.day,buttons:el.querySelectorAll("button[aria-pressed=true]").length,
          clear: Math.min(f.top,t.top)-h.bottom, below:r.top-Math.max(f.bottom,t.bottom),
          fits:t.right<=innerWidth && t.left>=0 && f.right<=innerWidth && f.left>=0,
          overlap: t.left<f.right && f.left<t.right && f.top<t.bottom && t.top<f.bottom,
          text:+getComputedStyle(el.querySelector(sel+".day-story")).opacity,
          pinned:Math.round(box(".book-leaf").top)};
      },n);
      assert(metrics.day===n && metrics.clear>=0 && metrics.below>=0 && metrics.fits &&
        !metrics.overlap && metrics.text===1 && metrics.buttons===1 && Math.abs(metrics.pinned)<1,
        width+":"+JSON.stringify(metrics));
      if(n===4 || n===2) await see("day"+n);
    }
    await q(".book-select button").last().click();
    await page.waitForFunction(()=>document.querySelector(".akari-book").dataset.day==="4");
    await page.waitForTimeout(490);
    await q(".open-cafe").click({trial:true,timeout:6000});
    await q(".book-select button").last().press("ArrowLeft");
    await page.waitForSelector('.akari-book[data-day="3"]',{state:"attached"});
    await q(".book-select button").nth(2).press("Home");
    await page.waitForSelector('.akari-book[data-day="1"]',{state:"attached"});
  } else {
    assert.equal(await q(".day-story:visible").count(),4);
    assert.equal(await q(".open-cafe").getAttribute("inert"),null);
  }
  await seek("#studio");
  await see("studio");
  assert.equal(await q("#services a").count(),6);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  assert.equal(await q(".shelf article").count(),23);
  await q(".lang").first().evaluate(el=>el.click());
  const switched = lang==="ja"?"Ten days in the studio":"制作の10日間";
  await page.waitForFunction(title=>document.querySelector("#book-title").textContent.trim()===title,switched);
  assert.equal(await q(".open-cafe span").innerText(),lang==="ja"?"Explore a café demo":"喫茶店のデモを見る");
  assert.deepEqual(errors,[]);
  console.log("OK",width,height,lang,quiet?"static":"scroll, taps, arrow keys, reversible screens, studio");
  await page.close();
}
(async()=>{
  const b=await chromium.launch({channel:"chrome",args:["--mute-audio"]});
  let cases=[[390,844,"ja"],[1280,800,"en"],[320,700,"en"],[768,1024,"ja"],[375,667,"ja",true],[1024,680,"en"]];
  const widths=process.argv.slice(2).map(Number);
  try{
    for(const c of cases) if(!widths.length||widths.includes(c[0])){
      try{await check(b,...c)}catch(e){console.error(c,e);process.exitCode=1;for(const x of b.contexts())await x.close()}
    }
  }finally{await b.close()}
})()
