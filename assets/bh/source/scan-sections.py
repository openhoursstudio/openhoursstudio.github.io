"""Transfer real clothed cross sections to the five counter rigs.

Sources HSRD-100 by Digital Reality Lab (2025), CC BY 4.0, see CAST.txt.
https://huggingface.co/datasets/digitalrealitylab/HSRD-100

Unpack each Scan-LOD1 archive into <root>/<pose>/<pose>_LOD1.obj.
Run python assets/bh/source/scan-sections.py <root> with NumPy installed.
Reuse the committed section data to skip this step during animation work.

The 25 torso cuts and 10 cuts per leg measure signed variation from each
garment's mean width and depth. They use the positive Y capture direction
for the front and preserve differences between the two sides. The pose,
colour, width and fit of the Japanese outfits remain authored. The arms,
collars, shoes and props are separate pieces. Counter staff stand on joint
zero, while the two patrons bend at the knee to reach the stool foot rail.
No raw scan meshes or section data are fetched by the browser.

Run counter-fit-test.py in Blender against the resulting studies. It checks
mesh integrity, leg clearance and the shoe contact plane at rest on the
web grid. It does not test the later gesture deformation in the browser.
"""
from hashlib import sha256
import json
from pathlib import Path
import sys

import numpy as np


# The centre lines are measured in the source scans, in mm. Each torso guide
# is (elevation, lateral, depth). Leg guides run from the shoe to upper thigh,
# with separate left and right centres. We keep their local contours and fit
# them to the original seated or standing poses in counter_fit.py.
CAST = {
    'nao': ('HSR0015-Body-023',
            '543a17a7bc3206ce8cbede62c3dabdef8f72e4949e88b23d2bf8a7952e9cc195',
            [(900,96,-49),(1020,85,-22),(1230,68,-13),(1408,68,-60)],
            [(126,-47,-273,126,-32),(356,-39,-195,157,-80),
             (542,-13,-89,158,-65),(653,-3,-53,169,-58)]),
    'hotaru': ('HSR0023-Body-017',
               '25c7f3f8967aec561c593e799bb3ad8f0a4c78e32fe1cdaf415eab26d6d5c172',
               [(856,-30,0),(990,-34,15),(1170,-30,-8),(1385,-23,-68)],
               [(130,-80,0,87,-278),(318,-111,-5,103,-185),
                (518,-118,4,102,-101),(655,-120,4,86,-49)]),
    'kaede': ('HSR0028-Body-058',
              'e1994ccabc7112e87252df16f4b84f3233ffbc9b2d7b634ca2ef7a125a2201e0',
              [(854,40,64),(1002,34,67),(1130,28,70),(1354,29,23)],
              [(124,-64,-136,88,32),(350,-63,-55,101,35),
               (531,-54,35,96,62),(671,-61,68,104,69)]),
    'kei': ('HSR0040-Body-037',
            'ac1355f1632b9865cf9e1471fdc7b5dc88a876042b284b883f596374f46dc63b',
            [(975,18,46),(1118,10,71),(1340,0,61),(1553,7,39)],
            [(155,-89,-235,135,81),(400,-82,-132,134,86),
             (592,-61,-30,130,103),(758,-72,31,129,89)]),
    'bar': ('HSR0042-Body-018',
            'b2b9909d4532abbdfa2b4c5bd5fca87c5c98d9d1dcddbb3496916cf3cceb7240',
            [(971,43,-40),(1130,46,-33),(1330,46,-30),(1510,42,-59)],
            [(152,-136,-112,219,-92),(370,-117,-94,191,-87),
             (582,-77,-41,154,-41),(775,-68,-43,149,-38)]),
}


