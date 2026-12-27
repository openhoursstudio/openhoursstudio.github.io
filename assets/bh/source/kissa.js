import { crossing } from "./noren-sweep";
import { recoverVideo } from "./morning-media";

const canMove = () => document.body.classList.contains("play") &&
  !navigator.connection?.saveData && !matchMedia("(prefers-reduced-motion: reduce)").matches;

// In the tall crop the lane and the shop cannot both fit. Follow the
// rider once, then settle on the visible seam. Pan a single compositor
// layer, with the encoded film's clock as the reference for pause/resume.
function framing(section, street, handle, skip) {
  const box=street.closest(".lightwell"), track=street.parentElement;
  let pan, done=false, ready=false, measuring=false, origin=0, destination=0;
  let locked=true;
  const set = x => "translate3d("+x.toFixed(2)+"px,0,0)";
  function settle() {
    done=true;
    pan?.cancel();
    pan=null;
    track.style.transform=set(destination);
    section.classList.remove("passing");
    skip.hidden=true;
    handle.disabled=locked;
  }
  function travel() {
    if (!canMove() || street.error || street.paused) return;
    if (done || street.currentTime>=6.8 || !track.animate) return settle();
    ready=true;
    section.classList.add("passing");
    const wide = Math.abs(origin-destination)<70;
    skip.hidden=wide || locked;
    handle.disabled=locked || !wide;
    if(pan) {
      pan.play();
      pan.currentTime=street.currentTime*1000;
      return;
    }
    pan=track.animate([
      {transform:set(origin),offset:0},
      {transform:set(origin*.93+destination*.07),offset:.42,easing:"cubic-bezier(.44,.03,.18,1)"},
      {transform:set(destination),offset:1}
    ],{duration:6800,fill:"both"});
    pan.currentTime=street.currentTime*1000;
    pan.onfinish=settle;
  }
  function size() {
    const w=box.clientWidth, h=street.clientHeight;
    if (!w || !h) return;
    const lens=Math.max(w,h*1672/940);
    const imgH=lens*940/1672;
    const x=(tx,focus)=>Math.max(w-lens,Math.min(0,focus*w-tx*lens));
    destination=x(.704,w/h < 1.17 ? .53 : .68);
    origin=w/h >= 1.38 ? destination : x(.178,.46);
    track.style.width=lens+"px";
    const place=destination+.823*lens;
    const floor=street.offsetTop+imgH*.36-(imgH-h)*.06;
    handle.style.left=Math.max(83,Math.min(w-84,place))+"px";
    handle.style.top=Math.max(110,Math.min(h*.71,floor))+"px";
    const showLane=!done && canMove() && !street.error;
    track.style.transform=set(showLane?origin:destination);
    if(pan) {pan.cancel();pan=null}
    if(showLane && ready) travel();
  }
  function resize() {
    if (measuring) return;
    measuring=true;
    requestAnimationFrame(()=>{measuring=false;size()});
  }
  new ResizeObserver(resize).observe(box);
  street.addEventListener("playing",travel);
  street.addEventListener("waiting",()=>pan?.pause());
  street.addEventListener("pause",()=>pan?.pause());
  street.addEventListener("error",settle);
  document.addEventListener("motion",()=>{if(!canMove())settle();resize()});
  skip.addEventListener("click",()=>{
    if(!pan) return settle();
    pan.playbackRate=Math.max(1,(6800-pan.currentTime)/460);
  });
  // If the OS blocks muted playback, the still must stay interactive.
  let fallback;
  function enable(show) {
    if(locked===!show) return;
    locked=!show;
    clearTimeout(fallback);
    if(locked) {handle.disabled=true;skip.hidden=true;return}
    size();
    if (!canMove() || street.error || done) return settle();
    if(ready && !street.paused) travel();
    else fallback=setTimeout(()=>{if(!ready || street.paused)settle()},2350);
  }
  return {enable,settle};
}

