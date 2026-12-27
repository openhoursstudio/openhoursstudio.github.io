"""Blender 5.3. Hana Biyori's cut flowers and one ceramic bowl by Asagiri.

Pass a scratch directory after --. Coordinates are metres, Y up on the web.
The two collections are editable separately, then combined as a Nokiba stream.
"""
from pathlib import Path
import gzip
import random
import struct
import sys
from math import cos, sin, tau

import bpy
from mathutils import Vector


out = Path(sys.argv[sys.argv.index('--') + 1])
out.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
rng = random.Random(417)
materials = {}
up = Vector((0, 1, 0))


def section(name):
    group = bpy.data.collections.new(name)
    scene.collection.children.link(group)
    return group


def part(name, points, polygons, color, kind=0, weights=None):
    geom = bpy.data.meshes.new(name)
    geom.from_pydata([(x, -z, y) for x, y, z in points], [], polygons)
    geom.update()
    item = bpy.data.objects.new(name, geom)
    group.objects.link(item)
    key = (color, kind)
    if key not in materials:
        mat = bpy.data.materials.new(name + ' ' + color)
        rgb = bytes.fromhex(color)
        mat.diffuse_color = tuple((c / 255)**2.2 for c in rgb) + (1,)
        mat['nk'] = (*rgb, kind)
        mat.roughness = .31 if kind == 0 else .57
        materials[key] = mat
    geom.materials.append(materials[key])
    if weights:
        item['pin'] = weights


def turn(a):
    return Vector((cos(a), 0, sin(a)))


def vessel(base, height, width, color):
    # A crimped foot, a rolled lip catching light and dark water below it.
    profile = [(0, .76), (.944, 1.), (.973, 1.045),
               (1., 1.04), (1., .93), (.87, .89)]
    n = 10
    pts = [base + turn(i*tau/n) * r*width + up*h*height
           for h, r in profile for i in range(n)]
    faces = []
    for j in range(len(profile)-1):
        for i in range(n):
            k, l = i+n*j, (i+1)%n + n*j
            faces.append((k, k+n, l+n, l))
    part('Glaze', pts, faces, color)
    part('Water', pts[-n:], [tuple(reversed(range(n)))], '172830')


def bloom(center, axis, size, petals):
    # Double corolla. The outer petals fold back over the first ring.
    u = axis.cross(Vector((0, 0, 1))).normalized()
    v = axis.cross(u)
    for j, pigment in enumerate(petals):
        pts = [center + axis * (j * .25 * size)]
        faces = []
        for k in range(5):
            a = k*tau/5 + j*.63
            r = (u*cos(a) + v*sin(a))*size
            s = (u*sin(a) - v*cos(a))*size
            m = len(pts)
            shape = ([(-.44,.61,.046),(-.15,.974,.28),(.31,.93,.34)]
                     if not j else [(-.49,.94,.26),(.49,.94,.29)])
            for shift, reach, lift in shape:
                pts.append(center + (s*shift + r*reach)*(1.-j*.41)
                           + axis*size*(lift+j*.47))
            faces.append((0,m,m+1))
            faces.append((0,m+1,((m+1)%10)+1 if j else m+2))
        part('Tsubaki', pts, faces, pigment, 2)
    disc = [center+axis*size*.687 + (u*cos(i*tau/5)+v*sin(i*tau/5))*size*.262
            for i in range(5)]
    part('Anthers', disc + [center + axis * size*.86],
         [(i,(i+1)%5,5) for i in range(5)], 'f9b831', 2)


def leaf(start, angle, span, lift):
    blade = turn(angle)*span
    side = turn(angle+tau/4)*span*.245
    mid = start+blade*.54+up*(.066+.67*lift)
    pts = [start, mid-side, mid+side, mid + up*.021,
           start+blade+up*lift]
    part('Glossy leaves', pts, [(0,1,3),(0,3,2),(1,4,3),(3,4,2)],
         rng.choice(['396842','7a9e4f','4c8864','68a673','8bb759']),
         3, [255,183,183,183,71])


def display(x, z, height, radius, color, cuts, stem, colors):
    base = Vector((x, .1525, z))
    vessel(base, height, radius, color)
    root = base + up*(height*.872)
    phase = rng.uniform(0, tau)
    for k in range(cuts):
        a = phase + k*2.39996
        r = (k/cuts)**.58
        direction = turn(a)
        start = root + direction*r*radius*.52
        center = root + direction*r*radius*1.34 + up*(
            stem-.153*r*r + rng.uniform(-.035,.035))
        axis = (direction*(r*.93)+up*.66+Vector((.395,0,.129))).normalized()
        edge = turn(a+tau/4)*.0045
        part('Cut stems', [p+q for p in (start,center) for q in
             (-edge, edge, direction*.005)],
             [(j,(j+1)%3,3+(j+1)%3,3+j) for j in range(3)],'719246')
        bloom(center, axis, rng.uniform(.049,.067), rng.choice(colors))
        for i in range(1+(k%2)):
            leaf(start.lerp(center,.38+i*.28), a-.74+i*1.35,
                 rng.uniform(.073,.139), rng.uniform(.022,.087))
    for k in range(8):
        a = k*tau/8+phase
        leaf(root+turn(a)*radius*.569, a, rng.uniform(.131,.191),
             rng.uniform(-.054,.141))


group = section('Hana Biyori')
display(-2.408,-20.165,.465,.157,'7696a0',7,.535,
        [('ff666b','ffaba6'), ('da243a','ff5257')])
display(-2.394,-20.558,.318,.149,'b87e51',5,.399,
        [('ffbd77','fff4c9'), ('ffa538','ffee91')])
display(-2.41,-17.336,.407,.156,'587585',6,.487,
        [('ffb9c9','fff0da'), ('efa8c1','ffdadf')])
group = section('Asagiri')
display(-2.402,-27.956,.227,.162,'466f77',3,.318,
        [('e6473b','fd8761')])

bpy.context.view_layer.update()
verts, tris = [], []
for obj in scene.objects:
    mesh = obj.data
    mesh.calc_loop_triangles()
    first = len(verts)
    for t in mesh.loop_triangles:
        tris.append(tuple(first+i for i in t.vertices))
    r,g,b,kind = mesh.materials[0]['nk']
    for k, v in enumerate(mesh.vertices):
        x, minus_z, y = v.co
        shade = .75 if kind == 2 and k == 0 else min(1.,.49+2.1*(y-.1525))
        pin = obj['pin'][k] if 'pin' in obj else 255
        verts.append((round(x*1000)*8,round(y*1000)*8,round(-minus_z*1000),
                      round(shade*r),round(shade*g),round(shade*b),kind,0,pin))
tris.sort(key=lambda tri: -sum(verts[i][2] for i in tri))
raw = bytearray(struct.pack('<4sII',b'NKB1',len(verts),len(tris)))
for v in verts:
    raw += struct.pack('<3h6B', *v)
for f in tris:
    raw += struct.pack('<3H', *f)
compressed = gzip.compress(raw,9,mtime=0)
print('Flowers:',len(verts),'verts',len(tris),'triangles',len(compressed),'bytes')
assert len(tris)<=2200 and len(compressed)<=14000
(out/'flowers.bin').write_bytes(compressed)
bpy.ops.object.camera_add(location=(-.984,19.24,1.27))
scene.camera = bpy.context.object
scene.camera.rotation_euler = (Vector((-2.418,20.3,.664))-
                               scene.camera.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.light_add(type='AREA',location=(-1.63,20.01,2.38))
bpy.context.object.data.energy=84
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Hanamise.blend'),compress=True)
