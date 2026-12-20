import { follow } from "./thread";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Vector3 } from "three/src/math/Vector3.js";
import { Euler } from "three/src/math/Euler.js";
gsap.registerPlugin(ScrollTrigger);
const canvas = document.querySelector("#weather"),
  ctx = canvas.getContext("2d");
let w,
  h,
  vis = false,
  frame = 0,
  last = 0,
  scene;
const motion = () => document.body.classList.contains("play");
const drops = Array.from({ length: 115 }, () => ({
  x: Math.random(),
  y: Math.random(),
  z: Math.random(),
}));
const leaves = Array.from({ length: 12 }, (_, i) => ({
  x: Math.random(),
  y: i / 12,
  z: Math.random(),
  a: i * 1.14,
}));
const points = [
  [-0.1, 1.3],
  [0, 0.43],
  [-0.65, 0.67],
  [-0.44, 0.32],
  [-1, 0.1],
  [-0.48, -0.04],
  [-0.88, -0.65],
  [-0.24, -0.32],
  [0.03, -1.2],
  [0.25, -0.28],
  [0.82, -0.72],
  [0.58, -0.06],
  [1, 0.06],
  [0.46, 0.26],
  [0.6, 0.57],
  [0.06, 0.4],
].map(([x, y]) => new Vector3(x, y, 0.23 * Math.abs(x)));
const angle = new Euler(),
  v = new Vector3();
function resize() {
  let scale = Math.min(1.6, devicePixelRatio);
  w = canvas.clientWidth;
  h = canvas.clientHeight;
  canvas.width = w * scale;
  canvas.height = h * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}
