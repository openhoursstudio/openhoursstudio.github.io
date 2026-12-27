import plates from "./matsuri-data.mjs";

// A bake for the two registered heads. All allocations and comb fitting
// happen once. The existing GPU face and hair rig then owns every pose.
const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const signed = (b) => (b << 24) >> 24;
const word = (a, i) => a[i] | (a[i + 1] << 8);
const key = (a, b) => Math.min(a, b) * 65536 + Math.max(a, b);

function uv(s, a, axis) {
  const n = s[a * 4 + 3];
  return s[a * 4 + axis + 1] * 16 + (axis ? n & 15 : n >> 4);
}

export function kasane(body) {
  if (!body.ranges) return body;
  const n = body.xyz.length / 3,
    base = body.skin;
  let length = n,
    triangles = 0;
  // An old cached pair must keep its own groom. Check both strips and
  // both sides of each authored split before touching buffer contents.
  const scans = plates.map(([first, edges, shape, hair]) => {
    const cut = bytes(edges),
      moves = bytes(shape),
      locks = bytes(hair);
    const count = locks.length / 2;
    length += cut.length / 4 + moves.length / 8 + count;
    triangles += cut.length / 2;
    return { first, cut, moves, locks, count };
  });
  if (length >= 65535) return body;
  for (const { first, count, cut, moves } of scans) {
    if (base[4 * first] !== 33 || base[4 * (first + count - 1)] !== 33)
      return body;
    for (let i = 0; i < cut.length; i += 2)
      if (base[4 * word(cut, i)] !== 30) return body;
    for (let i = 0; i < moves.length; i += 8) {
      const id = word(moves, i);
      if (id < 60000 && base[id * 4] !== 30) return body;
    }
  }
  function extend(a, k) {
    const b = new a.constructor(length * k);
    b.set(a);
    return b;
  }
  const xyz = extend(body.xyz, 3),
    normals = extend(body.normals, 3);
  const guide = extend(body.guide, 3),
    skin = extend(base, 4);
  const indices = new Uint16Array(body.indices.length + 3 * triangles);
  let next = n,
    cursor = body.ranges[0][0].offset;
  indices.set(body.indices.subarray(0, cursor));
  const map = new Uint16Array(n);
  function copy(id) {
    if (map[id]) return map[id];
    const j = next++;
    for (let k = 0; k < 3; k++) {
      xyz[3 * j + k] = xyz[3 * id + k];
      normals[3 * j + k] = normals[3 * id + k];
      guide[3 * j + k] = guide[3 * id + k];
    }
    for (let k = 0; k < 4; k++) skin[4 * j + k] = base[4 * id + k];
    map[id] = j;
    return j;
  }
  const ranges = [];
  for (const [day, { first, cut, moves, locks, count }] of scans.entries()) {
    const [far, near] = body.ranges[day];
    indices.set(
      body.indices.subarray(far.offset, far.offset + far.count),
      cursor,
    );
    const farStart = cursor;
    cursor += far.count;
    const start = cursor,
      midpoint = next;
    const cuts = new Map();
    map.fill(0);
    for (let i = 0; i < cut.length; i += 4) {
      const a = word(cut, i),
        b = word(cut, i + 2),
        j = next++;
      cuts.set(key(a, b), j);
      for (let k = 0; k < 3; k++) {
        xyz[3 * j + k] = 0.5 * (xyz[3 * a + k] + xyz[3 * b + k]);
        normals[3 * j + k] = Math.round(
          0.5 * (normals[3 * a + k] + normals[3 * b + k]),
        );
      }
      const u = Math.round(0.5 * (uv(base, a, 0) + uv(base, b, 0)));
      const v = Math.round(0.5 * (uv(base, a, 1) + uv(base, b, 1)));
      skin[4 * j] = 30;
      skin[4 * j + 1] = u >> 4;
      skin[4 * j + 2] = v >> 4;
      skin[4 * j + 3] = (u & 15) * 16 + (v & 15);
    }
    for (let i = 0; i < moves.length; i += 8) {
      const id = word(moves, i),
        j = id >= 60000 ? midpoint + (id - 60000) : copy(id);
      for (let k = 0; k < 3; k++) {
        xyz[j * 3 + k] += 0.0001 * signed(moves[i + 2 + k]);
        const l = j * 3 + k;
        normals[l] = Math.max(
          -127,
          Math.min(127, normals[l] + signed(moves[i + 5 + k])),
        );
      }
    }
    // Preserve the skin's original comb direction and UV tangent at each
    // ring. Root, arc and taper come from the shaped Blender curve.
    for (let i = 0; i < count; i += 2) {
      const a = first + i,
        b = a + 1,
        j = copy(a),
        l = copy(b);
      const oldWidth = Math.hypot(
        xyz[3 * b] - xyz[3 * a],
        xyz[3 * b + 1] - xyz[3 * a + 1],
        xyz[3 * b + 2] - xyz[3 * a + 2],
      );
      const radius = locks[2 * i + 3] / 24000 / Math.max(1e-6, oldWidth);
      for (let k = 0; k < 3; k++) {
        const sign = k === 2 ? -1 : 1;
        const x = xyz[3 * a + k],
          y = xyz[3 * b + k];
        const centre =
          0.5 * (x + y) + sign * 0.00025 * signed(locks[i * 2 + k]);
        xyz[j * 3 + k] = centre - radius * (y - x);
        xyz[l * 3 + k] = centre + radius * (y - x);
      }
    }
    for (let i = near.offset; i < near.offset + near.count; i += 3) {
      const ids = body.indices;
      const a = ids[i],
        b = ids[i + 1],
        c = ids[i + 2];
      if (base[a * 4] === 30) {
        // No two selected edges occupy the same triangle. Split both
        // incident faces in winding order to keep a watertight cheek.
        let hit = false;
        for (let e = 0; e < 3; e++) {
          const x = ids[i + e],
            y = ids[i + ((e + 1) % 3)],
            z = ids[i + ((e + 2) % 3)];
          const m = cuts.get(key(x, y));
          if (!m) continue;
          indices[cursor++] = map[x] || x;
          indices[cursor++] = m;
          indices[cursor++] = map[z] || z;
          indices[cursor++] = m;
          indices[cursor++] = map[y] || y;
          indices[cursor++] = map[z] || z;
          hit = true;
          break;
        }
        if (hit) continue;
      }
      indices[cursor++] = map[a] || a;
      indices[cursor++] = map[b] || b;
      indices[cursor++] = map[c] || c;
    }
    if (cursor - start !== near.count + cut.length * 1.5) return body;
    ranges.push([
      { offset: farStart, count: far.count },
      { offset: start, count: cursor - start },
    ]);
  }
  return {
    ...body,
    xyz: xyz.subarray(0, next * 3),
    normals: normals.subarray(0, next * 3),
    guide: guide.subarray(0, next * 3),
    skin: skin.subarray(0, next * 4),
    indices,
    ranges,
  };
}
