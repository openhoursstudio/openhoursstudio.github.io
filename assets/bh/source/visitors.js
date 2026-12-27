import { corrective, tug, nap } from "./crease.mjs";
import { windowLight } from "./lantern-key.mjs";
import { phoneRig, phoneMotion, phonePose, fitHandset } from "./phone-rig.mjs";
import { streetCurves } from "./street-curves.mjs";
import * as T from "three/src/Three.js";
import { plate } from "./roji";
import { decodeVisitor } from "./visitor-mesh.mjs";
import { scanOrbit, scanEyes, visitorPose } from "./street-eyes";

// Two separate stops on the rail. Shoes are planted in the captured stance.
// The fitted arms move on the same pausable clock as the eyes.
// Both reflection and close ranges use the same baked skin controls.
const marks = [
  ["message", 1.82, -1.65, -0.77],
  ["call", -1.58, -12.62, 0.91],
];
const vertexShader = `
attribute vec3 dye;
varying vec3 p, norm, pigment, local;
varying vec2 st;
uniform float travel;
uniform bool caller;
${scanOrbit}
mat2 rotate2(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
${phonePose}
${tug}
void main(){
  vec3 v=position,n=normal;
  local=position;
  pigment=dye;
  st=uv;
  float t=travel*4.166667;
  float h=v.y;
  // Elbow compression is driven by the swipe and the answering
  // forearm, while the jacket below the waist moves on its own phase.
  float pull=caller?.34-5.8*gesture.x+2.35*gesture.z:.26+7.5*gesture.x-.86*gesture.y;
  float waist=caller?.98:.806;
  float load=mix(.41+.31*gesture.w,pull,smoothstep(waist-.07,waist+.13,h));
  compressWool(v,load);
  armPose(v,n,caller);
  float high=smoothstep(.75,1.48,h);
  float phase=sin(1.59*t+.2*sin(.83*t));
  float shift=sin(.69*t+.52*sin(.5*t));
  float tick=mod(t+2.2,8.57);
  float check=smoothstep(2.,2.9,tick)-smoothstep(4.34,5.48,tick);
  float voice=smoothstep(.08,.21,tick)*(1.-smoothstep(3.,4.1,tick));
  float nod=voice*(.017*sin(t*5.95)+.012*sin(t*8.2+.29));
  float neck=caller?max(flex.y,smoothstep(1.33,1.595,h)):smoothstep(1.344,1.462,h);
  // The eyes acquire a target before the neck settles. Counter the turn
  // on the reading scan so she clears the phone to glance up the lane.
  mat2 tilt=rotate2(neck*(caller?nod+.015*shift:-.184*check+.014*phase));
  mat2 turn=rotate2(neck*(caller?.086*shift+.022*check:-.152*check));
  if(v.z>(caller?.041:.088)&&abs(h-(caller?1.723:1.486))<.039){
    vec3 q=eyeFrame(local,caller);
    float temple=max(0.,1.-q.x*q.x*.48);
    float forehead=max(0.,1.-abs(q.y-14.)*.052)*temple;
    v.y+=.0025*attention.w*forehead*(1.+.16*q.z);
    v.y-=.00144*attention.x*temple*max(0.,1.-abs(q.y-4.)*.08);
  }
  v.y-=caller?1.535:1.406;
  v.yz=tilt*v.yz;n.yz=tilt*n.yz;
  v.y+=caller?1.535:1.406;
  v.xz=turn*v.xz;n.xz=turn*n.xz;
  float torso=max(flex.y,smoothstep(.16,1.14,h));
  v.x+=torso*.017*shift;
  // Share the breathing transform across the rigid handset and palm.
  high=mix(high,caller?1.:.56,flex.y);
  v.z+=high*(.0045*phase+.008*sin(t*.88));
  v.y+=high*.0035*phase;
  p=(modelMatrix*vec4(v,1.)).xyz;
  norm=mat3(modelMatrix)*n;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const fragment = `
