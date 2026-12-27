import * as T from "three/src/Three.js";
import { glazing } from "./glazing";
import { wetWindow } from "./street-irradiance";
import { timberScan } from "./timber-scan";
import { fade } from "./route";

// The door and the room plane overlap only inside this unobstructed
// rectangle, in metres. Test the four actual corner rays, including any
// off-centre projection, before culling an entire street render.
export function clearsDoor(camera, side, z, t, ray) {
  if (t < 0.9) return false;
  const eye = camera.position;
  const depth = 2.469 * side - eye.x;
  if (side * depth <= 0 || Math.abs(eye.z - z) > 0.69 ||
      eye.y < 0.32 || eye.y > 2.1) return false;
  camera.updateMatrixWorld();
  for (let i = 0; i < 4; ++i) {
    ray.set(i & 1 ? 1 : -1, i & 2 ? 1 : -1, 0)
      .unproject(camera).sub(eye);
    if (ray.x * side <= 0) return false;
    const scale = depth / ray.x;
    const y = eye.y + scale * ray.y;
    if (Math.abs(eye.z - z + scale * ray.z) > 0.69 ||
        y < 0.32 || y > 2.1) return false;
  }
  return true;
}

// Blender positions in metres, flat normals, finish and signed sliding leaf.
async function woodwork() {
  const res = await fetch("assets/bh/koshi.bin");
  if (!res.ok) throw Error("Door model unavailable");
  const v = new DataView(
    await new Response(
      res.body.pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer(),
  );
  if (!v.byteLength || v.byteLength % 33) throw Error("Incomplete doors");
  const a = [],
    n = [],
    j = [];
  for (let i = 0; i < v.byteLength; i += 11) {
    for (let k = 0; k < 3; k++) {
      a.push(v.getInt16(i + 2 * k, true) / 10000);
      n.push(v.getInt8(i + 6 + k) / 126);
    }
    j.push(v.getInt8(i + 9), v.getInt8(i + 10));
  }
  // Live view through the jamb. Add two triangles to the same submission.
  for (const i of [0, 1, 2, 2, 1, 3]) {
    a.push(i % 2 ? 0.87 : -0.87, i > 1 ? 2.23 : 0.19, -0.034);
    n.push(0, 0, 1);
    j.push(4, 0);
  }
  const g = new T.BufferGeometry();
  for (const [key, data, len] of [
    ["position", a, 3],
    ["normal", n, 3],
    ["rail", j, 2],
  ])
    g.setAttribute(key, new T.Float32BufferAttribute(data, len));
  return g;
}

export async function makeDoor(renderer, grain, world, probe) {
  const mesh = await woodwork();
  const scene = new T.Scene(),
    size = new T.Vector2();
  let view;
  const uniforms = {
    room: { value: null },
    cedar: { value: world.cedar },
    pine: world.pine,
    noise: { value: grain },
    pixels: { value: size },
    slide: { value: 0 },
    rack: { value: 0 },
    blend: { value: 0 },
    tone: { value: new T.Color() },
    stain: { value: new T.Color() },
    paper: { value: new T.Vector4() },
    sun: { value: 0 },
    seconds: { value: 0 },
    lamp: { value: 1.33 },
    rain: { value: 1 },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    side: T.DoubleSide,
    transparent: true,
    forceSinglePass: true,
    vertexShader: `
    attribute vec2 rail;
    uniform float slide;
    varying float finish;
    varying vec3 p,N,eye,street;
    void main(){
      p=position;
      finish=rail.x;
      vec3 pos=p;
      pos.x+=rail.y*.793*slide;
      street=(modelMatrix*vec4(pos,1.)).xyz;
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      N=normalMatrix*normal;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,
    fragmentShader: `
    varying float finish;
    varying vec3 p,N,eye,street;
    uniform sampler2D room,noise,cedar;
    uniform vec2 pixels;
    uniform vec3 tone,stain;
    uniform vec4 paper;
    uniform float slide,blend,sun,seconds,lamp,rain,rack;
    ${wetWindow}
    ${glazing}
    ${timberScan}
    // The grab is an untagged copy of the display framebuffer, including
    // Kaede's authored response. Decode only for linear optical operations.
    vec3 transmitted(vec2 st){
      return sRGBTransferEOTF(texture2D(room,st)).rgb;
    }
    vec3 toPane(vec3 radiance){
      return sRGBTransferOETF(vec4(max(vec3(0.),radiance),1.)).rgb;
    }
    void main(){
      vec2 uv=gl_FragCoord.xy/pixels;
      float lead=pow(1.-slide,1.3);
      // The room camera already tracks the eye. No edge stretching or
      // second zoom on the pane, including the last pixel at the cut.
      vec2 pane=uv;
      vec2 pixelSpan=fwidth(p.xy);
      float edge=smoothstep(.72,.86,abs(p.x));
      vec3 n=normalize(N),v=normalize(eye);
      float rim=pow(max(0.,1.-abs(dot(n,v))),3.);
      vec3 r=reflect(-v,n);
      vec3 c;
      if(finish>3.5){
        // The last unobstructed draw must be identical to omitting the
        // entire door pass, even with a non-integer device pixel ratio.
        if(slide>=1. && rack<=0.){
          gl_FragColor=vec4(texelFetch(room,ivec2(gl_FragCoord.xy),0).rgb,blend);
          return;
        }
        c=transmitted(pane);
        // Rack from the moving cedar to the counter. The shallow blur
        // only runs on the exposed opening, using the existing grab.
        if(rack>0.){
          vec2 d=vec2(rack)/pixels;
          c=.32*c+.17*(transmitted(pane+d)+transmitted(pane-d)+
                 transmitted(pane+vec2(d.x,-d.y))+transmitted(pane+vec2(-d.x,d.y)));
        }
        // Adapt to tungsten on the dark side of the sill. Fade the
        // recessed jamb shadow independently from the leaf's travel.
        float gap=max(.0,.793*slide-abs(p.x));
        float shadow=1.-smoothstep(.0,.105,gap);
        c*=1.-lead*(.16+.065*sun+.22*edge+.16*shadow);
        c+=lead*(.003+.009*shadow)*tone;
        c=toPane(c);
      }else if(finish>2.5){
        float width=max(pixelSpan.x,pixelSpan.y);
        float rib=sin(447.*p.x)*(1.-smoothstep(.003,.011,pixelSpan.x));
        vec3 view=normalize(cameraPosition-street);
        float side=sign(street.x);
        vec2 path=glassPath(view);
        float frost=texture2D(noise,p.xy*vec2(3.1,.81)).r;
        vec4 water=rainOnPane(p.xy,seconds,rain,width);
        float end=min(abs(abs(p.x)-.786),abs(abs(p.x)-.062));
        float joint=min(abs(p.y-1.11),abs(p.y-1.899));
        float cavity=1.-smoothstep(.006,.087,min(end,joint));
        float haze=clamp(.12+.22*frost+.24*cavity-.14*water.w,0.,.65);
        vec3 normal=normalize(vec3(-side,water.y,side*(water.x+.019*rib)));
        float reflectivity=paneReflectance(abs(dot(view,normal)));
        // Two air/glass interfaces, including the internal return.
        float reflected=2.*reflectivity/(1.+reflectivity);
        vec3 ray=reflect(-view,normal);
        // Screen transmission uses the captured room. The outdoor radiance
        // stays in world space, independent of which leaf slides past it.
        // Express refraction in screen heights. Limit the displacement to
        // actual available pixels so glancing views don't smear the border.
        vec2 aspect=vec2(pixels.y/pixels.x,1.);
        vec2 slope=(vec2(rib*.0041,0.)+water.xy*.135+path*vec2(side,1.)*.037)*(.48+lead);
        vec2 scatter=vec2(.0016+.006*haze,.0024)*(.44+lead);
        vec2 available=max(vec2(0.),min(pane,1.-pane)-.5/pixels);
        vec2 travel=min(aspect,available/(abs(slope)+scatter));
        vec2 st=pane+slope*travel,offset=scatter*travel;
        vec3 behind=mix(transmitted(st+offset),transmitted(st-offset),.48);
        vec3 sky=mix(vec3(.021,.071,.115),vec3(.217,.163,.106),sun);
        vec3 image=glassReturn(street,ray,path,haze,reflectivity,lamp,sun);
        // The nearer lantern sits in front of this doorway, not in the
        // opposite facade. Project the same hanger as the Cycles shot.
        // Only the droplet normals travel with the sliding leaf.
        float across=-side*ray.x;
        float distanceToPaper=(paper.w-p.z)/max(.18,across);
        vec2 hit=p.xy+vec2(.793*slide*sign(p.x)+1.58,-1.935)
                     +distanceToPaper*vec2(side*ray.z,ray.y);
        vec2 ellipse=hit*vec2(5.47,3.54);
        float radius=dot(ellipse,ellipse);
        float blur=.17+.79*haze+min(.52,width*32.);
        float lobe=1.-smoothstep(.97-blur,1.03+blur,radius);
        float paperLight=(lobe*.88+.21/(.45+radius))*smoothstep(.16,.42,across);
        image+=paper.rgb*paperLight*(.082+.84*reflected)*(1.-.49*haze);
        // A recessed surface receives a short, soft shadow from the grille.
        float lattice=abs(mod(abs(p.x)-.092+.0415+.009,.083)-.0415);
        float shade=(1.-smoothstep(.006,.016+pixelSpan.x,lattice))
                  *(1.-smoothstep(.012,.035,pixelSpan.x));
        float rimLight=smoothstep(.002,.068,end);
        vec3 clear=behind*vec3(.92,.966,.951)*(1.-reflected)*(1.-.33*haze);
        clear*=1.-.28*shade-.126*(1.-rimLight);
        // glassReturn already integrates its Fresnel response. Preserve
        // warm highlights in the darks without adding two display curves.
        c=clear+sky*(.56*reflected+.086*haze)+image*.60;
        c+=mix(vec3(.042,.083,.101),paper.rgb*.153,min(1.,paperLight))*water.z;
        c*=1.+.026*rib;
        c=toPane(c/(1.+max(vec3(0.),c-.67)*.54));
      }else{
        float x=abs(p.x);
        float rail=min(min(abs(p.y-.28),abs(p.y-.626)),min(abs(p.y-1.11),min(abs(p.y-1.899),abs(p.y-2.154))));
        float post=min(abs(x-.034),abs(x-.815));
        // Alder cross rails and vertical cedar have separate end grain.
        bool along=post>.033 && (rail<.03 || p.y>2.2 || p.y<.24);
        vec2 st=along?p.xy:p.yx;
        float fibre=texture2D(noise,st*vec2(.18,4.36)).r;
        vec4 patina=texture2D(cedar,st*vec2(.49,2.45)+vec2(.117,fibre*.036));
        float varnish=patina.a;
        vec3 key=normalize(vec3(-.57,.84,.63));
        float spec=pow(max(0.,dot(r,key)),mix(36.,13.,patina.b));
        float lip=abs(n.x)+abs(n.y);
        vec3 wood=mix(vec3(.097,.048,.021),vec3(.50,.247,.117),.36*fibre+.64*varnish);
        wood=mix(wood,stain*(.16+.42*fibre+.6*varnish),.68);
        float head=smoothstep(.7,2.03,p.y);
        c=wood*(.38+.46*max(0.,dot(n,key))+.143*head)+.044*rim;
        float warm=1./(1.+dot(street-vec3(lamp,1.87,-5.),street-vec3(lamp,1.87,-5.)));
        c+=wood*warm*vec3(.64,.25,.11);
        if(finish>1.5)c*=.34;
        else if(finish>.5){
          float band=1./(1.+pow(13.*abs(r.y-.067),2.));
          float paten=clamp(.34+.42*patina.g+.13*varnish-.24*patina.b,0.,1.);
          c=vec3(.76,.439,.16)*paten*(.72+.85*lip)+.15*rim;
          c+=vec3(.86,.65,.33)*(.57*band+.077*head)+vec3(.12,.19,.245)*max(0.,r.y);
        }
        c+=vec3(.87,.64,.34)*(spec+.095*lip);
        // Directional reveal shade along the mullions and a small offset
        // contact on the lacquer plate from the raised 32 mm brass pull.
        float recess=1.-smoothstep(.027,.065,p.z);
        float shade=min(smoothstep(.016,.085,rail),smoothstep(.026,.094,post));
        float handle=length(max(vec2(0.),abs(p.xy-vec2(sign(p.x)*.115+.023,1.099))-vec2(.011,.137)));
        c*=1.-.46*recess*(1.-shade);
        c*=1.-.57*(1.-smoothstep(.001,.03,handle))*(1.-smoothstep(.073,.107,p.z));
        c*=.67+.33*smoothstep(.0,.14,2.235-p.y);
        // Feet darken the threshold. Palms wear the lacquer at handle height.
        float grain=patina.r;
        float touch=exp(-19.*(p.y-1.11)*(p.y-1.11));
        float toe=1.-smoothstep(.01,.29,p.y+.094*grain);
        float rubbed=smoothstep(.28,.92,.53*grain+.47*varnish)*touch;
        c*=1.-.48*toe;
        c+=vec3(.18,.091,.027)*rubbed*(.32+.76*lip+.3*spec);
        c+=tone*(.035+.08*smoothstep(1.3,2.1,p.y));
        if(finish<.5)c=carvedPine(c,p.zyx,normalize(vec3(1.,0.,0.)),v.zyx,!along,.74);
      }
      gl_FragColor=vec4(c,blend);
    }`,
  });
  const door = new T.Mesh(mesh, material);
  const ray = new T.Vector3();
  scene.add(door);
  await renderer.compileAsync(scene, probe);
  function cue(slide, z, side, shop) {
    renderer.domElement.dataset.slider = slide.toFixed(3);
    document.dispatchEvent(
      new CustomEvent("slider", { detail: { slide, z, side, shop } }),
    );
  }
  return {
    capture(camera, [side, z, , , shop], t) {
      // Once the opening encloses the entire frustum, the room already
      // fills the framebuffer. Skip its copy, the street, mirror and jamb.
      if (clearsDoor(camera, side, z, t, ray)) {
        cue(1, z, side, shop);
        return false;
      }
      renderer.getDrawingBufferSize(size);
      if (
        !view ||
        view.image.width !== size.x ||
        view.image.height !== size.y
      ) {
        view?.dispose();
        view = new T.FramebufferTexture(size.x, size.y);
        view.magFilter = view.minFilter = T.LinearFilter;
        uniforms.room.value = view;
      }
      renderer.copyFramebufferToTexture(view);
      return true;
    },
    // Start opening at arm's length. At the seam the frustum fits
    // inside the doorway and the grab matches the full frame exactly.
    paint(camera, [side, z, color, stain, shop], t, sun) {
      door.rotation.y = (-side * Math.PI) / 2;
      door.position.set(2.435 * side, 0, z);
      uniforms.tone.value.set(color);
      uniforms.stain.value.set(stain).convertLinearToSRGB();
      const paper = uniforms.paper.value;
      if (shop === "bar" || shop === "hotaru") paper.set(1, .092, .021, .694);
      else if (shop === "bloom") paper.set(1, .43, .34, .871);
      else paper.set(1, .59, .257, .694);
      uniforms.slide.value = fade(t, 0.16, 0.9);
      uniforms.blend.value = fade(t, 0, 0.2);
      const el = renderer.domElement,
        slide = uniforms.slide.value;
      uniforms.rack.value = el.dataset.quality === "eco"
        ? 0
        : Math.min(2.2, size.x * 0.0028, size.y * 0.0028) *
          (1 - fade(t, 0.23, 0.74));
      cue(slide, z, side, shop);
      uniforms.sun.value = sun;
      uniforms.seconds.value = world?.living?.time ?? 0;
      uniforms.rain.value = 1 - (world?.living?.afterRain ?? 0);
      uniforms.lamp.value = world?.living?.lampX ?? 1.33;
      const clear = renderer.autoClear;
      try {
        renderer.autoClear = false;
        renderer.clearDepth();
        renderer.render(scene, camera);
      } finally {
        renderer.autoClear = clear;
      }
    },
  };
}
