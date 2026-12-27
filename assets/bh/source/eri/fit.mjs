import { profiles } from "./profiles.mjs";

// Apply the two Blender shape keys before splitting the contour. The seated
// guests share one geometry. The compact and full draws share the same result.
function fitProfile(position, normal, rig, id) {
  const groups = profiles[id];
  const bone = id === 3 ? 17 : 1;
  for (const [first, count, anchor, tag] of groups) {
    // Stay on the authored skin if an older SCN1 packet is still cached.
    for (let k = 0; k < 3; k++)
      if (Math.round(position[3 * first + k] * 12000) !== anchor[k]) return 0;
    for (let i = first; i < first + count; i++)
      if (rig[2 * i] !== bone || rig[2 * i + 1] !== tag) return 0;
  }
  let modified = 0;
  for (const [first, count, , , stream] of groups) {
    const data = atob(stream);
    for (let i = first, at = 0; i < first + count; i++, at += 6)
      for (let k = 0; k < 3; k++) {
        const d = (data.charCodeAt(at + k) << 24) >> 24;
        position[i * 3 + k] += d * .0001;
        normal[i * 3 + k] = data.charCodeAt(at + k + 3);
      }
    modified += count;
  }
  return modified;
}

export function fitEri(position, normal, rig, role) {
  if (!Number.isInteger(role) || !profiles[role]) return 0;
  const count = fitProfile(position, normal, rig, role);
  return role === 1 ? count + fitProfile(position, normal, rig, 3) : count;
}
