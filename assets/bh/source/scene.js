import { follow } from "./thread";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const motion = () => document.body.classList.contains("play");
let scene;
function scrub() {
  scene?.revert();
  document
    .querySelector(".flight")
    ?.classList.toggle("night-run", motion() && innerHeight > 660);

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
      .to(".intro", { y: -36, autoAlpha: 0, duration: 0.47 }, 0)
      .to(".instrument", { autoAlpha: 0, duration: 0.4 }, 0.12);
    if (!document.querySelector(".walk"))
      intro.to(".hero .city", { scale: 1.55, duration: 1 }, 0);
    if (document.querySelector(".feature")) {
      gsap.to(".hero", {
        yPercent: 100,
        ease: "none",
        scrollTrigger: {
          trigger: ".journey",
          start: "bottom bottom",
          end: "bottom top",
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
        start: "bottom 63%",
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
      if (!document.querySelector(".walk"))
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
    }
  });
  ScrollTrigger.refresh();
}
scrub();
document.addEventListener("motion", scrub);

follow();
const hero = document.querySelector(".studio .hero");
if (hero && document.querySelector(".walk")) {
  let ready = false;
  const prepare = () => {
    if (motion() && !ready) {
      ready = true;
      const still = () => document.dispatchEvent(new Event("bh:still"));
      import("./wagasa")
        .then((m) => m.crossing())
        .then((canPaint) => { if (!canPaint) still(); })
        .catch(still);
    }
  };
  prepare();
  document.addEventListener("motion", prepare);
  // Native scrolling stays in charge. A new gesture immediately cancels
  // the homeward flight, even when the pointer leaves the link.
  const home = document.querySelector(".foot a:last-child");
  let session;
  const cancel = () => {
    if (session) {
      session.abort();
      session = null;
    }
  };
  home.addEventListener("click", (event) => {
    event.preventDefault();
    cancel();
    const from = scrollY,
      duration = motion()
        ? Math.min(2550, 650 + 335 * Math.log1p(from / innerHeight))
        : 0;
    const task = (session = new AbortController());
    for (const name of ["wheel", "touchstart", "pointerdown", "keydown"])
      window.addEventListener(name, cancel, {
        passive: true,
        signal: task.signal,
      });
    // Cross the GPU-heavy street without teleporting over a doorway
    // when a frame is missed. At 30 Hz or higher the original timing
    // is unchanged. Resume from the same point after a tab switch.
    let elapsed = 0, previous = performance.now();
    function fly(now) {
      if (task.signal.aborted) return;
      const delta = Math.max(0, now - previous);
      previous = now;
      elapsed += Math.min(delta, 35);
      const t = duration ? Math.min(1, elapsed / duration) : 1;
      scrollTo({ top: from * (1 - t) ** 3.65, behavior: "instant" });
      if (t < 1) requestAnimationFrame(fly);
      else {
        cancel();
        history.replaceState(null, "", location.pathname + location.search);
        document.querySelector("header .brand")?.focus({ preventScroll: true });
      }
    }
    requestAnimationFrame(fly);
  });
}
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
