import * as T from "three/src/Three.js";
import { commuter } from "./amagasa";
import { act, articulate, resetCast } from "./performance";

// One reachable alternative to the in-world targets. The three-dimensional
// hit areas below are evaluated only on intent, never by scanning scene meshes.
const actions = {
  greet: ["手を振る", "Wave hello", "こんばんは。", "Good evening."],
  pet: ["猫をなでる", "Pet the cat", "にゃあ。", "Meow."],
  lamp: ["提灯を揺らす", "Nudge the lantern"],
  splash: ["水たまりに触れる", "Touch the puddle"],
  cheers: ["一緒に乾杯", "Join the toast", "乾杯！", "Kanpai!"],
  beerTap: ["グラスを鳴らす", "Tap the glass"],
};
const greetings = [
  ["いらっしゃいませ。", "Welcome in."],
  ["お好きな席へどうぞ。", "Have a seat anywhere you like."],
];
const lines = [
  [0.36, 2.28, "今日も、お疲れさま。", "Long day, huh?"],
  [2.47, 4.88, "やっぱり、ここは落ち着くね。", "I always feel at home here."],
  [7.07, 8.93, "うん、本当にね。", "Yeah, me too."],
  [
    9.23,
    11.85,
    "あ、この卵焼き、おいしいよ。",
    "Oh, try this tamagoyaki. It’s so good.",
  ],
];
const exclude =
  "a,button,header,input,textarea,select,summary,dialog,.shop-copy,.demo-handset,.shop-edit,[role=button],[role=tab]";
const limit = {
  greet: 2.45,
  pet: 1.5,
  lamp: 3.8,
  splash: 1.5,
  cheers: 2.5,
  beerTap: 2.55,
};
const smooth = (v) => T.MathUtils.smoothstep(v, 0, 1);

