import { follow, filmCamera } from "./dolly";
import { threshold } from "./noren";
import { turbulence } from "./weather";
import { makeDoor } from "./door";
import {
  streetTime,
  cuts,
  phaseAt,
  shot,
  fade,
  menuTime,
  place,
  last,
} from "./route";

// The eye clears the sliding rail, takes a step back, then pans towards
// the next window. Units match the world-space facades in yokocho.js.
const doors = [
  [1, -3.75, 0xff6826, 0x96462d],
  [-1, -7.4, 0xff4221, 0x951e11],
  [1, -14.42, 0xeca462, 0x50321e],
  [-1, -18.95, 0xff9f86, 0x356856],
  [1, -22.12, 0xffab68, 0x202c41],
  [-1, -26.65, 0xffcb82, 0x603825],
];
function lane([side, z], next) {
  const path = [
    [0, side * 2.28, 1.49, z, side * 4, 1.49, z, 60, 0],
    [0.135, side * 1.38, 1.51, z + 0.025, side * 3.8, 1.55, z, 60, 0.002],
    [
      0.264,
      side * 0.38,
      1.57,
      z + 0.12,
      side * 2.92,
      1.81,
      z - 0.12,
      59,
      0.006 * side,
    ],
  ];
  if (!next)
    return [
      ...path,
      [0.5, 0, 1.55, z - 0.6, 0.45, 1.72, z - 4.3, 55, 0.01],
      [0.745, -0.18, 1.41, z - 1.6, 0.01, 1.48, -30, 54, 0.002],
      [1, 0.06, 1.59, z - 2.65, 0.17, 2.24, -32, 53, 0],
    ];
  const [s, d] = next;
  return [
    ...path,
    [
      0.41,
      0.12 * side,
      1.57,
      z - 0.84,
      0.23 * side,
      1.72,
      z - 4.4,
      54,
      0.009 * side,
    ],
    [
      0.56,
      -0.1 * side,
      1.53,
      d + 1.23,
      s * 1.86,
      1.8,
      d - 0.96,
      54,
      -0.003 * side,
    ],
    [0.686, -s * 0.13, 1.57, d + 0.4, 2.56 * s, 1.92, d, 57, -0.009 * side],
    [0.775, 0.46 * s, 1.55, d + 0.14, 2.71 * s, 1.74, d, 59, -0.006 * side],
    [0.91, 1.64 * s, 1.5, d + 0.015, 3.8 * s, 1.53, d, 60, 0],
    [1, 2.28 * s, 1.49, d, 4 * s, 1.49, d, 60, 0],
  ];
}
const lanes = doors.map((d, i) => lane(d, doors[i + 1]));
export function secondShift(renderer, world, camera, canvas, invalidate) {
  const grain = turbulence();
  const cloth = threshold(renderer, grain);
  const sets = {};
  const seconds = { 2: 0, 4: 0, 6: 0, 8: 0, 10: 0 };
  let stamp = 0,
    previous = -1;
  let door;
  const lens = camera.clone();
  makeDoor(renderer, grain)
    .then((d) => {
      door = d;
      canvas.dataset.rail = "ready";
      invalidate();
    })
    .catch(() => {
      canvas.dataset.rail = "cloth";
    });
  const idle = () =>
    new Promise((resolve) =>
      window.requestIdleCallback
        ? requestIdleCallback(resolve, { timeout: 350 })
        : setTimeout(resolve, 30),
    );
  const factories = {
    2: () => import("./hotaru"),
    4: () => import("./kaede"),
    6: () => import("./bloom"),
    8: () => import("./vinyl"),
    10: () => import("./kissaten"),
  };
  let first = false,
    late = false;
  async function load(ids) {
    for (const i of ids) {
      const key = place[i];
      try {
        const mod = await factories[i]();
        await idle();
        const room = await mod[key](idle);
        const probe = camera.clone();
        room.pose(probe, 0.45, canvas.clientWidth <= 720);
        await renderer.compileAsync(room.scene, probe);
        sets[i] = room;
        canvas.dataset[key] = "ready";
        invalidate();
      } catch (err) {
        console.warn("Using shop still", key, err);
      }
    }
  }
  function prepare(x) {
    if (!first) {
      first = true;
      load([2, 4]);
    }
    if (x > 4 && !late) {
      late = true;
      load([6, 8, 10]);
    }
  }
  function roomShot(index, t, mobile, eye) {
    eye.aspect = camera.aspect;
    if (index === 0) {
      const u =
        t < 0
          ? 0.956
          : 2.13 - 0.19 * fade(t, 0, 0.62) + 0.19 * fade(t, 0.62, 1);
      return world.paint(eye, u, filmCamera(eye, u, mobile), 0, !!door);
    }
    if (!sets[index]) return false;
    sets[index].pose(
      eye,
      index === 2 ? menuTime(t) : t,
      mobile,
      seconds[index],
    );
    renderer.render(sets[index].scene, eye);
    return true;
  }
  function firstDoor(progress, mobile, focus) {
    const t = (progress - 0.879) / 0.077;
    const available = !!door && canvas.dataset.bar === "ready";
    if (available && t > 0 && t < 1) {
      roomShot(0, -1, mobile, lens);
      door.capture();
    }
    const inside = world.paint(camera, progress, focus, 0, available);
    if (available && t > 0 && t < 1) door.paint(camera, doors[0], t, 0);
    return inside;
  }
  function paint(x, mobile, now, live) {
    const i = shot(x),
      t = phaseAt(x, i);
    if (live && previous === i)
      seconds[i] += Math.max(0, Math.min(0.15, (now - stamp) / 1000));
    stamp = now;
    previous = live ? i : -1;
    if (!(i % 2)) {
      const ready = roomShot(i, t, mobile, camera);
      if (!ready) renderer.clear();
      if (!door && i < 10 && t > 0.91)
        cloth.paint(camera, 0.846 + 0.112 * fade(t, 0.91, 1));
      if (!door && i > 0 && t < 0.12)
        cloth.paint(camera, 0.958 + 0.205 * fade(t, 0, 0.12));
      return ready;
    }
    const j = (i - 1) / 2;
    // Slow the weight transfer at the lintel without freezing the turn.
    const u = t - 0.054 * Math.sin(Math.PI * 2 * t);
    const focus = follow(lanes[j], u, camera);
    if (mobile) {
      camera.fov += 7;
      camera.updateProjectionMatrix();
    }
    const leaving = u < 0.31;
    const amount = leaving ? 1 - u / 0.31 : (u - 0.675) / 0.325;
    const destination = leaving ? j : j + 1;
    const sun = fade(x, 6, last);
    // Both spaces exist in the same frame only near the sill. One GPU
    // framebuffer copy, no readback, DOM snapshots or second WebGL context.
    const show =
      amount > 0 &&
      doors[destination] &&
      door &&
      roomShot(destination * 2, leaving ? 1 : 0, mobile, lens);
    if (show) door.capture();
    world.paint(camera, streetTime(x), focus, sun, true);
    if (show) door.paint(camera, doors[destination], amount, sun);
    if (!door && doors[destination] && amount > 0.58)
      cloth.paint(
        camera,
        leaving
          ? 1.163 - 0.205 * fade(amount, 0.58, 1)
          : 0.846 + 0.112 * fade(amount, 0.58, 1),
      );
    return true;
  }
  return { prepare, paint, firstDoor };
}
