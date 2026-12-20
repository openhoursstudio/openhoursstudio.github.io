import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const material = (color, metalness = 0.1, roughness = 0.32) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });
const brass = material(0xd0a261, 0.86, 0.27),
  red = material(0xab2516, 0.28, 0.24),
  black = material(0x291716, 0.32, 0.23);
function add(parent, geo, mat, x = 0, y = 0, z = 0) {
  const mesh = new T.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
function box(g, mat, x, y, z, w, h, d, r = 0.05) {
  return add(g, new RoundedBoxGeometry(w, h, d, 3, r), mat, x, y, z);
}
function seal() {
  const g = new T.Group();
  box(g, red, 0, 0, 0, 2.4, 2.4, 0.74, 0.15);
  box(g, brass, 0, 0, 0.354, 2.31, 2.31, 0.07, 0.07);
  box(g, red, 0, 0, 0.395, 2.25, 2.25, 0.075, 0.05);
  const path = new SVGLoader().parse(
    '<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M17 16H43Q59 16 59 32V44H70V16H83V84H70V56H59V68Q59 84 43 84H17ZM30 28V44H46V34Q46 28 40 28ZM30 56V72H40Q46 72 46 66V56Z"/></svg>',
  ).paths[0];
  const face = add(
    g,
    new T.ExtrudeGeometry(path.toShapes(), {
      depth: 3,
      bevelThickness: 0.45,
      bevelSize: 0.5,
      bevelSegments: 3,
    }),
    material(0xffe6b6, 0.43, 0.33),
    -1.11,
    1.11,
    0.436,
  );
  face.scale.set(0.0222, -0.0222, 0.0222);
  const profile = [
    [0, 0],
    [1, 0],
    [1, 0.12],
    [0.95, 0.18],
    [0.79, 0.23],
    [0.68, 0.37],
    [0.61, 0.62],
    [0.57, 0.96],
    [0.61, 1.25],
    [0.72, 1.51],
    [0.81, 1.75],
    [0.85, 1.96],
    [0.83, 2.18],
    [0.73, 2.36],
    [0.54, 2.52],
    [0.3, 2.61],
    [0, 2.66],
  ];
  const shell = add(
    g,
    new T.LatheGeometry(
      profile.map(([r, y]) => new T.Vector2(r, y)),
      96,
    ),
    black,
    0,
    0,
    -0.36,
  );
  shell.rotation.x = -Math.PI / 2;
  for (const [z, r, d] of [
    [-0.42, 1, 0.04],
    [-0.58, 0.85, 0.025],
    [-0.99, 0.61, 0.03],
    [-1.09, 0.6, 0.015],
    [-2.35, 0.85, 0.023],
    [-2.44, 0.85, 0.012],
  ])
    add(g, new T.TorusGeometry(r, d, 12, 80), brass, 0, 0, z);
  const silk = material(0xb32212, 0.08, 0.56);
  const rope = new T.CatmullRomCurve3(
    [
      [0, 0.77, -2.36],
      [0.3, 1, -2.65],
      [1.14, 0.91, -2.79],
      [1.63, 0.37, -2.49],
      [1.44, -0.58, -2.1],
      [0.96, -1, -1.92],
      [0.78, -1.48, -1.97],
    ].map((p) => new T.Vector3(...p)),
  );
  add(g, new T.TubeGeometry(rope, 64, 0.048, 10), silk);
  add(
    g,
    new T.CylinderGeometry(0.11, 0.13, 0.28, 32),
    brass,
    0.78,
    -1.56,
    -1.97,
  );
  for (let i = 0; i < 32; i++) {
    const a = (2 * Math.PI * i) / 32;
    const points = [0, 0.3, 0.7, 1].map(
      (t) =>
        new T.Vector3(
          0.78 + Math.cos(a) * (0.09 + t * 0.13) - t * t * 0.36,
          -1.65 - t * (1.12 + 0.05 * Math.sin(7 * a)),
          -1.97 + Math.sin(a) * (0.09 + 0.08 * t) + t * 0.16,
        ),
    );
    add(
      g,
      new T.TubeGeometry(new T.CatmullRomCurve3(points), 12, 0.028, 5),
      silk,
    );
  }
  g.position.z = 1.1;
  return g;
}
function crate() {
  const g = new T.Group(),
    wood = material(0xc89758, 0.04, 0.65),
    glass = material(0x492310, 0.24, 0.18),
    paper = material(0xffeac3);
  for (let i = -1; i <= 1; i++)
    for (let j of [-0.5, 0.5]) {
      const x = i * 0.89,
        z = j * 0.91;
      add(
        g,
        new T.LatheGeometry(
          [
            [0.34, 0],
            [0.345, 1.21],
            [0.33, 1.32],
            [0.26, 1.41],
            [0.155, 1.57],
            [0.125, 2.03],
          ].map((p) => new T.Vector2(...p)),
          36,
        ),
        glass,
        x,
        -1,
        z,
      );
      add(
        g,
        new T.CylinderGeometry(0.157, 0.157, 0.105, 32),
        brass,
        x,
        1.05,
        z,
      );
      add(g, new T.CylinderGeometry(0.35, 0.35, 0.57, 32), paper, x, 0.01, z);
      add(g, new T.CylinderGeometry(0.134, 0.134, 0.18, 32), red, x, 0.85, z);
    }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      box(g, wood, 0, i * 0.38 - 0.93, 1 * s, 2.96, 0.34, 0.11, 0.015);
      box(g, wood, 1.425 * s, i * 0.38 - 0.93, 0, 0.11, 0.34, 1.9, 0.015);
    }
    for (const z of [-1, 1])
      box(g, wood, s * 1.29, -0.54, z * 1.08, 0.21, 1.18, 0.083, 0.01);
  }
  box(g, red, 0, -0.55, 1.07, 0.62, 0.62, 0.03);
  return g;
}
function mount(host) {
  const isBox = host.dataset.model === "case";
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-2.8, 2.8, 2.8, -2.8, 0.01, 50);
  camera.position.z = 10;
  const pmrem = new T.PMREMGenerator(renderer),
    room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.05).texture;
  room.dispose();
  pmrem.dispose();
  const key = new T.DirectionalLight(0xfff1e0, 2.15);
  key.position.set(-4, 7, 5);
  scene.add(key);
  const pivot = new T.Group();
  scene.add(pivot);
  pivot.add(isBox ? crate() : seal());
  const draw = () => renderer.render(scene, camera);
  const pose = (progress) => {
    const t = isBox ? progress : Math.min(1, progress * 1.35);
    if (isBox) {
      pivot.rotation.set(0.39, 0.55 - t * 0.98, -0.055);
      pivot.scale.setScalar(1.37);
    } else {
      pivot.rotation.set(
        0.57 - t * 0.57,
        -0.84 + t * 0.84,
        -0.29 + t * 0.29,
        "YXZ",
      );
      pivot.scale.setScalar(1.04 - 0.37 * t);
      pivot.position.set(-0.37 + 0.37 * t, 0.18 - 0.18 * t, 0);
    }
    draw();
  };
  function resize() {
    const w = Math.min(
      1440,
      Math.round(host.clientWidth * Math.min(devicePixelRatio, 2)),
    );
    renderer.setSize(w, w, false);
    draw();
  }
  resize();
  pose(0);
  host.append(renderer.domElement);
  new ResizeObserver(resize).observe(host);
  const stage = host.closest("section");
  const feature = stage.classList.contains("feature");
  ScrollTrigger.create({
    trigger: stage,
    start: feature ? "top bottom" : "top top",
    end: feature ? "bottom top" : "bottom bottom",
    onUpdate: (self) => pose(self.progress),
  });
  if (!isBox) {
    const target = document.querySelector(".work .label img");
    const art = host.parentElement;
    const hint = stage.querySelector(".down");
    gsap.to(hint, {
      autoAlpha: 0,
      scrollTrigger: {
        trigger: stage,
        start: "top top",
        end: "+=130",
        scrub: true,
      },
    });
    gsap.fromTo(
      target,
      { opacity: 0 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "bottom 40.6%",
          end: "bottom 34%",
          scrub: true,
        },
      },
    );
    stage.style.overflow = "visible";
    stage.querySelector(".hero").style.overflow = "visible";
    const distance = (axis) => {
      const a = art.getBoundingClientRect(),
        b = target.getBoundingClientRect();
      return axis === "x"
        ? b.left + b.width / 2 - a.left - a.width / 2
        : b.top +
            b.height / 2 -
            stage.getBoundingClientRect().bottom +
            stage.querySelector(".hero").getBoundingClientRect().bottom -
            a.top -
            a.height / 2;
    };
    gsap.to(host, {
      x: () => distance("x"),
      y: () => distance("y"),
      scale: () => 34 / (art.offsetWidth * 0.288),
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: stage,
        start: "bottom 100%",
        end: "bottom 34%",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          host.style.opacity = String(
            1 - Math.max(0, self.progress - 0.9) * 10,
          );
        },
      },
    });
  }
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const el of document.querySelectorAll("[data-model]")) {
    try {
      mount(el);
    } catch {
      el.querySelector("canvas")?.remove();
    }
  }
}
