import { primeStreet as plates } from "./roji";
import { primeWalls } from "./yokocho";
export function primeStreet(stage) {
  primeWalls();
  const ready = plates();
  if (stage && !document.hidden && !location.hash && scrollY <= innerHeight &&
      document.body.classList.contains("play") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    prepareRenderer(stage.querySelector(".paper-lights"));
  }
  return ready;
}
import { encounters } from "./encounters";
import { filmCamera } from "./dolly";
import { shopTaps } from "./taps";
import { secondShift } from "./second-shift";
import { cuts, shot, place, streetTime, last as routeEnd } from "./route";
import { district, lanternSites } from "./yokocho";
import * as T from "three/src/Three.js";
import { inDialogue } from "./performance";
import { primeSurfaces } from "./rain-light";
import { counterEntry } from "./counter-entry";

// Shaded washi under the bamboo coil. Draw the lettering before wrapping the
// shade so the ink curves with the ribs as the camera passes the lantern.
function shade(hero) {
  const c = document.createElement("canvas");
  c.width = hero ? (innerWidth <= 720 ? 1536 : 2048) : 512;
  c.height = (c.width * 5) / 8;
  const g = c.getContext("2d");
  g.scale(c.width / 1536, c.height / 960);
  const warm = g.createLinearGradient(0, 0, 0, 960);
  [
    "#420607",
    "#bd0b0c",
    "#ff3817",
    "#ff5023",
    "#fc2013",
    "#ac0807",
    "#360008",
  ].forEach((col, i) => warm.addColorStop(i / 6, col));
  g.fillStyle = warm;
  g.fillRect(0, 0, 1536, 960);
  const light = g.createRadialGradient(794, 440, 0, 790, 443, 412);
  light.addColorStop(0, "#ffbe59ac");
  light.addColorStop(1, "#ff280000");
  g.fillStyle = light;
  g.fillRect(0, 0, 1536, 960);
  g.fillStyle = "#230907";
  g.textAlign = "center";
  g.textBaseline = "middle";
  if (hero) {
    g.font = "900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif";
    [..."営業中"].forEach((char, i) => {
      g.lineWidth = 3;
      g.strokeStyle = "#250905";
      g.fillText(char, 768, 302 + i * 176);
      g.strokeText(char, 768, 302 + i * 176);
    });
    g.font = "bold 34px Space,sans-serif";
    g.fillText("OPEN  HOURS", 768, 795);
    g.beginPath();
    g.arc(768, 148, 42, 0, Math.PI * 2);
    g.stroke();
    g.fillRect(738, 126, 60, 8);
    g.fillRect(742, 145, 52, 6);
    for (let sign of [-1, 1]) {
      g.save();
      g.translate(768 + sign * 15, 132);
      g.rotate(-sign * 0.12);
      g.fillRect(-4, 0, 8, 39);
      g.restore();
    }
    g.beginPath();
    g.arc(768, 161, 5, 0, Math.PI * 2);
    g.fill();
  } else {
    for (let x = 0; x < 1536; x += 128) {
      g.fillStyle = "#75181360";
      g.fillRect(x, 0, 4, 960);
    }
  }
  // Overlapping strips of washi stop short of the rolled edges.
  for (let i = 0; i < 38; i++) {
    const x = (i * 117.3) % 1536;
    g.fillStyle = "rgba(68,12,4," + (0.022 + 0.021 * Math.cos(i * 7)) + ")";
    g.fillRect(x, 21, 21 + 27 * Math.sin(i), 916);
  }
  for (let y = 0; y < 960; y += 24) {
    g.fillStyle = "#3101087f";
    g.fillRect(0, y, 1536, 3);
    g.fillStyle = "#ffcc8466";
    g.fillRect(0, y + 3, 1536, 1.8);
    g.fillStyle = "#40000026";
    g.fillRect(0, y + 18, 1536, 6);
  }
  let seed = 147;
  // Tile the fibre grain. No canvas readback or per-pixel pass on the
  // 2K illustration. Keep the whole pattern in the same texture upload.
  const tile = document.createElement("canvas");
  tile.width = tile.height = 192;
  const brush = tile.getContext("2d");
  const data = brush.createImageData(192, 192);
  for (let i = 0; i < data.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    data.data[i] = data.data[i + 1] = data.data[i + 2] = seed >>> 24;
    data.data[i + 3] = 255;
  }
  brush.putImageData(data, 0, 0);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = 0.27;
  g.globalCompositeOperation = "soft-light";
  g.fillStyle = g.createPattern(tile, "repeat");
  g.fillRect(0, 0, c.width, c.height);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  if (!hero) return new T.MeshBasicMaterial({ map });
  // Translucent washi lit from the inside. The grazing edge catches the
  // cool exterior light while the paper darkens at both lacquer caps.
  return new T.ShaderMaterial({
    uniforms: { paper: { value: map } },
    vertexShader: `
    varying vec2 st;
    varying vec3 viewNormal,eye;
    void main(){
      st=uv;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      viewNormal=normalMatrix*normal;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,
    fragmentShader: `
    uniform sampler2D paper;
    varying vec2 st;
    varying vec3 viewNormal,eye;
    void main(){
      vec3 wash=texture2D(paper,st).rgb;
      vec3 n=normalize(viewNormal);
      float side=clamp(dot(n,normalize(eye)),0.,1.);
      float rim=pow(1.-side,3.);
      float tension=.32*sin(st.x*135.+st.y*2.7)+.22*sin(st.x*32.+1.2);
      float rib=sin(251.3274*st.y+tension);
      float lip=smoothstep(.0,.109,min(st.y,1.-st.y));
      float backlight=.54+.73*side*side+.067*rib+.033*sin(st.x*115.+11.*st.y);
      // Raised paper absorbs moisture under each bamboo ridge.
      vec2 uv=st*vec2(188.,90.);
      vec2 cell=floor(uv);
      vec2 seed=fract(sin(vec2(dot(cell,vec2(9.43,27.7)),dot(cell,vec2(21.3,9.12))))*7312.);
      vec2 q=fract(uv)-.5+(seed-.5)*.49;
      float wet=step(.82,seed.x)*(1.-smoothstep(.046,.2,length(q)))*(1.-smoothstep(.001,.006,fwidth(st.y)));
      vec3 c=wash*vec3(1.,.79,.65)*backlight*(.26+.74*lip);
      c+=vec3(.074,.36,.44)*rim*max(.0,-n.x)*(.55+.16*rib);
      c+=vec3(.86,.21,.068)*rim*max(.0,n.x);
      c*=1.-.39*wet;
      c+=vec3(.72,.93,1.)*wet*smoothstep(.02,.079,q.y)*(.24+.67*rim);
      c*=.93+.07*smoothstep(.04,.31,side);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
  });
}
function halo() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 3, 64, 64, 64);
  g.addColorStop(0, "#ff5028");
  g.addColorStop(0.4, "#fe161967");
  g.addColorStop(1, "#ed0b0200");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return new T.SpriteMaterial({
    map,
    blending: T.AdditiveBlending,
    opacity: 0.48,
    depthWrite: false,
  });
}
function paper(fine, n = fine ? 120 : 9) {
  const points = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const r =
      0.356 +
      0.235 * Math.pow(Math.sin(Math.PI * t), 0.52) +
      (n === 120 ? 0.0045 * Math.cos(t * 80 * Math.PI) : 0);
    points.push(new T.Vector2(r, 1.68 * (t - 0.5)));
  }
  return new T.LatheGeometry(points, fine ? 40 : 14, -Math.PI);
}
function fittings() {
  // Lacquered caps, brass rings and hanging cord in one revolved mesh.
  return new T.LatheGeometry(
    [
      [0, -0.98],
      [0.085, -0.98],
      [0.085, -0.949],
      [0.32, -0.949],
      [0.332, -0.93],
      [0.332, -0.9],
      [0.374, -0.891],
      [0.38, -0.846],
      [0.36, -0.833],
      [0.32, -0.833],
      [0.32, 0.834],
      [0.37, 0.834],
      [0.38, 0.857],
      [0.38, 0.9],
      [0.337, 0.914],
      [0.337, 0.98],
      [0.32, 0.99],
      [0.023, 0.99],
      [0.023, 1.04],
      [0.021, 1.05],
      [0.021, 2.4],
    ].map(([x, y]) => new T.Vector2(x, y)),
    18,
  );
}
const opening = new WeakMap();
function prepareRenderer(canvas) {
  if (opening.has(canvas)) return opening.get(canvas);
  // Multisampling at lower pixel densities, native pixels at UHD.
  const antialias = innerWidth * innerHeight * devicePixelRatio ** 2 < 3400000;
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 0.06, 68);
  const cold = new T.DirectionalLight(0x71ffff, 4),
    warm = new T.DirectionalLight(0xff9f58, 4.2);
  cold.position.set(-4, 3, -2);
  warm.position.set(3, 5, 3);
  scene.add(cold, warm, new T.AmbientLight(0xffc7a6, 0.5));
  scene.fog = new T.FogExp2(0x081a1e, 0.054);
  const release = primeSurfaces(renderer,camera,scene);
  const view = { scene, renderer, camera, release };
  opening.set(canvas, view);
  return view;
}
export async function enterAlley(stage) {
  const canvas = stage.querySelector(".paper-lights");
  const view = prepareRenderer(canvas);
  if (!view) return;
  opening.delete(canvas);
  const { scene, renderer, camera, release } = view;
  const entry = counterEntry(canvas);
  // A direct jump can arrive at the counter during street compilation.
  // Start its exact shot then. For a normal entrance we can prepare
  // just the guests' angle. The render loop takes over on first paint.
  const early = () => entry(Number(stage.dataset.travel || 0),
    Number(stage.dataset.walk ?? -1), canvas.clientWidth <= 720);
  early();
  if (Number(stage.dataset.travel || 0) <= .24 && !matchMedia("(prefers-reduced-motion: reduce)").matches)
    entry.prime(canvas.clientWidth <= 720);
  stage.addEventListener("travel", early);
  const lacquer = new T.MeshStandardMaterial({
    color: 0x321613,
    roughness: 0.27,
    metalness: 0.4,
  });
  const world = await district(scene, renderer).catch(error => {
    release?.();
    throw error;
  });
  // Don't build the washi texture and both shop batches in one main-thread task.
  await new Promise((resolve) => setTimeout(resolve, 0));
  const fine = paper(true),
    distant = paper(true, 24),
    coarse = paper(false),
    ink = shade(true),
    plain = shade(false),
    glow = halo(),
    caps = fittings();
  const main = new T.Group();
  const aura = new T.Sprite(glow);
  aura.scale.set(3.35, 3.8, 1);
  aura.position.z = -0.12;
  const shadeMesh = new T.Mesh(fine, ink);
  main.add(shadeMesh, new T.Mesh(caps, lacquer), aura);
  const proxy = new T.Mesh(coarse, ink);
  proxy.layers.set(1);
  main.add(proxy);
  scene.add(main);
  const brass = new T.MeshStandardMaterial({
    color: 0xaf6330,
    metalness: 0.63,
    roughness: 0.36,
  });
  const ring = new T.TorusGeometry(0.343, 0.008, 8, 56);
  for (const y of [-0.905, 0.912]) {
    const trim = new T.Mesh(ring, brass);
    trim.rotation.x = Math.PI / 2;
    trim.position.y = y;
    main.add(trim);
  }

  const count = lanternSites.length;
  const shades = new T.InstancedMesh(coarse, plain, count);
  const ends = new T.LatheGeometry(
    [
      [0, -0.96],
      [0.34, -0.96],
      [0.37, -0.81],
      [0.37, 0.81],
      [0.35, 0.96],
      [0.03, 0.96],
      [0.03, 2.54],
    ].map(([x, y]) => new T.Vector2(x, y)),
    10,
  );
  const bases = new T.InstancedMesh(
    ends,
    new T.MeshBasicMaterial({ color: 0x230f0e }),
    count,
  );
  const auras = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({
      map: glow.map,
      blending: T.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.55,
    }),
    count,
  );
  const pose = new T.Object3D();
  // Rotate each fitting and shade as one body about its hanging cord.
  const bounds = new T.Sphere(new T.Vector3(), 1);
  const volume = new T.Frustum(),
    vp = new T.Matrix4();
  function sway(t, prune = false) {
    // The main and reflected lenses see the same row in plan. Keep a
    // generous envelope for the cord, the halo and the reflected foot.
    if (prune) {
      camera.updateMatrixWorld();
      volume.setFromProjectionMatrix(
        vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      );
    }
    let j = 0;
    for (const { i, side: sign, x, y, z, scale } of lanternSites) {
      if (prune) {
        bounds.center.set(x, y, z);
        bounds.radius = scale * 3.3;
        if (!volume.intersectsSphere(bounds)) {
          bounds.center.y = -y;
          if (!volume.intersectsSphere(bounds)) continue;
        }
      }
      pose.position.set(x, y, z);
      pose.scale.setScalar(scale);
      pose.rotation.z =
        0.112 * Math.sin(13 * t + z * 0.51 + sign) +
        0.024 * Math.sin(28 * t + i);
      pose.position.x += 2.54 * scale * Math.sin(pose.rotation.z);
      pose.position.y += 2.54 * scale * (1 - Math.cos(pose.rotation.z));
      pose.updateMatrix();
      shades.setMatrixAt(j, pose.matrix);
      bases.setMatrixAt(j, pose.matrix);
      pose.scale.multiplyScalar(4.4);
      pose.position.z += 0.08;
      pose.updateMatrix();
      auras.setMatrixAt(j, pose.matrix);
      j++;
    }
    for (const group of [shades, bases, auras]) {
      group.frustumCulled = false;
      group.count = j;
      group.instanceMatrix.needsUpdate = true;
    }
  }
  sway(0);
  shades.layers.enable(1);
  scene.add(shades, bases, auras);
  const rain = new T.BufferGeometry(),
    lines = [];
  for (let i = 1; i <= 1150; i++) {
    const x = 2.16 * Math.sin(i * 717),
      y = 5 * ((i * 0.4139) % 1),
      z = 9 - 41 * ((i * 0.618) % 1);
    lines.push(x, y, z, x, y, z);
  }
  // Landing and streak use one phase, velocity and gust. Pack three short
  // rebound arcs and the first expanding ground ring in the same line draw.
  const tracks = lines.length;
  const legs = 12;
  for (let i = 0; i < 1150; i += 4)
    for (let j = 0; j < legs * 2; j++)
      lines.push(lines[i * 6], lines[i * 6 + 1], lines[i * 6 + 2]);
  rain.setAttribute("position", new T.Float32BufferAttribute(lines, 3));
  const streaks = new T.LineSegments(
    rain,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { travel: { value: 0 } },
      vertexShader: `
       varying float alpha;
       uniform float travel;
       void main(){
         float tail=mod(float(gl_VertexID),2.);
         vec3 p=position;
         float seed=fract(position.z*14.);
         float speed=6.4+seed*3.2;
         float gust=.23*sin(travel*1.6+.3*position.z)+.06*sin(4.*travel+seed*6.);
         float phase=mod(travel*speed-position.y,5.);
         float age=phase/speed;
         float breeze=.16+gust;
         vec2 point=position.xz + vec2(.17*sin(1.6*(travel-age)+.31*position.z),0.);
         float weight=1.;
         if(gl_VertexID<${tracks / 3}){
           p.y=max(.018,5.-phase-tail*(.057+.088*seed));
           p.x+=.17*sin(1.6*(travel+ p.y/speed)+.31*position.z)-.23*p.y*breeze;
         }else{
           float segment=mod(floor(float(gl_VertexID-${tracks / 3})*.5),${legs}.);
           bool ring=segment<9.;
           float t=age+tail*.017;
           float angle=6.283185*(seed+(ring?(segment+tail)/9.:segment*.382));
           float range=ring?.003+.315*age:t*(.18+.23*seed);
           p.xz=point+vec2(cos(angle),sin(angle))*range;
           p.y=ring?.012:.012+max(0.,t*(.52+seed*.42-4.905*t));
           weight=ring?.59*(1.-smoothstep(.016,.242,age)):1.56*smoothstep(.012,.026,p.y);
           if(age>.245){gl_Position=vec4(2.,2.,2.,1.);alpha=0.;return;}
           tail=ring?.39:tail*.7;
         }
         vec4 mv=viewMatrix*vec4(p,1.);
         float bright=.28+.64*pow(max(0.,cos(p.z*.86+.15)),5.);
         alpha=weight*bright*smoothstep(.48,2.4,-mv.z)*(1.-smoothstep(3.,16.,-mv.z))*(.41-.34*tail);
         gl_Position=projectionMatrix*mv;
       }`,
      fragmentShader: `
        varying float alpha;
        void main(){gl_FragColor=vec4(.71,.91,1.,alpha);}
       `,
    }),
  );
  scene.add(streaks);
  let width,
    height,
    frame = 0,
    last = -1,
    programsReady = false,
    hasContext = true;
  const smooth = (t) => (
    (t = Math.min(1, Math.max(0, t))),
    t * t * (3 - 2 * t)
  );
  shopTaps(canvas, camera, stage);
  const second = secondShift(renderer, world, camera, canvas, (loaded) => {
    // Late kitchen assets can only enter the current shot through their
    // own door. Do not invalidate the bar's idle timer while they load.
    const x = Number(stage.dataset.walk ?? -1);
    if (loaded !== undefined && (x < 0 || Math.abs(shot(x) - loaded) > 1))
      return;
    if (Number(stage.dataset.travel) > 0.8) {
      last = -1;
      schedule();
    }
  });
  let lastTime = 0,
    pressure = 0,
    limited = false;
  function size(w, h) {
    width = w;
    height = h;
    const compact = w <= 720 || matchMedia("(pointer:coarse)").matches;
    const cinema = !compact && w * devicePixelRatio >= 1920 && !limited;
    const budget = compact
      ? limited
        ? 530000
        : 810000
      : cinema
        ? 3840 * 2160
        : 1460000;
    const ratio =
      Math.min(
        compact ? 1.58 : cinema ? 2 : 1.55,
        devicePixelRatio,
        Math.sqrt(budget / (w * h)),
      ) * (limited ? 0.76 : 1);
    renderer.setDrawingBufferSize(w, h, ratio);
    world.resize(canvas.width, canvas.height, compact || limited);
    canvas.dataset.quality = limited ? "eco" : compact ? "compact" : "full";
  }
  // Active weather, steam and the record share a clock. Never let a timer
  // compete with native scrolling or count towards the frame pressure test.
  let ambientTimer = 0,
    stamp = 0,
    clock = 0,
    traffic = null,
    nextCar = 0;
  let inFrame = false;
  const living = { time: 0, car: 0, power: 0, foot: 0, rail: 0 };
  world.living = living;
  const friends = encounters(canvas, stage, camera, living, main, schedule);
  new IntersectionObserver(([entry]) => {
    inFrame = entry.isIntersecting;
    if (inFrame) {
      stamp = 0;
      schedule();
    } else {
      clearTimeout(ambientTimer);
      friends.off();
    }
  }).observe(canvas);
  function refreshMusic() {
    last = -1;
    schedule();
  }
  document.addEventListener("vinyl-state", refreshMusic);
  document.addEventListener("bh-merchandise", refreshMusic);
  // Never wait for the ambient wake-up to articulate the first syllable.
  // Keep sound-on speech on the display clock, with a lighter cadence
  // on constrained devices. A tap can also arrive between two frames.
  document.addEventListener("bh-encounter", () => {
    if (inFrame && inDialogue() && document.body.dataset.sound === "on") schedule();
  });
  function wakeAfterPose(live, still, w) {
    if (!live || frame) return;
    const talking = inDialogue();
    if (talking && document.body.dataset.sound === "on") {
      if (!limited && w > 720) schedule();
      else ambientTimer = setTimeout(schedule, limited ? 22 : 12);
      return;
    }
    // Silent automatic gestures yield to native scroll. Maintain the
    // quiet period after the last input, then pick up scene-time poses.
    const ms = !still ? 205 : talking ? limited ? 32 : w <= 720 ? 21 : 12
      : limited ? 58 : w <= 720 ? 42 : 33;
    ambientTimer = setTimeout(schedule, ms);
  }
  function draw(now, preparing = false) {
    clearTimeout(ambientTimer);
    frame = 0;
    // Intersection and audio callbacks can arrive while compileAsync is
    // pending. Drawing then can synchronously block the scroll thread.
    if (!programsReady || !hasContext || document.hidden) return;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const progress =
      Number(stage.dataset.travel || 0) || (preparing ? 0.001 : 0);
    if (
      !w ||
      !h ||
      progress === 0 ||
      !document.body.classList.contains("play")
    ) {
      if (!progress) friends.tick(0, -1, 0, 0);
      else friends.off();
      return;
    }
    if (w !== width || h !== height) {
      size(w, h);
      last = -1;
      lastTime = 0;
    }
    const x = Number(stage.dataset.walk ?? -1);
    const i = shot(x),
      still = last === progress;
    const onStreet = x < 0 ? progress < 0.956 : i % 2 === 1,
      atBar = !onStreet && i === 0;
    const live =
      inFrame &&
      x < routeEnd - 0.45 &&
      (onStreet ||
        atBar ||
        i === 2 ||
        i === 4 ||
        i === 6 ||
        i === 8 ||
        i === 10);
    if (still && !live) return;
    // An opaque native insert owns the counter until the lens changes.
    // Always draw moving doors and the first pose behind a dissolve.
    if (!preparing) {
      if (document.getElementById("yoin")?.open) return;
      if (stage.hasAttribute("data-komichi") && stage.hasAttribute("data-insert")) {
        // Keep the next room streaming without rasterising the invisible
        // street and its planar mirror. A reveal invalidates the first pose.
        if (progress > 1.3) second.prepare(x);
        last = -1;
        stamp = 0;
        friends.off();
        return;
      }
      if (still && x >= 0 && document.body.dataset.yoinCover === place[i]) return;
    }
    const secs = stamp ? Math.min(0.22, Math.max(0, (now - stamp) / 1000)) : 0;
    stamp = now;
    clock += secs;
    living.time = clock;
    // Walk once, in real seconds. Only reset behind the opening wipe, so a
    // pause, a reversal or a jump between shops cannot reverse a footstep.
    friends.tick(progress, x, i, live && !preparing ? secs : 0);
    // Start the morning service at the cut hidden inside the record shop.
    if (live && onStreet && !preparing) living.rail += secs;
    if (i === 8) living.rail = 0;
    living.idle = still ? Math.max(0, (now - lastTime) / 1000) : 0;
    if (atBar && live) {
      if (!nextCar) nextCar = clock + 1.6 + Math.random() * 1.1;
      if (clock >= nextCar) {
        const duration = 2.3 + Math.random() * 1.75;
        traffic = {
          start: clock,
          duration,
          direction: Math.random() < 0.72 ? 1 : -1,
        };
        nextCar = clock + duration + 3.1 + Math.random() * 6;
        document.dispatchEvent(
          new CustomEvent("car-pass", { detail: traffic }),
        );
      }
      if (traffic) {
        const u = (clock - traffic.start) / traffic.duration;
        living.direction = traffic.direction;
        living.car = traffic.direction === 1 ? -5.4 + 13.4 * u : 6.4 - 13.4 * u;
        living.power = smooth(u / 0.15) * (1 - smooth((u - 0.77) / 0.23));
      }
    } else {
      living.power = nextCar = 0;
      traffic = null;
    }
    if (canvas.dataset.slider) canvas.dataset.slider = "";
    const dt = now - lastTime;
    if (dt >= 90) pressure = 0;
    if (!still && !limited && dt < 90 && lastTime > 0) {
      pressure = Math.max(0, pressure + (dt > 29 ? 1 : -0.7));
      if (pressure >= 6) {
        limited = true;
        size(w, h);
      }
    }
    last = progress;
    if (!still) lastTime = now;
    const mobile = w <= 720,
      aspect = w / h;
    camera.aspect = aspect;
    entry(progress, x, mobile);
    if (progress > 1.3) second.prepare(x);
    const weatherTime = x >= 0 ? streetTime(x) : progress;
    if (x >= 0 ? shot(x) % 2 : progress < 0.956) {
      // The focus pull on the manhole hides the change to the close mesh.
      // In distant shots retain the same profile and shade the ribs in ink.
      shadeMesh.geometry = x < 0 && progress > 0.532 ? fine : distant;
      main.position.set(1.33, 1.87, -5);
      main.rotation.z = 0.0456 * Math.sin(weatherTime * 10.8 + clock * 0.93);
      if (living.lamp > 0)
        main.rotation.z +=
          0.169 * Math.sin(living.lamp * 6.03) * Math.exp(-1.13 * living.lamp);
      main.position.x += Math.sin(main.rotation.z) * 2.37;
      main.position.y += 2.37 * (1 - Math.cos(main.rotation.z));
      living.lampX = main.position.x;
      main.rotation.y =
        (mobile ? -0.04 : -0.32) +
        0.49 * (1 - smooth(weatherTime / 0.735)) -
        smooth((weatherTime - 0.82) / 0.136) * 0.35;
      streaks.material.uniforms.travel.value = clock * 0.91;
      if (x >= 0) sway(weatherTime + clock * 0.049);
    }
    if (x >= 0) {
      const loaded = second.paint(x, mobile, now, live);
      canvas.classList.toggle("inside", x < cuts[0] && !!loaded);
      canvas.classList.toggle("shop-still", !loaded);
      canvas.classList.add("painted");
      if (live && onStreet) friends.show(x);
      else friends.off();
      // Only a deliberate change of lens needs display-rate updates.
      // Return to the lower ambient cadence after it settles.
      if (live && second.changingLens(i)) schedule();
      else wakeAfterPose(live, still, w);
      return;
    }
    canvas.classList.remove("shop-still");
    const focus = filmCamera(camera, progress, mobile);
    if (onStreet) sway(weatherTime + clock * 0.049, true);
    const indoor = second.firstDoor(progress, mobile, focus);
    canvas.classList.toggle("inside", !!indoor);
    canvas.classList.add("painted");
    if (live && !preparing) friends.show(x);
    else friends.off();
    wakeAfterPose(live && !preparing, still, w);
  }
  function onAmbientFrame(now) {
    frame = 0;
    // Scroll and idle can request the same display frame. The camera gets
    // priority. Keep one wake-up if layout finishes without a pose change.
    if (stage.travelPending) return schedule();
    draw(now);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(onAmbientFrame);
  }
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    friends.off();
    hasContext = false;
    canvas.classList.remove("painted", "inside");
  });
  canvas.addEventListener("webglcontextrestored", () => {
    last = -1;
    hasContext = true;
    schedule();
  });
  // Warm the draw programs while the skyline is on screen.
  camera.position.set(0, 1.41, 9);
  camera.layers.enable(1);
  try {
    await world.warm(camera);
  } finally {
    release?.();
  }
  stage.removeEventListener("travel", early);
  programsReady = true;
  camera.layers.disable(1);
  // Present the warmed street without waiting for any cast or room
  // materials. On serial drivers the first interior still follows it.
  if (!Number(stage.dataset.travel)) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
    draw(performance.now(), true);
    lastTime = 0;
  } else draw(performance.now());
  world
    .prepareBar(camera)
    .then(() => {
      canvas.dataset.bar = "ready";
      last = -1;
      schedule();
    })
    .catch((err) => {
      console.warn(
        "Bar fallback",
        err,
      ); /* Keep the plate on devices without the model decoder. */
    });

  stage.addEventListener("travel", (event) => {
    // thread.render already runs inside requestAnimationFrame. Draw here
    // rather than adding a frame of latency at every threshold.
    if (frame) cancelAnimationFrame(frame);
    draw(event.detail ?? performance.now());
  });
  window.addEventListener("resize", schedule);
  document.addEventListener("visibilitychange", schedule);
  document.addEventListener("motion", () => {
    last = -1;
    schedule();
  });
  schedule();
}
