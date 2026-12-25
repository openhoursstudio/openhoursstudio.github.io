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
  const rail = progress.parentElement;
  const seek = document.createElement("input");
  rail.removeAttribute("aria-hidden");
  seek.type = "range";
  seek.min = "0";
  seek.max = "1000";
  seek.setAttribute("aria-label", "車窓の時刻 / Journey time");
  rail.append(seek);
  // The coffee photograph rises behind one curved horizon. Counter-translate
  // its inner wrapper to hold the pour still as the sun passes through it.
  const day = document.createElement("div");
  day.className = "asagiri-dawn";
  shots[1].before(day);
  day.append(shots[1]);
  const rim = document.createElement("div");
  rim.className = "asagiri-rim";
  rim.ariaHidden = "true";
  const train = firstLight(rim);
  const sun = rim.querySelector(".asagiri-sun");
  const route = rim.querySelector(".asagiri-route");
  const across = route.querySelector("b");
  const glass = rim.querySelector(".asagiri-glass");
  const loops = [...rim.querySelectorAll(".asa-grip")];
  const bank = rim.querySelector(".asagiri-bank");
  const birds = rim.querySelector(".asagiri-birds");
  const masts = rim.querySelector(".asagiri-wires");
  const flicker = rim.querySelector(".asagiri-glints");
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
      seek.setAttribute("aria-valuetext",dial.textContent + " JST");
      across.textContent = dial.textContent;
    }
    seek.value = String(Math.round(value * 1000));
    hand.style.transform = "rotate(" + 210 * phase + "deg)";
    progress.style.transform = "scaleX(" + value + ")";
    // Only opacity and transform are scrubbed. The outgoing plate settles
    // at a slightly tighter focal length, then releases to the next lens.
    const rise = smooth((value - 0.32) / 0.36);
    day.style.transform = "translate3d(0," + 100 * (1 - rise) + "%,0)";
    // Let the river crossing breathe. The closest wires travel fastest
    // while distant lights track their own reflection in the water.
    const cross = smooth((value - 0.255) / 0.49);
    rim.hidden = cross === 0 || cross === 1;
    rim.style.opacity = smooth(Math.min(1, cross * 5, (1 - cross) * 5));
    dial.parentElement.style.opacity = 1 - smooth((0.4 - Math.abs(0.5 - cross)) / 0.18);
    rim.style.transform = "translate3d(0, " + (54 - 7 * cross) + "%, 0)";
    // Each caption clears before the next typeset layer enters.
    route.style.opacity = smooth((0.115 - Math.abs(value - 0.5)) / 0.06);
    sun.style.transform = "translateY(" + (72 - cross * 74) + "%)";
    if (!rim.hidden) {
      train.style.transform = "translate(" + (cross * 1290 - 290) + "px, 209px)";
      birds.style.transform = "translate(" + (110 * cross - 55) + "px," + (36 - 52 * cross) + "px)";
      bank.style.transform = "translate(" + (144 - 288 * cross) + "px,0)";
      masts.style.transform = "translate(" + (318 - 636 * cross) + "px,0)";
      flicker.style.transform = "translate(" + (15 * cross - 7.5) + "px,0)";
      // Inertia on the two leather handles is deliberately out of phase.
      // No device motion and no ticking after the visitor stops scrolling.
      loops[0].style.transform = "rotate(" + (Math.sin(8.7*cross + .8)*5.7) + "deg)";
      loops[1].style.transform = "rotate(" + (Math.sin(8.1*cross + .2)*5.1) + "deg)";
      glass.style.opacity = smooth((0.42 - Math.abs(0.5 - cross)) / 0.2);
      glass.style.transform = "scale(" + (1 + Math.abs(0.5 - cross) * .17) + ")";
    }
    shots[1].style.transform = "translate3d(0," + -115 * (1 - rise) + "%,0)";
    day.style.visibility = rise === 0 ? "hidden" : "visible";
    const disappear = smooth((value - 0.21) / 0.17);
    const appear = smooth((value - 0.615) / 0.105);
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
    seek.hidden = span < 1;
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
  // This is the same native scroll position, so a drag can be interrupted,
  // reversed or continued by swiping the page. No idle animation loop.
  seek.addEventListener("input", () => {
    const span = strip.offsetHeight - panel.offsetHeight;
    if (span <= 0) return;
    window.scrollTo({
      top: scrollY + strip.getBoundingClientRect().top + span * seek.valueAsNumber / 1000,
      behavior: "instant",
    });
  });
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

