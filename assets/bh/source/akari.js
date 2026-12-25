import { firstCup } from "./kissa";
import { recoverVideo } from "./morning-media";

// A single scroll clock drives the joinery and the studio contact sheet.
// No wheel handlers or scroll snapping. With motion off this is a normal list.
const clamp = x => Math.max(0, Math.min(1, x));
const smooth = x => { x = clamp(x); return x*x*(3-2*x); };

// Keep the shop still in place under the film. Fetch near the chapter,
// then let the native decoder run on its own clock while the shop is open.
function morningFilm(video) {
  if (!video || !window.IntersectionObserver || !video.canPlayType("video/mp4")) return () => {};
  recoverVideo(video);
  const connection = navigator.connection;
  let near = false, inFrame = false, open = false, stalled;
  const cover = () => video.classList.remove("live");
  function sync() {
    const allowed = document.body.classList.contains("play") && !connection?.saveData;
    if (!allowed || document.hidden || video.error) {
      video.pause();
      cover();
      return;
    }
    if ((near || inFrame) && !video.hasAttribute("src")) {
      video.muted = true;
      video.preload = "auto";
      // Same lens on both encodes. Pick once; rotating the phone must
      // not restart the film or trigger another download.
      video.src = matchMedia("(max-width: 760px), (pointer: coarse)").matches
        ? video.dataset.mobile : video.dataset.src;
    }
    if (!inFrame || !open || video.closest("[data-brewing]")) {
      video.pause();
      cover();
    } else if (video.paused) {
      // Low power mode can still veto muted inline playback.
      video.play().catch(error => { if (error.name !== "AbortError") cover(); });
    }
  }
  function reveal() {
    if (!video.paused && !video.error && video.readyState >= 2) video.classList.add("live");
  }
  video.addEventListener("playing", () => {
    clearTimeout(stalled);
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(reveal);
    else reveal();
  });
  // A fast exit/re-entry can be coalesced by the native decoder without
  // a second playing event. Never leave a running movie behind its still.
  video.addEventListener("timeupdate", () => {
    if (inFrame && open && !video.classList.contains("live") && video.currentTime > 0) reveal();
  });
  video.addEventListener("error", cover);
  video.addEventListener("waiting", () => {
    // Keep the last frame across brief buffer gaps, including the loop seam.
    clearTimeout(stalled);
    stalled = setTimeout(() => { if (video.readyState < 3) cover(); }, 1200);
  });
  // Rotation can queue an exit and re-entry in the same delivery. Only
  // the newest observation describes the screen the user is looking at.
  new IntersectionObserver(entries => {
    near = entries[entries.length-1].isIntersecting;
    sync();
  }, {rootMargin:"900px 0px"}).observe(video);
  new IntersectionObserver(entries => {
    inFrame = entries[entries.length-1].intersectionRatio >= .01;
    sync();
  }, {threshold:.01}).observe(video);
  document.addEventListener("bh:lane", sync);
  document.addEventListener("motion", sync);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  connection?.addEventListener?.("change", sync);
  return exposed => {
    if (open === exposed) return;
    open = exposed;
    sync();
  };
}

