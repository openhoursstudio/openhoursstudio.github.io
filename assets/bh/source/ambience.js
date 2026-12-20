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
    if (y < flight) room = "gate";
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
    keys = [".flight", "#product", "#walk", "#work", "#process", "footer"].map(
      (sel) => {
        const node = document.querySelector(sel);
        return node ? node.getBoundingClientRect().top + scrollY : Infinity;
      },
    );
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
    toggle.setAttribute("aria-label", en() ? "Music" : "音楽");
    toggle.setAttribute("aria-pressed", String(playing));
    toggle.title = playing
      ? en()
        ? "Pause music"
        : "音楽を止める"
      : en()
        ? "Play music"
        : "音楽を再生";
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
        ctx = new audio({ latencyHint: "playback" });
        player = createScore(ctx, () =>
          room === "walk" ? walk.dataset.view || "lane" : room,
        );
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
    if (!action?.parentElement || action === toggle || !playing) return;
    const row = Array.prototype.indexOf.call(
      action.parentElement.children,
      action,
    );
    player.cue(action.closest(".book,.stub,.member,.send") ? 5 : row % 5);
  });
  for (const [event, pitch] of [
    ["drink", 1],
    ["dish", 2],
    ["stamp", 5],
    ["queue", 5],
    ["door", 0],
    ["petal", 4],
  ]) {
    document.addEventListener("shop-" + event, (e) => {
      if (playing) player.cue(pitch + ((Number(e.detail) || 0) % 3));
    });
  }
  announce();
}
if (stage && walk) {
  soundtrack();
  viewfinder();
}
