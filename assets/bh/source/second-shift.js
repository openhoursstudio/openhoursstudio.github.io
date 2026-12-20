import { follow, filmCamera } from "./dolly";
import { threshold } from "./noren";
import { turbulence } from "./weather";
import { streetTime, cuts, phaseAt, shot, fade, menuTime } from "./route";

// The doors are on the same side of the street on arrival and departure.
// The lens pulls clear of the sill before yawing towards the next light.
const lanes = [
  [
    [0, 1.53, 1.52, -3.69, 2.77, 1.64, -4.21, 56, 0.007],
    [0.24, 0.46, 1.46, -3.09, 2.18, 1.77, -4.85, 59, -0.022],
    [0.48, -0.1, 1.33, -4.43, -0.29, 1.76, -9.6, 57, -0.009],
    [0.72, -0.06, 1.39, -6.32, -2.39, 1.92, -7.59, 61, 0.021],
    [0.87, -0.64, 1.56, -7.07, -2.56, 1.87, -7.4, 64, 0.009],
    [1, -1.73, 1.62, -7.37, -2.56, 1.69, -7.4, 58, 0],
  ],
  [
    [0, -1.73, 1.62, -7.37, -2.56, 1.69, -7.4, 58, 0],
    [0.24, -0.24, 1.48, -7.22, -2.48, 1.86, -7.49, 62, 0.014],
    [0.44, 0.13, 1.32, -8.56, -0.1, 1.57, -13.6, 52, 0.019],
    [0.63, -0.24, 0.96, -11.86, 1.22, 1.46, -15.09, 55, -0.014],
    [0.84, 0.19, 1.53, -14.02, 2.56, 1.92, -14.42, 61, -0.019],
    [1, 1.73, 1.62, -14.37, 2.56, 1.69, -14.42, 58, 0],
  ],
  [
    [0, 1.73, 1.62, -14.37, 2.56, 1.69, -14.42, 58, 0],
    [0.3, 0.64, 1.36, -14.11, 2.52, 1.95, -14.69, 62, -0.016],
    [0.6, 0, 1.19, -14.88, 0.18, 2.08, -19.2, 57, 0.019],
    [1, -0.05, 1.45, -17.24, 0, 3.8, -19.71, 60, 0],
  ],
];
export function secondShift(renderer, world, camera, canvas, invalidate) {
  const grain = turbulence();
  const indigo = threshold(renderer, grain);
  const red = threshold(renderer, grain, "麺", [4.6, 0.47, 0.21]);
  const tea = threshold(renderer, grain, "楓", [0.46, 1.32, 0.82]);
  const masks = [indigo, red, red, tea, tea];
  const sets = {};
  // One upload at a time, away from the curtain swap. Never make a late
  // loader move the camera or scroll position, even on a deep link.
  const idle = () =>
    new Promise((resolve) =>
      window.requestIdleCallback
        ? requestIdleCallback(resolve, { timeout: 350 })
        : setTimeout(resolve, 30),
    );
  let start = false;
  async function prepare() {
    if (start) return;
    start = true;
    for (const i of [2, 4]) {
      try {
        const create =
          i === 2
            ? (await import("./hotaru")).hotaru
            : (await import("./kaede")).kaede;
        await idle();
        const room = await create(idle);
        const lens = camera.clone();
        room.pose(lens, 0.45, canvas.clientWidth <= 720);
        await renderer.compileAsync(room.scene, lens);
        sets[i] = room;
        canvas.dataset[i === 2 ? "hotaru" : "kaede"] = "ready";
        invalidate();
      } catch (err) {
        console.warn("Using shop still", err);
      }
    }
  }
  function paint(x, mobile) {
    const i = shot(x),
      t = phaseAt(x, i);
    let loaded = true;
    if (i === 0) {
      const u = 2.13 - 0.19 * fade(t, 0, 0.62) + 0.19 * fade(t, 0.62, 1);
      const focus = filmCamera(camera, u, mobile);
      loaded = world.paint(camera, u, focus);
    } else if (i % 2) {
      const focus = follow(lanes[(i - 1) / 2], t, camera);
      if (mobile) {
        camera.fov += 7;
        camera.updateProjectionMatrix();
      }
      world.paint(camera, streetTime(x), focus, fade(x, 3.8, 11.8));
    } else if (sets[i]) {
      sets[i].pose(camera, i === 2 ? menuTime(t) : t, mobile);
      renderer.render(sets[i].scene, camera);
    } else {
      renderer.clear();
      loaded = false;
    }
    for (let j = 0; j < cuts.length; j++) {
      const delta = x - cuts[j];
      if (Math.abs(delta) > 0.39) continue;
      // Entering from the lane slides dyed linen across the lens. Exiting
      // reverses the folds, then lets the street spill in from the left.
      const d = (j % 2 ? 1 : -1) * delta;
      masks[j].paint(camera, 0.958 + d * (d < 0 ? 0.342 : 0.59));
    }
    return loaded;
  }
  return { prepare, paint };
}