export function encounters(canvas, stage, camera, life, shade, request) {
  const action = document.createElement("button");
  action.type = "button";
  action.className = "bh-invite";
  action.hidden = true;
  const copy = document.createElement("span"),
    status = document.createElement("div");
  status.className = "bh-whisper";
  status.setAttribute("role", "status");
  status.setAttribute("aria-atomic", "true");
  action.append(copy);
  const line = document.createElement("div");
  line.className = "bh-line";
  document.body.append(action, status, line);
  function caption(k) {
    const text =
      k >= lines.length
        ? greetings[k - lines.length][lang()]
        : k >= 0
          ? lines[k][2 + lang()]
          : "";
    if (line.textContent !== text) line.textContent = text;
  }
  const lens = new T.Raycaster(),
    point = new T.Vector3(),
    ground = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const walker = new T.Vector3(),
    view = new T.Vector3();
  const splashHit = (life.splashHit = new T.Vector3(0, 0, -1));
  const cat = new T.Vector3(-2.4, 0.71, 0.76),
    bar = new T.Vector3(1.81, 1.326, 0.942),
    glass = new T.Vector3(0.62, 1.164, 0.226);
  const when = {},
    audio = (kind) => {
      act(kind, life.time);
      document.dispatchEvent(new CustomEvent("bh-encounter", { detail: kind }));
    };
  const lang = () => +(document.documentElement.lang === "en");
  const cast = [{ step: 0 }, { step: 0 }];
  let current = "",
    responsive = "",
    onStreet = false,
    approach = false,
    shot = -1,
    run = 0,
    entry = false;
  let greetedAt,
    hostLine = -1;
  let count = 0,
    oldCue = -1,
    lastCounter = 0,
    hover = null,
    spot = false,
    ready = false;
  const data = canvas.dataset;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) resetCast();
  });
  document.addEventListener("motion", resetCast);
  function label(kind) {
    current = kind;
    action.hidden = !kind;
    action.classList.toggle("bh-dawn-hello", shot === 3);
    if (kind) {
      action.dataset.act = kind;
      copy.textContent = actions[kind][lang()];
    } else delete action.dataset.act;
  }
  function answer(kind) {
    responsive = kind;
    status.textContent =
      kind === "greet" && life.afterRain
        ? ["おはようございます。", "Good morning."][lang()]
        : kind
          ? actions[kind][2 + lang()]
          : "";
    action.classList.toggle("answered", !!kind);
  }
  document.addEventListener("langchange", () => {
    label(current);
    answer(responsive);
  });
  const tap = (kind) => {
    if (
      !kind ||
      !ready ||
      document.hidden ||
      !canvas.classList.contains("painted") ||
      !document.body.classList.contains("play") ||
      !stage.closest(".night-run")
    )
      return;
    const now = life.time;
    if (
      now - when[kind] <
      (kind === "lamp"
        ? 0.5
        : kind === "splash"
          ? 0.16
          : kind === "beerTap"
            ? 0.64
            : limit[kind])
    )
      return;
    if (kind === "splash") {
      if (
        !lens.ray.intersectPlane(ground, point) ||
        Math.abs(point.x) > 2.04 ||
        point.distanceTo(camera.position) > 9
      )
        return;
      splashHit.set(point.x, point.z, 0);
    }
    when[kind] = now;
    if (kind === "cheers") caption(-1);
    if (kind === "greet") cast[life.afterRain].waved = true;
    if (actions[kind].length > 2 && kind === current) answer(kind);
    audio(kind === "greet" && life.afterRain ? "morning" : kind);
    request();
  };
  // A ground-plane projection keeps the ripple in place even during a dolly.
  function castRay(x, y) {
    lens.setFromCamera({ x: 2 * x - 1, y: 1 - 2 * y }, camera);
  }
  function inFrame(v, range = 0.93) {
    view.copy(v).project(camera);
    return (
      view.z >= -1 &&
      view.z <= 1 &&
      Math.abs(view.x) < range &&
      Math.abs(view.y) < 0.92
    );
  }
  function picking(e) {
    if (
      !ready ||
      e.target.closest(exclude) ||
      !canvas.classList.contains("painted")
    )
      return "";
    const r = canvas.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return "";
    castRay(x, y);
    const near = (v, w, h) => {
      view.copy(v).project(camera);
      const scale =
        (r.height * camera.projectionMatrix.elements[5]) /
        (2 * camera.position.distanceTo(v));
      return (
        view.z < 1 &&
        view.z >= -1 &&
        Math.abs((x - 0.5 - view.x * 0.5) * r.width) <
          Math.max(w * scale, 24) &&
        Math.abs((y - 0.5 + view.y * 0.5) * r.height) < Math.max(h * scale, 24)
      );
    };
    if (spot && near(walker, 0.53, 0.87)) return "greet";
    if (
      approach &&
      run > 0.338 &&
      run < 0.46 &&
      data.neko === "ready" &&
      near(cat, 0.26, 0.31)
    )
      return "pet";
    if (
      approach &&
      run > 0.1 &&
      run < 0.881 &&
      near(shade.position, 0.56, 0.92)
    )
      return "lamp";
    if (current === "cheers" && near(bar, 0.76, 0.49)) return "cheers";
    if (current === "beerTap" && near(glass, 0.079, 0.14)) return "beerTap";
    if (
      onStreet &&
      y > 0.49 &&
      lens.ray.intersectPlane(ground, point) &&
      Math.abs(point.x) < 1.92 &&
      point.distanceTo(camera.position) < 9
    )
      return "splash";
    return "";
  }
  action.addEventListener("click", () => {
    if (current === "splash") castRay(0.5, 0.775);
    tap(current);
  });
  let press = null;
  document.addEventListener(
    "pointerdown",
    (e) => {
      press =
        e.isPrimary && e.button === 0
          ? [e.clientX, e.clientY, scrollY, current]
          : null;
    },
    { passive: true },
  );
  document.addEventListener("pointercancel", () => (press = null), {
    passive: true,
  });
  document.addEventListener("click", (e) => {
    const p = press;
    press = null;
    if (
      !p ||
      p[3] !== current ||
      Math.hypot(p[0] - e.clientX, p[1] - e.clientY) > 10 ||
      Math.abs(scrollY - p[2]) > 5
    )
      return;
    tap(picking(e));
  });
  function mark(value) {
    if (hover === value) return;
    hover = value;
    document.body.toggleAttribute("data-contact", !!value);
  }
  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "mouse") mark(ready && picking(e));
      if (press && Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 10)
        press = null;
    },
    { passive: true },
  );
  function off() {
    caption(-1);
    if (current) label("");
    if (responsive) answer("");
    mark("");
    ready = spot = false;
  }
  function tick(t, x, i, seconds) {
    if (t < 1.19) greetedAt = undefined;
    if (!t) {
      resetCast();
      lastCounter = 0;
      oldCue = -1;
      delete when.greet;
      cast[0] = { step: 0 };
      cast[1] = { step: 0 };
      off();
      return;
    }
    for (const k in limit) {
      const d = life.time - when[k];
      life[k] = d >= 0 && d < limit[k] ? d : -1;
    }
    splashHit.z = life.splash;
    run = t;
    shot = i;
    approach = x < 0 && t < 0.956;
    onStreet = approach || i % 2 === 1;
    const route = +(i === 3);
    if (route !== life.afterRain) {
      life.greet = -1;
      delete when.greet;
    }
    life.afterRain = route;
    const visitor = cast[route];
    // A cold GPU may still be linking the umbrella shader. Never let a
    // walk run offscreen (and finish) before the figure can actually draw.
    if (!stage.hasAttribute("data-insert") && data.amagasa === "ready" &&
        ((approach && t > 0.072) || (i === 3 && x > 6.74))) {
      const u = life.greet;
      const walk = 1 - smooth((u - 0.04) / 0.36) + smooth((u - 1.92) / 0.46);
      visitor.step = Math.min(14, visitor.step + seconds * walk);
    }
    life.foot = visitor.step;
    commuter(life.foot, walker, route);
    // Drive mouths and speech from one clock. Do not replay a missed line
    // when quickly reversing out of the room or on a backgrounded tab.
    // Both layers reference the same mouth weights. A material upgrade
    // during a sentence must not restart that sentence or the toast.
    const inside = x < 0 && data.bar === "ready";
    const posed = data.company === "posed";
    const atBar = inside && t >= 1.001 && t < 1.308 &&
      (posed || data.kanpai === "ready");
    if (entry && !atBar) resetCast();
    if (atBar && !entry) {
      life.chat = 0;
      count = 0;
    }
    entry = atBar;
    life.chat = (life.chat ?? 0) + seconds;
    if (entry && t > 1.001) {
      while (count < lines.length && life.chat >= lines[count][0]) {
        if (life.chat - lines[count][0] < 0.3 && life.cheers < 0)
          audio("talk" + count);
        count++;
      }
    }
    const hosting =
      inside && t >= 1.308 && t < 1.48 && (posed || data.bartender === "ready");
    if (hosting && greetedAt === undefined) {
      greetedAt = life.time;
      audio("host");
    }
    const since = life.time - greetedAt;
    hostLine = hosting && since < 2.55 ? (since < 1.13 ? 0 : 1) : -1;
    const cue =
      i === 2 && x > 3.53 && x < 3.97
        ? 2
        : i === 4 && x > 8.14 && x < 8.54
          ? 4
          : 0;
    // A direct jump can hit the first GPU upload of an entire room.
    // Let one frame land before starting audio that can't wait for the GPU.
    const counter =
      (i === 2 || i === 4) && data[i === 2 ? "hotaru" : "kaede"] === "ready"
        ? i
        : 0;
    if (cue && counter === cue && lastCounter !== cue && document.body.dataset.sound === "on")
      request();
    if (cue && counter === cue && lastCounter === cue && oldCue !== cue) {
      audio(cue === 2 ? "welcome" : "coffee");
      oldCue = cue;
    }
    lastCounter = counter;
    if (!counter) oldCue = -1;
    articulate(life.time, seconds);
  }
  function show(x) {
    // Defer both the greeting and its hit target until the person is visible.
    if (stage.hasAttribute("data-insert")) return off();
    ready = true;
    spot =
      (approach || shot === 3) &&
      data.amagasa === "ready" &&
      camera.position.z - walker.z > 1.45 &&
      inFrame(walker, 0.97);
    const human = cast[life.afterRain];
    // Let the glance and the toast take precedence over subtitles.
    const active = count - 1;
    caption(
      hostLine >= 0
        ? lines.length + hostLine
        : entry &&
            active >= 0 &&
            life.chat < lines[active][1] &&
            life.cheers < 0 &&
            run < 1.301 &&
            life.idle > 0.29
          ? active
          : -1,
    );
    const next =
      spot && ((run > 0.072 && run < 0.221) || shot === 3)
        ? "greet"
        : approach &&
            run > 0.345 &&
            run < 0.449 &&
            data.neko === "ready" &&
            inFrame(cat)
          ? "pet"
          : approach && run > 0.45 && run < 0.59
            ? "splash"
            : approach && run >= 0.59 && run < 0.878 && inFrame(shade.position)
              ? "lamp"
              : entry && data.kanpai === "ready" && run > 1.004 && run < 1.345 && inFrame(bar)
                ? "cheers"
                : x < 0 && run > 1.542 && run < 1.806 && inFrame(glass)
                  ? "beerTap"
                  : "";
    if (
      next !== current ||
      (next && action.classList.contains("bh-dawn-hello") !== (shot === 3))
    ) {
      label(next);
      mark("");
    }
    if (
      responsive &&
      (next !== responsive || life.time - when[responsive] > 1.46)
    )
      answer("");
    if (
      spot &&
      current === "greet" &&
      !human.waved &&
      human.step >= (shot === 3 ? 0.27 : 1.3) &&
      camera.position.z - walker.z < 9.6
    )
      tap("greet");
  }
  return { tick, show, off };
}
