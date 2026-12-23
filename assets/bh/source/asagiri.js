// The last screen opens onto two hours of a Japanese shop's day. Native
// scrolling also runs backwards. Without motion the two buttons switch shots.
export function morningReel(strip) {
  const panel = strip.querySelector(".asagiri-stage");
  const shots = [...strip.querySelectorAll(".asagiri-shot")];
  const cards = shots.map((s) => s.querySelector(".asagiri-copy"));
  const images = shots.map((s) => s.querySelector(".asagiri-image"));
  const index = strip.querySelector(".asagiri-index");
  const steps = [...index.querySelectorAll("button")];
  const hand = strip.querySelector("svg g");
  const dial = strip.querySelector(".asagiri-clock span");
  const progress = index.querySelector("i");
  // The coffee photograph rises behind one curved horizon. Counter-translate
  // its inner wrapper to hold the pour still as the sun passes through it.
  const day = document.createElement("div");
  day.className = "asagiri-dawn";
  shots[1].before(day);
  day.append(shots[1]);
  const rim = document.createElement("div");
  rim.className = "asagiri-rim";
  rim.ariaHidden = "true";
  day.after(rim);
  let active = -1,
    mark = -1,
    minute = -1,
    waiting = 0,
    visible = false;
  const smooth = (t) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * (3 - 2 * x);
  };
  const time = (n) => String(n).padStart(2, "0");
  function paint(value) {
    if (value === mark) return;
    mark = value;
    const slot = Number(value >= 0.5);
    if (slot !== active) {
      shots.forEach((s, i) => {
        s.inert = i !== slot;
        steps[i].setAttribute("aria-pressed", String(i === slot));
      });
      active = slot;
    }
    const phase = smooth((value - 0.11) / 0.78);
    const minutes = Math.round(420 * phase);
    if (minutes !== minute) {
      minute = minutes;
      dial.textContent =
        time(Math.floor(minutes / 60)) + ":" + time(minutes % 60);
    }
    hand.style.transform = "rotate(" + 210 * phase + "deg)";
    progress.style.transform = "scaleX(" + Math.max(0.025, phase) + ")";
    // Only opacity and transform are scrubbed. The outgoing plate settles
    // at a slightly tighter focal length, then releases to the next lens.
    const rise = smooth((value - 0.24) / 0.52);
    day.style.transform = "translate3d(0," + 100 * (1 - rise) + "%,0)";
    rim.style.transform = day.style.transform;
    rim.style.opacity = Math.min(1, rise * 7, (1 - rise) * 7);
    shots[1].style.transform = "translate3d(0," + -115 * (1 - rise) + "%,0)";
    day.style.visibility = rise === 0 ? "hidden" : "visible";
    const disappear = smooth((value - 0.21) / 0.17);
    const appear = smooth((value - 0.5) / 0.18);
    // The amber edge can cross the link while both captions dissolve.
    // Never leave an invisible hotspot or hidden keyboard destination.
    if (cards[0].inert !== (disappear > 0.6)) cards[0].inert = disappear > 0.6;
    if (cards[1].inert !== (appear < 0.4)) cards[1].inert = appear < 0.4;
    cards[0].style.opacity = 1 - disappear;
    cards[1].style.opacity = appear;
    cards[0].style.transform = "translate3d(0," + -22 * disappear + "px,0)";
    cards[1].style.transform = "translate3d(0," + 22 * (1 - appear) + "px,0)";
    images[0].style.transform =
      "scale(" + (1.115 - 0.115 * smooth(value / 0.65)) + ")";
    images[1].style.transform =
      "scale(" + (1.12 - 0.12 * smooth((value - 0.36) / 0.64)) + ")";
  }
  function frame() {
    waiting = 0;
    const span = strip.offsetHeight - panel.offsetHeight;
    if (span < 1) return paint(Math.max(0, active));
    const top = strip.getBoundingClientRect().top;
    paint(Math.min(1, Math.max(0, -top / span)));
  }
  function update() {
    if (!waiting && visible) waiting = requestAnimationFrame(frame);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(strip);
  new ResizeObserver(update).observe(strip);
  window.addEventListener("scroll", update, { passive: true });
  steps.forEach((button, i) =>
    button.addEventListener("click", (event) => {
      const span = strip.offsetHeight - panel.offsetHeight;
      if (span < 1) return paint(i);
      const top = scrollY + strip.getBoundingClientRect().top + span * i;
      window.scrollTo({
        top,
        behavior: event.detail === 0 ? "instant" : "smooth",
      });
    }),
  );
  index.hidden = shots[1].hidden = false;
  frame();
}
