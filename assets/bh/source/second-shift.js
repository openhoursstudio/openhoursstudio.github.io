import { follow, filmCamera } from "./dolly";
import { threshold } from "./noren";
import { turbulence } from "./weather";
import { makeDoor } from "./door";
import {
  streetTime,
  cuts,
  phaseAt,
  shot,
  unit,
  fade,
  menuTime,
  place,
  last,
} from "./route";

// The eye clears the sliding rail, takes a step back, then pans towards
// the next window. Units match the world-space facades in yokocho.js.
export const doors = [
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
    [
      0.135,
      side * 1.46,
      1.51,
      z + 0.015,
      side * 3.69,
      1.55,
      z - 0.08,
      60,
      0.002,
    ],
    [
      0.246,
      side * 0.521,
      1.57,
      z - 0.11,
      side * 2.82,
      1.67,
      z - 1.04,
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
      0.412,
      0.028 * side,
      1.576,
      z + 0.303 * (d - z),
      0.47 * side,
      1.19,
      z + 0.303 * (d - z) - 3.37,
      54,
      0.009 * side,
    ],
    [
      0.551,
      -.158 * side,
      1.536,
      z + 0.666 * (d - z),
      s * 1.89,
      1.682,
      d - 1.21,
      54,
      -0.003 * side,
    ],
    [
      0.691,
      s * 0.157,
      1.57,
      d + 0.478,
      2.61 * s,
      1.816,
      d - 0.255,
      57,
      -0.009 * side,
    ],
    [0.789, 0.674 * s, 1.55, d + 0.14, 2.71 * s, 1.74, d, 59, -0.006 * side],
    [0.91, 1.64 * s, 1.5, d + 0.015, 3.8 * s, 1.53, d, 60, 0],
    [1, 2.28 * s, 1.49, d, 4 * s, 1.49, d, 60, 0],
  ];
}
export const lanes = doors.map((d, i) => lane(d, doors[i + 1]));
// Accelerate along the door axis, leaving more scroll for the pan
// between the façades. A single broad dip eases the pan at its midpoint.
export const laneTime = (t) => t - 0.008 * Math.sin(Math.PI * 4 * t);
// Use the exact same endpoints to normalise and select the active lens.
// A literal 0.077 denominator left a partial door at exactly 0.956, by
// which point the street camera is already inside the bar.
export const barDoorTime = (progress) => unit(progress, 0.879, 0.956);