varying vec3 p,norm,pigment,local;
varying vec2 st;
uniform bool caller, textured;
uniform vec3 lantern;
${nap}
uniform sampler2D cloth;
${scanOrbit}
${scanEyes}
void main(){
  vec3 N=normalize(norm), V=normalize(cameraPosition-p);
  float d=distance(cameraPosition,p);
  if(d>10.){
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(smoothstep(10.,13.,d)>grain)discard;
  }
  vec3 fabric=pigment*pigment;
  if(textured&&st.x>0.)fabric=texture2D(cloth,st).rgb;
  pressNormal(N,p);
  vec3 key=normalize(lantern-p);
  vec3 window=normalize(caller?vec3(.73,.14,-.42):vec3(-.88,.26,-.23));
  vec3 copper=vec3(1.55,.686,.274), sea=vec3(.138,.571,.72);
  float f=1.-clamp(dot(N,V),0.,1.);
  float l=max(0.,dot(N,key));
  float edge=max(0.,dot(N,window));
  vec3 fill=indirect(p,N);
  vec3 light=vec3(.093,.115,.135)+1.35*fill+sea*.8*edge+copper*(.105+.89*l);
  float skin=smoothstep(.012,.088,fabric.r-fabric.b)*smoothstep(.18,.49,fabric.r);
  vec3 lit=fabric*light;
  lit+=copper*pow(max(0.,dot(N,normalize(V+key))),24.)*(.018+.032*skin)*l;
  lit+=sea*(.032+.144*edge)*f*f;
  // Separate the phone hand from the face using the two scan heights.
  // Light filtered through the brim weakens smoothly above the eyes.
  float eyeLine=caller?1.715:1.476;
  float head=skin*smoothstep(eyeLine-.139,eyeLine-.071,local.y);
  float brim=caller?0.:smoothstep(eyeLine-.06,eyeLine+.066,local.y);
  vec3 surface=vec3(.047,.009,.004)*(1.-l);
  lit+=skin*surface;
  vec3 penumbra=clamp((dot(N,key)+vec3(.39,.21,.14))/vec3(1.39,1.21,1.14),0.,1.);
  vec3 tissue=fabric*(copper*(penumbra*(.824-.433*brim)-.89*l)
              +vec3(.046,.033,.024)+edge*vec3(.106,-.034,-.042));
  lit+=head*(tissue-.55*surface);
  // Cool bounce at the jaw and a woolly rim on the coat. Limit the
  // lantern on warm cheeks so the scan retains its colour variation.
  float upper=smoothstep(eyeLine-.29,eyeLine-.08,local.y);
  float grazing=f*f*(.28+.72*edge);
  float softKey=max(0.,dot(N,normalize(V+key)));
  float broad=softKey*softKey;
  broad*=broad; broad*=broad; broad*=broad;
  float wool=1.-skin*upper;
  vec3 nap=mix(vec3(.17,.34,.46),vec3(.68,.43,.21),l);
  lit+=wool*(grazing*.12+.023*broad)*nap;
  lit*=1.-head*(.19+.06*brim);
  lit+=head*(.046*grazing*sea+.019*broad*vec3(1.,.82,.67));
  lit+=head*.047*fabric*vec3(.23,.32,.51);
  vec3 hot=max(vec3(.0),lit-.576);
  lit-=head*hot*hot/(.406+hot);
  // Use the rest-space skin detail only where the projected footprint can
  // resolve it. A moving normal or a screen-space seed would shimmer.
  float face=caller?smoothstep(1.55,1.63,local.y):smoothstep(1.32,1.415,local.y);
  float exposed=caller?max(step(.245,local.x)*(1.-smoothstep(.88,.96,local.y)),
      step(local.x,-.075)*smoothstep(1.47,1.57,local.y)):
      smoothstep(.166,.214,local.z)*smoothstep(1.055,1.103,local.y);
  float flesh=max(face,exposed)*skin*smoothstep(.035,.167,fabric.r-fabric.g);
  vec3 pixel=fwidth(local);
  float fine=flesh*(1.-smoothstep(.0008,.0032,max(pixel.x,max(pixel.y,pixel.z))));
  if(fine>.001) {
    vec2 surfaceUv=vec2(local.x+.62*local.z,local.y-.58*local.z)*407.;
    vec2 cell=floor(surfaceUv), blend=fract(surfaceUv);
    blend*=blend*(3.-2.*blend);
    vec4 ids=cell.x+cell.y*197.+vec4(0.,1.,197.,198.);
    vec4 shade=fract(ids*.1031);
    shade*=shade+33.33;
    shade=fract(shade*(shade+shade))-.5;
    vec2 pair=mix(shade.xz,shade.yw,blend.x);
    float slope=mix(pair.x,pair.y,blend.y);
    // The pore field controls both diffuse relief and the size of the
    // returned practical. A broad warm edge remains on the shadow side.
    float soft=1.-smoothstep(.03,.54,abs(dot(N,key)));
    float oil=broad*broad;
    lit+=fine*(slope*lit*vec3(.065,.092,.116)+.011*vec3(.69,.78,.9)*broad
      +fabric*vec3(.073,.021,.012)*soft+.028*oil*oil*(.78+slope));
  }
  lit*=1.-flesh*vec3(.144,.065,.028);
  lit+=flesh*(.013+.071*grazing)*vec3(.32,.43,.53);
  // The sleeve, ear and cheek share the same lantern. Pin soft
  // occlusion to the handset, and hold the brim shadow as she reads.
  float detail=1.-smoothstep(2.6,4.2,d);
  if(detail>0.){
    float cheek=smoothstep(-.49,.73,dot(N,key));
    float hat=caller?0.:1.-smoothstep(.015,.083,abs(local.y-eyeLine));
    float receiver=caller?1.-smoothstep(.036,.131,
      length(local-vec3(-.076,1.653,.027))):0.;
    vec3 split=mix(vec3(.67,.79,.93),vec3(1.18,1.09,.97),cheek);
    vec3 colour=lit*split*(1.-head*(.26*receiver+.13*hat));
    colour+=vec3(.033,.122,.163)*grazing*edge;
    colour*=1.+clamp(95.*ridge,-.27,.13);
    lit=mix(lit,colour,detail);
  }
  lit=gazeDetail(lit,local,caller,N,V,key,d);
  if(!caller){
    // The cool screen lights fingers, scarf and the chin under the brim.
    vec3 q=local-vec3(-.102,1.151,.264);
    float glow=.91+.09*sin(travel*7.);
    lit+=glow*vec3(.235,.567,.932)*(.07+fabric)*max(.12,-N.y)/(1.+dot(q,q)*39.);
  }
  // Case coordinates in millimetres. UV zero denotes the original
  // untextured mirror as well. The second component tags case vertices.
  if(st.x==0.&&st.y>.06){
    vec3 q=1000.*local-(caller?vec3(-111.315,1680.,66.):vec3(-102.,1151.,264.));
    vec2 plate=caller?vec2(dot(q,vec3(.438239,.525207,.729455)),
                           dot(q,vec3(.109608,.774253,-.623312))):
                      vec2(dot(q,vec3(.917439,.022444,.397244)),
                           dot(q,vec3(-.369946,.415604,.830911)));
    vec2 centre=plate-(caller?vec2(-17.,17.):vec2(-21.,49.));
    centre.y=abs(centre.y)-9.;
    float radius=length(centre);
    float lens=1.-smoothstep(5.,6.9,radius);
    float rim=1.-smoothstep(6.6,8.2,radius);
    vec3 enamel=vec3(.014,.025,.038)+.039*vec3(.6,.81,1.)*f+.022*l;
    vec3 ring=mix(vec3(.051,.073,.098),vec3(.39,.48,.54),smoothstep(-6.,7.,centre.y));
    vec3 glass=vec3(.004,.012,.021)+vec3(.41,.5,.56)*
      (1.-smoothstep(0.,2.8,length(centre-vec2(-1.7,2.1))));
    lit=mix(mix(enamel,ring,rim),glass,lens);
    if(!caller){
      float inlay=smoothstep(.22,.32,st.y)-smoothstep(.72,.79,st.y);
      lit+=inlay*vec3(.039,.052,.066);
      lit=mix(lit,vec3(.101,.242,.384),smoothstep(.942,.99,st.y));
    }
  }
  lit*=.39+.61*smoothstep(.00,.175,p.y);
  gl_FragColor=vec4(mist(lit,p),1.);
  #include <colorspace_fragment>
}`;

export function streetVisitors(scene, shared, haze, target, install) {
  const maps = new T.TextureLoader();
  function load(i) {
    const [name, x, z, angle] = marks[i];
    const state = target.dataset;
    state[name] = "loading";
    plate(name)
      .then(async (raw) => {
        const scan = decodeVisitor(raw);
        if (!scan) {
          state[name] = "base";
          return;
        }
        scan.flex = phoneRig(name, scan.xyz.length / 3);
        if (!i) fitHandset(scan);
        else {
          // Tag only the caller's 84 case vertices. Proxy UVs stay zero.
          for (let k = 0; k < scan.near; k++) {
            const j = 2 * scan.indices[k];
            if (!scan.uv[j]) scan.uv[j + 1] = 65535;
          }
        }
        scan.pleat = corrective(name, scan.xyz.length / 3);
        const lamp = windowLight(!!i);
        const payload = streetCurves(scan, i ? 0 : 30);
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.BufferAttribute(payload.xyz, 3));
        g.setAttribute(
          "normal",
          new T.BufferAttribute(payload.normals, 3, true),
        );
        g.setAttribute("dye", new T.BufferAttribute(payload.dye, 3, true));
        g.setAttribute("uv", new T.BufferAttribute(payload.uv, 2, true));
        g.setAttribute("pleat", new T.BufferAttribute(payload.pleat, 4, true));
        g.setAttribute("flex", new T.BufferAttribute(payload.flex, 4, true));
        g.setIndex(new T.BufferAttribute(payload.indices, 1));
        g.computeBoundingSphere();
        g.boundingSphere.radius += 0.12;
        const material = new T.ShaderMaterial({
          uniforms: {
            ...shared,
            caller: { value: !!i },
            lantern: { value: new T.Vector3(lamp.x, lamp.y, lamp.z) },
            attention: { value: new T.Vector4() },
            gesture: { value: new T.Vector4() },
            textured: { value: false },
            cloth: { value: null },
          },
          vertexShader,
          fragmentShader: haze + fragment,
        });
        const figure = new T.Mesh(g, material);
        figure.name = name;
        figure.layers.enable(1);
        g.computeBoundingBox();
        const bounds = g.boundingBox.clone(),
          frustum = new T.Frustum(),
          vp = new T.Matrix4();
        figure.position.set(x, 0.002, z);
        figure.rotation.y = angle;
        figure.onBeforeRender = (_r, _s, eye) => {
          const dist = eye.position.distanceToSquared(figure.position);
          const mirror = eye.layers.mask === 2;
          // A reflected head above the top of the mirrored frame used to
          // keep the entire body in the render list. Clip to the actual box.
          bounds
            .copy(g.boundingBox)
            .applyMatrix4(figure.matrixWorld)
            .expandByScalar(0.087);
          frustum.setFromProjectionMatrix(
            vp.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse),
          );
          const visible =
            dist < 14 * 14 &&
            (!mirror || dist < 6 * 6) &&
            frustum.intersectsBox(bounds);
          const far = mirror || dist > 7.6 * 7.6;
          if (visible) {
            const seconds = shared.travel.value / .24;
            visitorPose(material.uniforms.attention.value, seconds, !!i);
            phoneMotion(material.uniforms.gesture.value, seconds, !!i);
          }
          const close = payload.close && !mirror && dist < 3.7 * 3.7;
          g.setDrawRange(
            close ? payload.near + payload.far : far ? payload.near : 0,
            !visible
              ? 0
              : close
                ? payload.close
                : far
                  ? payload.far
                  : payload.near,
          );
        };
        if (install) await install(new T.Group().add(figure), figure);
        else scene.add(figure);
        shared.bystanders.value.setComponent(i, 1);
        state[name] = "tinted";
        maps.load(
          "assets/bh/" + name + ".webp",
          (map) => {
            map.colorSpace = T.SRGBColorSpace;
            material.uniforms.cloth.value = map;
            material.uniforms.textured.value = true;
            state[name] = "ready";
          },
          undefined,
          () => {
            state[name] = "tinted";
          },
        );
      })
      .catch(() => {
        state[name] = "base";
      });
  }
  load(0);
  // The second phone call is beyond the next two doorways.
  // Do not compete for bytes while the first visitor approaches.
  let requested = false;
  return () => {
    if (requested) return;
    requested = true;
    load(1);
  };
}
