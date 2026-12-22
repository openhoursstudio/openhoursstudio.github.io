// Run after actor-lod.cjs. Optional first argument is a scratch export.
// The compact hand must retain both the domed distal end and nail tint.
// Measure in the quantised stream at rest and at full finger release.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { gunzipSync } = require("node:zlib");
const root = process.argv[2] || join(__dirname, "..");
const unpack = (name) => gunzipSync(readFileSync(join(root, name + ".bin")));
const kit = unpack("chef");
assert.equal(kit.toString("ascii", 0, 4), "KIT1");
const end = 8 + kit.readUInt32LE(4);

let count = 0;
for (const bytes of [unpack("kanpai"), unpack("bartender"), kit.subarray(8, end), kit.subarray(end)]) {
  const mesh = require("./plate-test.cjs")(bytes);
  const n = mesh.readUInt16LE(4);
  const address = (i) => 8 + 16 * i;
  const digits = new Map();
  const ring = new Map();
  for (let i = 0; i < n; i++) {
    const p = address(i);
    const kind = mesh[p + 10];
    if (kind < 32) continue;
    const digit = kind % 8;
    const key = 8 * mesh[p + 9] + digit;
    if (!digits.has(key)) digits.set(key, Array.from({length: 8}, () => []));
    const part = (kind - 32 - digit) / 8;
    digits.get(key)[part].push(i);
    assert.equal(mesh[p + 15], +(part >= 4 && part <= 6), "Incorrect nail detail range");
    if (part === 3) ring.set(i, new Set());
  }
  for (let j = 0; j < mesh.readUInt16LE(6); j++) {
    const tri = [0, 1, 2].map((k) => mesh.readUInt16LE(address(n) + 6*j + 2*k));
    for (const a of tri) if (ring.has(a))
      for (const b of tri) if (b !== a) ring.get(a).add(b);
  }
  for (const parts of digits.values()) {
    const [pad, bed, fold, tip, support] = parts.slice(3);
    assert.deepEqual([bed.length, fold.length, tip.length, support.length], [6, 3, 3, 1]);
    // End cap was appended after the fixed topology used by grip tests.
    const cap = pad.at(-1);
    const edge = [...ring.get(cap)];
    assert.equal(edge.length, 8);
    assert(edge.every((v) => pad.includes(v)));
    for (const flex of [0, 1]) {
      const coordinate = (v, k) => {
        const p = address(v);
        const scale = mesh[p + 9] >= 16 ? [-1, .93, 1][k] : 1;
        return mesh.readInt16LE(p + k * 2) / 12 +
          scale * flex * (mesh[p + 11 + k] - 128) / 16;
      };
      const distance = (a, group) => Math.hypot(...[0, 1, 2].map((k) =>
        coordinate(a, k) - group.reduce((s, i) => s + coordinate(i, k), 0) / group.length,
      ));
      const height = distance(cap, edge);
      assert(height > .6 && height < 2, "Fingertip collapsed or spiked");
      assert(distance(support[0], [bed[4]]) < 1.25, "Raised nail detached from compact marker");
    }
    count++;
  }
}
assert.equal(count, 50);
console.log(count, "rounded fingertips and registered nail beds at both pressure limits");
