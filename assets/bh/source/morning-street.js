import { morningRecording as recording } from "./morning-media";
import { streetBus } from "./rain-room";
import { firstCoffee } from "./ichiban-sound";

// asagao.mp3 is one stereo reel. The first 1.7 s hold a cedar screen.
// Matching handles on both sides of the 22 s loop keep MP3 padding,
// the door and the encoder's cold start out of the street ambience.
const begin = 2, end = 24;
const ease = x => {
  const u = Math.max(0, Math.min(1, x));
  return u * u * (3 - 2 * u);
};
const silent = { gain: 0, hz: 840, pan: 0, narrow: .75 };

export function morningStreet(ctx, destination) {
  const coffee = firstCoffee(ctx, destination);
  let clip, pending = false, bed, door, previous;
  let rest = Infinity, offset = begin, started, lastSlide = -Infinity;

  function start(t) {
    const bus = streetBus(ctx, destination);
    bus.set(silent);
    const source = ctx.createBufferSource();
    source.buffer = clip;
    source.loop = true;
    source.loopStart = begin;
    source.loopEnd = end;
    source.connect(bus.input);
    source.start(t, offset);
    started = t;
    bed = { source, bus };
  }
  function release(t, delay) {
    offset = begin + ((offset - begin + t - started) % (end - begin));
    bed.source.stop(t + delay);
    bed = undefined;
    rest = Infinity;
  }
  function hush(t) {
    if (!door) return;
    door.gain.setTargetAtTime(0, t, .018);
    door = undefined;
  }
  function slide(t, opening, duck) {
    if (t - lastSlide < 1.45) return;
    lastSlide = t;
    const source = ctx.createBufferSource();
    source.buffer = clip;
    source.playbackRate.value = opening ? 1.08 : .93;
    const amp = ctx.createGain();
    amp.gain.value = (opening ? .25 : .16) * duck;
    source.connect(amp).connect(destination);
    door = amp;
    source.onended = () => {
      if (door === amp) door = undefined;
      source.disconnect();
      amp.disconnect();
    };
    source.start(t, .05, 1.65);
  }
  function tick(view, duck = 1) {
    coffee?.tick(view);
    const t = ctx.currentTime;
    if (view && !pending) {
      // The score calls tick only after opt-in. Decode on approach, never
      // play from a promise callback that might outlive the scene or tab.
      pending = true;
      recording(ctx, "asagao", "low").then(buf => {
        if (buf?.duration >= end) clip = buf;
      });
    }
    if (!clip) return;
    const visible = view && ease((view.approach + .95) / .77) * ease(view.remaining / .9);
    if (!visible) {
      previous = undefined;
      hush(t);
      if (!bed) return;
      if (rest === Infinity) {
        bed.bus.set(silent);
        rest = t + .55;
      } else if (t >= rest) release(t, 0);
      return;
    }
    if (!bed) start(t);
    rest = Infinity;
    const gap = view.aperture;
    // Let high frequencies and the stereo image through as the doors part.
    // Going backwards restores the same occlusion at every position.
    bed.bus.set({
      gain: (.021 + .098 * gap) * visible * duck,
      hz: 840 * 14 ** gap,
      narrow: .75 * (1 - gap),
      pan: 0,
    });
    // Never replay the movement on a deep link, resize to static layout,
    // jump across a whole scene, late decode or resume after a silent seek.
    if (view.moving && previous && t - previous.time < .33 &&
        Math.abs(gap - previous.gap) < .82) {
      if (previous.gap < .085 && gap >= .085) slide(t, true, duck);
      if (previous.gap > .73 && gap <= .73) slide(t, false, duck);
    }
    previous = view.moving ? { gap, time: t } : undefined;
  }
  function pause() {
    coffee?.pause();
    previous = undefined;
    const t = ctx.currentTime;
    hush(t);
    if (!bed) return;
    bed.bus.set(silent);
    release(t, document.hidden ? 0 : .12);
  }
  return { tick, pause };
}
