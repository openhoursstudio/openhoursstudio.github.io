// Motion's spring-follow pattern with the Arc UI presets already in this build.
// The dot is exact; only the outer focus ring is allowed to trail the pointer.
import { springValue, styleEffect } from "motion";
import { motionTokens } from "./lib/motion-tokens";
import { createScore } from "./ambience-score";

const { body } = document;
const element = (name, cls, parent = body) => {
  const el = document.createElement(name);
  el.className = cls;
  parent.append(el);
  return el;
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const allowed = () => body.classList.contains("play") && !reduced.matches;
const en = () => document.documentElement.lang === "en";
const passive = { passive: true };
const walk = document.querySelector(".walk");
const stage = document.querySelector(".passage");
const active =
  "a,button,summary,[role='button'],[role='tab'],.tilt,[data-preview]";
const native =
  "input,textarea,select,label,dialog,[contenteditable=true],.shop-edit,.brief[open],iframe,video";
const colors = matchMedia("(forced-colors: active)");
const fine = matchMedia("(hover: hover) and (pointer: fine)");

function viewfinder() {
  let pageWidth = document.documentElement.clientWidth;
  new ResizeObserver(() => {
    pageWidth = document.documentElement.clientWidth;
  }).observe(document.documentElement);
  const marker = element("span", "bh-point");
  const ring = element("span", "bh-finder");
  ring.setAttribute("aria-hidden", "true");
  marker.setAttribute("aria-hidden", "true");
  element("i", "", ring);
  const x = springValue(0, motionTokens.spring.responsive);
  const y = springValue(0, motionTokens.spring.responsive);
  styleEffect(ring, { x, y });
  const hide = () => {
    if (!body.hasAttribute("data-finder")) return;
    body.removeAttribute("data-finder");
    x.stop();
    y.stop();
  };
  const move = (e) => {
    if (
      e.pointerType !== "mouse" ||
      !fine.matches ||
      colors.matches ||
      !allowed() ||
      e.clientX >= pageWidth ||
      e.target.closest(native) ||
      document.querySelector("dialog[open]")
    )
      return hide();
    const mode = e.target.closest(active) ? "link" : "look";
    marker.style.transform =
      "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
    if (!body.dataset.finder) {
      x.jump(e.clientX);
      y.jump(e.clientY);
    } else {
      x.set(e.clientX);
      y.set(e.clientY);
    }
    if (mode !== body.dataset.finder) body.dataset.finder = mode;
  };
  const ripple = element("span", "bh-splash");
  ripple.setAttribute("aria-hidden", "true");
  let effect;
  function tap(e) {
    if (
      !allowed() ||
      colors.matches ||
      e.detail === 0 ||
      e.target.closest(native) ||
      !ripple.animate
    )
      return;
    effect?.cancel();
    const t = "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
    effect = ripple.animate(
      [
        { transform: t + " scale(.94)", opacity: 0.93 },
        { transform: t + " scale(1.86)", opacity: 0 },
      ],
      {
        duration: motionTokens.duration.considered * 1000,
        easing: "cubic-bezier(" + motionTokens.ease.standard + ")",
      },
    );
  }
  document.addEventListener("pointermove", move, passive);
  document.addEventListener("pointerover", move, passive);
  document.addEventListener(
    "pointerout",
    (e) => {
      if (!e.relatedTarget) hide();
    },
    passive,
  );
  document.addEventListener("click", tap, passive);
  document.addEventListener("pointercancel", hide, passive);
  document.addEventListener("keydown", hide, passive);
  document.addEventListener("visibilitychange", hide);
  document.addEventListener("motion", hide);
  window.addEventListener("blur", hide);
  for (const mq of [colors, fine, reduced]) mq.addEventListener("change", hide);
}

function soundtrack() {
  const audio = window.AudioContext || window.webkitAudioContext;
  if (!audio) return;
  const tower = document.querySelector(".journey");
  const hero = tower?.querySelector(".hero");
  const sunrise = document.querySelector(".daybreak");
  let endOfMorning = 0;
  let introSpan = 1;
  // A motion-free layout places each room in normal flow. Keep the score
  // attached to the visible example there as well as on the camera route.
  const staticRooms = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) staticRooms.add(e.target.dataset.example);
        else staticRooms.delete(e.target.dataset.example);
      }
    },
    { rootMargin: "-37% 0px -37% 0px" },
  );
  const watchRooms = () =>
    walk
      .querySelectorAll("[data-example]")
      .forEach((node) => observer.observe(node));
  document.addEventListener("walkready", watchRooms);
  watchRooms();
  function scene() {
    if (room === "walk")
      return walk.classList.contains("running")
        ? walk.dataset.view || "lane"
        : staticRooms.values().next().value || "lane";
    if (room === "lane" || room === "bar")
      return +stage.dataset.travel >= 0.956 || scrollY >= keys[1]
        ? "bar"
        : "lane";
    return room;
  }
  // #process also contains the long contact sheet. Only the opening
  // storefront gets street sound. Read the same inline aperture as the
  // shoji, with no layout reads or independent scroll listener.
  function morning() {
    const h = Math.max(1, innerHeight);
    if (!sunrise || scrollY < keys[4] - h * 1.65 || scrollY >= endOfMorning)
      return;
    const moving = sunrise.classList.contains("parting");
    return {
      approach: (scrollY - keys[4]) / h,
      remaining: (endOfMorning - scrollY) / h,
      aperture: moving ? Number(sunrise.style.getPropertyValue("--aperture")) : 1,
      moving,
    };
  }
  const camera = () => ({
    travel: +stage.dataset.travel || 0,
    position: Number(stage.dataset.walk ?? -1),
    hero: Math.min(1, Math.max(0, scrollY / introSpan)),
    y: scrollY / Math.max(1, innerHeight),
    cinema: walk.classList.contains("running"),
    morning: morning(),
  });
  // Match the guide's JP line at the umbrella, the window table and the
  // farewell. Clear on the audio end event, never on a blind wall timer.
  const captions = {
    gate: ["雨宿り、していきませんか。", "Come in out of the rain."],
    kissaten: ["雨、上がりましたね。よかったら、窓際のお席へどうぞ。",
      "The rain’s cleared. There’s a seat by the window if you’d like."],
    footer: ["また、ここでお会いしましょう。", "See you here again."],
  };
  const sub = element("div", "local-voice");
  sub.setAttribute("role", "status");
  const avatar = element("i", "neighbour kissaten-portrait", sub);
  avatar.setAttribute("aria-hidden", "true");
  const phrase = element("span", "", sub);
  function translate() {
    const key = sub.dataset.scene;
    phrase.textContent = captions[key]?.[en() ? 1 : 0] || "";
  }
  document.addEventListener("bh-local-voice", e => {
    sub.dataset.scene = e.detail;
    translate();
  });
  document.addEventListener("langchange", translate);
  const toggle = element("button", "bh-score");
  toggle.type = "button";
  document.querySelector("header").after(toggle);
  const disc = element("span", "bh-groove", toggle);
  disc.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 5; i++) element("i", "", disc);
  const tag = element("span", "bh-sound-label", toggle);
  let ctx,
    player,
    track = 0,
    wanted = false,
    playing = false,
    failed = false,
    revision = 0;
  let frame = 0,
    previousY = scrollY,
    lastTime = 0,
    charge = 0,
    room = "gate";
  // The same DOM anchors drive the camera. Cache distances in one read pass
  // after resize, never in the music timer and never in a pointer handler.
  let keys = [];
  function locate() {
    const y = scrollY + innerHeight * 0.47;
    const [flight, product, tour, work, process, foot] = keys;
    if (scrollY < flight) room = "gate";
    else if (y < product)
      room = Number(stage.dataset.travel) < 0.956 ? "lane" : "bar";
    else if (y < tour) room = "bar";
    else if (y < work) room = "walk";
    else if (y < process) room = "gallery";
    else if (y < foot) room = "dawn";
    else room = "footer";
    const docked = scrollY > 94;
    if (docked !== toggle.classList.contains("docked"))
      toggle.classList.toggle("docked", docked);
  }
  function measure() {
    introSpan = Math.max(
      1,
      (tower?.offsetHeight || innerHeight * 2) -
        0.41 * (hero?.clientHeight || innerHeight),
    );
    keys = [".flight", "#product", "#walk", "#work", "#process", "footer"].map(
      (sel) => {
        const node = document.querySelector(sel);
        return node ? node.getBoundingClientRect().top + scrollY : Infinity;
      },
    );
    if (sunrise) endOfMorning = sunrise.getBoundingClientRect().bottom + scrollY;
    locate();
  }
  function sense(now) {
    frame = 0;
    locate();
    const dt = Math.max(now - lastTime, 12);
    const v = Math.min(
      1,
      Math.abs(scrollY - previousY) / (innerHeight * dt * 0.0017),
    );
    if (player && playing) {
      charge = charge * Math.exp(-dt / 120) + v * (1 - Math.exp(-dt / 120));
      player.move(charge);
    }
    previousY = scrollY;
    lastTime = now;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!frame) frame = requestAnimationFrame(sense);
    },
    passive,
  );
  window.addEventListener("resize", measure, passive);
  new ResizeObserver(measure).observe(body);
  measure();

  function announce() {
    body.dataset.sound = playing ? "on" : "off";
    body.dataset.track = String(track);
    toggle.setAttribute(
      "aria-label",
      en() ? "Music and sound effects" : "音楽と効果音",
    );
    toggle.setAttribute("aria-pressed", String(playing));
    toggle.title = playing
      ? en()
        ? "Pause music and sound"
        : "音楽と効果音を止める"
      : en()
        ? "Play music and sound"
        : "音楽と効果音を再生";
    tag.textContent = failed
      ? en()
        ? "Retry"
        : "再試行"
      : en()
        ? playing
          ? "Pause"
          : "Play music"
        : playing
          ? "音楽を停止"
          : "音楽を再生";
    document.dispatchEvent(
      new CustomEvent("vinyl-state", { detail: { playing, track } }),
    );
  }
  function pause(hidden) {
    revision++;
    player?.pause(hidden);
    playing = false;
    announce();
  }
  async function start() {
    const token = ++revision;
    try {
      if (!ctx || ctx.state === "closed") {
        ctx = new audio({ latencyHint: "interactive" });
        player = createScore(ctx, scene, camera);
      }
      player.choose(track);
      const running = await player.start();
      if (token !== revision) {
        if (!wanted || document.hidden) player.pause(document.hidden);
        return;
      }
      playing = running;
      wanted = running;
      failed = !running;
    } catch {
      if (token !== revision) return;
      playing = wanted = false;
      failed = true;
      ctx?.close().catch(() => {});
      ctx = player = null;
    }
    announce();
  }
  function request(play) {
    wanted = play;
    if (!play || document.hidden) pause(document.hidden);
    else if (!playing) start();
  }
  toggle.addEventListener("click", () => request(!wanted));
  document.addEventListener("bh-encounter", (e) => {
    if (playing) player.cue(0, e.detail);
  });
  document.addEventListener("canopy-hit", (e) => {
    if (playing) player.canopy(e.detail?.pan || 0);
  });
  document.addEventListener("slider", (e) => {
    if (playing && e.detail) player.door(e.detail);
  });
  document.addEventListener("car-pass", (e) => {
    if (playing) player.traffic(e.detail || {});
  });
  document.addEventListener("vinyl-play", (e) =>
    request(typeof e.detail === "boolean" ? e.detail : !wanted),
  );
  document.addEventListener("vinyl-track", (e) => {
    if (!Number.isInteger(e.detail) || e.detail < 0 || e.detail > 2) return;
    track = e.detail;
    player?.choose(track);
    announce();
  });
  document.addEventListener("langchange", announce);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause(true);
    else if (wanted) start();
  });
  window.addEventListener("pagehide", () => pause(true));
  window.addEventListener("pageshow", () => {
    if (wanted && !playing && !document.hidden) start();
  });
  document.addEventListener("click", (e) => {
    const action = e.target.closest("button,a,summary");
    if (
      !action?.parentElement ||
      action === toggle ||
      action.matches(".bh-invite") ||
      !playing
    )
      return;
    const kind = action.closest(".book,.send,.hold")
      ? "confirm"
      : action.closest(".vend-machine")
        ? "drink"
        : action.closest(".member,.stub")
          ? "stamp"
          : action.closest("[data-example=vinyl]")
            ? "record"
            : action.closest("[data-example=bloom]")
              ? "petal"
              : "click";
    player.cue(5, kind);
  });
  for (const kind of ["drink", "dish", "stamp", "queue", "petal"]) {
    document.addEventListener("shop-" + kind, () => {
      if (playing) player.cue(0, kind);
    });
  }
  announce();
}
if (stage && walk) {
  soundtrack();
  viewfinder();
}
