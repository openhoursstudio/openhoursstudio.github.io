"""Short-range light transport for the five registered counter portraits.

Offline only. Run after the --portrait pass of counter-bake.py:
  blender -b --factory-startup --python-exit-code 1 -P portrait-transport.py -- "$BH_COUNTER"
  python -B portrait-transport.py "$BH_COUNTER"

The study stays outside the site. Blender produces linear fields in the
original portrait chart. The final packing pass uses SciPy and Pillow.
HSRD-100 by Digital Reality Lab, 2025, CC BY 4.0. Derivative of the five
LOD1 studies listed in COUNTER.md and ../CAST.txt. No source plates shipped.
"""
import json
import math
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
CAST = ('0042', '0040', '0023', '0015', '0028')
W, H, GUARD, SAMPLES = 216, 168, 4, 48


def unit(v):
    return v / np.linalg.norm(v)


def model(source, role):
    """Same orientation and scale in millimetres as counter-bake.py."""
    from mathutils.bvhtree import BVHTree
    fit = json.loads((HERE / 'counter-fit.json').read_text())
    name = next(n for n in fit if n.startswith('HSR' + role))
    lines = (source / name / (name + '_LOD1.obj')).read_text().splitlines()
    vertices = np.fromstring(' '.join(s[2:] for s in lines if s.startswith('v ')),
                             sep=' ').reshape(-1, 6)[:, [0, 2, 1]] * [-1, 1, 1]
    faces = np.fromstring(' '.join(s[2:] for s in lines if s.startswith('f ')).replace('/', ' '),
                          dtype=np.int32, sep=' ').reshape(-1, 3, 2)[:, :, 0] - 1
    a, b, chin = (np.array(fit[name][k]) for k in ('eyeL', 'eyeR', 'chin'))
    center = (a + b) / 2
    right = unit(b - a)
    front = unit(np.cross(chin - center, right))
    front = unit(front + np.cross(front, right) * .055)
    basis = np.array([right, np.cross(front, right), front]).T
    scale = np.clip(65 / np.linalg.norm(b - a), 860, 1050)
    points = (vertices - center) @ basis * scale + [0, -6, 76]
    # Keep neighbouring surfaces around the photographed head, but no
    # second subject, body, or scene geometry in the visibility volume.
    faces = faces[(np.linalg.norm(points, axis=1)[faces] < 225).all(axis=1)]
    return BVHTree.FromPolygons(points.tolist(), faces.tolist(), all_triangles=True)


def registered_rays(study, role):
    """Interpolate angles, never the radius. Recast onto the source mesh."""
    with np.load(study / (role + '.npz')) as grid:
        x, y, z = grid['xyz'].transpose(2, 0, 1)
        u, v = grid['uv'][0, :, 0], grid['uv'][:, 0, 1]
    def chart(field):
        cx = .1 + .8 * (np.arange(W) + .5) / W
        cy = .25 + .6 * (np.arange(H) + .5) / H
        cols = np.array([np.interp(cx, u, row) for row in field])
        return np.array([np.interp(cy, v, col) for col in cols.T]).T
    t = chart(np.arctan2(x, z))
    p = chart(np.arctan2(-y, np.hypot(x, z)))
    return np.stack((np.sin(t)*np.cos(p), -np.sin(p), np.cos(t)*np.cos(p)), axis=-1)


