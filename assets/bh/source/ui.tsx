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
        interactive={false}
      />
    ) : null,
  );
}
new IntersectionObserver(
  ([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  },
  { rootMargin: "100px" },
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
