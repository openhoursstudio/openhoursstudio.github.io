import { morningRecording as recording } from "./morning-media";

// AudioContext.currentTime leads the sample currently reaching the output.
// Measure that lead while the opt-in soundscape is already running. A stamp
// describes an earlier instant, so project it to the same point as the video.
function outputClock(ctx) {
  const leads = [];
  let stampAt = 0, sampledAt = -Infinity, reliable;
  function reset() {
    leads.length = 0;
    stampAt = 0;
    sampledAt = -Infinity;
    reliable = undefined;
  }
  function sample() {
    if (!ctx.getOutputTimestamp) return;
    const now = ctx.currentTime;
    if (now - sampledAt > .4) reset();
    let stamp;
    try { stamp = ctx.getOutputTimestamp(); } catch { return }
    if (!(stamp?.performanceTime > stampAt) || !(stamp.contextTime > 0)) return;
    const age = (performance.now() - stamp.performanceTime) / 1000;
    if (age < -.05 || age > .25) return;
    const lead = now - (stamp.contextTime + age);
    if (!Number.isFinite(lead)) return;
    stampAt = stamp.performanceTime;
    if (now - sampledAt >= .035 && lead >= 0 && lead <= .18) {
      sampledAt = now;
      leads.push(lead);
      if (leads.length > 5) leads.shift();
      const sorted = leads.slice().sort((a,b) => a-b);
      const median = sorted[Math.floor(sorted.length / 2)];
      if (sorted.filter(value => Math.abs(value - median) <= .012).length >= 3)
        reliable = median;
    }
    // Keep diagnostics independent of filtering and correction.
    return lead;
  }
  function latency() {
    const reported = (ctx.baseLatency || 0) + (ctx.outputLatency || 0);
    return reliable ?? Math.max(0, Math.min(.18, reported));
  }
  return {sample, latency, reset, ready: () => reliable !== undefined};
}

