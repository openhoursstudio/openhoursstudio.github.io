import { skinResponse } from "./counter-skin";
import { groomLight, groomPose } from "./groom";
import { lidMotion, wetEye } from "./counter-eyes";
import { oralMotion, oralLight } from "./counter-mouth";
import { facialActions } from "./counter-expression";
// Screen left and right are defined on the unposed head. Registration is
// offline. The eyelids, jaw and lips share the audio clock with the body.
export const counterPose = `
varying vec4 eyes;
${groomPose}
${lidMotion}
${facialActions}
// Head proportions relative to the registered scan. Preserve the measured
// 14 mm speech aperture in world space across the five scaled portraits.
float portraitScale(float id) {
  return id==0.?.936:id==1.?.927:id==3.?.951:.954;
}
void articulate(inout vec3 q,inout vec3 normal0,vec4 say,vec4 mood,float part,vec2 look,float clockSec){
  // The spherical capture includes the underside of the source shirt.
  // Round it into the cut and taper the inner edge of the bob back to
  // the occiput. Apply to the base and the displaced locks together.
  if(part!=12.){
    if(palette.z==0.){
      float crown=smoothstep(.041,.132,q.y);
      q.y-=.024*crown;
      // Fit the sides to the parietal contour instead of stretching
      // the scanned coils over a flat, flared temple.
      float side=smoothstep(.043,.079,abs(q.x));
      float taper=smoothstep(.001,.057,q.y)*(1.-smoothstep(.057,.122,q.y));
      q.x*=1.-.065*crown-.081*side*taper;
      q.z*=1.-.12*crown;
    }else if(palette.z>2.5){
      float x=abs(palette.x-.5);
      float bottom=1.-smoothstep(-.091,-.042,q.y);
      float ends=smoothstep(.608,.825,palette.y)*bottom;
      float inner=smoothstep(.136,.235,x)*(1.-smoothstep(.229,.329,x));
      float root=smoothstep(.764,.932,palette.y)*bottom;
      q.y+=ends*inner*.012;
      q.z-=root*inner*.011;
      q.x*=1.-root*inner*.116;
      q.y-=.009*smoothstep(.264,.355,x)*ends;
    }
  }
  if(part==13.){
    settleHair(q,normal0,palette.z,clockSec,mood);
    // The mouth, eyelid and hair islands are disjoint. Reuse their
    // transport slot for the comb chart instead of adding a varying.
    eyes=vec4(guide,0.);
    return;
  }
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
  float rise=palette.z==3.?.0024:.0048;
  float roll=(palette.z==3.?.0051:.0041)*opening;
  shift.y+=muzzle*(rise*smile*pull+inside*(roll-.014*opening*lower/portraitScale(palette.z)));
  // Roll the corner down into the cheek on a strong vowel instead of
  // stretching a captured crease into a second triangular lip line.
  shift.y-=muzzle*pull*opening*(palette.z==3.?.0045:.0021);
  shift.y-=.007*opening*weight;
  shift.z-=.004*smile*pull*muzzle;
  shift.z+=.005*muzzle*say.z-.0018*opening*weight;
  facialAction(shift,normal0,vec2(u,v),say,mood,palette.z,clockSec,opening,look);
  if(v<.488 && d<.207){
    // Relax the inner brow in the rest fit. Leave glances, expressive
    // arch and speech displacements relative to this new neutral pose.
    float release=palette.z==2.?.0046:palette.z==4.?.0024:palette.z==0.?.0016:.0007;
    release*=muscle(d-.074,.01,.092)*muscle(v-.42,.002,v<.42?.122:.064)*(1.-.44*mood.x);
    shift.y+=release;
    shift.z-=.46*release;
  }
  if(part==12.){
    ${oralMotion}
  }else{
    normal0.y-=.15*weight*opening;
    // A short fixation followed by a ballistic correction, shared by
    // both eyes. Offset speakers independently and settle during blinks.
    float cycle=mod(clockSec+palette.z*2.731,5.43);
    float pick=smoothstep(.84,.902,cycle)-smoothstep(1.203,1.277,cycle);
    float back=smoothstep(3.52,3.57,cycle)-smoothstep(3.791,3.858,cycle);
    vec2 focus=(pick*vec2(.0025,.0012)-back*vec2(.0018,.0013));
    look+=focus*(1.-mood.x)*((palette.z==1.||palette.z==3.)?.33:1.);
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
  if(id>2.5 && houseReady){
    // Continue the visible part of the bob around its tucked-under tips.
    // Retain the jaw and right ear. No sampled neck/shirt under the hair.
    float reach=id==3.?.236:uv.x>.5?.38:.285;
    float cut=smoothstep(reach-.033,reach+.035,abs(uv.x-.5))*smoothstep(.60,.79,uv.y);
    vec2 sx=dFdx(uv),sy=dFdy(uv);
    if(cut>0.){
      vec2 brush=vec2(uv.x,.56+(.74-uv.y)*.45);
      vec3 ink=textureGrad(houseMap,(tile+brush)/vec2(3.,2.),sx*vec2(.33333,-.225),sy*vec2(.33333,-.225)).rgb;
      pigment=mix(pigment,min(ink,vec3(.237,.181,.152)),cut);
    }
  }
  // One initialized output for both paths. Some D3D compilers fail
  // definite assignment when the nested hair routine returns early.
  vec3 c=pigment;
  if(part!=13.){
    vec3 reflection=eyeSurface(pigment,world,N,V,L,tile,id);
    float key=max(0.,dot(L,N)),edge=pow(max(0.,1.-abs(dot(N,V))),3.);
    float temple=1.-face;
    float flank=max(0.,dot(N,vec3(-.72,.37,.51)));
    vec3 fill=vec3(.294,.303,.341)+.19*flank*rim;
    c=roomSkin(pigment,uv,id,tile,q,world,N,V,L,gold,rim,source);
    vec3 hair=pigment*(fill+gold*(.16+.98*key))+rim*edge*.11;
    c=mix(c,hair,temple*.31);
    // Doorway bounce at the eyelids. The capture already has shadows
    // here, so lift the midtones without whitening the pupil or lashes.
    vec2 orbit=vec2(abs(uv.x-.5)-.124,uv.y-.487)*vec2(10.7,13.5);
    float socket=1.-smoothstep(.2,1.24,dot(orbit,orbit));
    c+=socket*(id==2.?.325:.19)*sqrt(max(vec3(0.),c))*vec3(1.,.933,.852)*(1.-c);
    // The photograph already includes a dark liner on the outer
    // lashes. A blink rolls it down and softens the corneal crease.
    if(id==3.&&eyes.z>.16){
      vec2 d=vec2(abs(uv.x-.5)-.125,uv.y-.5);
      float edgeLash=1.-smoothstep(.048,.066,abs(d.x));
      float lash=1.-smoothstep(.003,.016,abs(d.y-.005+.004*smoothstep(.016,.051,d.x)));
      c*=1.-.28*edgeLash*lash*smoothstep(.16,.93,eyes.z);
    }
    if(id==2.){
      // The pale eyebrows need to survive the warm light above the stove.
      float x=abs(uv.x-.5)-.126;
      float arc=uv.y-.441+.016*cos(x*27.);
      float brow=(1.-smoothstep(.041,.09,abs(x)))*(1.-smoothstep(.002,.021,abs(arc)));
      c*=1.-brow*.142;
    }
    c+=reflection;
    c+=vec3(.026,.008,.004)*eyes.w*face;
    c+=rim*(.035+.061*temple)*flank*edge;
  }
  return styleHair(c,pigment,uv,id,world,N,V,L,gold,rim,part,part==13.?eyes.xyz:vec3(0.));
}
`;
