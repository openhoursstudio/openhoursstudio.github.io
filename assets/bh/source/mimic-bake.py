"""Offline ICT FaceKit expression retarget. See MIMIC.md for sources and axes."""
import argparse
import hashlib
from io import BytesIO
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import gaussian_filter

DEST = Path(__file__).resolve().parents[1] / "mimic.webp"
HASHES = {
    "cheekSquint_L.obj": "572fe87f2e0cdd0a7ff868b9173d0ff08ee2bc73bf94c17b603f6e5d5b8fbe26",
    "cheekSquint_R.obj": "a9afa0aac432159e89eb54dbbb3139864b8cc1c4208c3c0e9c420d0d8050b99a",
    "jawOpen.obj": "8d84355e10f48b05550980cee385bcd426f4797090da76a20de0535bb2f99f4a",
    "mouthSmile_L.obj": "91794e73cef330f1c7d1f4541723544708536b39d5dd6ed35fd8f83f676b7af4",
    "mouthSmile_R.obj": "3fb3de3da9f8358edbb933a65ce6e44c25a2501f30dcb240daea725b68adac84",
    "browInnerUp_L.obj": "81fb1625794ea36fb13303234ce06cef798acfdbc489077e22ae195a705bc92e",
    "browInnerUp_R.obj": "5e66b46cdad89fd1237273db2b885511688cf37636cedfdde432a4844c9109e7",
    "browOuterUp_L.obj": "022d5342687e51351f4cad6dd1abd42c3bb1b752d0b235bdc7fc588ab0d79c90",
    "browOuterUp_R.obj": "1e4722060538b274ed49ed872525d770b5bfd9262b7bce1b6310f49356f5b531",
    "generic_neutral_mesh.obj": "eedbc2576d8e5ea57f55255b8f98263213a1efb5431d8bfceed1d7aef10271f9",
    "vertex_indices.json": "4f9b35306299980dd46bee4a6b79bb95dfae1953693b74b35a64f7febfd081a5",
}
SIZE = 64
SKIN = 9409  # ICT face component, excluding eyes, teeth, etc.


def read(root, name):
    data = (root / name).read_bytes()
    if hashlib.sha256(data).hexdigest() != HASHES[name]:
        raise ValueError("Unexpected ICT input " + name)
    return data.decode("utf8").splitlines()


def vertices(lines):
    xyz = " ".join(s[2:] for s in lines if s.startswith("v "))
    return np.fromstring(xyz, sep=" ").reshape(26719, 3)[:SKIN] * 10.  # cm to mm


def warp(landmarks, points):
    # Symmetric fit to the common feature positions in head.py. Keep the
    # displacement vectors in millimetres; warp their attachment sites only.
    marks = {
        8: (0, -105), 27: (0, -8), 30: (0, -40), 33: (0, -48),
        51: (0, -59), 57: (0, -72),
    }
    for left, right, x, y in (
        (0, 16, 72, -5), (3, 13, 63, -55), (5, 11, 42, -91),
        (17, 26, 53, 4), (19, 24, 35, 10), (21, 22, 12, 6),
        (31, 35, 13, -46), (36, 45, 46, -9.2), (39, 42, 16, -12),
        (48, 54, 23.5, -63.93),
    ):
        marks[left] = (-x, y)
        marks[right] = (x, y)
    sources = landmarks[list(marks), :2].tolist()
    targets = list(marks.values())
    sources.append(landmarks[[62, 66], :2].mean(axis=0))
    targets.append((0, -65))
    for x in (-56, 0, 56):
        sources.append((x, 103))
        targets.append((x, 50))
    fit = RBFInterpolator(np.array(sources), np.array(targets), smoothing=3.)
    return fit(points[:, :2])