// Single stereo reel: cotton at 0–.86, then the nine-second film at 1.
// The stream and ceramic contact are cut to film times 1.20–5.85 and 7.60.
export function firstCoffee(ctx, destination) {
  const section = document.querySelector?.(".daybreak");
  if (!section) return;
  const film = section.querySelector(".first-pour");
  if (!film) return;
  const clock = outputClock(ctx);
  const stopEvents = ["pause", "waiting", "seeking", "ended", "error"];
  let clip, requested = false, listening = false, armed = false;
  let cloth, pour, high = 0, resumeAt = 0, lastGesture = -Infinity;
  let activatedAt = -Infinity, readyAt = .08, sampleAt = 0;
  // Only for the local playback check. This estimates output clock
  // alignment, not propagation time to a listener's ears.
  function sampleOutput(time, lead) {
    if (lead === undefined) return;
    if (!document.documentElement?.hasAttribute("data-cup-check") || ctx.currentTime < sampleAt) return;
    sampleAt = ctx.currentTime + .2;
    const delta = pour.start + (ctx.currentTime - lead - pour.from) * pour.speed - time;
    if (Number.isFinite(delta)) document.dispatchEvent(new CustomEvent("bh:cup-offset", {detail: delta}));
  }

  function sound(offset, length, level, speed = 1) {
    const source = ctx.createBufferSource(), amp = ctx.createGain();
    const t = ctx.currentTime;
    source.buffer = clip;
    source.playbackRate.value = speed;
    amp.gain.value = 0;
    amp.gain.setTargetAtTime(level, t, .011);
    source.connect(amp).connect(destination);
    source.onended = () => {
      source.disconnect();
      amp.disconnect();
    };
    source.start(t, offset, length);
    return {
      from: t, speed,
      stop() {
        const now = ctx.currentTime;
        amp.gain.setTargetAtTime(0, now, .009);
        source.stop(now + (document.hidden || ctx.state !== "running" ? 0 : .046));
      },
    };
  }
  function quiet() {
    if (!pour) return;
    // Keep a high-water mark if the audio clock runs ahead of a stalled
    // frame. Don't hit the cup twice when that frame eventually moves.
    resumeAt = Math.max(resumeAt, pour.start + (ctx.currentTime - pour.from) * pour.speed);
    pour.stop();
    pour = undefined;
  }
  function arm(enabled) {
    quiet();
    high = resumeAt = 0;
    armed = enabled && !document.hidden;
    if (armed) activatedAt = ctx.currentTime;
  }
  function stateChanged() {
    if (ctx.state !== "running") {
      clock.reset();
      readyAt = ctx.currentTime + .08;
      cloth?.stop();
      cloth = undefined;
    }
    sync();
  }
  function gesture({detail}) {
    if (detail !== "open" && detail !== "close" && detail !== "replay") return;
    arm(detail !== "close");
    // A user action can unlock the same opted-in graph after a phone call.
    if (!document.hidden && (ctx.state === "interrupted" || ctx.state === "suspended"))
      ctx.resume().catch(() => {});
    // This accent belongs to the hand, never to a later fetch completion.
    if (detail === "replay" || !clip || document.hidden || ctx.state !== "running" ||
        ctx.currentTime - lastGesture < .32) return;
    lastGesture = ctx.currentTime;
    cloth?.stop();
    cloth = armed ? sound(0, .86, .21) : sound(0, .86, .14, .92);
  }
  function pause() {
    if (!listening) return;
    clock.reset();
    // The score detaches us before suspending the context on pagehide.
    // Its next resume can precede the device's first output timestamp.
    readyAt = ctx.currentTime + .08;
    document.removeEventListener("bh:brew", gesture);
    for (const event of stopEvents) film.removeEventListener(event, quiet);
    film.removeEventListener("playing", sync);
    ctx.removeEventListener("statechange", stateChanged);
    listening = armed = false;
    quiet();
    cloth?.stop();
    cloth = undefined;
  }
  function tick(view) {
    // Small landscape screens use the unpinned layout even with motion
    // enabled. The site preference, not the pin, governs this gesture.
    if (!view || !document.body.classList.contains("play") ||
        view.approach < -.72 || view.aperture < .48 || view.remaining < .24 ||
        document.hidden || ctx.state === "closed") return pause();
    if (!requested) {
      requested = true;
      recording(ctx, "ichiban").then(buf => {
        if (buf?.duration >= 10) clip = buf;
      });
    }
    if (!listening) {
      listening = true;
      document.addEventListener("bh:brew", gesture);
      // Silence a buffer gap immediately instead of waiting for the
      // ambient score's 55 ms clock. Listen only while opted in, in view.
      for (const event of stopEvents) film.addEventListener(event, quiet);
      film.addEventListener("playing", sync);
      ctx.addEventListener("statechange", stateChanged);
      // Sound switched on mid-shot, or a suspended tab became visible.
      arm(section.hasAttribute("data-brewing"));
    }
    sync();
  }
  function sync() {
    if (document.hidden || ctx.state !== "running") return quiet();
    const lead = ctx.currentTime >= readyAt ? clock.sample() : undefined;
    if (!armed) return;
    const time = film.currentTime;
    // On a deliberate replay the prior frame may still be visible until
    // the decoder completes its seek. Don't count it as a new finish.
    if (!high && ctx.currentTime - activatedAt < .45 && (film.ended || time >= 8.8)) return;
    if (!section.hasAttribute("data-brewing") || !Number.isFinite(time) || film.ended ||
        time >= 8.8 || time < high - .1) {
      armed = false;
      return quiet();
    }
    high = Math.max(time, high);
    const speed = film.playbackRate;
    // On cold start and after interruptions a context may already report
    // "running" while its output clock is stationary and latency is zero.
    if (!clip || ctx.currentTime < readyAt || film.paused || film.seeking ||
        film.readyState < 3 || !(speed > 0)) return quiet();
    // The muted film has its own clock. Start at the sample that belongs
    // to the frame expected when this buffer reaches the output device.
    // If the visitor taps immediately, use the quiet lead-in to collect a
    // few stamps. This never delays the cloth or the video itself.
    if (!pour && ctx.getOutputTimestamp && !clock.ready() && time < .24) return;
    const latency = clock.latency();
    const at = time + latency * speed;
    const drift = pour ? pour.start + (ctx.currentTime - pour.from - latency) * pour.speed - time : null;
    if (pour && pour.speed === speed && Math.abs(drift) < .075) return sampleOutput(time, lead);
    quiet();
    if (at < resumeAt || at >= 9) return;
    pour = sound(1 + at, 9 - at, .15, speed);
    pour.start = at;
    if (document.documentElement?.hasAttribute("data-cup-check")) {
      document.dispatchEvent(new CustomEvent("bh:cup-clock", {
        detail: { time, offset: 1 + at, drift, latency },
      }));
    }
  }
  return { tick, pause };
}
