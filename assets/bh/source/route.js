// Native scroll distance in stage heights. Cuts occur inside open doors.
export const last = 24.9,
  cuts = [1.94, 3.53, 6.26, 7.91, 10.7, 12.26, 15.06, 16.65, 19.45, 21.28];
export const stops = [0.65, 4.96, 9.34, 13.66, 18.05];
export const place = [
  "bar",
  "lane",
  "hotaru",
  "lane",
  "kaede",
  "lane",
  "bloom",
  "lane",
  "vinyl",
  "lane",
  "kissaten",
];
export const unit = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
export const fade = (x, a, b) => {
  const u = unit(x, a, b);
  return u * u * (3 - 2 * u);
};
export const streetTime = (x) => 0.24 + 0.029 * x;
export const shot = (x) => cuts.reduce((n, edge) => n + (x >= edge), 0);
export const phaseAt = (x, i) => unit(x, cuts[i - 1] ?? 0, cuts[i] ?? last);

// The glass, the Open Hours example and the first shop are one pullback.
// Match d(lens)/d(scroll) at both joins. Previously the shot hit its last
// key before #walk, waited ~0.73 screens, then replayed the same move.
export const barExit = t => 2.13 - .14 * (1 - t) ** 2;
export function barPull(u, screens) {
  const start = (10.245 - .583) / 5.65;
  const left = Math.min(.61, screens / 5.65);
  const right = Math.min(.5, screens * .28 / cuts[0]);
  return start + (barExit(0) - start) * u * u * (3 - 2 * u)
    + u * (1 - u) * (left * (1 - u) - right * u);
}

export function menuTime(t) {
  if (t < 0.145) {
    // Integrate a smooth velocity ramp through the master's bow.
    // The camera arrives at the interactive ticket with zero speed
    // and zero acceleration instead of braking throughout the zoom.
    const u = unit(t, 0, 0.145);
    const edge = Math.min(u, 1 - u);
    const width = 0.28;
    const v = edge / width;
    const s = (v < 1 ? width * v ** 3 * (1 - 0.5 * v) : edge - width / 2) / (1 - width);
    return 0.16 * (u < 0.5 ? s : 1 - s);
  }
  if (t < 0.222) return 0.16;
  if (t < 0.4) {
    // Match unit travel speed where the macro shot takes over.
    const u = unit(t, 0.222, 0.4);
    return 0.16 + u * u * (0.542 - 0.302 * u);
  }
  return t;
}
export function positionInWalk(x, pinned, vendT) {
  const walk = document.querySelector(".walk");
  const label = place[shot(x)];
  const update = (el, amount) => {
    if (!el) return;
    const val = String(+amount.toFixed(3));
    if (el.style.getPropertyValue("--enter") !== val)
      el.style.setProperty("--enter", val);
    const disabled = amount < 0.62;
    if (el.inert !== disabled) el.inert = disabled;
    if (disabled && el.querySelector("dialog[open]"))
      el.querySelector("dialog[open]").close();
    if (el.hidden !== (amount === 0)) el.hidden = amount === 0;
  };
  const vend = document.getElementById("vend");
  update(
    vend,
    pinned ? fade(vendT, 0.205, 0.251) * (1 - fade(vendT, 0.343, 0.387)) : 1,
  );
  update(
    document.querySelector("#menu-slip"),
    pinned ? fade(x, 3.8, 3.92) * (1 - fade(x, 4.14, 4.26)) : 0,
  );
  if (walk.dataset.view !== label) walk.dataset.view = label;
  walk.classList.toggle("running", pinned);
  const at = Math.min(stops.length - 1, Math.ceil(shot(x) / 2));
  if (
    walk.dataset.stop !== String(at) ||
    !walk.querySelector(".walk-route [aria-current]")
  ) {
    walk.dataset.stop = String(at);
    for (const [index, b] of [
      ...walk.querySelectorAll(".walk-route button"),
    ].entries()) {
      if (index === at) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    }
  }
  // Synchronise React inserts after late loading or a restored deep link.
  const parts = walk.querySelectorAll("[data-example]");
  for (const [i, el] of [...parts].entries()) {
    const t = x - stops[i];
    update(el, pinned ? fade(t, -0.91, -0.57) * (1 - fade(t, 0.57, 0.97)) : 1);
  }
  update(
    walk.querySelector(".walk-route"),
    pinned ? fade(x, -0.45, 0.02) * (1 - fade(x, 19.02, 19.36)) : 0,
  );
  const edge = walk.querySelector(".walk-next");
  if (edge) {
    const lane = shot(x);
    if (edge.dataset.at !== String(lane)) edge.dataset.at = lane;
    const t = phaseAt(x, lane);
    update(
      edge,
      pinned && lane % 2 ? fade(t, 0.15, 0.35) * (1 - fade(t, 0.68, 0.85)) : 0,
    );
  }
  for (const [k, v] of [
    ["--sun", fade(x, 6.3, last)],
    ["--outro", fade(x, last - 0.35, last) * 0.5],
  ]) {
    const value = v.toFixed(3);
    if (walk.style.getPropertyValue(k) !== value)
      walk.style.setProperty(k, value);
  }
}
