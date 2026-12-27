// Capture the post-subdivision, welded cast from the same registered assets as the browser.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { buildSync } from "esbuild";
import { writeFileSync } from "node:fs";
import { stitch } from "./aruki-cut.mjs";
import { streetHands } from "./street-hands.mjs";
import { fileURLToPath } from "node:url";
import { crossing, cafePlate } from "./crossing.mjs";
import { actorIndices } from "./portrait-mask.mjs";
import { streetCurves } from "./street-curves.mjs";

const unpack = (id) =>
  Uint8Array.from(
    gunzipSync(readFileSync(new URL("../" + id + ".bin", import.meta.url))),
  ).buffer;
const raw = unpack("amagasa"),
  d = new DataView(raw);
const n = d.getUint16(4, true),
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
const module = {};
const compiled = buildSync({
  entryPoints: [fileURLToPath(new URL("./kanpai.js", import.meta.url))],
  bundle: true,
  platform: "node",
  format: "cjs",
  write: false,
});
new Function("module", compiled.outputFiles[0].text)(module);
const pair = module.exports.characterMesh(unpack("kanpai"));
const chefs = unpack("chef");
const motion = {};
const solver = buildSync({
  entryPoints: [fileURLToPath(new URL("./gait.js", import.meta.url))],
  bundle: true,
  platform: "node",
  format: "cjs",
  write: false,
});
new Function("module", solver.outputFiles[0].text)(motion);
const walk = [0, 1].map((day) => {
  const g = motion.exports.createGait();
  return Array.from({ length: 33 }, (_, i) => {
    g.pose((i / 32 + 0.5 * day) * (day ? 1.17 : 1.11), day, -1);
    return Object.fromEntries(
      Object.entries(g.uniforms).map(([k, u]) => [k, u.value.toArray()]),
    );
  });
});
const both = crossing(
  body,
  pair,
  indices.length,
  tris * 3,
  module.exports.characterMesh(cafePlate(chefs)),
);
const { xyz: pos, skin: dye, ranges } = both;
const detail = stitch(both, new Array(108).fill(0));
const end = pos.length / 3,
  part = detail.ranges[0][1];
const shell = [];
for (let i = part.offset; i < part.offset + part.count; i += 3) {
  if (detail.indices[i] >= end + 36)
    shell.push(detail.indices[i], detail.indices[i + 1], detail.indices[i + 2]);
}
const { offset, count } = ranges[0][1];
const hands = [...new Set(both.indices.slice(offset, offset + count))]
  .filter((i) => {
    const z = dye[4 * i];
    return z === 9 || (z === 5 && [218, 237].includes(dye[4 * i + 1]));
  })
  .sort((a, b) => a - b);
if (hands.length !== 834) throw Error("Hand bind changed");
writeFileSync(
  process.argv[2],
  JSON.stringify({
    walk,
    shell,
    xyz: Array.from(detail.xyz, (v) => Math.round(v * 12000) / 12),
    skin: Array.from(detail.skin),
    hands,
    faces: ranges.map(([, r]) =>
      Array.from(both.indices.slice(r.offset, r.offset + r.count)),
    ),
  }),
);
