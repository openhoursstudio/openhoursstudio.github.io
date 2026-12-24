import { cuts, fade, last, place, shot } from "./route";

// [transmission in dB, low-pass corner, bearing of the street in the room].
// The open ramen counter lets more of the lane through than the record shop.
// Pans face back towards the street, opposite the side of the storefront.
const rooms = {
  bar:      [-16,  890, -.32],
  hotaru:   [-12, 1440,  .27],
  kaede:    [-15, 1050, -.25],
  bloom:    [-13, 1240,  .32],
  vinyl:    [-19,  720, -.29],
  kissaten: [-14, 1080,  .25],
};
const lane = { gain: 1, hz: 5250, pan: 0, narrow: 0 };
const silk = { ...lane, hz: 3450 };
const dry = { ...lane, gain: 0, hz: 720 };

// Signed distance in viewport heights. The nearest left and right intervals
// use the *same* curve, so a stopped, reversed or skipped crossing cannot
// leave a door latched open. Before #walk, the first pull uses 5.65 heights.
export function rainRoom(scene, travel, position, cinema) {
  if (scene === "gate") return silk;
  if (scene !== "lane" && !rooms[scene]) return dry;
  let room = scene, distance = Infinity, clearing = 1;
  if (cinema && position < 0) {
    room = "bar";
    distance = (travel - .956) * 5.65;
  } else if (cinema) {
    const i = shot(position);
    const left = position - (cuts[i - 1] ?? -Infinity);
    const right = (cuts[i] ?? Infinity) - position;
    const outside = i % 2;
    room = place[outside ? i + (left < right ? -1 : 1) : i];
    distance = Math.min(left, right) * (outside ? -1 : 1);
    // The rain clears as we approach the last café's screen.
    clearing = 1 - fade(position, last - 1.65, last - .6);
  }
  if (room === "lane" || distance <= -.31) return lane;
  const [db, cutoff, side] = rooms[room];
  const depth = fade(distance, -.31, .49);
  return {
    gain: clearing * 10 ** (db * depth / 20),
    hz: lane.hz * (cutoff / lane.hz) ** depth,
    pan: side * depth,
    narrow: .83 * depth,
  };
}

// One route for every outdoor source, including sounds already in flight.
// Narrow a stereo field towards a distant opening using a mono downmix.
// Branch gains always sum to the requested level, including during ramps.
export function streetBus(ctx, destination) {
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.Q.value = -3;
  const wide = ctx.createGain(), mono = ctx.createGain();
  mono.channelCount = 1;
  mono.channelCountMode = "explicit";
  const bearing = ctx.createStereoPanner();
  filter.connect(wide).connect(bearing);
  filter.connect(mono).connect(bearing);
  bearing.connect(destination);
  wide.gain.value = mono.gain.value = 0;
  let previous;
  return {
    input: filter,
    set(next) {
      if (previous && previous.gain === next.gain && previous.hz === next.hz &&
          previous.narrow === next.narrow && previous.pan === next.pan) return;
      const t = ctx.currentTime;
      const tune = (param, value) => {
        if (previous) param.setTargetAtTime(value, t, .082);
        else {
          // On a direct link or a silent seek, resume at the new position.
          param.cancelScheduledValues(t);
          param.setValueAtTime(value, t);
        }
      };
      tune(wide.gain, next.gain * (1 - next.narrow));
      tune(mono.gain, next.gain * next.narrow);
      tune(filter.frequency, next.hz);
      tune(bearing.pan, next.pan);
      previous = next;
    },
    reset() { previous = undefined; },
  };
}