def read(path, digest):
    raw = path.read_bytes()
    if sha256(raw).hexdigest() != digest:
        raise ValueError(f'Wrong source OBJ for {path}')
    vertices, faces = [], []
    for line in raw.splitlines():
        if line.startswith(b'v '):
            vertices.append([float(v)*1000 for v in line.split()[1:4]])
        elif line.startswith(b'f '):
            faces.append([int(v.partition(b'/')[0])-1 for v in line.split()[1:]])
    return np.asarray(vertices)[faces]


def cut(triangles, level):
    """Plane cut with two edge hits per crossing triangle."""
    z = triangles[:, :, 2]
    tri = triangles[(z.min(axis=1) <= level) & (level < z.max(axis=1))]
    end = np.roll(tri, -1, axis=1)
    cross = (tri[:, :, 2] <= level) != (end[:, :, 2] <= level)
    start, end = tri[cross], end[cross]
    step = (level - start[:, 2]) / (end[:, 2] - start[:, 2])
    return (start[:, :2] + step[:, None]*(end-start)[:, :2]).reshape(-1, 2, 2)


def rays(edges, centre, width, depth, count):
    # First positive intersection excludes props, elbows and the opposite leg.
    theta = np.arange(count) * (2*np.pi/count)
    dx, dy = width*np.sin(theta), depth*np.cos(theta)
    a, b = (edges - centre).transpose(1, 2, 0)
    x, y = a[:, :, None]
    u, v = (b-a)[:, :, None]
    with np.errstate(divide='ignore', invalid='ignore'):
        det = dx*v-dy*u
        length = (x*v-y*u)/det
        t = (x*dy-y*dx)/det
    out = np.where((length>0) & (t>=0) & (t<=1), length, np.inf).min(axis=0)
    if not np.isfinite(out).all() or out.min()<.35:
        raise ValueError(f'Check guide {centre} and level, found open section')
    return out


def profile(triangles, guide, n, heights, offset=0):
    # Side intersections sometimes land on a touching sleeve. Fit robustly,
    # then bound those outliers when registering against the uniform pattern.
    xyz = np.asarray(guide).T
    levels = np.linspace(xyz[0, 0], xyz[0, -1], heights)
    centres = np.stack([np.interp(levels, xyz[0], a)
                        for a in xyz[1+offset:3+offset]], axis=1)
    samples = []
    for level, c in zip(levels, centres):
        edges = cut(triangles, level)
        radii = rays(edges, c, 1., 1., 8)
        # Remove the walking sway already present in the guide. Otherwise
        # adding the performance motion would apply a second translation.
        shift = np.array([radii[2]-radii[6], radii[0]-radii[4]])*.5
        c = c + np.clip(shift, -14., 14.)
        radii = rays(edges, c, 1., 1., 8)
        width = (radii[2]+radii[6])*.5
        depth = (radii[0]+radii[4])*.5
        samples.append(rays(edges, c, width, depth, n))
    rings = np.asarray(samples)
    # Only sharp discontinuities are softened. Retain broad body asymmetry.
    neighbours = .5*(np.roll(rings,1,axis=1)+np.roll(rings,-1,axis=1))
    rings -= .58*np.sign(rings-neighbours)*np.maximum(0,np.abs(rings-neighbours)-.07)
    # Store thousandths of the retargeted radius.
    return np.rint(1000*rings).astype(int).tolist()


def main(root):
    out = {}
    for role, (pose, digest, guide, legs) in CAST.items():
        triangles = read(root/pose/(pose+'_LOD1.obj'), digest)
        item = out[role] = {
            'pose': pose,
            'chest': profile(triangles, guide, 24, 25),
            'legs': [profile(triangles, legs, 8, 10, side) for side in (0,2)],
        }
        print(role, pose, len(triangles), 'triangles',
              'trunk quantiles', np.percentile(item['chest'], [0,5,50,95,100]))
    with Path(__file__).with_name('counter-sections.json').open(
            'w', encoding='utf-8', newline='\n') as f:
        f.write(json.dumps(out, separators=(',',':'))+'\n')


if __name__ == '__main__':
    main(Path(sys.argv[1]))
