// 小径 · Window light between the live doorways. The shop and the street
// share a single native player. Keep camera inputs on the same scroll clock.
import {shot, phaseAt, fade, unit} from "./route";

export const streetFilms = [
  ["lane","00:01","雨の小径","After the rain","TOKYO"],
  ["propaganda","00:14","琥珀の灯り","A pool of amber","PROPAGANDA"],
  ["hotaru","00:39","赤いのれん","The red curtain","MENYA HOTARU"],
  ["kaede","05:49","最初の灯り","Before sunrise","KAEDE & KETTLE"],
  ["hanabiyori","06:09","花屋の軒先","Under the awning","HANABIYORI"],
  ["onkei","06:39","青いネオン","Electric blue","ONKEI RECORDS"],
  ["asa","06:59","開店前","Before opening","KISSATEN"]
];
export const streetRoot = "assets/bh/komichi/";

export function komichi(host, enabled, change, watch){
  const passage=document.querySelector(".passage");
  if(!passage)return ()=>{};
  const flight=passage.closest(".flight");
  const mount=document.createElement("div");
  mount.className="komichi";
  mount.setAttribute("aria-hidden","true");
  mount.hidden=true;
  const shotBox=document.createElement("div");
  shotBox.className="komichi-lens";
  const slot=document.createElement("div");
  slot.className="komichi-take";
  shotBox.append(slot);
  mount.append(shotBox);
  passage.querySelector(".paper-lights").after(mount);
  const items=streetFilms.map((row,i)=>({i,slot,street:true}));
  function cover(on){
    const wasOn=passage.hasAttribute("data-insert");
    const showButton=on&&active<=1;
    if(watch.hidden===showButton)watch.hidden=!showButton;
    if(showButton)watch.dataset.index=active;
    if(wasOn===on)return;
    passage.toggleAttribute("data-insert",on);
    if(!on)passage.removeAttribute("data-komichi");
    document.dispatchEvent(new Event("bh-merchandise"));
  }
  // A poster is the first frame of its take, not a second video player.
  const portrait=matchMedia("(max-width:760px) and (orientation:portrait)");
  const plates=new Map();
  let active=-1, presented=null, visible=false, choice=null, timer=0, settled=false;
  let dissolved=false;
  function paint(){
    if(active<0)return;
    const frame=plates.get(active);
    if(frame?.ready && presented!==frame){
      presented?.remove();
      presented=frame;
      shotBox.prepend(frame);
    }
    const ready=!!(presented||slot.hasAttribute("data-projected"));
    cover(visible&&ready);
    const covered=visible&&ready&&settled&&dissolved;
    if(covered!==passage.hasAttribute("data-komichi")){
      passage.toggleAttribute("data-komichi",covered);
      if(!covered)document.dispatchEvent(new Event("bh-merchandise"));
    }
  }
  function load(i){
    if(plates.has(i))return;
    if(plates.size>=2){
      for(const [k] of plates)if(k!==active){plates.delete(k);break}
    }
    const frame=new Image();
    frame.alt="";
    frame.decoding="async";
    frame.fetchPriority=i===active?"auto":"low";
    plates.set(i,frame);
    frame.onload=async()=>{
      try{await frame.decode()}catch{return}
      if(plates.get(i)!==frame)return;
      frame.ready=true;
      if(i===active)paint();
    };
    frame.src=streetRoot+streetFilms[i][0]+(portrait.matches?"-m.webp":".webp");
  }
  // Release idle WebGL only after an opaque, decoded layer has taken over.
  shotBox.addEventListener("animationend",e=>{
    if(e.animationName==="komichi-in"&&active>=0){
      settled=true;
      // A direct jump from hidden needs no CSS transition.
      if(visible && getComputedStyle(mount).opacity==="1")dissolved=true;
      paint();
    }
  });
  mount.addEventListener("transitionend",e=>{
    if(e.target!==mount||e.propertyName!=="opacity")return;
    dissolved=visible;
    paint();
  });
  function select(index,alpha=0,distance=0){
    if(index===-1&&active===-1)return;
    if(index!==active){
      visible=settled=dissolved=false;
      presented?.remove();
      presented=null;
      active=index;
      mount.hidden=index<0;
      if(index>=0){
        mount.dataset.shot=streetFilms[index][0];
        load(index);
      }else delete mount.dataset.shot;
    }
    // Resolve a stationary scroll to one exposure. Hysteresis keeps touch
    // jitter at a door from repeatedly starting and stopping the decoder.
    const next=alpha>(visible ? .35 : .55);
    if(next!==visible){
      visible=next;
      dissolved=false;
    }
    if(index>=0){
      mount.style.opacity=visible?"1":"0";
      // Start the pull toward the live doorway in the last third of
      // the shot. Use the same axis in reverse, never a delayed scroll tween.
      const close=fade(distance,.5,1);
      const zoom=index===0 ? .146*distance:.104*distance+.414*close;
      shotBox.style.transform="scale("+(1+zoom).toFixed(4)+")";
    }
    if(index<0)cover(false);
    else paint();
    const item=visible ? items[index] : null;
    if(item!==choice){
      choice=item;
      change(item);
    }
  }
  let ahead=-1;
  function plan(i){
    if(i===ahead)return;
    clearTimeout(timer);
    ahead=i;
    if(i>=0&&!navigator.connection?.saveData)timer=setTimeout(()=>{
      if(!document.hidden&&!host.open&&enabled())load(i);
      ahead=-1;
    },170);
  }
  function travel(){
    if(host.open)return;
    if(!enabled()||document.hidden||!flight.classList.contains("night-run")){
      plan(-1);
      return select(-1);
    }
    const x=Number(passage.dataset.walk??-1);
    const t=Number(passage.dataset.travel??0);
    // Keep the vending machine, person under the umbrella and shop
    // controls in their live slots. Leave the lens before a door opens.
    let index=-1,u=0,next=-1;
    if(x<0){
      if(t>.006&&t<.168){index=0;u=unit(t,.006,.168)}
      else if(t>.652&&t<.876){index=1;u=unit(t,.652,.876)}
      else if(t>.4&&t<=.652)next=1;
      else if(t===0&&Number(flight.dataset.run)>.18)next=0;
    }else{
      const k=shot(x);
      const phase=phaseAt(x,k);
      if(k%2){
        const out=k===3 ? .721 : .88;
        if(phase>.21&&phase<out){
          index=2+(k-1)/2;
          u=unit(phase,.21,out);
        }else if(phase<=.21)next=2+(k-1)/2;
      }else if(k<10&&phase>.58)next=2+k/2;
    }
    plan(next);
    if(index<0)return select(-1);
    const alpha=fade(u,0,.255)*(1-fade(u,.681,1));
    select(index,alpha,fade(u,0,1));
  }
  new MutationObserver(paint).observe(slot,{attributes:true,attributeFilter:["data-projected"]});
  passage.addEventListener("travel",travel);
  new MutationObserver(travel).observe(host,{attributes:true,attributeFilter:["open"]});
  document.addEventListener("visibilitychange",travel);
  window.addEventListener("pageshow",travel);
  portrait.addEventListener("change",()=>{
    plates.clear();
    if(active>=0)load(active);
  });
  travel();
  return travel;
}
