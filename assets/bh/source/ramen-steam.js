import * as T from "three/src/Three.js";

// A wisp starts at the liquid. Advect its density through a slow lateral
// eddy and a shorter shear field, then lose contrast as room air mixes in.
export function steamPlumes(time, jets, tint, density) {
  const noise = new Uint8Array(256 * 256 * 2);
  let seed = 437302;
  for (let i = 0; i < noise.length; i++) {
    seed = Math.imul(seed, 1664525) + 1013904223;
    noise[i] = seed >>> 24;
  }
  const map = new T.DataTexture(noise, 256, 256, T.RGFormat);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  const mesh = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      uniforms: {
        time,
        fogMap: { value: map },
        tint: { value: new T.Vector3(...tint) },
        density: { value: density },
      },
      depthWrite: false,
      transparent: true,
      vertexShader: `
    varying vec2 st;
    varying float seed;
    void main(){
      st=uv;
      seed=11.317*float(gl_InstanceID)+.47;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,
      fragmentShader: `
    varying vec2 st;
    varying float seed;
    uniform sampler2D fogMap;
    uniform vec3 tint;
    uniform float density, time;
    vec2 flow(vec2 u) {return texture2D(fogMap,(u+seed)/256.).rg-.5;}
    void main(){
      float h=st.y;
      float dt=time*(.395+.044*cos(seed));
      float puff=h-dt;
      float x=st.x-.5;
      float layer=smoothstep(.04,.77,h);
      vec2 stream=flow(vec2(puff*2.7,time*.27));
      // Individual curls open up on the ascent, avoiding straight parallel stripes.
      x-=(.013+h*.126)*sin(puff*8.6+seed*.5+dt*1.63);
      x-=h*.23*stream.r;
      vec2 uv=vec2(4.3*x,4.8*puff);
      vec2 coarse=flow(uv+vec2(time*.23,0.));
      vec2 fine=flow(uv*2.67+1.23*coarse);
      float micro=flow(uv*6.37+1.27*fine).x;
      float curl=(coarse.x+.47*fine.x+.19*micro)*(.041+.229*h);
      float widen=.032+.21*layer;
      float col=(x+curl)/widen;
      float core=exp(-col*col*1.56);
      float wisp=exp(-pow(abs((x-curl*.54+.041*stream.y)/widen),2.)*.79);
      float air=.5+coarse.y+.34*fine.y+.135*micro;
      float vapor=.58*core+.28*wisp;
      vapor*=.32+smoothstep(.06,.91,air);
      vapor*=smoothstep(.02,.158,h)*(1.-smoothstep(.19,.984,h));
      vapor*=1.-smoothstep(.37,.5,abs(st.x-.5));
      gl_FragColor=vec4(tint,clamp(vapor*density,0.,.64));
    }`,
    }),
    jets.length,
  );
  jets.forEach(([x, y, z, w, h], i) =>
    mesh.setMatrixAt(
      i,
      new T.Matrix4().makeScale(w, h, 1).setPosition(x, y + h / 2, z),
    ),
  );
  return mesh;
}
