// Capture the matching camera and actors from the live renderer.
// Use only for rebuilding the four small cold-entry stills.
const { chromium } = require("playwright-core");
const fs = require("node:fs");
const path = require("node:path");
async function capture(browser, width) {
  const narrow = width < 721;
  const page = await browser.newPage({
    viewport:{ width, height:narrow ? 844 : 800 },
    deviceScaleFactor:narrow ? 2 : 1, isMobile:narrow,
  });
  page.setDefaultTimeout(75000);
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(name, opts) {
      if (name === "webgl2") opts = {...opts, preserveDrawingBuffer:true};
      return orig.call(this, name, opts);
    };
  });
  const origin = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18773/";
  await page.goto(origin + "?lang=ja#next", {waitUntil:"domcontentloaded"});
  await page.waitForSelector(".dot span", {state:"attached"});
  await page.evaluate(() => {
    const s = document.querySelector(".flight");
    window.seek = t => scrollTo({
      top:s.offsetTop + ((.583 + t * 5.65) / 10.245) *
        (s.offsetHeight - s.querySelector(".vista").offsetHeight),
      behavior:"instant",
    });
    seek(.45);
  });
  await page.waitForSelector('.paper-lights[data-kanpai="ready"][data-bartender="ready"][data-bar=ready]');
  for (const [view,t] of [["guests",1.159],["host",1.372]]) {
    await page.evaluate(x => seek(x), t);
    await page.waitForFunction(x => Math.abs(+document.querySelector(".passage").dataset.travel-x)<.002,t);
    await page.waitForTimeout(900);
    const url = await page.evaluate(w => {
      const c = document.querySelector(".paper-lights.inside");
      const image = document.createElement("canvas");
      image.width = w;
      image.height = Math.round(w*c.height/c.width);
      const ctx = image.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(c,0,0,w,image.height);
      return image.toDataURL("image/webp",.74);
    }, narrow ? 420 : 864);
    if (!url.startsWith("data:image/webp;")) throw Error("Render capture failed");
    const file = path.join(__dirname, "..", "bar-" + view + (narrow ? "-m" : "") + ".webp");
    const bytes = Buffer.from(url.split(",")[1], "base64");
    if (bytes.length < 4000) throw Error("Unexpectedly blank render");
    fs.writeFileSync(file, bytes);
    console.log(path.basename(file), bytes.length);
  }
  await page.close();
}
(async()=>{
  const browser = await chromium.launch({channel:"chrome",args:["--mute-audio"]});
  try { for(const w of [390,1280]) await capture(browser,w); }
  finally { await browser.close(); }
})().catch(err => {console.error(err); process.exitCode = 1;});
