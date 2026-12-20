import * as T from "three/src/Three.js";

// A two-panel indigo noren. The same renderer handles both sides of the
// threshold. Once the cloth fills the lens, drop the entire street pass.
function seal(kanji) {
  const c = document.createElement("canvas");
  c.height = c.width = 512;
  const g = c.getContext("2d");
  g.translate(256, 256);
  for (const [r, w] of [
    [225, 5],
    [208, 2],
  ]) {
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.strokeStyle = "#fff3d4";
    g.lineWidth = w;
    g.stroke();
  }
  if (kanji) {
    g.font = 'bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#fff3d4";
    g.fillText(kanji, 0, 9);
    return new T.CanvasTexture(c);
  }
  g.scale(4.63, 4.63);
  g.translate(-32, -29);
  g.fillStyle = "#fff3d4";
  g.fill(
    new Path2D(
      "M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z",
    ),
    "evenodd",
  );
  g.beginPath();
  g.arc(32, 41, 5, 0, Math.PI * 2);
  g.fillStyle = "#ff352e";
  g.fill();
  return new T.CanvasTexture(c);
}

export function threshold(renderer, grain, kanji, tint = [1, 1, 1]) {
  const scene = new T.Scene();
  const uniforms = {
    mark: { value: seal(kanji) },
    tint: { value: new T.Vector3(...tint) },
    grain: { value: grain },
    ratio: { value: 1 },
    t: { value: 0 },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: `
    uniform float t,ratio;
    varying vec2 cloth;
    varying float fold, facing, innerEdge;
    void main(){
      float side=gl_InstanceID==0?-1.:1.;
      float slide=smoothstep(.846,.951,t);
      float open=smoothstep(.966,1.154,t);
      float lift=1.-uv.y;
      float u=uv.x;
      // The top edge is restrained, while the two free hems bend into the room.
      float arc=sin(1.48*lift);
      float wind=sin(4.2*lift+t*14.+side)*arc;
      // A gust runs across both halves, with delayed return at the free edge.
      float gust=sin(28.*(t-.91)-2.3*lift+.37*side)*smoothstep(.85,.96,t);
      float curl=sin(51.*(t-.95)-4.*lift+2.7*u+side);
      wind+=lift*(.94*gust+.26*curl);
      float phase=u*19.+lift*.86+side*.16+wind*.44+open*arc*2.;
      float wave=sin(phase)+.36*sin(phase*1.97+1.55);
      float depth=1.+.013*wave+.024*wind*open+.19*open*arc-.18*open;
      float seam=side*(open*(1.67+.36*arc+wind*.126)-.003);
      float x=side*u*1.45+seam+2.72*(1.-slide)+.054*wind*open;
      float y=(uv.y-.5)*2.65+(.008+.042*open)*wave*lift+.061*wind*open+.15*(1.-slide);
      gl_Position=vec4(x,y,0.,depth);
      cloth=vec2(side*u*1.45*ratio,(uv.y-.5)*2.65);
      fold=wave;facing=cos(phase)+.71*cos(phase*1.97+1.55);
      innerEdge=u*ratio;
    }
  `,
    fragmentShader: `
    uniform sampler2D mark,grain;
    uniform vec3 tint;
    uniform float t,ratio;
    varying vec2 cloth;
    varying float fold,facing,innerEdge;
    void main(){
      vec2 uv=cloth/min(1.,ratio*1.24);
      vec4 crest=texture2D(mark,uv*.86+.5);
      float dye=texture2D(grain,cloth*.66).r;
      float thread=texture2D(grain,cloth*vec2(4.,.48)).r;
      float fleck=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float light=.79-.167*fold+.166*facing;
      float weave=sin(cloth.x*976.)*sin(cloth.y*843.)*.037;
      light+=weave*(1.-smoothstep(.0012,.004,max(fwidth(cloth.x),fwidth(cloth.y))));
      vec3 base=mix(vec3(.029,.086,.124),vec3(.11,.24,.31),dye);
      base*=tint;
      float stitch=(1.-smoothstep(.0008,.0028,abs(innerEdge-.016)));
      vec3 c=mix(base,crest.rgb,crest.a*.91)*(light+.31*(thread-.25))+.055*stitch;
      c*=max(.25,.98-.31*dot(uv*.61,uv*.61));
      c+=vec3(.7,.117,.045)*exp(-innerEdge*14.)*(.22+smoothstep(.935,1.12,t));
      c+=vec3(.31,.065,.028)*pow(max(0.,-.7*facing),3.)*max(0.,.39-cloth.y*.28);
      c+=vec3(.16,.42,.49)*pow(max(0.,.64*facing),4.)*.26;
      gl_FragColor=vec4(c+(fleck-.5)*.043,1.);
    }
  `,
  });
  const geometry = new T.PlaneGeometry(1, 1, 58, 18);
  // Both panels face the lens, the left one has reversed winding.
  mat.side = T.DoubleSide;
  const panels = new T.InstancedMesh(geometry, mat, 2);
  panels.frustumCulled = false;
  scene.add(panels);
  return {
    warm(camera) {
      return renderer.compileAsync(scene, camera);
    },
    paint(camera, t, clear = false) {
      if (t <= 0.846) return;
      uniforms.t.value = t;
      uniforms.ratio.value = camera.aspect;
      renderer.autoClear = clear;
      renderer.render(scene, camera);
      renderer.autoClear = true;
    },
  };
}
