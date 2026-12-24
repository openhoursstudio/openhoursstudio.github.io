import { recording } from "./shizuku";

// Single stereo reel: cotton at 0–.86, then the nine-second film at 1.
// The stream and ceramic contact are cut to film times 1.20–5.85 and 7.60.
export function firstCoffee(ctx, destination) {
  const section = document.querySelector?.(".daybreak");
  if (!section) return;
  let clip, requested = false, listening = false, armed = false;
  let cloth, pour, high = 0, resumeAt = 0, lastGesture = -Infinity;
  let activatedAt = -Infinity;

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
        source.stop(now + (document.hidden ? 0 : .046));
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
  function gesture({detail}) {
    if (detail !== "open" && detail !== "close") return;
    quiet();
    high = resumeAt = 0;
    armed = detail === "open" && !document.hidden && ctx.state === "running";
    if (armed) activatedAt = ctx.currentTime;
    // This accent belongs to the hand, never to a later fetch completion.
    if (!clip || document.hidden || ctx.state !== "running" ||
        ctx.currentTime - lastGesture < .32) return;
    lastGesture = ctx.currentTime;
    cloth?.stop();
    cloth = armed ? sound(0, .86, .21) : sound(0, .86, .14, .92);
  }
  function pause() {
    if (!listening) return;
    document.removeEventListener("bh:brew", gesture);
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
        document.hidden || ctx.state !== "running") return pause();
    if (!requested) {
      requested = true;
      recording(ctx, "ichiban", "low").then(buf => {
        if (buf?.duration >= 10) clip = buf;
      });
    }
    if (!listening) {
      listening = true;
      document.addEventListener("bh:brew", gesture);
    }
    if (!armed) return;
    const film = section.querySelector(".first-pour");
    const time = film?.currentTime;
    // On a deliberate replay the prior frame may still be visible until
    // the decoder completes its seek. Don't count it as a new finish.
    if (!high && ctx.currentTime - activatedAt < .45 && (film?.ended || time >= 8.8)) return;
    if (!section.hasAttribute("data-brewing") || !Number.isFinite(time) || film.ended ||
        time >= 8.8 || time < high - .1 || (!clip && time > .85)) {
      armed = false;
      return quiet();
    }
    high = Math.max(time, high);
    if (!clip || film.paused || film.seeking || film.readyState < 3) return quiet();
    // Follow the decoder, including stalls. Resume at the visible frame,
    // never from the beginning of the sound effect.
    const speed = film.playbackRate || 1;
    if (pour && pour.speed === speed &&
        Math.abs(pour.start + (ctx.currentTime - pour.from) * speed - time) < .14) return;
    quiet();
    if (time < resumeAt) return;
    pour = sound(1 + time, 9 - time, .15, speed);
    pour.start = time;
  }
  return { tick, pause };
}
