// A seek can reach the counter before the geometry response. Use an actual
// wide/portrait frame of the occupied set during this interval. When the
// native meshes can draw, dissolve the plate once and release both images.
// Neither scroll nor interactions wait on this optional, decorative layer.
export function counterEntry(canvas) {
  let panel, host, seats, compact, showing, timer, last = -1;
  function clear() {
    clearTimeout(timer);
    timer = null;
    panel?.remove();
    panel = host = seats = showing = null;
  }
  function prepare(narrow) {
    if (panel && compact === narrow) return;
    clear();
    compact = narrow;
    panel = document.createElement("div");
    panel.className = "bar-entry";
    panel.setAttribute("aria-hidden", "true");
    const still = subject => {
      const img = new Image();
      img.alt = "";
      img.decoding = "async";
      img.src = "assets/bh/bar-" + subject + (narrow ? "-m" : "") + ".webp";
      panel.append(img);
      return img;
    };
    seats = still("guests");
    host = still("host");
    canvas.after(panel);
  }
  return (t, x, narrow) => {
    const data = canvas.dataset;
    const final = data.kanpai === "ready" && data.bartender === "ready";
    const set = data.bar === "ready" && (final || data.company === "posed" ||
      data.bartender === "base" || data.kanpai === "base");
    if (t <= .24 || x > 1.95 || !document.body.classList.contains("play")) {
      if (panel) clear();
      return;
    }
    const hostShot = x < 0 && t >= 1.278 && t < 1.5;
    const visible = x >= 0 || (t >= .945 && (t < 1.5 || t > 1.89));
    if (set || !visible) {
      if (panel && showing) {
        // A reversal outside the doorway should show the street immediately.
        panel.classList.toggle("live", set && visible);
        panel.classList.remove("waiting");
        showing = null;
        if (set && !timer) timer = setTimeout(clear, 350);
      }
      if (set && panel && !timer) clear();
      if (!set && !panel && t > .63 && t < .945) prepare(narrow);
      last = t;
      return;
    }
    prepare(narrow);
    const image = hostShot ? host : seats;
    const valid = el => el.complete && el.naturalWidth;
    const selected = valid(image) ? image : valid(seats) ? seats : valid(host) ? host : null;
    if (!selected) return;
    if (selected !== showing) {
      showing?.classList.remove("selected");
      if (!showing) image.style.transition = "none";
      clearTimeout(timer);
      timer = null;
      showing = selected;
      host.classList.toggle("selected", selected === host);
      seats.classList.toggle("selected", selected === seats);
      panel.classList.remove("live");
      panel.classList.add("waiting");
      requestAnimationFrame(() => { image.style.transition = ""; });
    }
    if (t !== last) {
      last = t;
      const phase = hostShot ? (t-1.278)/.222 : (t-.945)/.333;
      panel.style.setProperty("--frame", String(1+.036*Math.min(1,Math.max(0,phase))));
    }
  };
}
