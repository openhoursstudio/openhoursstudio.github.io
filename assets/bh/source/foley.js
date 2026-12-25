import lines from "./speech-cues.json";
import { bedLoop, recording, picks } from "./shizuku";
import { rainRoom, streetBus } from "./rain-room";
import { morningStreet } from "./morning-street";
import { casting, resetCast, voiceStart, voiceStop } from "./performance";
// Stereo rain under the eaves with localized contact sounds. A single
// Web Audio clock feeds this layer and the music. No camera-frame timers.
const random = (a, b) => a + (b - a) * Math.random();
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (x, a, b) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

// shikii.mp3, 24 kHz mono. Offset, duration (including silent guards), gain.
// The shop windows hold ice, a hot pan, china, wrapping paper, sleeves and a pour.
const doorstep = {
  open: [0, 1, .14],
  close: [1, .8, .14],
  bell: [1.8, 1.6, .045],
  bar: [3.4, .9, .13],
  hotaru: [4.3, 1.8, .13],
  kaede: [6.1, .6, .16],
  bloom: [6.7, 1.3, .18],
  vinyl: [8, 1, .17],
  kissaten: [9, 2.4, .14],
};

// Synthesize a small set of impact responses once, then vary pitch, position
// and amplitude. Each mode is a damped oscillator with its own decay time.
function contacts(ctx) {
  const sr = 24000;
  function strike(duration, modes, noise = 0, softness = 0.49) {
    const sample = ctx.createBuffer(1, Math.ceil(duration * sr), sr);
    const a = sample.getChannelData(0);
    let rough = 0;
    if (noise)
      for (let i = 0; i < Math.min(0.075 * sr, a.length); i++) {
        rough += (random(-1, 1) - rough) * softness;
        a[i] = rough * noise * Math.exp(-i / (sr * 0.009));
      }
    for (const [hz, level, decay] of modes) {
      const damp = Math.exp(-1 / (sr * decay)),
        feedback = 2 * damp * Math.cos((2 * Math.PI * hz) / sr);
      let prev = 0,
        last = level * Math.sin((2 * Math.PI * hz) / sr);
      for (let i = 1; i < a.length; i++) {
        a[i] += last;
        const value = feedback * last - damp * damp * prev;
        prev = last;
        last = value;
      }
    }
    for (let i = 0; i < a.length; i++)
      a[i] *= Math.min(1, i / 15, (a.length - i - 1) / 90);
    return sample;
  }
  return {
    // Thin silk, the inner edge of the wooden rail, and heel on soaked stone.
    canopy: strike(
      0.066,
      [
        [342, 0.53, 0.008],
        [718, 0.32, 0.005],
        [1476, 0.15, 0.003],
      ],
      0.74,
    ),
    latch: strike(
      0.29,
      [
        [139, 0.45, 0.039],
        [323, 0.31, 0.023],
        [788, 0.13, 0.01],
        [1007, 0.12, 0.02],
      ],
      0.53,
      0.39,
    ),
    step: strike(
      0.22,
      [
        [83, 0.44, 0.037],
        [143, 0.25, 0.023],
        [360, 0.14, 0.012],
      ],
      0.68,
      0.22,
    ),
    // Two close modes produce natural beating as the bell rings down.
    bell: strike(
      1.82,
      [
        [1150, 0.42, 0.3],
        [1156, 0.28, 0.26],
        [2382, 0.23, 0.158],
        [3872, 0.1, 0.071],
      ],
      0.12,
    ),
    porcelain: strike(
      0.54,
      [
        [1740, 0.37, 0.09],
        [2810, 0.22, 0.059],
        [4210, 0.17, 0.028],
      ],
      0.34,
    ),
    glass: strike(
      1.04,
      [
        [948, 0.37, 0.21],
        [1650, 0.18, 0.11],
        [3885, 0.11, 0.08],
      ],
      0.18,
    ),
    click: strike(
      0.11,
      [
        [658, 0.34, 0.015],
        [1040, 0.14, 0.006],
      ],
      0.41,
    ),
    // An air bubble pinched off at impact rises sharply in pitch.
    drop: (() => {
      const s = strike(0.055, [], 0.35, 0.8),
        a = s.getChannelData(0);
      for (let i = 0; i < a.length; i++) {
        const t = i / sr;
        a[i] +=
          Math.min(1, 2100 * t) *
          0.46 *
          Math.exp(-120 * t) *
          Math.sin(2 * Math.PI * t * (1240 + 13700 * t));
      }
      return s;
    })(),
  };
}

