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
  if(abs(uv.x-.5)>.178&&uv.y>.58){
    float root=id==3.?.226:uv.x>.5?.351-.076*smoothstep(.731,.865,uv.y):.251;
    float shadow=smoothstep(root-.045,root+.053,abs(uv.x-.5))*smoothstep(.583,.764,uv.y);
    ink=mix(ink,min(ink,vec3(.147,.124,.109)),shadow);
  }
  // Guides carry their own comb coordinates in the eye varying. They
  // must never pick up the lash, iris or tear highlight behind the fringe.
  vec3 glint=vec3(0.);
  if(part==30.)glint=eyeSurface(ink,p,N,V,L,tile,id);
  float wrap=smoothstep(-.61,.88,dot(N,L));
  vec3 paper=id==3.?vec3(.119,.036,.026):vec3(.029,.086,.083);
  vec3 silk=paper*smoothstep(-.23,.84,N.y);
  float cheek=smoothstep(.26,.55,uv.y)*(1.-smoothstep(.68,.87,uv.y));
  vec3 keyColour=mix(vec3(1.,.91,.84),key,.27);
  vec3 wash=vec3(.241,.224,.228)+.42*fill+keyColour*wrap*.62
            +vec3(.124,.189,.214)*door+silk;
  float spec=clamp(dot(N,normalize(L+V)),0.,1.);
  float edge=(1.-angle)*(1.-angle);
  vec2 orbit=vec2(abs(uv.x-.5)-.125,uv.y-.5)*vec2(17.5,47.);
  float skin=smoothstep(.54,1.47,dot(orbit,orbit));
  vec3 c=ink*ink*wash*(.77+.26*cheek);
  c+=keyColour*(.046*pow(spec,23.)+.023*pow(spec,65.))*(.21+.79*cheek)*skin;
  c+=.044*edge*rim+.057*vec3(1.,.43,.27)*ink*cheek;
  float hood=smoothstep(.18,.725,uv.y);
  float shadow=smoothstep(.7,.822,uv.y);
  vec3 pigment=sqrt(max(vec3(0.),c))*(.753+.16*hood-.21*shadow)+glint;
  pigment+=ink*vec3(.071,.016,.009)*hood*(1.-shadow);
  float jaw=smoothstep(.706,.862,uv.y)*(1.-smoothstep(.12,.28,abs(uv.x-.5)));
  float under=1.-smoothstep(-.62,.12,N.y);
  pigment*=1.-jaw*(.089+.231*under);
  // A gentle warm/cool split on the two planes, retaining the original
  // shadow along the far ear and the nape under the hair.
  pigment+=ink*cheek*(vec3(.051,.011,.002)*wrap+vec3(.0,.019,.047)*door);
  vec3 outHair=styleHair(pigment,ink,uv,id,p,N,V,L,keyColour,rim,part-20.,eyes.xyz);
  // Match a narrow lock back to its scanned bed at the edges. This
  // filters the cutout on portrait cameras without alpha or a second pass.
  if(part==33.){
    float resolved=1.-smoothstep(.06,.27,fwidth(eyes.x));
    float core=smoothstep(.03,.46,min(eyes.x,1.-eyes.x));
    float lift=smoothstep(.041,.37,eyes.y)*(1.-.56*smoothstep(.75,1.,eyes.y));
    float fade=resolved*(1.-core)*lift*(1.-smoothstep(2.42,3.37,length(cameraPosition-p)));
    vec3 shaft=mix(vec3(.129,.10,.098),vec3(.192,.135,.119),step(3.5,id));
    vec3 bed=min(pigment,shaft+vec3(.081,.076,.069));
    // Ribbons above a lit lock see nearly the same broad reflection as
    // their bed. Only the fine fibre highlight rotates independently.
    float broad=smoothstep(.22,.69,eyes.y);
    float dark=1.-smoothstep(.24,.57,ink.r);
    float keep=smoothstep(.10,.24,abs(uv.x-.5))*
               (1.-smoothstep(.63,.78,uv.y));
    float flow=.25+.206*(1.-core)+.127*broad;
    outHair=mix(outHair,bed,.45*fade);
    outHair=mix(outHair,pigment*.96,flow*dark*keep);
    // Warm radial return. Reconstruct the sheen across the narrow cut
    // using the same profile as the scalp under it, keeping flyaways fine.
    float lit=smoothstep(.15,.83,dot(N,L));
    float taper=smoothstep(.07,.46,eyes.y)*(1.-smoothstep(.76,.97,eyes.y));
    float edgeLight=1.-smoothstep(.14,.43,abs(eyes.x-.5));
    float density=lit*taper*(.91-.33*edgeLight);
    outHair+=vec3(.068,.056,.041)*density*keep;
  }
  return outHair*outHair;
}
`;
