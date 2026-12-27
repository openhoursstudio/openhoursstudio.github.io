"""Coated pine for exterior joinery. Wood Table by Dimitrios Savva, Poly Haven CC0.
Fetch the original JPEGs at https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/wood_table/wood_table_{key}_1k.jpg
Save as wood_table-{key}.jpg and pass that directory as the first argument.
"""
from pathlib import Path
from io import BytesIO
import hashlib
import sys

import numpy as np
from PIL import Image


def get(key, sha):
    path = Path(sys.argv[1]) / f"wood_table-{key}.jpg"
    if hashlib.sha256(path.read_bytes()).hexdigest() != sha:
        raise ValueError(f"Check source image {path}")
    return np.asarray(Image.open(path).resize((512, 512), Image.Resampling.LANCZOS), dtype="float32")


d = get("diff", "f81642ae141958feac6c5acac03e2aeb6cfe049dff301d0627e3c17f2dc5c7a5")
n = get("nor_gl", "88ecc8e54c30314f4662696ddf8c05b031976e3cbc68e399daa5ebddfb4cec71")
r = get("rough", "5b98d4d6b22960c781050ba622cebe67d8710c7a7ba0060b24cb6752d50fde32")

# Preserve the high-frequency grain with WebP luma. This particular lacquer's
# dark grain is also rougher, so one channel can approximate both signals.
y = d @ np.float32([.229, .689, .082])
luma = np.clip((y - 69.4) * 2.5 * .75 - (r - 92) * 3.76 * .25 + 128, 40, 215)
u, v = (n[:, :, 0] - 127.5) * 9, (n[:, :, 1] - 127.5) * 5
g = luma - .299 * u - .114 * v
rgb = np.clip(np.stack((g + u, g, g + v), axis=-1), 0, 255).astype("uint8")
buffer = BytesIO()
Image.fromarray(rgb).save(buffer, "WEBP", quality=66, method=6)
a = np.float32(Image.open(buffer))
lum = a @ np.float32([.299, .587, .114])
pairs = [(y, lum), (r, -lum), (u, a[:, :, 0] - a[:, :, 1]), (v, a[:, :, 2] - a[:, :, 1])]
corrs = [np.corrcoef(k.ravel(), z.ravel())[0, 1] for k, z in pairs]
data = buffer.getvalue()
print(len(data), "bytes, diffuse/roughness/normal x/y correlations", np.round(corrs, 3))
assert len(data) < 100_000 and all(x > floor for x, floor in zip(corrs, [.94, .85, .5, .6]))
(Path(__file__).resolve().parents[1] / "pine.webp").write_bytes(data)
