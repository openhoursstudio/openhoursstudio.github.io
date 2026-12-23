import { sampleTravel } from "./travel-filter.mjs";
import { renderCrane } from "./crane";
import { positionInWalk, last } from "./route";
const clamp = (t) => Math.max(0, Math.min(1, t));
const phase = (n, a, b) => clamp((n - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const q = (s) => document.querySelector(s);
const center = (el) => {
  const b = el.getBoundingClientRect();
  return [b.left + b.width / 2, b.top + b.height / 2];
};
function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "#fff5cd");
  g.addColorStop(0.065, "#ffb088");
  g.addColorStop(0.18, color);
  g.addColorStop(1, "#ed061000");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

// Store times as document coordinates and positions in CSS pixels. A short
// tail samples the same curve as its leading point, so reverse scrolling,
// fast navigation and history restoration never leave particles behind.
function at(keys, y) {
  let i = 0;
  while (i < keys.length - 2 && y > keys[i + 1][0]) i++;
  const a = keys[i],
    b = keys[i + 1],
    t = phase(y, a[0], b[0]),
    u = ease(t);
  const dx = b[1] - a[1],
    dy = b[2] - a[2];
  return [
    a[1] + u * dx + Math.sin(Math.PI * t) ** 2 * (b[3] || 0),
    a[2] + (0.4 * t + 0.6 * u) * dy,
    lerp(a[4] ?? 1, b[4] ?? 1, u),
  ];
}
function lightTrail(ctx, keys, y, h) {
  const [x0, y0, alpha] = at(keys, y);
  if (alpha <= 0.005) return;
  const trail = new Path2D();
  let size = h * 0.21;
  for (let i = 0; i < 38; i++) {
    const t = i / 37;
    const [x, v] = at(keys, y - t * size);
    if (i === 0) trail.moveTo(x, v);
    else trail.lineTo(x, v);
  }
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const [tailX, tailY] = at(keys, y - size);
  const dist = Math.hypot(x0 - tailX, y0 - tailY);
  if (dist > 1) {
    for (const [color, width] of [
      ["#fc081221", 19],
      ["#ff0a2055", 8],
      ["#ff1739", 2.4],
      ["#ffcb94", 0.87],
    ]) {
      const fade = ctx.createLinearGradient(x0, y0, tailX, tailY);
      fade.addColorStop(0, color);
      fade.addColorStop(1, "#ff000000");
      ctx.strokeStyle = fade;
      ctx.lineWidth = width;
      ctx.stroke(trail);
    }
    for (let i = 1; i < 17; i++) {
      const k = i / 17,
        [x, v] = at(keys, y - k * size);
      ctx.fillStyle = "rgba(255,83,54," + (1 - k) * 0.9 + ")";
      ctx.beginPath();
      ctx.arc(
        x + Math.sin(8 * i + y * 0.009) * k * 27,
        v + Math.cos(i * 13) * k * 15,
        1.3 - k * 0.7,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }
  glow(ctx, x0, y0, 28, "#ff121dc4");
  ctx.restore();
}

export function follow() {
  const canvas = q("#thread"),
    bird = q("#crane");
  if (!canvas || !bird) return;
  const ctx = canvas.getContext("2d"),
    paper = bird.getContext("2d");
  const weather = q("#weather");
  const hero = q(".journey"),
    sky = q(".flight"),
    product = q(".feature"),
    walk = q(".walk"),
    work = q("#work"),
    footer = q("footer");
  const reel = q(".final-reel");
  // Character boundaries are fixed for the two closing lines. Preserve each full
  // sentence for readers, selection and motion-free layouts.
  for (const line of reel.querySelectorAll("h2>span")) {
    const chars = Array.from(line.textContent);
    line.setAttribute("aria-label", line.textContent);
    line.replaceChildren(
      ...chars.map((letter, i) => {
        const part = document.createElement("span");
        part.setAttribute("aria-hidden", "true");
        part.textContent = letter;
        part.style.setProperty(
          "--when",
          String((0.74 * i) / Math.max(1, chars.length - 1)),
        );
        return part;
      }),
    );
  }
  const cue = q(".reel-cue");
  cue.addEventListener("click", (event) => {
    event.preventDefault();
    const cta = q("#enquiry-link");
    window.scrollTo({
      top:
        footer.offsetTop + reel.offsetHeight - q(".final-frame").offsetHeight,
      behavior: document.body.classList.contains("play") ? "smooth" : "instant",
    });
    cta.focus({ preventScroll: true });
  });
  let endPose;
  const pane = work.querySelector(".work"),
    panel = work.querySelector(".desk-tools");
  const ring = q(".orbit"),
    links = [...document.querySelectorAll(".chapters a")];
  const chapters = links.map((a) => q(a.hash));
  const street = q(".passage"),
    morning = q(".daybreak"),
    copy = q(".flight-copy");
  let frame,
    lastPose = "",
    lastChapter = -1,
    lastRoom = "",
    dirty = true,
    w,
    h,
    dpr,
    positions,
    craneX,
    craneY,
    moon;
  function layout() {
    dirty = false;
    sky.classList.toggle(
      "night-run",
      document.body.classList.contains("play") && innerHeight > 660,
    );
    walk.classList.toggle("running", sky.classList.contains("night-run"));
    w = document.documentElement.clientWidth;
    h = innerHeight;
    dpr = Math.min(devicePixelRatio, 1.6);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bird.width = bird.height = Math.min(
      1200,
      bird.clientWidth * Math.min(devicePixelRatio, 2),
    );
    lastPose = "";
    positions = chapters.map((n) =>
      n === work ? n.offsetTop : n.getBoundingClientRect().top + scrollY,
    );
    const vista = q(".vista");
    const rect = bird.getBoundingClientRect(),
      top = vista.getBoundingClientRect().top;
    craneX = rect.left + rect.width / 2;
    craneY = rect.top - top + rect.height * 0.54;
    const mobile = w <= 720,
      city = q(".hero .city");
    const photo = mobile ? [1122, 1402, 0.5, 0.31] : [1672, 941, 0.735, 0.205];
    const scale = Math.max(
      city.offsetWidth / photo[0],
      city.offsetHeight / photo[1],
    );
    moon = [
      photo[0] * scale * photo[2] +
        (w - photo[0] * scale) * (mobile ? 0.5 : w <= 940 ? 0.63 : 0.62),
      city.offsetTop +
        photo[1] * scale * photo[3] +
        (city.offsetHeight - photo[1] * scale) * 0.5,
    ];
  }
  // Ease discrete wheel ticks only. A drag, keyboard navigation or deep
  // link must stay locked to its true document position.
  let wheelUntil = 0,
    sampled = -1,
    previousTick = 0;
  window.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaY) > 42 || e.deltaMode !== 0)
        wheelUntil = performance.now() + 360;
    },
    { passive: true },
  );
  function render(now) {
    frame = 0;
    if (dirty) layout();
    const y = Math.max(0, scrollY),
      max = document.documentElement.scrollHeight - h;
    const [, s, f, doors, g, archive, dawn, end] = positions,
      mini = w <= 720;
    const index =
      y >= max - 2
        ? chapters.length - 1
        : positions.reduce((idx, p, i) => (y + h * 0.45 >= p ? i : idx), 0);
    if (index !== lastChapter) {
      links.forEach((a, i) => {
        if (index === i) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      lastChapter = index;
    }
    const motion = document.body.classList.contains("play");
    const pinned = sky.classList.contains("night-run");
    const vista = q(".vista");
    const extent = vista.offsetHeight;

    let at = y;
    if (
      motion && pinned && sampled >= 0 &&
      ((y > s && y < f - extent) || (y > doors && y < g) || (y > end && now < wheelUntil))
    ) {
      at = sampleTravel(y, sampled, now - previousTick, h, now < wheelUntil);
      if (at !== y) update();
    }
    previousTick = now;
    sampled = at;
    const second = pinned
      ? Math.max(-1, Math.min(last, ((at - doors) * last) / (g - doors)))
      : -1;
    const units = pinned ? phase(at, s, f - extent) * 10.245 : 0;
    const after = pinned
      ? Math.max(0, Math.min(y - f + extent, g - f + extent))
      : 0;
    const pan = after > 0 ? "translate3d(0," + after + "px,0)" : "";
    if (vista.style.transform !== pan) vista.style.transform = pan;
    const run = units + (y > doors && y < g ? after + at - y : after) / h;
    const shift = (a, b) => ease(phase(run, a, b));
    const alley = shift(0.583, 0.875),
      releaseBird = shift(0.67, 1.33),
      travel = Math.max(0, (run - 0.583) / 5.65);
    const inside = ease(phase(travel, 0.866, 0.951));
    positionInWalk(second, pinned, travel);
    // Hand the physical display over to the live portfolio on the same axis.
    const blend = pinned ? ease(phase(second, last - 0.272, last - 0.025)) : 1;
    const inset = pinned ? Math.max(-extent, Math.min(0, y - g)) : 0;
    const transform = inset
      ? "translateY(" + inset + "px)"
      : "";
    if (pane.style.transform !== transform) pane.style.transform = transform;
    if (pane.dataset.takeover !== String(blend)) {
      pane.dataset.takeover = String(blend);
      // The display shader pulls focus before the live text becomes readable.
      pane.style.opacity = String(blend);
      pane.style.pointerEvents = blend < 0.92 ? "none" : "";
    }
    const showPanel = y >= g - 0.02 * h && y < end - 0.88 * h;
    if (panel.hidden === showPanel) panel.hidden = !showPanel;
    if (showPanel) {
      const on =
        y >= dawn - 0.34 * h
          ? "#process"
          : y >= archive - 0.34 * h
            ? "#archive"
            : "#work";
      if (panel.dataset.on !== on) {
        panel.dataset.on = on;
        for (const a of panel.querySelectorAll("a")) {
          if (a.hash === on) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        }
      }
    }
    if (pinned) {
      const settle = ease(phase(y, f - h * 1.63, f + h * 0.03));
      const room = inside + "/" + settle;
      if (room !== lastRoom) {
        lastRoom = room;
        product.style.setProperty("--interior", inside);
        product.style.setProperty("--room-scale", 1.17 - 0.17 * settle);
        product.style.setProperty("--shade", 0.07 + 0.93 * settle);
      }
    }
    const vars = {
      "--street": alley,
      "--words": shift(4.38, 4.78) * (1 - shift(5.19, 5.55)),
      "--rise": 24 * (1 - shift(4.38, 4.78)) + "px",
      "--lens": 1 + travel * 0.28,
      "--services": 1 - shift(0.477, 0.848),
      "--lift": -42 * shift(0.477, 0.848) + "px",
      "--wing": 1 - 0.85 * releaseBird,
      "--bx": -Math.sin(releaseBird * Math.PI) * w * 0.11 + "px",
      "--by": -h * 0.21 * releaseBird + "px",
      "--sky": run > 1.325 ? "hidden" : "visible",
      "--outside": 1 - inside,
      "--aperture-mask":
        run >= 1.18
          ? "none"
          : "linear-gradient(175deg,black var(--reveal), transparent calc(var(--reveal) + 32%))",
      "--reveal": -33 + shift(0.57, 1.17) * 134 + "%",
    };
    if (
      sky.dataset.run !== String(run) ||
      street.dataset.walk !== String(second)
    ) {
      sky.dataset.run = run;
      street.dataset.travel = travel;
      street.dataset.walk = second;
      for (const [name, value] of Object.entries(vars))
        sky.style.setProperty(name, value);
      street.dispatchEvent(new Event("travel"));
    }
    const offstage = run > 0.848;
    if (copy.inert !== offstage) copy.inert = offstage;
    // The vignette and both hands share the same instant, in either direction.
    const clock = pinned ? phase(y, dawn - 0.62 * h, dawn + 0.57 * h) : 1;
    if (morning.dataset.clock !== String(clock)) {
      morning.dataset.clock = clock;
      const iris = ease(phase(clock, 0.43, 1));
      const face = 1 - ease(phase(clock, 0.43, 0.83));
      const minutes = 60 * ease(phase(clock, 0, 0.68));
      morning.style.setProperty("--hour", 180 + minutes * 0.5 + "deg");
      morning.style.setProperty("--minute", minutes * 6 + "deg");
      morning.style.setProperty("--face", face);
      morning.style.setProperty("--aperture", iris);
    }
    const handoff =
      pinned && q(".hero").classList.contains("live-plaza") && weather?.charm;
    const start = handoff ? s - 1.56 * h : s - 0.67 * h;
    const rise = phase(y, start, s + h * 0.04),
      exit = releaseBird;
    const glide = phase(y, start, s + h * 1.46);
    const t = pinned
      ? handoff
        ? glide + 0.051 * Math.sin(glide * 2 * Math.PI)
        : glide
      : 0.56;
    const zoom = pinned ? (handoff ? 1 : ease(rise)) * (1 - exit) : 1;
    const fan = handoff ? ease(phase(y,s-1.54*h,s-.51*h)) : 1;
    const pose = [t, zoom, +!!handoff,fan].map((n) => n.toFixed(4)).join(":");
    if (lastPose !== pose) {
      const yaw = pinned
        ? (0.62 - ease(rise)) * 0.48 + Math.sin(t * 5) * 0.24 - exit * 1.25
        : 0;
      renderCrane(paper,t,zoom,yaw - .58*(1-fan) + .38*Math.sin(fan*Math.PI),fan);
      ring.style.transform =
        "scale(" +
        (motion ? 0.68 + 0.32 * zoom : 1) +
        ") rotate(" +
        (motion ? t * 140 : 0) +
        "deg)";
      ring.style.opacity = String(
        zoom * (1 - alley) * (handoff ? ease(phase(y, s - 0.42 * h, s)) : 1),
      );
      lastPose = pose;
    }
    const outro = pinned
      ? phase(at, end - 0.37 * h, end + reel.offsetHeight - h)
      : 1;
    if (outro !== endPose) {
      // A hold on the last line keeps the enquiry accessible on a short flick.
      const settle = ease(phase(outro, 0.04, 0.69));
      reel.style.setProperty(
        "--distance",
        String(Math.exp((1 - settle) * 1.48)),
      );
      reel.style.setProperty("--sink", (1 - settle) * 17 + "svh");
      reel.style.setProperty("--write", phase(outro, 0.43, 0.89).toFixed(4));
      reel.style.setProperty(
        "--ask",
        ease(phase(outro, 0.73, 0.96)).toFixed(4),
      );
      cue.hidden = outro > 0.52;
      cue.style.opacity = String(1 - ease(phase(outro, 0.31, 0.52)));
      const lines = q(".final-lines");
      lines.style.pointerEvents = outro < 0.75 ? "none" : "auto";
      endPose = outro;
    }
    ctx.clearRect(0, 0, w, h);
    const takingOff = handoff && y < s;
    bird.style.opacity = takingOff ? "0" : "";
    canvas.style.mixBlendMode = takingOff ? "normal" : "";
    if (takingOff) carry(handoff, y, s);
    if (!motion || (y + h > end && q(".brief").open)) return;
    if ((handoff && y < s) || (y >= g - h * 1.1 && y < g)) return;
    const anchor = (el) => {
      const [x, v] = center(el || q("#handset-demo"));
      return [x, v + y - Math.max(f, Math.min(f + limit, y))];
    };
    const pinH = q(".pin").offsetHeight,
      limit = Math.max(0, doors - f - pinH);
    const sendTime = f + limit * 0.37,
      receiveTime = f + limit * 0.82;
    const [phoneX, phoneY] = anchor(q(".send")),
      [receiptX, receiptY] = anchor(q(".arrival"));

    const right = w * (mini ? 0.95 : 0.955),
      rail = w * (mini ? 0.031 : 0.035);
    const landing = max - 0.065 * h;
    const toContact = Math.min(end - 0.38 * h, landing - 0.2 * h);
    const release = Math.min(end - 0.62 * h, toContact - 0.18 * h);
    const reveal = phase(y, g - h * 0.61, g + h * 0.16);
    if (y >= g - h * 1.1 || work.style.getPropertyValue("--sweep")) {
      const value = String(reveal.toFixed(3));
      if (work.style.getPropertyValue("--sweep") !== value)
        work.style.setProperty("--sweep", value);
    }
    const keys = [
      [0, ...moon, 0, 0],
      [0.08 * h, moon[0], moon[1] + h * 0.04, 0, 1],
      [s - h, mini ? w * 0.48 : w * 0.732, h * 0.64, w * 0.072],
      [s - h * 0.52, craneX - 20, mini ? h * 0.8 : h * 0.84, -w * 0.12],
      [s, craneX, craneY, w * 0.095, 0.13],
      [s + h * 0.15, craneX, craneY, 0, 0],
      [f - h * 1.32, mini ? w * 0.5 : w * 0.73, h * (mini ? 0.29 : 0.46), 0, 0],
      [f - h * 0.67, right, h * 0.56, w * 0.02, 1],
      [f - h * 0.15, right, h * 0.83, 0, 1],
      [
        sendTime,
        phoneX + (q(".send") || q("#handset-demo")).offsetWidth * 0.29,
        phoneY,
        0,
        1,
      ],
      [receiveTime, receiptX, receiptY, -9, 1],
      [receiveTime + 0.1 * h, receiptX + 3, receiptY - 38, 0, 1],
      [doors - h * 0.19, right, h * 0.6, 0, 0],
      [g - h * 1.12, right, h * 0.52, 0, 0],
      [g - h * 0.73, right, h * 0.36, 0, 0.86],
      [g - h * 0.51, w * 0.56, h * 0.34, 0, 0.92],
      [g - h * 0.31, rail, h * 0.16, 0, 1],
      [Math.min(g + h * 0.14, release - 0.09 * h), rail, h * 0.36, 0, 0.86],
      [archive - h * 0.48, rail, h * 0.53, 0, 0.7],
      [archive - h * 0.08, rail, h * 0.26, 0, 0],
      [dawn - h * 0.64, w * 0.78, h * 0.56, 0, 0],
      [dawn - h * 0.23, w * 0.775, h * 0.42, 0, 0],
      [dawn, w * 0.78, h * 0.27, 0, 0],
      [release - 0.2 * h, rail, h * 0.58, 0, 0],
      [release, rail, Math.min(0.62 * h, end - release), 0, 0.78],
      [toContact, w * 0.55, end - toContact + 0.035 * h, 0, 1],
      [end, w * 0.5, h * 0.41, w * 0.04, 0],
      [max, w * 0.5, h * 0.31, 0, 0],
    ];
    // Short viewports may collapse a pin. Only keep ascending stops.
    const path = [];
    for (const key of keys) {
      if (path.length && path[path.length - 1][0] >= key[0]) continue;
      path.push(key);
    }
    lightTrail(
      ctx,
      path,
      y,
      h *
        (1 -
          0.5 *
            ease(phase(y, g - h * 0.73, g - h * 0.5)) *
            (1 - ease(phase(y, g, g + h * 0.16)))),
    );
  }
  // Both sides of the hand-off use the very same folded paper mesh.
  // Before release we draw the cord directly to the moving rib tip. The
  // free flight uses scroll distance, so a reversal retraces the arc.
  function carry(link, y, s) {
    if (!link.size) return;
    const progress = (s - y) / h;
    const release = ease(phase(1.55 - progress, 0, 0.46));
    const sail = ease(phase(1.48 - progress, 0, 1.48));
    const settle = ease(phase(0.69 - progress, 0, 0.69));
    const pull = ease(phase(1.54 - progress, 0, 0.28));
    const launchW = Math.min(w * 1.72, h * 1.53) * 1.12 * 0.233;
    const width = bird.clientWidth;
    const size = lerp(lerp(link.size, launchW, release), width, sail)*(1+.23*Math.sin(Math.PI*sail));
    const arc = Math.sin(sail * Math.PI);
    const x =
      lerp(lerp(link.x + link.dx, w * 0.5, release), craneX, settle) -
      Math.min(w * 0.118, h * 0.125) * arc;
    const cy =
      lerp(
        lerp(link.y + link.drop, 0.545 * h, release),
        craneY - 0.04 * width,
        settle,
      ) -
      arc * 0.115 * h;
    // After leaving the cord the bird crosses the reflection of the moon.
    // The lines remember positions along the spiral, even on reverse scrub.
    if (sail>0 && sail<1) {
      ctx.save();
      const radius = Math.min(w*.395,h*.273);
      const ox=w*.5, oy=h*.51;
      const exposure=Math.sin(Math.PI*sail)**1.4;
      const disk=ctx.createRadialGradient(ox,oy+radius*.12,radius*.14,ox,oy,radius*1.12);
      disk.addColorStop(0,"#a12222");disk.addColorStop(.71,"#6e1221");
      disk.addColorStop(.78,"#ed785628");disk.addColorStop(1,"#e74f2100");
      ctx.globalAlpha=exposure*.8;
      ctx.fillStyle=disk;ctx.fillRect(ox-radius*1.2,oy-radius*1.2,2.4*radius,2.4*radius);
      // A broken gilt ring traces the circle of the umbrella canopy.
      for(let j=0;j<4;j++) {
        const angle=sail*2+j*.061;
        const r=radius*(.785+.022*j);
        ctx.beginPath();ctx.arc(ox,oy,r,angle-3.36,angle+1.41);
        ctx.strokeStyle=j?"#ff8b5555":"#ffcb84de";ctx.lineWidth=j?.68:1.55;ctx.stroke();
      }
      // A twist of mizuhiki catches the final brass crimp.
      const sweep = sail*Math.PI*1.64;
      for(let j=-1;j<2;j++){
        ctx.beginPath();
        for(let i=0;i<64;i++){
          const p=i/63, a=sweep-p*4.85;
          const rw=radius*(.74+.11*Math.cos(4*a)+.014*j);
          const cx=ox+rw*Math.cos(a),py=oy+rw*Math.sin(a)*.67;
          if(!i)ctx.moveTo(cx,py);else ctx.lineTo(cx,py);
          if(!j&&i%3===0) {
            ctx.globalAlpha=exposure*(1-p);
            glow(ctx,cx+Math.sin(i*17)*p*radius*.31,py+Math.cos(i*13)*p*radius*.24,
              3+3*Math.cos(.47*i),"#ff9e4e93");
          }
        }
        ctx.globalAlpha=exposure*.76;
        ctx.strokeStyle=j?"#fb653e99":"#ffda91";ctx.lineWidth=j?.85:1.35;ctx.stroke();
      }
      ctx.restore();
    }
    // Tension, a brass crimp, then a freely trailing thread.
    if (pull < 1) {
      ctx.save();
      const hx = link.x,
        hy = link.y;
      const endY = lerp(cy - 0.102 * size, hy + 0.06 * size, pull);
      const endX = lerp(x - 0.042 * size, hx - 0.063 * size, pull);
      ctx.lineWidth = Math.max(0.72, size * 0.0075);
      ctx.strokeStyle = "#f8ca78";
      ctx.globalAlpha = 1 - pull;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.quadraticCurveTo(
        (hx + endX) * 0.5 - 0.025 * size,
        (hy + endY) * 0.5,
        endX,
        endY,
      );
      ctx.stroke();
      for (const [cx, by, r] of [
        [hx, hy, 0.023],
        [endX, endY, 0.033],
      ]) {
        ctx.beginPath();
        ctx.arc(cx, by, Math.max(1, size * r), 0, Math.PI * 2);
        ctx.fillStyle = "#b45326";
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate((1 - release) * link.angle * 0.69 - arc * 0.26);
    ctx.drawImage(bird, -size * 0.5, -size * 0.5, size, size);
    ctx.restore();
  }
  // Idle pendulum changes do not invalidate the page's layout or redraw
  // the paper facets. Blit just the small patch around the moving knot.
  let patch;
  weather?.addEventListener("tether", () => {
    const link = weather.charm;
    if (
      !positions ||
      !sky.classList.contains("night-run") ||
      scrollY >= positions[1] - 1.07 * h ||
      !link?.size ||
      dirty
    )
      return;
    if (patch) ctx.clearRect(...patch);
    const size = link.size;
    patch = [
      link.x - size * 1.4 - 1,
      link.y - size - 1,
      size * 2.8 + 2,
      size * 2.9 + 2,
    ];
    if (positions[1] - scrollY < 1.62 * h) ctx.clearRect(0, 0, w, h);
    carry(link, scrollY, positions[1]);
  });
  function update() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function refresh() {
    dirty = true;
    sampled = -1;
    update();
  }
  const ro = new ResizeObserver(refresh);
  [document.body, sky, walk, work, footer, bird].forEach((el) =>
    ro.observe(el),
  );
  weather?.addEventListener("tether", refresh, { once: true });
  document.addEventListener("walkready", refresh);
  window.addEventListener("pageshow", refresh);
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", refresh);
  document.addEventListener("langchange", refresh);
  document.addEventListener("motion", refresh);
  document.addEventListener("orderpose", update);
  document.fonts.ready.then(refresh);
  refresh();
}
