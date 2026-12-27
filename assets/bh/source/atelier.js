import { fibres } from "./fibres";
export { actorIndices, frameActor } from "./portrait-mask.mjs";
import {
  TextureLoader,
  LinearFilter,
  SRGBColorSpace,
  MirroredRepeatWrapping,
} from "three/src/Three.js";

// One shared set for both actor detail levels, reflections and all rooms.
// All maps are optional. Never turn a slow image into a blank face.
let library;
export function wardrobe() {
  if (library) return library;
  const maps = (library = {
    houseMap: { value: null },
    houseReady: { value: false },
    portraitTransport: { value: null },
    portraitFilm: { value: null },
    filmWeight: { value: 0 },
    transportReady: { value: false },
    complexions: { value: null },
    tailors: { value: null },
    painted: { value: false },
    woven: { value: false },
    captured: { value: null },
    scanned: { value: false },
    actions: { value: null },
    acting: { value: false },
  });
  const load = new TextureLoader();
  // One set for the three rooms. The film is graded in display space.
  const compact = window.matchMedia("(max-width: 800px)").matches;
  load.load("assets/bh/counter" + (compact ? "-small" : "") + ".webp", (t) => {
    t.flipY = false;
    maps.houseMap.value = t;
    maps.houseReady.value = true;
    // A single Cycles pass for five actors. Defer it behind base colour,
    // keep the first pose intact over a failed decode, ease across late IO.
    if (!navigator.connection?.saveData) {
      load.load("assets/bh/portrait-film.webp", (film) => {
        if (film.image.width !== 1968 || film.image.height !== 896) {
          film.dispose();
          return;
        }
        film.flipY = false;
        film.colorSpace = SRGBColorSpace;
        maps.portraitFilm.value = film;
        const start = performance.now();
        function blend(now) {
          const t = Math.max(0, Math.min(1, (now - start) / 210));
          maps.filmWeight.value = t * t * (3 - 2 * t);
          if (t < 1) requestAnimationFrame(blend);
        }
        if (matchMedia("(prefers-reduced-motion: reduce)").matches)
          maps.filmWeight.value = 1;
        else requestAnimationFrame(blend);
      }, undefined, () => { /* Keep the registered pigment. */ });
    }
    // Let colour arrive first. Missing or partial studies retain the
    // analytic response, without compiling a second material variant.
    load.load("assets/bh/portrait-transport.webp", (field) => {
      if (field.image.width !== 672 || field.image.height !== 352) return;
      field.flipY = false;
      maps.portraitTransport.value = field;
      maps.transportReady.value = true;
    }, undefined, () => { /* Optional, including during offline playback. */ });
  });
  load.load("assets/bh/complexions.webp", (t) => {
    t.flipY = false;
    t.colorSpace = SRGBColorSpace;
    maps.complexions.value = t;
    maps.painted.value = true;
  });
  load.load("assets/bh/tailoring.webp", (t) => {
    t.wrapS = t.wrapT = MirroredRepeatWrapping;
    maps.tailors.value = t;
    maps.woven.value = true;
  });
  load.load("assets/bh/relief.webp", (t) => {
    t.flipY = false;
    maps.captured.value = t;
    maps.scanned.value = true;
  });
  load.load("assets/bh/mimic.webp", (t) => {
    t.flipY = false;
    t.minFilter = LinearFilter;
    t.generateMipmaps = false;
    maps.actions.value = t;
    maps.acting.value = true;
  });
  return maps;
}

// Two 12-bit components take the place of vertex dye on the mapped
// region. Decode before interpolation so the low bits never carry.
export const makeup = `
varying vec3 palette;
uniform bool acting;
uniform sampler2D actions;
// ICT corrective on top of the analytic muscle and aperture rig. Each
// byte step is one eighth of a millimetre. Model space +Y is upward.
vec3 response(vec2 uv){
  return (texture2D(actions,uv).rgb*255.-128.)*.000125;
}
vec3 retarget(vec3 q,vec4 speech,vec4 mood){
  if(!acting||q.z<.024||q.y>.05)return vec3(0.);
  vec2 st=.5*clamp((vec2(q.x,-q.y)+vec2(.08,.05))/.16,.008,.992);
  float close=mood.y*(1.-mood.x);
  vec3 a=.209*mood.w*response(st);
  a+=.26*close*response(st+vec2(.5,0.));
  a+=.107*speech.x*(1.-speech.w)*response(st+vec2(0.,.5));
  a+=.155*mood.z*response(st+.5);
  return a*smoothstep(.024,.062,q.z);
}
vec3 patchUV(vec3 rgb,float index){
 vec3 b=floor(rgb*255.+.5);
 vec2 uv=(b.xy*16.+vec2(floor(b.z/16.),mod(b.z,16.)))/4095.;
 return vec3(uv,index);
}`;

