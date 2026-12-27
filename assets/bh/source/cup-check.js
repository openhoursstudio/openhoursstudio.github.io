// Optional on-device check (?cupcheck=1). No identifiers, storage,
// beacons or uploads. The panel appears only after the shot has finished.
export function inspect(room, video, veil) {
  const panel=document.createElement("aside");
  panel.className="cup-check";
  panel.hidden=true;
  panel.setAttribute("role","status");
  const heading=document.createElement("strong"), readings=document.createElement("dl");
  const dismiss=document.createElement("button");
  dismiss.type="button";
  dismiss.textContent="×";
  dismiss.onclick=()=>{panel.hidden=true};
  panel.append(heading,dismiss,readings);
  room.append(panel);
  const root=document.documentElement;
  root.setAttribute("data-cup-check","");
  const quality=()=>video.getVideoPlaybackQuality?.();
  const ms=v=>Number.isFinite(v) ? Math.round(v)+" ms" : "—";
  let take, raf, frame, clock;
  function stop() {
    cancelAnimationFrame(raf);
    cancelAnimationFrame(clock);
    if(frame!=null) video.cancelVideoFrameCallback?.(frame);
    frame=null;
  }
  // Measure only the release, independent of the film's 30 fps decoder.
  // This is a main-thread scheduling gap, not a dropped compositor frame.
  function measureCurtain() {
    if(!take || veil.hidden || document.hidden) return;
    const now=performance.now();
    take.longest=Math.max(take.longest || 0,now-take.last);
    take.last=now;
    raf=requestAnimationFrame(measureCurtain);
  }
  // Distinct frame callbacks give a useful lower bound on observed video
  // frames. Missing callbacks do not imply that the decoder dropped frames.
  function countFrames(run) {
    if(!video.requestVideoFrameCallback || frame!=null) return;
    function observe(now,meta) {
      if(run!==take || run.finished) return;
      frame=null;
      if(video.paused || video.ended) return;
      if(!video.seeking && !document.hidden && meta.mediaTime>run.lastMediaTime) {
        run.observed++;
        run.lastMediaTime=meta.mediaTime;
        if(meta.mediaTime>0) run.motion??=Math.max(now,meta.expectedDisplayTime || 0)-run.when;
      }
      frame=video.requestVideoFrameCallback(observe);
    }
    frame=video.requestVideoFrameCallback(observe);
  }
  // Some WebViews expose rVFC without delivering callbacks. Keep a clock
  // fallback only until the first visible motion, never for the full shot.
  function trackStart() {
    if(!take || take.finished || video.paused || document.hidden || take.motion!=null || take.clockMotion!=null) return;
    if(!video.seeking && video.currentTime>0 && video.classList.contains("visible")) {
      take.clockMotion=elapsed();
    } else clock=requestAnimationFrame(trackStart);
  }
  function show() {
    if(!take || !room.classList.contains("inside") || !room.classList.contains("served")) return;
    stop();
    take.finished=true;
    const en=root.lang==="en";
    take.end??=quality();
    const q=take.end;
    const frames=q?.totalVideoFrames-(take.start?.totalVideoFrames||0);
    const drops=q?.droppedVideoFrames-(take.start?.droppedVideoFrames||0);
    // Both encodes run at 30 fps. Some phone decoders report only a
    // single frame after all nine seconds; never render that as “0 / 1”.
    const expected=video.duration*30;
    const reliable=video.ended && frames>1 && frames>=expected*.5 && frames<=expected*1.5 &&
      drops>=0 && drops<=frames && frames+1>=take.observed;
    const wait=Math.max(0,(take.motion??take.clockMotion)-take.sweep);
    const sorted=take.samples.slice().sort((a,b)=>a-b);
    const mic=take.cues ? (en?"On":"あり") : (en?"No cue":"未検出");
    const device=/\bLine\//i.test(navigator.userAgent) ? "LINE" : "Web";
    heading.textContent=device+" · "+(video.ended ? (en?"Playback":"再生結果") : (en?"Still image":"静止画"));
    dismiss.setAttribute("aria-label",en?"Close results":"結果を閉じる");
    readings.replaceChildren();
    function row(ja,english,val) {
      const dt=document.createElement("dt"),dd=document.createElement("dd");
      dt.textContent=en?english:ja;
      dd.textContent=val;
      readings.append(dt,dd);
    }
    row("のれん","Curtain",ms(take.sweep));
    row("映像の開始","Video start",ms(take.first));
    if(reliable) row("コマ落ち","Dropped frames",drops+" / "+frames);
    else row("観測フレーム数","Frames observed",take.observed>1 ? take.observed : "—");
    row("再生中の待機","Buffer stops",take.stalls);
    row("注ぐ音","Pour audio",mic);
    row("推定ずれ・中央値","Est. clock gap · median",ms(sorted[Math.floor(sorted.length/2)]));
    row("のれん後の待ち時間","Wait after curtain",ms(wait));
    row("のれんの最大間隔","Curtain · max gap",ms(take.longest));
    panel.hidden=false;
  }
  const elapsed=()=>performance.now()-take.when;
  document.addEventListener("bh:brew",e=>{
    stop();
    panel.hidden=true;
    const now=performance.now();
    take=e.detail==="close" ? null :
      {when:now,last:now,start:quality(),cues:0,stalls:0,samples:[],observed:0,lastMediaTime:-1};
    if(e.detail==="open") raf=requestAnimationFrame(measureCurtain);
  });
  document.addEventListener("bh:cup-offset",e=>{
    if(take) take.samples.push(Math.abs(e.detail)*1000);
  });
  document.addEventListener("bh:cup-clock",()=>{if(take)take.cues++});
  new MutationObserver(()=>{
    if(!take || !veil.hidden || !take.longest || take.sweep!=null) return;
    cancelAnimationFrame(raf);
    take.sweep=elapsed();
    take.longest=Math.max(take.longest,take.sweep+take.when-take.last);
  }).observe(veil,{attributes:true,attributeFilter:["hidden"]});
  new MutationObserver(()=>{
    if(!room.classList.contains("inside")) {
      panel.hidden=true;
      if(!room.classList.contains("entering")) {stop();take=null}
    }
    else if(room.classList.contains("served")) show();
  }).observe(room,{attributes:true,attributeFilter:["class"]});
  video.addEventListener("playing",()=>{
    if(!take || take.finished) return;
    take.first??=elapsed();
    countFrames(take);
    cancelAnimationFrame(clock);
    trackStart();
  });
  video.addEventListener("waiting",()=>{if(take?.first && !video.seeking && !document.hidden)take.stalls++});
  document.addEventListener("langchange",()=>{if(!panel.hidden)show()});
}
