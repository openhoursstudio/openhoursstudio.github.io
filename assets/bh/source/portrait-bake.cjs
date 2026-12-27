// Offline only. Keep the original CC0 texture sets outside the site.
// node portrait-bake.cjs <source directory> (with sharp available to Node)
const fs = require("node:fs"),
  path = require("node:path"),
  sharp = require("sharp");
const input = process.argv[2];
if (!input) throw Error("Specify source directory. See PORTRAITS.md.");
const files = [
  "young_asian_male",
  "middleage_asian_male",
  "old_asian_male",
  "young_asian_female",
  "middleage_asian_female",
  "old_asian_female",
];
const dest = path.resolve(__dirname, "..");
async function bake() {
  // HM08 native orientation. Keep the crop in sync with portrait.js.
  // Only the face is included, no body or unused islands.
  const width = 384,
    pieces = [];
  for (const [i, name] of files.entries()) {
    const src = sharp(path.join(input, name + ".png"));
    const info = await src.metadata();
    if (info.width !== 2048 || info.height !== 2048)
      throw Error("Unexpected map layout: " + name);
    const face = await src
      .extract({ left: 1408, top: 704, width: 640, height: 704 })
      .removeAlpha()
      .resize(width, width, { fit: "fill" })
      .png()
      .toBuffer();
    pieces.push({
      input: face,
      top: Math.floor(i / 3) * width,
      left: (i % 3) * width,
    });
    if (process.env.BH_BLENDER_PLATES)
      fs.writeFileSync(path.join(input, name + "-face.png"), face);
  }
  console.log(
    await sharp({
      create: {
        width: 3 * width,
        height: 2 * width,
        channels: 3,
        background: "#b97d5c",
      },
    })
      .composite(pieces)
      .webp({ quality: 89, effort: 6, smartSubsample: true })
      .toFile(path.join(dest, "complexions.webp")),
  );
  // The fine weave must survive minification. Store slope, luminance and
  // roughness as linear data, discard the original yellow dye.
  const dimension = 320;
  async function textile(key) {
    return sharp(path.join(input, "rough_linen_" + key + "_1k.jpg"))
      .extract({ left: 302, top: 312, width: dimension, height: dimension })
      .removeAlpha()
      .raw()
      .toBuffer();
  }
  const [albedo, normal, rough] = await Promise.all(
    ["diff", "nor_gl", "rough"].map(textile),
  );
  const data = Buffer.alloc(dimension * dimension * 3);
  for (let i = 0; i < data.length; i += 3) {
    data[i] = Math.max(0, Math.min(255, 2 * (normal[i] - 128) + 128));
    data[i + 1] = Math.max(0, Math.min(255, 2 * (normal[i + 1] - 128) + 128));
    data[i + 2] = Math.max(
      0,
      Math.min(
        255,
        Math.round(
          0.25 * albedo[i] +
            0.65 * albedo[i + 1] +
            0.1 * albedo[i + 2] +
            0.45 * (128 - rough[i]),
        ),
      ),
    );
  }
  // Preserve chroma as far as practical at mobile resolution.
  console.log(
    await sharp(data, {
      raw: { width: dimension, height: dimension, channels: 3 },
    })
      .webp({ quality: 82, effort: 6, smartSubsample: true })
      .toFile(path.join(dest, "tailoring.webp")),
  );
}
bake().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
