"""Upper floors of the alley, in metres. Run in headless Blender with -- OUTPUT_DIR.
A bay uses (projection into street, height, distance along shop). The old
lattice and service conduits in yokocho.js remain in place as a fallback.
"""
import gzip
import math
from pathlib import Path
import random
import struct
import sys
import bpy
from mathutils import Vector

out = Path(sys.argv[sys.argv.index("--")+1])
out.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
rng = random.Random(419)
palette = {}
TIMBER, ZINC, TILE, BRASS, PLAIN, GLASS, PAPER, AMADO, FAN, FROST, CURTAIN = range(11)


def finish(name, hexcode, code=PLAIN):
    m = bpy.data.materials.new(name)
    m.diffuse_color = tuple((v/255)**2.2 for v in bytes.fromhex(hexcode))+(1,)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = m.diffuse_color
    bsdf.inputs['Roughness'].default_value = .36 if code in (ZINC, TILE, BRASS) else .65
    if code in (ZINC, BRASS):
        bsdf.inputs['Metallic'].default_value = .63
    if code in (PAPER, FROST, CURTAIN):
        bsdf.inputs['Emission Color'].default_value = m.diffuse_color
        bsdf.inputs['Emission Strength'].default_value = .57
    m['pigment'] = (*bytes.fromhex(hexcode), code)
    palette[name] = m
    return m


cedar = finish('Sugi', '8b573e', TIMBER)
smoke = finish('Yakisugi', '4a332b', TIMBER)
soot = finish('Shikkui', '524643')
roof = finish('Glazed tile', '354451', BRASS)
old = finish('Patina', '627668', BRASS)
rust = finish('Oxide', '905647', BRASS)
iron = finish('Oiled steel', '494949', BRASS)
bronze = finish('Bronze', '977250', BRASS)
chrome = finish('Aluminium', 'bdb8a2', BRASS)
ceramic = finish('Midcentury mosaic', 'c3b698', TILE)
indigo = finish('Indigo sheet', '4d757c', ZINC)
red = finish('Old iron', 'a35740', ZINC)
tea = finish('Hojicha', 'ad9059', AMADO)
glass = finish('Reflection', '233b4d', GLASS)
paper = finish('Washi', 'ffc082', PAPER)
frost = finish('Frosted glass', 'a7e1f3', FROST)
curtain = finish('Kohaku', 'ffaf67', CURTAIN)
fan = finish('Grille', 'b0ad9f', FAN)
leaf = finish('Ivy', '738557')
flower = finish('Camellia', 'b44a2a')

# Each design is a real collection in the master. Quads use the same four
# corners and UVs in the export, so no separate index or UV streams on disk.
bays = []


