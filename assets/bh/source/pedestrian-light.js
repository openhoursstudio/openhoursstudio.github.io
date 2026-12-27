import { filmSkin } from "./film-skin";
import { nap } from "./crease.mjs";

// Keep the full face, hair guides, corrective cloth and parasol in one
// opaque draw. The compressed silhouette reflected in the road shares
// this program; it needs no second copy of the indoor portrait shader.
export const walkLight = `
varying vec3 palette,p,N,coat,local;
flat varying float part;
varying float fade;
uniform sampler2D captured,tailors,complexions;
uniform bool scanned,woven,painted;
uniform vec4 porch,glanceAt;
uniform vec3 chest;
uniform float afterRain;
${filmSkin}
${nap}

// Gradients and grain are measured in the material's chart, never in
// screen space. A posed hand and the mirrored face use the same slopes.
vec4 skinRelief(vec3 n,vec2 uv,float amount){
  vec2 du=dFdx(uv), dv=dFdy(uv);
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec2 edge=min(uv,1.-uv);
  float mask=amount*smoothstep(.01,.1,min(edge.x,edge.y))*
    (1.-smoothstep(.00046,.0024,max(dot(du,du),dot(dv,dv))));
  if(!scanned || mask<=0.)return vec4(n,0.);
  vec3 slope=textureGrad(captured,clamp(uv,.012,.988),du,dv).rgb-.501961;
  vec3 a=cross(dy,n),b=cross(n,dx);
  vec3 U=a*du.x+b*dv.x,D=a*du.y+b*dv.y;
  float k=sign(dot(dx,a))*inversesqrt(max(1.e-22,max(dot(U,U),dot(D,D))));
  return vec4(normalize(n+mask*k*(U*slope.x-D*slope.y)),
    mask*clamp(slope.z*3.4,-.33,.33));
}

vec3 underCanopy(vec3 n,vec3 v,vec3 key,vec3 lamp,vec3 fill,vec3 rim,float closeUp){
  // Keep the registered pore residual off the cornea and lip seam.
  vec2 st=palette.xy;
  vec2 orbit=vec2(abs(st.x-.5)-.125,st.y-.5)*vec2(16.2,28.);
  float mask=smoothstep(.78,1.56,dot(orbit,orbit))*smoothstep(.005,.04,abs(st.y-.7));
  float skin=part==30.?mask*closeUp:0.;
  vec4 relief=skinRelief(n,(st-vec2(.2,.24))*vec2(1.68,1.57),skin*.59);
  vec3 tint=mix(vec3(1.,.91,.84),lamp,.27);
  vec3 q=vec3(local.x,local.y-1.554,-local.z-.124);
  vec3 face=headLight(q,p,relief.xyz,v,key,tint,rim,.5+relief.w,part-20.,porch.xyz);
  vec3 c=face*face;
  vec3 paper=mix(vec3(.109,.033,.021),vec3(.012,.086,.089),afterRain);
  float flank=smoothstep(-.4,.74,n.y);
  c*=vec3(.91,.89,.87)+.33*fill+paper*flank;
  c*=1.+skin*(.37*relief.w-.08+.095*dot(relief.xyz,key));
  vec3 window=vec3(.61-1.22*afterRain,.23,.758);
  float beam=max(0.,dot(reflect(-v,relief.xyz),window));
  beam*=beam;beam*=beam;beam*=beam;
  c+=skin*(.17+.83*beam)*vec3(.014,.02,.031);
  return c;
}

float foldLine(float x,float w){
  float d=x/w;
  return 1./(1.+d*d);
}
vec3 outerwear(vec3 c,vec3 n,vec3 key,float rim,float closeUp){
  float x=abs(local.x),y=local.y,z=local.z;
  vec2 panel=vec2(local.x+.73*z,y+.18*z);
  float px=max(fwidth(panel.x),fwidth(panel.y));
  float fine=closeUp*(1.-smoothstep(.0012,.006,px));
  vec3 cloth=woven?texture2D(tailors,panel*5.87).rgb-.5:vec3(0.,0.,.06);
  float nap=.74*dot(cloth.rg,key.xy)+.84*(cloth.b-.06);
  float front=1.-smoothstep(-.144,-.018,z);
  if(part==4.){
    // Narrow saddle-stitched welt on the independently swinging bag.
    float dx=.118-abs(local.x-.169);
    float dy=coat.r>.47?.058-abs(y-.901):.096-abs(y-.862);
    float d=min(dx,dy),run=dx<dy?y:local.x;
    float thread=foldLine(d-.008,.0012)*(.54+.46*sin(968.*run));
    return c*(1.+fine*(nap-.32*foldLine(d-.003,.004)))+
      fine*vec3(.078,.039,.018)*(thread+.55*foldLine(d-.005,.0015));
  }
  bool scarf=part==11.||(part==1.&&((coat.r>.61&&coat.g<.29)||(coat.r<.14&&coat.b>.34)));
  float yarn=scarf?panel.x*826.:panel.y*967.+13.9*abs(fract(panel.x*38.)-.5);
  float thread=sin(yarn+.39*sin(81.*y))*(1.-smoothstep(.8,2.9,px*945.));
  c*=max(.61,1.+nap+.069*thread*fine);
  if(scarf){
    float fall=part==11.?local.x*179.-y*27.:y*162.+z*37.;
    float flap=.5+.5*cos(fall+4.*sin(19.*local.x+4.*y));
    float throat=1.-smoothstep(.019,.117,x+.38*abs(z+.145));
    float collar=smoothstep(1.30,1.483,y+.039*glanceAt.w);
    c*=.81+.14*flap-.16*flap*flap*flap;
    c*=1.-collar*(.17+throat*(.26+.37*glanceAt.w));
    c+=vec3(.018,.007,.005)*flap;
  }else{
    float sleeve=part==1.?smoothstep(.138,.208,local.x)*smoothstep(.956,1.023,y):1.;
    float elbow=y-1.075-.61*(x-.228)+.353*z;
    float tension=foldLine(elbow+.02,.009)+.62*foldLine(elbow-.026,.006);
    float cuff=part==1.?1.134:.856;
    float lapel=x-.031-.62*(y-1.169),strap=local.x+(y-1.165)*.775;
    float fold=.085*foldLine(y-1.075,.078)+.124*tension+.15*foldLine(y-cuff,.013);
    float neck=.49*foldLine(y-1.361,.064)*foldLine(x,.148);
    float occlusion=neck+.19*foldLine(lapel,.009)+.35*foldLine(strap-.016,.022);
    c*=1.-mix(min(.68,front*occlusion),fold,sleeve);
    float hem=part==8.?y-.811:part==3.?x-.254+.39*(1.26-y):lapel;
    c*=1.-.19*fine*foldLine(hem,.0023);
    c+=vec3(.039,.024,.016)*fine*foldLine(hem+.003,.0019);
    if(coat.b>coat.r)c*=mix(vec3(.48,.589,.69),vec3(.76,.81,.82),afterRain);
  }
  return c+rim*vec3(.026,.037,.051)*(.68+.32*fine);
}

vec3 handAndNeck(vec3 n,vec3 v,vec3 key,vec3 amber,vec3 fill,float closeUp){
  bool neck=part==7.;
  vec2 chart=part==9.?vec2(local.x+.249,local.y-.75-.38*(local.z+.072)):
      vec2(local.x-.18+.63*(local.z+.25),local.y-1.22);
  vec4 pad=skinRelief(n,chart*vec2(5.,-4.6)+.5,neck?0.:closeUp*.79);
  vec3 dye=coat;
  if(houseReady){
    vec2 sampleAt=(vec2(afterRain,1.)+vec2(.39,.582)+.016*sin(local.xy*105.))/vec2(3.,2.);
    dye=mix(dye,textureLod(houseMap,sampleAt,2.).rgb,.78);
  }
  float diff=dot(key,pad.xyz);
  vec3 wrap=clamp((diff+vec3(.48,.35,.31))/vec3(1.48,1.35,1.31),0.,1.);
  vec3 c=dye*dye*(vec3(.19,.168,.146)+.37*fill+wrap*mix(amber,vec3(.96,.85,.79),.59));
  if(neck){
    float jaw=smoothstep(1.423,1.453,local.y+.009*glanceAt.w-.17*abs(local.x));
    return c*(.62-.39*jaw);
  }
  float arc=chart.y-.009-7.*chart.x*chart.x;
  float fold=part==9.?arc:chart.y-.29*chart.x;
  c*=.83+.18*diff+.27*pad.w-.19*closeUp*foldLine(fold,.0017);
  return c+.032*amber*pow(max(0.,dot(pad.xyz,normalize(v+key))),31.);
}

// The far mirror and offline fallback have separate dye-coded face,
// eyelid, hair and mouth islands instead of the two registration charts.
vec3 reflectedPortrait(vec3 c,vec3 n,vec3 v,vec3 key,float rim){
  if(part==12.||part==20.){
    vec2 eye=(vec2(abs(local.x)-.0304,local.y-1.544))*vec2(156.,182.);
    float r=dot(eye,eye);
    c=mix(vec3(.026,.013,.01),vec3(.39,.29,.232),smoothstep(.73,1.09,r));
    return c+.27*pow(max(0.,dot(n,normalize(v+key))),82.);
  }
  if(part==22.){
    vec2 uv=vec2(mod(palette.z,3.),1.)+clamp(palette.xy,.012,.988);
    vec3 ink=painted?texture2D(complexions,uv/vec2(3.,2.)).rgb:vec3(.77,.44,.319);
    return ink*(.41+.51*max(0.,dot(n,key)))+.033*rim;
  }
  if(part==14.||part==7.)return vec3(.024,.014,.011)+vec3(.032,.041,.059)*rim;
  return c+.031*rim;
}
`;
