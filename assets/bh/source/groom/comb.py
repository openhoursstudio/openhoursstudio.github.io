"""Fit the runtime cards in Blender and sample a signed, root-pinned field.

Run capture.cjs followed by this file under Blender 5.3. See README.md.
All quantities are mm in the modelling functions. Keep the two edge
vertices of every root exactly as supplied by the registered scalp.
"""
import base64
import json
import math
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

NAMES = ['Bar', 'Kei', 'Hotaru', 'Nao', 'Kaede']
OUT = Path(sys.argv[-1])


def unit(v):
    return v / max(1.e-9, np.linalg.norm(v))


def head(p, role, normals=False):
    q = np.array(p, float)
    if not normals:
        q *= 1000
        if role == 1:
            q -= [1452, 1508, 915]
        elif role == 3:
            q -= [2156, 764, 950]
            q[..., 1] = q[..., 1]/.93 - 744
        else:
            q -= [0, 1508, 99]
    if role == 3:
        q[..., 0] *= -1
    return q[..., ::-1] if role in (1, 3) else q


def actor_delta(v, role):
    if role == 3:
        v = v * [1, .93, -1]
    return v[::-1] if role in (1, 3) else v


def blender_points(p):
    return p[..., [0, 2, 1]] * [.001, -.001, .001]


