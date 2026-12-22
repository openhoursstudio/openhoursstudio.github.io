import { wetEye } from "./counter-eyes";
import { oralLight } from "./counter-mouth";
import { groomLight } from "./groom";

export const crossingLight = `
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
${wetEye}
${oralLight}
${groomLight}
// Shade the same scan under paper and the cooler street window. The
// street path is linear until the mist and final display transform.
vec3 underCanopy(vec3 p,vec3 N,vec3 V,vec3 L,vec3 key,vec3 fill,vec3 rim,float part){
  float id=floor(palette.z+.5);
  float door=max(0.,dot(N,normalize(vec3(.68,.038,.65))));
  float angle=max(0.,dot(N,V));
  vec2 uv=palette.xy,tile=vec2(mod(id,3.),floor(id/3.));
  vec3 ink=texture2D(houseMap,(tile+clamp(uv,.007,.993))/vec2(3.,2.)).rgb;
  // The bob tucks back under the cheek. Carry a dark side strand over
  // the trimmed portion of the original neck scan as the walker bows.
  if(id==3.&&abs(uv.x-.5)>.193&&uv.y>.59){
    float shadow=smoothstep(.2,.286,abs(uv.x-.5))*smoothstep(.59,.769,uv.y);
    ink=mix(ink,min(ink,vec3(.147,.124,.109)),shadow);
  }
  vec3 glint=eyeSurface(ink,p,N,V,L,tile,id);
  if(part==32.){
    vec3 oral=mouthLight(p,N,V,L);
    return oral*oral;
  }
  float wrap=smoothstep(-.61,.88,dot(N,L));
  vec3 paper=id>2.?vec3(.119,.036,.026):vec3(.029,.086,.083);
  vec3 silk=paper*smoothstep(-.23,.84,N.y);
  float cheek=smoothstep(.26,.55,uv.y)*(1.-smoothstep(.68,.87,uv.y));
  vec3 keyColour=mix(vec3(1.,.91,.84),key,.27);
  vec3 wash=vec3(.28,.261,.274)+.42*fill+keyColour*wrap*.54
            +vec3(.124,.189,.214)*door+silk;
  float spec=clamp(dot(N,normalize(L+V)),0.,1.);
  float edge=(1.-angle)*(1.-angle);
  vec3 c=ink*ink*wash*(.77+.26*cheek);
  c+=keyColour*(.046*pow(spec,23.)+.023*pow(spec,65.))*(.21+.79*cheek);
  c+=.044*edge*rim+.057*vec3(1.,.43,.27)*ink*cheek;
  float hood=smoothstep(.18,.725,uv.y);
  float shadow=smoothstep(.7,.822,uv.y);
  vec3 pigment=sqrt(max(vec3(0.),c))*(.753+.16*hood-.21*shadow)+glint;
  pigment+=ink*vec3(.071,.016,.009)*hood*(1.-shadow);
  vec3 outHair=styleHair(pigment,ink,uv,id,p,N,V,L,keyColour,rim,part-20.,eyes.xyz);
  return outHair*outHair;
}
`;
