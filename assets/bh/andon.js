// The studio threshold owns no WebGL context. Wait for the opening shot and
// UI. Room geometry, music and the other shops keep their on-demand triggers.
(() => {
  const page = document.documentElement;
  const dialog = document.getElementById("andon");
  if (
    page.dataset.dusk !== "waiting" ||
    !dialog?.showModal ||
    location.hash ||
    scrollY > 1
  ) {
    delete page.dataset.dusk;
    dialog?.remove();
    return;
  }
  const life = new AbortController();
  const { signal } = life;
  const get = (s) => dialog.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const begin = performance.now();
  let end = false,
    finishTimer,
    counter,
    fade,
    release;
  function dismiss() {
    if (signal.aborted) return;
    life.abort();
    clearTimeout(finishTimer);
    clearTimeout(fade);
    clearTimeout(release);
    cancelAnimationFrame(counter);
    delete page.dataset.dusk;
    dialog.close();
    dialog.remove();
    try {
      sessionStorage.setItem("bh-night", "seen");
    } catch {}
  }
  // Release even if a CDN stalls, a decoder is missing or a tab is restored.
  finishTimer = setTimeout(dismiss, 6500);
  try {
    const english = dialog.lang === "en";
    const line = get(".andon-label");
    const lamp = get("img");
    const air = get(".andon-air");
    const paper = get(".andon-paper");
    const bar = get(".andon-meter");
    const amount = get(".andon-count span");
    const fill = get(".andon-meter i");
    const status = [
      ["開店準備中", "Setting up"],
      ["灯りをともしています", "Lighting the street"],
      ["雨の音を待っています", "Waiting for rain"],
      ["開店しました", "Now open"],
    ];
    // Only completed work advances this count. Tween the visual readout,
    // with an independent, low-frequency announcement for assistive tech.
    let target = 0,
      shown = 0,
      phase = -1;
    const setPhase = (stage) => {
      if (stage === phase) return;
      phase = stage;
      line.textContent = status[stage][Number(english)];
    };
    setPhase(0);
    function display(n) {
      shown = n;
      setPhase(n < 38 ? 0 : n < 77 ? 1 : n < 100 ? 2 : 3);
      amount.textContent = String(n);
      fill.style.transform = "scaleX(" + n / 100 + ")";
    }
    function advance(weight) {
      if (signal.aborted || end) return;
      target += weight;
      bar.setAttribute("aria-valuenow", target);
      get(".andon-halo").style.opacity = 0.24 + target * 0.0076;
      if (lamp.hasAttribute("data-lit"))
        lamp.style.opacity = 0.58 + target * 0.0042;
      const old = shown;
      const start = performance.now();
      cancelAnimationFrame(counter);
      const count = (now) => {
        const d = Math.min(1, Math.max(0, (now - start) / 390));
        display(Math.round(old + (target - old) * (1 - (1 - d) ** 3)));
        if (d < 1) counter = requestAnimationFrame(count);
      };
      counter = requestAnimationFrame(count);
      if (target === 100) {
        end = true;
        // A single short lantern entrance on first visits. No fixed wait
        // after slower loads apart from the counter settling and opening.
        fade = setTimeout(
          () => {
            display(100);
            dialog.classList.add("opening");
            release = setTimeout(() => {
              dismiss();
              document.dispatchEvent(new Event("bh:opened"));
            }, 980);
          },
          Math.max(400, 1350 - (performance.now() - begin)),
        );
      }
    }
    dialog.addEventListener("cancel", dismiss, { signal });
    get(".andon-pass").addEventListener("click", dismiss, { signal });
    window.addEventListener("pagehide", dismiss, { signal });
    window.addEventListener("hashchange", dismiss, { signal });
    window.addEventListener(
      "scroll",
      () => {
        if (scrollY > 1) dismiss();
      },
      { signal, passive: true },
    );
    reduce.addEventListener("change", dismiss, { signal });
    if (reduce.matches) return dismiss();
    dialog.showModal();
    // Keyboard focus stays visible on Tab. Suppress only the automatic
    // focus ring from opening a modal on an otherwise untouched document.
    dialog.addEventListener(
      "keydown",
      () => {
        dialog.dataset.keys = "";
      },
      { signal, once: true },
    );
    page.dataset.dusk = "lit";
    get(".andon-time").textContent =
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date()) + " JST";

    // Pools of distant light stay out of the central silhouette.
    for (let i = 0; i < (innerWidth < 720 ? 13 : 26); i++) {
      const mote = document.createElement("b");
      const size = 1.4 + ((i * 61) % 17) * 0.72;
      const x = ((i * 11) % 31) + (i % 2 ? 68 : 0);
      mote.style.cssText =
        "width:" +
        size +
        "px;height:" +
        size +
        "px;left:" +
        x +
        "%;top:" +
        (22 + ((i * 19) % 46)) +
        "%;opacity:" +
        (0.16 + (i % 5) * 0.08) +
        ";animation-delay:-" +
        i * 0.27 +
        "s;color:" +
        ["#e69861", "#80f1ff", "#fa4333"][i % 3];
      air.append(mote);
    }
    // Reuse the two sides of the actual maple from wagasa.bin. Bake one
    // micro canvas per pose, folded along the stem in CSS perspective. No
    // extra decoder, main-thread paint loop or WebGL context during startup.
    document.addEventListener(
      "bh:maple",
      ({ detail: attribute }) => {
        if (!paper.animate || dialog.classList.contains("opening")) return;
        const tris = attribute.array;
        const poses = [
          [16, 0.21, 33, 4900, 3.42],
          [86, 0.44, 37, 5500, 1.65],
          [72, 0.12, 19, 4560, 2.2],
          [23, 0.62, 21, 6200, 4.1],
          [64, 0.29, 10, 5900, 3.9],
          [9, 0.06, 13, 4200, 2.62],
        ];
        for (const [x, at, size, duration, spin] of poses.slice(
          0,
          innerWidth < 720 ? 4 : 6,
        )) {
          const leaflet = document.createElement("canvas");
          leaflet.width = leaflet.height = 120;
          const c = leaflet.getContext("2d");
          const a = Math.sin(spin),
            b = Math.cos(spin);
          c.translate(60, 67);
          c.lineWidth = 0.58;
          for (let k = 0; k < tris.length; k += 21) {
            const n = Math.abs(tris[k + 4] * b + tris[k + 3] * a);
            const light = Math.round(92 + 126 * n);
            c.fillStyle = c.strokeStyle =
              tris[k + 6] === 8
                ? "#ff9741"
                : "rgb(" + light + "," + Math.round(12 + 35 * n) + ",12)";
            c.beginPath();
            for (let t = k; t < k + 21; t += 7)
              c.lineTo((tris[t] * b - tris[t + 1] * a) * 65, tris[t + 2] * 62);
            c.closePath();
            c.fill();
            c.stroke();
          }
          leaflet.style.cssText =
            "position:absolute;top:-50px;left:" +
            x +
            "%;width:" +
            size +
            "px;height:" +
            size +
            "px;opacity:.82";
          air.append(leaflet);
          const dir = x < 50 ? 1 : -1;
          const frames = Array.from({ length: 31 }, (_, i) => {
            const u = i / 30;
            const yaw = 55 * Math.sin(u * 11 + spin);
            const side = 4 * dir * Math.sin(10 * u + spin) + (u - 0.5) * 8;
            return {
              transform:
                "perspective(220px) translate3d(" +
                side +
                "vw," +
                u * 115 +
                "svh," +
                22 * Math.sin(6 * u + spin) +
                "px) rotateZ(" +
                (spin * 56 + dir * u * 210) +
                "deg) rotateY(" +
                yaw +
                "deg) rotateX(" +
                (30 + 55 * Math.cos(8 * u + spin)) +
                "deg)",
            };
          });
          leaflet.animate(frames, {
            duration,
            delay: -at * duration,
            iterations: Infinity,
          });
        }
      },
      { signal, once: true },
    );
    // A small nudge, from the suspension point. The paper cannot detach
    // from the wire. Replace an unfinished impulse instead of stacking it.
    let impulse;
    function touch(e) {
      if (!paper.animate) return;
      if (e.type === "pointerenter" && e.pointerType !== "mouse") return;
      const sign = e.clientX < innerWidth / 2 ? 1 : -1;
      const current = getComputedStyle(paper).transform;
      impulse?.cancel();
      impulse = paper.animate(
        [
          current,
          "rotate(" + -4 * sign + "deg)",
          "rotate(" + 2.6 * sign + "deg)",
          "rotate(" + -1.3 * sign + "deg)",
          "rotate(0deg)",
        ].map((transform) => ({ transform, easing: "ease-in-out" })),
        { duration: 1850 },
      );
    }
    paper.addEventListener("pointerenter", touch, { signal });
    paper.addEventListener("pointerdown", touch, { signal });
    lamp.src = "assets/bh/chouchin.webp";
    lamp.decode().then(() => {
      if (signal.aborted) return;
      lamp.dataset.lit = "true";
      advance(12);
    }, dismiss);
    const image = (name, weight) => {
      const asset = new Image();
      asset.src =
        "assets/bh/" + name + (innerWidth <= 720 ? "-mobile" : "") + ".webp";
      asset.decode().then(() => advance(weight), dismiss);
    };
    image("gate", 16);
    image("plaza", 21);
    Promise.all([
      document.fonts.load("800 16px BH"),
      document.fonts.load("12px Code"),
    ]).then(
      () => advance(9),
      () => advance(9),
    );
    // The weather renderer emits tether *after* rendering a complete frame.
    document.addEventListener("tether", () => advance(30), {
      signal,
      once: true,
      capture: true,
    });
    document.addEventListener("bh:still", dismiss, { signal });
    document.addEventListener("bh:foyer", () => advance(12), {
      signal,
      once: true,
    });
  } catch {
    dismiss();
  }
})();
