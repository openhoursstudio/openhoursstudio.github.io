// Keep every moving facial island, including the cornea, brows and lips.
// Shared by the offline index reducer and the loader. The untouched triangles
// are referenced by both ranges, but only stored once in the downloaded file.
export function facialIsland(view, index) {
  const v = 8 + 16 * index;
  const joint = view.getUint8(v + 9) & 15;
  return (
    joint === 3 || joint >= 7 || (joint === 2 && ![2, 13].includes(view.getUint8(v + 10)))
  );
}

// A second list of triangles references the same skinned vertices. Support
// version 1 as well, for the kitchen and for cached sets during rollout.
export function actorIndices(raw, tag, stride, n, count) {
  const d = new DataView(raw),
    magic = d.getUint32(0);
  const offset = 8 + stride * n,
    end = offset + count * 6;
  if (!n || !count || end > raw.byteLength) return false;
  let extra = 0;
  if (magic === tag + 1) {
    if (end + 2 > raw.byteLength) return false;
    extra = d.getUint16(end, true);
    if (!extra || extra >= count || end + 2 + 6 * extra !== raw.byteLength)
      return false;
  } else if (magic !== tag || end !== raw.byteLength) return false;
  let keep = 0;
  if (extra && stride === 16) {
    for (let i = 0; i < count; i++) {
      const v = d.getUint16(offset + 6 * i, true);
      if (v >= n) return false;
      if (facialIsland(d, v)) keep++;
    }
  }
  if (extra + keep >= count) return false;
  const index = new Uint16Array((count + extra + keep) * 3);
  for (let i = 0; i < (count + extra) * 3; i++) {
    const v = d.getUint16(offset + 2 * i + (i >= 3 * count ? 2 : 0), true);
    if (v >= n) return false;
    index[i] = v;
  }
  if (keep) {
    let write = 3 * (count + extra);
    for (let i = 0; i < 3 * count; i += 3)
      if (facialIsland(d, index[i])) {
        index[write++] = index[i];
        index[write++] = index[i + 1];
        index[write++] = index[i + 2];
      }
  }
  return index;
}

export function frameActor(geo, background, compact, close = false, focus = false) {
  const { full, short } = geo.userData;
  const { end, near, nearShort } = geo.userData;
  const distant = (end ?? geo.index.count) - full;
  if (background && distant) geo.setDrawRange(full, distant);
  else if (focus && geo.userData.focus) {
    const {focus,focusFull,focusShort}=geo.userData;
    geo.setDrawRange(focus,compact?focusShort:focusFull);
  }
  else if (close && near) geo.setDrawRange(end, compact ? nearShort : near);
  else geo.setDrawRange(0, compact ? short : full);
}