export function firstCup(section, street) {
  const el=q=>section.querySelector(q);
  const wrap=el(".kissa"), handle=el(".noren-handle"), skip=el(".lane-cue");
  const intro=el(".opening"), room=el(".brew"), pour=el(".first-pour");
  const back=el(".brew-close"), replay=el(".brew-replay"), still=el(".brew-still");
  const frame=el(".brew-shot");
  recoverVideo(pour);
  if(new URLSearchParams(location.search).get("cupcheck")==="1") {
    import("./cup-check").then(({inspect})=>inspect(room,pour,el(".noren-sweep")))
      .catch(()=>{}); // The film also works if this optional module is offline.
  }
  const mobile=matchMedia("(max-width:760px), (pointer:coarse)");
  let push, attempt=0, frameRequest, watchdog, warmTimer, lens;
  // The same muted decoder is reused on release. Warming the film must
  // never move the playhead, start an audio graph or delay the lane.
  function source() {
    pour.muted=true;
    pour.preload="auto";
    pour.src=mobile.matches ? pour.dataset.mobile : pour.dataset.src;
  }
  function prime(intent=false) {
    if(!exposed || open || document.hidden || !canMove() || pour.hasAttribute("src") ||
        !pour.canPlayType("video/mp4") || navigator.onLine===false) return;
    if(!intent && (!mobile.matches || street.paused || street.readyState<3 ||
        /^(slow-)?2g$/.test(navigator.connection?.effectiveType))) return;
    source();
    pour.load();
  }
  // The pan ends at 6.8s. Once that stretch has arrived, warming
  // the cup won't compete with the rider. Only use the active range.
  function laneBuffered() {
    if(!exposed || open || street.paused || !mobile.matches || pour.hasAttribute("src")) return;
    const ranges=street.buffered, now=street.currentTime;
    for(let i=0;i<ranges.length;i++) {
      if(ranges.start(i)<=now && ranges.end(i)>=Math.max(now,6.8)) {
        prime();
        return;
      }
    }
  }
  function schedulePrime() {
    clearTimeout(warmTimer);
    if(!exposed || open || street.paused || !mobile.matches || pour.hasAttribute("src")) return;
    laneBuffered();
    // Progressive streams and browsers without a reliable buffer report.
    if(!pour.hasAttribute("src")) warmTimer=setTimeout(()=>prime(),950);
  }
  street.addEventListener("playing",schedulePrime);
  street.addEventListener("progress",laneBuffered);
  skip.addEventListener("pointerdown",()=>prime(true));
  handle.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")prime(true)});
  function poster(source) {
    if(still.getAttribute("src")!==source) still.src=source;
  }
  function prepareOpening() {
    if(!exposed || open || !canMove()) return;
    cloth.warm();
    poster(still.dataset.first);
    schedulePrime();
  }
  // The Cycles camera already pushes into the cup. A small off-axis
  // crop follows the outlet, keeping the landing point in the safe area.
  function followPour() {
    push?.cancel();
    push=null;
    // The poster is frame zero. The same crop on both layers avoids
    // cutting from a full cup back to the kettle on a cold connection.
    // ResizeObserver measures while the exterior is still on screen.
    const w=lens?.width || frame.clientWidth, h=lens?.height || frame.clientHeight;
    still.style.width=still.style.transform="";
    const over=Math.max(0,Math.round(h*1.75)-w);
    if(!over || !canMove() || !pour.animate) {
      pour.style.width="";
      return;
    }
    pour.style.width=w+over+"px";
    const start=Math.max(0,over*.5-w*.035);
    const finish=Math.min(over,over*.5+w*.072);
    if(still.getAttribute("src")===still.dataset.first) {
      still.style.width=pour.style.width;
      still.style.transform="translate3d("+(-start)+"px,0,0)";
    }
    push=pour.animate([
      {transform:"translate3d("+(-start)+"px,0,0)",offset:0,easing:"cubic-bezier(.33,0,.32,1)"},
      {transform:"translate3d("+(-finish)+"px,0,0)"}
    ],{duration:7900,fill:"both"});
    push.currentTime=pour.currentTime*1000;
    if(pour.paused || pour.readyState<3 || pour.seeking) push.pause();
    else push.playbackRate=pour.playbackRate;
  }
  const cloth=crossing(el(".noren-sweep"));
  const outside=framing(section,street,handle,skip);
  let open=false, exposed=false, gesture, skipClick=false, effect=false, held=false;
  wrap.hidden=false;
  const signal=detail=>document.dispatchEvent(new CustomEvent("bh:brew",{detail}));
  function resumeLane() {
    document.dispatchEvent(new CustomEvent("bh:lane"));
  }
  function pauseLane() {
    section.setAttribute("data-brewing","");
    street.pause();
  }
  function finish() {
    if(!open) return;
    room.classList.add("served");
    replay.hidden=!canMove();
  }
  function invalidate() {
    attempt++;
    clearTimeout(watchdog);
    if(frameRequest!=null) pour.cancelVideoFrameCallback?.(frameRequest);
    frameRequest=null;
  }
  function showStill() {
    invalidate();
    push?.cancel();
    still.style.width=still.style.transform="";
    pour.pause();
    pour.classList.remove("visible");
    room.classList.remove("arriving");
    poster(still.dataset.src);
    finish();
  }
  function playNow() {
    const id=attempt;
    // Must run in the tap / release handler, before any decode promise.
    pour.play().catch(e=>{
      if(open && attempt===id && !held && e.name!=="AbortError")showStill();
    });
    guardPlayback();
  }
  function guardPlayback(){
    clearTimeout(watchdog);
    const id=attempt, stamp=pour.currentTime;
    watchdog=setTimeout(()=>{
      if(open && attempt===id && !held && !pour.ended &&
          (pour.readyState<2 || pour.currentTime<=stamp+.01)) showStill();
    },14500);
  }
  function run() {
    invalidate();
    room.classList.remove("served");
    replay.hidden=true;
    if(!canMove() || !pour.canPlayType("video/mp4")) return showStill();
    poster(still.dataset.first);
    pour.classList.remove("visible");
    // A seek to 0 on a freshly primed player can discard its first
    // decoded frame. Only rewind a film that actually advanced.
    if(!pour.hasAttribute("src") || pour.error) source();
    else if(pour.readyState>0 && (pour.played.length || pour.currentTime>.08 || pour.ended))
      pour.currentTime=0;
    followPour();
    playNow();
  }
  function reveal() {
    if(!open) return;
    intro.inert=true;
    handle.disabled=true;
    room.inert=false;
    room.classList.remove("entering");
    room.classList.add("inside");
    back.focus({preventScroll:true});
  }
  function enter(instant=false,speed=0) {
    if(open || !exposed) return;
    clearTimeout(warmTimer);
    outside.settle();
    open=true;
    pauseLane();
    handle.setAttribute("aria-expanded","true");
    signal("open");
    room.classList.add("entering");
    run();
    if(instant || !canMove()) {cloth.clear();reveal();return}
    // One continuous short camera move across the matching poster and
    // video layers if the browser declined preload. Never hold the curtain.
    if(pour.readyState<3 && !room.classList.contains("served")) room.classList.add("arriving");
    effect=true;
    cloth.move(1,reveal,()=>{effect=false},speed);
  }
  function close(focus=true) {
    gesture=null;
    cloth.clear();
    effect=false;
    if(!open) return;
    open=false;
    invalidate();
    held=false;
    if(focus)signal("close");
    pour.pause();
    push?.cancel();
    room.inert=true;
    room.classList.remove("entering","inside","arriving");
    pour.classList.remove("visible");
    section.removeAttribute("data-brewing");
    intro.inert=!exposed;
    handle.setAttribute("aria-expanded","false");
    handle.disabled=!exposed;
    resumeLane();
    if(focus && exposed) handle.focus({preventScroll:true});
  }
  new ResizeObserver(([entry])=>{
    lens=entry.contentRect;
    if(open)followPour();
  }).observe(frame);
  pour.addEventListener("waiting",()=>{
    push?.pause();
    if(open && !held)guardPlayback();
  });
  pour.addEventListener("pause",()=>push?.pause());
  function showFrame() {
    if(!open || pour.paused || pour.seeking || pour.readyState<2) return;
    clearTimeout(watchdog);
    pour.classList.add("visible");
  }
  pour.addEventListener("playing",()=>{
    if(!open || held || document.hidden) return pour.pause();
    if(push) {
      push.playbackRate=pour.playbackRate;
      push.currentTime=pour.currentTime*1000;
      if(pour.currentTime<7.9) push.play();
    }
    const id=attempt;
    if(pour.requestVideoFrameCallback) {
      frameRequest=pour.requestVideoFrameCallback(()=>{if(id===attempt)showFrame()});
    } else showFrame();
  });
  // Some inline players coalesce playing after quick pauses or seeks.
  pour.addEventListener("timeupdate",()=>{
    if(open && !pour.paused && !pour.seeking && pour.currentTime>0) {
      if(!pour.classList.contains("visible")) showFrame();
      if(push && pour.readyState>=3 && pour.currentTime<7.9 &&
          (push.playState==="paused" || Math.abs(push.currentTime-pour.currentTime*1000)>64)) {
        push.currentTime=pour.currentTime*1000;
        push.play();
      }
    }
  });
  pour.addEventListener("seeking",()=>push?.pause());
  pour.addEventListener("ratechange",()=>{if(push) push.playbackRate=pour.playbackRate});
  pour.addEventListener("ended",finish);
  pour.addEventListener("error",()=>{if(open)showStill()});
  replay.addEventListener("click",()=>{
    if(!open) return;
    back.focus({preventScroll:true});
    signal("replay");
    run();
  });
  back.addEventListener("click",()=>close());
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape" && open){event.preventDefault();close()}
  });
  document.addEventListener("motion",()=>{if(open)close(false)});
  // LINE can background the web view without unloading the document.
  // Never overwrite the resume intent on a second pagehide / visibilitychange.
  function suspend(){
    clearTimeout(warmTimer);
    gesture=null;
    cloth.clear();
    if(!open) return;
    held=held || (!pour.ended && !room.classList.contains("served") && canMove());
    invalidate();
    pour.pause();
    if(effect){effect=false;reveal()}
  }
  function resume(){
    if(exposed && !open) schedulePrime();
    if(!document.hidden && open && held && exposed && canMove()){
      held=false;
      playNow();
    }
  }
  document.addEventListener("visibilitychange",()=>document.hidden ? suspend() : resume());
  window.addEventListener("pagehide",suspend);
  window.addEventListener("pageshow",resume);
  handle.addEventListener("keydown",()=>{skipClick=false});
  handle.addEventListener("pointerdown",e=>{
    if(!e.isPrimary || e.button!==0 || open)return;
    prime(true);
    skipClick=false;
    const carry=cloth.catchReturn();
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,carry,
      last:e.clientX, stamp:e.timeStamp, speed:0};
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener("pointermove",e=>{
    if(!gesture || gesture.id!==e.pointerId)return;
    const dx=e.clientX-gesture.x, dy=e.clientY-gesture.y;
    if(!gesture.pull) {
      if(Math.abs(dx)+Math.abs(dy)<7)return;
      if(Math.abs(dy)>Math.abs(dx)){gesture=null;skipClick=true;cloth.clear();return}
      gesture.pull=true;
    }
    const dt=e.timeStamp-gesture.stamp;
    if(dt>0) gesture.speed=(e.clientX-gesture.last)/dt;
    gesture.stamp=e.timeStamp;
    gesture.last=e.clientX;
    if(canMove())cloth.drag(dx+gesture.carry);
  });
  function release(e) {
    if(!gesture || gesture.id!==e.pointerId)return;
    const g=gesture;
    gesture=null;
    if(!g.pull) {if(g.carry)cloth.clear();return}
    skipClick=true;
    const dx=e.clientX-g.x;
    const speed=e.timeStamp-g.stamp>80 ? 0 : Math.max(0,Math.sign(dx)*g.speed);
    if(e.type==="pointerup" && (Math.abs(dx)>45 || (Math.abs(dx)>22 && speed>.56)))enter(false,speed);
    else if(canMove())cloth.move(0,null,()=>{});
    else cloth.clear();
  }
  for(const name of ["pointerup","pointercancel","lostpointercapture"])handle.addEventListener(name,release);
  handle.addEventListener("click",e=>{
    if(!skipClick)enter(!e.detail);
    skipClick=false;
  });
  return visible=>{
    if(exposed!==visible) {
      exposed=visible;
      if(!visible) {clearTimeout(warmTimer);close(false)}
      outside.enable(visible);
      if(visible) requestAnimationFrame(prepareOpening);
    }
    return open;
  };
}
