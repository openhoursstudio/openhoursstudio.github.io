// node portrait-walk.cjs [output folder] [origin/] [393|1366]
// Set BH_BLOCK_FILM=1 for the offline image fallback on the local server.
// Public route, ordinary scroll positions, real controls. No scene isolation,
// CSS overrides, sound opt-in, forced poses, video gallery or GPU readbacks.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const folder = path.resolve(process.argv[2] || path.join(require("node:os").tmpdir(),"bh-portraits"));
const origin = process.argv[3] || process.env.BH_TEST_ORIGIN || "http://127.0.0.1:18901/";
const sizes = [[393,829],[1366,800]].filter(([w])=>!process.argv[4] || w===Number(process.argv[4]));
assert(sizes.length, "Use 393 or 1366");
fs.mkdirSync(folder,{recursive:true});

// A loaded file or rendered environment alone cannot prove that the correct
// live actor drew. Observe the actual final programs on the street canvas.
function observe() {
  const seen = window.portraits = {events:[],draws:{},poses:{},film:{}};
  document.addEventListener("bh-encounter", e=>seen.events.push(e.detail));
  const gl=WebGL2RenderingContext.prototype;
  const active=new WeakMap(), roles=new WeakMap(), switches=new WeakMap();
  const lookup=gl.getUniformLocation, use=gl.useProgram, send=gl.uniform1i, scalar=gl.uniform1f;
  gl.getUniformLocation=function(program,key){
    const loc=lookup.apply(this,arguments);
    if(loc && this.canvas.classList?.contains("paper-lights")){
      if(!roles.has(program))roles.set(program,{});
      const state=roles.get(program);
      if(key==="guestA")state.kind="guests";
      if(key==="phonation")state.kind="staff";
      if(key==="greet")state.kind="walker";
      if(["bar","cafe","since","greet","cheers","filmWeight"].includes(key))switches.set(loc,[state,key]);
    }
    return loc;
  };
  gl.uniform1i=function(loc,n){
    const pair=switches.get(loc);
    if(pair)pair[0][pair[1]]=n;
    return send.apply(this,arguments);
  };
  gl.uniform1f=function(loc,n){
    const pair=switches.get(loc);
    if(pair)pair[0][pair[1]]=n;
    return scalar.apply(this,arguments);
  };
  gl.useProgram=function(program){
    active.set(this,program);
    return use.apply(this,arguments);
  };
  for(const name of ["drawElements","drawArrays"]) {
    const draw=gl[name];
    gl[name]=function(){
      const state=roles.get(active.get(this));
      if(state?.kind && arguments[name==="drawElements"?1:2]>0) {
        const role=state.kind==="staff" ? state.bar?"host":state.cafe?"cafe":"ramen" : state.kind;
        if (state.filmWeight > .95) seen.film[role]=(seen.film[role]||0)+1;
        seen.draws[role]=(seen.draws[role]||0)+1;
        seen.poses[role]=state.since??state.greet??state.cheers;
      }
      return draw.apply(this,arguments);
    };
  }
}

