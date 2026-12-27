// 人物 · Real camera framings anchored to the live cast, not to scroll speed.
export const portraits=[
  ["bar","00:16","一杯の支度","A quiet stir","PROPAGANDA"],
  ["kanpai","00:19","今夜も乾杯","One more toast","PROPAGANDA"],
  ["hotaru","00:41","お待ちどうさま","Served with care","MENYA HOTARU"],
  ["kaede","05:51","朝の一杯","The first coffee","KAEDE & KETTLE"],
  ["hanabiyori","06:11","花を束ねて","The last stem","HANABIYORI"],
  ["onkei","06:41","音に耳を澄ます","Listening in","ONKEI RECORDS"]
];
export const hitoRoot="assets/bh/hito/";
const lang=()=>+(document.documentElement.lang==="en");
// The shop demos have their own controls. Offer a close-up only when
// the person is in view, clear of the demo, the door and the street film.
function at(stage) {
  const x=Number(stage.dataset.walk??-1),t=Number(stage.dataset.travel??0);
  if(x<0){
    if(t>=1.02 && t<1.265)return 1;
    if(t>=1.30 && t<=1.56)return 0;
  }
  if(x>=3.56&&x<4.48)return 2;
  if(x>=7.96&&x<8.93)return 3;
  if(x>=12.30&&x<13.25)return 4;
  if(x>=16.7&&x<17.67)return 5;
  return -1;
}
export function invitations(host,open) {
  const stage=document.querySelector(".passage"),flight=stage?.closest(".flight");
  if(!flight)return;
  const b=document.createElement("button");
  b.hidden=true;
  b.type="button";b.className="hito-open";
  b.setAttribute("aria-haspopup","dialog");
  b.innerHTML='<i aria-hidden="true"></i><span></span><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 3q0-1.6 1.4-.8l8.4 5q1.2.8 0 1.6l-8.4 5Q4 14.6 4 13z"/></svg>';
  document.body.append(b);
  let index=-1;
  function label(){
    const a=lang(),text=["人物短編","Portrait"][a];
    b.querySelector("span").textContent=text;
    if(index>=0)b.setAttribute("aria-label",text+" · "+portraits[index][2+a]);
  }
  function frame(){
    if(host.open)return;
    const i=flight.classList.contains("night-run")&&!stage.hasAttribute("data-insert")?at(stage):-1;
    if(i===index)return;
    index=i;
    b.hidden=i<0;
    if(i<0)return;
    b.dataset.subject=portraits[i][0];
    b.querySelector("i").style.backgroundImage='url("'+hitoRoot+portraits[i][0]+'-icon.webp")';
    label();
  }
  b.onclick=()=>{if(index>=0)open(index,portraits)};
  stage.addEventListener("travel",frame);
  new MutationObserver(frame).observe(stage,{attributes:true,attributeFilter:["data-insert"]});
  new MutationObserver(frame).observe(flight,{attributes:true,attributeFilter:["class"]});
  host.addEventListener("close",frame);
  document.addEventListener("langchange",label);
  frame();
}
