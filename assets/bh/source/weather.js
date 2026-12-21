import * as T from "three/src/Three.js";

// One orthographic depth bake for fixed roofs, awnings, objects and utility
// lines. The mirror and main view share it. Recreate after GL context loss.
export function streetShadows(scene, renderer) {
  const sun = new T.OrthographicCamera(-4, 4, 22, -22, 0.1, 39);
  sun.position.set(-4.3, 19, -3.8);
  sun.up.set(0, 0, -1);
  sun.lookAt(0, 0, -10);
  sun.layers.set(2);
  sun.updateMatrixWorld();
  const depth = new T.DepthTexture(1, 1, T.UnsignedShortType);
  depth.minFilter = depth.magFilter = T.LinearFilter;
  depth.compareFunction = T.LessEqualCompare;
  const buffer = new T.WebGLRenderTarget(1, 1, { depthTexture: depth });
  const occluder = new T.MeshBasicMaterial({
    side: T.DoubleSide,
    colorWrite: false,
  });
  let stale = true;
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    stale = true;
  });
  return {
    uniforms: {
      shadeMap: { value: depth },
      lightVP: {
        value: new T.Matrix4().multiplyMatrices(
          sun.projectionMatrix,
          sun.matrixWorldInverse,
        ),
      },
      lightTexel: { value: new T.Vector2() },
      travel: { value: 0 },
    },
    invalidate() {
      stale = true;
    },
    bake(compact) {
      if (!stale) return;
      const w = compact ? 384 : 704,
        h = compact ? 1536 : 2816;
      buffer.setSize(w, h);
      this.uniforms.lightTexel.value.set(1 / w, 1 / h);
      scene.overrideMaterial = occluder;
      try {
        renderer.setRenderTarget(buffer);
        renderer.render(scene, sun);
        stale = false;
      } finally {
        renderer.setRenderTarget(null);
        scene.overrideMaterial = null;
      }
    },
  };
}

export const shadeFunctions = `
 uniform highp sampler2DShadow shadeMap;
 uniform mat4 lightVP;
 uniform vec2 lightTexel;
 uniform float travel;
 float visibility(vec3 p){
   vec3 q=(lightVP*vec4(p,1.)).xyz*.5+.5;
   q.z-=.00055;
   vec2 r=lightTexel*.8;
   return (texture(shadeMap,q+vec3(r,0.))+
           texture(shadeMap,q-vec3(r,0.))+
           texture(shadeMap,q+vec3(-r.x,r.y,0.))+
           texture(shadeMap,q+vec3(r.x,-r.y,0.)))*.25;
 }
 uniform float lampX;
 vec3 lampCentre(){
   return vec3(lampX,1.87,-5.);
 }
`;

// A repeatable, tileable noise field for drifting steam and wood fibres.
// Mips keep small vents and distant walls from shimmering on touch devices.
export function turbulence() {
  const n = 256,
    field = new Float32Array(n * n);
  let seed = 127;
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);
  for (let cells = 4; cells <= 128; cells *= 2) {
    const grid = Float32Array.from(
      { length: cells * cells },
      () =>
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296 -
        0.5,
    );
    const at = (x, y) => grid[(y % cells) * cells + (x % cells)];
    const strength = Math.pow(4 / cells, 0.74);
    for (let y = 0; y < n; y++) {
      const v = (y * cells) / n,
        b = Math.floor(v),
        t = smooth(v - b);
      for (let x = 0; x < n; x++) {
        const u = (x * cells) / n,
          a = Math.floor(u),
          s = smooth(u - a);
        field[y * n + x] +=
          strength *
          mix(
            mix(at(a, b), at(a + 1, b), s),
            mix(at(a, b + 1), at(a + 1, b + 1), s),
            t,
          );
      }
    }
  }
  const tex = new T.DataTexture(
    Uint8Array.from(field, (v) => Math.min(255, Math.max(0, 128 + v * 174))),
    n,
    n,
    T.RedFormat,
  );
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipMapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function vents(noise, travel) {
  const sites = [
    [-1.85, 0.89, 2.4],
    [1.84, 0.85, -2.62],
    [2.47, 1.735, 0.884, 0.42],
    [2.47, 1.735, -18.282, 0.42],
    [-1.8, 1.05, -6.8],
    [1.67, 0.88, -10.65],
    [-1.64, 0.8, -14],
  ];
  const mat = new T.ShaderMaterial({
    uniforms: { noise: { value: noise }, travel },
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    vertexShader: `
    uniform float travel;
    varying vec2 st;
    varying float side,strength;
    void main(){
      vec4 w=instanceMatrix*vec4(position,1.);
      float scale=instanceMatrix[0].x;
      vec4 mv=viewMatrix*vec4(instanceMatrix[3].xyz,1.);
      side=sign(instanceMatrix[3].x);
      strength=smoothstep(.35,2.4,-mv.z);
      st=uv;
      float breeze=sin(uv.y*3.+travel*12.+w.z);
      mv.x+=scale*(position.x-.43*side*uv.y+.23*breeze*uv.y);
      mv.y+=scale*position.y;
      gl_Position=projectionMatrix*mv;
    }`,
    fragmentShader: `
    varying vec2 st;
    varying float side,strength;
    uniform sampler2D noise;
    uniform float travel;
    void main(){
     vec2 v=st*vec2(.7,.57)-vec2(.085,.61)*travel;
     float curl=texture2D(noise,v).r;
     float trail=texture2D(noise,v*1.94+curl*.34+vec2(.14,-.27)*travel).r;
     float u=(st.x-.5+(curl-.5)*.24*st.y)/(.06+.36*st.y);
     float plume=exp(-u*u*1.7)*smoothstep(0.,.16,st.y)*(1.-smoothstep(.3,1.,st.y));
     float density=plume*strength*smoothstep(.22,.86,trail*.65+curl*.55);
     gl_FragColor=vec4(side>0.?vec3(.99,.52,.32):vec3(.54,.87,1.),density*.196);
    }`,
  });
  const wisps = new T.InstancedMesh(
    new T.PlaneGeometry(1.76, 1.76),
    mat,
    sites.length,
  );
  sites.forEach((v, i) =>
    wisps.setMatrixAt(
      i,
      new T.Matrix4()
        .makeScale(v[3] ?? 1, v[3] ?? 1, 1)
        .setPosition(v[0], v[1], v[2]),
    ),
  );
  return wisps;
}
