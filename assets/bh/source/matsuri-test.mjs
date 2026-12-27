// Check the fully fitted street ranges, including the distance fallback.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { buildSync } from "esbuild";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { crossing, cafePlate } from "./crossing.mjs";
import { actorIndices } from "./portrait-mask.mjs";
import { streetCurves } from "./street-curves.mjs";
import { streetHands } from "./street-hands.mjs";
import { fitCrossing } from "./aruki.mjs";
import { stitch } from "./aruki-cut.mjs";
import plate from "./aruki-data.mjs";
import { kasane } from "./matsuri.mjs";

const unpack = (id) =>
  Uint8Array.from(
    gunzipSync(readFileSync(new URL("../" + id + ".bin", import.meta.url))),
  ).buffer;
const raw = unpack("amagasa"),
  d = new DataView(raw),
  n = d.getUint16(4, true),
  tris = d.getUint16(6, true);
const indices = actorIndices(raw, 0x4b534131, 13, n, tris);
const xyz = new Float32Array(n * 3),
  normals = new Int8Array(n * 3),
  skin = new Uint8Array(n * 4);
for (let i = 0; i < n; i++) {
  const k = 8 + i * 13;
  for (let j = 0; j < 3; j++) {
    xyz[3 * i + j] = d.getInt16(k + j * 2, true) / 12000;
    normals[3 * i + j] = d.getInt8(k + j + 6);
  }
  skin.set(new Uint8Array(raw, k + 9, 4), 4 * i);
}
const body = streetHands(
  streetCurves({ xyz, normals, skin, indices, near: tris * 3 }),
  indices.length,
);
const mod = {};
const compiled = buildSync({
  entryPoints: [fileURLToPath(new URL("./kanpai.js", import.meta.url))],
  bundle: true,
  platform: "node",
  format: "cjs",
  write: false,
});
new Function("module", compiled.outputFiles[0].text)(mod);
const mesh = mod.exports.characterMesh;
const bind = crossing(
  body,
  mesh(unpack("kanpai")),
  indices.length,
  tris * 3,
  mesh(cafePlate(unpack("chef"))),
);
const stock = stitch(bind, plate.welt);
const close = fitCrossing(bind);
assert.equal(kasane(body), body);
const stale = { ...stock, skin: new Uint8Array(stock.skin.length) };
assert.equal(kasane(stale), stale);
for (const [k, v] of Object.entries({
  xyz: 3,
  normals: 3,
  skin: 4,
  guide: 3,
})) {
  assert.equal(close[k].length / v, close.xyz.length / 3);
  if (k !== "guide")
    assert.deepEqual(close[k].subarray(0, stock[k].length), stock[k]);
}
assert(close.xyz.every(Number.isFinite));
const span = (o, day, near) => {
  const { offset, count } = o.ranges[day][near];
  return o.indices.slice(offset, offset + count);
};
for (const day of [0, 1]) {
  const far = span(stock, day, 0);
  assert.deepEqual(span(close, day, 0), far);
  const old = span(stock, day, 1),
    next = span(close, day, 1);
  assert.equal(next.length - old.length, 136 * 3);
  assert(next.length / 3 < 15500);
  let locks = 0,
    nose = 0;
  const edges = new Map(),
    newVerts = new Set();
  for (let i = 0; i < next.length; i += 3) {
    const a = next[i];
    if (close.skin[4 * a] === 33) locks++;
    if (close.skin[4 * a] !== 30) continue;
    for (let j = 0; j < 3; j++) {
      const v = next[i + j],
        w = next[i + ((j + 1) % 3)];
      assert(v < close.xyz.length / 3);
      const edge = Math.min(v, w) * 65536 + Math.max(v, w);
      edges.set(edge, (edges.get(edge) || 0) + 1);
      if (v >= stock.xyz.length / 3) newVerts.add(v);
      const px = close.xyz[v * 3],
        py = close.xyz[v * 3 + 1];
      if (Math.abs(px) < 0.019 && py > 1.49 && py < 1.53) nose++;
    }
  }
  assert.equal(locks, 1056);
  assert(nose > 64 && newVerts.size >= 500);
  // The number of open borders on the captured map remains identical.
  function border(ids, src) {
    const count = new Map();
    for (let i = 0; i < ids.length; i += 3) {
      if (src.skin[ids[i] * 4] !== 30) continue;
      for (let j = 0; j < 3; j++) {
        const a = ids[i + j],
          b = ids[i + ((j + 1) % 3)],
          k = Math.min(a, b) * 65536 + Math.max(a, b);
        count.set(k, (count.get(k) || 0) + 1);
      }
    }
    return [...count.values()].filter((x) => x === 1).length;
  }
  assert.equal(
    border(old, stock),
    [...edges.values()].filter((x) => x === 1).length,
  );
  console.log("Kasane", day, {
    locks,
    newVertices: newVerts.size,
    triangles: next.length / 3,
    farLocks: far.filter((i) => stock.skin[i * 4] === 33).length,
  });
}
