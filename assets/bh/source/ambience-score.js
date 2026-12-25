import { bedLoop } from "./shizuku";
import { createFoley } from "./foley";
// The first record is the studio nocturne. The original street arrangement
// remains available during a network failure.
// A performance uses the audio clock, independent of the WebGL frame rate.
// Bass note followed by a four-note voicing (Dmaj9 to E9sus in A major).
const harmony = [
  [38, 54, 57, 61, 64],
  [37, 52, 56, 59, 64],
  [35, 50, 54, 57, 61],
  [40, 50, 54, 57, 59],
  [33, 49, 52, 56, 59],
  [32, 52, 56, 59, 64],
  [30, 52, 57, 61, 68],
  [40, 50, 54, 57, 64],
];
// Each bar holds eight swung eighths. A rest leaves space for room tone.
const records = [
  {
    key: 0,
    bpm: 73,
    changes: [0, 1, 2, 3, 4, 5, 6, 3],
    lines: [
      [76, 0, 73, 71, 0, 0, 69, 0],
      [0, 0, 68, 0, 0, 0, 64, 0],
      [66, 0, 69, 0, 0, 73, 71, 0],
      [0, 69, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    key: -2,
    bpm: 65,
    changes: [6, 0, 4, 1, 2, 6, 0, 3],
    lines: [
      [69, 0, 0, 0, 73, 0, 68, 0],
      [66, 0, 0, 0, 0, 0, 0, 0],
      [64, 0, 0, 0, 71, 0, 73, 0],
      [0, 0, 0, 68, 0, 0, 0, 0],
    ],
  },
  {
    key: 3,
    bpm: 88,
    changes: [4, 5, 0, 3, 4, 6, 2, 3],
    lines: [
      [0, 73, 76, 0, 0, 71, 69, 0],
      [68, 0, 0, 71, 0, 76, 0, 0],
      [66, 69, 0, 0, 76, 0, 0, 73],
      [71, 0, 69, 0, 0, 0, 64, 0],
    ],
  },
];
const layers = {
  //             pulse, keys, melody, street noise, treble cutoff
  gate: [0.23, 0.9, 0.74, 0.023, 2650],
  lane: [0.55, 0.7, 0.89, 0.048, 4700],
  bar: [0.78, 1, 0.52, 0.005, 3150],
  hotaru: [0.88, 0.8, 0.91, 0.011, 4650],
  kaede: [0.22, 1, 0.62, 0.006, 3950],
  bloom: [0.14, 0.8, 0.97, 0.003, 5450],
  vinyl: [1.1, 1, 0.98, 0.002, 5950],
  kissaten: [0.19, 0.84, 0.61, 0.003, 3190],
  gallery: [0.64, 0.9, 0.71, 0.006, 3750],
  dawn: [0.08, 0.9, 0.65, 0.004, 3050],
  footer: [0.03, 0.7, 0.54, 0.011, 2140],
};
const hz = (note) => 440 * 2 ** ((note - 69) / 12);
const keyScale = [0, 2, 4, 7, 9, 12];

export function createScore(ctx, locate, camera) {
  function bus(target, value = 1) {
    const node = ctx.createGain();
    node.gain.value = value;
    node.connect(target);
    return node;
  }
  const master = bus(ctx.destination, 0);
  const guard = ctx.createDynamicsCompressor();
  guard.threshold.value = -17;
  guard.ratio.value = 4;
  guard.knee.value = 8;
  guard.connect(master);
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2650;
  filter.Q.value = -2;
  filter.connect(guard);
  const mix = bus(filter, 0.67);
  const voices = records.map((_, i) => bus(mix, i === 0 ? 1 : 0));
  const shizuku = bedLoop(ctx,guard,"shizuku");
  let openingTime;
  let recorded = false;
  // Two damped, offset echoes give the plucks a small stereo room.
  const space = bus(filter, 0.12);
  for (const [pan, seconds] of [
    [-0.7, 0.224],
    [0.7, 0.345],
  ]) {
    const echo = ctx.createDelay(1);
    echo.delayTime.value = seconds;
    const damp = ctx.createBiquadFilter();
    damp.frequency.value = 1850;
    const side = ctx.createStereoPanner();
    side.pan.value = pan;
    mix.connect(echo);
    echo.connect(damp);
    damp.connect(side);
    side.connect(space);
    const feedback = bus(echo, 0.235);
    damp.connect(feedback);
  }
  const wave = (partials) =>
    ctx.createPeriodicWave(
      new Float32Array(partials.length),
      new Float32Array(partials),
    );
  const keys = wave([0, 1, 0.14, 0.08, 0.037, 0.025, 0.013]);
  const felt = wave([0, 1, 0.28, 0.105, 0.065, 0.037, 0.026, 0.008]);
  const bell = wave([0, 1, 0.3, 0.19, 0.04, 0.12, 0.064, 0.015, 0.017]);
  const tape = ctx.createBuffer(
    1,
    Math.floor(ctx.sampleRate * 1.72),
    ctx.sampleRate,
  );
  const samples = tape.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  function filteredNoise(frequency, quality) {
    const cut = ctx.createBiquadFilter();
    cut.type = "bandpass";
    cut.frequency.value = frequency;
    cut.Q.value = quality;
    return cut;
  }
  const foley = createFoley(ctx, guard, tape);
  const brushes = filteredNoise(5600, 0.81);
  brushes.connect(guard);
  function voice(node, start, level, attack, tail, target) {
    const amp = bus(target, 0);
    amp.gain.setValueAtTime(0, start);
    amp.gain.linearRampToValueAtTime(level, start + attack);
    amp.gain.exponentialRampToValueAtTime(0.00005, start + attack + tail);
    node.connect(amp);
    node.start(start);
    node.stop(start + attack + tail + 0.01);
    node.onended = () => {
      amp.disconnect();
      node.disconnect();
    };
  }
  function tone(start, note, table, level, tail, attack = 0.005, drift = 0) {
    const osc = ctx.createOscillator();
    osc.setPeriodicWave(table);
    osc.frequency.value = hz(note);
    osc.detune.setValueAtTime(drift, start);
    osc.detune.setTargetAtTime(0, start, 0.13);
    voice(osc, start, level, attack, tail, voices[track]);
  }
  function beat(start, level, small) {
    if (small) {
      const brush = ctx.createBufferSource();
      brush.buffer = tape;
      voice(brush, start, level * 0.051, 0.002, 0.091, brushes);
    } else {
      const kick = ctx.createOscillator();
      kick.frequency.setValueAtTime(116, start);
      kick.frequency.exponentialRampToValueAtTime(47, start + 0.11);
      voice(kick, start, level * 0.116, 0.004, 0.3, mix);
    }
  }
  let timer = 0,
    suspend = 0,
    next = 0,
    counter = 0,
    track = 0,
    previous = "",
    pace = 73,
    velocity = 0,
    sensitivity = 0,
    lastChoice = -10;
  function playTick(at) {
    const record = records[track];
    const scene = locate();
    const [pulse, volume, lead, air, brightness] = layers[scene] || layers.gate;
    const nativeTrack = track === 0;
    const gain = scene === "vinyl" ? .86 : scene === "lane" ? .63 : scene === "gate" ? .77 : .49;
    const speed = 1 + .014 * velocity * Math.exp(-(ctx.currentTime - sensitivity)*1.45);
    // Prepare the acoustic reprise after the shops, away from first paint.
    // Once decoded, let the two recordings meet on a long release.
    const morning = ["kissaten", "gallery", "dawn", "footer"].includes(scene);
    if (!openingTime && (scene === "vinyl" || morning))
      openingTime = bedLoop(ctx, guard, "asane");
    const invited = foley.speaking();
    const levelNow = nativeTrack ? gain * (invited ? .29 : 1) : 0;
    const day = openingTime?.(morning ? levelNow : 0, invited ? .065 : .82, 1) && morning;
    const night = shizuku(day ? 0 : levelNow, invited ? .065 : .54, speed);
    const active = !!(day || night) && nativeTrack;
    if (active !== recorded) {
      recorded = active;
      voices[0].gain.setTargetAtTime(0,ctx.currentTime,.13);
    }
    if (scene !== previous) {
      filter.frequency.setTargetAtTime(brightness, at, 0.33);
      mix.gain.setTargetAtTime(0.704 - air * 3.1, at, 0.33);
      previous = scene;
    }
    const bar = Math.floor(counter / 8) % 8,
      step = counter % 8;
    const chord = harmony[record.changes[bar]];
    const key = record.key;
    const level = volume * (track === 1 ? 0.92 : 1);
    if (!recorded && (track !== 0 || ctx.currentTime > .72)) {
    if (step === 0 || (step === 5 && track !== 1 && scene !== "footer")) {
      const strong = step === 0;
      const duration = strong ? 3.12 : 1.04;
      for (let n = 1; n < 5; n++) {
        const note = chord[n] + key;
        const volume = level * (strong ? 0.066 : 0.032);
        tone(at + n * 0.014, note, keys, volume, duration, 0.016, n - 2.5);
        // Brief higher strike, like a tine against felt.
        if (strong && n === 4)
          tone(at + 0.04, note + 12, keys, 0.011, 0.44, 0.006, 2.4);
      }
    }
    if (step === 0 || step === 4) {
      const fifth = step === 4 && (bar % 2 || track === 2);
      tone(
        at,
        chord[0] + key + (fifth ? 7 : 0),
        felt,
        step === 0 ? 0.146 : 0.083,
        1.59,
        0.015,
        -4,
      );
    }
    if (step % 4 === 0 || (track === 2 && step === 3)) beat(at, pulse, false);
    if (step % 2 === 1 || step === 6)
      beat(at, pulse * (step === 6 ? 1 : 0.52), true);
    const note = record.lines[bar % 4][step];
    if (note) {
      const high = bar >= 4 && step % 3 === 0 ? 12 : 0;
      tone(
        at,
        note + key + high,
        bell,
        lead * (high ? 0.041 : 0.076),
        1.53,
        0.005,
        7,
      );
    }
    }
    // Drift smoothly towards a brisker walk. Play the odd eighth slightly late.
    const impulse =
      velocity * Math.exp(-(ctx.currentTime - sensitivity) * 1.45);
    pace +=
      (record.bpm + impulse * 22 + (scene === "vinyl" ? 6 : 0) - pace) * 0.32;
    next = at + (30 / pace) * (step % 2 ? 0.91 : 1.09);
    counter = (counter + 1) % 64;
  }
  function clock() {
    const now = ctx.currentTime;
    foley.tick(locate(), camera());
    // Never replay stale transients after throttling or a long shader upload.
    if (next < now) next = now + 0.018;
    while (next < now + 0.22) playTick(next);
    timer = setTimeout(clock, 55);
  }
  const fade = (level, time) => {
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(level, ctx.currentTime, time);
  };
  return {
    async start() {
      clearTimeout(suspend);
      await ctx.resume();
      if (ctx.state !== "running") return false;
      fade(0.87, 0.094);
      if (!timer) clock();
      return true;
    },
    pause(hidden = false) {
      clearTimeout(timer);
      timer = 0;
      clearTimeout(suspend);
      fade(0, 0.026);
      foley.pause();
      if (hidden) ctx.suspend().catch(() => {});
      else suspend = setTimeout(() => ctx.suspend().catch(() => {}), 156);
    },
    traffic: foley.traffic,
    door: foley.door,
    canopy: foley.canopy,
    move(amount) {
      sensitivity = ctx.currentTime;
      velocity = amount;
    },
    choose(i) {
      if (i === track) return;
      // Fade the old chord without clipping long release tails or room echoes.
      for (let index = 0; index < voices.length; index++) {
        const volume = voices[index].gain;
        volume.cancelScheduledValues(ctx.currentTime);
        volume.setTargetAtTime(i === index ? 1 : 0, ctx.currentTime, 0.036);
      }
      track = i;
      counter = 0;
      if (timer) next = ctx.currentTime + 0.045;
    },
    // The pitch answers the chosen row as in Kobra Sound. These tones use
    // the same scale as the current arrangement, including on record change.
    cue(i, kind) {
      if (kind) {
        foley.cue(kind);
        if (kind !== "confirm") return;
      }
      const now = ctx.currentTime;
      if (!timer || now - lastChoice < 0.11) return;
      lastChoice = now;
      const note =
        69 + records[track].key + keyScale[Math.abs(i) % keyScale.length];
      tone(now + 0.004, note, bell, 0.042, 0.46, 0.003, 6);
      if (i === 5) tone(now + 0.096, note + 7, keys, 0.034, 0.59);
    },
  };
}
