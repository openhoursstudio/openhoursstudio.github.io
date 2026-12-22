import { skinResponse } from "./counter-skin";
import { groomLight } from "./groom";
import { lidMotion, wetEye } from "./counter-eyes";
import { oralMotion, oralLight } from "./counter-mouth";
import { facialActions } from "./counter-expression";
// Screen left and right are defined on the unposed head. Registration is
// offline. The eyelids, jaw and lips share the audio clock with the body.
export const counterPose = `
varying vec4 eyes;
${lidMotion}
${facialActions}
// Head proportions relative to the registered scan. Preserve the measured
// 14 mm speech aperture in world space across the five scaled portraits.
float portraitScale(float id) {
  return id==0.?.936:id==1.?.927:id==3.?.951:.954;
}
void articulate(inout vec3 q,inout vec3 normal0,vec4 say,vec4 mood,float part,vec2 look,float clockSec){
  if(part==13.)return;
  float u=palette.x, v=part==12.?.70:palette.y;
  float d=abs(u-.5), s=v-.70;
  float lower=part==12.?palette.y:step(.7002,v);
  float opening=say.x*(1.-say.w);
  float muzzle=(1.-smoothstep(.08,.18,d))*(1.-smoothstep(.02,.126,abs(s)));
  float inside=1.-smoothstep(.018,.08,d);
  float smile=mood.w, pull=smoothstep(.02,.09,d);
  float weight=smoothstep(.7,.78,v)*(1.-smoothstep(.08,.26,d));
  vec3 shift=retarget(q,say,mood);
  // Two vertices at the same commissure stay coincident even on a wide vowel.
  shift.x+=muzzle*(u-.5)*.012*(4.5*say.y-5.*say.z+3.*smile);
  // Share the smile with the lifted cheek. A full isolated mouth pull
  // doubles the upward curl when the captured smile is also active.
  shift.y+=muzzle*(.00535*smile*pull+opening*inside*(.003-.014*lower/portraitScale(palette.z)));
  shift.y-=.007*opening*weight;
  shift.z-=.004*smile*pull*muzzle;
  shift.z+=.005*muzzle*say.z-.0018*opening*weight;
  facialAction(shift,normal0,vec2(u,v),say,mood,palette.z,clockSec,opening,look);
  if(part==12.){
    ${oralMotion}
  }else{
    normal0.y-=.15*weight*opening;
    eyes=moveLids(shift,normal0,palette.xy,palette.z,mood,look);
    normal0=normalize(normal0);
  }
  q+=shift;
}
`;

export const counterLight = `
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
${wetEye}
// A small submalar sample from the same actor keeps the hand, ear and
// neck in one colour family. Sample in rest space, never in camera space.
vec3 complexionAt(vec3 base,vec3 rest){
  if(!houseReady)return base;
  float id=floor(palette.z+.5);
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec2 uv=vec2(.357,.588)+.027*sin((rest.xy+rest.z*.37)*43.);
  vec3 cheek=texture2D(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
  return mix(base,cheek,.57);
}
${oralLight}
${groomLight}
${skinResponse}
vec3 headLight(vec3 q, vec3 world, vec3 N, vec3 V, vec3 L, vec3 gold, vec3 rim, float grain,float part,vec3 source){
  vec2 uv=palette.xy;
  // Interpolating an integer tile ID can land one ulp under 3 on mobile.
  float id=floor(palette.z+.5);
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec3 pigment=texture2D(houseMap,(tile+clamp(uv,.007,.993))/vec2(3.,2.)).rgb;
  float face=(1.-smoothstep(.166,.307,abs(uv.x-.5)))*smoothstep(.217,.326,uv.y);
  if(!houseReady){
    vec3 skin=palette.z<.5?vec3(.56,.345,.27):vec3(.88,.635,.5);
    pigment=mix(vec3(.114,.072,.057),skin,face);
  }
  vec3 reflection=eyeSurface(pigment,world,N,V,L,tile,id);
  float key=max(0.,dot(L,N)),edge=pow(max(0.,1.-abs(dot(N,V))),3.);
  float temple=1.-face;
  float flank=max(0.,dot(N,vec3(-.72,.37,.51)));
  vec3 fill=vec3(.294,.303,.341)+.19*flank*rim;
  vec3 c=roomSkin(pigment,uv,id,tile,q,world,N,V,L,gold,rim,source);
  vec3 hair=pigment*(fill+gold*(.16+.98*key))+rim*edge*.11;
  c=mix(c,hair,temple*.31);
  c+=reflection;
  c+=vec3(.026,.008,.004)*eyes.w*face;
  c+=rim*(.035+.061*temple)*flank*edge;
  return styleHair(c,pigment,uv,id,world,N,V,L,gold,rim,part);
}
`;
