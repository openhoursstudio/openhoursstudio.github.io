// The audio context is created only after the visitor opts in.
// Stereo instrument and rain masters never contend with the first 3D frame.
export function recording(ctx, name, priority = "auto") {
  return fetch("assets/bh/" + name + ".mp3", { priority })
    .then((r) => {
      if (!r.ok) throw Error("Missing studio recording");
      return r.arrayBuffer();
    })
    .then((bytes) => ctx.decodeAudioData(bytes))
    .catch(() => null);
}

export function bedLoop(ctx, destination, name, trim = 0) {
  const level = ctx.createGain();
  level.gain.value = 0;
  level.connect(destination);
  let sample, last = -1;
  recording(ctx, name).then((buffer) => {
    if (!buffer || ctx.state === "closed") return;
    sample = ctx.createBufferSource();
    sample.buffer = buffer;
    sample.loop = true;
    sample.loopEnd = buffer.duration - trim;
    sample.connect(level);
    sample.start();
  });
  return (gain, response, speed = 1) => {
    if (!sample) return false;
    if (Math.abs(last - gain) > .0001) {
      level.gain.setTargetAtTime(gain,ctx.currentTime,response);
      last = gain;
    }
    if (Math.abs(sample.playbackRate.value - speed) > .002)
      sample.playbackRate.setTargetAtTime(speed,ctx.currentTime,.45);
    return true;
  };
}

// Five independent Japanese recommendations. Three voices share a trimmed
// 24 kHz mono reel with silent guards around every edit.
export const picks = {
  bar: [0,2.88],
  hotaru: [3.52,2.81],
  kaede: [6.9,2.64],
  bloom: [10.02,3.01],
  vinyl: [13.57,2.83],
};