export const fittings = `
varying vec3 palette;
uniform sampler2D complexions,tailors;
uniform bool painted,woven;
vec3 faceInk(vec3 q){
 float id=floor(palette.z+.5);
 vec2 cell=vec2(mod(id,3.),floor(id/3.));
 vec2 crop=clamp(palette.xy,.012,.988);
 vec3 natural=mix(vec3(.836,.581,.447),vec3(.952,.721,.578),cell.y);
 if(!painted)return natural;
 // The plates are albedo in sRGB. The surrounding lighting works with
 // the square of the display colour, so enter its domain only once.
 vec3 scan=sqrt(max(vec3(.0001),texture2D(complexions,(cell+crop)/vec2(3.,2.)).rgb));
 // Remove painted eyes and lips under independent eyelids and animated
 // vermilion. Suppress atlas edges below the nape. No view-space slides.
 vec2 p=vec2(abs(q.x),q.y);
 vec2 a=(p-vec2(.031,-.009))*vec2(56.,137.);
 vec2 b=(p-vec2(0.,-.064))*vec2(37.,93.);
 float eye=1.-smoothstep(.54,1.36,dot(a,a));
 vec2 vermilion=(crop-vec2(.714,.524))*vec2(17.,8.3);
 float lip=max(1.-smoothstep(.84,1.74,dot(b,b)),1.-smoothstep(.57,1.27,dot(vermilion,vermilion)));
 float face=smoothstep(-.014,.03,q.z)*(1.-smoothstep(.069,.105,q.y));
 float age=step(1.8,cell.x);
 vec3 tone=scan*mix(vec3(1.04,.943,.906),vec3(1.082,1.034,1.02),age);
 return mix(natural,tone,face*max(0.,.94-.81*eye-.94*lip));
}

vec3 tailoring(vec3 color, vec3 q, vec3 N, vec3 V, vec3 L, vec3 light){
 if(!woven)return color;
 vec2 uv=vec2(q.x+.73*q.z,q.y+.18*q.z)*5.87;
 vec3 cloth=texture2D(tailors,uv).rgb;
 float thread=dot((cloth.rg-.5),L.xy);
 float fresnel=1.-abs(dot(N,V));
 float soft=fresnel*fresnel;
 float ridge=(cloth.b-.56)*.84;
 float nap=.028+.043*soft;
 return color*max(.61,1.+ridge+.75*thread)+light*nap*soft*(.28+max(0.,N.y));
}
${fibres}
vec3 palmLight(vec3 ink,vec3 N,vec3 V,vec3 L,vec3 key,vec3 rim,float grain){
 float l=dot(N,L);
 // Warmer thin edges, a broader diffuse response over the palm and a
 // filtered sheen along the curved pads. Grain is the existing woven mip.
 float grazing=1.-abs(dot(V,N));
 vec3 wrap=clamp((l+vec3(.48,.35,.31))/vec3(1.48,1.35,1.31),0.,1.);
 vec3 light=vec3(.178,.158,.16)+key*wrap+.163*rim*max(0.,dot(N,vec3(-.61,.26,.74)));
 float edge=grazing*grazing;
 float spec=pow(max(0.,dot(N,normalize(V+L))),33.);
 vec3 c=ink*ink*light;
 c+=vec3(.041,.008,.003)*smoothstep(-.54,.45,l)*(1.-smoothstep(.15,.7,l));
 c+=.029*key*spec+.031*rim*edge;
 c+=vec3(.044,.008,.003)*edge*(1.-smoothstep(-.24,.72,l));
 return sqrt(c)*(.938+.092*grain);
}
`;
