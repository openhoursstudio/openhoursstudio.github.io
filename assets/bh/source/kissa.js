import { crossing } from "./noren-sweep";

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
  let push;
  // On a phone the same shot starts on the wrist, travels along the
  // spout and comes to rest with the little crane centred on the cup.
  function followPour() {
    push?.cancel();
    const w=frame.clientWidth, h=frame.clientHeight;
    const over=Math.max(0,Math.round(h*1.75)-w);
    if(!over || !canMove() || !pour.animate) {
      pour.style.width="";
      return;
    }
    pour.style.width=w+over+"px";
    const start=Math.min(over*.5,Math.max(0,over*.5-w*.39));
    push=pour.animate([
      {transform:"translate3d("+(-start)+"px,0,0)",offset:0,easing:"cubic-bezier(.44,.02,.22,.99)"},
      {transform:"translate3d("+(-over*.453)+"px,0,0)",offset:.54,easing:"ease-out"},
      {transform:"translate3d("+(-over*.5)+"px,0,0)"}
    ],{duration:7900,fill:"both"});
    push.currentTime=pour.currentTime*1000;
    if(pour.paused) push.pause();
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
  function showStill() {
    pour.pause();
    pour.classList.remove("visible");
    if(!still.hasAttribute("src")) still.src=still.dataset.src;
    finish();
  }
  function run() {
    room.classList.remove("served");
    replay.hidden=true;
    if(!canMove() || !pour.canPlayType("video/mp4")) return showStill();
    if(!pour.hasAttribute("src")) {
      pour.muted=true;
      pour.src=matchMedia("(max-width:760px), (pointer:coarse)").matches ?
        pour.dataset.mobile : pour.dataset.src;
    } else if(pour.readyState>0) pour.currentTime=0;
    pour.play().catch(e=>{if(open && e.name!=="AbortError")showStill()});
  }
  function reveal() {
    if(!open) return;
    intro.inert=true;
    handle.disabled=true;
    room.inert=false;
    room.classList.add("inside");
    back.focus({preventScroll:true});
  }
  function enter(instant=false) {
    if(open || !exposed) return;
    outside.settle();
    open=true;
    pauseLane();
    handle.setAttribute("aria-expanded","true");
    signal("open");
    if(!still.hasAttribute("src")) still.src=still.dataset.src;
    run();
    if(instant || !canMove()) {cloth.clear();reveal();return}
    effect=true;
    cloth.move(1,reveal,()=>{effect=false});
  }
  function close(focus=true) {
    gesture=null;
    cloth.clear();
    effect=false;
    if(!open) return;
    open=false;
    held=false;
    if(focus)signal("close");
    pour.pause();
    push?.cancel();
    room.inert=true;
    room.classList.remove("inside");
    pour.classList.remove("visible");
    section.removeAttribute("data-brewing");
    intro.inert=!exposed;
    handle.setAttribute("aria-expanded","false");
    handle.disabled=!exposed;
    resumeLane();
    if(focus && exposed) handle.focus({preventScroll:true});
  }
  new ResizeObserver(()=>{if(open)followPour()}).observe(frame);
  pour.addEventListener("waiting",()=>push?.pause());
  pour.addEventListener("pause",()=>push?.pause());
  pour.addEventListener("playing",()=>{
    if(open) {
      followPour();
      pour.classList.add("visible");
    }
    else pour.pause();
  });
  pour.addEventListener("ended",finish);
  pour.addEventListener("error",()=>{if(open)showStill()});
  replay.addEventListener("click",()=>{
    if(!open) return;
    back.focus({preventScroll:true});
    signal("open");
    run();
  });
  back.addEventListener("click",()=>close());
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape" && open){event.preventDefault();close()}
  });
  document.addEventListener("motion",()=>{if(open)close(false)});
  document.addEventListener("visibilitychange",()=>{
    if(!open)return;
    if(document.hidden) {
      held=!pour.paused;
      pour.pause();
      if(effect) {cloth.clear();effect=false;reveal()}
    } else if(held && exposed && canMove()) {
      held=false;
      pour.play().catch(()=>{if(open)showStill()});
    }
  });
  handle.addEventListener("pointerdown",e=>{
    if(!e.isPrimary || e.button!==0 || open)return;
    skipClick=false;
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp};
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener("pointermove",e=>{
    if(!gesture || gesture.id!==e.pointerId)return;
    const dx=e.clientX-gesture.x, dy=e.clientY-gesture.y;
    if(!gesture.pull) {
      if(Math.abs(dx)+Math.abs(dy)<7)return;
      if(Math.abs(dy)>Math.abs(dx)){gesture=null;skipClick=true;return}
      gesture.pull=true;
    }
    if(canMove())cloth.drag(dx);
  });
  function release(e) {
    if(!gesture || gesture.id!==e.pointerId)return;
    const g=gesture;
    gesture=null;
    if(!g.pull)return;
    skipClick=true;
    const dx=Math.abs(e.clientX-g.x);
    if(e.type==="pointerup" && (dx>45 || (dx>22 && dx/(e.timeStamp-g.time)>.56)))enter();
    else if(canMove())cloth.move(0,null,()=>{});
    else cloth.clear();
  }
  for(const name of ["pointerup","pointercancel","lostpointercapture"])handle.addEventListener(name,release);
  handle.addEventListener("click",e=>{
    if(!skipClick || !e.detail)enter(!e.detail);
    skipClick=false;
  });
  return visible=>{
    if(exposed!==visible) {
      exposed=visible;
      if(!visible) close(false);
      outside.enable(visible);
    }
    return open;
  };
}
