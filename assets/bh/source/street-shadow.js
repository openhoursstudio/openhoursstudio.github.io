import * as T from "three/src/Three.js";

// The eight planters use the same 50-leaf fan. Project the real quads of
// the first one from either side, once, into a single small mask. The
// geometry attribute order is independent of the visibility index bands.
export function bambooMask(detail) {
  const sheet = document.createElement("canvas");
  sheet.width = 256;
  sheet.height = 128;
  const g = sheet.getContext("2d");
  g.fillStyle = "#fff";
  const { position: xyz, kind } = detail.geometry.attributes;
  for (let i = 0; i < xyz.count; i += 4) {
    if (kind.getX(i) !== 4 || xyz.getX(i) > 0 || Math.abs(xyz.getZ(i) + 1.01) > .74) continue;
    for (const side of [-1, 1]) {
      g.beginPath();
      for (let j = 0; j < 4; j++) {
        const k = i + j;
        const depth = .46 + side * (xyz.getX(k) + 2.38);
        const x = xyz.getZ(k) + 1.01 + .19 * depth;
        const y = xyz.getY(k) - .48 * depth;
        g.lineTo(64 + 64 * (side + 1) + 72 * x, 116 - 82 * y);
      }
      g.closePath();
      g.fill();
    }
  }
  const mask = new T.CanvasTexture(sheet);
  mask.flipY = false;
  return mask;
}

export const gardenShade = `
uniform sampler2D bamboo;
float leaves(vec3 p,float clock){
  if(p.y>1.65 || abs(p.x)<2.57 || abs(p.x)>3.04)return 0.;
  float side=sign(p.x);
  float start=side>0.?8.68:8.;
  int index=int(clamp(floor((start-p.z)/3.85+.5),0.,10.));
  // Plant locations in yokocho.js. Negative bank 2,5,6,9. Positive 3,4,6,7.
  if((((side>0.?216:612)>>index)&1)==0)return 0.;
  float centre=start-3.85*float(index)+((index&1)==0?-1.31:1.18);
  float wind=sin((p.z-.087)*5.+clock*19.+p.y+.22)*smoothstep(.19,1.21,p.y);
  float depth=abs(p.x)-2.84;
  vec2 q=vec2(p.z-centre-.19*depth-.037*wind,p.y+.48*depth-.01*side*wind);
  if(abs(q.x)>.78)return 0.;
  vec2 pixel=vec2(64.+64.*(side+1.)+72.*q.x,116.-82.*q.y);
  float alpha=textureLod(bamboo,pixel/vec2(256.,128.),1.12).a;
  return alpha*(1.-smoothstep(.61,.75,abs(q.x)))*smoothstep(.08,.31,p.y);
}
`;

// Project the moving washi onto the ground from each of the two closest
// street lamps across the night and dawn crossings. Broaden the penumbra
// with distance. A translucent red canopy transmits more warm than cool light.
export const streetShade = `
float castFrom(vec2 receiver,vec2 source,vec2 caster){
  vec2 atCanopy=mix(receiver,source,1.78/3.58)-caster;
  float separation=dot(source-receiver,source-receiver);
  float penumbra=.073+.008*min(22.,separation);
  return (1.-smoothstep(.565-penumbra,.565+penumbra,length(atCanopy)))*
         (1.-smoothstep(7.,29.,separation));
}
float kasaShadow(vec2 receiver,vec2 caster,float morning){
  vec2 lamp=mix(vec2(1.24,2.3),vec2(1.24,-14.),morning);
  return max(castFrom(receiver,lamp,caster),castFrom(receiver,vec2(-1.28,-7.3),caster));
}
// Project warm window light and a moving silhouette through the timber
// grilles. Match the lit quadrants of shop-atlas and the indoor clock.
float latticeLight(vec2 p,float clock,float footprint){
  float x=abs(p.x);
  if(x<.62||x>2.55)return 0.;
  float side=sign(p.x);
  float dz=p.y-(side>0.?8.68:8.);
  float bay=floor((dz+1.925)/3.85);
  int index=int(clamp(-bay,0.,10.));
  if((((side>0.?1740:1622)>>index)&1)==0)return 0.;
  float depth=2.85-x;
  float z=(dz-bay*3.85)*1.19/(1.19+depth);
  float shift=fract(bay*.347+side*.17+clock*.321);
  float guest=smoothstep(.115,.37+.11*depth,abs(z*side-(shift-.5)*12.));
  float stripe=abs(mod(z+.57,1.14)-.57);
  float filterWidth=.024+depth*.087+min(.25,footprint);
  float gap=smoothstep(.0,filterWidth,stripe);
  float soft=mix(gap,.86,smoothstep(.01,.245,filterWidth));
  return (.175+.825*guest)*soft*(1.-smoothstep(.84,1.27,abs(z)))*
    smoothstep(.62,1.28,x)*(1.-smoothstep(2.12,2.55,x))*
    (1.-smoothstep(1.53,1.92,abs(dz-3.85*bay)));
}
`;
