import * as T from "three/src/Three.js";
import { fade } from "./route";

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

export async function makeDoor(renderer, grain) {
  const mesh = await woodwork();
  const scene = new T.Scene(),
    size = new T.Vector2();
  let view;
  const uniforms = {
    room: { value: null },
    noise: { value: grain },
    pixels: { value: size },
    slide: { value: 0 },
    blend: { value: 0 },
    tone: { value: new T.Color() },
    stain: { value: new T.Color() },
    sun: { value: 0 },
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
    varying vec3 p,N,eye;
    void main(){
      p=position;
      finish=rail.x;
      vec3 pos=p;
      pos.x+=rail.y*.793*slide;
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      N=normalMatrix*normal;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,
    fragmentShader: `
    varying float finish;
    varying vec3 p,N,eye;
    uniform sampler2D room,noise;
    uniform vec2 pixels;
    uniform vec3 tone,stain;
    uniform float slide,blend,sun;
    void main(){
      vec2 uv=gl_FragCoord.xy/pixels;
      float lead=pow(1.-slide,1.3);
      // The room moves outwards as the eye approaches the jamb.
      vec2 pane=(uv-.5)*(1.+.11*lead)+.5;
      vec3 light=texture2D(room,pane).rgb;
      float edge=smoothstep(.72,.86,abs(p.x));
      vec3 n=normalize(N),v=normalize(eye);
      float rim=pow(max(0.,1.-abs(dot(n,v))),3.);
      vec3 r=reflect(-v,n);
      vec3 c;
      if(finish>3.5){
        c=light*(1.-lead*(edge*.36+.19));
        c+=tone*lead*.057;
      }else if(finish>2.5){
        float rib=sin(447.*p.x);
        vec2 st=pane+vec2(.0038*rib,.001)*(.5+lead);
        vec3 behind=texture2D(room,st).rgb;
        float mist=texture2D(noise,p.xy*.88).r;
        vec2 drop=fract(p.xy*vec2(54.,46.))-.5;
        float bead=step(.51,texture2D(noise,floor(p.xy*vec2(54.,46.))*.019).r)*(1.-smoothstep(.085,.118,length(drop)));
        vec3 sky=mix(vec3(.055,.175,.21),vec3(.39,.27,.15),sun);
        float shaft=exp(-19.*abs(r.x+.46+.14*r.y));
        c=mix(behind*.77,sky,.31+.19*mist)+.024*rib+.36*rim+shaft*vec3(.14,.28,.26)+.16*bead;
      }else{
        float fibre=texture2D(noise,p.xy*vec2(3.6,.062)).r;
        float varnish=texture2D(noise,p.xy*vec2(31.,.4)+fibre*.12).r;
        float a=sin(542.*p.x+12.*fibre);
        vec3 key=normalize(vec3(.57,.74,.57));
        float spec=pow(max(0.,dot(r,key)),22.);
        float lip=abs(n.x)+abs(n.y);
        vec3 wood=mix(vec3(.134,.061,.036),vec3(.46,.238,.115),.5*fibre+.44*varnish+.06*a);
        wood=mix(wood,stain*(.43+.58*fibre+.28*varnish),.78);
        c=wood*(.56+.61*max(0.,dot(n,key)))+.06*rim;
        if(finish>1.5)c*=.29;
        else if(finish>.5)c=vec3(.77,.496,.192)*(.37+.39*varnish+.35*lip)+.19*rim;
        c+=vec3(.87,.64,.34)*(spec+.117*lip);
        // Feet darken the threshold. Palms wear the lacquer at handle height.
        float grain=texture2D(noise,p.xy*vec2(14.,.94)).r;
        float touch=exp(-19.*(p.y-1.11)*(p.y-1.11));
        float toe=1.-smoothstep(.01,.29,p.y+.094*grain);
        float rubbed=smoothstep(.28,.92,.53*grain+.47*varnish)*touch;
        c*=1.-.48*toe;
        c+=vec3(.18,.091,.027)*rubbed*(.32+.76*lip+.3*spec);
        c+=tone*(.035+.08*smoothstep(1.3,2.1,p.y));
      }
      gl_FragColor=vec4(c,blend);
    }`,
  });
  const door = new T.Mesh(mesh, material);
  scene.add(door);
  return {
    capture() {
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
    },
    // Start opening at arm's length. At the seam the frustum fits
    // inside the doorway and the grab matches the full frame exactly.
    paint(camera, [side, z, color, stain], t, sun) {
      door.rotation.y = (-side * Math.PI) / 2;
      door.position.set(2.435 * side, 0, z);
      uniforms.tone.value.set(color);
      uniforms.stain.value.set(stain).convertLinearToSRGB();
      uniforms.slide.value = fade(t, 0.16, 0.9);
      uniforms.blend.value = fade(t, 0, 0.2);
      const el = renderer.domElement,
        slide = uniforms.slide.value;
      el.dataset.slider = slide.toFixed(3);
      document.dispatchEvent(
        new CustomEvent("slider", { detail: { slide, z } }),
      );
      uniforms.sun.value = sun;
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.render(scene, camera);
      renderer.autoClear = true;
    },
  };
}