def bake(source, study, role):
    from mathutils import Vector
    tree = model(source, role)
    cast = tree.ray_cast
    center, up = Vector((0, 0, 0)), Vector((0, 1, 0))
    rays = registered_rays(study, role)
    field = np.zeros((H * W, 3), np.float32)
    misses = central = 0
    # Cosine-weighted hemisphere, golden angle sequence. Pair the opposite
    # ray with each outward direction. A miss is thick tissue, never a hole
    # admitting light. Work in the same mm scale across all five scans.
    basis = []
    for k in range(SAMPLES):
        r = math.sqrt((k + .5) / SAMPLES)
        a = k * 2.39996323
        basis.append((r * math.cos(a), r * math.sin(a), math.sqrt(1 - r*r)))
    for j, ray in enumerate(rays.reshape(-1, 3).tolist()):
        radial = Vector(ray)
        point, n, _, _ = cast(center, radial, 190.)
        if point is None:
            misses += 1
            u, v = (j % W + .5) / W, (j // W + .5) / H
            if .19 < u < .81 and .12 < v < .86:
                central += 1
            continue
        if n.dot(radial) < 0:
            n.negate()
        # A reproducible twist per texel breaks angular banding on the lids.
        rot = (j * .7548776662 % 1) * math.tau
        side = n.cross(up if abs(n.y) < .96 else Vector((1, 0, 0))).normalized()
        tangent = side * math.cos(rot) + n.cross(side) * math.sin(rot)
        cotangent = n.cross(tangent)
        start, inside = point + n * .075, point - n * .075
        occlusion = overhead = thin = 0.
        for x, y, z in basis:
            vec = tangent*x + cotangent*y + n*z
            hit = cast(start, vec, 28.)[3]
            if hit is not None:
                w = 1 - hit / 28.
                occlusion += w
                overhead += w * max(0., vec.y)
            chord = cast(inside, -vec, 44.)[3]
            if chord is not None:
                thin += math.exp(-chord / 14.) * (1 - chord / 44.)
        field[j] = (overhead, occlusion, thin)
    # Holes in the source neckline or bob can reach the lower chart edge.
    # Keep these neutral. The actual eye, nose and lip chart must be intact.
    if misses > len(field) * .04 or central:
        raise ValueError(f'{role}: {misses} unregistered rays, {central} central')
    print(role, 'misses', misses, 'central', central, 'mean', field.mean(axis=0)/SAMPLES, flush=True)
    return field.reshape(H, W, 3) / SAMPLES


def pack(study):
    from io import BytesIO
    from scipy.ndimage import gaussian_filter
    from PIL import Image
    data = np.load(study / 'transport.npy')
    assert data.shape == (5, H, W, 3)
    w, h = W + 2 * GUARD, H + 2 * GUARD
    atlas = np.zeros((2*h, 3*w, 3), np.uint8)
    col = abs(.8 * ((np.arange(W) + .5) / W - .5))
    row = .25 + .6 * (np.arange(H)[:, None] + .5) / H
    def fade(a, b, x):
        f = np.clip((x-a)/(b-a), 0., 1.)
        return f*f*(3-2*f)
    # Keep only usable skin. The two bobs completely cover their ears.
    # Mask the moving seam and ocular aperture offline, so glints never
    # inherit the shadow of a closed mouth or of a measured eye socket.
    head = (1 - fade(.183, .265, col)) * fade(.306, .389, row) * (1 - fade(.764, .834, row))
    ear = (1 - fade(.020, .054, abs(col-.349))) * (1 - fade(.071, .134, abs(row-.544)))
    eye = fade(.79, 1.65, ((col-.125)*16.8)**2 + ((row-.5)*46)**2)
    seam = 1 - (1 - fade(.002, .009, abs(row-.70))) * (1 - fade(.054, .091, col))
    for i, field in enumerate(data):
        # Retain short creases and alar shadows while suppressing individual
        # facet normals. Guard to the edge of each cell through the mip chain.
        filtered = gaussian_filter(field, (.86, .86, 0), mode='nearest')
        mask = (head + (ear if i < 3 else 0)) * eye * seam
        filtered *= mask[..., None]
        p = np.clip(np.rint(filtered * [5., 3., 4.] * 255), 0, 255).astype('uint8')
        if not (np.ptp(p, axis=(0, 1)) > 48).all():
            raise ValueError('Flat field for ' + CAST[i])
        x, y = i%3*w, i//3*h
        atlas[y:y+h, x:x+w] = np.pad(p, ((GUARD,)*2, (GUARD,)*2, (0, 0)), mode='edge')
    out = BytesIO()
    Image.fromarray(atlas).save(out, format='WEBP', quality=94, method=6)
    if not 2000 < out.tell() < 100000:
        raise ValueError(f'Unexpected transfer size: {out.tell()}')
    (HERE.parent / 'portrait-transport.webp').write_bytes(out.getvalue())
    print('Packed', atlas.shape, out.tell(), 'bytes')


if __name__ == '__main__':
    source = Path(sys.argv[-1])
    study = source / 'hitomi' / 'detail'
    if '--' in sys.argv:
        np.save(study / 'transport.npy', np.stack([bake(source, study, role) for role in CAST]))
    else:
        pack(study)
