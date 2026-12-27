// Repack two CC0 Poly Haven materials into one data texture per surface.
// 1K JPGs by Dimitrios Savva: https://polyhaven.com/a/wood_table
// Charlotte Baglioni & Dario Barresi: https://polyhaven.com/a/asphalt_01
// Run this optional offline step with Node + sharp and the directory of
// wood_table_{diff,rough,nor_gl}_1k.jpg and asphalt_01_{rough,nor_gl}_1k.jpg.
const sharp = require("sharp");
const path = require("node:path");
async function bake(street) {
  const dir = process.argv[2];
  if (!dir) throw Error("Pass the folder with original 1K JPGs");
  const asset = street ? "asphalt_01" : "wood_table";
  const types = street ? ["nor_gl", "rough"] : ["nor_gl", "rough", "diff"];
  const [slope, rough, stain] = await Promise.all(
    types.map(async (type) => {
      const file = path.join(dir, asset + "_" + type + "_1k.jpg");
      const { data, info } = await sharp(file)
        .toColourspace("srgb")
        .raw()
        .toBuffer({ resolveWithObject: true });
      if (info.width !== 1024 || info.height !== 1024 || info.channels !== 3)
        throw Error("Expected the original 1024 square JPG at " + file);
      return data;
    }),
  );
  const rgb = Buffer.alloc(slope.length);
  for (let i = 0; i < rgb.length; i += 3) {
    if (street) {
      rgb[i] = slope[i];
      rgb[i + 1] = slope[i + 1];
      rgb[i + 2] = Math.max(0, Math.min(255, 128 + 10 * (rough[i] - 196)));
      continue;
    }
    rgb[i] = Math.max(0, Math.min(255, 128 + 3 * (slope[i + 1] - 128)));
    rgb[i + 1] = stain[i];
    rgb[i + 2] = Math.max(0, Math.min(255, 128 + 2 * (rough[i] - 91)));
  }
  console.log(
    await sharp(rgb, { raw: { width: 1024, height: 1024, channels: 3 } })
      .webp({ quality: street ? 71 : 78, effort: 6, smartSubsample: true })
      .toFile(
        path.join(__dirname, street ? "../asphalt.webp" : "../urushi.webp"),
      ),
  );
}
Promise.all([bake(false), bake(true)]).catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
