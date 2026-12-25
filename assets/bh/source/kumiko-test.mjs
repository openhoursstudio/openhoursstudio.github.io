// Byte-level fixtures from the Blender streams before lossless packing.
// A change of compression library may change gzip bytes but never these hashes.
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { gunzipSync } from "node:zlib";
import { decodeMesh, unfilterMesh, sumiTexels } from "./kumiko.mjs";

const samples = [
  ["roji", 242917, 348027, "78704f0bc4cadcd1a631c7c799f8ed7afa7e5cd5fb9a32c90dd1c87aadc205f4"],
  ["yoi", 555873, 1861508, "962228f5b54a814caeccb6eb78d1480170d9f9c49f7944adff7a7bd128511612"],
  ["ramen", 519148, 820710, "cafcb4d6494a0f0f1c95962f5130ad329647bc26b2bbeb85b7939097c63733e4"],
  ["hotaru-set", 92232, 186570, "858acd8ee91dc48d2c9297f8f427abed77fec7e9c160f7d0c0ca34f325add13a"],
  ["kaede-set", 115056, 222568, "779cd61336cb43a35b0563fb785bec313d5376950cec99536f72be9163c2d41b"],
  ["handset", 161002, 296140, "197c541eb008b536fc17e31c002e1678a45e15bb45644c898d41e9c1448b56e5"],
];
const hash = (data) => createHash("sha256").update(new Uint8Array(data)).digest("hex");
let total = 0, before = 0, shopBytes = 0;
for (const [name, oldBytes, length, digest] of samples) {
  const blob = await readFile(new URL("../" + name + ".bin", import.meta.url));
  const result = await decodeMesh(new Response(blob));
  assert.equal(result.byteLength, length);
  assert.equal(hash(result), digest, name + " vertex or index changed");
  // A stale browser cache can return the original, unfiltered layout.
  assert.equal(hash(unfilterMesh(result)), digest);
  const bytes = Uint8Array.from(gunzipSync(blob));
  assert.notEqual(hash(bytes), digest, name + " has an unfiltered stream");
  assert.throws(() => unfilterMesh(bytes.slice(0, -1).buffer));
  assert.throws(() => unfilterMesh(new Uint8Array([...bytes.subarray(0, 6), 255, 255]).buffer));
  const extra = new Uint8Array(bytes.length + 1);
  extra.set(bytes);
  assert.throws(() => unfilterMesh(extra.buffer));
  // Reject out-of-range references before a bad index reaches WebGL.
  const dv = new DataView(bytes.buffer);
  const bar = name === "yoi";
  const single = name !== "handset" && !bar;
  const start = single ? 8 : 12;
  const vertices = dv.getUint32(start - 8, true) & 65535;
  const at = start + vertices * (bar ? 16 : single ? 13 : 10);
  if (bar) dv.setUint32(at, vertices, true);
  else dv.setUint16(at, vertices, true);
  assert.throws(() => unfilterMesh(bytes.buffer), /index/);
  console.log(name, oldBytes, "->", blob.length, "bytes, original mesh verified");
  if (name !== "roji") shopBytes += blob.length;
  total += blob.length;
  before += oldBytes;
}
assert.ok(shopBytes < 350000);
assert.ok(total < 480000);

// Check the packed stone plate against the original GPU pixel stream,
// then independently reconstruct the old storage and verify cached reads.
const plate = await readFile(new URL("../sumi.bin", import.meta.url));
const packed = Uint8Array.from(gunzipSync(plate));
const pixels = sumiTexels(packed.buffer);
assert.equal(hash(pixels),"84d9e7837775a15aaf507c947ff66eeab932fd5b3c2994fd126f901d3267e86e");
const legacy = new Uint8Array(320 * 320 * 3);
for (let i=0;i<320*320;i++) {
  legacy[2*i] = pixels[4*i]/17 | (pixels[4*i+1]/17 << 4);
  legacy[2*i+1] = pixels[4*i+2]/17;
  legacy[320*320*2+i] = pixels[4*i+3]/8;
}
assert.equal(hash(legacy),"0d90d9d0f59cd51c4b1a9519970a933bdadfb1e888771d5e5990276e83e8e5cb");
assert.deepEqual(sumiTexels(legacy.buffer),pixels);
assert.equal(sumiTexels(null),null);
assert.equal(sumiTexels(packed.slice(1).buffer),null);
const badGrain=packed.slice();
badGrain[4+3*320*160]=255;
assert.equal(sumiTexels(badGrain.buffer),null);
packed[0]=0;
assert.equal(sumiTexels(packed.buffer),null);
assert.ok(plate.length < 145000);
console.log("sumi",164000,"->",plate.length,"bytes, original RGBA verified");
total+=plate.length;
before+=164000;
console.log("Packed", total, "was", before, "saved", before - total);
