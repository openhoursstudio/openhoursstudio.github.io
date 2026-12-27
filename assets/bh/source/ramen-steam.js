import * as T from "three/src/Three.js";

// Follow a plume up from its source in material coordinates. Backtrace
// through a slowly precessing eddy. Its centre drifts with the gas
// instead of spinning in place. The free edge fractures into thinner
// filaments as cool air is entrained; density tends to zero at all borders.
export const vapourField = `
uniform sampler2D fogMap;
vec2 advect(vec2 u) {return texture2D(fogMap,u/256.).rg-.5;}
vec2 eddy(vec2 q,float angle) {
  float spin=angle*exp(-dot(q,q)*2.15);
  float s=sin(spin),c=cos(spin);
  return vec2(c*q.x-s*q.y,s*q.x+c*q.y);
}
float cloud(vec2 uv,float time,float seed){
  float h=uv.y;
  float x=uv.x-.5;
  float lift=time*(.477+.053*sin(seed));
  float wake=h*.89+.24*h*h-lift;
  float roll=smoothstep(.09,.68,h);
  vec2 swing=advect(vec2(wake*3.75,time*.28)+seed);
  x-=h*(.116*sin(7.21*wake+seed)+.233*swing.y);
  vec2 air=vec2(x*5.61,wake*4.41)+seed;
  vec2 jitter=advect(air*.71+vec2(.22*time,0.));
  float wave=.53+.47*sin(2.17*time+seed-3.*h);
  vec2 folded=eddy(jitter+vec2(x*2.08,.177),2.52*roll);
  vec2 curl=advect(air+folded*1.64);
  vec2 shear=advect(air*2.92+1.3*curl+.7*folded);
  float fine=advect(air*6.38+1.6*shear).x;
  float twist=(.064+.164*roll)*(folded.x+.73*curl.x+.31*shear.y+.133*fine);
  float span=.037+.091*roll+.022*wave;
  float primary=(x+twist+.032*sin(8.66*wake+seed))/span;
  float secondary=(x-.71*twist-.089-.03*wave+.05*swing.y)/span;
  float braid=(x+twist*.69+.108+curl.x*.1)/span;
  float gas=.76*exp(-primary*primary*2.4)+.31*exp(-secondary*secondary*1.7)+.26*exp(-braid*braid*3.);
  float broken=.43+.79*curl.y+.32*shear.x+.13*fine;
  gas*=.23+smoothstep(.02,.81,broken);
  gas*=smoothstep(.013,.108,h)*(1.-smoothstep(.16,.982,h));
  return gas*(1.-smoothstep(.373,.5,abs(uv.x-.5)));
}`;

let shared;
export function vapourNoise() {
  if (shared) return shared;
  // Single 128 KiB two-component field shared by all three interiors.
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
  return (shared = map);
}

export function steamPlumes(time, jets, tint, density) {
  const mesh = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      uniforms: {
        time,
        fogMap: { value: vapourNoise() },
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
    uniform vec3 tint;
    uniform float density, time;
    ${vapourField}
    void main(){
      gl_FragColor=vec4(tint,clamp(cloud(st,time,seed)*density,0.,.64));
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
