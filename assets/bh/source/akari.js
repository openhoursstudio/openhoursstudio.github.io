// A single scroll clock drives the joinery and the studio contact sheet.
// No wheel handlers or scroll snapping. With motion off this is a normal list.
const clamp = x => Math.max(0, Math.min(1, x));
const smooth = x => { x = clamp(x); return x*x*(3-2*x); };

export function openingHours() {
  const section = document.querySelector(".daybreak");
  const book = document.querySelector(".akari-book");
  if (!section || !book) return {measure() {},follow: () => 1};
  const intro = section.querySelector(".opening");
  const knock = section.querySelector(".knock");
  const leaf = book.querySelector(".book-leaf");
  const strip = book.querySelector(".book-select");
  const buttons = [...strip.querySelectorAll("button")];
  const pages = [...book.querySelectorAll("li")];
  const example = book.querySelector(".open-cafe");
  const rail = strip.querySelector("i");
  let enabled = false, first, length, start, span, prev = -1, active = -1;
  const target = i => start + span * ((i + .5) / pages.length);
  const number = i => String(i + 1);

  function jump(y, keyboard) {
    window.scrollTo({top:y, behavior:enabled && !keyboard ? "smooth" : "instant"});
  }
  knock.addEventListener("click", event => {
    if (!enabled || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (!event.detail) {
      intro.inert = false;
      intro.querySelector("a").focus({preventScroll:true});
    }
    jump(first + length * .96, !event.detail);
  });
  buttons.forEach((button,i) => {
    button.addEventListener("click", event => jump(target(i),!event.detail));
    button.addEventListener("keydown", event => {
      const step = {ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:buttons.length-1}[event.key];
      if (step === undefined) return;
      event.preventDefault();
      const j = (step + buttons.length) % buttons.length;
      buttons[j].focus({preventScroll:true});
      jump(target(j), true);
    });
  });
  function measure(pinned) {
    enabled = pinned && innerWidth >= 320;
    book.classList.toggle("bound", enabled);
    section.classList.toggle("parting", enabled);
    strip.hidden = !enabled;
    first = section.getBoundingClientRect().top + scrollY;
    const h = section.querySelector(".sunrise").offsetHeight;
    first -= .62*h;
    length = Math.max(1, section.offsetHeight - .38*h);
    start = book.getBoundingClientRect().top + scrollY;
    span = Math.max(1, book.offsetHeight - leaf.offsetHeight);
    prev = active = -1;
    if (!enabled) {
      pages.forEach(page => {
        page.style.removeProperty("--fade");
        page.style.removeProperty("--depth");
        page.style.removeProperty("--shift");
        page.style.removeProperty("--line");
      });
      delete book.dataset.day;
      example.inert = false;
      intro.inert = false;
      knock.inert = true;
    }
  }
  function follow(y) {
    if (!enabled) return 1;
    const clock = clamp((y-first)/length);
    if (knock.inert !== (clock > .48)) knock.inert = clock > .48;
    const pending = clock < .765 && !intro.contains(document.activeElement);
    if (intro.inert !== pending) intro.inert = pending;
    const p = clamp((y-start)/span);
    if (prev === p) return clock;
    prev = p;
    const t = p * pages.length;
    const selected = Math.min(pages.length-1, Math.floor(t));
    if (active !== selected) {
      active = selected;
      book.dataset.day = number(active);
      example.inert = active !== pages.length - 1;
      buttons.forEach((button,j) => button.setAttribute("aria-pressed",j===active));
    }
    rail.style.transform = "scaleX(" + p + ")";
    pages.forEach((page,j) => {
      const offset = Math.min(1, Math.max(-1, t-j-.5));
      // Each print lifts away from a stack. Keep the next print opaque
      // beneath it so the subject never dissolves into a second face.
      const shift = smooth((offset-.30)/.40);
      const depth = smooth((-offset-.30)/.40);
      const amount = smooth((offset-.425)/.25);
      const ink = Math.abs(offset) <= .5 ? .68+.32*smooth((.5-Math.abs(offset))/.12) : 0;
      if (page.style.getPropertyValue("--shift") !== String(shift) ||
          page.style.getPropertyValue("--depth") !== String(depth)) {
        page.style.setProperty("--depth", depth);
        page.style.setProperty("--fade", 1-amount);
        page.style.setProperty("--shift", shift);
        page.style.setProperty("--line", j === selected ? ink : 0);
      }
    });
    return clock;
  }
  return {measure, follow};
}
