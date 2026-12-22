import { streetCurves } from "./street-curves.mjs";
import * as T from "three/src/Three.js";
import { plate } from "./roji";
import { decodeVisitor } from "./visitor-mesh.mjs";
import { scanOrbit, scanEyes, visitorPose } from "./street-eyes";

// Two separate stops on the rail. Shoes are planted in the captured stance.
// Everything above the hips follows one sway. The listening hand and handset
// turn with the ear, not independently. No clock advances in a paused street.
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
void main(){
  vec3 v=position,n=normal;
  local=position;
  pigment=dye;
  st=uv;
  float t=travel*4.166667;
  float h=v.y;
  float high=smoothstep(.75,1.48,h);
  float phase=sin(1.59*t+.2*sin(.83*t));
  float shift=sin(.69*t+.52*sin(.5*t));
  float tick=mod(t+2.2,8.57);
  float check=smoothstep(2.,2.9,tick)-smoothstep(4.34,5.48,tick);
  float voice=smoothstep(.08,.21,tick)*(1.-smoothstep(3.,4.1,tick));
  float nod=voice*(.017*sin(t*5.95)+.012*sin(t*8.2+.29));
  float neck=caller?smoothstep(1.33,1.595,h):smoothstep(1.344,1.462,h);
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
  float torso=smoothstep(.16,1.14,h);
  v.x+=torso*.017*shift;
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
  vec3 lantern=caller?vec3(-1.87,2.48,-11.32):vec3(1.94,2.36,.21);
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
  lit=gazeDetail(lit,local,caller,N,V,key,d);
  if(!caller){
    // The cool screen lights fingers, scarf and the chin under the brim.
    vec3 q=local-vec3(-.101,1.211,.299);
    float glow=.91+.09*sin(travel*7.);
    lit+=glow*vec3(.235,.567,.932)*(.07+fabric)*max(.12,-N.y)/(1.+dot(q,q)*39.);
  }
  lit*=.39+.61*smoothstep(.00,.175,p.y);
  gl_FragColor=vec4(mist(lit,p),1.);
  #include <colorspace_fragment>
}`;

export function streetVisitors(scene, shared, haze, target) {
  const maps = new T.TextureLoader();
  function load(i) {
    const [name, x, z, angle] = marks[i];
    const state = target.dataset;
    state[name] = "loading";
    plate(name)
      .then((raw) => {
        const scan = decodeVisitor(raw);
        if (!scan) {
          state[name] = "base";
          return;
        }
        const payload = streetCurves(scan);
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.BufferAttribute(payload.xyz, 3));
        g.setAttribute(
          "normal",
          new T.BufferAttribute(payload.normals, 3, true),
        );
        g.setAttribute("dye", new T.BufferAttribute(payload.dye, 3, true));
        g.setAttribute("uv", new T.BufferAttribute(payload.uv, 2, true));
        g.setIndex(new T.BufferAttribute(payload.indices, 1));
        g.computeBoundingSphere();
        g.boundingSphere.radius += 0.12;
        const material = new T.ShaderMaterial({
          uniforms: {
            ...shared,
            caller: { value: !!i },
            attention: { value: new T.Vector4() },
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
          if (visible)
            visitorPose(material.uniforms.attention.value, shared.travel.value / 0.24, !!i);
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
        scene.add(figure);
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
