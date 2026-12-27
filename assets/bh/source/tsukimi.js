// The umbrella's circular silhouette returns as the rising moon.
// Only the two cranes, the narrow cloud ribbons and the scroll transform
// are dynamic. Keep a single small woodblock print, even on a 4K screen.
let plate;
function woodblock() {
  const img = document.createElement("canvas");
  img.width = img.height = 864;
  const c = img.getContext("2d");
  let seed = 420;
  const rnd = () => ((seed = Math.imul(seed,1664525)+1013904223>>>0) / 4294967296);
  c.translate(432,432);
  const halo = c.createRadialGradient(0,0,180,0,0,431);
  halo.addColorStop(0,"#ec6b3b99");
  halo.addColorStop(.28,"#ed553581");
  halo.addColorStop(.43,"#a91e3130");
  halo.addColorStop(1,"#68120f00");
  c.fillStyle=halo;c.fillRect(-432,-432,864,864);
  c.save();
  c.beginPath();c.arc(0,0,260,0,Math.PI*2);c.clip();
  const g=c.createLinearGradient(0,-260,0,260);
  g.addColorStop(0,"#ffe7ae");g.addColorStop(.27,"#ffac69");
  g.addColorStop(.63,"#e54931");g.addColorStop(1,"#6e1226");
  c.fillStyle=g;c.fillRect(-260,-260,520,520);
  // Wash, pigment granulation and dry horizontal fibres.
  for(let i=0;i<1800;i++){
    c.fillStyle=rnd()>.46?"#fff0ab19":"#83171a15";
    c.fillRect(rnd()*600-321,rnd()*526-262,rnd()*58+1,rnd()*2.2);
  }
  // The peak is slightly off centre, so the folded neck is clear in profile.
  for(let k=0;k<4;k++){
    const ridge=[];
    for(let i=0;i<=200;i++){
      const x=-260+i*2.6;
      const d=Math.abs(x-97);
      const y=k===0
        ? 14+Math.max(0,d-17)*.55-.00049*d*d+Math.sin(.088*x)*2
        : 74+41*k+23*Math.sin(x*.013+k*4)+13*Math.cos(x*.023+k);
      ridge.push([x,y+rnd()*(k?7:4)]);
    }
    c.beginPath();
    c.moveTo(-260,264);
    for(const [x,y] of ridge)c.lineTo(x,y);
    c.lineTo(260,264);c.closePath();
    c.fillStyle=["#963136","#622031","#301427","#170f1b"][k];c.fill();
    if(k===0){
      const summit = ridge.slice(100,174);
      c.beginPath();
      for(const [x,y] of summit)c.lineTo(x,y);
      for(const [x,y] of summit.reverse()){
        const d=Math.abs(x-97), f=Math.max(.35,1-d*.009);
        c.lineTo(x+(x-97)*.15, y+f*(16+32*rnd()));
      }
      c.fillStyle="#ffd6a39c";c.fill();
    }
  }
  c.restore();
  for(let k=0;k<3;k++){
    c.beginPath();
    c.arc(0,0,262+6*k,.55*k,2*Math.PI-.11*k);
    c.lineWidth=k?1.1:2.2;
    c.strokeStyle=["#ffd295d9","#e8735ccc","#ffd38363"][k];
    c.stroke();
  }
  return img;
}

function migratoryPair(c,t) {
  // A pair in the distance show the flight path through the print.
  for (const [x,y,w,offset] of [[.72,-.74,.073,1.3],[.56,-.63,.105,0]]) {
    c.save();
    c.translate(x-.49*t,y-Math.sin(t*2.4)*.09);
    c.rotate(-.16);
    c.scale(w,w*(.65+.46*Math.cos(t*7.9+offset)));
    c.beginPath();
    c.moveTo(-1,-.38);
    c.quadraticCurveTo(-.56,-.62,0,-.015);
    c.quadraticCurveTo(.47,-.61,1,-.48);
    c.quadraticCurveTo(.65,-.38,.13,.09);
    c.lineTo(-.57,.14);c.lineTo(-.7,.095);c.lineTo(-.17,.029);
    c.quadraticCurveTo(-.47,-.29,-1,-.38);
    c.fillStyle="#501a219c";c.fill();c.restore();
  }
}

export function tsukimi(c,w,h,t) {
  if(t<=0||t>=1)return;
  plate ||= woodblock();
  const e=Math.sin(t*Math.PI);
  const r=Math.min(w*.452,h*.344)*(.78+.24*e);
  c.save();
  c.translate(w*.5+w*.084*(t-.5),h*(.6-.256*t));
  c.scale(r,r);
  c.globalAlpha=e**.71;
  c.drawImage(plate,-432/260,-432/260,864/260,864/260);
  migratoryPair(c,t);
  // Kasumi cloud bands, individually interrupted where the light breaks.
  for(const [x,y,k] of [[-.68,.34,1],[.87,-.37,-1]]){
    c.save();
    c.translate(x+k*.42*(t-.5),y);
    c.scale(k,1);
    const g=c.createLinearGradient(-1,0,.39,0);
    g.addColorStop(0,"#ee874500");g.addColorStop(.62,"#ffcb86c9");
    g.addColorStop(1,"#ffbf6c33");
    c.strokeStyle=g;c.lineWidth=.0043;
    c.beginPath();
    c.moveTo(-1,-.048);c.lineTo(.18,-.048);
    c.bezierCurveTo(.215,-.048,.215,-.022,.18,-.022);
    c.lineTo(-.14,-.022);
    c.bezierCurveTo(-.17,-.022,-.17,.006,-.14,.006);
    c.lineTo(.32,.006);
    c.bezierCurveTo(.38,.006,.38,.037,.32,.037);
    c.lineTo(-.89,.037);c.stroke();
    c.restore();
  }
  c.restore();
}
