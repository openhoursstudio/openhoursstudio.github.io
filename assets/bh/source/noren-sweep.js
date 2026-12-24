// A passing hem at the lens, projected in short strips. No new WebGL
// context and no animation loop while the camera is inside or outside.
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => { x=clamp(x); return x*x*(3-2*x); };

function dye(aspect) {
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
  g.translate(192,285);
  g.scale(Math.min(1,1/aspect),Math.min(1,aspect));
  g.translate(-192,-285);
  g.strokeStyle=g.fillStyle="#f1d4a9";
  g.lineWidth=3.5;
  g.beginPath();
  g.arc(192,285,87,0,Math.PI*2);
  g.stroke();
  g.fill(new Path2D("M119 285l28-20 23 10 16 26-40-26z M155 277l38 30-12 30z M181 275l35-55-15 76z M191 310l69-28-63 40-12 16z M208 297l46-12-47 4z"));
  return tile;
}

export function crossing(canvas) {
  let screen, cotton, aspect, tween, fraction=0, side=1;
  function prepare() {
    if (!canvas.hidden) return;
    canvas.hidden=false;
    const rect=canvas.getBoundingClientRect();
    const scale=Math.min(1.5, 1160 / Math.max(rect.width,rect.height));
    canvas.width=Math.max(2,Math.round(rect.width*scale));
    canvas.height=Math.max(2,Math.round(rect.height*scale));
    screen=canvas.getContext("2d");
    const ratio=canvas.width*.548*512/(canvas.height*1.06*384);
    if (screen && ratio!==aspect) {
      aspect=ratio;
      cotton=dye(aspect);
    }
  }
  function paint(p) {
    fraction=clamp(p);
    prepare();
    if (!screen) return;
    const w=canvas.width, h=canvas.height;
    const near=ease(fraction/.32), lift=ease((fraction-.37)/.63);
    const center=w*(.5+.11*side*Math.sin(lift*Math.PI));
    screen.clearRect(0,0,w,h);
    // Cloth falls in front of lens, then two pinned banks spread apart.
    // Forward travel bends the edges out faster than the shoulders.
    for(const dir of [-1,1]) {
      const advance=lift*(1.15-.15*lift);
      const hem=(near*1.14-.09)*h;
      const top=(.08*w*advance + .57*w*advance**2);
      const foot=(.64*w*Math.sin(advance*Math.PI/2));
      const breadth=w*(.548-.19*advance);
      const slices=Math.min(152,Math.ceil(w/4)), du=breadth/slices;
      const bottom=u=>{
        const wave=u*12.566 + dir*.63 + fraction*2.7;
        return hem-h*((u-.3)**2*.059+(Math.sin(wave)+.37*Math.sin(wave*2.5))*.008+(1-u)**2*lift*.31);
      };
      for(let j=0;j<slices;j++) {
        const u=j/slices, wave=u*12.566 + dir*.63 + fraction*2.7;
        const z=Math.sin(wave)+.37*Math.sin(wave*2.5);
        const falloff=(1-u)**2;
        const x1=center+dir*(top+j*du-2);
        const x2=center+dir*(foot+j*du-2+z*falloff*lift*w*.036);
        const end=bottom(u);
        if(end<=0) continue;
        const endX=Math.min(1,u+1/slices);
        const shade=.29+.21*Math.cos(wave)+.08*Math.sin(2.5*wave)+.11*advance;
        screen.save();
        screen.setTransform(dir,(bottom(endX)-end)/du,(x2-x1)/end,1,x1,0);
        const width=du+1.12;
        screen.drawImage(cotton,u*384,0,(endX-u)*384,512,0,end-h*1.06,width,h*1.06);
        screen.fillStyle="rgba(31,2,0,"+clamp(shade)+")";
        screen.fillRect(0,0,width,end);
        screen.restore();
      }
    }
  }
  function clear(){
    cancelAnimationFrame(tween);
    canvas.hidden=true;
    canvas.width=canvas.height=1;
    fraction=0;
  }
  function move(to,covered,done) {
    cancelAnimationFrame(tween);
    const start=fraction;
    let last, progress=0, switched=false;
    function run(now) {
      if(last===undefined) last=now;
      progress=clamp(progress+Math.min(now-last,55)/(to ? 785*(1-start) : 164));
      last=now;
      const u=to ? 1-(1-progress)**1.17 : (1-progress)**3;
      paint(to ? start+(1-start)*u : start*u);
      if(to && !switched && fraction>=.32){switched=true; covered()}
      if(progress<1) tween=requestAnimationFrame(run);
      else {clear();done()}
    }
    tween=requestAnimationFrame(run);
  }
  return {
    clear, move,
    drag(x) {
      cancelAnimationFrame(tween);
      side=Math.sign(x)||1;
      paint(.296*Math.min(1,Math.abs(x)/90));
    }
  };
}
