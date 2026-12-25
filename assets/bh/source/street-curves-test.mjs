import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { decodeVisitor } from "./visitor-mesh.mjs";
import { actorIndices } from "./portrait-mask.mjs";
import { streetCurves } from "./street-curves.mjs";

function rigged(raw) {
  const d = new DataView(raw),
    n = d.getUint16(4, true),
    count = d.getUint16(6, true);
  const indices = actorIndices(raw, 0x4b534131, 13, n, count);
  const xyz = new Float32Array(n * 3),
    normals = new Int8Array(n * 3),
    skin = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const b = 8 + i * 13;
    for (let j = 0; j < 3; j++) {
      xyz[3 * i + j] = d.getInt16(b + j * 2, true) / 12000;
      normals[3 * i + j] = d.getInt8(b + 6 + j);
    }
    for (let j = 0; j < 4; j++) skin[4 * i + j] = d.getUint8(b + 9 + j);
  }
  return { xyz, normals, indices, skin, near: 3 * count };
}

function normal(mesh, i) {
  const { indices, xyz } = mesh;
  const a = indices[i] * 3,
    b = indices[i + 1] * 3,
    c = indices[i + 2] * 3;
  const x = xyz[b] - xyz[a],
    y = xyz[b + 1] - xyz[a + 1],
    z = xyz[b + 2] - xyz[a + 2];
  const u = xyz[c] - xyz[a],
    v = xyz[c + 1] - xyz[a + 1],
    w = xyz[c + 2] - xyz[a + 2];
  return [y * w - z * v, z * u - x * w, x * v - y * u];
}

for (const name of ["message", "call", "amagasa"]) {
  const raw = Uint8Array.from(
    gunzipSync(readFileSync(new URL("../" + name + ".bin", import.meta.url))),
  ).buffer;
  const source = name === "amagasa" ? rigged(raw) : decodeVisitor(raw);
  const before = performance.now();
  const out = streetCurves(source);
  const ms = performance.now() - before;
  const n = source.xyz.length / 3,
    added = out.xyz.length / 3 - n;
  assert.equal(out.close, source.near + added * 6);
  assert.equal(out.indices.length, source.indices.length + out.close);
  for (const key of ["xyz", "normals", "uv", "skin", "dye", "indices"]) {
    if (source[key])
      assert.deepEqual(out[key].subarray(0, source[key].length), source[key]);
  }
  const counts = new Uint8Array(added);
  let flips = 0,
    head = 0,
    apex = 0,
    partCounts = {},
    warped = 0;
  let cursor = source.indices.length;
  for (let i = 0; i < source.near; i += 3) {
    if (out.indices[cursor + 1] < n) {
      assert.deepEqual(
        out.indices.subarray(cursor, cursor + 3),
        source.indices.subarray(i, i + 3),
      );
      cursor += 3;
      continue;
    }
    const [a, m, c, m2, b, c2] = out.indices.subarray(cursor, cursor + 6);
    assert.equal(m, m2);
    assert.equal(c, c2);
    assert(m < n + added);
    const tri = [...source.indices.subarray(i, i + 3)];
    assert(tri.includes(a) && tri.includes(b) && tri.includes(c));
    const N = normal(source, i);
    for (let j = 0; j < 2; j++) {
      const M = normal(out, cursor + 3 * j);
      if (M.reduce((sum, v, k) => sum + N[k] * v, 0) <= 0) flips++;
    }
    counts[m - n]++;
    const dev = Math.hypot(
      ...[0, 1, 2].map(
        (k) =>
          out.xyz[3 * m + k] - 0.5 * (out.xyz[3 * a + k] + out.xyz[3 * b + k]),
      ),
    );
    if (dev > 0.0001) warped++;
    apex = Math.max(apex, dev);
    head += Number(out.xyz[m * 3 + 1] > 1.37);
    if (out.skin) {
      const part = out.skin[4 * m];
      partCounts[part] = (partCounts[part] || 0) + 1;
      assert.equal(part, out.skin[4 * a]);
      assert.equal(part, out.skin[4 * b]);
      if (part === 22) {
        const xy = (i, k) =>
          out.skin[4 * i + k + 1] * 16 +
          ((out.skin[4 * i + 3] >> (4 - 4 * k)) & 15);
        for (let k = 0; k < 2; k++)
          assert.equal(xy(m, k), Math.round(0.5 * (xy(a, k) + xy(b, k))));
      }
    } else {
      for (let k = 0; k < 2; k++)
        assert.equal(
          out.uv[m * 2 + k],
          Math.round(0.5 * (out.uv[2 * a + k] + out.uv[2 * b + k])),
        );
    }
    cursor += 6;
  }
  console.log({
    name,
    added,
    head: head / 2,
    warped: warped / 2,
    flips,
    apex,
    partCounts,
    ms,
  });
  assert.equal(cursor, out.indices.length);
  // Each added midpoint has one incident pair on either side.
  assert(counts.every((c) => c === 2));
  assert(head / 2 > added * 0.5 && warped / 2 > added * 0.9);
  if (out.skin) assert(partCounts[22] / 2 > 250);
  for (let v = n; v < n + added; v++)
    assert(
      Math.abs(Math.hypot(...out.normals.subarray(v * 3, v * 3 + 3)) - 127) < 1,
    );
  assert(added > 400 && added <= (source.skin ? 720 : 950));
  assert(apex <= 0.0033);
  assert.equal(flips, 0);
}
