// After Blender export. Same vertices, attributes and rig for both ranges.
// Keep joints and material boundaries separate at coincident positions.
const fs = require("node:fs");
const path = require("node:path");
const { gzipSync, gunzipSync } = require("node:zlib");
const assert = require("node:assert/strict");

async function pack() {
  const { MeshoptSimplifier: simplify } =
    await import("three/examples/jsm/libs/meshopt_simplifier.module.js");
  const { facialIsland } = await import("./portrait-mask.mjs");
  await simplify.ready;
  assert.ok(simplify.supported);
  for (const [name, stride, target] of [
    ["amagasa", 13, 1940],
    ["kanpai", 16, 3460],
    ["bartender", 16, 2190],
  ]) {
    const file = path.join(
      process.argv[2] || path.resolve(__dirname, ".."),
      name + ".bin",
    );
    const data = gunzipSync(fs.readFileSync(file));
    const n = data.readUInt16LE(4),
      triangles = data.readUInt16LE(6);
    const start = 8 + n * stride,
      end = start + 6 * triangles;
    assert.match(
      data.toString("ascii", 0, 4),
      stride == 13 ? /^KSA[12]$/ : /^KNP[12]$/,
    );
    assert.ok(n && triangles && end <= data.length);
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < pos.length; i++)
      pos[i] =
        data.readInt16LE(8 + Math.floor(i / 3) * stride + 2 * (i % 3)) / 12000;
    const src = new Uint32Array(triangles * 3);
    for (let i = 0; i < src.length; i++)
      src[i] = data.readUInt16LE(start + i * 2);
    const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
    const body =
      stride === 13
        ? src
        : src.filter((i, j) => !facialIsland(view, src[j - (j % 3)]));
    const retained = (src.length - body.length) / 3;
    const [dst, err] = simplify.simplify(body, pos, 3, 3 * target, 0.02, [
      "Prune",
    ]);
    assert.ok(
      dst.length > 0 && dst.length < src.length && dst.every((i) => i < n),
    );
    const out = Buffer.alloc(end + 2 + 2 * dst.length);
    data.copy(out, 0, 0, end);
    out[3] = 50; // version 2 appends one additional index range
    out.writeUInt16LE(dst.length / 3, end);
    dst.forEach((i, j) => out.writeUInt16LE(i, end + 2 + j * 2));
    const packed = gzipSync(out, { level: 9 });
    fs.writeFileSync(file, packed);
    console.log(
      name,
      triangles,
      dst.length / 3 + retained,
      retained,
      err,
      packed.length,
    );
  }
}
pack().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
