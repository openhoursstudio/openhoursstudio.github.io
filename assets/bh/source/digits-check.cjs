// Exercise the exported marker bytes in the two production vertex shaders.
// Each probe gets a rigid twin on the same joint, isolating its finger
// displacement from the body pose and any glass or spoon movement.
const assert = require("node:assert/strict");
const { gunzipSync } = require("node:zlib");

module.exports = async function checkDigits(
  page,
  feedback,
  characterMesh,
  asset,
) {
  let digits = 0;
  for (const role of ["bar", "hotaru", "kaede", "regulars"]) {
    const bar = role === "bar",
      cafe = role === "kaede",
      pair = role === "regulars";
    const pack = pair ? "kanpai" : bar ? "bartender" : "chef";
    let data = gunzipSync(asset(pack + ".bin"));
    if (pack === "chef") {
      const split = data.readUInt32LE(4) + 8;
      data = cafe ? data.subarray(split) : data.subarray(8, split);
    }
    const geo = characterMesh(
      data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
    );
    const { position, rig, tint, normal } = geo.attributes;
    const visible = new Set(geo.index.array.subarray(0, geo.userData.short));
    const contact = new Map(),
      peak = new Map();
    for (let i = 0; i < rig.count; i++) {
      const kind = rig.getY(i),
        joint = rig.getX(i);
      if (kind < 32 || !visible.has(i)) continue;
      const digit = kind % 8,
        key = joint * 8 + digit;
      assert(digit < 5 && [4, 5, 6].includes(joint % 16));
      const length = Math.hypot(
        ...[0, 1, 2].map((j) => (tint.array[4 * i + j] - 128) / 16),
      );
      if (length === 0 && joint % 16 === 5) contact.set(key, i);
      if (!peak.has(key) || peak.get(key).length < length)
        peak.set(key, { i, length });
    }
    assert.equal(peak.size, pair ? 20 : 10);
    assert.equal(contact.size, pair ? 10 : 5);
    digits += peak.size;
    const points = [];
    for (const i of [...peak.values()]
      .map((v) => v.i)
      .concat([...contact.values()])) {
      const probe = [position, rig, tint, normal].flatMap((attr) =>
        Array.from({ length: attr.itemSize }, (_, j) =>
          attr.getComponent(i, j),
        ),
      );
      const twin = [...probe];
      twin[4] = 1;
      points.push(probe, twin);
    }
    const frames = Array.from({ length: 65 }, (_, k) => {
      const t = k / 9;
      return pair
        ? {
            guestTime: t,
            cheers: t - 3,
            exchange: [+(k >= 7), +(k >= 14), 0, 0],
          }
        : { bar, cafe, time: t, since: t - 3 };
    });
    frames.push(frames[0]);
    const poses = await feedback(
      page,
      pair ? "kanpai" : "chef",
      points,
      frames,
    );
    const maxima = [];
    for (let j = 0; j < points.length / 2; j++) {
      const i = 2 * j;
      const yScale = points[i][3] >= 16 ? 0.93 : 1;
      const shifts = poses.map(
        (p) =>
          1000 *
          Math.hypot(
            p[i][0] - p[i + 1][0],
            (p[i][1] - p[i + 1][1]) / yScale,
            p[i][2] - p[i + 1][2],
          ),
      );
      const high = Math.max(...shifts);
      if (j >= peak.size) {
        assert(high < 0.001, role + " sliding support point");
      } else {
        assert(
          high - Math.min(...shifts) > 0.11,
          role + " immobile digit " + j,
        );
        assert(
          high <= [...peak.values()][j].length + 0.002,
          role + " exceeded calibrated motion",
        );
        maxima.push(high);
      }
      assert(
        Math.abs(shifts.at(-1) - shifts[0]) < 0.001,
        "seek changed hand pose",
      );
    }
    console.log(
      role,
      peak.size,
      "moving digits, maximum displacement (mm)",
      Math.max(...maxima).toFixed(3),
    );
  }
  assert.equal(digits, 50);
};
