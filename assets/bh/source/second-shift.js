import { follow, filmCamera } from "./dolly";
import { threshold } from "./noren";
import { primeDraw } from "./first-draw";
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
  barExit,
  place,
  last,
} from "./route";

// Every pivot is a point on one horizontal plane. The height is also
// the target height, including the first and last centimetre of travel.
export const doors = [
  [1, -3.75, 0xff6826, 0x201c1a, "bar"],
  [-1, -7.4, 0xff4221, 0x7d361a, "hotaru"],
  [1, -14.42, 0xeca462, 0x5c3726, "kaede"],
  [-1, -18.95, 0xff9f86, 0x43816e, "bloom"],
  [1, -22.12, 0xffab68, 0x19262f, "vinyl"],
  [-1, -26.65, 0xffcb82, 0x704128, "kissaten"],
];
function lane([side, z], [s, d]) {
  const turn = z + .303 * (d - z);
  const point = (t, x, depth, aimX, aimZ) =>
    [t, x, 1.49, depth, aimX, 1.49, aimZ, 60];
  return [
    point(0, 2.28 * side, z, 4 * side, z),
    point(.135, 1.46 * side, z, 3.69 * side, z - .08),
    point(.246, .521 * side, z - .11, 2.82 * side, z - 1.04),
    point(.412, .028 * side, turn, .47 * side, turn - 3.37),
    point(.551, .158 * s, z + .666 * (d-z), s * 1.89, d - 1.21),
    point(.691, .23 * s, d + .478, 2.61 * s, d - .255),
    point(.789, .674 * s, d + .14, 2.71 * s, d),
    point(.91, 1.64 * s, d, 3.8 * s, d),
    point(1, 2.28 * s, d, 4 * s, d),
  ];
}
export const lanes = doors.slice(0,-1).map((d,i) => lane(d, doors[i+1]));
// Keep the pan one continuous glide. No alternating speed or zoom pulses.
export const laneTime = t => t;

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
  const glide = 1 - amount;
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
// For 0.30 screen heights on the inside, continue exactly the outside
// optical velocity in room coordinates. The authored pose eases in as
// this contribution eases out. Distance, direction and zoom are reversible
// functions of scroll, including the first frame after a fast seek.
export const sillLeave = .31, sillEnter = .325;
export function carryInside(eye, index, t) {
  const exit = t > .5;
  if ((!exit && !index) || (exit && index === cuts.length)) return 0;
  const span = (cuts[index] ?? last) - (cuts[index - 1] ?? 0);
  const d = (exit ? 1 - t : t) * span;
  if (d >= .30 || d <= 0) return 0;
  const laneSpan = exit ? cuts[index+1] - cuts[index]
                        : cuts[index-1] - cuts[index-2];
  const lead = d / (laneSpan * (exit ? sillLeave : sillEnter));
  const move = lead * (1 - fade(d, .018, .30));
  eye.translateZ(-.18 * move);
  eye.fov -= 4.2 * move;
  eye.updateProjectionMatrix();
  return -.18 * move;
}