// The sets live in different coordinate systems. Carry the exterior lens
// through the opening in each set's local camera frame, with a short baseline
// so the virtual eye never crosses the rear wall. Nearby props now move
// against the far wall instead of the whole room zooming as a flat plate.
export function throughDoor(eye, street, [side, z], amount, first = false) {
  if (amount >= 1) return 0;
  const depth = 1 - amount;
  // The first track continues straight onto the bar rail. The other rails
  // settle at their doorway, so arrive with zero speed at those cuts.
  const glide = first ? depth : depth * fade(depth, 0, 0.34);
  const yaw = Math.sin(street.rotation.y + side * Math.PI / 2);
  const lateral = side * (street.position.z - z);
  const lateralScale = Math.min(1, eye.aspect / 0.85);
  // The bar dolly owns its own approach speed, focal length and pitch.
  const pull = first ? 0 : 0.18 * glide;
  eye.translateZ(pull);
  eye.translateX(lateralScale * 0.135 * Math.tanh(lateral * 1.42) * glide);
  // Preserve the horizon across oblique approaches on both street sides.
  eye.rotation.reorder("YXZ");
  eye.rotation.y += lateralScale * yaw * 0.34 * glide;
  eye.rotation.x += 0.46 * street.rotation.x * glide;
  if (!first) {
    eye.fov += 4.2 * glide;
    eye.updateProjectionMatrix();
  }
  return pull;
}
export function secondShift(renderer, world, camera, canvas, invalidate) {
  const grain = turbulence();
  const cloth = threshold(renderer, grain);
  const sets = {};
  const seconds = { 2: 0, 4: 0, 6: 0, 8: 0, 10: 0 };
  let stamp = 0,
    previous = -1;
  let door;
  const lens = camera.clone();
  makeDoor(renderer, grain, world)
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
        // Three specializes a shader for the output color space. Compile
        // for the same destination as optics.detail or the first spoken
        // frame stalls on a second shader link. Never hold the target
        // across an await: the live alley shares this renderer.
        const previousTarget = renderer.getRenderTarget();
        let compiled;
        try {
          renderer.setRenderTarget(i === 10 ? null : world.optics.film);
          compiled = renderer.compileAsync(room.scene, probe);
        } finally {
          renderer.setRenderTarget(previousTarget);
        }
        await compiled;
        sets[i] = room;
        if(room.scene.userData.duo)canvas.dataset[key+"Duo"]="yes";
        canvas.dataset[key] = "ready";
        invalidate(i);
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
  function roomShot(index, t, mobile, eye, amount = 1) {
    eye.aspect = camera.aspect;
    if (index === 0) {
      const u =
        t < 0
          ? 0.956
          : 2.13 - 0.19 * fade(t, 0, 0.62) + 0.19 * fade(t, 0.62, 1);
      const focus = t < 0
        ? filmCamera(eye, 0.879 + 0.077 * amount, mobile, true)
        : filmCamera(eye, u, mobile);
      const pull = throughDoor(eye, camera, doors[0], amount, t < 0);
      return world.paint(eye, u, focus + pull, 0, !!door);
    }
    if (!sets[index]) return false;
    // Ease the step across the threshold into the new dolly, in either
    // direction. The ticket interaction and screen handoff keep their marks.
    const edge = Math.min(t, 1 - t);
    // Meet the projected view at rest without changing the close-ups.
    const settle = edge * (1 - fade(edge, 0, 0.09));
    const time =
      index === 2
        ? menuTime(t) + (t > 0.5 ? settle : 0)
        : index === 10
          ? t - (t < 0.5 ? settle : 0)
          : t + (t < 0.5 ? -settle : settle);
    sets[index].pose(eye, time, mobile, seconds[index]);
    throughDoor(eye, camera, doors[index / 2], amount);
    world.optics.detail(sets[index].scene, eye, index, time);
    return true;
  }
  function firstDoor(progress, mobile, focus) {
    const t = barDoorTime(progress);
    const available = !!door && canvas.dataset.bar === "ready";
    if (available && t > 0 && t < 1) {
      roomShot(0, -1, mobile, lens, t);
      if (!door.capture(camera, doors[0], t)) return;
    }
    const inside = world.paint(camera, progress, focus, 0, available);
    if (available && t > 0 && t < 1) door.paint(camera, doors[0], t, 0);
    return inside;
  }
  function paint(x, mobile, now, live) {
    const i = shot(x),
      t = phaseAt(x, i);
    const elapsed = live && previous === i
      ? Math.max(0, Math.min(0.15, (now - stamp) / 1000))
      : 0;
    stamp = now;
    previous = live ? i : -1;
    if (!(i % 2)) {
      if (i > 0) seconds[i] += elapsed;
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
    const u = laneTime(t);
    const focus = follow(lanes[j], u, camera);
    if (mobile) {
      camera.fov += 7;
      camera.updateProjectionMatrix();
    }
    const leaving = u < 0.31;
    const amount = leaving ? 1 - u / 0.31 : (u - 0.675) / 0.325;
    const destination = leaving ? j : j + 1;
    const sun = fade(x, 6, last);
    // Continue steam, pendants and foliage behind the glass while paused.
    // Only the visible room advances. Reversing cannot rewind its clock.
    if (amount > 0 && door && sets[destination * 2])
      seconds[destination * 2] += elapsed;
    // Both spaces exist in the same frame only near the sill. One GPU
    // framebuffer copy, no readback, DOM snapshots or second WebGL context.
    const show =
      amount > 0 &&
      doors[destination] &&
      door &&
      roomShot(destination * 2, leaving ? 1 : 0, mobile, lens, amount);
    if (show && !door.capture(camera, doors[destination], amount)) return true;
    world.paint(camera, streetTime(x), focus, sun, true, u);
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
  return {
    prepare, paint, firstDoor,
    changingLens: i => (i===6||i===8) && !!sets[i]?.scene.userData.changingLens,
  };
}
