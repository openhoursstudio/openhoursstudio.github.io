import { lanternSites } from "./alley-lamps.mjs";

// Draw the key around each coat from this side of the street. Sum a soft
// pool per lantern and aim at their power-weighted centroid, so walking
// across two bays can never switch the key in one frame. Shared by both
// camera passes. Keep a little undirected light from the wet pavement.
export function lanternKey(out, chest, day) {
  let total = 0, cx = 0, cy = 0, cz = 0;
  for (const lamp of lanternSites) {
    if (lamp.side !== (day ? 1 : -1)) continue;
    const dx = lamp.x - chest.x, dz = lamp.z - chest.z;
    const r2 = .63 + dx * dx + dz * dz;
    const w = lamp.scale * lamp.scale * (1.14 + dz / Math.sqrt(r2)) / (r2 * r2);
    total += w;
    cx += lamp.x * w;
    cy += lamp.y * w;
    cz += lamp.z * w;
  }
  out.set(cx / total, cy / total, cz / total, .52 + .74 * total / (.024 + total));
}

export function windowLight(caller) {
  const x = caller ? -1 : 1;
  const i = caller ? 7 : 3;
  return lanternSites.find((lamp) => lamp.i === i && lamp.side === x);
}
