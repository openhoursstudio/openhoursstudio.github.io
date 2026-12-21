// Only the relief and a coarse depth field survive the bake. Do not ship the original scan.
// Run scan-project.py in Blender first. See SCANS.md for attribution.
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  path = require("node:path"),
  sharp = require("sharp");
const root = path.resolve(process.argv[2]);
const file = (n) => path.join(root, n);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const unit = (x) => clamp(x, 0, 1);
const byte = (x) => clamp(Math.round(x), 0, 255);
const smooth = (l, h, x) => {
  const a = unit((x - l) / (h - l));
  return a * a * (3 - 2 * a);
};
const S = 640,
  N = S * S,
  mm = 4;
const channel = () => new Float32Array(N);
async function texture(name) {
  const {
    data,
    info: { width, height },
  } = await sharp(file(name))
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return (u, v) => {
    const x = clamp(u * width - 0.5, 0, width - 1.001),
      y = clamp((1 - v) * height - 0.5, 0, height - 1.001);
    const i = (x | 0) + (y | 0) * width,
      a = x % 1,
      b = y % 1;
    return (
      ((1 - a) * data[i] + a * data[i + 1]) * (1 - b) +
      b * ((1 - a) * data[i + width] + a * data[i + width + 1])
    );
  };
}
async function project() {
  const scan = fs.readFileSync(file("tri")),
    vert = new Float32Array(scan.buffer, scan.byteOffset, scan.length / 4);
  const height = channel().fill(-500),
    wrinkle = channel(),
    color = channel();
  const bump = await texture("bump-lowRes.png"),
    albedo = await texture("lambertian.jpg");
  for (let i = 0; i < vert.length; i += 15) {
    const p = (j) => [
      mm * vert[j] + S * 0.5,
      S * 0.6 - mm * vert[j + 2],
      -vert[j + 1],
      vert[j + 3],
      vert[j + 4],
    ];
    const a = p(i),
      b = p(i + 5),
      c = p(i + 10);
    const det = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
    if (Math.abs(det) < 1e-6) continue;
    const lo = (j) => Math.max(0, Math.ceil(Math.min(a[j], b[j], c[j])));
    const hi = (j) => Math.min(S - 1, Math.floor(Math.max(a[j], b[j], c[j])));
    for (let y = lo(1); y <= hi(1); y++)
      for (let x = lo(0); x <= hi(0); x++) {
        const u =
          ((x - a[0]) * (c[1] - a[1]) - (y - a[1]) * (c[0] - a[0])) / det;
        const v =
          ((y - a[1]) * (b[0] - a[0]) - (x - a[0]) * (b[1] - a[1])) / det;
        if (u < 0 || v < 0 || u + v > 1) continue;
        const mix = (k) => a[k] * (1 - u - v) + b[k] * u + c[k] * v;
        const z = mix(2),
          j = x + y * S;
        if (z <= height[j]) continue;
        height[j] = z;
        wrinkle[j] = bump(mix(3), mix(4));
        color[j] = albedo(mix(3), mix(4));
      }
  }
  return { height, wrinkle, color };
}
// Three sliding windows approximate a Gaussian, preserving signed heights.
function smoothField(input, r) {
  let field = input;
  for (let pass = 0; pass < 6; pass++) {
    const out = channel(),
      w = pass % 2 ? S : 1;
    for (let j = 0; j < S; j++) {
      const start = pass % 2 ? j : j * S;
      const at = (i) => field[start + clamp(i, 0, S - 1) * w];
      let sum = 0;
      for (let k = -r; k <= r; k++) sum += at(k);
      for (let i = 0; i < S; i++) {
        out[start + i * w] = sum / (2 * r + 1);
        sum += at(i + 1 + r) - at(i - r);
      }
    }
    field = out;
  }
  return field;
}
function texel(data, u, v) {
  const a = clamp(u, 0, S - 1.01),
    b = clamp(v, 0, S - 1.01);
  const x = a % 1,
    y = b % 1,
    i = Math.floor(a) + S * Math.floor(b);
  return (
    ((1 - x) * data[i] + x * data[i + 1]) * (1 - y) +
    ((1 - x) * data[i + S] + x * data[i + S + 1]) * y
  );
}
async function bake() {
  const { height, wrinkle, color } = await project();
  const relief = channel(),
    tone = channel(),
    skin = channel();
  for (let i = 0; i < N; i++) {
    const x = ((i % S) - S / 2) / mm,
      y = 50 - Math.floor(i / S) / mm;
    // Affine landmarks taken from the neutral pass. Match both eyes, alae,
    // philtrum and jaw without placing the scanned subject on a character.
    const v = -(y + 39) * (y > -39 ? 0.943 : 1.21);
    const row = S * 0.6 + mm * v,
      col = S * 0.5 + mm * (x * 1.024 - 1.06);
    relief[i] = clamp(98 + texel(height, col, row), 25, 100);
    tone[i] = texel(color, col, row);
    skin[i] = texel(wrinkle, col, row);
  }
  const soft = smoothField(relief, 3),
    bone = smoothField(relief, 16);
  const diffuse = smoothField(tone, 11),
    broad = smoothField(skin, 6);
  const h = channel(),
    cavity = channel(),
    grid = [];
  const bytes = Buffer.alloc(N * 3);
  for (let i = 0; i < N; i++) {
    const x = Math.abs(((i % S) - S / 2) / mm),
      y = 50 - Math.floor(i / S) / mm;
    const mask =
      smooth(38, 65, soft[i]) *
      (1 - smooth(51, 68, x)) *
      (1 - smooth(36, 49, y)) *
      smooth(-91, -80, y);
    const eye = smooth(0.74, 1.48, Math.hypot((x - 31) / 19, (y + 10) / 11));
    const brow = smooth(0.6, 1.32, Math.hypot((x - 33) / 23, (y - 5) / 7));
    const lips = smooth(0.79, 1.35, Math.hypot(x / 24, (y + 65) / 10));
    const weight = mask * eye * lips;
    const mottling = clamp((tone[i] - diffuse[i]) * 0.009, -0.29, 0.15) * brow;
    const lines = clamp((skin[i] - broad[i]) * 0.003, -0.11, 0.11);
    const orbital = clamp((soft[i] - bone[i]) * 0.1, -0.19, 0.17);
    h[i] = weight * (lines + mottling * 0.26 + orbital * 1.05);
    cavity[i] = weight * (mottling + lines * 0.61 + orbital * 0.63);
    // Store a coarse grid of anterior surface depth in tenths of mm.
    if (i % 16 === 0 && Math.floor(i / S) % 16 === 0)
      grid.push(Math.round(10 * soft[i]));
  }
  for (let i = 0; i < N; i++) {
    // Clamp-to-edge sampling must see a neutral slope above the forehead
    // and under the chin. Never quantize an out-of-bounds read to black.
    if (i < S || i >= N - S || i % S === 0 || i % S === S - 1) {
      bytes.fill(128, 3 * i, 3 * i + 3);
      continue;
    }
    bytes[3 * i] = byte(128 + (h[i - 1] - h[i + 1]) * 504);
    bytes[3 * i + 1] = byte(128 + (h[i + S] - h[i - S]) * 504);
    bytes[3 * i + 2] = byte(128 + 268 * cavity[i]);
  }
  const target = path.resolve(__dirname, "../relief.webp"),
    depth = path.join(__dirname, "planes.json");
  assert.equal(grid.length, 1600);
  assert.ok(grid.every((z) => Number.isInteger(z) && z >= 250 && z <= 1000));
  const result = await sharp(bytes, {
    raw: { width: S, height: S, channels: 3 },
  })
    .resize(480, 480)
    .webp({ quality: 92, smartSubsample: true, effort: 6 })
    .toBuffer();
  assert.ok(result.length > 20000 && result.length < 32000);
  if (process.argv.includes("--check")) {
    assert.deepEqual(grid, JSON.parse(fs.readFileSync(depth, "utf8")));
    assert.ok(result.equals(fs.readFileSync(target)), "Relief mismatch");
  } else {
    fs.writeFileSync(depth, JSON.stringify(grid) + "\n");
    fs.writeFileSync(target, result);
  }
  console.log("Scan projection", grid.length, result.length);
}
bake().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