async function tour(browser,[width,height]){
  const phone=width===393;
  const page=await browser.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,
    deviceScaleFactor:phone?2:1,reducedMotion:"no-preference"});
  const errors=[];
  page.setDefaultTimeout(45000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(/GL_INVALID|shader error|THREE.WebGLProgram/i.test(m.text()))errors.push(m.text().slice(-400))});
  page.on("response",r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
  const blockFilm = process.env.BH_BLOCK_FILM === "1";
  let blocked=0;
  if (blockFilm) await page.route("**/portrait-film.webp",route=>{
    blocked++;
    return route.abort();
  });
  await page.addInitScript(observe);
  const go=async position=>{
    await page.evaluate(n=>{
      const top=document.querySelector(n<0?".flight":".walk").offsetTop;
      const vh=document.querySelector(".vista").offsetHeight;
      scrollTo({top:top+vh*Math.abs(n),behavior:"instant"});
    },position);
    await page.waitForFunction(n=>{
      const data=document.querySelector(".passage").dataset;
      return n<0?Math.abs(+data.travel-(-n-.583)/5.65)<.006:Math.abs(+data.walk-n)<.025;
    },position);
  };
  async function live(position,role,event) {
    await go(position);
    const asset={walker:"amagasa",guests:"kanpai",host:"bartender",ramen:"hotaru",cafe:"kaede"}[role];
    await page.locator(".paper-lights[data-"+asset+"=ready]").waitFor({state:"attached"});
    const start=await page.evaluate(key=>portraits.draws[key]||0,role);
    await page.waitForFunction(([key,n,cue])=>portraits.draws[key]>=n+2 &&
      (!cue||portraits.events.includes(cue))&&!document.querySelector(".passage[data-insert]"),
      [role,start,event],{timeout:14000});
  }
  async function save(label,clip){
    assert(await page.locator(".paper-lights.painted").isVisible(),label);
    assert.equal(await page.locator(".passage[data-insert],#yoin[open]").count(),0);
    const file=path.join(folder,width+"-"+label+".png");
    await page.screenshot({path:file,clip});
    console.log(file);
  }
  // Keep the entire interaction as well as native-resolution detail crops.
  // Capture an additional expression after the scheduled bow/blink. Observe
  // the live pose clock so a slower first frame won't dictate eye closure.
  async function detail(role){
    const views={
      walker:[[136,328,250,231],[654,290,321,304]],
      guests:[[20,290,355,246],[421,229,521,336]],
      host:  [[81,236,205,296],[531,225,249,324]],
      ramen: [[104,260,204,296],[573,236,250,301]],
      cafe:  [[58,220,199,296],[511,198,243,310]]
    };
    if(!["walker","guests"].includes(role)){
      await page.waitForFunction(k=>portraits.poses[k]>=1.32,role,{timeout:5500});
    }
    const [x,y,w,h]=views[role][phone?0:1];
    await save(role+"-detail",{x,y,width:w,height:h});
  }
  async function action(act,reply){
    const button=page.locator('.bh-invite[data-act="'+act+'"]');
    await button.waitFor({state:"visible",timeout:5000});
    const box=await button.boundingBox();
    assert(box && box.height>=44 && box.x>=0 && box.x+box.width<=width &&
      box.y>=0 && box.y+box.height<=height,JSON.stringify(box));
    if(phone)await button.tap();
    else {
      await button.click();
      await page.mouse.move(width-80,80);
    }
    await page.waitForFunction(([name,text])=>portraits.events.includes(name) &&
      document.querySelector(".bh-whisper").textContent===text,[act,reply],{timeout:3500});
    assert.equal(await page.evaluate(k=>portraits.events.filter(x=>x===k).length,act),1);
  }
  try{
    await page.goto(new URL("?lang=ja",origin).href,{waitUntil:"domcontentloaded"});
    await page.waitForFunction(()=>document.querySelector(".flight.night-run .komichi") &&
      !document.querySelector("#andon[open]"));
    await go(-1.09);
    await page.locator(".passage[data-komichi] .komichi-take[data-projected]").waitFor({state:"attached"});
    await live(-1.48,"walker");
    await action("greet","こんばんは。");
    await page.waitForTimeout(420);
    await save("walker");
    await detail("walker");
    await go(-4.94);
    await page.locator(".passage[data-komichi] .komichi-take[data-projected]").waitFor({state:"attached"});
    await live(-7.04,"guests","talk0");
    await save("guests");
    await detail("guests");
    await action("cheers","乾杯！");
    await page.waitForTimeout(470);
    await save("toast");
    await live(-8.3,"host","host");
    await save("host");
    await detail("host");
    for (const [cut,at,role,cue] of [[2.76,3.72,"ramen","welcome"],[7.01,8.22,"cafe","coffee"]]){
      await go(cut);
      await page.locator(".passage[data-komichi] .komichi-take[data-projected]").waitFor({state:"attached"});
      await live(at,role,cue);
      await page.waitForTimeout(320);
      await save(role);
      await detail(role);
    }
    assert.equal(await page.evaluate(()=>document.body.dataset.sound),"off");
    assert.deepEqual(errors,[]);
    const faces = await page.evaluate(()=>Object.keys(portraits.film).sort());
    assert.deepEqual(faces,blockFilm ? [] : ["cafe","guests","host","ramen","walker"]);
    if (blockFilm) assert.equal(blocked,1);
    // Reverse the trip after Kaede. Reuse the same actor program, leaving
    // the full shot behind and drawing the live guest pair once more.
    await live(-7.04,"guests");
    assert.deepEqual(errors,[]);
    console.log(width,await page.evaluate(()=>portraits));
  }catch(error){
    console.error(width,errors,await page.evaluate(()=>({seen:window.portraits,
      screen:{...document.querySelector(".paper-lights")?.dataset},
      route:{...document.querySelector(".passage")?.dataset},
      button:document.querySelector(".bh-invite")?.dataset.act})));
    throw error;
  }finally{await page.close()}
}
(async()=>{
  const browser=await chromium.launch({channel:"chrome",args:["--mute-audio"],
    ...(process.env.BH_PROXY ? {proxy:{server:process.env.BH_PROXY}} : {})});
  try{for(const size of sizes)await tour(browser,size)}
  finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