export function createFoley(ctx, destination, noise) {
  // Start the short dialogue reel before the beds and invitations. No
  // audio fetch runs before opt-in. The gesture still works offline.
  let voices;
  const voiceLoad = recording(ctx, "yokocho", "high").then(buffer => {
    voices = buffer;
  });
  const samples = contacts(ctx);
  const now = () => ctx.currentTime;
  const gain = (level = 0) => {
    const n = ctx.createGain();
    n.gain.value = level;
    return n;
  };
  const shape = (type, f, q) => {
    const n = ctx.createBiquadFilter();
    n.type = type;
    n.frequency.value = f;
    n.Q.value = q;
    return n;
  };
  const field = gain(1);
  field.connect(destination);
  const street = streetBus(ctx, destination);
  const dawn = morningStreet(ctx, destination);
  // Quiet wall reflections in the narrow street. No feedback loop.
  for (const direction of [-1, 1]) {
    const delay = ctx.createDelay(0.1),
      pan = ctx.createStereoPanner();
    delay.delayTime.value = direction < 0 ? 0.045 : 0.073;
    pan.pan.value = direction * 0.75;
    field
      .connect(delay)
      .connect(shape("lowpass", 2770, 0.4))
      .connect(pan)
      .connect(gain(0.105))
      .connect(destination);
  }
  const live = new Set();
  function send(source, amp, pan, time, length, shaper, offset, target = field) {
    const side = ctx.createStereoPanner();
    if (typeof pan === "number") side.pan.value = pan;
    else pan(side.pan);
    if (shaper) source.connect(shaper).connect(amp);
    else source.connect(amp);
    amp.connect(side).connect(target);
    live.add(source);
    source.onended = () => {
      source.disconnect();
      shaper?.disconnect();
      amp.disconnect();
      side.disconnect();
      live.delete(source);
    };
    if (offset != null) source.start(time, offset, length);
    else {
      source.start(time, source.loop ? random(0, noise.duration) : 0);
      source.stop(time + length);
    }
  }
  function hit(key, vol, pan = 0, pitch = 1, delay = 0, target) {
    if (live.size >= 28) return;
    const source = ctx.createBufferSource();
    source.buffer = samples[key];
    source.playbackRate.value = pitch * random(0.976, 1.025);
    send(
      source,
      gain(vol),
      pan,
      now() + delay,
      source.buffer.duration / source.playbackRate.value + 0.003,
      undefined, undefined, target,
    );
  }
  function air(freq, q, vol, attack, duration, pan, delay = 0, end = freq, target) {
    if (live.size >= 28) return;
    const start = now() + delay,
      amp = gain(),
      n = ctx.createBufferSource();
    const band = shape("bandpass", freq, q);
    n.buffer = noise;
    n.loop = true;
    band.frequency.setValueAtTime(freq, start);
    band.frequency.exponentialRampToValueAtTime(end, start + duration);
    amp.gain.setValueAtTime(0, start);
    amp.gain.linearRampToValueAtTime(vol, start + attack);
    amp.gain.exponentialRampToValueAtTime(0.00003, start + duration);
    send(n, amp, pan, start, duration + 0.01, band, undefined, target);
  }
  // Stereo pavement wash, lower distant city murmur and close steam all
  // attenuate separately under cover. Unequal loop periods avoid fixed beats.
  function bed(type, frequency, q, rate, target = destination) {
    const level = gain(),
      band = shape(type, frequency, q);
    band.connect(level).connect(target);
    for (const direction of [-1, 1]) {
      const src = ctx.createBufferSource(),
        side = ctx.createStereoPanner();
      src.buffer = noise;
      src.loop = true;
      src.playbackRate.value = rate * (1 + 0.0197 * direction);
      side.pan.value = direction * 0.91;
      src.connect(side).connect(band);
      src.start(0, random(0, noise.duration));
    }
    let old = -1;
    return (value, tau = 0.16) => {
      if (Math.abs(old - value) < 0.00015) return;
      level.gain.setTargetAtTime(value, now(), tau);
      old = value;
    };
  }
  const eaves = bedLoop(ctx, street.input, "kosame");
  let narrator;
  const spoken = new Set();
  const invitations = {
    gate: [.124,2.29], kissaten: [3.47,4.88], footer: [9.51,1.76],
  };
  recording(ctx, "amayo").then(buf => { narrator = buf; });
  const regular = recording(ctx, "okyaku");
  let requestNo = 0, priorityUntil = 0;
  const wet = bed("bandpass", 1580, 0.41, 0.81, street.input),
    city = bed("lowpass", 503, 0.64, 0.53, street.input);
  const kettle = bed("bandpass", 4770, 1.32, 1.08),
    rail = bed("bandpass", 617, 1.61, 0.71);
  const engine = bed("lowpass", 143, 0.81, 0.39, street.input);
  let greetingAt = Infinity, lastScene = "",
    lastPaper = 0,
    nextDrop = 0,
    nextDetail = 0,
    nextStep = 0,
    lastY = 0,
    walked = 0,
    foot = 1;
  let lastDoor = null,
    lastLatch = -10,
    lastBell = -10,
    slideTime = -10,
    friction = 0;
  let loadingShops = false, shopReel, nearby;
  const heard = new Map();
  function detail(key, pan, end, cooldown, speed = 1) {
    const t = now();
    if (!shopReel || !doorstep[key] || live.size >= 28 ||
        t - (heard.get(key) ?? -10) < cooldown) return;
    heard.set(key, t);
    const [offset, length, level] = doorstep[key];
    const source = ctx.createBufferSource();
    source.buffer = shopReel;
    source.playbackRate.value = speed;
    const amp = gain(level * (activeSpeech.length || t < priorityUntil ? .35 : 1));
    send(source, amp, p => {
      p.setValueAtTime(pan, t);
      p.linearRampToValueAtTime(end, t + length / speed);
    }, t, length, shape("lowpass", 6800, .45), offset);
    return { amp, until: t + length / speed };
  }
  function door({ slide, z, side = 1, shop }) {
    if (document.hidden || ctx.state !== "running") return;
    const t = now();
    const prev = lastDoor;
    lastDoor = { slide, z, t };
    // A quick retreat or jump to another door should bury the counter sound.
    if (nearby && (prev?.z !== z || slide < .53)) {
      if (nearby.until > t) nearby.amp.gain.setTargetAtTime(0, t, .055);
      nearby = null;
    }
    if (!prev || prev.z !== z || t - prev.t > 0.38) return;
    const delta = slide - prev.slide;
    if (Math.abs(delta) < 0.0008) return;
    const opening = delta > 0;
    const speed = clamp((Math.abs(delta) / Math.max(0.016, t - prev.t)) * 0.34);
    friction = (0.036 + 0.106 * speed) * (shopReel ? .45 : 1);
    slideTime = t;
    const crossed = mark => opening ? prev.slide <= mark && slide > mark
      : prev.slide >= mark && slide < mark;
    if (shopReel) {
      if (crossed(opening ? .09 : .33)) {
        const from = side * .06, to = side * .34;
        detail(opening ? "open" : "close", opening ? from : to,
          opening ? to : from, .8, .91 + .2 * speed);
      }
      if (opening && crossed(.72) && shop) {
        const sound = detail(shop, side * .32, side * .12, 6);
        if (sound) nearby = sound;
      }
    }
    // The stop thuds on contact, even for an interrupted reverse scrub.
    if (
      t - lastLatch > 0.19 &&
      crossed(opening ? .97 : .03)
    ) {
      lastLatch = t;
      hit(
        "latch",
        (0.104 + speed * 0.048) * (shopReel ? .46 : 1),
        opening ? 0.38 : -0.09,
        opening ? 0.91 : 1.04,
      );
      if (!shopReel) hit("click", 0.048, -0.22, 1.3, 0.039);
    }
    if (opening && crossed(.34) && t - lastBell > 1.3) {
      lastBell = t;
      const pitch = 1 + 0.1 * Math.sin(z * 1.57);
      if (shopReel) {
        if (shop === "kaede" || shop === "bloom" || shop === "kissaten")
          detail("bell", side * .27, side * .19, 2.4, pitch);
        return;
      }
      hit("bell", 0.065, 0.36, pitch);
      hit("bell", 0.028, 0.24, pitch * 0.995, 0.113);
    }
  }
  let lastPass = -10;
  function traffic({ duration = 3.5, direction = 1 } = {}) {
    const t = now(),
      d = Math.max(1.2, Math.min(7, duration)),
      sign = direction < 0 ? -1 : 1;
    if (t - lastPass < d * 0.65) return;
    lastPass = t;
    // Wheel spray arriving at the window, then a second, lower pass from
    // the rear axle. The pan and low engine sweep peak under the headlights.
    const across = (pan) => {
      pan.setValueAtTime(-sign * 0.9, t);
      pan.linearRampToValueAtTime(sign * 0.85, t + d * 0.8);
    };
    air(895, 0.54, 0.097, d * 0.41, d, across, 0, 490, street.input);
    air(2230, 0.84, 0.042, d * 0.39, d * 0.86, across, 0.105, 1740, street.input);
    const motor = ctx.createOscillator(),
      amp = gain();
    const f = random(119, 143);
    motor.frequency.setValueAtTime(f, t);
    motor.frequency.exponentialRampToValueAtTime(f * 0.85, t + d * 0.59);
    motor.frequency.linearRampToValueAtTime(f * 0.78, t + d);
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(0.041, t + d * 0.42);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
    send(motor, amp, across, t, d + 0.01, undefined, undefined, street.input);
  }
  let lastCue = -1;
  let voiceRoom = "",
    lastVoice = -10,
    activeSpeech = [];
  function say(id, level, pan, t, recording = voices, pick) {
    if (!recording || (!pick && now()<priorityUntil) || document.hidden || ctx.state !== "running") return;
    const [at, duration] = pick || lines[id];
    const src = ctx.createBufferSource(),
      amp = gain(),
      side = ctx.createStereoPanner();
    const room = shape("lowpass", id >= 3 && id <= 6 ? 3840 : 6800, 0.56);
    side.pan.value = pan;
    src.buffer = recording;
    src.connect(room).connect(amp).connect(side).connect(field);
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(level, t + 0.036);
    amp.gain.setValueAtTime(level, t + duration);
    amp.gain.linearRampToValueAtTime(0, t + duration + 0.09);
    live.add(src);
    activeSpeech.push([src, amp]);
    if (id === -2) showLine(src, voiceRoom);
    src.onended = () => {
      if (id === -2) showLine(src);
      live.delete(src);
      activeSpeech = activeSpeech.filter(([s]) => s !== src);
      src.disconnect();
      amp.disconnect();
      side.disconnect();
      room.disconnect();
    };
    src.start(t, Math.max(0, at - 0.05), duration + 0.13);
    if (!pick) voiceStart(ctx, id, t);
  }
  let localVoice;
  function showLine(source, scene = "") {
    if (source && !scene && localVoice !== source) return;
    if (!scene && !localVoice) return;
    localVoice = scene ? source : undefined;
    document.dispatchEvent(new CustomEvent("bh-local-voice", { detail: scene }));
  }
  function hush() {
    showLine();
    requestNo++;
    voiceRoom = "";
    voiceStop(ctx);
    const t = now();
    for (const [s, amp] of activeSpeech) {
      amp.gain.cancelScheduledValues(t);
      amp.gain.setTargetAtTime(0, t, 0.024);
      s.stop(t + 0.11);
    }
    activeSpeech = [];
  }
  // Level and pan by reel index. Schedule double lines from one audio
  // timestamp so the bartender's second phrase cannot drift from the first.
  const mix = [
    [.39, -.08], [.32, -.28], [.31, .27],
    [.22, -.224], [.22, -.224], [.22, .18], [.22, .18],
    [.35, .07], [.32, .065], [.29, .11], [.29, .11], [.39, -.08],
  ];
  function speak(cues, room, at) {
    hush();
    voiceRoom = room;
    const number = requestNo;
    const start = () => {
      if (!voices || requestNo !== number || document.hidden || ctx.state !== "running") return;
      // A late decode may join during a bow or the 50 ms audio handle.
      // After that point let the silent performance finish, with no replay.
      const late = Math.max(0, now() - (at + cues[0][1]));
      if (late > .04) return;
      for (const [id, delay] of cues) {
        const [level, pan] = mix[id];
        say(id, level, pan, at + delay + late);
      }
    };
    if (voices) start();
    else if (voices === undefined) voiceLoad.then(start);
  }
  function cue(kind) {
    const t = now();
    if (kind.startsWith("regular-")) {
      const room = kind.slice(8), bounds = picks[room];
      if (!bounds || (voiceRoom === room && t < priorityUntil)) return;
      hush();
      resetCast();
      voiceRoom = room;
      const number = requestNo;
      priorityUntil = t + 2;
      regular.then(buffer => {
        if (number !== requestNo) return;
        priorityUntil = 0;
        if (!buffer || document.hidden || ctx.state !== "running" || now()-t > 2) return;
        priorityUntil = now() + bounds[1];
        lastVoice = priorityUntil;
        say(-1, .7, room === "hotaru" ? -.18 : .18, now(), buffer, bounds);
      });
      return;
    }
    const cues = casting[kind];
    if (cues) {
      const room = kind === "greet" || kind === "morning" ? "lane" :
        kind === "welcome" ? "hotaru" : kind === "coffee" ? "kaede" : "bar";
      // A jump can reach the new face before the 55 ms score tick changes
      // rooms. Never let a previous room's narration swallow the welcome.
      if (voiceRoom && voiceRoom !== room) {
        priorityUntil = 0;
        lastVoice = -10;
      }
      // act() has already armed a silent fallback. A recommendation that
      // owns the room must not appear to come from an unrelated face.
      if (t < priorityUntil) return resetCast();
      if (kind.startsWith("talk")) {
        if (t - lastVoice <= 1.49) return resetCast();
        lastVoice = t;
      } else if (kind === "host") lastVoice = t + 1;
      else if (kind === "coffee" || kind === "welcome") lastVoice = t;
      speak(cues, room, t);
    } else {
      // Debounce surface contacts independently of on-camera dialogue.
      if (t - lastCue < 0.068) return;
      lastCue = t;
    }
    if (kind === "greet" || kind === "morning") {
      air(1040, 1.7, 0.049, 0.09, 0.26, 0.09, 0.085, 2750);
    } else if (kind === "cheers") {
      hit("glass", 0.284, 0.07, 1.18, 0.829);
      hit("glass", 0.145, -0.18, 1.42, 0.874);
    } else if (cues) {
      return;
    } else if (kind === "beerTap") {
      hit("glass", 0.26, 0.21, 0.92);
      air(5190, 1.56, 0.053, 0.09, 0.76, 0.21, 0.1, 3110);
    } else if (kind === "splash") {
      hit("drop", 0.24, 0.03, 0.66);
      hit("drop", 0.142, -0.085, 1.07, 0.052);
      air(1470, 1.27, 0.096, 0.015, 0.187, 0.035, 0.005, 4460);
    } else if (kind === "lamp") {
      hit("canopy", 0.152, 0.29, 0.78);
      hit("bell", 0.134, 0.32, 1.46, 0.17);
      hit("bell", 0.062, 0.24, 1.63, 0.65);
    } else if (kind === "pet") {
      const start = t + 0.083,
        src = ctx.createOscillator(),
        env = gain();
      src.setPeriodicWave(
        ctx.createPeriodicWave(
          new Float32Array(6),
          new Float32Array([0, 0.75, 0.35, 0.29, 0.09, 0.04]),
        ),
      );
      src.frequency.setValueAtTime(507, start);
      src.frequency.linearRampToValueAtTime(793, start + 0.102);
      src.frequency.exponentialRampToValueAtTime(448, start + 0.408);
      env.gain.linearRampToValueAtTime(0.088, start + 0.11);
      env.gain.exponentialRampToValueAtTime(0.001, start + 0.428);
      send(src, env, -0.25, start, 0.443, shape("bandpass", 1420, 1.4));
    } else if (kind === "drink") {
      hit("click", 0.096, -0.32);
      hit("latch", 0.145, -0.31, 1.42, 0.156);
      hit("glass", 0.056, -0.27, 1.27, 0.172);
      hit("latch", 0.048, -0.28, 1.61, 0.25);
    } else if (kind === "stamp" || kind === "queue") {
      hit("step", 0.153, 0.11, 1.36);
      hit("latch", 0.117, 0.1, 0.95, 0.021);
      air(1735, 0.84, 0.082, 0.022, 0.118, 0.24, 0.049, 3270);
    } else if (kind === "petal") {
      air(3760, 0.75, 0.071, 0.036, 0.223, 0.32, 0, 1460);
      air(2440, 1.35, 0.061, 0.025, 0.17, -0.16, 0.057, 3970);
    } else if (kind === "record") {
      hit("click", 0.124, 0.2, 0.61);
      air(3270, 0.78, 0.057, 0.003, 0.147, 0.28, 0.012, 1160);
    } else if (kind === "dish") {
      hit("click", 0.139, -0.29, 0.87);
      hit("porcelain", 0.045, 0.28, 0.86, 0.075);
    } else {
      hit("click", 0.084, random(-0.12, 0.12), random(0.89, 1.09));
    }
  }
  let lastStrike = -1;
  function canopy(pan) {
    const t = now();
    if (t - lastStrike < 0.146) return;
    lastStrike = t;
    hit("canopy", random(0.004, 0.014), pan * 0.74, random(0.81, 1.66), 0, street.input);
    if (Math.random() < 0.66)
      hit("drop", 0.009, pan * 0.59, random(1.37, 2.38), 0.019, street.input);
  }
  function tick(scene, { travel, position, hero, y, cinema, morning }) {
    const t = now(),
      lane = scene === "lane",
      gate = scene === "gate",
      arrived = lastScene !== scene;
    // Defer this optional reel until the opt-in visitor starts the walk.
    // Decoding never replays a crossing that has already passed.
    if (!loadingShops && cinema && (lane || doorstep[scene] || (gate && hero > .55))) {
      loadingShops = true;
      recording(ctx, "shikii", "low").then(buffer => { shopReel = buffer; });
    }
    const step = Math.abs(y - lastY);
    street.set(rainRoom(scene, travel, position, cinema));
    const damp = 1 - smooth(position, 6, 21) * 0.73;
    const near = gate
      ? smooth(hero, 0.08, 0.68) * (1 - smooth(hero, 0.76, 0.98))
      : 0;
    const exposure = gate ? (1 - smooth(hero, 0.7, 1)) * 0.82 : damp;
    const gust = 1 + 0.11 * Math.sin(t * 0.711) + 0.07 * Math.sin(t * 1.91);
    const flame =
      scene === "hotaru"
        ? 1
        : scene === "kissaten"
          ? 0.48
          : scene === "kaede"
            ? 0.65
            : 0;
    const outside = gate || lane;
    const voiceDuck = activeSpeech.length || t < priorityUntil ? .44 : 1;
    dawn.tick(morning, voiceDuck);
    // Keep the weather running outside, including the offline bed. Only the
    // shared street bus applies the distance and occlusion of each room.
    const recorded = eaves((.023 + .15 * exposure) * gust * voiceDuck, .32);
    wet((recorded ? .00045 : .004) * exposure * gust * voiceDuck, .38);
    city(0.018 * gust);
    kettle(0.022 * flame + (outside ? 0.0015 * exposure : 0));
    engine(0.031);
    rail(friction * (1 - smooth(t - slideTime, 0.042, 0.154)), 0.025);
    if (arrived) {
      // Rendering can start the next welcome before this slower audio
      // tick observes a direct jump between two counters. Fade only the
      // voice that belongs to the room we are actually leaving.
      if (voiceRoom && lastScene === voiceRoom) {
        hush();
        priorityUntil = 0;
        lastVoice = -10;
      }
      nextDetail = Math.max(t, nearby?.until ?? 0) + random(0.46, 1.52);
      walked = 0;
    }
    if (
      cinema &&
      gate &&
      !arrived &&
      hero > 0.623 &&
      lastPaper <= 0.623 &&
      step < 0.43
    ) {
      hit("porcelain", 0.063, 0.13, 1.52);
      air(1960, 0.73, 0.081, 0.082, 0.378, -0.11, 0, 4870);
      air(2740, 1.08, 0.054, 0.026, 0.29, 0.26, 0.115, 1110);
    }
    // Never queue a welcome behind another line. A reverse scrub or
    // mute/resume must not repeat a line. Leave room for the first note.
    if (arrived) greetingAt = t + (gate ? 1.05 : .54);
    const line = invitations[scene];
    if (line && narrator && !spoken.has(scene) && !document.hidden &&
        t >= greetingAt && t <= greetingAt + 3.8 && !activeSpeech.length &&
        t >= priorityUntil && ctx.state === "running" && (!gate || hero < .64)) {
      spoken.add(scene);
      voiceRoom = scene;
      priorityUntil = t + line[1];
      say(-2, .52, scene === "kissaten" ? -.15 : .02, t, narrator, line);
    }
    lastPaper = hero;
    // Poisson-like intervals between large droplets; finer spray remains
    // audible underneath. Water on the silk has a lower, drum-like body.
    if (outside && t >= nextDrop && exposure > 0.04) {
      const fabric =
        gate &&
        hero < 0.73 &&
        t - lastStrike > 0.38 &&
        Math.random() < 0.54 + 0.41 * near;
      const pan = random(-0.91, 0.91);
      hit(
        fabric ? "canopy" : "drop",
        random(0.002, 0.010) *
          exposure *
          (1 + 0.65 * near) *
          (t - lastStrike > 0.38 ? 1 : 0.49),
        pan,
        random(0.59, 1.8),
        0, street.input,
      );
      if (Math.random() < 0.44)
        hit(
          "drop",
          0.009 * exposure,
          pan * 0.89,
          random(1.03, 2.52),
          random(0.012, 0.076),
          street.input,
        );
      nextDrop = t + random(0.20, 0.72) / (1 + 0.63 * near);
    }
    if (
      cinema &&
      lane &&
      !arrived &&
      step < 0.5 &&
      (position >= 0 || travel > 0.122)
    ) {
      walked += step;
      if (walked > 0.225 && t > nextStep && step > 0.001) {
        foot = -foot;
        walked = 0;
        nextStep = t + 0.284;
        hit("step", random(0.045, 0.063), 0.155 * foot, random(0.89, 1.06), 0, street.input);
        air(1020, 0.53, 0.035, 0.012, 0.162, 0.22 * foot, 0.021, 2470, street.input);
        hit("drop", 0.018 * damp, 0.33 * foot, random(0.68, 1.32), 0.072, street.input);
      }
    }
    lastY = y;
    if (t >= nextDetail && !activeSpeech.length) {
      const pan = random(-0.67, 0.67);
      if (scene === "bar") {
        const pitch = random(0.8, 1.17);
        hit("glass", 0.051, pan, pitch);
        hit("glass", 0.024, pan - 0.13, pitch * 1.018, 0.085);
      } else if (flame) {
        hit("porcelain", 0.057, pan, random(0.7, 1.21));
        if (scene === "hotaru")
          air(3750, 1.2, 0.061, 0.15, 0.76, -pan, 0, 5040);
      } else if (scene === "bloom") {
        air(2240, 0.83, 0.052, 0.044, 0.27, pan, 0, 4050);
        hit("drop", 0.032, pan, 1.68, 0.18);
      } else if (scene === "vinyl") {
        air(5800, 0.88, 0.068, 0.001, 0.039, pan);
      }
      nextDetail = t + random(2.84, 6.91);
    }
    lastScene = scene;
  }
  return {
    door,
    canopy,
    traffic,
    cue,
    tick,
    speaking: () => activeSpeech.length > 0 || now() < priorityUntil,
    pause() {
      dawn.pause();
      street.reset();
      showLine();
      requestNo++; priorityUntil = 0;
      voiceRoom = "";
      voiceStop(ctx);
      activeSpeech = [];
      lastVoice = -10;
      lastScene = "";
      lastDoor = null;
      nearby = null;
      friction = 0;
      lastPass = -10;
      for (const src of live)
        src.stop(now() + (shopReel && src.buffer === shopReel ? 0 : .115));
    },
  };
}
