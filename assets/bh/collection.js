(() => {
  const panel = document.querySelector("#archive");
  const rail = panel.querySelector(".shelf");
  const filters = [...panel.querySelectorAll(".kinds button")];
  const [prev, next] = panel.querySelectorAll(".arrows button");
  function sync() {
    prev.disabled = rail.scrollLeft < 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  function move(dir) {
    const cards = [...rail.querySelectorAll("article:not([hidden])")];
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const destination = Math.round(rail.scrollLeft / step) + dir;
    rail.scrollTo({
      left: Math.max(0, destination) * step,
      behavior: document.body.classList.contains("play") ? "smooth" : "instant",
    });
  }
  panel.querySelector(".shelf-control").hidden = false;
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  for (const button of filters)
    button.onclick = () => {
      for (const candidate of filters)
        candidate.setAttribute("aria-pressed", String(candidate === button));
      for (const item of rail.children)
        item.hidden =
          button.value !== "all" && button.value !== item.dataset.kind;
      // Cancel compositor scrolling before Chromium re-snaps the filtered list.
      rail.style.scrollSnapType = "none";
      rail.scrollTo({ left: 0, behavior: "instant" });
      requestAnimationFrame(() => {
        rail.scrollTo({ left: 0, behavior: "instant" });
        rail.style.removeProperty("scroll-snap-type");
        sync();
      });
      sync();
    };
  rail.addEventListener("scroll", sync, { passive: true });
  new ResizeObserver(sync).observe(rail);
  sync();
  const brief = document.querySelector(".brief");
  const form = brief.querySelector("form"),
    error = form.querySelector(".error");
  form.addEventListener("submit", () => {
    error.hidden =
      !!form.querySelector("[name=need]:checked") &&
      !form.querySelector("[aria-invalid=true]");
    const fieldset = form.querySelector("fieldset:not([hidden])");
    if (error.hidden) {
      const el =
        fieldset?.querySelector("legend") ||
        form.querySelector("[data-done] b");
      el.tabIndex = -1;
      el.focus();
    }
  });
  form.addEventListener("input", () => {
    error.hidden = true;
  });
  form.querySelector("[data-back]").addEventListener("click", () => {
    error.hidden = true;
  });
  brief.addEventListener("toggle", () => {
    if (brief.open) brief.scrollIntoView({ block: "start" });
  });
})();
