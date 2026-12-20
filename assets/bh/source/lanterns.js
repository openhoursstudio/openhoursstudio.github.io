import * as T from "three";

// Shaded washi under the bamboo coil. Draw the lettering before wrapping the
// shade so the ink curves with the ribs as the camera passes the lantern.
function shade(hero) {
  const c = document.createElement("canvas");
  c.width = hero ? 2048 : 512;
  c.height = hero ? 1280 : 320;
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
  for (let y = 0; y < 960; y += 24) {
    g.fillStyle = "#3101087f";
    g.fillRect(0, y, 1536, 3);
    g.fillStyle = "#ffcc8466";
    g.fillRect(0, y + 3, 1536, 1.8);
    g.fillStyle = "#40000026";
    g.fillRect(0, y + 18, 1536, 6);
  }
  let seed = 147;
  const data = g.getImageData(0, 0, c.width, c.height);
  for (let i = 0; i < data.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const delta = ((seed >>> 24) - 128) * 0.18;
    for (let k = 0; k < 3; k++) data.data[i + k] += delta;
  }
  g.putImageData(data, 0, 0);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshBasicMaterial({ map });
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
    opacity: 0.66,
    depthWrite: false,
  });
}
function paper(fine) {
  const n = fine ? 200 : 40;
  const points = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const r =
      0.356 +
      0.235 * Math.pow(Math.sin(Math.PI * t), 0.52) +
      0.0045 * Math.cos(t * 80 * Math.PI);
    points.push(new T.Vector2(r, 1.68 * (t - 0.5)));
  }
  return new T.LatheGeometry(points, fine ? 64 : 24, -Math.PI);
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
      [0.013, 1.05],
      [0.013, 20],
    ].map(([x, y]) => new T.Vector2(x, y)),
    32,
  );
}
export function enterAlley(stage) {
  const canvas = stage.querySelector(".paper-lights");
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 0.08, 44);
  const lacquer = new T.MeshStandardMaterial({
    color: 0x321613,
    roughness: 0.27,
    metalness: 0.4,
  });
  const cold = new T.DirectionalLight(0x71ffff, 4),
    warm = new T.DirectionalLight(0xff9f58, 4.2);
  cold.position.set(-4, 3, -2);
  warm.position.set(3, 5, 3);
  scene.add(cold, warm, new T.AmbientLight(0xffc7a6, 0.5));
  scene.fog = new T.FogExp2(0x081a1e, 0.054);
  const fine = paper(true),
    coarse = paper(false),
    ink = shade(true),
    plain = shade(false),
    glow = halo(),
    caps = fittings();
  const lamps = [];
  function lamp(x, y, z, k, hero = false) {
    const rig = new T.Group();
    const aura = new T.Sprite(glow);
    aura.scale.set(3.35, 3.8, 1);
    aura.position.z = -0.12;
    rig.add(
      new T.Mesh(hero ? fine : coarse, hero ? ink : plain),
      new T.Mesh(caps, lacquer),
      aura,
    );
    rig.position.set(x, y, z);
    rig.scale.setScalar(k);
    scene.add(rig);
    lamps.push(rig);
    return rig;
  }
  const main = lamp(0, 0, -5, 1, true);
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
  for (let i = 0; i < 8; i++) {
    const z = 4 - i * 2.9;
    lamp(-2.3 - 0.22 * Math.sin(i), 1.89 + 0.19 * Math.cos(i), z, 0.41);
    if (i !== 3 && i !== 4)
      lamp(2.78, 1.48 - 0.21 * Math.sin(i), z - 0.58, 0.54);
  }
  const rain = new T.BufferGeometry(),
    lines = [];
  for (let i = 1; i <= 360; i++) {
    const x = 6 * Math.sin(i * 717),
      y = 4 * Math.cos(234 * i),
      z = 5 - 18 * ((i * 0.618) % 1);
    lines.push(x, y, z, x + 0.009, y - 0.024 - (i % 10) * 0.012, z);
  }
  rain.setAttribute("position", new T.Float32BufferAttribute(lines, 3));
  const streaks = new T.LineSegments(
    rain,
    new T.LineBasicMaterial({
      color: 0xa9dce6,
      transparent: true,
      opacity: 0.21,
      depthWrite: false,
    }),
  );
  scene.add(streaks);
  let width,
    height,
    frame = 0,
    last = -1,
    hasContext = true;
  const smooth = (t) => (
    (t = Math.min(1, Math.max(0, t))),
    t * t * (3 - 2 * t)
  );
  function draw() {
    frame = 0;
    if (!hasContext || document.hidden) return;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const progress = Number(stage.dataset.travel || 0);
    if (!w || !h || progress === 0 || !document.body.classList.contains("play"))
      return;
    if (w !== width || h !== height) {
      width = w;
      height = h;
      camera.aspect = w / h;
      renderer.setPixelRatio(
        Math.min(1.55, devicePixelRatio, Math.sqrt(2350000 / (w * h))),
      );
      renderer.setSize(w, h, false);
      last = -1;
    }
    if (last === progress) return;
    last = progress;
    const mobile = w <= 720,
      approach = smooth(progress / 0.73),
      depart = smooth((progress - 0.78) / 0.22);
    const rest = mobile ? 6.35 : 4.08,
      depth = rest + 10 * (1 - approach) - depart * (rest - 0.55);
    const lead = Math.sin(approach * Math.PI);
    main.position.set(
      mobile ? 0 : 1.28 * camera.aspect * 0.56,
      mobile ? 1.16 : 0.04,
      -5,
    );
    camera.position.set(
      -0.86 * lead + depart * (mobile ? -0.42 : main.position.x - 0.64),
      -0.48 * lead + depart * 0.25,
      -5 + depth,
    );
    camera.rotation.set(
      0.052 * lead,
      -0.048 * lead,
      0.051 * lead - 0.057 * depart,
    );
    camera.updateProjectionMatrix();
    lamps.forEach((rig, i) => {
      rig.rotation.z = 0.048 * Math.sin(progress * 5.7 + i * 47);
      rig.rotation.y =
        i === 0
          ? -0.3 + 0.65 * (1 - approach) - depart * 0.62
          : 0.19 * Math.cos(i * 13);
    });
    streaks.position.y = 1.3 - progress * 3;
    renderer.render(scene, camera);
    canvas.classList.add("painted");
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    hasContext = false;
    canvas.classList.remove("painted");
  });
  canvas.addEventListener("webglcontextrestored", () => {
    last = -1;
    hasContext = true;
    schedule();
  });
  stage.addEventListener("travel", schedule);
  window.addEventListener("resize", schedule);
  document.addEventListener("visibilitychange", schedule);
  document.addEventListener("motion", () => {
    last = -1;
    schedule();
  });
  schedule();
}
