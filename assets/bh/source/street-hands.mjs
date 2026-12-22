import { wave, wrap } from "./street-hands-data.mjs";

// Bind the two welded Blender hands in existing skin slots after silhouette
// subdivision. Reflection vertices are pinned: their topology is independent.
export function streetHands(mesh, firstClose) {
  const { skin, indices, xyz, normals, near } = mesh;
  const available = [];
  const pinned = new Uint8Array(skin.length / 4);
  for (let i = near; i < firstClose; i++) pinned[indices[i]] = 1;
  const hand = (v) =>
    skin[4 * v] === 9 ||
    (skin[4 * v] === 5 && (skin[4 * v + 1] === 218 || skin[4 * v + 1] === 237));
  let count = 0;
  for (let i = 0; i < near; i += 3) if (hand(indices[i])) count += 3;
  for (let i = 0; i < pinned.length; i++)
    if (hand(i) && !pinned[i]) available.push(i);
  if (count !== 4800 || available.length < 834) return mesh;

  const replacement = new Uint16Array(count);
  let cursor = 0;
  function bind(stream, base, n, joint) {
    const raw = atob(stream);
    const word = (i) => raw.charCodeAt(i) | (raw.charCodeAt(i + 1) << 8);
    for (let i = 0; i < n; i++) {
      const slot = available[base + i];
      for (let k = 0; k < 3; k++) {
        xyz[3 * slot + k] = ((word(9 * i + 2 * k) << 16) >> 16) / 12000;
        normals[3 * slot + k] = raw.charCodeAt(9 * i + 6 + k);
      }
      const nail = i >= 406;
      skin[4 * slot] = joint;
      skin[4 * slot + 1] = nail ? 237 : 218;
      skin[4 * slot + 2] = nail ? 183 : 151;
      skin[4 * slot + 3] = nail ? 152 : 119;
    }
    for (let i = 9 * n; i < raw.length; i += 2)
      replacement[cursor++] = available[base + word(i)];
  }
  bind(wave, 0, 368, 9);
  bind(wrap, 368, 466, 5);
  function replace(start, end) {
    let out = start;
    for (let i = start; i < end; i += 3) {
      if (hand(indices[i])) continue;
      indices[out++] = indices[i];
      indices[out++] = indices[i + 1];
      indices[out++] = indices[i + 2];
    }
    indices.set(replacement, out);
    return out + replacement.length;
  }
  replace(0, near);
  const end = replace(firstClose, indices.length);
  return {
    ...mesh,
    close: end - firstClose,
    indices: indices.subarray(0, end),
  };
}
