// node ichiban-sound-test.cjs — Web Audio scheduling against a moving media clock.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const source = buildSync({
  absWorkingDir: __dirname, entryPoints: ["ichiban-sound.js"],
  bundle: true, write: false, format: "cjs", platform: "node",
}).outputFiles[0].text;
const flush = () => new Promise(resolve => setImmediate(resolve));
const entrance = {moving:true, remaining:1, aperture:1};

function fixture(offline=false) {
  const mod = {}, requests = [], starts = [];
  const film = Object.assign(new EventTarget(), {
    currentTime:0, paused:false, readyState:4, playbackRate:1
  });
  const section = {
    brewing:false,
    querySelector: name => name === ".first-pour" && film,
    hasAttribute: key => key === "data-brewing" && section.brewing,
  };
  const doc = new EventTarget();
  doc.body = {classList: {contains:name=>name === "play" && !doc.reduced}};
  doc.querySelector = s => s === ".daybreak" && section;
  const node = () => ({
    gain: {setTargetAtTime(v) {this.target=v;}}, playbackRate:{},
    connect(n) {return n;}, disconnect() {},
    start(t, offset, length) { starts.push({node:this, offset, length}); },
    stop(at) { this.stopAt = at; },
  });
  const ctx = Object.assign(new EventTarget(), {
    currentTime: 3, state:"running",
    createBufferSource:node, createGain:node, decodeAudioData:async value=>value,
  });
  new Function("module","document","fetch",source)(mod,doc,async url=>{
    requests.push(url);
    return {ok:!offline, arrayBuffer:async()=>({duration:10.2})};
  });
  const audio = mod.exports.firstCoffee(ctx, node());
  function gesture(detail) {
    section.brewing = detail !== "close";
    doc.dispatchEvent(new CustomEvent("bh:brew",{detail}));
  }
  function step(seconds, view=entrance) {
    ctx.currentTime += seconds;
    if (!film.paused) film.currentTime += seconds*film.playbackRate;
    audio.tick(view);
  }
  return {audio, doc, film, ctx, requests, starts, gesture, step};
}

(async()=>{
  const {audio,doc,film,ctx,requests,starts,gesture,step} = fixture();
  gesture("open");
  audio.tick();
  doc.reduced=true;
  audio.tick({...entrance,moving:false});
  doc.reduced=false;
  audio.tick({...entrance,aperture:.1});
  assert.equal(requests.length,0);
  audio.tick(entrance);
  await flush();
  assert.deepEqual(requests,["assets/bh/ichiban.mp3"]);
  assert.equal(starts.length,0,"no audio triggered by decode or scrolling");
  gesture("open");
  step(.065);
  step(1.3);
  assert.equal(starts.length,2);
  assert(starts[0].offset===0 && starts[0].length<1);
  assert.equal(starts[1].offset,1.065);
  assert.equal(starts[1].offset+starts[1].length,10);
  film.readyState=2;
  step(.05);
  assert(starts[1].node.stopAt);
  film.readyState=4;
  step(.1);
  assert.equal(starts[2].offset,1+film.currentTime);
  ctx.currentTime+=.3;
  for(let i=0;i<5;i++) audio.tick(entrance);
  assert(starts[2].node.stopAt);
  assert.equal(starts.length,3,"no restart during frozen video");
  step(.4);
  assert.equal(starts[3].offset,1+film.currentTime);
  film.currentTime=0;
  step(.05);
  step(.2);
  assert.equal(starts.length,4,"backward seek must not replay");
  gesture("open");
  step(.1);
  assert.equal(starts.length,6);
  gesture("close");
  assert(starts[5].node.stopAt);
  step(.08);
  gesture("open");
  step(.2);
  doc.hidden=true;
  audio.pause();
  assert.equal(starts.at(-1).node.stopAt,ctx.currentTime);
  const count=starts.length;
  doc.hidden=false;
  step(.01);
  assert.equal(starts.length,count,"wait for output after tab restoration");
  step(.09);
  assert.equal(starts.length,count+1);
  assert.equal(starts.at(-1).offset,1+film.currentTime,"resume from video, never replay the cloth");
  gesture("close");
  const afterClose=starts.length;
  doc.reduced=true;
  step(.1,{...entrance,moving:false});
  doc.reduced=false;
  step(.1);
  audio.tick();
  step(.2);
  assert.equal(starts.length,afterClose,"no replay on reduced motion or return after close");
  assert.equal(requests.length,1);
  const landscape={...entrance,moving:false,approach:0};
  step(.5,landscape);
  film.ended=true;
  film.currentTime=9;
  gesture("open");
  step(.05,landscape);
  assert.equal(starts.length,afterClose+1,"landscape cloth");
  film.ended=false;
  film.currentTime=0;
  step(.05,landscape);
  assert.equal(starts.at(-1).offset,1.05,"deliberate replay after seek");
  step(9,landscape);
  film.currentTime=0;
  step(.05,landscape);
  assert.equal(starts.length,afterClose+2,"no automatic replay");
  for(const offline of [true,false]){
    const f=fixture(offline);
    f.step(.01);
    f.gesture("open");
    f.step(1.2);
    await flush();
    f.step(.1);
    assert.equal(f.starts.length,offline ? 0 : 1);
    if (!offline) assert.equal(f.starts[0].offset,1+f.film.currentTime,
      "slow decode joins the moving shot, never plays a late curtain");
  }
  // The graph can be created after opening the curtain with sound off.
  const f=fixture(), events=[];
  f.doc.documentElement={hasAttribute:key=>key==="data-cup-check"};
  f.doc.addEventListener("bh:cup-clock",e=>events.push(e.detail));
  f.ctx.baseLatency=.01;
  f.ctx.outputLatency=.048;
  f.gesture("open");
  f.step(1.7);
  await flush();
  f.step(.1);
  assert.equal(f.starts.length,1);
  assert.equal(f.starts[0].offset,1+(f.film.currentTime+.058));
  assert.equal(events[0].offset,f.starts[0].offset);
  assert.equal(events[0].drift,null);
  f.ctx.state="interrupted";
  f.ctx.dispatchEvent(new Event("statechange"));
  assert.equal(f.starts[0].node.stopAt,f.ctx.currentTime);
  f.film.currentTime+=.8;
  f.ctx.state="running";
  f.ctx.dispatchEvent(new Event("statechange"));
  assert.equal(f.starts.length,1,"frozen context after resume cannot schedule stale audio");
  f.step(.09);
  assert.equal(f.starts[1].offset,1+(f.film.currentTime+.058));
  f.film.readyState=2;
  f.film.dispatchEvent(new Event("waiting"));
  assert(f.starts[1].node.stopAt,"event immediately mutes buffering film");
  f.step(.2);
  f.film.readyState=4;
  f.film.dispatchEvent(new Event("playing"));
  assert.equal(f.starts.length,3);
  f.film.currentTime+=.1;
  f.step(.1);
  assert(Math.abs(events.at(-1).drift+.1)<1e-6,"resync a 100ms slip");
  f.gesture("replay");
  f.film.currentTime=0;
  f.step(.1);
  assert.equal(f.starts.length,5,"replay only starts the coffee");
  assert(f.starts.every(s=>s.offset>=1));
  f.audio.pause();
  f.film.dispatchEvent(new Event("playing"));
  f.ctx.dispatchEvent(new Event("statechange"));
  assert.equal(f.starts.length,5,"no listeners left when muted");
  console.log("Ichiban: opt-in, curtain, replay, output latency, media sync, stalls, close, interruptions, reduced motion and cold decode passed");
})().catch(err=>{console.error(err); process.exitCode=1;});