class House:
    def __init__(self, i, side, name):
        self.side = side
        self.z = 8 - i * 3.85 + (.68 if side > 0 else 0)
        self.x = 2.88 + .09*math.sin(i*37)
        self.top = 6.2 + math.cos(i*25.8 + side)*.7
        self.col = bpy.data.collections.new(f"{'East' if side > 0 else 'West'} {i:02d} / {name}")
        scene.collection.children.link(self.col)
        self.parts = {}
        bays.append(self)

    def quad(self, m, *corners):
        self.parts.setdefault(m, []).append([(self.side*(self.x-d), -self.z-u, y)
                                             for d, y, u in corners])

    def plate(self, d, y, u, height, width, m):
        lo, hi = y-height/2, y+height/2
        a, b = u-width/2, u+width/2
        self.quad(m, (d, lo, a), (d, lo, b), (d, hi, b), (d, hi, a))

    def beam(self, d, y, u, thick, height, width, m, back=False):
        # The backs of trim attached flush to walls are never exposed.
        a, b = u-width/2, u+width/2
        lo, hi = y-height/2, y+height/2
        f, r = d+thick/2, d-thick/2
        self.plate(f, y, u, height, width, m)
        for s in (a, b):
            self.quad(m, (r, lo, s), (r, hi, s), (f, hi, s), (f, lo, s))
        for h in (lo, hi):
            self.quad(m, (r, h, a), (f, h, a), (f, h, b), (r, h, b))
        if back:
            self.plate(r, y, u, height, width, m)

    def visor(self, y, u, width, depth, drop, m):
        # Sheet-metal kick with a folded back lip, soffit and exposed ends.
        a, b = u-width/2, u+width/2
        f = .24+depth
        for h, color in [(y, m), (y-.085, soot)]:
            self.quad(color, (.22, h, a), (f, h-drop, a), (f, h-drop, b), (.22, h, b))
        for k in (a, b):
            self.quad(m, (.22, y, k), (f, y-drop, k), (f, y-drop-.085, k), (.22, y-.085, k))
        self.beam(f, y-drop-.03, u, .035, .108, width+.016, m)

    def balcony(self, u, width, m, low=False):
        y = 3.295
        h = .48 if low else .82
        self.beam(.428, y, u, .44, .115, width+.07, m)
        self.beam(.641, y+h+.024, u, .057, .048, width+.06, m, True)
        self.plate(.639, y+.113, u, .078, width, m)
        for q in (-1, 1):
            edge = u + q*width*.5
            self.beam(.642, y+h/2, edge, .045, h, .045, m, True)
            self.beam(.45, y+h+.024, edge, .37, .042, .038, m, True)
            # Diagonal gusset supporting the deck over the lower eave.
            self.quad(m, (.27, 3.24, edge), (.61, 3.24, edge),
                      (.565, 3.17, edge), (.27, 3.104, edge))
            for j in (.361, .497):
                self.quad(m, (j, y, edge), (j+.024, y, edge), (j+.024, y+h, edge), (j, y+h, edge))
        count = round(width/.135)
        for j in range(1, count):
            p = u+width*(j/count-.5)
            self.plate(.647, y+h*.5, p, h, .022, m)
            self.quad(iron, (.646, y, p+.011), (.629, y, p+.011),
                      (.629, y+h, p+.011), (.646, y+h, p+.011))

    def planter(self, u):
        self.beam(.517, 3.462, u, .217, .223, .641, rust)
        self.beam(.52, 3.557, u, .235, .056, .67, ceramic)
        for j in range(14):
            x = u + rng.uniform(-.27, .27)
            top = rng.uniform(3.634, 3.94)
            reach = rng.uniform(.495, .698)
            for dx in (-.085, .085):
                h = top + rng.uniform(-.062, .056)
                self.quad(leaf if j%6 or dx < 0 else flower,
                          (.494, 3.563, x), (reach, h-.084, x+dx-.043),
                          (reach+.037, h, x+dx), (reach+.06, h-.062, x+dx+.04))

    def window(self, u, base, width, height, count, style, frame):
        mid = base+height/2
        self.plate(.243, mid, u, height+.05, width+.059, iron)
        self.plate(.254, mid, u, height, width, style)
        for q in (base, base+height):
            self.beam(.302, q, u, .126, .071, width+.14, frame)
        for j in range(count+1):
            p = u+width*(j/count-.5)
            self.beam(.288, mid, p, .081, height, .058 if j in (0, count) else .038, frame)
        if frame in (smoke, cedar):
            self.beam(.293, base+.75*height, u, .052, .06, width, frame)
        else:
            self.plate(.336, base+.412*height, u, .0215, width, frame)
            self.plate(.331, base+.41*height, u, .045, width, iron)

        # Project the rain sill past the outer face. The underside catches
        # the warm glow from the shop while the lip faces the blue street.
        left,right = u-width*.5-.117,u+width*.5+.117
        strip = [(.315,base-.012),(.406,base-.037),(.409,base-.068),(.251,base-.068)]
        for (d,y),(e,h) in zip(strip,strip[1:]):
            self.quad(old if frame==chrome else bronze,
                      (d,y,left),(d,y,right),(e,h,right),(e,h,left))

    def rafter_tails(self):
        # Keep alternate deep cedar tails under the overhang of the inn
        # and machiya. Exposed ends are picked out in a lighter end grain.
        for j in range(-4,5):
            a,b = j*.339-.038,j*.339+.038
            self.quad(smoke,(.341,4.896,a),(.615,4.85,a),(.615,4.85,b),(.341,4.896,b))
            self.quad(cedar,(.615,4.85,a),(.615,4.85,b),(.615,4.954,b),(.615,4.954,a))
            for p in (a,b):
                self.quad(smoke,(.341,4.896,p),(.615,4.85,p),(.615,4.954,p),(.341,5.007,p))
        # Recess the slender transom bars behind the face of the main posts.
        for j in range(-7,8):
            if j%4:
                self.plate(.298,4.712,.022+j*.17875,.326,.031,cedar)

    def condenser(self):
        # Fit an axial guard onto the old condenser box; preserve its louvres
        # behind as a no-data fallback. The guard is anti-aliased in uwakai.js.
        self.beam(.647, 3.76, .664, .043, .711, 1.12, chrome)
        self.plate(.673, 3.76, .556, .653, .653, fan)
        self.plate(.673, 3.89, 1.064, .158, .219, iron)
        self.plate(.675, 3.92, 1.064, .044, .193, indigo)
        for p in (.195, 1.139):
            self.beam(.438, 3.357, p, .475, .065, .087, old)
        self.beam(.382, 3.877, 1.345, .064, 1.001, .068, chrome)
        self.beam(.373, 4.35, 1.227, .063, .063, .305, chrome)

    def build(self):
        for m, quads in self.parts.items():
            geo = bpy.data.meshes.new(m.name)
            geo.from_pydata([pt for q in quads for pt in q], [],
                            [tuple(range(i*4, i*4+4)) for i in range(len(quads))])
            geo.materials.append(m)
            geo.update()
            self.col.objects.link(bpy.data.objects.new(m.name, geo))

