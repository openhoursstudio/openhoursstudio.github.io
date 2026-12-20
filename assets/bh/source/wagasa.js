import * as T from "three/src/Three.js";
import { fade } from "./route";

// Blender's signed vertex stream is in metres. Only the maple and the
// individual water drops are instanced. All the garment panels share a draw.
async function meshes() {
  const req = await fetch("assets/bh/wagasa.bin");
  if (!req.ok) throw Error("No umbrella");
  const data = new DataView(
    await new Response(
      req.body.pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer(),
  );
  const attr = [[], [], []];
  for (let i = 0; i < data.byteLength; i += 10) {
    const type = data.getUint8(i + 9),
      buf = attr[type < 7 ? 0 : type < 9 ? 1 : 2];
    for (let n = 0; n < 3; n++)
      buf.push(data.getInt16(i + 2 * n, true) / 10000);
    for (let n = 0; n < 3; n++) buf.push(data.getInt8(i + 6 + n) / 125);
    buf.push(type);
  }
  return attr.map((buf) => {
    const geo = new T.BufferGeometry(),
      a = new T.InterleavedBuffer(new Float32Array(buf), 7);
    geo.setAttribute("position", new T.InterleavedBufferAttribute(a, 3, 0));
    geo.setAttribute("normal", new T.InterleavedBufferAttribute(a, 3, 3));
    geo.setAttribute("kind", new T.InterleavedBufferAttribute(a, 1, 6));
    return geo;
  });
}
const uniforms = {
  time: { value: 0 },
  folder: { value: 0 },
  ink: { value: 0 },
};
function silk(reflected = false) {
  return new T.ShaderMaterial({
    uniforms,
    side: T.DoubleSide,
    transparent: reflected,
    forceSinglePass: true,
    defines: reflected ? { REFLECTION: 1 } : {},
    vertexShader: `
 uniform float time,folder,ink;
 attribute float kind;
 varying vec3 P,N;
 varying float k;
 void main(){
   vec3 pos=position;
   P=pos;k=kind;
   float t=time;
   if(k<2.5&&pos.y>1.65){
     float crease=cos(28.*atan(pos.z,pos.x+.00001));
     float fold=folder*length(pos.xz);
     pos.y+=fold*(.12*crease-.66);
     pos.z*=1.-.91*folder;
   }
   if(k>5.5&&k<6.5){
     float f=clamp((-pos.x-.1)*1.6,0.,1.);
     pos.y+=f*(.109*sin(3.2*t+6.*f)+.05*cos(1.7*t-8.*f));
     pos.z+=.116*f*sin(2.6*t+f*8.);
   }
   if(k>2.5&&k<4.5)pos.z+=.024*sin(pos.x*35.+2.7*t)*max(0.,.9-pos.y);
   if(k<6.5){
     pos.x+=.018*pos.y*sin(t*1.41);
     pos.y+=.007*cos(t*2.7)*pos.y;
     if(k>=2.5&&k<6.5)pos.xz*=1.-smoothstep(.48,.62,ink)*.64;
   }
   #ifdef REFLECTION
     pos.x+=.021*sin(pos.y*145.+t*7.)+.013*cos(pos.y*69.-t*3.);
   #endif
   vec3 n=normal;
   #ifdef USE_INSTANCING
     pos=(instanceMatrix*vec4(pos,1.)).xyz;
     // Water contacts the moving ribs, even as the figure shifts weight.
     if(k>8.5){
       pos.x+=.018*1.94*sin(t*1.41);
       pos.y+=.007*cos(t*2.7)*1.94;
     }
     n=mat3(instanceMatrix)*n;
   #endif
   N=normalMatrix*n;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`,
    fragmentShader: `
 varying vec3 P,N; varying float k;
 uniform float time,folder,ink;
 float h(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 void main(){
   vec3 n=normalize(N);
   if(n.z<0.)n=-n;
   float edge=pow(1.-clamp(n.z,0.,1.),2.);
   float key=max(0.,dot(n,normalize(vec3(-.72,.8,.42))));
   float kick=max(0.,dot(n,normalize(vec3(.8,.21,-.3))));
   float fibre=h(floor(P.xy*780.+P.z*450.));
   vec3 red=vec3(.87,.037,.036);
   vec3 col=vec3(.055,.016,.026)+.08*key+.04*fibre;
   if(k<.5){
      float a=atan(P.z,P.x+.00001),r=length(P.xz);
      float silk=.79+.08*cos(a*28.)+.13*cos(a*3.);
      float rings=smoothstep(.002,.003,abs(r-.589)) * smoothstep(.0012,.003,abs(r-.572));
      float warp=sin(a*1118.)*sin(r*1321.);
      col=(red*(.84+.24*key)+.025)*silk*(.89+.14*fibre+.044*warp);
      col+=vec3(.36,.043,.012)*r+.2*edge;
      col+=vec3(.66,.88,1.)*pow(max(0.,dot(n,normalize(vec3(-.23,.76,.62)))),48.);
      vec2 uv=P.xz*112.;
      vec2 cell=floor(uv);
      vec2 q=fract(uv)-.5;
      q+=vec2(.39,.28)*(h(cell+31.)-.5);
      float rad=h(cell)*.21;
      float wet=(1.-smoothstep(rad*.5,rad+.015,length(q)))*step(.36,h(cell));
      // Small beads merge into streaks that collect between the bamboo ribs.
      float panel=fract(a*4.45633841),row=floor(a*4.45633841);
      float flow=fract(r*2.7-time*(.46+.47*h(vec2(row,97.)))+h(vec2(row,73.)));
      float gutter=panel-.5+.071*sin(36.*r+row);
      float d=length(vec2(gutter*r*29.,flow*11.));
      float track=1.-smoothstep(.04,.27,d);
      float run=(1.-smoothstep(.012,.036,abs(gutter)))*smoothstep(.35,1.,flow);
      float water=smoothstep(.15,.55,ink)*smoothstep(.08,.27,r);
      col+=water*((.063+vec3(.22,.32,.52)*step(.03,q.y))*wet+
          vec3(.38,.57,.67)*track+vec3(.11,.087,.07)*run);
      col-=water*vec3(.07,.01,.004)*wet*(1.-step(.03,q.y));
      col=mix(vec3(.91,.59,.22),col,.24+.76*rings);
      col+=.13*folder;
   } else if(k<1.5)col*=.53;
   else if(k<2.5)col=vec3(.64,.34,.12)*(.63+key)+.23*edge;
   else if(k<5.5){
      col=(k>3.5&&k<4.5?vec3(.46,.036,.03):vec3(.033,.043,.062))*(.36+1.23*key+.13*fibre);
      col+=vec3(.07,.31,.4)*kick+vec3(.55,.14,.08)*edge;
   }else if(k<8.5){
      col=mix(vec3(.5,.015,.021),vec3(1.,.165,.032),.27+.54*key+.15*fibre+.1*P.y);
      if(k>7.5)col=vec3(.95,.33,.13);
   }else{
     float glint=pow(max(0.,dot(n,normalize(vec3(-.5,.4,.7)))),22.);
     col=mix(vec3(.32,.058,.031),vec3(.69,.86,.93),.23+edge*.63+.32*key);
     col+=glint+.16*max(0.,-n.y);
   }
   #ifdef REFLECTION
     gl_FragColor=vec4(col*.71,.73*max(.15,1.-P.y*.32)*(.76+.24*sin(gl_FragCoord.y*2.)));
   #else
     gl_FragColor=vec4(col,1.);
   #endif
 }`,
  });
}
const clamp = (x) => Math.min(1, Math.max(0, x));
const rand = (i) => (((Math.sin(i * 717.03) * 7121.92) % 1) + 1) % 1;
function shower(n) {
  const g = new T.BufferGeometry(),
    pts = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < 2; j++)
      pts.push(rand(i + 42), rand(i + 4112), rand(i + 199) + j);
  g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  const rain = new T.LineSegments(
    g,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float time,ink;varying float alpha;
 void main(){
   float d=fract(position.z),tip=floor(position.z);
   float y=fract(position.y-time*(.6+.71*d));
   float x=fract(position.x-time*(.037+.036*d)+.0017*sin(time*2.+4.*y));
   vec2 p=2.*vec2(x,y)-1.+vec2(.003,.036)*tip*(.5+d);
   alpha=(.044+.24*d)*(1.-tip*.95)*(1.-smoothstep(.36,.83,ink));
   gl_Position=vec4(p,d*.87-.42,1.);
 }`,
      fragmentShader: `varying float alpha;void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`,
    }),
  );
  rain.frustumCulled = false;
  return rain;
}
export async function crossing() {
  const el = document.getElementById("weather"),
    hero = el.closest(".hero"),
    city = hero.querySelector(".city"),
    journey = hero.parentElement;
  if (
    !window.DecompressionStream ||
    !el.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    })
  )
    return;
  const [body, maple, bead] = await meshes();
  const renderer = new T.WebGLRenderer({
    canvas: el,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 30000);
  camera.position.z = 12000;
  const rig = new T.Group(),
    pivot = new T.Group(),
    mat = silk();
  const coat = new T.Mesh(body, mat),
    echo = new T.Mesh(body, silk(true));
  coat.position.y = -1.945;
  echo.scale.y = -0.87;
  echo.position.y = -1.945;
  const leaves = new T.InstancedMesh(maple, mat, 20),
    splash = new T.InstancedMesh(bead, mat, 144 + 28),
    tmp = new T.Object3D();
  leaves.frustumCulled = splash.frustumCulled = false;
  pivot.add(coat, splash);
  rig.add(pivot, echo);
  scene.add(rig, leaves, shower(innerWidth < 721 ? 475 : 1150));
  function assign(batch, i) {
    tmp.updateMatrix();
    batch.setMatrixAt(i, tmp.matrix);
  }
  let w,
    h,
    X,
    Y,
    px,
    span,
    top,
    frame = 0,
    last = 0,
    clock = 0,
    seen = true,
    start = 0;
  function resize() {
    w = el.clientWidth;
    h = el.clientHeight;
    const mobile = w <= 720,
      aw = mobile ? 1122 : 1672,
      ah = mobile ? 1402 : 941;
    const factor = Math.max(w / aw, city.offsetHeight / ah);
    const offset = mobile ? 0.5 : w <= 940 ? 0.63 : 0.62;
    px = (mobile ? 57 : 73) * factor;
    X = (w - aw * factor) * offset + factor * (mobile ? 560 : 1231);
    top = city.offsetTop;
    Y =
      top +
      0.5 * (city.offsetHeight - ah * factor) +
      factor * (mobile ? 1003 : 627);
    span = journey.offsetHeight - 0.41 * h;
    city.style.transformOrigin = X + "px " + (Y - top) + "px";
    const ratio = Math.min(
      devicePixelRatio,
      1.85,
      Math.sqrt((mobile ? 890000 : 3500000) / (w * h)),
    );
    renderer.setDrawingBufferSize(w, h, ratio);
    Object.assign(camera, {
      left: -w / 2,
      right: w / 2,
      top: h / 2,
      bottom: -h / 2,
    });
    camera.updateProjectionMatrix();
    wake();
  }
  function paint(now) {
    frame = 0;
    if (!seen || document.hidden || !document.body.classList.contains("play"))
      return;
    const t = span > 40 ? clamp(scrollY / span) : 0;
    const aim = fade(t, 0.012, 0.744),
      spin = fade(t, 0.24, 0.81),
      fold = fade(t, 0.76, 0.995);
    const shift = fade(t, 0.11, 0.63);
    if (now - last < 30 && start === t) {
      wake();
      return;
    }
    const dt = Math.min(0.055, (now - last) / 1000);
    clock += dt;
    last = now;
    start = t;
    uniforms.time.value = clock;
    uniforms.folder.value = fold;
    uniforms.ink.value = t;
    const x = (X - w * 0.5) * (1 - shift),
      y = (h * 0.5 - Y) * (1 - shift);
    rig.position.set(x, y, 0);
    const maxSize = Math.min(w * 0.925, h * 1.25);
    const scale =
      px *
      1.12 *
      Math.pow(maxSize / px, fade(t, 0.012, 0.744)) *
      (1 - fold * 0.971);
    rig.scale.setScalar(scale);
    pivot.rotation.set(
      0.28 + 1.285 * fade(t, 0.17, 0.736) + 0.027 * Math.sin(clock * 1.7),
      0.12 * Math.sin(clock * 0.91) + spin * 3.46,
      0.044 * Math.cos(clock * 1.25) + fold * 0.55,
      "ZXY",
    );
    echo.visible = t < 0.47;
    echo.rotation.y = pivot.rotation.y;
    echo.position.y = -1.945 * Math.cos(pivot.rotation.x) + 0.025;
    city.style.transform =
      "translate3d(" +
      (w * 0.5 - X) * shift +
      "px," +
      (h * 0.5 - Y) * shift +
      "px,0) scale(" +
      Math.min(4.5, Math.pow(maxSize / px, aim)) +
      ")";
    city.style.opacity = String(1 - 0.98 * fade(t, 0.38, 0.76));
    el.style.opacity = String(1 - fade(t, 0.945, 1));
    el.dataset.fold = fold.toFixed(3);
    for (let i = 0; i < 20; i++) {
      const d = rand(i + 67),
        p = (rand(i + 5) + clock * (0.049 + d * 0.059)) % 1;
      const x =
        (rand(i + 36) + 0.18 * Math.sin(p * 4.4 + i * 21) - 0.17 * p + 1) % 1;
      tmp.position.set(
        w * (x - 0.5) * 1.07,
        h * (0.5 - p) * 1.14,
        1200 * d - 180,
      );
      const sz = (w < 721 ? 10 : 17) * (0.41 + 1.1 * d * d);
      tmp.scale.setScalar(sz);
      tmp.rotation.set(
        -1.16 + clock * (0.51 + d),
        Math.cos(p * 29 + i) * 1.07,
        6 * p + i,
      );
      assign(leaves, i);
    }
    leaves.instanceMatrix.needsUpdate = true;
    leaves.visible = t < 0.72;
    // Drops meet the same curved paper profile as wagasa.py, then split
    // into three ballistic sprays and shrink as they fall back to the rim.
    for (let i = 0; i < 48; i++) {
      const a = rand(i + 13) * Math.PI * 2,
        r = Math.sqrt(rand(i + 169)) * 0.985;
      const y =
        0.075 - 0.198 * Math.pow(r, 1.56) - 0.008 * (1 - Math.cos(28 * a)) * r;
      const u = (clock * (1.15 + rand(17 + i) * 0.65) + rand(i + 202)) % 1,
        v = u - 0.46;
      if (
        t < 0.73 &&
        i % 5 === 0 &&
        v >= 0 &&
        v < dt * (1.15 + rand(17 + i) * 0.65)
      )
        document.dispatchEvent(
          new CustomEvent("canopy-hit", { detail: { pan: r * Math.cos(a) } }),
        );
      for (let j = 0; j < 3; j++) {
        const f = i * 3 + j;
        const q = v > 0 ? v : 0;
        const dx = q * (0.23 + 0.46 * rand(f + 8)),
          b = a + 1.82 * j;
        const rise = q * (0.8 + 0.43 * rand(f + 86) - q * 3.9);
        tmp.position.set(
          0.65 * r * Math.cos(a) + Math.cos(b) * dx,
          y + (v < 0 ? -v * 3.05 : rise),
          0.65 * r * Math.sin(a) + Math.sin(b) * dx,
        );
        const size =
          0.0065 *
          (0.74 + 0.68 * rand(f + 138)) *
          (1 - fade(v, 0.09, 0.282)) *
          (v < 0 && j !== 0 ? 0 : 1);
        tmp.scale.set(size, v < 0 ? 4 * size : 1.55 * size, size);
        tmp.rotation.set(0, 0, q * Math.cos(b) * 3);
        assign(splash, f);
      }
    }
    // Each actual rib has its own shedding period and a capillary pause.
    for (let i = 0; i < 28; i++) {
      const a = (i * Math.PI) / 14,
        u = (clock * (0.48 + 0.65 * rand(i + 27)) + rand(i + 35)) % 1;
      const fall = Math.max(0, u - 0.62),
        r = 0.65 + 0.082 * fall;
      const s = 0.008 * fade(u, 0, 0.62) * (1 - fade(u, 0.86, 1));
      tmp.position.set(
        Math.cos(a) * r,
        -0.128 - 3.8 * fall * fall - 1.6 * s,
        Math.sin(a) * r,
      );
      tmp.rotation.set(0, 0, 0);
      tmp.scale.set(s, s * (1.15 + 4 * fall), s);
      assign(splash, 144 + i);
    }
    splash.instanceMatrix.needsUpdate = true;
    splash.visible = t < 0.73;
    if (t < 1) {
      renderer.render(scene, camera);
      wake();
    }
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  const show = () => {
    const active =
      document.body.classList.contains("play") &&
      !renderer.getContext().isContextLost();
    hero.classList.toggle("live-plaza", active);
    if (!active) {
      el.style.opacity = "0";
      city.style.transform = city.style.opacity = "";
    } else wake();
  };
  el.addEventListener("webglcontextlost", show);
  el.addEventListener("webglcontextrestored", show);
  window.addEventListener(
    "scroll",
    () => {
      if (seen) wake();
    },
    { passive: true },
  );
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen) wake();
  }).observe(el);
  document.addEventListener("visibilitychange", wake);
  document.addEventListener("motion", show);
  resize();
  show();
}
