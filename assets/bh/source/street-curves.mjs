// Close pass only. Split the most visibly curved edges of the decoded
// scans once, preserving every existing vertex, UV seam and mirror index.
// The input ranges stay at the start of the index buffer. No extra draw.
export function streetCurves(mesh, reserve = 0) {
  const { xyz, normals, indices, near, skin, dye, uv } = mesh;
  const n = xyz.length / 3;
  const budget = Math.min(65535 - n, skin ? 720 : 950 - reserve);
  const unchanged = { ...mesh, close: 0 };
  if (budget <= 0) return unchanged;

  // Greedily reserve pairs of triangles. One split per triangle guarantees
  // that each replacement consists of two children with the same winding.
  const edges = new Map();
  const siblings = new Int32Array(near);
  const next = new Int32Array(near);
  const bins = new Int32Array(128);
  for (let i = 0; i < near; i++) {
    const a = indices[i],
      b = indices[i % 3 === 2 ? i - 2 : i + 1];
    const u = a * 3,
      v = b * 3;
    const y = (xyz[u + 1] + xyz[v + 1]) * 0.5;
    if (y < .66 && !mesh.flex?.[4 * a + 3]) continue;
    const part = skin ? skin[4 * a] : 0;
    if (skin) {
      // Preserve tiny eye/lip islands, hair cards, umbrella, feet, rigid
      // props and the two sides of each articulated joint.
      if (
        skin[4 * b] !== part ||
        !(
          part === 1 ||
          part === 3 ||
          part === 7 ||
          part === 8 ||
          part === 9 ||
          part === 11 ||
          part === 22
        )
      )
        continue;
      if (part === 7 && (skin[4 * a + 3] >= 128 || skin[4 * b + 3] >= 128))
        continue;
    } else if (!uv[2 * a] || !uv[2 * b]) continue; // separate handset shell
    const key = Math.min(a, b) * 65536 + Math.max(a, b);
    const other = edges.get(key);
    if (other === undefined) {
      edges.set(key, i);
      continue;
    }
    // Both triangles must share indices in opposite order. Open edges,
    // disconnected UV borders and nonmanifold edges stay untouched.
    if (other < 0) {
      edges.set(key, -1);
      continue;
    }
    edges.set(key, -i - 1);
    if (indices[other] !== b) continue;
    const dot =
      (normals[u] * normals[v] +
        normals[u + 1] * normals[v + 1] +
        normals[u + 2] * normals[v + 2]) /
      (127 * 127);
    if (dot < 0.28 || dot > 0.996) continue;
    const x = xyz[v] - xyz[u],
      h = xyz[v + 1] - xyz[u + 1],
      z = xyz[v + 2] - xyz[u + 2];
    const length2 = x * x + h * h + z * z;
    if (length2 < 0.000009 || length2 > 0.016) continue;
    const head = skin ? part === 22 || part === 7 : y > 1.37;
    let weight = part === 22 ? 1.9 : head ? 1 : part === 9 ? 0.36 : 0.16;
    if (mesh.flex && !head) {
      // Keep the vertex budget fixed. Prefer a curved knuckle or rolled
      // cuff over a long, mostly planar edge on the back of a coat.
      const k = 4 * a;
      if (mesh.flex[k + 1] > 170 || (mesh.flex[k + 2] > 185 && y < 1.03))
        weight = .84;
      else if (mesh.flex[k + 3] > 85) weight = .31;
    }
    // Estimate sagitta in metres. The head is visible even when the
    // whole coat spans only a few hundred screen pixels.
    const rank = Math.min(
      127,
      Math.floor(3100 * weight * Math.sqrt(length2 * (1 - dot))),
    );
    if (!rank) continue;
    siblings[i] = other;
    next[i] = bins[rank];
    bins[rank] = i;
  }

  // The midpoint is half the original triangle altitude away from
  // either of the untouched edges. Keep displacement strictly smaller
  // on both faces, including narrow triangles around the nose.
  function clearance(i, a, b) {
    const c = indices[i % 3 === 0 ? i + 2 : i - 1] * 3;
    const x = xyz[a] - xyz[c],
      y = xyz[a + 1] - xyz[c + 1],
      z = xyz[a + 2] - xyz[c + 2];
    const u = xyz[b] - xyz[c],
      v = xyz[b + 1] - xyz[c + 1],
      w = xyz[b + 2] - xyz[c + 2];
    const X = y * w - z * v,
      Y = z * u - x * w,
      Z = x * v - y * u;
    return (
      (X * X + Y * Y + Z * Z) /
      Math.max(x * x + y * y + z * z, u * u + v * v + w * w)
    );
  }
  const limits = new Float32Array(budget);
  const mate = new Int32Array(near / 3);
  const pairs = new Uint16Array(2 * budget);
  let count = 0;
  for (let rank = 127; rank > 0 && count < budget; rank--) {
    for (let i = bins[rank]; i && count < budget; i = next[i]) {
      const j = siblings[i],
        row = Math.floor(i / 3),
        other = Math.floor(j / 3);
      if (row === other || mate[row] || mate[other]) continue;
      const a = indices[i],
        b = indices[j];
      if (edges.get(Math.min(a, b) * 65536 + Math.max(a, b)) !== -i - 1)
        continue;
      const gap = Math.min(
        clearance(i, 3 * a, 3 * b),
        clearance(j, 3 * a, 3 * b),
      );
      if (gap < 1e-6) continue;
      limits[count] = 0.39 * Math.sqrt(gap);
      pairs[count * 2] = a;
      pairs[count * 2 + 1] = b;
      mate[row] = (n + count) * 3 + (i % 3);
      mate[other] = (n + count) * 3 + (j % 3);
      count++;
    }
  }
  if (!count) return unchanged;
  function extend(attr, width) {
    if (!attr) return;
    const out = new attr.constructor((n + count) * width);
    out.set(attr);
    return out;
  }
  const points = extend(xyz, 3),
    normal = extend(normals, 3);
  const rgb = extend(dye, 3),
    patch = extend(uv, 2),
    rig = extend(skin, 4),
    pleat = extend(mesh.pleat, 4),
    flex = extend(mesh.flex, 4);
  for (let k = 0; k < count; k++) {
    const a = pairs[2 * k],
      b = pairs[2 * k + 1],
      m = n + k;
    const u = a * 3,
      v = b * 3,
      w = m * 3;
    // Cubic Hermite edge midpoint: project each endpoint tangent off its
    // normal. Clamp the deviation to protect the original scan features.
    let da = 0,
      db = 0,
      mag = 0;
    for (let axis = 0; axis < 3; axis++) {
      const dx = xyz[v + axis] - xyz[u + axis];
      da += dx * normals[u + axis];
      db += dx * normals[v + axis];
      const sum = normals[u + axis] + normals[v + axis];
      mag += sum * sum;
    }
    const normalize = 127 / Math.sqrt(mag);
    const cap = Math.min(limits[k], xyz[u + 1] > 1.37 ? 0.0016 : 0.0032);
    const d2 = da * da + db * db;
    const scale = Math.min(
      0.125 / (127 * 127),
      cap / (127 * Math.sqrt(2 * d2)),
    );
    for (let axis = 0; axis < 3; axis++) {
      const A = normals[u + axis],
        B = normals[v + axis];
      points[w + axis] =
        0.5 * (xyz[u + axis] + xyz[v + axis]) + scale * (db * B - da * A);
      normal[w + axis] = Math.round((A + B) * normalize);
      if (rgb) rgb[w + axis] = (dye[u + axis] + dye[v + axis] + 1) >> 1;
    }
    if (pleat) {
      for (let j = 0; j < 4; j++)
        pleat[4 * m + j] = Math.round(.5 * (pleat[4 * a + j] + pleat[4 * b + j]));
    }
    if (flex) {
      // The visitor's FK masks remain continuous on the curved range.
      for (let j = 0; j < 4; j++)
        flex[4 * m + j] = (flex[4 * a + j] + flex[4 * b + j] + 1) >> 1;
    }
    if (rig) {
      rig[4 * m] = skin[4 * a];
      if (skin[4 * a] === 22) {
        // Split after unpacking two 12-bit face coordinates. Averaging
        // the high and low bytes independently produces visible seams.
        const low = skin[4 * a + 3],
          high = skin[4 * b + 3];
        const x =
          ((skin[4 * a + 1] + skin[4 * b + 1]) << 3) +
          (((low >> 4) + (high >> 4) + 1) >> 1);
        const y =
          ((skin[4 * a + 2] + skin[4 * b + 2]) << 3) +
          (((low & 15) + (high & 15) + 1) >> 1);
        rig[4 * m + 1] = x >> 4;
        rig[4 * m + 2] = y >> 4;
        rig[4 * m + 3] = (x & 15) * 16 + (y & 15);
      } else
        for (let t = 1; t < 4; t++)
          rig[4 * m + t] = (skin[4 * a + t] + skin[4 * b + t] + 1) >> 1;
    } else
      for (let t = 0; t < 2; t++)
        patch[2 * m + t] = (uv[2 * a + t] + uv[2 * b + t] + 1) >> 1;
  }
  const close = near + 6 * count;
  const all = new Uint16Array(indices.length + close);
  all.set(indices);
  let ptr = indices.length;
  for (let i = 0; i < near; i += 3) {
    const code = mate[i / 3],
      side = code % 3;
    const a = indices[i + side],
      b = indices[i + ((side + 1) % 3)],
      c = indices[i + ((side + 2) % 3)];
    if (code) {
      const m = Math.floor(code / 3);
      all[ptr++] = a;
      all[ptr++] = m;
      all[ptr++] = c;
      all[ptr++] = m;
    } else all[ptr++] = a;
    all[ptr++] = b;
    all[ptr++] = c;
  }
  return {
    ...mesh,
    xyz: points,
    normals: normal,
    uv: patch,
    dye: rgb,
    skin: rig,
    flex,
    pleat,
    indices: all,
    close,
  };
}
