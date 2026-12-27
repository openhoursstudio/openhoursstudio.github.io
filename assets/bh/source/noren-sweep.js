// Cache two dyed, stitched panels on approach. Only their transforms change
// as we duck underneath. Repainting hundreds of strips each frame can take
// longer than the sound cue itself on a software compositing path.
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => { x=clamp(x); return x*x*(3-2*x); };

function dye(aspect, dir) {
  const tile = document.createElement("canvas");
  tile.width=384; tile.height=512;
  const g=tile.getContext("2d");
  const shade=g.createLinearGradient(0,0,120,512);
  shade.addColorStop(0,"#520f0a");
  shade.addColorStop(.64,"#a82a17");
  shade.addColorStop(1,"#d05229");
  g.fillStyle=shade;
  g.fillRect(0,0,384,512);
  // Interlocked warp and weft, double stitching and an indigo-red selvage.
  let seed=537;
  function grain() { seed=seed*16807%2147483647; return seed/2147483647 }
  for (let i=0;i<512;i++) {
    g.fillStyle="rgba(34,7,0,"+(grain()*.17)+")";
    g.fillRect(i,0,.8,512);
    g.fillStyle="rgba(255,214,150,"+(grain()*.128)+")";
    g.fillRect(0,i,384,.7);
  }
  g.strokeStyle="#42090573";
  g.lineWidth=6;
  g.strokeRect(2,2,380,508);
  g.lineWidth=1.5;
  g.setLineDash([4,3]);
  g.strokeStyle="#ffbf7759";
  g.strokeRect(10,10,364,489);
  g.setLineDash([]);
  g.save();
  g.translate(192,285);
  g.scale(Math.min(1,1/aspect),Math.min(1,aspect));
  g.translate(-192,-285);
  if(dir>0) {
    g.strokeStyle=g.fillStyle="#f1d4a9";
    g.lineWidth=3.5;
    g.beginPath();
    g.arc(192,285,87,0,Math.PI*2);
    g.stroke();
    g.fill(new Path2D("M119 285l28-20 23 10 16 26-40-26z M155 277l38 30-12 30z M181 275l35-55-15 76z M191 310l69-28-63 40-12 16z M208 297l46-12-47 4z"));
  }
  g.restore();
  // Broad irregular pleats, narrower at the cord. Keep the seal on
  // the shop side of the seam, as in the preceding frame.
  const light=g.createLinearGradient(0,0,384,dir*22);
  for(let i=0;i<=64;i++) {
    const u=i/64, a=u*16.8+dir*.84;
    const value=.255+.206*Math.cos(a)+.082*Math.cos(a*2.15+.6)+.036*Math.sin(7*a);
    light.addColorStop(u,"rgba(29,3,0,"+clamp(value)+")");
  }
  g.fillStyle=light;
  g.fillRect(0,0,384,512);
  const x=dir>0?0:384;
  const edge=g.createLinearGradient(x,0,x+dir*27,0);
  edge.addColorStop(0,"#230404bc");
  edge.addColorStop(.14,"#ee7d451e");
  edge.addColorStop(.38,"#3006026b");
  edge.addColorStop(1,"#30060200");
  g.fillStyle=edge;
  g.fillRect(0,0,384,512);
  return tile;
}

export function crossing(layer) {
  let panels=[], ratio=0, fraction=0, side=1, runs=[], tick, returning, tapped;
  function warm() {
    if(!layer.hidden) return;
    const {clientWidth:w,clientHeight:h}=layer.parentElement;
    if(!w || !h) return;
    const next=Math.round(100*w*.60*512/(h*1.12*384))/100;
    if(next===ratio) return;
    ratio=next;
    panels=[dye(ratio,-1),dye(ratio,1)];
    layer.replaceChildren(...panels);
    // Construct the common tap trajectory before the video starts.
    tapped=keyframes(0,1,1);
  }

  // The nearer hem leads the other one slightly. At the cut both
  // panels cover the lens, including the seam and the corners.
  function pose(p,dir,direction=side) {
    const down=ease(p/.31), lift=ease((p-.39)/(dir===direction ? .54 : .61));
    const turn=Math.sin(lift*Math.PI), tug=Math.sin(down*Math.PI);
    const x=dir*(105*lift-1.6)+direction*(tug*5+turn*6);
    const y=-101*(1-down)-3*turn;
    const angle=dir*(tug*2.8+turn*9);
    return 'translate3d('+x+'%,'+y+'%,0) skewX('+angle+'deg) scaleX('+(1-.32*lift)+')';
  }
  function value(start,to,u) {
    return to ? start+(1-start)*(1-(1-u)**1.17) : start*(1-u)**3;
  }
  function keyframes(start,to,direction) {
    const steps=to ? 42 : 10;
    return [-1,1].map(dir=>Array.from({length:steps+1},(_,k)=>({
      transform:pose(value(start,to,k/steps),dir,direction)
    })));
  }
  new ResizeObserver(()=>{if(panels.length)warm()}).observe(layer.parentElement);
  function stop() {
    cancelAnimationFrame(tick);
    for(const run of runs) {run.onfinish=null;run.cancel()}
    runs=[];
    returning=false;
  }
  function clear(){
    stop();
    layer.hidden=true;
    fraction=0;
    side=1;
  }
  function move(to,covered,done,speed=0) {
    stop();
    const start=fraction;
    if(!start && !to) return clear();
    if(!panels.length)warm();
    if(!panels.length || !layer.animate) {clear();covered?.();done();return}
    const duration=to ? (778-Math.min(120,speed*105))*(1-start) : 164;
    const frames=to && !start && side===1 ? tapped : keyframes(start,to,side);
    let switched=false;
    layer.hidden=false;
    runs=panels.map((panel,i)=>panel.animate(frames[i],{duration,fill:"both",easing:"linear"}));
    const leader=runs[0];
    function cut(){
      if(switched || !to) return;
      switched=true;
      covered();
    }
    function update(){
      if(runs[0]!==leader) return;
      fraction=value(start,to,clamp((leader.currentTime||0)/duration));
      if(to && fraction>=.31) cut();
      // Once the lens is covered the compositor completes both panels
      // independently of decode, focus, layout or a busy main thread.
      else if(to) tick=requestAnimationFrame(update);
    }
    leader.onfinish=()=>{
      if(runs[0]!==leader) return;
      cut();
      clear();
      done();
    };
    if(to)tick=requestAnimationFrame(update);
    else returning={start,duration};
  }
  return {
    clear, warm, move,
    catchReturn() {
      if(!returning) return 0;
      fraction=value(returning.start,0,clamp((runs[0].currentTime||0)/returning.duration));
      const distance=fraction/.296*90*side;
      stop();
      panels.forEach((p,i)=>p.style.transform=pose(fraction,i?1:-1));
      return distance;
    },
    drag(x) {
      stop();
      if(!panels.length)warm();
      side=Math.sign(x)||1;
      fraction=.296*Math.min(1,Math.abs(x)/90);
      panels.forEach((p,i)=>p.style.transform=pose(fraction,i?1:-1));
      layer.hidden=false;
    }
  };
}
