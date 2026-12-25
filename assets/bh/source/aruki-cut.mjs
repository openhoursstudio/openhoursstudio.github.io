// Cut the small, high-curvature details once at load. Millimetres in this
// file, metres in the buffers. The stitch pattern is also used by the
// Blender exporter. The old reflection and unregistered ranges stay intact.
export function stitch(body, welt) {
  if (!body.ranges) return body;
  const first = body.xyz.length / 3,
    base = body.skin,
    parts = [],
    points = [],
    fabric = [];
  const point = (x, y, z, ink) => {
    points.push(0.001 * x, 0.001 * y, 0.001 * z);
    fabric.push(...ink);
  };
  const weltInk = [1, 79, 100, 114];
  for (let i = 0; i < welt.length; i += 3)
    point(welt[i] / 10, welt[i + 1] / 10, welt[i + 2] / 10, weltInk);
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 5; j++)
      for (let k = 0; k < 2; k++) {
        const a = first + i * 18 + j * 3 + k;
        if (i) parts.push(a, a + 3, a + 4, a, a + 4, a + 1);
        else parts.push(a, a + 4, a + 3, a, a + 1, a + 4);
      }
  const ends = parts.length;
  // Ring loft with caps. Bulge at the gusset, ease the corners around
  // a narrow roll, and tuck the upper lip under the strap.
  function loft(n, rows, ink, shape) {
    const from = first + points.length / 3;
    rows.forEach((row, j) => {
      for (let i = 0; i < n; i++) {
        const a = (i * Math.PI * 2) / n;
        shape(row, Math.cos(a), Math.sin(a), ink);
        const b = from + j * n + i,
          c = from + j * n + ((i + 1) % n);
        if (j) parts.push(b - n, b, c, c, c - n, b - n);
        if (i > 0 && i < n - 1) {
          if (!j) parts.push(from, b, c);
          if (j === rows.length - 1) parts.push(from + j * n, c, b);
        }
      }
    });
  }
  const pinch = (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.365);
  const saddle = ([y, x, z, d], u, v, ink) =>
    point(169 + x * pinch(u), y, z + pinch(v) * d, ink);
  loft(
    16,
    [
      [767, 100, 121, 29],
      [771, 113, 121, 38],
      [783, 118, 121, 41],
      [854, 119, 124, 43],
      [941, 115, 126, 37],
      [955, 109, 128, 31],
    ],
    [4, 99, 56, 38],
    saddle,
  );
  loft(
    16,
    [
      [842, 95, 164, 5],
      [847, 111, 164, 10],
      [862, 119, 164, 11],
      [935, 119, 164, 11],
      [955, 113, 161, 10],
      [960, 107, 157, 6],
    ],
    [4, 133, 70, 49],
    saddle,
  );
  // Calf, ankle and kneecap are rounded separately. The projected shin
  // weight still uses the original 449 mm knee and 92 mm ankle centres.
  for (const s of [-1, 1]) {
    const trouser = ([y, z, w, d], u, v, ink) =>
      point(s * 80 + w * u, y, z + d * v, ink);
    loft(
      12,
      [
        [90, 0, 55, 66],
        [133, 7, 59, 70],
        [163, 6, 56, 68],
        [191, 4, 53, 64],
        [273, 4, 56, 66],
        [345, -8, 61, 72],
        [404, -24, 60, 66],
        [447, -32, 60, 69],
        [497, -26, 64, 69],
        [561, -19, 67, 71],
        [628, -12, 71, 81],
        [846, 0, 78, 94],
      ],
      [2, 41, 47, 57],
      trouser,
    );
    loft(
      12,
      [
        [112, 4, 59, 73],
        [116, 4, 64, 78],
        [145, 6, 65, 79],
        [153, 7, 62, 76],
        [155, 7, 57, 70],
      ],
      [2, 62, 69, 83],
      trouser,
    );
    const shoe = ([y, z, w, d], u, v, ink) =>
      point(s * 80 + pinch(u) * w * (1 - 0.09 * v), y, z + pinch(v) * d, ink);
    loft(
      12,
      [
        [2, -54, 54, 151],
        [6, -54, 57, 151],
        [18, -54, 57, 150],
      ],
      [2, 30, 25, 31],
      shoe,
    );
    loft(
      12,
      [
        [16, -54, 55, 147],
        [32, -54, 55, 146],
        [48, -51, 54, 142],
        [57, -34, 51, 121],
        [78, -5, 50, 86],
        [102, 2, 47, 66],
      ],
      [2, 40, 31, 32],
      shoe,
    );
  }
  const end = first + points.length / 3;
  if (end >= 65535) return body;
  function extend(src, size) {
    const dest = new src.constructor(end * size);
    dest.set(src);
    return dest;
  }
  const xyz = extend(body.xyz, 3),
    normals = extend(body.normals, 3),
    guide = extend(body.guide, 3),
    skin = extend(base, 4);
  xyz.set(points, 3 * first);
  skin.set(fabric, 4 * first);
  const sum = new Float32Array(points.length);
  for (let i = 0; i < parts.length; i += 3) {
    const a = 3 * (parts[i] - first),
      b = 3 * (parts[i + 1] - first),
      c = 3 * (parts[i + 2] - first);
    const x = points[b] - points[a],
      y = points[b + 1] - points[a + 1],
      z = points[b + 2] - points[a + 2];
    const l = points[c] - points[a],
      m = points[c + 1] - points[a + 1],
      n = points[c + 2] - points[a + 2];
    const u = y * n - z * m,
      v = z * l - x * n,
      w = x * m - y * l,
      r = Math.hypot(u, v, w) || 1;
    for (let j = i; j < i + 3; j++) {
      const k = (parts[j] - first) * 3;
      sum[k] += u / r;
      sum[k + 1] += v / r;
      sum[k + 2] += w / r;
    }
  }
  for (let i = 0; i < sum.length; i += 3) {
    const factor = 127 / (Math.hypot(sum[i], sum[i + 1], sum[i + 2]) || 1);
    for (let k = i; k < i + 3; k++)
      normals[3 * first + k] = Math.round(sum[k] * factor);
  }
  const indices = new Uint16Array(
    body.indices.length + 2 * (parts.length + ends),
  );
  let out = body.ranges[0][0].offset;
  indices.set(body.indices.subarray(0, out));
  const ranges = body.ranges.map((pair) =>
    pair.map(({ offset, count }, near) => {
      const start = out;
      for (let i = offset; i < offset + count; i += 3) {
        const a = body.indices[i],
          kind = skin[a * 4],
          red = skin[a * 4 + 1];
        if (kind === 1 && red === 79) continue;
        if (near && (kind === 2 || (kind === 4 && (red === 99 || red === 133))))
          continue;
        indices[out++] = a;
        indices[out++] = body.indices[i + 1];
        indices[out++] = body.indices[i + 2];
      }
      const finish = near ? parts.length : ends;
      for (let j = 0; j < finish; j++) indices[out++] = parts[j];
      return { offset: start, count: out - start };
    }),
  );
  return {
    ...body,
    xyz,
    normals,
    guide,
    skin,
    indices: indices.subarray(0, out),
    ranges,
  };
}