// A second sighting of the train from the opening lantern. One continuous
// woodblock landscape fits both city silhouettes inside the portrait crop.
function firstLight(rim) {
  const town = document.createElement("div");
  town.className = "asagiri-town";
  rim.append(town);
  // All dimensions below are authored in the same 1,000-unit panorama.
  const row = (n, make) =>
    Array.from({ length: n }, (_, i) => make(i)).join("");
  const rooftops = row(46, i => {
    const x = i * 22, y = 206 - (i * 19 % 29);
    return `M${x} 236V${y}h2l9 -5 9 5h2V236z`;
  });
  const eaves = row(5, i => {
    const x = 706 - i * 2, y = 110 + i * 16;
    return `M${x} ${y}Q715 ${y + 3} 730 ${y - 11}Q745 ${y + 3} ${1460 - x} ${y}l-5 5h-8v13h-${22 + i * 4}v-13h-8z`;
  });
  const cars = row(5, i => `<g transform="translate(${i * 55} 0)">
    <path d="M0 0v-12q0-2 2-2h49q2 0 2 2V0z M12-14v-2h20v2"/>
    <path d="M3 -9H51" stroke="#ffdfa1" stroke-dasharray="3 2 5 1 5 1 5 2" stroke-width="5"/>
    <path d="M1 -4H52" stroke="#a83c31" stroke-width="2"/></g>`);
  town.innerHTML = `<div class="asagiri-sun"></div><svg viewBox="0 0 1000 380" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="asaWater" x2="0" y2="1">
        <stop stop-color="#081622"/><stop offset="1" stop-color="#061421" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path fill="#fff0b0" opacity=".36" d="M393 66h92l-32 1zm117 18h146l-70 2zm-49 18h116l-74 1zM331 97h110l-42 2z"/>
    <path class="asagiri-birds" d="M319 84q5-1 8 3q2-6 7-6M338 66q8-2 12 4q4-8 11-7M361 77q4-2 7 2q2-4 6-4" stroke="#431d2b" fill="none" stroke-width="1.2"/>
    <path fill="#943f43" opacity=".53" d="M0 220V126l38 8 33-14 19 5 42-19 30 18 42-7 55 18 39 5 28 11 42-12 21 3 22 9 44-6 44 14 67-8 43-16 29 4 25-8 24-19 60 17 42-9 12 4 34-18 17 3 17-11 60 14 68-29H1000V220Z"/>
    <path fill="#582937" opacity=".8" d="M0 220V147l82-2 28-14 30 3 46 21 46-5 26 12 39-2 26 10 54-5 50 6 46-7 36 12 52-11 33 4 19-9 49 2 24-11 22 1 39-8 20-10 45 4 38-17 33 4 22 8 78-27 42-1 48 10H1000V220Z"/>
    <g fill="#28202b">
      ${row(53,i=>`<path d="M${i*19} 194v-${6+i*23%24}h${7+i*19%14}v35Z"/>`)}
      <path d="M176 145V123l6-9 10 5v27m-6-27v-13M818 171v-24h14v22m-9-24v-10m-3 3h7" stroke="#28202b" />
      <path d="M0 228V157h63v-11h16v6h12v10h25v-24h25v35h16v-57h4v-4h10v4h5v44h10v-29h29v32h15v14h73v-8h14v-10h8v36h15v-25h20v-30h12v32h13v13h42v22h170v-15h29v-8h30v-9h29v8h21v3h30v-9h34v6h50v-22h53v-17h11v-7h25v29h65v-31h51V228Z"/>
      <path d="M270 65v17m-4-1h8v11h-8zm-18 12h44l-5 5v10h-8v20h4v15h-4l14 46h-8l-9-33h-12l-9 33h-8l14-46h-4v-15h4v-20h-8v-10ZM730 66v108" stroke="#28202b" stroke-width="2"/>
      <path d="${eaves}"/>
      <path d="M257 101h27M262 134h18M310 174h8M113 177h44M65 158h11M165 131h7M695 183h16M760 182h8M930 162h47" stroke="#ef9b57" stroke-width="3" stroke-dasharray="4 2"/>
      <path d="M728 83h4M728 88h4M727 93h6" stroke="#28202b" stroke-width="2"/>
    </g>
    <path d="${rooftops}" fill="#101825"/>
    <path d="${row(46,i=>`M${5+i*22} ${210-i*19%29}h${4+i*21%16}`)}" stroke="#ffd99c" stroke-dasharray="2 2 3 2 3 8" stroke-width="2" opacity=".6"/>
    <path d="${row(13,i=>`M${i*84} 211v-36h6v36h-6m0-31h-4v-3h14v3h-5m0-3q40 6 78 0m-78 3h78`)}" stroke="#081524" fill="#081524" stroke-width=".7"/>
    <path d="M0 227H1000V380H0z" fill="url(#asaWater)"/>
    <path d="M0 220H1000M-8 230H1000M-13 239H1000" stroke="#ffc087" opacity=".21" stroke-dasharray="2 7 11 15 4 1 2 14 2 3 7 6 2 9 5 3" stroke-width="1.5"/>
    <path d="${row(27,i=>`M${500+Math.sin(7.5*i)*21-(100-3*i)*.5} ${247+3*i}h${96-3*i}l-${11+i} 1z`)}" fill="#ffb982" opacity=".28"/>
    <path class="asagiri-glints" fill="#ffd5a1" opacity=".58" d="M434 237h126l-71 2zm18 8h85l-30 2zm44 8h44l-33 2zm-18 7h44l-35 2z"/>
    <g fill="#05101a">
      <path d="M0 209h1000v7H0Z${row(12,i=>`M${i*90-2} 216h25l-8 9v32h-9v-32z`)}"/>
      <g class="asagiri-train">${cars}<path d="M274 0v-14q9 0 12 14Z"/><path d="M284-4h6" stroke="#fff5c3" stroke-width="3"/></g>
    </g>
    ${riverBank(row)}
  </svg>
  <div class="asagiri-glass">
    <div class="asa-coach" aria-hidden="true">
      <div class="asa-bar"><i class="asa-grip"></i><i class="asa-grip"></i></div>
      <div class="asa-seat"></div>
    </div>
  </div>
  <div class="asagiri-route">
    <span lang="ja">大阪<small>OSAKA</small></span><i><b></b></i>
    <span lang="ja">京都<small>KYOTO</small></span>
  </div>`;
  return town.querySelector(".asagiri-train");
}

