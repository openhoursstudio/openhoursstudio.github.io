// Compare the native KSA2 and KSA1 paths against the original Blender
// payload and the attributes emitted by the original KSA1 browser decoder.
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { gunzipSync } from "node:zlib";
import { decodeKissaten } from "./kissaten-codec.mjs";

const hash = (data) => createHash("sha256").update(data).digest("hex");
const file = await readFile(new URL("../kissaten.bin", import.meta.url));
const packed = Uint8Array.from(gunzipSync(file));
const view = new DataView(packed.buffer);
assert.equal(view.getUint32(20), 0x4b534132);
assert.ok(file.length < 180000);

// Build the original independent byte stream without consulting the decoder.
const legacy = packed.slice();
legacy[23] = 49;
const offset = 24 + view.getUint32(16, true);
const end = packed.length - 512 * 512 * 4;
const count = (end - offset) / 13;
for (let i = 0; i < end - offset; i++)
  legacy[offset + i] = packed[offset + (i % 13) * count + Math.floor(i / 13)];
assert.equal(
  hash(legacy),
  "c51572fbda7cf090bf0b996b739be17c347d209d02e2ce18ac482995b987a57b",
);

for (const bytes of [legacy, packed]) {
  const { pos, normal, finish, start, end, laptop, phone, mapOffset } =
    decodeKissaten(bytes.buffer);
  assert.deepEqual(
    [start, end, laptop, phone, mapOffset],
    [54882, 191829, 21912, 221805, 1139144],
  );
  assert.equal(hash(pos), "de4332280de39e73d7572fbf2218141a5b26d387679e62899513a6a1650eaa17");
  assert.equal(hash(normal), "dd78a8b97db5371299a0c2928274095212b644c2f5c1a20d48aa500263f71ce3");
  assert.equal(hash(finish), "fbfb53dbe82dc179fdc6dabe8baad0e8a52186e25f4afc123e7a7d3785a7300b");
  assert.equal(hash(bytes.subarray(mapOffset)), "765ab79d36362979821ee9113354ee311767fd05a493ce828c99709a4fd1482b");
  assert.throws(() => decodeKissaten(bytes.slice(0, -1).buffer), /Damaged/);
  assert.throws(() => decodeKissaten(bytes.slice(0, -13).buffer), /Truncated/);
  const badRef = bytes.slice();
  badRef[24] = 1;
  assert.throws(() => decodeKissaten(badRef.buffer), /corner/);
  const badVersion = bytes.slice();
  badVersion[23] = 0;
  assert.throws(() => decodeKissaten(badVersion.buffer), /Damaged/);
}
console.log("KSA1 and KSA2 café geometry, shadow maps and draw ranges match", file.length);
