import * as T from "three/src/Three.js";

// Project the lower edge of the actual seven night-air.js valances onto the
// paper behind them. Only the interior lantern return is screened: the car
// shines through from the opposite side. Keep the same phase, arch and sag.
export const shojiHem = `
float cottonShade(vec2 pane,float time) {
  float clock=(time-1.)*23.;
  float i=clamp(floor((pane.x+1.85)/.93+.5),0.,6.);
  float wave=clock*2.7-i*.78-2.85;
  float wind=(.5+.5*sin(wave))*(.84+.16*sin(clock*1.6));
  float u=.5+(pane.x+1.85-.93*i-.033*sin(wave))/.907;
  float arch=u*12.566+.69*sin(2.4+i*1.714)+wind*1.46;
  float billow=.056+.185*wind+.047*sin(arch+wave);
  float hem=2.911-.816+billow*.34-.023*cos(arch);
  // Adjacent lantern centres are at X=2.64, Y=2.11. Their broad paper
  // diffusers give the hem a penumbra that grows as the cloth lifts.
  float gap=.2675+billow+.034*sin(arch);
  float height=2.11+(hem-2.11)*.9825/(.9825-gap);
  float blur=.024+gap*.154;
  return smoothstep(1.83,2.05,pane.y)*
    (1.-smoothstep(height-blur,height+blur,pane.y))*
    (1.-.22*smoothstep(.36,.51,abs(u-.5)));
}
`;

// Vertical members are handled in night-air.js. Add the horizontal rails
// with measured centres from izakaya.py. As the moving pool travels across
// the wall, the crossbars only cut light arriving from outside.
export const shojiRail = `
float railLight(vec3 p){
  float reach=max(0.,3.57-p.x);
  float y=mix(p.y,1.09,reach/(reach+2.75));
  float bar=abs(mod(y-.65+.1375,.275)-.1375);
  float blur=min(.11,.013+reach*.033);
  return smoothstep(.60,.70,y)*(1.-smoothstep(2.80,2.90,y))*
    (1.-.015/(blur+.009)*(1.-smoothstep(.006,.023+blur,bar)));
}
`;

// Project each vessel's rim back onto the cedar from the centre of the
// pendant. The penumbra widens with rim height for a 35 cm diffuser.
export const bowlShade = `
float rimShade(vec2 receiver, vec2 lamp, vec2 center, float height, float radius){
  float ratio=height/(.925-height);
  float d=length(receiver-center-(center-lamp)*ratio);
  float r=radius*(1.+ratio);
  return 1.-smoothstep(r-.175*ratio,r+.175*ratio,d);
}
float cedarShade(vec2 p, vec2 lamp){
  float bowl=rimShade(p,lamp,vec2(.32,.33),.094,.114);
  float cup=rimShade(p,lamp,vec2(.128,.385),.070,.035);
  return 1.-.46*max(bowl,cup);
}
`;

// Shared 256-square shadow cookie, generated once when the first cafe opens.
// The five narrow lobes form a Japanese maple silhouette. A fixed seed keeps
// the silhouette stable across visits, context restores and reverse scrubs.
let canopy;
export function maple() {
  if (canopy) return canopy;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d", { alpha: false });
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  let seed = 615;
  const rand = () =>
    ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  function sprig(x, y, angle, size, depth) {
    const u = x + size * Math.cos(angle), v = y + size * Math.sin(angle);
    ctx.lineWidth = size * .046;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    ctx.stroke();
    if (depth) {
      for (let i = -1; i <= 1; i++)
        sprig(u, v, angle + i * .77 + .47 * (rand() - .5),
          size * (.52 + .32 * rand()), depth - 1);
      return;
    }
    ctx.beginPath();
    for (let j = -2; j <= 2; j++) {
      const a = angle + .69 * j, r = (11 + rand() * 8) * (1 - j*j*.095);
      ctx.moveTo(u, v);
      ctx.lineTo(u + .55*r*Math.cos(a-.31), v + .55*r*Math.sin(a-.31));
      ctx.lineTo(u + r*Math.cos(a), v + r*Math.sin(a));
      ctx.lineTo(u + .55*r*Math.cos(a+.31), v + .55*r*Math.sin(a+.31));
    }
    ctx.fill();
  }
  sprig(-5, 48, .3, 69, 4);
  sprig(263, 198, 3.3, 78, 4);
  canopy = new T.CanvasTexture(canvas);
  canopy.colorSpace = T.NoColorSpace;
  canopy.wrapS = canopy.wrapT = T.RepeatWrapping;
  return canopy;
}

// One filtered lookup. Phase varies along the branches and moves the shadow
// in world space, independently of the viewing angle and optical focus.
export const garden = `
uniform sampler2D mapleMap;
uniform vec2 breeze;
float leafLight(vec2 plane,float softness){
  vec2 uv=plane*.64;
  uv+=breeze*(.7+.27*sin(uv.yx*8.+uv.xy*3.));
  vec2 width=fwidth(uv)*256.;
  float lod=max(softness,log2(1.+max(width.x,width.y)));
  float shade=textureLod(mapleMap,uv,lod).r;
  return 1.-.365*shade;
}
`;

// Two wind modes, computed once per frame instead of per fragment.
export function branchWind(out, t) {
  out.set(.034*Math.sin(.93*t)+.012*Math.sin(2.41*t+.3),
          .019*Math.sin(1.34*t-.8)+.007*Math.sin(2.15*t));
}
