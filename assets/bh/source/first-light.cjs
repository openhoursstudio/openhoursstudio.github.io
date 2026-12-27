// Serve both revisions with the same HTTP settings. Each leg starts in an
// empty Chrome context. Run in alternating order and compare medians.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const [origin, output, size = 390, rate = 10, repeats = 1, mode] = process.argv.slice(2);
const width = Number(size);
const mobile = width < 721;
async function measure(browser, i) {
  const page = await browser.newPage({
    viewport: { width, height: mobile ? 844 : 800 },
    deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile,
  });
  const errors = [], warnings = [];
  page.on("pageerror", e => errors.push(e.message));
  // Capture the path of a stale module hint even if retry recovered it.
  // Never include query strings (e.g. preview credentials) in the trace.
  page.on("response", r => {
    if (r.status() >= 400) errors.push(r.status() + " " + new URL(r.url()).pathname);
  });
  page.on("console", m => {
    if (m.type() === "error") errors.push(m.text().slice(0,200));
    if (m.type() === "warning") warnings.push(m.text().slice(0,200));
  });
  // Opt in for cold shader measurements. Observe the app's own polls,
  // never poll the GPU here or force a synchronous LINK_STATUS read.
  if (process.env.BH_PROFILE_CAST === "1") await page.addInitScript(() => {
    const proto = globalThis.WebGL2RenderingContext?.prototype;
    const records = window.castPrograms = [];
    if (!proto) return;
    const tags = new WeakMap(), programs = new WeakMap();
    const now = () => Math.round(performance.now());
    for (const key of ["shaderSource","attachShader","linkProgram","getProgramParameter","useProgram"]) {
      const delegate = proto[key];
      proto[key] = function(handle, arg) {
        if (!this.canvas.classList?.contains("paper-lights")) return delegate.apply(this, arguments);
        if (key === "shaderSource") {
          if (arg.includes("float phonation")) tags.set(handle, "staff");
          if (arg.includes("guestA,guestB")) tags.set(handle, "pair");
          if (arg.includes("sampler2D shops,signs,grain")) tags.set(handle, "facade");
          if (arg.includes("sampler2D pavement,image,noise")) tags.set(handle, "pavement");
        }
        if (key === "attachShader" && tags.has(arg)) programs.set(handle, { role: tags.get(arg) });
        const rec = programs.get(handle);
        if (rec && key === "linkProgram") {
          rec.start = now();
          records.push(rec);
        }
        const value = delegate.apply(this, arguments);
        if (rec && key === "getProgramParameter" && arg === 0x91b1 && value)
          rec.ready ??= now(); // COMPLETION_STATUS_KHR
        if (rec && key === "useProgram") rec.used ??= now();
        return value;
      };
    }
  });
  await page.addInitScript((fast) => {
    const marks = window.shots = {};
    performance.setResourceTimingBufferSize(600);
    const stamp = id => { if (!marks[id]) marks[id] = Math.round(performance.now()); };
    for (const id of ["tether","bh:foyer","bh:prepared","bh:reveal","bh:opened","bh:still"])
      window.addEventListener(id, () => stamp(id), { capture:true, once:true });
    let sought = false;
    const seek = () => {
      if (!fast || sought || !marks.street || !marks["bh:opened"]) return;
      sought = true;
      requestAnimationFrame(() => {
        const flight = document.querySelector(".flight");
        stamp("seek");
        scrollTo({top:flight.offsetTop + ((.583+1.18*5.65)/10.245) *
          (flight.offsetHeight - flight.querySelector(".vista").offsetHeight), behavior:"instant"});
      });
    };
    document.addEventListener("bh:opened",seek);
    new MutationObserver(list => {
      for (const {target} of list) {
        if (target.matches?.(".paper-lights.painted")) stamp("street");
        if (target.dataset?.bar === "ready") stamp("bar");
        if (fast) {
          seek();
          if (target.matches?.(".bar-entry.waiting")) stamp("still");
          if (target.matches?.(".paper-lights.inside")) stamp("inside");
          if (target.dataset?.company === "posed" || target.dataset?.company === "live") stamp("posed");
        }
        if (target.dataset?.kanpai === "ready" && target.dataset.bartender === "ready") stamp("cast");
      }
    }).observe(document, { subtree:true, attributes:true, attributeFilter:["class","data-bar","data-kanpai","data-bartender","data-company"] });
    const slow = window.longFrames = [];
    if (PerformanceObserver.supportedEntryTypes.includes("longtask"))
      new PerformanceObserver(e => e.getEntries().forEach(x => slow.push([Math.round(x.startTime),Math.round(x.duration)]))).observe({type:"longtask"});
  }, mode === "fast");
  const cdp = await page.context().newCDPSession(page);
  if (+rate) {
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", {
      offline:false, latency:80,
      downloadThroughput: +rate * 125000, uploadThroughput:250000,
      connectionType:"cellular4g",
    });
  }
  await page.goto(origin + (mobile ? "?lang=ja" : "?lang=en"), {waitUntil:"commit",timeout:90000});
  await page.waitForFunction(() => window.shots.bar && window.shots.cast, null, {timeout:110000}).catch(()=>{});
  if (mode === "fast") await page.waitForSelector(".paper-lights.inside");
  const result = await page.evaluate(() => {
    const resources = performance.getEntriesByType("resource").map(r => ({
      name:r.name.split("/").pop(), start:Math.round(r.startTime),
      end:Math.round(r.responseEnd), bytes:r.encodedBodySize,
    }));
    const total = until => resources.reduce((s,r)=>s+(r.end<=until ? r.bytes : 0),0);
    return {
      marks:{ fcp:Math.round(performance.getEntriesByName("first-contentful-paint")[0]?.startTime), ...shots },
      kbStreet:Math.round(total(shots.street)/1000), kbBar:Math.round(total(shots.bar)/1000),
      width:document.documentElement.scrollWidth,
      castPrograms:window.castPrograms,
      maxTask:Math.max(...longFrames.map(v=>v[1]),0), longFrames, resources,
    };
  });
  Object.assign(result, {warnings,errors});
  if (output) fs.writeFileSync(output+"-"+i+".json", JSON.stringify(result,null,2));
  const {resources, longFrames, ...summary} = result;
  console.log(JSON.stringify(summary));
  await page.close();
  assert.ok(result.marks.street && result.marks.bar);
  assert.ok(result.marks.cast);
  if (result.castPrograms) {
    // Program priming must reserve the exact lights, layout and target
    // of the first render. A stale key silently compiles both versions.
    for (const role of ["facade", "pavement", "pair"]) {
      const links = result.castPrograms.filter(p => p.role === role);
      assert.equal(links.length, 1, "Expected one program link for " + role);
    }
  }
  assert.equal(result.width, width);
  assert.deepEqual(errors,[]);
}
(async () => {
  for(let i=0;i<+repeats;i++){
    const browser = await chromium.launch({channel:"chrome",args:["--mute-audio"]});
    try { await measure(browser,i); } finally { await browser.close(); }
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
