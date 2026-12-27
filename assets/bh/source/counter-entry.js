// A seek can reach the counter before the geometry response. Use an actual
// wide/portrait frame of the occupied set during this interval. When the
// native meshes can draw, dissolve the plate once and release both images.
// Neither scroll nor interactions wait on this optional, decorative layer.
export function counterEntry(canvas) {
  let panel, host, seats, compact, showing, timer, wanted, last = -1;
  let arrival, portrait;
  function shot(subject, narrow) {
    return "assets/bh/bar-" + subject + (narrow ? "-m" : "") + ".webp";
  }
  // Visitors who fly past the lane can outrun the image request behind
  // the skin maps. Warm just one 21/26 kB frame once WebGL has been chosen.
  // Never do it in data-saver mode or on the static/reduced-motion path.
  function prime(narrow) {
    if (panel || arrival || globalThis.navigator?.connection?.saveData) return;
    portrait = narrow;
    arrival = new Image();
    arrival.decoding = "async";
    arrival.fetchPriority = "high";
    arrival.src = shot("guests", narrow);
  }
  function clear() {
    clearTimeout(timer);
    timer = null;
    panel?.remove();
    panel = host = seats = showing = wanted = null;
  }
  function prepare(narrow, hostFirst = false) {
    if (panel && compact === narrow) return;
    clear();
    compact = narrow;
    panel = document.createElement("div");
    panel.className = "bar-entry";
    panel.setAttribute("aria-hidden", "true");
    const still = subject => {
      const reuse = subject === "guests" && arrival && portrait === narrow &&
        (!arrival.complete || arrival.naturalWidth);
      const img = reuse ? arrival : new Image();
      img.alt = "";
      img.decoding = "async";
      // A seek should not put this tiny first view behind every texture
      // request. Give priority to just the shot the visitor is entering.
      img.fetchPriority = (subject === "host") === hostFirst ? "high" : "auto";
      img.onload = img.onerror = () => {
        if (wanted && img.parentNode === panel) reveal();
      };
      if (!reuse) img.src = shot(subject, narrow);
      panel.append(img);
      return img;
    };
    seats = still("guests");
    arrival = null;
    host = still("host");
    canvas.after(panel);
  }
  function reveal() {
    const valid = el => el.complete && el.naturalWidth;
    // A previous image may finish after a reversal or disposal. Only use
    // the other angle if the current request has actually failed.
    if (!wanted?.complete) return;
    const selected = valid(wanted) ? wanted : valid(seats) ? seats : valid(host) ? host : null;
    if (!selected || selected === showing) return;
    showing?.classList.remove("selected");
    if (!showing) selected.style.transition = "none";
    clearTimeout(timer);
    timer = null;
    showing = selected;
    host.classList.toggle("selected", selected === host);
    seats.classList.toggle("selected", selected === seats);
    panel.classList.remove("live");
    panel.classList.add("waiting");
    requestAnimationFrame(() => { selected.style.transition = ""; });
  }
  function update(t, x, narrow) {
    const data = canvas.dataset;
    const final = data.kanpai === "ready" && data.bartender === "ready";
    const set = data.bar === "ready" && (final || data.company === "posed" ||
      data.bartender === "base" || data.kanpai === "base");
    if (set) arrival = null;
    if (t <= .24 || x > 1.95 || !document.body.classList.contains("play")) {
      if (panel) clear();
      return;
    }
    const hostShot = x < 0 && t >= 1.278 && t < 1.5;
    const visible = x >= 0 || (t >= .945 && (t < 1.5 || t > 1.89));
    if (set || !visible) {
      wanted = null;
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
    prepare(narrow, hostShot);
    wanted = hostShot ? host : seats;
    reveal();
    if (t !== last) {
      last = t;
      const phase = hostShot ? (t-1.278)/.222 : (t-.945)/.333;
      panel.style.setProperty("--frame", String(1+.036*Math.min(1,Math.max(0,phase))));
    }
  }
  update.prime = prime;
  return update;
}
