// Kept behind import(). No second renderer or GLB request on the walking route.
import * as T from "three/src/Three.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export async function display(slot, signal, failed) {
  const url="assets/bh/hito/kaede.glb";
  const response=await fetch(url,{signal});
  if(!response.ok)throw Error("Character unavailable");
  const file=await response.arrayBuffer();
  signal.throwIfAborted?.();
  const model=await new GLTFLoader().parseAsync(file,"");
  const figure=model.scene, scene=new T.Scene();
  const camera=new T.PerspectiveCamera(29,1,.05,12);
  const pivot=new T.Group();
  scene.add(pivot);
  pivot.add(figure);
  const mixer=new T.AnimationMixer(figure);
  const bow=mixer.clipAction(model.animations[0]).setLoop(T.LoopOnce,1);
  bow.clampWhenFinished=true;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  // Start on the authored rest pose even for a still. Leave the rig
  // there after one bow, instead of asking the GPU to run forever.
  bow.play();
  mixer.update(0);
  let performing=!reduce.matches;
  mixer.addEventListener("finished",()=>{performing=false;slot.dataset.bow="rest"});
  function greet(){
    if(performing)return;
    bow.reset().play();
    slot.dataset.bow="playing";
    performing=true;prev=performance.now();schedule();
  }
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.07;
  renderer.setClearColor(0,0);
  const dom=renderer.domElement;
  const lamp=(colour,strength,x,y,z)=>{
    const l=new T.DirectionalLight(colour,strength);
    l.position.set(x,y,z);
    scene.add(l);
  };
  scene.add(new T.HemisphereLight(0xffead3,0x714431,.79));
  lamp(0xffdab2,2.4,2.5,2.95,2.85);
  lamp(0x9cbbe1,1.12,-4,1.8,1.2);
  lamp(0xffc787,3.8,.82,2.31,-2.36);
  // Soft, grounded penumbra; no live shadow map or screen-sized effects.
  const feather=document.createElement("canvas");
  feather.width=feather.height=128;
  const ctx=feather.getContext("2d");
  const grad=ctx.createRadialGradient(64,64,0,64,64,64);
  grad.addColorStop(0,"#000c");grad.addColorStop(.4,"#0008");grad.addColorStop(1,"#0000");
  ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
  const shadow=new T.Mesh(new T.PlaneGeometry(1.48,.88),
    new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(feather),depthWrite:false}));
  shadow.rotation.x=-Math.PI*.5;shadow.position.y=.003;
  pivot.add(shadow);
  let yaw=-.16,goal=yaw,drag=null,prev=0,frame=0,disposed=false;
  slot.setAttribute("aria-valuenow","-9");
  function schedule(){
    if(!frame&&!document.hidden&&!disposed)frame=requestAnimationFrame(draw);
  }
  function draw(now){
    frame=0;
    if(document.hidden||disposed)return;
    const dt=Math.max(0,Math.min(.052,(now-prev)*.001));
    if(!drag&&!reduce.matches&&now-prev<31){schedule();return}
    prev=now;
    if(performing)mixer.update(dt);
    yaw+=(goal-yaw)*(reduce.matches?1:1-Math.exp(-dt*(drag?28:12)));
    pivot.rotation.y=yaw;
    renderer.render(scene,camera);
    if(performing||Math.abs(yaw-goal)>.0005)schedule();
  }
  function resize(){
    const w=slot.clientWidth,h=slot.clientHeight;
    if(!w||!h)return;
    renderer.setPixelRatio(Math.min(1.65,devicePixelRatio,1150/Math.max(w,h)));
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.position.set(0,1.03,Math.max(3.57,1.96/camera.aspect));
    camera.lookAt(0,.82,0);
    camera.updateProjectionMatrix();schedule();
  }
  function turn(x){
    goal=T.MathUtils.clamp(x,-Math.PI,Math.PI);
    slot.setAttribute("aria-valuenow",String(Math.round(goal*180/Math.PI)));
    schedule();
  }
  const obs=new ResizeObserver(resize);
  function listen(el,name,fn){el.addEventListener(name,fn,{signal})}
  function start(){
    slot.append(dom);
    slot.dataset.bow=performing?"playing":"rest";
    listen(dom,"webglcontextlost",failed);
    listen(slot,"pointerdown",e=>{
      if(!e.isPrimary||e.button!==0)return;
      drag={x:e.clientX,y:e.clientY,angle:yaw,moved:false};slot.setPointerCapture(e.pointerId);
    });
    listen(slot,"pointermove",e=>{
      if(!drag||!e.isPrimary)return;
      if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;
      if(drag.moved)turn(drag.angle+(e.clientX-drag.x)*Math.PI*2/Math.min(600,slot.clientWidth));
    });
    listen(slot,"pointerup",e=>{
      if(drag&&e.isPrimary&&!drag.moved)greet();
    });
    listen(slot,"lostpointercapture",()=>{drag=null;schedule()});
    listen(slot,"keydown",e=>{
      if(e.key==="Enter"||e.key===" ")greet();
      else if(e.key==="Home")turn(0);
      else if(e.key==="End")turn(Math.PI);
      else if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))
        turn(goal+(e.key==="ArrowLeft"||e.key==="ArrowDown"?-.21:.21));
      else return;
      e.stopPropagation();e.preventDefault();
    });
    listen(document,"visibilitychange",()=>{prev=performance.now();schedule()});
    listen(reduce,"change",()=>{
      if(reduce.matches){
        performing=false;
        bow.reset().play();mixer.update(0);
        slot.dataset.bow="rest";
      }
      schedule();
    });
    resize();obs.observe(slot);
  }
  function dispose(){
    disposed=true;cancelAnimationFrame(frame);obs.disconnect();
    mixer.stopAllAction();mixer.uncacheRoot(figure);
    const resources=new Set();
    scene.traverse(o=>{
      if(!o.isMesh)return;
      resources.add(o.geometry);
      if(o.skeleton)resources.add(o.skeleton);
      for(const m of [o.material].flat()){
        resources.add(m);
        for(const v of Object.values(m))if(v?.isTexture)resources.add(v);
      }
    });
    for(const obj of resources){obj.dispose();obj.image?.close?.()}
    renderer.dispose();renderer.forceContextLoss();dom.remove();
  }
  return {start,dispose};
}
