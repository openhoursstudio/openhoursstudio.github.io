// Validate the real compressed streams as well as the handoff from the
// in-world device to the morning route and its stamped project tickets.
const { chromium } = require("playwright-core");
const { buildSync } = require("esbuild");
const { gunzipSync } = require("node:zlib");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
const folder = process.env.BH_SUMIRE_SHOTS;

function streams() {
  const bundle = buildSync({
    stdin: { contents: 'export {readSumire} from "./sumire"', resolveDir: __dirname },
    platform: "node", bundle: true, write: false, format: "cjs",
  });
  const test = {};
  new Function("module",bundle.outputFiles[0].text)(test);
  let length=0;
  for (const shop of ["bloom","vinyl"]) {
    const file=fs.readFileSync(path.join(__dirname,"..","sumire-"+shop+".bin"));
    length+=file.length;
    const bin=Uint8Array.from(gunzipSync(file)).buffer;
    const [set,actors]=test.exports.readSumire(bin);
    const roles=[...new Set(actors.role)].sort();
    assert.deepEqual(roles,[1,2,3,4,5,6]);
    assert.throws(()=>test.exports.readSumire(bin.slice(0,-2)));
    for (const id of [1,2,3]) {
      const body=id===3?5:id, face=body===5?6:id+2;
      let blinks=0, cloth=0, smiles=0;
      for(let j=0;j<actors.role.length;j++){
        const role=actors.role[j], k=actors.kind[j];
        if(role===face && k===33) blinks++;
        if(role===face && k===30 && Math.abs(actors.tint[3*j+1]*255-128)>6) smiles++;
        if(role===body && (k===27||k===28) && Math.abs(actors.uv[2*j]-actors.uv[2*j+1])>.001) cloth++;
      }
      assert.ok(blinks>90 && cloth>25 && smiles>20, JSON.stringify({shop,id,blinks,cloth,smiles}));
      console.log(shop,id,{blinks,cloth,smiles});
    }
    console.log(shop,"triangles",set.index.length/3,actors.index.length/3);
  }
  for(const name of ["sumire.webp","sumire-guests.webp"])
    length+=fs.statSync(path.join(__dirname,"..",name)).size;
  assert.ok(length<1900000,"Defer or re-budget the new shop layers");
  console.log("Total optional workshop assets",length);
}
async function journey(browser, width, lang) {
  const mobile = width < 721;
  const page = await browser.newPage({
    viewport:{width,height:mobile?844:800},deviceScaleFactor:1,hasTouch:mobile,isMobile:mobile,
  });
  const issues=[];
  page.on("pageerror",e=>issues.push(e.message));
  page.on("console",m=>{ if(m.type()==="error")issues.push(m.text().slice(-170)); });
  page.setDefaultTimeout(46000);
  await page.goto(origin+"?lang="+lang+"#work",{waitUntil:"domcontentloaded"});
  const shot=async label=>{
    if(!folder)return;
    fs.mkdirSync(folder,{recursive:true});
    await page.mouse.move(2,2);
    await page.screenshot({path:path.join(folder,label+"-"+width+".jpg"),quality:95});
  };
  const strip=page.locator(".asagiri"), seek=strip.locator('input[type="range"]');
  await seek.waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>Math.abs(document.querySelector("#work").getBoundingClientRect().top)<4);
  await page.waitForTimeout(540);
  await strip.evaluate(s=>scrollTo({top:scrollY+s.getBoundingClientRect().top,behavior:"instant"}));
  const stop=async pos=>{
    await strip.evaluate((s,t)=>scrollTo({
      top:scrollY+s.getBoundingClientRect().top+t*(s.offsetHeight-s.querySelector(".asagiri-stage").offsetHeight),
      behavior:"instant"}),pos);
    await page.waitForTimeout(425);
    assert.ok(Math.abs((await seek.evaluate(s=>s.valueAsNumber))-1000*pos)<8);
  };
  await stop(0);
  await page.mouse.move(2,2);
  await seek.press("End");
  await page.waitForFunction(()=>document.querySelector('.asagiri input').valueAsNumber>995);
  await stop(.5);
  assert.ok(await strip.locator(".asagiri-rim").isVisible());
  assert.equal(await seek.getAttribute('aria-valuetext'),"03:30 JST");
  await shot("train");
  const rect=await seek.boundingBox();
  const x=rect.x+rect.width*.19, y=rect.y+.5*rect.height;
  if(mobile)await page.touchscreen.tap(x,y);
  else await page.mouse.click(x,y);
  await page.waitForTimeout(335);
  assert.ok(await seek.evaluate(s=>s.valueAsNumber<310));
  await stop(1);
  const card=page.locator(".case").first();
  await card.evaluate(c=>scrollTo({top:scrollY+c.getBoundingClientRect().top-innerHeight*.29,behavior:"instant"}));
  await page.waitForTimeout(730);
  assert.equal(await page.locator(".case .eki-strip").count(),2);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await shot("tickets");
  assert.deepEqual(issues,[]);
  console.log("Post-café route OK",width,lang);
  await page.close();
}
(async()=>{
  streams();
  if (process.argv.includes("--streams")) return;
  const browser=await chromium.launch({channel:"chrome",args:["--mute-audio"]});
  try {
    await journey(browser,390,"ja");
    await journey(browser,1280,"en");
    if(!process.argv.includes("--live"))await journey(browser,320,"en");
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1;});
