import { decodeVisitor } from "./visitor-mesh.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
const read = (name) => readFileSync(new URL("../" + name, import.meta.url));
for (const [name, near, far, top] of [
  ["message", 6139, 839, 1.686],
  ["call", 6274, 840, 1.86],
]) {
  const zip = read(name + ".bin");
  const tex = read(name + ".webp");
  const raw = Uint8Array.from(gunzipSync(zip)).buffer;
  const mesh = decodeVisitor(raw);
  assert.equal(tex.toString("ascii", 8, 12), "WEBP");
  assert.ok(zip.length < 110000 && tex.length < 210000);
  assert.equal(mesh.near, 3 * near);
  assert.equal(mesh.far, 3 * far);
  assert.equal(mesh.near + mesh.far, mesh.indices.length);
  let shell = 0;
  for (const [start, end] of [
    [0, mesh.near],
    [mesh.near, mesh.indices.length],
  ]) {
    let min = 2,
      max = 0;
    for (const index of mesh.indices.subarray(start, end)) {
      const h = mesh.xyz[3 * index + 1];
      min = Math.min(min, h);
      max = Math.max(max, h);
      const norm = mesh.normals.subarray(3 * index, 3 * index + 3);
      assert.ok(Math.abs(Math.hypot(...norm) - 127) < 1.5);
      const u = mesh.uv[2 * index];
      if (start) assert.equal(u, 0);
      else if (!u) shell++;
    }
    assert.ok(Math.abs(min) < 0.012 && Math.abs(max - top) < 0.024);
  }
  assert.equal(shell, name === "call" ? 402 : 0);
  for (const input of [null, raw.slice(0, 9), raw.slice(0, -1)])
    assert.equal(decodeVisitor(input), null);
  for (const i of [0, 4, 6, 8, 10 + (mesh.dye.length / 3) * 16]) {
    const corrupt = raw.slice(0);
    new DataView(corrupt).setUint16(i, 65535, true);
    assert.equal(decodeVisitor(corrupt), null);
  }
  console.log(name, near, far, zip.length + tex.length);
}
