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
  preload.observe(cases);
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
  if (document.documentElement.dataset.dusk === "lit") {
    // Start the first street data while the lantern is on screen. Load
    // GPU resources only after the hero hand-off or an actual scroll.
    const ready = () => document.dispatchEvent(new Event("bh:foyer"));
    if (innerHeight > 660 && window.DecompressionStream) {
      import("./lanterns")
        .then(({ primeStreet }) => loaded ? undefined : primeStreet())
        .then(ready, ready);
      document.addEventListener("bh:opened", () => {
        if (loaded || document.hidden) return;
        nearby = true;
        prepare();
      }, { once: true });
    } else ready();
  }
  incoming.observe(street);
  incoming.observe(document.querySelector(".walk"));
  window.addEventListener("scroll", anticipate, { passive: true });
  document.addEventListener("motion", prepare);
  window.addEventListener("resize", prepare);
}