// The glass finishes sliding before the lens reaches it. The physical
// camera does not use this curve. Once the opening fills all four corners
// there is no exterior, mirror, or copy to render behind the indoor view.
export function glassTime(t) {
  return t + .106 * fade(t, .35, .8) * (1 - fade(t, .8, 1));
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
  makeDoor(renderer, grain, world, camera.clone())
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
        room.pose(probe, 0, canvas.clientWidth <= 720);
        // Three specializes a shader for the output color space. Compile
        // for the same destination as optics.detail or the first spoken
        // frame stalls on a second shader link. Never hold the target
        // across an await: the live alley shares this renderer.
        const previousTarget = renderer.getRenderTarget();
        const film = world.optics.film;
        const linear = i === 10 ? room.rearSet() : room.scene;
        const programs = [];
        try {
          // The booth has a second, linear pass on desktop. Queue both
          // variants asynchronously so its first draw cannot synchronously
          // compile a shader over a preceding shop's live performance.
          if (i === 10) {
            renderer.setRenderTarget(null);
            programs.push(renderer.compileAsync(room.scene, probe));
          }
          if (linear) {
            renderer.setRenderTarget(film);
            programs.push(renderer.compileAsync(linear, probe));
          }
        } finally {
          renderer.setRenderTarget(previousTarget);
        }
        await Promise.all(programs);
        if (linear) {
          await idle();
          primeDraw(renderer, linear, probe, film);
        }
        sets[i] = room;
        if(room.scene.userData.duo)canvas.dataset[key+"Duo"]="yes";
        canvas.dataset[key] = "ready";
        invalidate(i);
      } catch (err) {
        console.warn("Using shop still", key, err);
      }
    }
  }
  // Give the first close-up of the florist a clear GPU queue. Compiling
  // both colour passes for the terminal café right after the record shop
  // can stall a cold mobile driver. A fast scroll cancels this grace period.
  let distance=-1, cafeTimer, cafeStarted=false;
  function cafe(){
    if(cafeStarted)return;
    cafeStarted=true;
    clearTimeout(cafeTimer);
    load([10]);
  }
  function prepare(x) {
    distance=x;
    if (!first) {
      first = true;
      load([2, 4]);
    }
    if (x > 4 && !late) {
      late = true;
      load([6, 8]).then(()=>{
        if(cafeStarted)return;
        if(distance>=cuts[6])cafe();
        else cafeTimer=setTimeout(cafe,2200);
      });
    }
    if(x>=cuts[6])cafe();
  }
  function roomShot(index, t, mobile, eye, amount = 1) {
    eye.aspect = camera.aspect;
    if (index === 0) {
      const u =
        t < 0
          ? 0.956
          : barExit(t);
      const focus = t < 0
        ? filmCamera(eye, 0.879 + 0.077 * amount, mobile, true)
        : filmCamera(eye, u, mobile);
      const pull = throughDoor(eye, camera, doors[0], amount, t < 0);
      return world.paint(eye, u, focus + pull + carryInside(eye, index, t), 0, !!door);
    }
    if (!sets[index]) return false;
    // Ease the step across the threshold into the new dolly, in either
    // direction. The ticket interaction and screen handoff keep their marks.
    const edge = Math.min(t, 1 - t);
    // The projected lens carries the longitudinal motion at the seam.
    const settle = edge * (1 - fade(edge, 0, 0.09));
    const time =
      index === 2
        ? menuTime(t) + (t > 0.5 ? settle : 0)
        : index === 10
          ? t - (t < 0.5 ? settle : 0)
          : t + (t < 0.5 ? -settle : settle);
    sets[index].pose(eye, time, mobile, seconds[index]);
    throughDoor(eye, camera, doors[index / 2], amount);
    carryInside(eye, index, t);
    world.optics.detail(sets[index].scene, eye, index, time);
    return true;
  }
  function firstDoor(progress, mobile, focus) {
    const t = barDoorTime(progress);
    const available = !!door && canvas.dataset.bar === "ready";
    if (available && t > 0 && t < 1) {
      roomShot(0, -1, mobile, lens, t);
      if (!door.capture(camera, doors[0], glassTime(t))) return;
    }
    const inside = world.paint(camera, progress, focus, 0, available);
    if (available && t > 0 && t < 1) door.paint(camera, doors[0], glassTime(t), 0);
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
    const u = laneTime(t);
    const focus = follow(lanes[j], u, camera);
    if (mobile) {
      camera.fov += 7;
      camera.updateProjectionMatrix();
    }
    const leaving = u < sillLeave;
    const amount = leaving ? 1 - u / sillLeave : 1 - (1 - u) / sillEnter;
    const destination = leaving ? j : j + 1;
    const sun = fade(x, 6, last);
    // Continue steam, pendants and foliage behind the glass while paused.
    // Only the visible room advances. Reversing cannot rewind its clock.
    if (amount > 0 && door && sets[destination * 2])
      seconds[destination * 2] += elapsed;
    // Both spaces exist in the same frame only near the sill. One GPU
    // framebuffer copy, no readback, DOM snapshots or second WebGL context.
    const glass = glassTime(amount);
    const show =
      amount > 0 &&
      doors[destination] &&
      door &&
      roomShot(destination * 2, leaving ? 1 : 0, mobile, lens, amount);
    if (show && !door.capture(camera, doors[destination], glass)) return true;
    world.paint(camera, streetTime(x), focus, sun, true, u);
    if (show) door.paint(camera, doors[destination], glass, sun);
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
