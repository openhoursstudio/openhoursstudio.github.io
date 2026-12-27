import { wireSkin } from "./skin-layout";
import { staffLocks } from "./hair-inertia.mjs";
import { shoulderBlade } from "./tsugi";
import { headProjection } from "./portrait-key";
import { traffic } from "./night-air";
import { anchors, wristContact, castContact } from "./cast-contact";
import { cervical, neckLight } from "./cervical";
import { counterPose } from "./counter-face";
import { filmSkin } from "./film-skin";
import { counterHands } from "./counter-skin";
import { roomReflection } from "./room-reflection";
import { digitPose } from "./digits";
import * as T from "three/src/Three.js";
import { plate } from "./roji";
import { frameActor, wardrobe, makeup, fittings } from "./atelier";
import { serviceFabric, tailoredFabric, createServiceFabric } from "./drape";
import { facial } from "./facial";
import { micro, tissue } from "./portrait";
import { speaking } from "./performance";
import { sampleBow } from "./gesture";
import { serviceMotion } from "./counter-motion";
import { createRespiration, respiration } from "./respiration";
import { characterMesh } from "./kanpai";
import { inFocus } from "./close-focus.mjs";

// Staff are a single shared optional plate. Each room uploads just its own
// half. Let frustum culling account for each aspect ratio. Keep the same clock
// as the steam so an interrupted scroll can also stop at the threshold.
// Use one program for all three staff. A uniform selects the light,
// grip and portrait, keeping the bar's shader hot at the ramen door.
let kitchen;
const station = `
uniform bool bar;
uniform bool cafe;
`;
const vertex = `
${facial}
${makeup}
${micro}
${counterPose}
${serviceFabric}
${digitPose}
${respiration}
uniform vec4 motion, speech, attention, fixation;
uniform vec4 pelvis,upperBody,leftStep,rightStep;
uniform float phonation;
${station}
attribute vec2 rig;
attribute vec4 tint;
uniform float time,since;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind,bone;
mat2 turn(float a){
  // Independent trig approximations compound through neck and grip
  // chains. Keep the two columns orthonormal even on ANGLE backends.
  vec2 cs=normalize(vec2(cos(a),sin(a)));
  return mat2(cs.x,cs.y,-cs.y,cs.x);
}
float hold(float t,float a,float b,float c,float d){
  return smoothstep(a,b,t)*(1.-smoothstep(c,d,t));
}
${shoulderBlade}
${cervical}
${headProjection}
${anchors}
${wristContact}
void main(){
  throat=vec2(0.);
  blocker=vec3(0.);
  textile=tint;
  eyes=vec4(0.);
  kind=rig.y;
  bone=rig.x;
  palette=patchUV(tint.rgb,bar?0.:cafe?4.:2.);
  if(kind==1.)palette.xy=vec2(0.);
  float joint=rig.x;
  vec3 v=position,N=normal;
  rest=position;
  serviceDrape(v,N,joint,kind);
  float t=time*(cafe?.94:1.);
  float bow=clamp(motion.x/.236,0.,1.);
  float greet=hold(since,0.,.256,1.63,2.24);
  if(kind>=32.){
    digitFlex(v,N,kind,textile.rgb,joint,t,greet,bar?0.:cafe?2.:1.);
    kind=1.;
  }
  float listen=hold(mod(t,11.31),5.01,5.61,7.26,8.06)*(1.-greet);
  vec3 headAngles=vec3(0.);
  bool neckSkin=joint==1.&&kind==1.;
  float polish=(1.-greet)*(.67+.33*sin(t*1.73));
  float circle=bar?4.26*t:6.26*t;
  if(joint==1. && (kind==0.||kind==5.)){
    vec3 vessel=bar?vec3(.031,1.16,.318):vec3(0.,1.122,.319);
    // Shadow of the held vessel and forearm in the torso's frame.
    vec2 arm=vec2(.196,.093);
    vessel.xz=arm+turn(-.023*polish*sin(circle))*(vessel.xz-arm);
    vessel.y+=.008*polish*cos(circle);
    blocker=vessel-v;
  }
  if(neckSkin||joint==2.||joint==3.||joint>=7.){
    // Resolve the viewer in the actor frame, including the move to prep.
    vec3 delta=cameraPosition-modelMatrix[3].xyz;
    float facing=dot(delta,modelMatrix[2].xyz)-.17;
    float viewer=clamp(atan(dot(delta,modelMatrix[0].xyz),max(.2,facing)),-.68,.68);
    float horizon=clamp((delta.y-1.509)/max(.84,facing),-.14,.115);
    float meet=attention.z;
    float pitch=attention.x-(bar?.016:cafe?.022:.087)*(1.-meet)+ motion.y-horizon*meet*.7+.014*phonation;
    float yaw=attention.y+(.87*viewer+upperBody.z)*meet+motion.z;
    if(!neckSkin){
      float blink=max(blinkCycle(t,cafe?.44:bar?3.98:6.72)*(1.-greet),blinkAt(since,cafe?.914:bar?.327:.569));
      float smile=(bar?.25:cafe?.14:.21)+(bar?.409:cafe?.495:.331)*greet+.14*listen+.227*hold(since,1.12,1.47,1.96,2.39);
      float narrow=.023+.115*smile+.24*bow;
      float brow=(bar?.196:cafe?.123:.31)+.29*hold(since,.024,.221,.32,.57)+.26*hold(since,.928,1.24,1.61,1.889)-.2*bow;
      vec3 pivot=vec3(0.,1.508,.099);
      vec3 q=v-pivot;
      vec2 look=fixation.xy;
      look.x+=.00049*glance(t)+.0058*viewer*fixation.z+.0016*viewer*meet;
      look.y+=.00123*bow-.0038*horizon*meet;
      if(!bar&&!cafe) look.y=mix(.00145,look.y,max(listen,meet));
      vec4 mood=vec4(blink,narrow,brow,smile);
      if(kind>=10.) articulate(q,N,speech,mood,kind,look*2.34,t);
      #ifdef LEGACY_HEAD
      else expression(q,N,joint,speech,mood);
      #endif
      v=pivot+q;
    }
    float carry=neckSkin?smoothstep(1.357,1.466,v.y):1.;
    v+=carry*((v-vec3(0.,1.508,.099))*(portraitScale(palette.z)-1.)+vec3(0.,.007,0.));
    vec3 angles=vec3(pitch,yaw,motion.w+fixation.w);
    headAngles=angles;
    neckBend(v,N,angles,neckSkin,attention.w,phonation);
    if(neckSkin)chinAnchor(v,angles,speech.x*(1.-speech.w));
    seatSkull(v,neckSkin,palette.z,rest.y);
  }else if(joint==4.||joint==5.){
    // The cloth traces a small oval inside the cup. Ease the movement
    // to rest as the master makes eye contact, then resume.
    if(joint==5.)blocker=workingPoint(bar,polish,circle)-v;
    float side=joint==4.?1.:-1.;
    vec3 elbow=vec3(-side*.196,1.068+.03*side,.093);
    // Hold the contact between rolled cuff and upper arm. Let the radius
    // turn along the bare forearm, before the rigid wrist and handled prop.
    float radius=smoothstep(.101,.202,v.z);
    mat2 wrist=turn(side*polish*radius*sin(circle)*(side>0.?(bar?.066:.124):.023));
    v-=elbow;
    v.xz=wrist*v.xz;N.xz=wrist*N.xz;
    v.y+=radius*polish*.008*cos(circle);
    if(bar&&side>0.) v.z+=radius*polish*.016*cos(circle);
    v+=elbow;
  }
  if(bindMix>0. && joint!=0.){
    // Scapular glide follows the actual wipe and bow. Do not feed any
    // motion into the cuff, utensil or cup.
    float effort=polish*sin(circle)*sign(rest.x);
    vec2 shift=vec2(.021*effort-.039*bow+.029*phonation,
                    .066*bow-.032*effort+.027*greet);
    girdle(v,N,clamp(shift,vec2(-.083),vec2(.083)));
  }
  vec3 prior=v;
  breathePose(v,N,rest,joint,0.,breathing(0.),false);
  if(joint==1.&&!neckSkin)blocker+=prior-v;
  if(joint==0.){
    // Both soles stay fixed during the bow. The knee path is measured
    // independently for each leg. Above the knee blend into the apron.
    bool left=rest.x>0.;
    float shin=smoothstep(.128,.455,rest.y);
    float thigh=smoothstep(.455,.78,rest.y);
    float knee=shin*(1.-thigh);
    // Keep the planted ankle and femur fixed while the leg takes weight.
    knee*=1.+.26*bindMix*(1.-bindMix);
    vec3 base=vec3(.51*pelvis.x,.37*pelvis.y,left?pelvis.w:upperBody.x);
    if(bar){
      // For a side-step, rotate the entire shoe around its own ankle.
      vec4 foot=left?leftStep:rightStep;
      vec2 ankle=vec2(left?.125:-.125,-.035);
      mat2 toe=turn(foot.w*(1.-shin));
      v.xz=ankle+toe*(v.xz-ankle); N.xz=toe*N.xz;
      v+=foot.xyz*(1.-shin);
      base+=vec3(.48*foot.x,.26*foot.y,.48*foot.z+1.23*foot.y);
    }
    v+=knee*base+thigh*pelvis.xyz;
  }else{
    // The collar and shoulders follow the measured counterturn. The
    // grip frame rotates as one unit, independent of finger height.
    float w=joint==1.?smoothstep(.835,1.062,rest.y):1.;
    float bend=.033+motion.x-.031*greet;
    if(joint==4.||joint==5.){
      // Compensate for the trunk tilt about a *common* vessel centre.
      // Only blend on the forearms, well before the rim or hand contacts.
      mat2 steady=turn(-.83*bend*smoothstep(.115,.207,rest.z));
      vec2 centre=vec2(bar?1.16:1.122,.319);
      v.yz=centre+steady*(v.yz-centre); N.yz=steady*N.yz;
    }
    mat2 incline=turn(w*bend);
    mat2 tilt=turn(w*upperBody.w);
    mat2 swivel=turn(w*upperBody.z);
    v.yz=vec2(.9,0.)+incline*(v.yz-vec2(.9,0.)); N.yz=incline*N.yz;
    v.xy=vec2(0.,1.24)+tilt*(v.xy-vec2(0.,1.24)); N.xy=tilt*N.xy;
    v.xz=vec2(0.,.057)+swivel*(v.xz-vec2(0.,.057)); N.xz=swivel*N.xz;
    v+=pelvis.xyz+w*vec3(upperBody.y,.0042*phonation,.0055*phonation);
    if(kind==10.||kind==13.){
      vec3 lamp=bar?vec3(.016,1.89,-.31):cafe?vec3(2.25,1.39,.71):vec3(.31,1.88,.314);
      vec3 source=(lamp-modelMatrix[3].xyz)*mat3(modelMatrix)-v;
      source.xz=source.xz*swivel;
      source.xy=source.xy*tilt;
      source.yz=source.yz*incline;
      blocker=headRay(source,headAngles);
    }
  }
  if(kind==1.) eyes.xy=guide.xy;
  n=mat3(modelMatrix)*N;
  vec4 w=modelMatrix*vec4(v,1.);
  p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;

const fragment = `
${tissue}
${fittings}
${tailoredFabric}
${filmSkin}
${counterHands}
${neckLight}
${roomReflection}
${castContact}
${station}
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind,bone;
uniform sampler2D clothMap;
${traffic}
void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
  vec3 lamp=cafe?vec3(2.25,1.39,.71):vec3(.31,1.88,.314);
  if(bar) lamp=vec3(.016,1.89,-.31);
  vec3 L=normalize(lamp-p);
  vec3 counter=vec3(1.,.64,.32);
  vec3 rim=cafe?vec3(1.,.61,.26):vec3(.22,.65,.84);
  float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
  float wrap=max(0.,.22+.81*dot(N,L));
  float key=max(0.,dot(N,L));
  float side=max(0.,dot(N,vec3(-.87,.19,.41)));
  float fresnel=pow(max(0.,dot(R,L)),28.);
  float grain=texture2D(clothMap,rest.xy*3.2+rest.z*.57).r;
  vec3 light=vec3(.27,.231,.207)+.21*rim*side+counter*max(0.,-N.y)*.22;
  vec3 C=textile.rgb;
  if(kind==12.) C=mouthLight(p,N,V,L);
  else if(kind==10.||kind==13.) C=headLight(rest-vec3(0.,1.508,.099),p,N,V,L,counter,rim,grain,kind,blocker);
  else if(kind==1.||kind==6.||kind==8.||kind==9.){
    C*=light+vec3(1.,.77,.58)*wrap*.86;
    C+=counter*(.113*fresnel+.081*edge);
      #ifdef LEGACY_HEAD
    if(kind==8.||kind==9.||(kind==1.&&bone!=1.&&rest.y>1.402)){
      vec3 q=rest-vec3(0.,1.508,.099);
      vec3 skylight=normalize(cafe?vec3(-.46,.23,.88):vec3(.66,.11,.74));
      vec3 wash=vec3(.124,.13,.155)+rim*side*.16+
        vec3(.241,.229,.226)*max(0.,dot(N,skylight));
      C=skinLight(p,q,N,V,L,counter,kind==9.?faceInk(q):textile.rgb,vec3(.86,.667,.505),wash,grain,kind==9.?2.:float(kind==1.),palette.z);
      // Shade from fringe and jaw stays attached to the head, even during a bow.
      float fringe=smoothstep(.004,.055,q.y+.21*q.x);
      float temple=smoothstep(.038,.089,abs(q.x));
      float spill=smoothstep(-.051,.046,(cafe?-1.:1.)*q.x);
      C*=1.-.32*fringe-.112*temple;
      C*=mix(vec3(.78,.82,.93),vec3(1.08,1.026,.96),spill);
      if(cafe)C+=vec3(.038,.017,.011)*max(0.,-N.y);
      C+=rim*edge*side*(.062+.135*temple);
    }
      #endif
    if(kind==1.&&(rest.y<=1.402||bone==1.)){
      vec3 skin=complexionAt(textile.rgb,rest);
      C=palmLight(skin,N,V,L,vec3(.93,.76,.66),rim,grain);
      if(bone==1.){
        C=throatLight(skin,N,V,L,rim,rest,grain);
        C*=1.-vec3(.239,.269,.292)*eyes.x;
        // Shallow cafe light can otherwise illuminate the throat from
        // inside the jaw. Keep the grazing light on the sides of the neck.
        if(cafe){
          float contact=smoothstep(1.354,1.409,rest.y+.24*rest.z-.028);
          float collar=1.-smoothstep(1.362,1.387,rest.y);
          C*=1.-(.072+.094*contact+.068*collar)*smoothstep(.013,.112,rest.z);
        }
      }
      else {
        // Finger pads sit in the object's shadow. Centre and radius follow
        // the axial coordinates used by the grip fitter in Blender.
        vec2 delta=rest.xz-(bar?vec2(.031,.318):vec2(0.,.319));
        float rad=bar?.045:cafe?.049:.085;
        float pressure=1.-smoothstep(.0,.022,abs(length(delta)-rad));
        C=mix(C,skin*vec3(.847,.799,.756),.265);
        C*=mix(vec3(1.,.966,.986),vec3(.745,.65,.648),pressure);
        C+=.025*rim*(.5+.5*grain)*edge;
        C=handFinish(C,textile.rgb,N,V,L,palette.xy,eyes.xy);
      }
    }
    if(kind==6.) {
      #ifdef LEGACY_HEAD
      if(bone==7.||bone==14.)C=eyeLight(textile.rgb,bone,rest-vec3(0.,1.508,.099),N,V,L);
      else
      #endif
      C+=vec3(1.,.86,.63)*pow(max(0.,dot(R,L)),54.)*.32;
    }
  }else if(kind==4.){
    float strip=1.-smoothstep(.013,.069,abs(abs(R.x)-.54));
    C=C*(.53+.45*key)+vec3(1.,.8,.47)*(fresnel+.44*strip+.32*edge);
    if(bar){
      // A cut crystal tumbler. The facets live in vessel space, while the
      // brass shelf and blue shoji highlights slide with the view.
      vec2 q=rest.xz-vec2(.031,.318);
      float phi=atan(q.x,q.y+.000001);
      float h=(rest.y-1.099)/.122;
      float facing=abs(dot(V,N));
      float wall=smoothstep(.036,.042,length(q));
      float flute=cos(12.*phi+.084*sin(h*6.));
      float rail=pow(max(0.,flute),9.)*(1.-smoothstep(.27,.73,fwidth(phi)*12.));
      float meniscus=1.-smoothstep(.005,.024,abs(h-.813-.01*sin(6.*phi)));
      float liquid=1.-smoothstep(.8,.83,h);
      vec3 whisky=mix(vec3(.061,.073,.084),vec3(.235,.085,.028),liquid);
      whisky+=vec3(.49,.174,.021)*liquid*pow(facing,3.)*(.51+.36*flute);
      vec3 shoji=vec3(.43,.76,.85)*smoothstep(.87,.998,cos(8.7*R.x+.32))*wall;
      vec3 shelf=vec3(.9,.6,.31)*(.1+.6*strip+.57*rail+.44*meniscus);
      vec3 crystal=whisky+shoji*.42+shelf*(.6+.23*h)+.19*rim*edge;
      crystal+=vec3(1.,.73,.38)*pow(max(0.,cos(44.*h+.39*flute)),14.)*.121;
      float bevel=max(1.-smoothstep(.09,.16,h),smoothstep(.94,.98,h));
      C=mix(crystal,C,.08+.66*bevel)+.145*edge;
    }
  #ifdef SEPARATE_LOCKS
  }else if(kind==2.){
    C=locks(C,rest-vec3(0.,1.508,.099),N,V,L,counter,rim,grain);
    if(bone==8.) C=mix(C,vec3(.235,.126,.092),.336);
  #endif
  }else{
    C*=light+vec3(1.,.815,.62)*key*.86;
    float grainY=rest.y+.27*rest.x;
    float weave=(1.-smoothstep(.001,.004,fwidth(grainY)))*sin(1104.*grainY);
    C*=.927+.15*grain+.027*weave;
    if(kind==0.||kind==5.){
      C=tailoring(C,rest,N,V,L,counter);
      C=clothLight(C,rest,N,V,L,grain);
      C*=vec3(.873,.898,.927)+interiorLight(N,floor(palette.z+.5))*.11;
      vec2 under=vec2(rest.x*9.8,(rest.y-1.345)*13.);
      float drop=exp(-dot(under,under));
      // Contact under the jaw, crossed collar, and narrow shadow at the cuff.
      float arm=smoothstep(.123,.202,abs(rest.x));
      float crease=arm*(1.-smoothstep(.018,.063,abs(rest.y-1.062)));
      C*=1.-.318*drop-.15*crease;
      C*=mix(vec3(.762,.812,.919),vec3(1.01,.968,.92),smoothstep(-.267,.159,rest.x));
      if(bar)C*=.95;
    }
    C+=edge*.18*rim+counter*fresnel*(kind==3.?.73:.061);
  }
  C=roomGlint(C,p,N,V,portraitTile(),kind,palette.xy,eyes.z,car);
  if(bar && car.y>0. && kind!=12.){
    // The same car crosses the paper screen, the sleeves and the glass.
    // Diffuse spill continues even when the narrow reflection misses us.
    C+=shaft(p)*(.16+.58*max(0.,N.x))*(1.-.51*C);
  }
  C=castShadows(C,rest,portraitTile(),bone,kind);
  C=collarContact(C,rest,N,V,L,grain,bone,kind,palette.z);
  C*=((bone==3.||bone>=7.)?max(.77,textile.a):kind==10.?max(.936,textile.a):kind==13.?max(.79,textile.a):kind==1.?max(.86,textile.a):textile.a)*(.37+.63*smoothstep(.88,1.21,rest.y));
  float air=smoothstep(.84,5.,length(cameraPosition-p));
  if(bar){
    float gloss=kind==10.||kind==1.||kind==12.||kind==13.?.36:1.;
    C+=gloss*(vec3(.76,.34,.094)*edge*key*.47+vec3(.13,.33,.38)*side*edge);
    gl_FragColor=vec4(C,1.);
  }else if(cafe){
    C+=vec3(.08,.054,.028)*air;
    gl_FragColor=vec4(C,1.);
  }else{
    C=mix(pow(max(C,vec3(0.)),vec3(2.2)),vec3(.047,.031,.028),air*.57);
    gl_FragColor=vec4(C,1.);
    #include <colorspace_fragment>
  }
}`;

export function attendant(scene, time, grain, cafe) {
  const layers = createServiceFabric();
  const body = serviceMotion(cafe ? speaking.kaede : speaking.hotaru);
  const lungs = createRespiration(cafe ? speaking.kaede : speaking.hotaru);
  Object.assign(body.uniforms, lungs.uniforms);
  const hair = staffLocks(body);
  const since = { value: -1 },
    motion = { value: new T.Vector4() };
  let start;
  kitchen ??= plate("chef");
  kitchen.then((raw) => {
    if (!raw || raw.byteLength < 24) return;
    const d = new DataView(raw),
      split = d.getUint32(4, true) + 8;
    if (d.getUint32(0) !== 0x4b495431 || split > raw.byteLength - 8) return;
    const geo = characterMesh(cafe ? raw.slice(split) : raw.slice(8, split),cafe?4:2);
    if (!geo) return;
    const host = new T.Mesh(
      geo,
      new T.ShaderMaterial({
        defines: geo.userData.headDefines,
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: {
          time,
          since,
          motion,
          ...wardrobe(),
          ...layers.uniforms,
          ...body.uniforms,
          speech: cafe ? speaking.kaede : speaking.hotaru,
          // contact-set samples the same station on the CPU for the grip.
          cafe: { value: cafe },
          bar: { value: false },
          clothMap: { value: grain },
          car: { value: new T.Vector3() },
        },
        side: T.DoubleSide,
      }),
    );
    wireSkin(geo);
    host.name = cafe ? "Kaede barista" : "Hotaru master";
    host.position.set(
      cafe ? 0.016 : 0.058,
      cafe ? -0.902 : 0.094,
      cafe ? -0.828 : -0.345,
    );
    host.rotation.y = cafe ? 0.035 : -0.046;
    host.onBeforeRender = (renderer, __, cam) => {
      const low = cam.aspect < 0.84 || cam.position.z > 2.81;
      frameActor(geo, false, low, cam.position.z < 2.81,
        inFocus(geo,renderer,cam,host.position.x,host.position.y+1.49,host.position.z+.13));
    };
    scene.add(host);
  });
  return (t) => {
    // t=0 is the view through the door, including reverse travel.
    if (t <= 0) start = undefined;
    if (start === undefined && t > (cafe ? 0.043 : 0) && t < 0.25)
      start = time.value;
    since.value = start === undefined ? -1 : time.value - start;
    sampleBow(since.value, motion.value);
    body.pose(time.value, since.value, cafe);
    lungs.pose(time.value);
    hair(time.value, motion.value);
    layers.pose(time.value, since.value, motion.value, false, cafe, body.uniforms);
  };
}

// Own the clock only after the turn from the regulars. The reflected
// camera uses layer 1, never this optional actor.
export function bartender(scene, props, canvas, mount, host = plate("bartender")) {
  const layers = createServiceFabric();
  const body = serviceMotion(speaking.bar, true);
  const lungs = createRespiration(speaking.bar);
  Object.assign(body.uniforms, lungs.uniforms);
  const hair = staffLocks(body);
  const since = { value: -1 },
    clock = { value: 0 },
    motion = { value: new T.Vector4() };
  let cast, start;
  host
    .then(async (raw) => {
      const geo = characterMesh(raw,0);
      if (!geo) {
        canvas.dataset.bartender = "base";
        return;
      }
      cast = new T.Mesh(
        geo,
        new T.ShaderMaterial({
          defines: geo.userData.headDefines,
          vertexShader: vertex,
          fragmentShader: fragment,
          uniforms: {
            since,
            motion,
            ...wardrobe(),
            ...layers.uniforms,
            ...body.uniforms,
            speech: speaking.bar,
            cafe: { value: false },
            bar: { value: true },
            time: clock,
            clothMap: props.noise,
            car: props.car,
          },
          side: T.DoubleSide,
        }),
      );
      wireSkin(geo);
      cast.name = "House bartender";
      cast.onBeforeRender = (renderer, __, cam) => {
        if(geo.userData.hostClose)
          frameActor(geo,false,props.compact.value,true,
            inFocus(geo,renderer,cam,cast.position.x,cast.position.y+1.5,cast.position.z+.14));
      };
      cast.position.set(0.38, 0.103, -1.02);
      cast.rotation.y = -0.19;
      if (mount) await mount(cast);
      else scene.add(cast);
      canvas.dataset.bartender = "ready";
    })
    .catch(() => {
      canvas.dataset.bartender = "base";
    });
  return (t, life) => {
    if (!cast) return;
    // During the glass insert both the prep station and the bar floor are
    // out of shot. The full-length actor sphere still touches this frustum.
    cast.visible = t < 1.51 || t > 1.894;
    const geo = cast.geometry;
    clock.value = life?.time ?? 0;
    if (t < 1.19) start = undefined;
    if ((cast.parent || canvas.dataset.company === "posed") &&
        start === undefined && t >= 1.308 && t < 1.48 && life)
      start = clock.value;
    since.value = start === undefined ? -1 : clock.value - start;
    sampleBow(since.value, motion.value);
    // Move to the prep station as we pull focus. He stays on that
    // mark during the macro until the lens swings away from the glass.
    const leave = T.MathUtils.smoothstep(t, 1.421, 1.611);
    body.pose(clock.value, since.value, false, leave);
    lungs.pose(clock.value);
    hair(clock.value, motion.value);
    layers.pose(clock.value, since.value, motion.value, true, false, body.uniforms);
    body.place(cast, leave);
    geo.userData.hostClose=t>=1.28 && t<=1.49;
    frameActor(
      geo,
      t < 1.23 || t > 1.5,
      props.compact.value || t < 1.28 || t > 1.49,
      t >= 1.28 && t <= 1.49,
    );
  };
}
