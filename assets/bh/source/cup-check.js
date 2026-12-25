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
  let take;
  function show() {
    if(!take || !room.classList.contains("inside") || !room.classList.contains("served")) return;
    const en=root.lang==="en", q=quality();
    const frames=q?.totalVideoFrames-(take.start?.totalVideoFrames||0);
    const drops=q?.droppedVideoFrames-(take.start?.droppedVideoFrames||0);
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
    row("コマ落ち","Dropped frames",frames>0 && drops>=0 ? drops+" / "+frames : "—");
    row("再生中の待機","Buffer stops",take.stalls);
    row("注ぐ音","Pour audio",mic);
    row("推定ずれ・中央値","Est. clock gap · median",ms(sorted[Math.floor(sorted.length/2)]));
    panel.hidden=false;
  }
  const elapsed=()=>performance.now()-take.when;
  document.addEventListener("bh:brew",e=>{
    panel.hidden=true;
    take=e.detail==="close" ? null :
      {when:performance.now(),start:quality(),cues:0,stalls:0,samples:[]};
  });
  document.addEventListener("bh:cup-offset",e=>{
    if(take) take.samples.push(Math.abs(e.detail)*1000);
  });
  document.addEventListener("bh:cup-clock",()=>{if(take)take.cues++});
  new MutationObserver(()=>{
    if(veil.hidden && take && !take.sweep) take.sweep=elapsed();
  }).observe(veil,{attributes:true,attributeFilter:["hidden"]});
  new MutationObserver(()=>{
    if(!room.classList.contains("inside")) panel.hidden=true;
    else if(room.classList.contains("served")) show();
  }).observe(room,{attributes:true,attributeFilter:["class"]});
  video.addEventListener("playing",()=>{if(take)take.first??=elapsed()});
  video.addEventListener("waiting",()=>{if(take?.first && !video.seeking && !document.hidden)take.stalls++});
  document.addEventListener("langchange",()=>{if(!panel.hidden)show()});
}