new ResizeObserver(resize).observe(canvas);
function paint(t) {
  frame = requestAnimationFrame(paint);
  if (t - last < 29) return;
  const dt = Math.min(0.06, (t - last) / 1000);
  last = t;
  ctx.clearRect(0, 0, w, h);
  for (const p of drops) {
    p.y = (p.y + dt * (0.4 + p.z)) % 1;
    p.x = (p.x + 1 - dt * 0.032) % 1;
    const x = p.x * w,
      y = p.y * h;
    ctx.strokeStyle = "rgba(194,242,255," + (0.055 + 0.15 * p.z) + ")";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 1, y + 7 + 17 * p.z);
    ctx.stroke();
  }
  for (const p of leaves) {
    p.a += dt * (0.8 + p.z);
    p.y = (p.y + dt * (0.035 + p.z * 0.041)) % 1;
    p.x = (p.x + 1 - dt * 0.028) % 1;
    let x = (0.42 + 0.59 * p.x) * w + 30 * Math.cos(p.a),
      y = p.y * (h + 120) - 60,
      scale = (4 + 10 * p.z) * (w < 700 ? 0.65 : 1);
    angle.set(Math.sin(p.a) * 1.3, p.a * 1.3, p.a);
    ctx.fillStyle = "rgba(255,29,44," + (0.4 + 0.5 * p.z) + ")";
    ctx.beginPath();
    for (const point of points) {
      v.copy(point).applyEuler(angle);
      let r = (scale * 6) / (6 - v.z);
      ctx.lineTo(x + r * v.x, y + r * v.y);
    }
    ctx.closePath();
    ctx.fill();
  }
}
function weather() {
  cancelAnimationFrame(frame);
  if (vis && motion() && !document.hidden) frame = requestAnimationFrame(paint);
  else ctx.clearRect(0, 0, w, h);
}
new IntersectionObserver(([entry]) => {
  vis = entry.isIntersecting;
  weather();
}).observe(canvas);
document.addEventListener("visibilitychange", weather);
function scrub() {
  scene?.revert();
  document
    .querySelector(".flight")
    ?.classList.toggle("night-run", motion() && innerHeight > 660);
  weather();
  if (!motion()) return;
  scene = gsap.context(() => {
    const intro = gsap.timeline({
      scrollTrigger: {
        trigger: ".journey",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
      },
    });
    intro
      .to(".down", { "--turn": "320deg", duration: 1, ease: "none" }, 0)
      .to(".intro", { y: -53, autoAlpha: 0, duration: 0.65 }, 0)
      .to(".hero .city", { scale: 1.63, duration: 1, ease: "power2.in" }, 0)
      .to(".hero .city", { opacity: 0.76, duration: 0.35 }, 0.65)
      .to("#weather", { opacity: 0, duration: 0.3 }, 0.7);
    // Keep the gate in frame while the skyline rises through its opening.
    if (document.querySelector(".feature")) {
      gsap.to(".hero", {
        yPercent: 79,
        ease: "none",
        scrollTrigger: {
          trigger: ".journey",
          start: "bottom bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".instrument", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".journey",
          start: "bottom bottom",
          end: "bottom 81%",
          scrub: true,
        },
      });
      gsap.to(".room-track", {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: "#work",
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });
    }
    gsap.to(".hero", {
      opacity: 0,
      scrollTrigger: {
        trigger: ".journey",
        start: "bottom 90%",
        end: "bottom 12%",
        scrub: true,
      },
    });
    if (document.querySelector(".feature")) {
      const clouds = gsap.timeline({
        scrollTrigger: {
          trigger: ".flight",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      clouds.fromTo(
        ".horizon",
        { scale: 1.16, yPercent: 4 },
        { scale: 1, yPercent: -4, ease: "none", duration: 1 },
      );
      const story = gsap.timeline({
        onUpdate: () => document.dispatchEvent(new Event("orderpose")),
        scrollTrigger: {
          trigger: ".feature",
          start: "top 70%",
          end: "bottom bottom",
          scrub: 0.16,
        },
      });
      story
        .from(".phone", {
          rotateY: -50,
          rotateX: 14,
          z: -360,
          y: 120,
          opacity: 0,
          duration: 1,
        })
        .to(".phone", { rotateY: 11, z: 12, duration: 0.65 })
        .from(".send", { opacity: 0, y: 8, duration: 0.25 }, 1)
        .from(
          ".receipt",
          { opacity: 0, x: 75, rotateY: 30, z: -160, duration: 0.58 },
          1.26,
        )
        .from(".receipt em", { opacity: 0, duration: 0.4 }, 1.76);
      gsap.from(".opening", {
        y: 40,
        opacity: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".opening",
          start: "top 97%",
          end: "top 67%",
          scrub: true,
        },
      });
      gsap.from("#days ol", {
        y: 32,
        opacity: 0.35,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#days ol",
          start: "top bottom",
          end: "top 73%",
          scrub: true,
        },
      });
      gsap.from(".shelf", {
        y: 34,
        opacity: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".shelf",
          start: "top bottom",
          end: "top 72%",
          scrub: true,
        },
      });
      gsap.from(".pair", {
        y: 50,
        opacity: 0.08,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".pair",
          start: "top 100%",
          end: "top 62%",
          scrub: true,
        },
      });
      gsap.from("footer > h2", {
        opacity: 0.28,
        y: 25,
        duration: 1,
        scrollTrigger: {
          trigger: "footer",
          start: "top 88%",
          end: "top 72%",
          scrub: true,
        },
      });
      gsap.from("#eclipse", {
        scale: 0.64,
        scrollTrigger: {
          trigger: "footer",
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        },
      });
    }
  });
  ScrollTrigger.refresh();
}
scrub();
document.addEventListener("motion", scrub);

follow();
const hero = document.querySelector(".studio .hero");
if (hero) {
  const reset = () => {
    hero.style.removeProperty("--mx");
    hero.style.removeProperty("--my");
  };
  hero.addEventListener("pointermove", (e) => {
    if (!motion() || e.pointerType !== "mouse" || scrollY > 10) return;
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5) * 8 + "px");
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5) * 5 + "px");
  });
  hero.addEventListener("pointerleave", reset);
  document.addEventListener("motion", reset);
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  document.addEventListener("langchange", () =>
    requestAnimationFrame(() => ScrollTrigger.refresh()),
  );
}