def project(lines, xy, depth, fields):
    # Orthographic z-buffer prevents the far cheek, mouth interior and folds
    # of the nostrils from splatting through to the front of the face.
    face = []
    for line in lines:
        if line.startswith("f "):
            poly = [int(s.split("/")[0]) - 1 for s in line.split()[1:]]
            if max(poly) < SKIN:
                face.extend((poly[0], b, c) for b, c in zip(poly[1:], poly[2:]))
    triangles = np.asarray(face)
    screen = (xy - [-80, 50]) * [SIZE / 160, -SIZE / 160] - .5
    tri = screen[triangles]
    lo = np.maximum(0, np.ceil(tri.min(axis=1)).astype(int))
    hi = np.minimum(SIZE - 1, np.floor(tri.max(axis=1)).astype(int))
    zbuf = np.full((SIZE, SIZE), 40.)
    pixels = np.zeros((SIZE, SIZE, 4, 3))
    for i in np.flatnonzero((lo <= hi).all(axis=1) & (depth[triangles].max(axis=1) > 40)):
        a, b, c = tri[i]
        bx, by = b - a
        cx, cy = c - a
        det = bx * cy - by * cx
        if abs(det) < 1e-8:
            continue
        x0, y0 = lo[i]
        x1, y1 = hi[i] + 1
        y, x = np.mgrid[y0:y1, x0:x1]
        u = ((x-a[0])*cy - (y-a[1])*cx) / det
        v = ((y-a[1])*bx - (x-a[0])*by) / det
        weights = np.stack((1-u-v, u, v), axis=-1)
        ids = triangles[i]
        z = weights @ depth[ids]
        hit = (weights.min(axis=-1) >= -1e-8) & (z > zbuf[y, x])
        pixels[y[hit], x[hit]] = np.einsum("ij,jkl->ikl", weights[hit], fields[ids])
        zbuf[y[hit], x[hit]] = z[hit]
    # Smooth the sparse projected samples but never blur channels together.
    pixels = gaussian_filter(pixels, (.67, .67, 0, 0), mode="constant")
    return .5 * (pixels + pixels[:, ::-1] * [-1, 1, 1])


def ease(a, b, x):
    u = np.clip((x - a) / (b - a), 0, 1)
    return u*u*(3-2*u)


def bake(root):
    lines = read(root, "generic_neutral_mesh.obj")
    base = vertices(lines)
    indices = json.loads("\n".join(read(root, "vertex_indices.json")))["idx_to_landmark_verts"]
    xy = warp(base[indices], base)

    def delta(name):
        return vertices(read(root, name + ".obj")) - base

    def pair(name):
        return delta(name + "_L") + delta(name + "_R")

    fields = np.stack([pair("mouthSmile"), pair("cheekSquint"), .42 * delta("jawOpen"),
                       pair("browInnerUp") + pair("browOuterUp")], axis=1)
    pixels = project(lines, xy, base[:, 2], fields)
    row, col = np.mgrid[:SIZE, :SIZE]
    x = abs((col + .5) * 160 / SIZE - 80)
    y = 50 - (row + .5) * 160 / SIZE
    # The separate eyelid and speech geometry owns the aperture of each
    # feature. Feather into surrounding cheek tissue and around the atlas.
    t = (x - 31.) / 16.
    eye = np.hypot(t, (y + 10.6 - 1.4*t)/7.2)
    lip = np.hypot(x/23.5, (y + 65 - 1.07*(x/23.5)**2)/8.5)
    weight = ease(75, 58, x) * ease(48, 33, y) * ease(-108, -96, y)
    weight *= ease(.78, 1.46, eye) * ease(.76, 1.34, lip)
    tiles = pixels * weight[:, :, None, None]
    tiles[:, :, 2] *= ease(-49, -75, y)[:, :, None]
    for i, name in enumerate(("smile", "squint", "jaw", "brow")):
        layer = tiles[:, :, i]
        print(name, "peak mm XYZ", np.abs(layer).max(axis=(0, 1)).round(3))
        assert np.abs(layer).max() > .8
        assert np.allclose(layer, layer[:, ::-1] * [-1, 1, 1])
        assert not layer[[0, -1]].any() and not layer[:, [0, -1]].any()
    atlas = tiles.reshape(SIZE, SIZE, 2, 2, 3).transpose(2, 0, 3, 1, 4).reshape(128, 128, 3)
    encoded = np.rint(128 + atlas * 8)
    assert encoded.min() >= 0 and encoded.max() <= 255
    # Spot-check the final packing order, orientation and anatomical signs.
    for i, (x, y, direction) in enumerate(((29, -60, 1), (30, -23, 1),
                                           (0, -90, -1), (30, 9, 1))):
        r = (i // 2)*SIZE + int((50 - y)*SIZE/160)
        c = (i % 2)*SIZE + int((x + 80)*SIZE/160)
        assert (encoded[r, c, 1] - 128) * direction > 8
    return encoded.astype(np.uint8)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("inputs", type=Path, help="Directory containing the pinned FaceXModel inputs")
    parser.add_argument("--check", action="store_true", help="Compare decoded pixels without writing")
    options = parser.parse_args()
    rgb = bake(options.inputs)
    buf = BytesIO()
    if options.check:
        buf.write(DEST.read_bytes())
    else:
        Image.fromarray(rgb).save(buf, "WEBP", lossless=True, method=6, exact=True)
    assert buf.tell() < 36_000
    assert np.array_equal(np.asarray(Image.open(buf)), rgb)
    print(buf.tell(), "bytes. RGB sha256", hashlib.sha256(rgb.tobytes()).hexdigest())
    if not options.check:
        DEST.write_bytes(buf.getvalue())