// Near field. A balcony, railway signals and an overhead line passing
// in front of the reflected city. Kept off the two towers at mid-crossing.
function riverBank(row) {
  const reeds = row(9,i=>`M${i*8} 0q1 -8 ${i*7%13-6} -${i*19%11+9}l4 -4 1 4Z`);
  const pole = x => `<g transform="translate(${x},0)">
    <path d="M0 302V50h6l2 252Zm-17-220h40v4h-40zm5 14h30v3h-30zM-4 123h16v26H-4Z"/>
    <path d="M-12 75v8m5-8v8m20-8v8m4-8v8" stroke="currentColor" stroke-width="4"/>
    <path d="M-15 85l18 15 18-15M2 118l-11-3v-14M-12 82q174 49 360 0m-354 0q196 27 360 0M-8 98q178 35 360 0" fill="none" stroke="currentColor" stroke-width="1.4"/>
  </g>`;
  return `<g color="#07101b" fill="currentColor">
    <g class="asagiri-wires" opacity=".9">${row(6,i=>pole(-400+360*i))}</g>
    <g class="asagiri-bank">
      <path d="M-146 292H1146v5H-146ZM-146 277H1146v2H-146ZM-146 268H1146v3H-146Z${row(24,i=>`M${i*56-146} 267h3v25h-3z`)}"/>
      ${row(14,i=>`<path transform="translate(${i*94-146} 295)scale(1 ${.7+i*7%11*.09})" d="${reeds}"/>`)}
      <path d="M-146 296H1146v96H-146Z" fill="url(#asaWater)"/>
      <path d="M171 268v-67h3v67m-7-68h11v25h-11Z"/>
      <circle cx="172.5" cy="206" r="3" fill="#ff5436"/>
    </g>
  </g>`;
}
