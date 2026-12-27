// Fit the back of the handset lost to reconstruction at the near ear.
// Orthonormal axes from a trimmed plane fit to the HSR0040-Body-012 case.
// Work in millimetres in Y-up actor space. Append to the close range only.
// The new vertices have no photographic UV, so the same shader reads dye.
const fs = require("node:fs");
const { gunzipSync, gzipSync } = require("node:zlib");
const assert = require("node:assert/strict");
module.exports = function fit(source, file) {
  const stream = gunzipSync(fs.readFileSync(source));
  const n = stream.readUInt16LE(4),
    faces = stream.readUInt16LE(6);
  assert.equal(stream.toString("ascii", 0, 4), "HSR1");
  // Five-bit fallback colours are only used by reflections or when the
  // high-resolution texture cannot load. Leave positions and normals intact.
  for (let i = 0; i < n; i++)
    for (let c = 0; c < 3; c++) {
      const j = 10 + i * 16 + 9 + c;
      stream[j] = (stream[j] & 248) | 4;
    }
  const positions = [],
    indices = [];
  const width = [0.438239, 0.525207, 0.729455],
    height = [0.109608, 0.774253, -0.623312],
    outward = [-0.892151, 0.353113, 0.281741],
    pivot = [-111.315, 1680, 66];
  const basis = (i, a, b, c) => width[i] * a + height[i] * b + outward[i] * c;
  function ring(x, y, d, a, b, r, steps, dye, tilt) {
    const start = n + positions.length;
    for (let q = 0; q < 4; q++) {
      for (let j = 0; j < steps; j++) {
        const angle = ((q + j / (a === r ? steps : steps - 1)) * Math.PI) / 2,
          u = Math.cos(angle),
          v = Math.sin(angle);
        const X = x + (a - r) * Math.sign(Math.cos((q * Math.PI) / 2 + 0.7)),
          Y = y + (b - r) * Math.sign(Math.sin((q * Math.PI) / 2 + 0.7));
        const node = Buffer.alloc(16);
        for (let i = 0; i < 3; i++) {
          const coord = pivot[i] + basis(i, X + r * u, Y + r * v, d);
          node.writeInt16LE(Math.round(coord * 15), 2 * i);
          const side = Math.sin(tilt);
          node.writeInt8(
            Math.round(127 * basis(i, side * u, side * v, Math.cos(tilt))),
            6 + i,
          );
          node[9 + i] = dye[i];
        }
        positions.push(node);
      }
    }
    return start;
  }
  function connect(a, b, k) {
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k;
      indices.push(a + i, a + j, b + i, b + i, a + j, b + j);
    }
  }
  function cap(a, k) {
    for (let i = 1; i < k - 1; i++) indices.push(a, a + i, a + i + 1);
  }
  const base = (z, a, b, color, angle) =>
    ring(8.5, -42, z, a, b, 9, 3, color, angle);
  const shell = base(-7, 43, 84, [39, 43, 46], 1.58);
  const rim = base(2, 43, 84, [119, 119, 126], 1.19);
  const top = base(4, 41, 82, [47, 54, 58], 0.05);
  connect(shell, rim, 12);
  connect(rim, top, 12);
  cap(top, 12);
  // Two circular lens rims in the upper corner.
  for (const y of [26, 8]) {
    const lens = (d, r, rgb, t) => ring(-17, y, d, r, r, r, 2, rgb, t);
    const edge = lens(4.1, 7.7, [55, 58, 61], 1.2);
    const metal = lens(6.6, 7.3, [150, 156, 164], 0.75);
    const optic = lens(6.65, 5.9, [18, 26, 36], 0);
    connect(edge, metal, 8);
    connect(metal, optic, 8);
    cap(optic, 8);
  }
  const split = 10 + 16 * n,
    front = split + faces * 6;
  const extra = Buffer.alloc(2 * indices.length);
  indices.forEach((v, i) => extra.writeUInt16LE(v, 2 * i));
  stream.writeUInt16LE(n + positions.length, 4);
  stream.writeUInt16LE(faces + indices.length / 3, 6);
  fs.writeFileSync(
    file,
    gzipSync(
      Buffer.concat([
        stream.subarray(0, split),
        ...positions,
        stream.subarray(split, front),
        extra,
        stream.subarray(front),
      ]),
      { level: 9 },
    ),
  );
};