export function openingHours() {
  const section = document.querySelector(".daybreak");
  const book = document.querySelector(".akari-book");
  if (!section || !book) return {measure() {},follow: () => 1};
  const intro = section.querySelector(".opening");
  const street = section.querySelector(".lightwell video");
  const film = morningFilm(street);
  const cafe = firstCup(section,street);
  const knock = section.querySelector(".knock");
  const leaf = book.querySelector(".book-leaf");
  const strip = book.querySelector(".book-select");
  const buttons = [...strip.querySelectorAll("button")];
  const pages = [...book.querySelectorAll("li")];
  const example = book.querySelector(".open-cafe");
  const rail = strip.querySelector("i");
  function untilInteraction() {
    const controller = new AbortController();
    const cancel = () => controller.abort();
    for (const event of ["pointerdown", "touchstart", "wheel", "keydown", "hashchange", "orientationchange", "pagehide"]) {
      window.addEventListener(event,cancel,{passive:true,signal:controller.signal});
    }
    return controller;
  }
  const freshLink = location.hash === "#morning" &&
    performance.getEntriesByType("navigation")[0]?.type === "navigate";
  let landing;
  if (freshLink) {
    // The pinned street above this section grows after hydration. Re-seat
    // just the initial fragment until the first settled layout, never on
    // history restoration or after the visitor starts interacting.
    landing = untilInteraction();
    const settle = () => requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!landing.signal.aborted && location.hash === "#morning") {
        section.querySelector("#morning").scrollIntoView({behavior:"instant"});
      }
      // Delayed fonts and lazy scenes can change the street height after
      // window.load. Allow two more layout passes, never after user input.
      const seat=()=>{
        if(landing.signal.aborted || location.hash!=="#morning") return;
        const target=section.querySelector("#morning");
        if(Math.abs(target.getBoundingClientRect().top)>1)
          target.scrollIntoView({behavior:"instant"});
      };
      setTimeout(seat,600);
      setTimeout(()=>{seat();landing.abort()},1800);
    }));
    if (document.readyState === "complete") settle();
    else window.addEventListener("load",settle,{once:true,signal:landing.signal});
  }
  let enabled = false, first, length, start, span, prev = -1, active = -1;
  const target = i => start + span * ((i + .5) / pages.length);
  const number = i => String(i + 1);

  function jump(y, instant) {
    window.scrollTo({top:y, behavior:enabled && !instant ? "smooth" : "instant"});
  }
  knock.addEventListener("click", event => {
    if (!enabled || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (!event.detail) {
      intro.inert = false;
      intro.querySelector("a").focus({preventScroll:true});
      return jump(first + length * .96, true);
    }
    // On cold mobile loads, native smooth scrolling can stop halfway as
    // delayed content above the shop settles. Drive only this explicit
    // opening gesture. A touch, key or wheel hands control back at once.
    const action = untilInteraction();
    const from = (scrollY - first) / length;
    let start;
    function open(now) {
      if (action.signal.aborted) return;
      if (!enabled || document.hidden) return action.abort();
      start ??= now;
      const p = clamp((now-start)/820);
      const u = smooth(1-(1-p)**1.37);
      jump(first + length * (from + (.96-from)*u), true);
      if (p < 1) requestAnimationFrame(open);
      else action.abort();
    }
    requestAnimationFrame(open);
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
  let width, landscape, viewing = false, shopTop, shopHeight, rotation;
  function preserveShop() {
    // The street and the contact sheet resize in separate observer frames.
    // Re-anchor only during this turn. Any navigation cancels immediately.
    rotation?.abort();
    const turn = rotation = untilInteraction();
    const anchor = section.querySelector("#morning");
    function seat() {
      if (turn.signal.aborted) return;
      if (Math.abs(anchor.getBoundingClientRect().top)>1)
        anchor.scrollIntoView({behavior:"instant"});
    }
    requestAnimationFrame(()=>requestAnimationFrame(seat));
    setTimeout(()=>{seat();turn.abort()},460);
  }
  function measure(pinned) {
    // When the street unpins on a landscape phone, its height can shrink
    // by thousands of pixels. Preserve the open shop through that reflow.
    const turned = viewing && width !== innerWidth && landscape !== (innerWidth > innerHeight);
    width = innerWidth;
    landscape = width > innerHeight;
    enabled = pinned && innerWidth >= 320;
    book.classList.toggle("bound", enabled);
    section.classList.toggle("parting", enabled);
    strip.hidden = !enabled;
    first = section.getBoundingClientRect().top + scrollY;
    const h = section.querySelector(".sunrise").offsetHeight;
    shopTop = first;
    shopHeight = h;
    if (turned) preserveShop();
    if ((rotation && !rotation.signal.aborted) ||
        (landing && !landing.signal.aborted && location.hash === "#morning")) {
      jump(first + (enabled ? .92*h : 0), true);
    }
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
    const clock = enabled ? clamp((y-first)/length) : 1;
    if (width === innerWidth) {
      viewing = enabled ? clock > .75 && y < shopTop + shopHeight * 1.16 :
        y >= shopTop - .13 * shopHeight && y < shopTop + shopHeight * .42;
    }
    film(clock > .51); // The first sliver of daylight arrives at .535.
    const brewing = cafe((rotation && !rotation.signal.aborted) ||
      (clock>.85 && y >= shopTop - shopHeight*.36 && y < shopTop + shopHeight * (enabled ? 1.65 : .68)));
    if (!enabled) return clock;
    if (knock.inert !== (clock > .48)) knock.inert = clock > .48;
    const pending = brewing || (clock < .765 && !intro.contains(document.activeElement));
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
