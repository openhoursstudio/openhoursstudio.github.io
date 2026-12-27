// node hito-model-test.cjs [origin] [proof directory]
const assert=require("node:assert/strict"),path=require("node:path"),fs=require("node:fs");
const { chromium }=require("playwright-core");
const origin=process.argv[2]||"http://127.0.0.1:18901/";
const folder=process.argv[3]||path.join(require("node:os").tmpdir(),"bh-model-check");
fs.mkdirSync(folder,{recursive:true});
async function check(browser,width,height,blocked=false){
  const page=await browser.newPage({viewport:{width,height},isMobile:width<580,hasTouch:width<580,
    reducedMotion:blocked?"reduce":"no-preference"});
  const errors=[],files=[];
  const dir="#yoin",model=page.locator(dir+" .hito-model"),stage=page.locator(dir+" .hito-place");
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(/GL_INVALID|THREE.WebGLProgram|shader error|THREE.WARNING|Multiple instances of Three/i.test(m.text()))errors.push(m.text().slice(-200))});
  page.on("request",r=>{if(r.url().includes("kaede.glb"))files.push(r.url())});
  if(blocked)await page.route("**/kaede.glb",r=>r.abort());
  const shot=label=>page.screenshot({path:path.join(folder,width+"-"+label+".png")});
  try{
    await page.goto(new URL("?lang="+(width<580?"ja":"en")+"&film=people-kaede#walk",origin).href,{waitUntil:"domcontentloaded"});
    await model.waitFor({state:"visible"});
    assert.equal(files.length,0);
    await model.click();
    if(blocked){
      await page.waitForFunction(()=>document.querySelector("#yoin .hito-status").innerText.includes("読み込めません"));
      assert(!await stage.isVisible());
      await shot("offline");
    }else{
      await page.locator("#yoin[data-model=ready] canvas").waitFor({state:"visible",timeout:35000});
      assert.equal(files.length,1);
      assert(await page.locator("#yoin video").evaluate(v=>v.paused));
      await page.waitForTimeout(540);await shot("front");
      const b=await stage.boundingBox();
      await page.mouse.move(b.x+b.width*.5,b.y+b.height*.53);
      await page.mouse.down();
      await page.mouse.move(b.x+b.width*.62,b.y+b.height*.53,{steps:5});await page.mouse.up();
      await page.waitForTimeout(350);
      assert(+await stage.getAttribute("aria-valuenow")>14);
      await stage.press("Home");assert.equal(await stage.getAttribute("aria-valuenow"),"0");
      await stage.press("ArrowRight");assert(+await stage.getAttribute("aria-valuenow")>0);
      assert.equal(await page.locator("#yoin .yoin-view").getAttribute("data-reel"),"kaede");
      await page.waitForTimeout(815);await shot("bow");
      const rest=()=>page.waitForFunction(()=>document.querySelector("#yoin .hito-place")?.dataset.bow==="rest");
      await rest();
      await stage.press("Enter");
      assert.equal(await stage.getAttribute("data-bow"),"playing");
      await model.click();
      await page.waitForFunction(()=>document.querySelector("#yoin [data-projected] video")?.paused===false);
      assert.equal(await stage.locator("canvas").count(),0);
      await model.click();
      await page.locator("#yoin .next").click();
      await page.waitForTimeout(350);
      assert(!await stage.isVisible());
      assert.equal(await page.locator("#yoin .yoin-view").getAttribute("data-reel"),"hanabiyori");
    }
    await page.locator("#yoin .dismiss").click();
    assert.deepEqual(errors,[]);
    console.log("OK",width,blocked?"fallback":"bow / swivel / return / interrupted load");
  }catch(e){console.error(errors,files);await shot("error");throw e}
  finally{await page.close()}
}
(async()=>{
  const browser=await chromium.launch({channel:"chrome",args:["--mute-audio","--enable-unsafe-swiftshader"],
    ...(process.env.BH_PROXY?{proxy:{server:process.env.BH_PROXY}}:{})});
  try{for(const dims of [[393,829],[1366,800],[375,780,true]])await check(browser,...dims)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
