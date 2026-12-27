// The heavy viewer only enters the graph on an explicit press.
export function turntable(host,view,pause,resume) {
  const b=document.createElement("button"), note=document.createElement("span");
  b.type="button";
  b.className="hito-model";
  b.hidden=true;
  const place=document.createElement("div");
  place.className="hito-place";
  place.hidden=true;
  place.setAttribute("role","slider");
  place.setAttribute("aria-valuemin","-180");
  place.setAttribute("aria-valuemax","180");
  place.setAttribute("aria-valuenow","0");
  place.tabIndex=0;
  note.className="hito-status";
  note.setAttribute("role","status");
  const row=host.querySelector(".yoin-row");
  row.insertBefore(b,row.querySelector(".prev"));
  view.after(place,note);
  let live=null,active=false,error=false,epoch=0,controller;
  function label(){
    const en=document.documentElement.lang==="en";
    b.textContent=active?(en?"Film":"映像"):"3D";
    b.setAttribute("aria-pressed",String(active));
    b.setAttribute("aria-label",active?(en?"Back to film":"映像に戻る"):(en?"View 3D character":"3Dで見る"));
    place.setAttribute("aria-label",en?"Rotate the barista · Enter to bow":"バリスタを回転、Enterでお辞儀");
    place.setAttribute("aria-keyshortcuts","Enter Space");
    note.textContent=error?(en?"3D unavailable · Film view":"3Dを読み込めませんでした"):
      !active?"":live?(en?"Drag to turn · Tap to bow":"ドラッグで回転 · タップでお辞儀"):(en?"Loading 3D…":"3Dを読み込み中…");
  }
  function leave(){
    ++epoch;
    controller?.abort();
    live?.dispose();
    place.replaceChildren();
    live=controller=null;
    place.hidden=true;
    active=error=false;
    host.removeAttribute("data-model");
    label();
  }
  function fail(id){
    if(id!==epoch)return;
    leave();
    error=true;
    label();
  }
  b.onclick=async()=>{
    if(active){leave();resume();return}
    const id=++epoch;
    pause();error=false;active=true;label();
    controller=new AbortController();
    try{
      const {display}=await import("./viewer");
      if(id!==epoch)return;
      const model=await display(place,controller.signal,()=>fail(id));
      if(id!==epoch){model.dispose();return}
      live=model;
      host.dataset.model="ready";
      place.hidden=false;
      label();model.start();
    }catch{fail(id)}
  };
  return {leave,label,select:on=>{b.hidden=!on},get active(){return active}};
}
