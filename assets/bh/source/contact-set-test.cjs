// Read the production joint limits in millimetres. The counter top is
// 1030 mm high. Check both mirrored guests, including the compact cuff.
const { gunzipSync } = require("node:zlib");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const mod = {};
const bundle = buildSync({
  entryPoints: [join(__dirname, "contact-set.js")],
  bundle: true, format: "cjs", write: false,
});
new Function("module", bundle.outputFiles[0].text)(mod);
const { tablePose, serviceContact } = mod.exports;
const mesh = require("./plate-test.cjs")(gunzipSync(readFileSync(join(__dirname, "../kanpai.bin"))));
const min = [Infinity, Infinity];
for (let i = 0; i < mesh.readUInt16LE(4); ++i) {
  const k = 8 + 16 * i, joint = mesh[k + 9];
  if (joint !== 6 && joint !== 22) continue;
  const side = Number(joint === 22);
  const z = mesh.readInt16LE(k + 4) / 12;
  if (z > 500) continue;
  const w = Math.min(1, Math.max(0, ((side ? 975 : 940) - z - 325) / 121));
  const y = mesh.readInt16LE(k + 2) / 12 + (side ? 15 : -4) * w * w * (3 - 2 * w);
  min[side] = Math.min(min[side], y - 1030);
}
for (const h of min) assert(h > 0 && h < 3, "floating or submerged wrist");
const hands = new Float32Array(4);
const guests = { visible: true, material: { uniforms: {
  exchange: { value: [1, .9, .27, .24] },
} } };
tablePose(hands, guests, -1);
assert(hands[0] > hands[1] && hands[1] > .03);
const saved = hands.slice();
tablePose(hands, guests, 1);
assert(hands.every(v => v === 0), "table hand should settle during cheers");
tablePose(hands, guests, -1);
assert.deepEqual(hands, saved);
guests.visible = false;
tablePose(hands, guests, -1);
assert(hands.every(v => v === 0));
const host = { visible: true, rotation: { y: 0 }, position: { x: 0, y: 0, z: 0 },
  material: { uniforms: {
    bar: { value: false }, cafe: { value: false }, since: { value: 1 },
    motion: { value: { x: 0 } }, pelvis: { value: [0,0,0] },
    upperBody: { value: [0,0,0,0] }, phonation: { value: 0 }, time: { value: 0 },
  } },
};
let active;
const caster = serviceContact({ getObjectByName: () => active }, "host");
const state = caster.uniform.value;
caster.pose();
assert.equal(state[3], 0);
active = host;
caster.pose();
assert(state[3] === 1 && state[2] > 1.08 && state[1] > .3);
const first = state.slice();
host.material.uniforms.motion.value.x = .22;
caster.pose();
assert(state[2] < first[2] - .05 && state[1] > first[1]);
host.visible = false;
caster.pose();
assert.equal(state[3], 0);
console.log("Wrist gaps (mm)", min, "lift, toast, reverse and caster culling passed");
