// Bake the albedo along the real surface correspondence exported by Blender.
// No viewer dependency on object files, source PNGs or a texture service.
const sharp = require("sharp");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const [, , source, work] = process.argv;

async function bake(actor, id) {
  const name = path.join(work, actor);
  const coords = fs.readFileSync(name + ".uv");
  const n = Math.sqrt(coords.length / 4);
  assert.equal(n, 1280);
  const {
    data: rgba,
    info: { width: w, height: h },
  } = await sharp(
    path.join(source, "detail", id, id + "_LOD1_u0_v0_diffuse.png"),
  )
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const map = Buffer.alloc(n * n * 3),
    valid = new Uint8Array(n * n);
  for (let i = 0; i < n * n; i++) {
    const u = coords.readUInt16LE(i * 4),
      v = coords.readUInt16LE(i * 4 + 2);
    if (!u || !v) continue;
    valid[i] = 1;
    const x = Math.max(0, Math.min(w - 1.01, (u * w) / 65535 - 0.5));
    const y = Math.max(0, Math.min(h - 1.01, (1 - v / 65535) * h - 0.5));
    const a = Math.floor(x),
      b = Math.floor(y),
      s = x - a,
      t = y - b;
    for (let k = 0; k < 3; k++) {
      const j = 4 * (a + b * w) + k;
      map[3 * i + k] = Math.round(
        ((1 - s) * rgba[j] + s * rgba[j + 4]) * (1 - t) +
          ((1 - s) * rgba[j + 4 * w] + s * rgba[j + 4 * w + 4]) * t,
      );
    }
  }
  // Bleed the nearest island's border into its gutter before mip generation.
  for (let step = 1; step <= 9; step++) {
    for (let i = 0; i < n * n; i++) {
      if (valid[i]) continue;
      for (let j of [i - 1, i + 1, i - n, i + n]) {
        if (!valid[j] || valid[j] > step || Math.abs((i % n) - (j % n)) > 1)
          continue;
        valid[i] = step + 1;
        for (let k = 0; k < 3; k++) map[3 * i + k] = map[3 * j + k];
        break;
      }
    }
  }
  const file = name + ".webp";
  const info = await sharp(map, { raw: { width: n, height: n, channels: 3 } })
    .resize(1024)
    .webp({ quality: 82, effort: 6, smartSubsample: true })
    .toFile(file);
  if (actor === "call")
    require("./handset-fit.cjs")(name + ".body", name + ".bin");
  console.log(actor, info.size);
}
(async () => {
  await bake("message", "HSR0028-Body-010");
  await bake("call", "HSR0040-Body-012");
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