def model(collection, name, p, faces, colour):
    mesh = bpy.data.meshes.new(name)
    verts = blender_points(p)
    mesh.from_pydata(verts.tolist(), [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    collection.objects.link(obj)
    obj.color = (*colour, 1)
    return obj


def comb(role, key, vertices, surface):
    """Shape and seat one clump against the same triangles used on a phone."""
    data = np.array(vertices).reshape(7, 2, 8)
    p = head(data[..., :3], role)
    normals = head(data[..., 3:6], role, True)
    mid = p.mean(axis=1)
    u, v = data[-1, 0, 6:]
    phase = key/255*math.tau
    bob = role > 2
    bob_end = bob and v > .41
    fine = key >= 140
    crop = not bob and not fine
    side = -1 if u < (.474 if role == 3 else .578 if role == 4 else .5) else 1
    # Adjacent strands belong to a larger clump. Keep these shared
    # low frequencies independent from each strand's individual split.
    clump = math.sin(42*u + 3.23*role)
    rhythm = math.sin(phase*7.0 + .6*role)
    fly = .53*math.sin(phase*11.)+.47*math.cos(phase*3.)
    rows = []
    guide = []
    widths = []
    original = []
    final = []
    for k in range(7):
        t = k/6
        bell = math.sin(math.pi*t)
        arch = 4*t*(1-t)
        n = unit(normals[k].mean(axis=0))
        radial = unit(mid[k]+[0, 0, 13])
        target = mid[k]
        nearest, raw, _, dist = surface.find_nearest(Vector(target))
        normal = np.array(raw)
        if normal @ n < 0:
            normal *= -1
        n = unit(.54*n+.25*normal+.21*radial)
        tangent = unit(mid[min(6,k+1)] - mid[max(0,k-1)])
        across = unit(np.cross(tangent, n))
        if across[0] < 0:
            across *= -1
        # Account for the shaft's resting bend in settleHair(). The
        # high-frequency response still comes from the live inertia rig.
        seed = (key/255*91.73) % 1
        long_tip = min(1., max(0., (data[k,0,7]-.39)/.26)) if bob else 0
        sink = arch*(2.13+1.19*crop+(.67-.43*crop)*math.cos(phase))
        sink -= (.42-1.93*crop+fine*(seed-.41)*(1.36+.63*long_tip))*t*t
        resting = target - radial*sink
        gap = (resting - np.array(nearest)) @ n
        width = 1.
        if k:
            # One broad wave through the long bob, an inward turn behind
            # Kaede's right ear, independent hooks in the tight crop, and
            # opposite brush directions for the two grey partings.
            if bob_end:
                wave = math.sin(5.43*t+.9*clump+role*.54)
                sway = side*bell*(2.74*wave+.91*rhythm)
                bend = np.array([-.57*side, -1.02+.48*fly, -.66])
                if role == 4 and side > 0:
                    bend = np.array([-.38, .56, -1.28])
                drag = bend * t*t*(1.64+1.07*clump)
                crown = (2.31+.86*clump+.51*fly)*bell
            elif role == 0:
                sway = (2.08*math.sin(6.7*t+3.1*clump)+.82*fly)*bell
                drag = across * t*t*(1.32*rhythm+.52*clump)
                crown = (4.38+1.06*clump+.93*fly)*bell
            else:
                sweep = side if bob else (1 if role == 1 else -1)
                sway = sweep*bell*(2.16+.63*clump-.94*t+.3*rhythm)
                drag = across*t*t*(.83*rhythm+.68*sweep)
                crown = (2.75+.53*clump+.69*fly)*bell
            # A second, finer layer rides just above the large guide.
            clear = crown + (.73*fly + 1.13 + .47*fine)*t*t + .74*fine*bell
            fit = min(4.1, max(-2.8, clear-gap))
            if bob_end and dist > 5:
                fit *= .31
            offset = n*fit + across*sway + drag
            # Fair the line at scan edges. Never iron out the terminal
            # bend, which carries its own direction and gravity.
            if k < 6:
                fair = (mid[k-1]+mid[k+1])*.5-target
                offset += fair * min(.29, 1.4/max(.01, np.linalg.norm(fair)))
            offset *= min(1., 5.65/max(.01, np.linalg.norm(offset)))
            width = (1.+.117*bell*rhythm)*[1., 1.11, 1., 1.065, .91, .71, .66][k]
            if k == 2 or (k == 3 and fine):
                width = 1.
            field = np.rint(actor_delta(offset, role)*16).astype(int)
            assert abs(field).max() < 128
            q = field / 16.
            if role in (1, 3):
                q = q[::-1]
            if role == 3:
                q = q * [1, 1/.93, -1]
            target = target + q
            width = round(width*128)/128
            rows.extend([*(field+128), round(width*128)])
            original.append(gap)
            final.append(gap+q@n)
        guide.append(target)
        widths.append(width)
    # Match the saved Blender master to the quantized runtime geometry.
    centre = np.asarray(guide)
    after = centre[:,None,:]+(p-mid[:,None,:])*np.array(widths)[:,None,None]
    assert np.max(abs(p[0]-after[0])) < 1.e-6
    return rows, centre, after, original, final


def study(role):
    name = NAMES[role]
    data = json.loads((OUT/f'{role}.json').read_text())
    group = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(group)
    p = head(data['vertices'], role)
    faces = data['triangles']
    scalp = model(group, name+' | scalp', p, faces, (.35, .22, .16))
    surface = BVHTree.FromPolygons(p.tolist(), faces, all_triangles=True)
    guide = bpy.data.curves.new(name+' | clump paths', 'CURVE')
    guide.dimensions = '3D'
    guide.resolution_u = 3
    guide.bevel_depth = .00016
    guide.bevel_resolution = 0
    curves = bpy.data.objects.new(guide.name, guide)
    group.objects.link(curves)
    curves.hide_render = True
    curves.color = (.13, .52, .69, 1.)
    values = bytearray()
    rows, faces, before, final = [], [], [], []
    for key, vertices in data['locks']:
        encoded, centre, cards, src, dst = comb(role, key, vertices, surface)
        before.extend(src)
        final.extend(dst)
        values.extend([key, *encoded])
        line = guide.splines.new('POLY')
        line.points.add(6)
        for i, d in enumerate(blender_points(centre)):
            line.points[i].co = (*d, 1.)
            line.points[i].radius = (.24, .93, 1., .86, .65, .34, .05)[i]
        first = len(rows)
        rows.extend(cards.reshape(14,3))
        faces.extend((j,j+1,j+3,j+2) for j in range(first, first+12, 2))
    dye = (.39, .33, .29) if role in (1,2) else (.063, .038, .026)
    locks = model(group, name+' | tapered cards', np.asarray(rows), faces, dye)
    for obj in (scalp, curves, locks):
        obj.location.x = .33*(role-2)
    print(name, len(data['locks']), 'median resting lift (mm)',
          round(float(np.median(before)), 2), 'to', round(float(np.median(final)), 2))
    return base64.b64encode(values).decode('ascii')


if __name__ == '__main__':
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene['credit'] = 'Derived from HSRD-100, Digital Reality Lab, 2025, CC BY 4.0. See CAST.txt.'
    fields = [study(i) for i in range(5)]
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'Groom.blend'), compress=True)
    Path(__file__).with_name('field.js').write_text(
        '// Generated by groom/comb.py. Per card: phase + six XYZ/width records.\n'
        'export const guides = [\n' + ''.join('  "'+s+'",\n' for s in fields) + '];\n',
        encoding='ascii', newline='\n')
