// Screen left and right are defined on the unposed head. Registration is
// offline. The eyelids, jaw and lips share the audio clock with the body.
export const counterPose = `
varying vec4 eyes;
void articulate(inout vec3 q,inout vec3 normal0,vec4 say,vec4 mood,float part,vec2 look){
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
  shift.y+=muzzle*(.008*smile*pull+opening*inside*(.003-.014*lower));
  shift.y-=.007*opening*weight;
  shift.z-=.004*smile*pull*muzzle;
  shift.z+=.005*muzzle*say.z-.0018*opening*weight;
  if(part==12.){
    shift.z-=.0028*inside*opening*sin(3.14159*lower);
    eyes=vec4(opening,say.y,say.z,0.);
  }else{
    float side=1.-smoothstep(.04,.095,abs(d-.125));
    float close=mood.x+.49*mood.y*(1.-mood.x);
    float lid=side*(1.-smoothstep(.012,.058,abs(v-.5)));
    float crease=side*(1.-smoothstep(.014,.07,abs(v-.414)));
    shift.y+=.006*crease*mood.z;
    // Close both tarsi onto a common line just below the resting iris.
    float distanceToLid=v-.505;
    shift.y+=.244*distanceToLid*lid*close;
    shift.z+=.0012*lid*close;
    float apple=side*(1.-smoothstep(.018,.107,abs(v-.585)));
    shift.y+=.004*apple*smile;
    shift.z+=.0014*apple*smile;
    normal0.y+=.061*crease*mood.z+lid*distanceToLid*4.*close-.15*weight*opening;
    normal0=normalize(normal0);
    eyes=vec4(look,close,smile);
  }
  q+=shift;
}
`;

export const counterLight = `
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
// A small submalar sample from the same actor keeps the hand, ear and
// neck in one colour family. Sample in rest space, never in camera space.
vec3 complexionAt(vec3 base,vec3 rest){
  if(!houseReady)return base;
  float id=floor(palette.z+.5);
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec2 uv=vec2(.357,.588)+.027*sin((rest.xy+rest.z*.37)*43.);
  vec3 cheek=texture2D(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
  return mix(base,cheek,.48);
}
vec3 throatLight(vec3 base,vec3 N,vec3 V,vec3 L,vec3 rim,vec3 q,float grain){
  float lean=q.y-1.39;
  float tendon=abs(abs(q.x)-.034-.23*lean);
  float h=1.-smoothstep(.004,.018,tendon);
  float under=1.-smoothstep(.0,.055,abs(lean-.042));
  float crease=1.-smoothstep(0.,.006,abs(lean+.007+.33*q.x*q.x));
  float fresnel=pow(max(0.,1.-abs(dot(N,V))),3.);
  float collar=smoothstep(-.053,-.01,lean);
  float wrap=smoothstep(-.63,1.,dot(N,L));
  vec3 c=base*(vec3(.584,.555,.602)+vec3(.39,.28,.2)*wrap+rim*fresnel*.21);
  return c*(.821+.16*collar+.086*h-.055*crease-.085*under)*(.948+.094*grain);
}
vec3 mouthLight(){
  float x=abs(palette.x-.5), y=palette.y;
  float pressure=smoothstep(.0,.077,x);
  float open=eyes.x;
  float gum=smoothstep(.035,.115,y)*(1.-smoothstep(.265,.436,y+.18*pressure));
  float light=smoothstep(.19,.53,open)*(1.-pressure);
  vec3 throat=vec3(.103,.023,.026)+vec3(.21,.045,.047)*smoothstep(.48,.94,y)*light;
  float enamel=.96+.04*cos(279.*x);
  return mix(throat,vec3(.69,.564,.461)*enamel,gum*light*(1.-.46*eyes.z));
}
vec3 headLight(vec3 q, vec3 world, vec3 N, vec3 V, vec3 L, vec3 gold, vec3 rim, float grain){
  vec2 uv=palette.xy;
  // Interpolating an integer tile ID can land one ulp under 3 on mobile.
  float id=floor(palette.z+.5);
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec2 iris=vec2(uv.x<.5?.375:.625,.5);
  vec2 eye=uv-iris;
  float wet=1.-smoothstep(.62,1.,length(eye*vec2(19.,45.)));
  // Tiny anticipatory saccades. Keep both canthi stationary. The captured
  // eye is occluded by the moving upper lid and its rolled lash edge.
  float blink=eyes.z;
  uv-=eyes.xy*wet*(1.-blink);
  float lid=1.-smoothstep(.7,1.18,length(eye*vec2(17.,33.)));
  uv.y-=.036*smoothstep(.37,.96,blink)*lid;
  vec3 pigment=texture2D(houseMap,(tile+clamp(uv,.007,.993))/vec2(3.,2.)).rgb;
  float line=abs(eye.y-.011+eye.x*eye.x*2.);
  float lash=1.-smoothstep(.0015,.0055,line);
  pigment*=1.-lash*lid*blink*.78;
  float face=(1.-smoothstep(.166,.307,abs(uv.x-.5)))*smoothstep(.217,.326,uv.y);
  if(!houseReady){
    vec3 skin=palette.z<.5?vec3(.56,.345,.27):vec3(.88,.635,.5);
    pigment=mix(vec3(.114,.072,.057),skin,face)*(1.-.84*wet);
  }
  float key=max(0.,dot(L,N)),edge=pow(max(0.,1.-abs(dot(N,V))),3.);
  float temple=1.-face;
  float flank=max(0.,dot(N,vec3(-.72,.37,.51)));
  vec3 fill=vec3(.294,.303,.341)+.19*flank*rim;
  vec3 bounce=vec3(1.,.846,.707)*(.15+.17*max(0.,dot(N,V)));
  vec3 c=skinLight(world,q,N,V,L,gold,pigment,vec3(.84,.675,.534),
                   fill+bounce,grain,2.,palette.z);
  vec3 hair=pigment*(fill+gold*(.16+.98*key))+rim*edge*.11;
  c=mix(c,hair,temple*.84);
  vec2 dot0=(eye-eyes.xy+vec2(.007,.006))*vec2(180.,290.);
  float glint=exp(-dot(dot0,dot0));
  c+=vec3(1.,.905,.752)*glint*.78*wet*(1.-blink);
  c+=vec3(.026,.008,.004)*eyes.w*face;
  c+=rim*(.082+.084*temple)*flank*edge;
  return c;
}
`;