for side, program in [(-1, "ZSICSMIZCM"), (1, "ICMSZIICSM")]:
    for i, kind in enumerate(program, 1):
        house = House(i, side, dict(M='Machiya', Z='Zinc', C='Walk-up', S='Studio', I='Inn')[kind])
        height = house.top-3.18
        wall = dict(M=smoke, Z=red, C=ceramic, S=indigo, I=cedar)[kind]
        house.beam(.105, 3.18+height/2, 0, .26, height, 3.80, wall)
        house.visor(house.top+.035, 0, 3.838, .14 if kind in "CZ" else .53,
                    .026 if kind in "CZ" else .224, roof if kind in "MSI" else old)
        if kind in "MI":
            for p in [-1.781, 1.78]:
                house.beam(.282, 3.18+height/2, p, .125, height, .121, smoke)
            house.window(.022, 3.361, 2.86, 1.547, 4, paper if kind=='I' else glass, smoke)
            house.visor(5.088, .022, 3.21, .373, .059, roof)
            house.rafter_tails()
            if kind == 'M':
                house.plate(.339, 4.115, .974, 1.446, .892, tea)
            else:
                house.balcony(-.38, 1.116, bronze, True)
        elif kind == 'S':
            house.window(-.239, 3.378, 2.184, 1.427, 2, curtain, iron)
            house.balcony(-.262, 2.066, old)
            if i in (2, 5, 9):
                house.planter(-.417)
        elif kind == 'C':
            house.window(-.255, 3.537, 2.415, 1.393, 3, frost, chrome)
            house.visor(5.174, -.223, 2.783, .272, .041, chrome)
            house.balcony(-.581, 1.219, iron)
        else:
            house.window(.443, 3.637, 1.81, 1.185, 2, glass, bronze)
            house.visor(5.042, .453, 2.024, .273, .12, old)
            house.plate(.281, 4.23, -.975, 1.181, .783, tea)
        if i < 8 and i % 2 == 0:
            house.condenser()
        house.build()

bpy.context.view_layer.update()
data = bytearray(b'UWK1')
for bay in sorted(bays, key=lambda b: -b.z):
    record = bytearray()
    for o in bay.col.objects:
        geo = o.data
        for poly in geo.polygons:
            record.extend(tuple(geo.materials[0]['pigment']))
            for j in poly.vertices:
                x, z, y = geo.vertices[j].co
                record += struct.pack('<hhh', round(x*8000), round(y*4000), round(-z*960))
    assert len(record)%28 == 0
    data += struct.pack('<hH', round(bay.z*960), len(record)//28) + record
data = gzip.compress(data, compresslevel=9, mtime=0)
(out/'uwakai.bin').write_bytes(data)
print('Uwakai', len(data), 'bytes')
for x,z,c in [(1.24, 2.3, (.21,.67,1)), (-1.28,-7.3,(.21,.67,1)),(-2.21,-1.25,(1,.35,.08))]:
    lamp = bpy.data.lights.new('Shop glow', 'AREA')
    lamp.energy = 96
    lamp.color = c
    lamp.shape = 'RECTANGLE'
    lamp.size, lamp.size_y = 1.6, .65
    o = bpy.data.objects.new('Spill', lamp)
    scene.collection.objects.link(o)
    o.location = (x,-z,2.93)
    o.rotation_euler = Vector((x,0,1)).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(.1,-3.73,2.94))
scene.camera = bpy.context.object
scene.camera.rotation_euler = (Vector((-2.25,1.4,4.225))-scene.camera.location).to_track_quat('-Z','Y').to_euler()
scene.camera.data.lens = 35
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Uwakai.blend'), compress=True)
