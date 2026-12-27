// 余韻 • One native player, shared by the five shop stops, train and studio.
// Leave the 3D room and its hit targets intact during a swipe or failed decode.
import { komichi, streetFilms, streetRoot } from "./komichi";
import {portraits,hitoRoot,invitations} from "./hito/people";
import {turntable} from "./hito/turntable";
const films = [
  ["rocks","00:15","氷の音","On the rocks","PROPAGANDA"],
  ["noodle","00:40","湯気の向こう","A midnight bowl","MENYA HOTARU"],
  ["latte","05:50","朝のひと息","First light","KAEDE & KETTLE"],
  ["petals","06:10","椿の朝","Camellias","HANABIYORI"],
  ["needle","06:40","針を落とす","Needle drop","ONKEI RECORDS"],
  ["fold","07:00","一枚の紙から","From a single fold","BEYOND HOURS"]
];
const labels = {
  people:["人々","People"],inside:["店内","Inside"],outside:["路地","Street"],expand:["映像を開く","View film"],close:["閉じる","Close"],prev:["前の映像","Previous film"],
  next:["次の映像","Next film"],play:["再生","Play"],pause:["一時停止","Pause"],
  room:["店内へ","Shop view"],noodle:["ラーメン","Ramen"],latte:["ラテ","Latte"],film:["短編を見る","Watch films"]
};
const icons = {
  room:"M3 9l2-5h14l2 5M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v8h14v-8M10 20v-5h4v5",
  expand:"M5 8V5h3m8 0h3v3m0 8v3h-3M8 19H5v-3 M10 9l5 3-5 3z",
  close:"M6 6l12 12M6 18 18 6",prev:"M20 12H4m7-7-7 7 7 7",
  next:"M4 12h16m-7-7 7 7-7 7",play:"M7 4.5v15L19 12z",pause:"M9 5v14m6-14v14"
};
const art=key=>'<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
const inline=()=>document.documentElement.lang==="en"?1:0;
const t=key=>labels[key][inline()];
const panel=(i,role)=>{
  const div=document.createElement("div");
  div.className="yoin-frame "+role;
  div.dataset.reel=films[i][0];
  div.setAttribute("aria-hidden","true");
  return div;
};
export function yoin(){
  const walk=document.querySelector(".walk");
  if(!walk || document.querySelector("#yoin"))return;
  const host=document.createElement("dialog");
  host.id="yoin";
  host.setAttribute("aria-labelledby","yoin-name");
  host.innerHTML='<div class="yoin-view"></div><div class="yoin-head"><div class="yoin-switch"><button type="button" class="outside"></button><button type="button" class="inside"></button><button type="button" class="people"></button></div><span>余韻　/　BEYOND HOURS</span><button type="button" class="dismiss" autofocus>'+art("close")+'</button></div>'+
    '<div class="yoin-controls"><p class="yoin-time"></p><h2 id="yoin-name" aria-live="polite"></h2><div class="yoin-track"></div>'+
    '<div class="yoin-row"><span class="yoin-counter"></span><button type="button" class="prev">'+art("prev")+'</button><button type="button" class="transport"></button><button type="button" class="next">'+art("next")+'</button></div></div>';
  document.body.append(host);
  const el=q=>host.querySelector(q);
  const view=el(".yoin-view"),toggle=el(".transport");
  let collection=films, streetItem=null;
  const player=document.createElement("video");
  player.className="yoin-player";
  player.loop=player.muted=player.defaultMuted=player.playsInline=true;
  player.disablePictureInPicture=true;
  player.setAttribute("playsinline","");
  player.setAttribute("aria-hidden","true");
  player.preload="none";
  const portraitMode=turntable(host,view,()=>{
    userPause=true;
    player.pause();
    transport("play");
  },()=>{ userPause=false;start(current,true); });
  const mobile=matchMedia("(max-width:760px) and (orientation:portrait)");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const moving=()=>document.body.classList.contains("play")&&!reduced.matches&&
    !navigator.connection?.saveData&&!/^(slow-)?2g$/.test(navigator.connection?.effectiveType);
  const sources=new Map(), listeners=[], ratios=new Map();
  const base="assets/bh/yoin/";
  let current=null, pending=null, activate, standby, generation=0, frame, lastURL, reel=0, userPause=false;
  function transport(state){
    toggle.innerHTML=art(state);
    toggle.setAttribute("aria-label",t(state));
  }
  let dissolving;
  function finishCut(){
    if(!dissolving)return;
    clearTimeout(dissolving.timer);
    dissolving.slot.classList.remove("leaving");
    player.remove();
    dissolving=null;
  }
  function stop(dissolve=false){
    finishCut();
    ++generation;
    if(frame!=null)player.cancelVideoFrameCallback?.(frame);
    clearTimeout(standby);
    frame=null;
    player.pause();
    player.onplaying=player.onerror=player.onended=null;
    if(dissolve&&current&&current.slot.hasAttribute("data-projected")){
      const slot=current.slot;
      slot.classList.add("leaving");
      dissolving={slot,timer:setTimeout(finishCut,290)};
    }else player.remove();
    if(current)current.slot.removeAttribute("data-projected");
    document.body.removeAttribute("data-yoin-cover");
    if(current)document.dispatchEvent(new Event("bh-merchandise"));
    current=null;
    // Reversing the scroll within the same shop should reuse the decoder.
    standby=setTimeout(()=>{
      if(!current && lastURL) {
        player.removeAttribute("src");
        player.load();
        lastURL=null;
      }
    },1600);
  }
  function start(item,manual=false){
    if(!item)return;
    if(item!==current) {
      stop();
      current=item;
    }
    const {slot,i}=item;
    const id=++generation;
    clearTimeout(standby);
    const name=(item.people?portraits:item.street?streetFilms:films)[i][0];
    const dir=item.people?hitoRoot:item.street?streetRoot:base;
    const phone=mobile.matches;
    const url=dir+name+(phone&&!item.people?"-m":"")+".mp4";
    player.loop=!item.people;
    // Finish a gesture once. Avoid a hard cut from a returned smile
    // to the first, downward glance. Replay still uses the same decoder.
    player.onended=item.people?()=>{
      if(id===generation && current===item){userPause=true;transport("play")}
    }:null;
    function reveal(){
      if(id!==generation||current!==item)return;
      slot.dataset.projected="";
      if(item.switcher)item.switcher.hidden=false;
    }
    if(host.open){
      slot.style.backgroundImage='url("'+dir+name+(phone&&item.street?'-m':'')+'.webp")';
      if(!manual&&(!moving()||userPause)){ transport("play"); return; }
      transport("pause");
    }
    if(!moving()&&!manual)return;
    const unavailable=()=>{
      if(id!==generation)return;
      slot.removeAttribute("data-projected");
      document.body.removeAttribute("data-yoin-cover");
      if(item.switcher)item.switcher.hidden=true;
      if(host.open)transport("play");
      document.dispatchEvent(new Event("bh-merchandise"));
      lastURL=null;
    };
    player.onerror=unavailable;
    const same=url===lastURL;
    if(player.parentNode!==slot)slot.append(player);
    if(!same){
      player.src=url;
      lastURL=url;
    }
    player.onplaying=()=>{
      if(id!==generation)return;
      if(player.requestVideoFrameCallback) frame=player.requestVideoFrameCallback(reveal);
      else requestAnimationFrame(reveal);
    };
    player.play().then(()=>{if(same&&player.readyState>=2)reveal()}).catch(e=>{
      if(e.name!=="AbortError")unavailable();
    });
  }
  function show(i){
    portraitMode.leave();
    reel=(i+collection.length)%collection.length;
    const [name,time,ja,en,shop]=collection[reel];
    host.classList.toggle("street-film",collection===streetFilms);
    host.classList.toggle("people-film",collection===portraits);
    el(".people").setAttribute("aria-pressed",String(collection===portraits));
    portraitMode.select(collection===portraits&&name==="kaede");
    el(".outside").setAttribute("aria-pressed",String(collection===streetFilms));
    el(".inside").setAttribute("aria-pressed",String(collection===films));
    const track=el(".yoin-track");
    if(track.childElementCount!==collection.length)track.replaceChildren(...collection.map(()=>document.createElement("i")));
    el("#yoin-name").textContent=inline()?en:ja;
    el(".yoin-time").textContent=time+"　/　"+shop;
    el(".yoin-counter").textContent="0"+(reel+1)+"　/　0"+collection.length;
    [...el(".yoin-track").children].forEach((tick,k)=>tick.classList.toggle("current",k===reel));
    view.dataset.reel=name;
    userPause=false;
    start({slot:view,i:reel,street:collection===streetFilms,people:collection===portraits});
  }
  function open(i,series=films){
    if(document.hidden)return;
    if(!host.open){
      clearTimeout(activate);
      pending=null;
      host.showModal();
    }
    collection=series;
    show(i);
  }
  // Two portraits are in the bar. The opening lane and final paper
  // sequence have no individual sitter. Keep the same shop on tab changes.
  el(".outside").onclick=()=>{if(collection!==streetFilms)open(collection===portraits?Math.max(1,reel):reel+1,streetFilms)};
  el(".inside").onclick=()=>{if(collection!==films)open(Math.max(0,reel-1))};
  el(".people").onclick=()=>{
    if(collection===portraits)return;
    const shop=collection===streetFilms?Math.max(0,reel-1):reel;
    open(shop===0?0:Math.min(5,shop+1),portraits);
  };
  function label(){
    watch.querySelector("span").textContent=t("film");
    for(const k of ["outside","inside","people"])el("."+k).textContent=t(k);
    for(const [b,i] of listeners){
      const what=t("expand")+" · "+films[i][inline()+2];
      b.title=what;
      b.setAttribute("aria-label",what);
      const text=b.querySelector('span');
      if(text)text.textContent=t("film");
    }
    for(const item of sources.values()){
      if(item.switcher)item.switcher.querySelector("span").textContent=t(item.wide?films[item.i][0]:"room");
    }
    portraitMode.label();
    el(".dismiss").setAttribute("aria-label",t("close"));
    for(const k of ["prev","next"])el("."+k).setAttribute("aria-label",t(k));
    if(host.open){
      el("#yoin-name").textContent=collection[reel][inline()+2];
      transport(player.paused?"play":"pause");
    }
  }
  function button(target,i,caption=false){
    const b=document.createElement("button");
    b.type="button";
    b.className="yoin-open";
    b.setAttribute("aria-haspopup","dialog");
    b.innerHTML=art("expand")+(caption?"<span></span>":"");
    b.onclick=()=>open(i);
    target.append(b);
    listeners.push([b,i]);
  }
  el(".dismiss").onclick=()=>host.close();
  el(".prev").onclick=()=>show(reel-1);
  el(".next").onclick=()=>show(reel+1);
  function pause(){
    if(portraitMode.active){portraitMode.leave();userPause=true}
    userPause=!player.paused;
    if(userPause){player.pause();transport("play")}
    else start(current,true);
  }
  toggle.onclick=pause;
  // A #walk fragment can move focus to the body after the modal opens.
  // Handle the very first arrow key on a deep link as well as button focus.
  document.addEventListener("keydown",ev=>{
    if(!host.open||ev.defaultPrevented||ev.altKey||ev.ctrlKey||ev.metaKey)return;
    if(ev.key==="ArrowLeft"||ev.key==="ArrowRight"){
      ev.preventDefault();
      show(reel+(ev.key==="ArrowLeft"?-1:1));
    }
  });
  let swipe;
  view.onpointerdown=e=>{if(e.isPrimary)swipe=[e.clientX,e.clientY]};
  view.onpointercancel=()=>{swipe=null};
  view.onpointerup=e=>{
    if(!swipe||!e.isPrimary)return;
    const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];swipe=null;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)show(reel+(dx>0?-1:1));
  };
  host.addEventListener("close",()=>{portraitMode.leave();stop();view.style.backgroundImage="";update()});
  function pick(){
    if(streetItem)return streetItem;
    let best=null,area=.16;
    for(const [node,item] of sources){
      const ratio=ratios.get(node)||0;
      if(ratio<area||node.inert||node.hidden||item.wide)continue;
      if(item.lens){
        const {detail,close}=item.lens.dataset;
        if(detail!=="yes"&&!(detail==="auto"&&close==="yes"))continue;
      }
      best=item;
      area=ratio;
    }
    return best;
  }
  function update(){
    if(host.open)return;
    const next=document.hidden||!moving()?null:pick();
    if(next===pending)return;
    clearTimeout(activate);
    pending=next;
    if(current&&current!==next){
      const room=current.wide||current.lens?.dataset.detail==="no"||current.lens?.dataset.detail==="display";
      stop((room||current.street)&&!next&&moving()&&!document.hidden);
    }
    if(next)activate=setTimeout(()=>{
      if(next===pending&&!host.open&&!document.hidden)start(next);
    },next.shop?235:110);
  }
  const obs=new IntersectionObserver(entries=>{
    for(const e of entries)ratios.set(e.target,e.intersectionRatio);
    update();
  },{threshold:[0,.16,.34,.55,.72,.95]});
  const changes=new MutationObserver(update);
  function observe(node,i,slot,shop,lens){
    sources.set(node,{i,slot,shop,lens});
    obs.observe(node);
    changes.observe(node,{attributes:true,attributeFilter:["hidden","inert"]});
    if(lens)changes.observe(lens,{attributes:true,attributeFilter:["data-close","data-detail"]});
  }
  function stores(){
    for(const node of walk.querySelectorAll("[data-example]")){
      if(sources.has(node))continue;
      const shop=node.dataset.example;
      const i=["bar","hotaru","kaede","bloom","vinyl"].indexOf(shop);
      if(i<0)continue;
      const slot=panel(i,i===0?"glass-take":"counter-take");
      (i===0?node.querySelector(".mini-cover"):node).prepend(slot);
      // Keep live actors moving until the insert fully covers them.
      slot.addEventListener("animationend",e=>{
        if(e.animationName==="yoin-expose"&&current?.slot===slot&&i!==0&&
          slot.hasAttribute("data-projected"))document.body.dataset.yoinCover=shop;
      });
      button(node.querySelector(".regular"),i);
      observe(node,i,slot,shop,node.querySelector(".shop-lens"));
      // The bowl and the latte have no native close-up switch. Keep a way
      // back to the people and their gestures without leaving the demo.
      if(i===1||i===2){
        const item=sources.get(node);
        const b=item.switcher=document.createElement("button");
        b.type="button";
        b.className="yoin-return";
        b.hidden=true;
        b.innerHTML=art("room")+"<span></span>";
        b.onclick=()=>{
          item.wide=!item.wide;
          b.innerHTML=art(item.wide?"expand":"room")+"<span></span>";
          label();update();
        };
        node.querySelector(".regular").prepend(b);
      }
    }
    label();
  }
  const watch=document.createElement("button");
  watch.className="komichi-open yoin-open";
  watch.hidden=true;
  watch.type="button";
  watch.setAttribute("aria-haspopup","dialog");
  watch.innerHTML=art("expand")+"<span></span>";
  watch.onclick=()=>open(Number(watch.dataset.index),streetFilms);
  document.body.append(watch);
  document.addEventListener("walkready",stores);
  stores();
  document.querySelectorAll(".asagiri-shot").forEach((node,k)=>{
    const slot=panel(k+1,"train-take");
    node.querySelector(".asagiri-image").after(slot);
    observe(node,k+1,slot);
  });
  const craft=document.querySelector(".atelier .craft");
  if(craft){
    const sheet=document.createElement("div");
    sheet.className="yoin-fold";
    const paper=document.createElement("img");
    paper.loading="lazy";paper.alt="";paper.decoding="async";paper.src=base+"fold.webp";
    sheet.append(paper);
    const slot=panel(5,"paper-take");
    sheet.append(slot);
    button(sheet,5,true);
    craft.before(sheet);
    observe(sheet,5,slot);
  }
  label();
  document.addEventListener("langchange",label);
  invitations(host,open);
  const refreshStreet=komichi(host,moving,item=>{
    streetItem=item;
    update();
  },watch);
  const sync=()=>{
    refreshStreet();
    for(const item of sources.values())if(item.switcher)item.switcher.hidden=!moving()||(!item.wide&&item!==current);
    if(!host.open)return update();
    if(document.hidden||userPause||!moving()){player.pause();transport("play")}
    else start(current);
  };
  document.addEventListener("visibilitychange",sync);
  document.addEventListener("motion",()=>requestAnimationFrame(sync));
  mobile.addEventListener("change",()=>{
    if(!current||document.hidden||current.people)return;
    const keepPause=userPause;
    start(current);
    if(keepPause)player.pause();
  });
  reduced.addEventListener("change",sync);
  navigator.connection?.addEventListener("change",sync);
  window.addEventListener("pagehide",()=>player.pause());
  window.addEventListener("pageshow",()=>{if(current&&!userPause&&moving()&&!document.hidden)start(current)});
  const requested=new URLSearchParams(location.search).get("film");
  const person=requested?.startsWith("people-");
  const series=person?portraits:streetFilms.some(row=>row[0]===requested)?streetFilms:films;
  const entry=series.findIndex(row=>row[0]===(person?requested.slice(7):requested));
  if(entry!==-1){
    const check=()=>{
      if(document.querySelector("#andon[open]")||document.documentElement.dataset.dusk==="waiting")return;
      gate.disconnect();
      open(entry,series);
      const refocus=()=>requestAnimationFrame(()=>{
        if(host.open&&!host.contains(document.activeElement))el(".dismiss").focus({preventScroll:true});
      });
      if(document.readyState==="complete")refocus();
      else window.addEventListener("load",refocus,{once:true});
    };
    const gate=new MutationObserver(check);
    gate.observe(document.documentElement,{attributes:true,attributeFilter:["data-dusk"]});
    const andon=document.getElementById("andon");
    if(andon)gate.observe(andon,{attributes:true,attributeFilter:["open"]});
    check();
  }
}
