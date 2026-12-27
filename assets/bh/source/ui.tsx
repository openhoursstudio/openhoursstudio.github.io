import { createRoot } from "react-dom/client";
import { MenuIcon } from "./lib/morphing-icons";
import { StatusDot } from "./lib/status-dot";
import { EmberEclipse } from "./lib/ember-eclipse";
const menu = document.querySelector(".burger");
const icon = createRoot(menu);
function paint() {
  icon.render(
    <MenuIcon size={28} open={menu.getAttribute("aria-expanded") === "true"} />,
  );
}
paint();
document.addEventListener("navstate", paint);
const dot = document.querySelector(".time .dot");
dot.replaceWith(
  Object.assign(document.createElement("span"), { id: "status" }),
);
createRoot(document.getElementById("status")).render(
  <StatusDot className="dot" />,
);
const eclipse = document.getElementById("eclipse");
const fire = createRoot(eclipse);
let visible = false;
function refresh() {
  fire.render(
    visible && document.body.classList.contains("play") && !document.hidden ? (
      <EmberEclipse
        background="#030c11"
        disc="#030c11"
        size={0.29}
        speed={0.5}
        flames={0.55}
        interactive={!!document.querySelector(".walk")}
      />
    ) : null,
  );
}
new IntersectionObserver(
  ([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  },
  { rootMargin: "510px" },
).observe(eclipse);
document.addEventListener("motion", refresh);
document.addEventListener("visibilitychange", refresh);
const cases = document.getElementById("cases");
if (cases) {
  // On a direct link the browser may resolve #work against the still
  // layout before the walk takes its final scroll height. Only maintain
  // this anchor on first navigation, and stop at the very first gesture.
  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
  const walk = document.querySelector(".walk");
  const work = document.querySelector("#work");
  if (work && walk && location.hash === "#work" && navigation?.type === "navigate") {
    const control = new AbortController();
    const settle = new ResizeObserver(() => {
      if (!control.signal.aborted && location.hash === "#work" &&
          Math.abs(work.getBoundingClientRect().top) > 2)
        work.scrollIntoView({ block: "start", behavior: "instant" });
    });
    const release = () => {
      control.abort();
      settle.disconnect();
    };
    for (const name of ["wheel","touchstart","pointerdown","keydown","hashchange","pagehide"])
      window.addEventListener(name, release, { signal: control.signal, passive: true });
    settle.observe(walk);
    const flight = document.querySelector(".flight");
    if (flight) settle.observe(flight);
    setTimeout(release, 4400);
  }
  const preload = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      preload.disconnect();
      import("./gallery").catch(() => {
        /* The static portfolio links remain usable. */
      });
    },
    { rootMargin: "1400px 0px" },
  );
  preload.observe(document.querySelector(".asagiri") || cases);
}

const street = document.querySelector(".passage");
if (street) {
  import("./ambience");
  import("./handset");
  import("./examples").catch(() => {
    // The static LINE case studies are always reachable.
  });
  let loaded = false,
    nearby = false;
  function anticipate() {
    if (scrollY <= 0 || scrollY > innerHeight) return;
    nearby = true;
    prepare();
  }
  function prepare() {
    if (
      nearby &&
      !loaded &&
      document.body.classList.contains("play") &&
      innerHeight > 660
    ) {
      loaded = true;
      incoming.disconnect();
      window.removeEventListener("scroll", anticipate);
      document.removeEventListener("motion", prepare);
      window.removeEventListener("resize", prepare);
      import("./lanterns")
        .then(({ enterAlley }) => enterAlley(street))
        .catch(() => {
          /* Alley artwork remains even without GL. */
        });
    }
  }
  const incoming = new IntersectionObserver(
    (entries) => {
      nearby =
        entries.some((e) => e.isIntersecting) ||
        document.querySelector(".walk").matches(":target");
      prepare();
    },
    { rootMargin: "320px 0px" },
  );
  if (performance.getEntriesByName("bh:arrival", "mark").length) {
    // Fetch during the entrance. A skip, timeout or an unusually late UI
    // module must not strand the first street render until the next scroll.
    const ready = () => {
      document.dispatchEvent(new Event("bh:foyer"));
      // Overlap the street with the existing umbrella animation. No
      // new startup gate, no second GL context on reduced/short pages.
      if (innerHeight > 660 && window.DecompressionStream && !document.hidden &&
          !location.hash && scrollY <= innerHeight && !navigator.connection?.saveData &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        nearby = true;
        prepare();
      }
    };
    if (innerHeight > 660 && window.DecompressionStream) {
      import("./lanterns")
        .then(({ primeStreet }) => loaded ? undefined : primeStreet(street))
        .then(ready, ready);
      const reveal = () => {
        if (loaded || document.hidden || location.hash || scrollY > innerHeight ||
            matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        nearby = true;
        prepare();
      };
      if (document.documentElement.dataset.dusk) {
        const join = () => {
          document.removeEventListener("bh:prepared", join);
          document.removeEventListener("bh:reveal", join);
          document.removeEventListener("bh:opened", join);
          requestAnimationFrame(reveal);
        };
        document.addEventListener("bh:prepared", join);
        document.addEventListener("bh:reveal", join);
        document.addEventListener("bh:opened", join);
      } else requestAnimationFrame(reveal);
    } else ready();
  }
  incoming.observe(street);
  incoming.observe(document.querySelector(".walk"));
  window.addEventListener("scroll", anticipate, { passive: true });
  document.addEventListener("motion", prepare);
  window.addEventListener("resize", prepare);
}
