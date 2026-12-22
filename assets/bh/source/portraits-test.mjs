// Validate shipping streams, including where compact and background ranges
// meet. A close portrait must never turn into the pavement reflection LOD.
import { openContour } from "./contours.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { actorIndices, frameActor, facialIsland } from "./portrait-mask.mjs";

function unpack(name) {
  const data = gunzipSync(
    readFileSync(new URL("../" + name + ".bin", import.meta.url)),
  );
  return Uint8Array.from(data).buffer;
}
function check(raw, role, stride, full, compact, far, heads) {
  if (stride === 16) raw = openContour(raw).raw;
  const header = new DataView(raw);
  const magic = stride === 16 ? 0x4b4e5031 : 0x4b534131;
  const n = header.getUint16(4, true),
    count = header.getUint16(6, true);
  assert.equal(count, full);
  const decode = (data) => actorIndices(data, magic, stride, n, count);
  const faces = decode(raw);
  assert.equal(faces.length, (full + far) * 3);
  const detail =
    stride === 16
      ? faces
          .subarray(0, 3 * count)
          .findIndex((i) => header.getUint8(8 + stride * i + 15) === 1)
      : -1;
  assert.equal(detail < 0 ? count : detail / 3, compact);
  const start = 8 + stride * n,
    end = start + 6 * count;
  const base = raw.slice(0, end);
  new DataView(base).setUint32(0, magic);
  assert.deepEqual(decode(base), faces.slice(0, 3 * full));
  const bad = raw.slice(0);
  new DataView(bad).setUint16(start, n, true);
  assert.equal(decode(bad), false);
  assert.equal(decode(raw.slice(0, -1)), false);
  if (far) {
    const corrupt = raw.slice(0);
    new DataView(corrupt).setUint16(end + 2, n, true);
    assert.equal(decode(corrupt), false);
    assert.equal(decode(raw.slice(0, end)), false);
  }
  const mapped = new Set();
  for (let i = 0; i < 3 * compact; i++) {
    const v = faces[i];
    if (
      header.getUint8(8 + v * stride + (stride === 16 ? 10 : 9)) ===
      (stride === 16 ? 10 : 22)
    )
      mapped.add(v);
  }
  assert.equal(mapped.size, (stride === 16 ? 2376 : 1505) * heads);
  if (stride === 16 && far) {
    const kept = (a) =>
      a.filter((v, i) => facialIsland(header, a[i - (i % 3)]));
    assert.deepEqual(
      kept(faces.subarray(0, full * 3)),
      kept(faces.subarray(full * 3)),
    );
    const geo = {
      userData: { short: 3 * compact, full: 3 * full },
      index: { count: faces.length },
      setDrawRange(start, count) {
        this.range = [start, count];
      },
    };
    for (const [bg, low, first, length] of [
      [true, false, full, far],
      [false, true, 0, compact],
      [false, false, 0, full],
    ]) {
      frameActor(geo, bg, low);
      assert.deepEqual(geo.range, [3 * first, 3 * length]);
    }
  }
  console.log(role, full, compact, far, mapped.size);
}
check(unpack("kanpai"), "Kei and Nao", 16, 21942, 20152, 12676, 2);
check(unpack("bartender"), "Bartender", 16, 12212, 10288, 6793, 1);
check(unpack("amagasa"), "Pedestrian", 13, 11078, 11078, 1260, 1);
const kit = unpack("chef");
const split = 8 + new DataView(kit).getUint32(4, true);
check(kit.slice(8, split), "Hotaru", 16, 10768, 10016, 0, 1);
check(kit.slice(split), "Kaede", 16, 11212, 10044, 0, 1);
