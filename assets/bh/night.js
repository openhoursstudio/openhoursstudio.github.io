(() => {
  const $ = (s) => document.querySelector(s),
    button = $(".burger"),
    nav = $("nav"),
    clock = $("time"),
    toggle = $(".motion"),
    pref = matchMedia("(prefers-reduced-motion: reduce)");
  function menu(open) {
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    document.dispatchEvent(new CustomEvent("navstate", { detail: open }));
  }
  button.onclick = () => menu(!nav.classList.contains("open"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      menu(false);
      button.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!button.contains(e.target)) menu(false);
  });
  document.addEventListener("focusin", (e) => {
    if (!e.target.closest("header")) menu(false);
  });
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tokyo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  function tick() {
    clock.textContent = time.format(new Date());
  }
  tick();
  setInterval(tick, 1000);
  let active;
  function setMotion(value) {
    active = value;
    toggle.hidden = pref.matches;
    toggle.setAttribute("aria-pressed", String(value));
    document.body.classList.toggle("play", value);
    document.dispatchEvent(new CustomEvent("motion", { detail: value }));
  }
  toggle.onclick = () => {
    setMotion(!active);
    try {
      localStorage.setItem("bh-motion", active ? "on" : "off");
    } catch {}
  };
  function refresh() {
    let play = true;
    try {
      play = localStorage.getItem("bh-motion") !== "off";
    } catch {}
    setMotion(play && !pref.matches);
  }
  pref.addEventListener("change", refresh);
  refresh();
})();
