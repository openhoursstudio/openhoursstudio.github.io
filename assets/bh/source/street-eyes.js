// Eye focus is evaluated once per visible visitor, in the pausable street
// clock. Results are independent of the number of intervening frames.
function ease(t, a, b) {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
function close(t, at) {
  return ease(t, at - 0.076, at) * (1 - ease(t, at + 0.019, at + 0.154));
}
export function visitorPose(out, seconds, caller) {
  const t = (seconds + 2.2) % 8.57;
  const lift = ease(t, 1.86, 1.984) - ease(t, 4.19, 4.317);
  const read = ease(t, 5.73, 5.848) - ease(t, 6.45, 6.56);
  const blink = caller
    ? close(t, 3.97) + close(t, 7.2) + 0.64 * close(t, 7.49)
    : close(t, 1.838) + close(t, 4.204) + 0.81 * close(t, 7.656);
  const brow = ease(t, 1.946, 2.34) - ease(t, 2.48, 3.06);
  // The scan on the right is reading, so the eye travels back to the
  // beginning of the next line before the chin follows.
  out.set(
    blink,
    caller ? 1.85 - 3.12 * lift + 1.04 * read : -0.46 + 1.45 * lift - 1.27 * read,
    caller ? 1.29 - 1.55 * lift : -1.45 + 1.41 * lift - 0.33 * read,
    brow + 0.33 * lift - 0.23 * blink,
  );
}

// Individual landmarks measured in the rest coordinates of call.bin and
// message.bin. The two faces are pitched and turned in opposite directions.
// Compensate for the resulting unequal projected widths and lid angles.
export const scanOrbit = `
uniform vec4 attention;
vec3 eyeFrame(vec3 local,bool caller){
  vec2 p=local.xy*1000.;
  bool right=p.x>(caller?18.:-43.);
  vec2 centre=caller?(right?vec2(50.,1716.4):vec2(-14.2,1714.1)):
                     (right?vec2(-18.,1478.5):vec2(-69.,1474.1));
  vec2 q=p-centre;
  float side=right?1.:-1.;
  float slope=caller?(right?-.061:-.134):(right?.175:.095);
  float width=caller?(right?14.3:16.5):(right?14.2:10.8);
  q.x*=side;
  return vec3(q.x/width,q.y-slope*q.x,side);
}
`;

// These two scans have no detached eyeballs. Reconstruct each exposed
// patch directly on the curved, textured lid surface. This avoids floating
// geometry, extra draws or screen-space billboards on a steep profile.
export const scanEyes = `
vec3 gazeDetail(vec3 lit,vec3 local,bool caller,vec3 N,vec3 V,vec3 key,float d){
  if(d>4.7||local.z<(caller?.041:.088)||
     abs(local.y-(caller?1.723:1.486))>.039)return lit;
  vec3 q=eyeFrame(local,caller);
  if(abs(q.x)>1.7)return lit;
  float aa=clamp(fwidth(q.y)+4.*fwidth(q.x),.21,4.);
  float resolve=1.-smoothstep(1.6,4.,aa);
  if(resolve<=0.)return lit;
  float arc=max(0.,1.-q.x*q.x);
  float blink=attention.x;
  float open=1.-blink;
  float base=(caller?-1.68:-1.84)*arc;
  float top=base+(caller?5.22:2.94+attention.z*.71)*open*arc*(1.-.18*q.x);
  float bottom=base-(caller?2.19:.96)*open*arc*(1.+.1*q.x);
  float u=q.y-top;
  float l=q.y-bottom;
  float mask=1.-smoothstep(.62,1.04,abs(q.x));
  vec3 result=lit;
  // A textured brow and a crease sit above the moving upper lid.
  float tail=q.x*.67;
  float arch=(caller?12.4:18.8)+1.74*(1.-tail*tail)+1.28*q.x;
  float band=(1.-smoothstep(1.04,1.58,abs(q.x)))*
      (1.-smoothstep(1.,caller?6.6:5.1,abs(q.y-arch)));
  float fibre=.5+.5*sin(53.*q.x-2.14*q.y+3.83*sin(17.*q.x));
  result*=1.-band*(.074+.113*fibre*(1.-smoothstep(.3,.93,aa)));
  float crease=abs(u-(caller?3.2:4.7)-.81*blink);
  result*=1.-.144*mask*(1.-smoothstep(.17,1.57+aa,crease));
  // A closure covers the baked iris with warm skin. Keep the original
  // wrinkles, tears and colour variations outside the narrow aperture.
  float cover=(1.-smoothstep(4.1,7.3,abs(q.y)))*mask;
  vec3 flesh=caller?vec3(.31,.122,.071):vec3(.399,.194,.125);
  vec3 lid=flesh*(.48+.45*max(0.,dot(N,key)))+.23*lit;
  result=mix(result,lid,cover*(.49+.41*blink));
  float aperture=1.-smoothstep(-.49*aa,.53*aa,max(u,-l));
  aperture*=smoothstep(0.,.46,open)*mask;
  vec2 r=vec2(q.x*15.*q.z-attention.y,q.y-attention.z);
  float radius=length(r);
  float iris=1.-smoothstep(4.9-aa*.52,5.8+aa*.49,radius);
  float pigment=smoothstep(2.12-aa*.36,3.03+aa*.4,radius)*
       (1.-smoothstep(4.05,5.34,radius));
  vec3 sclera=mix(vec3(.117,.049,.041),vec3(.254,.19,.157),smoothstep(-.94,-.48,q.x));
  vec3 eye=mix(sclera,vec3(.012,.006,.006)+pigment*(caller?
       vec3(.066,.049,.025):vec3(.046,.021,.009)),iris);
  eye*=(.4+.51*smoothstep(.0,4.1,-u))*(.62+.38*arc);
  // Reflect the local lantern and the cooler strip above the street in
  // the exposed film. Keep reflections behind the animated lash margin.
  vec3 h=normalize(key+V+N*.0001);
  vec2 glint=(r-vec2(-1.32+1.61*h.x,1.01+.74*h.y))*vec2(.85,1.11);
  vec2 shop=(r+vec2(2.5-.73*V.x,-.18))*vec2(1.03,.54);
  vec2 energy=exp(-vec2(dot(glint,glint),dot(shop,shop))/(.53+.47*aa*aa));
  eye+=(vec3(.71,.59,.454)*energy.x+vec3(.103,.163,.226)*energy.y)/(1.+aa*aa);
  result=mix(result,eye,aperture);
  float lash=1.-smoothstep(.25,.92+aa*.41,abs(u));
  result*=1.-lash*.61*mask;
  result+=mask*open*vec3(.034,.022,.018)*(1.-smoothstep(.08,.67+aa*.5,abs(l+.25)));
  return mix(lit,result,resolve);
}
`;
