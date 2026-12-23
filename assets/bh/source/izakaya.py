"""Blender 5.3, background factory startup only. Author in metres (Y up)."""

import bpy
import bmesh
import random
import struct
import sys
from pathlib import Path
from math import sin, cos, pi, tau
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
import kumiko

assert bpy.app.background and not bpy.data.filepath, "Use a fresh background session"
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.unit_settings.system = "METRIC"
sc.render.resolution_x, sc.render.resolution_y = 1440, 900
sc.render.resolution_percentage = 100
sc.world = bpy.data.worlds.new("Midnight")
sc.world.color = (0.008, 0.016, 0.028)
sc.render.engine = "CYCLES"
sc.cycles.samples = 12
sc.cycles.use_denoising = True
bpy.context.preferences.filepaths.save_version = 0
out = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
out.mkdir(parents=True, exist_ok=True)
asset = Path(__file__).resolve().parents[1]
rng = random.Random(8462)


def rgb(code):
    return tuple(bytes.fromhex(code))


def linear(col):
    return tuple((v / 255.0) ** 2.2 for v in col) + (1.0,)


# Surface slots shared with the web shader.
mats = {}


def material(name, col, k=0, rough=0.52, metalness=0, emit=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    m.diffuse_color = linear(rgb(col))
    p.inputs["Base Color"].default_value = m.diffuse_color
    p.inputs["Metallic"].default_value = metalness
    p.inputs["Roughness"].default_value = rough
    if emit:
        p.inputs["Emission Color"].default_value = m.diffuse_color
        p.inputs["Emission Strength"].default_value = emit
    m["surface"] = k
    m["tint"] = col
    mats[name] = m
    return m


cedar = material("Cedar", "914323", 1)
walnut = material("Smoked oak", "532720", 1)
ash = material("Scorched ash", "302022", 1)
hinoki = material("Hinoki", "d19354", 1)
counter = material("Urushi", "813312", 2, 0.16)
gold = material("Brass", "d69241", 3, 0.26, 0.88)
nickel = material("Steel", "adc2be", 3, 0.21, 0.93)
black = material("Iron", "272028", 3, 0.36, 0.71)
amber = material("Amber glass", "672309", 4, 0.13, 0.24)
green = material("Green glass", "174531", 4, 0.13, 0.24)
blue = material("Indigo glass", "15324b", 4, 0.12, 0.24)
beer = material("Lager", "ff8515", 5, 0.14)
foam = material("Head", "ffeab6", 6, 0.44)
ceramic = material("Crackle glaze", "f4e3ba", 7, 0.21)
ink = material("Tenmoku", "202735", 7, 0.23)
red = material("Vermilion enamel", "bd1119", 7, 0.29)
seat = material("Oxblood leather", "861916", 8, 0.36)
washi = material("Chochin", "ff3413", 9, 0.61, 0, 2.2)
lit = material("Tungsten", "ffae51", 10, 0.31, 0, 3.4)
cool = material("Street spill", "63dfe9", 10, 0.28, 0, 2.4)
rice = material("Rice paper", "ffda88", 11, 0.63, 0, 0.68)
wall = material("Lime plaster", "744e37")
dark = material("Sumi", "130e13")
tile = material("Glazed tile", "105058", 7, 0.19)
decals = [
    material("Print %02d" % i, c, 20 + i)
    for i, c in enumerate(
        [
            "edd6ae",
            "a72222",
            "153e4c",
            "eed3a5",
            "bd1922",
            "101d29",
            "aed9c3",
            "eee3b3",
            "e7be79",
            "eac182",
            "e3ba70",
            "dcaa6a",
            "af1120",
            "092234",
            "e21523",
            "fae1ac",
        ]
    )
]


def group(name):
    global collection
    collection = bpy.data.collections.new(name)
    sc.collection.children.link(collection)


def pos(x, y, z):
    return (x, -z, y)


def make(name, verts, faces, mat, uv=None, smooth=False, edge=0):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([pos(*v) for v in verts], [], faces)
    mesh.materials.append(mat)
    if uv:
        layer = mesh.uv_layers.new(name="Print")
        for i, p in enumerate(uv):
            layer.data[i].uv = p
    if smooth:
        for poly in mesh.polygons:
            poly.use_smooth = True
    if edge:
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.bevel(
            bm, geom=list(bm.edges), offset=edge, segments=1, affect="EDGES"
        )
        bm.to_mesh(mesh)
        bm.free()
    mesh.update()
    o = bpy.data.objects.new(name, mesh)
    collection.objects.link(o)
    return o


def box(name, x, y, z, w, h, d, m, e=0):
    v = [
        (x + i * w / 2, y + j * h / 2, z + k * d / 2)
        for k in (-1, 1)
        for j in (-1, 1)
        for i in (-1, 1)
    ]
    f = [
        (4, 5, 7, 6),
        (1, 0, 2, 3),
        (0, 4, 6, 2),
        (5, 1, 3, 7),
        (2, 6, 7, 3),
        (0, 1, 5, 4),
    ]
    return make(name, v, f, m, edge=e)


def printface(name, x, y, z, w, h, mat):
    return make(
        name,
        [
            (x + i * w / 2, y + j * h / 2, z)
            for i, j in [(-1, -1), (1, -1), (1, 1), (-1, 1)]
        ],
        [(0, 1, 2, 3)],
        mat,
        [(0, 0), (1, 0), (1, 1), (0, 1)],
    )


def lathe(name, x, y, z, profile, m, n=16, smooth=True, arc=1, lean=0, caps=True):
    v = []
    f = []
    uv = []
    for h, r in profile:
        for i in range(n + 1):
            a = tau * (i / n - 0.5) * arc
            v.append((x + r * sin(a) + lean * h, y + h, z + r * cos(a)))
    for j in range(len(profile) - 1):
        for i in range(n):
            a = j * (n + 1) + i
            f.append((a, a + 1, a + n + 2, a + n + 1))
            for u, t in [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]:
                uv.append((u / n, t / (len(profile) - 1)))
    if arc == 1 and caps:
        for j in (0, len(profile) - 1):
            f.append(
                tuple(
                    j * (n + 1) + i
                    for i in (reversed(range(n)) if j == 0 else range(n))
                )
            )
            uv.extend(
                [
                    (0.5 + 0.5 * sin(i * tau / n), 0.5 + 0.5 * cos(i * tau / n))
                    for i in (range(n) if j == 0 else reversed(range(n)))
                ]
            )
    o = make(name, v, f, m, uv, smooth)
    if arc == 1:
        for p in list(o.data.polygons)[-2:] if caps else []:
            p.use_smooth = False
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=0.00001)
        bm.to_mesh(o.data)
        bm.free()
    return o


def cyl(name, x, y, z, r, h, m, n=16):
    return lathe(name, x, y, z, [(0, r), (h, r)], m, n)


def bottle(x, y, z, h, m, label, hero=False):
    r = h * 0.134
    n = 36 if hero else 10
    lathe(
        "Bottle",
        x,
        y,
        z,
        [
            (a * h, b * r)
            for a, b in [
                (0, 0.87),
                (0.024, 1),
                (0.57, 1),
                (0.645, 0.94),
                (0.71, 0.64),
                (0.765, 0.44),
                (0.94, 0.38),
                (0.96, 0.44),
                (0.98, 0.44),
            ]
        ],
        m,
        n,
    )
    lathe(
        "Foil",
        x,
        y,
        z,
        [(h * 0.937, r * 0.46), (h * 0.994, r * 0.46), (h, r * 0.4)],
        gold if label % 2 == 0 else red,
        n,
    )
    lathe(
        "Label",
        x,
        y,
        z,
        [(h * 0.124, r * 1.013), (h * 0.54, r * 1.013)],
        decals[label],
        16 if hero else 6,
        True,
        0.426,
    )
    if hero:
        for t in [0.044, 0.06, 0.896, 0.928]:
            cyl(
                "Moulding",
                x,
                y + t * h,
                z,
                r * (1.012 if t < 0.1 else 0.432),
                0.0025,
                m,
                32,
            )


group("01 Shell")
box("Floor", 0, -0.045, 0.65, 7.6, 0.09, 7.1, ash)
box("Ceiling", 0, 3.35, 0.65, 7.6, 0.1, 7.1, walnut)
box("Back", 0, 1.66, -2.36, 7.6, 3.32, 0.16, wall)
box("Entrance wall", 0, 1.66, 4.14, 7.6, 3.32, 0.16, ash)
for s in [-1, 1]:
    box("Side", 3.76 * s, 1.66, 0.65, 0.14, 3.32, 7.0, walnut)
    for j in range(7):
        z = -1.85 + j * 0.93
        box("Shoji", s * 3.65, 1.75, z, 0.055, 2.2, 0.89, cool if s < 0 else rice)
        for k in range(4):
            box("Kumiko", s * 3.59, 1.75, z + (k - 1.5) * 0.23, 0.075, 2.28, 0.031, ash)
        box("Post", s * 3.54, 1.65, z - 0.462, 0.19, 3.3, 0.092, cedar, 0.009)
    for k in range(9):
        box("Rail", s * 3.57, 0.65 + k * 0.275, 0.92, 0.075, 0.036, 6.54, ash)
for i in range(10):
    box("Rafter", 0, 3.16, -2.13 + i * 0.66, 7.44, 0.2, 0.125, ash, 0.012)
for i in range(31):
    box("Floor seam", -3.54 + i * 0.236, 0.002, 0.68, 0.007, 0.004, 6.82, black)

group("02 Back bar")
for i in range(-4, 5):
    box("Bottle bay", i * 0.66, 1.56, -2.25, 0.62, 1.68, 0.04, walnut)
    for k in range(3):
        y = 0.86 + k * 0.45
        box("Illuminated backing", i * 0.66, y + 0.21, -2.207, 0.64, 0.405, 0.028, rice)
        box("Bottle shelf", i * 0.66, y, -2.008, 0.66, 0.058, 0.455, cedar, 0.005)
        box("Light strip", i * 0.66, y + 0.412, -1.908, 0.634, 0.011, 0.036, lit)
        for j in range(4):
            x = i * 0.66 + (j - 1.5) * 0.143
            bottle(
                x,
                y + 0.029,
                -1.994 + rng.uniform(-0.041, 0.051),
                rng.uniform(0.26, 0.382),
                rng.choice([amber, green, blue, amber]),
                rng.randrange(4),
            )
    box("Upright", i * 0.66 - 0.33, 1.59, -1.98, 0.046, 1.57, 0.54, ash)
box("Crown", 0, 2.225, -1.99, 6.1, 0.09, 0.58, cedar, 0.012)
box("Rear cabinet", 0, 0.39, -2, 6.94, 0.78, 0.62, walnut)
for i in range(22):
    x = (i - 10.5) * 0.277
    box("Menu slip", x, 2.595, -2.152, 0.24, 0.591, 0.027, hinoki, 0.006)
    printface("Calligraphy", x, 2.595, -2.137, 0.234, 0.584, decals[8 + i % 4])
for s in [-1, 1]:
    for j in range(15):
        box("Slat", s * (3.03 + j * 0.043), 1.69, -1.9, 0.024, 3.23, 0.11, cedar)

group("03 Counter and stools")
box("Counter plinth", 0, 0.46, -0.135, 5.72, 0.92, 0.76, ash)
box("Lacquered counter", 0, 0.98, -0.05, 6, 0.10, 1.1, counter, 0.014)
box("Inlay", 0, 0.965, 0.501, 5.97, 0.008, 0.003, gold)
box("Under counter", 0, 0.915, 0.28, 5.76, 0.013, 0.055, lit)
box("Foot rail", 0, 0.226, 0.399, 5.7, 0.038, 0.045, gold, 0.007)
for j in range(73):
    box("Flute", (j - 36) * 0.077, 0.46, 0.252, 0.047, 0.89, 0.036, cedar)
for j in range(6):
    x = (j - 2.5) * 0.902
    z = 0.94 + (0.035 if j % 2 else 0)
    lathe(
        "Cast pedestal",
        x,
        0,
        z,
        [
            (0, 0.224),
            (0.022, 0.224),
            (0.047, 0.14),
            (0.067, 0.043),
            (0.594, 0.032),
            (0.645, 0.171),
            (0.674, 0.18),
        ],
        black,
        18,
    )
    cyl("Ferrule", x, 0.216, z, 0.04, 0.055, gold)
    lathe(
        "Brass ring",
        x,
        0,
        z,
        [(0.234, 0.169), (0.248, 0.178), (0.259, 0.171), (0.259, 0.16), (0.237, 0.16)],
        gold,
        22,
    )
    for p in (-1, 1):
        box("Ring spokes", x + 0.09 * p, 0.245, z, 0.16, 0.012, 0.014, gold)
    lathe(
        "Cushion",
        x,
        0,
        z,
        [(0.674, 0.179), (0.687, 0.215), (0.747, 0.215), (0.764, 0.187)],
        seat,
        24,
    )
    cyl("Piping", x, 0.707, z, 0.216, 0.004, gold, 24)

group("04 Light fittings")


def area(name, xyz, target, power, size, col):
    light = bpy.data.lights.new(name, "AREA")
    light.energy = power
    light.size = size
    light.color = col
    o = bpy.data.objects.new(name, light)
    collection.objects.link(o)
    o.location = pos(*xyz)
    o.rotation_euler = (
        (Vector(pos(*target)) - o.location).to_track_quat("-Z", "Y").to_euler()
    )


for j in range(5):
    x = (j - 2) * 1.32
    z = -0.43
    y = 2.11 + 0.095 * (j % 2)
    cyl("Cord", x, y, z, 0.009, 3.33 - y, black, 7)
    for h in [-0.334, 0.276]:
        cyl("Cap", x, y + h, z, 0.126, 0.058, black, 20)
    lathe(
        "Paper drum",
        x,
        y,
        z,
        [
            (0.554 * (k / 16 - 0.5), 0.136 + 0.071 * sin(pi * k / 16) ** 0.52)
            for k in range(17)
        ],
        washi if j % 2 == 0 else rice,
        24,
    )
    cyl("Diffuser", x, y - 0.34, z, 0.103, 0.015, lit)
    area("Pool", (x, y - 0.36, z), (x, 1, 0.1), 26, 0.38, (1, 0.41, 0.13))
area("Window", (-3.43, 2.4, 0.32), (0, 1.3, 0), 185, 2, (0.12, 0.64, 1))
area("Front", (0.28, 2.66, 1.05), (0.5, 1.23, 0.1), 64, 1.25, (1, 0.68, 0.39))
area("Neon", (3.4, 1.74, 0), (1, 1, 0), 87, 1.42, (1, 0.045, 0.02))
area("Shelf", (0, 2.5, -1.28), (0, 1.8, -2), 52, 2.2, (1, 0.44, 0.17))
group("05 Last order")
for x, h, m, label in [
    (0.86, 0.344, amber, 0),
    (1.004, 0.378, green, 2),
    (1.155, 0.299, amber, 1),
    (-1.04, 0.351, blue, 3),
    (-1.19, 0.315, green, 0),
]:
    bottle(x, 1.03, 0.047, h, m, label, True)


crystal = material("Optical glass", "e5f5ee", 13, 0.08)

for glass_material in [crystal, amber, green, blue, beer]:
    bsdf = next(
        n for n in glass_material.node_tree.nodes if n.type == "BSDF_PRINCIPLED"
    )
    bsdf.inputs["Transmission Weight"].default_value = (
        0.92 if glass_material == crystal else 0.54
    )
    bsdf.inputs["IOR"].default_value = 1.34 if glass_material == beer else 1.51
    bsdf.inputs["Metallic"].default_value = 0.0


def drink(x, z):
    cyl("Cork mat", x, 1.03, z, 0.084, 0.008, walnut, 36)
    cyl("Brass edge", x, 1.033, z, 0.0845, 0.002, gold, 36)
    y = 1.038
    lathe(
        "Heavy base",
        x,
        y,
        z,
        [(0, 0.046), (0.004, 0.051), (0.019, 0.051), (0.023, 0.048)],
        crystal,
        48,
    )
    lathe(
        "Draft",
        x,
        y,
        z,
        [(0.019, 0.051), (0.074, 0.05), (0.185, 0.056), (0.196, 0.056)],
        beer,
        48,
    )
    lathe(
        "Foam",
        x,
        y,
        z,
        [(0.194, 0.056), (0.216, 0.0564), (0.221, 0.055), (0.223, 0.046)],
        foam,
        48,
    )
    lathe(
        "Rim",
        x,
        y,
        z,
        [
            (0.211, 0.0566),
            (0.219, 0.0572),
            (0.221, 0.056),
            (0.221, 0.054),
            (0.217, 0.0535),
        ],
        crystal,
        48,
        caps=False,
    )


drink(0.62, 0.226)
# Polished brass beer tower, two forward-facing tap handles.
lathe(
    "Tower",
    -1.955,
    1.03,
    -0.254,
    [
        (0, 0.13),
        (0.035, 0.13),
        (0.058, 0.071),
        (0.5, 0.071),
        (0.53, 0.087),
        (0.55, 0.079),
        (0.58, 0.018),
    ],
    gold,
    32,
)
for x in [-2.045, -1.865]:
    box("Tap", x, 1.45, -0.151, 0.053, 0.065, 0.201, nickel, 0.009)
    cyl("Spout", x, 1.355, -0.073, 0.016, 0.099, gold)
    cyl("Lever", x, 1.45, -0.087, 0.012, 0.13, nickel)
    lathe(
        "Handle",
        x,
        1.575,
        -0.087,
        [(0, 0.021), (0.094, 0.032), (0.112, 0.023)],
        black,
        16,
    )
box("Collar", -1.955, 1.45, -0.24, 0.257, 0.099, 0.085, gold, 0.013)
box("Drip tray", -1.955, 1.041, -0.021, 0.39, 0.021, 0.25, nickel, 0.008)
for j in range(19):
    box("Grid", -2.117 + j * 0.018, 1.053, -0.021, 0.008, 0.003, 0.198, black)
for x in [-0.28, 1.68, -2.61]:
    z = 0.024
    lathe(
        "Chopstick cup",
        x,
        1.03,
        z,
        [
            (0, 0.046),
            (0.011, 0.053),
            (0.113, 0.058),
            (0.124, 0.052),
            (0.116, 0.046),
            (0.075, 0.042),
        ],
        ink,
        22,
    )
    for j in range(26):
        a = j * 2.4
        r = 0.038 * (j / 26) ** 0.5
        lathe(
            "Bamboo",
            x + r * sin(a),
            1.118,
            z + r * cos(a),
            [(0, 0.0027), (0.16 + rng.random() * 0.04, 0.004)],
            hinoki,
            5,
            False,
            1,
            0.12 * sin(a),
        )
for x in [-0.59, 2.21]:
    lathe(
        "Tokkuri",
        x,
        1.03,
        0.23,
        [
            (0, 0.036),
            (0.023, 0.052),
            (0.079, 0.049),
            (0.131, 0.021),
            (0.166, 0.024),
            (0.174, 0.032),
            (0.175, 0.025),
            (0.147, 0.017),
        ],
        ceramic,
        28,
    )
    for j in (-1, 1):
        lathe(
            "Ochoko",
            x + 0.123 * j,
            1.03,
            0.305,
            [
                (0, 0.018),
                (0.009, 0.02),
                (0.018, 0.034),
                (0.06, 0.038),
                (0.062, 0.035),
                (0.021, 0.028),
            ],
            ink,
            24,
        )

egg = material("Dashimaki", "efa325", 15, 0.41)
negi = material("Negi", "88ba3e", 16)
dish = material("Oribe", "215249", 17, 0.19)
kitchen = random.Random(921)


def slice_roll(x, z, j):
    # Slightly flattened rolled egg with a browned skin and separate cut UVs.
    v = []
    f = []
    uv = []
    n = 16
    for length, radius in [(-0.033, 0.88), (-0.029, 1), (0.029, 1), (0.033, 0.89)]:
        for i in range(n):
            angle = tau * i / n
            a, b = cos(angle), sin(angle)
            ax = a / (max(0.01, abs(a)) ** 0.35)
            by = b / (max(0.01, abs(b)) ** 0.41)
            v.append(
                (
                    x + 0.024 * radius * ax + 0.003 * by,
                    1.067 + 0.020 * radius * by,
                    z + length + 0.002 * ax * j,
                )
            )
    for k in range(3):
        for i in range(n):
            a = k * n + i
            b = k * n + (i + 1) % n
            f.append((a, b, b + n, a + n))
    f.extend([tuple(reversed(range(n))), tuple(range(3 * n, 4 * n))])
    for face in f:
        for idx in face:
            u, y, _ = v[idx]
            uv.append((0.5 + (u - x) / 0.056, 0.5 + (y - 1.067) / 0.044))
    obj = make("Tamago", v, f, egg, uv, True)
    for poly in list(obj.data.polygons)[-2:]:
        poly.use_smooth = False
    for k in range(4):
        dx = kitchen.uniform(-0.012, 0.013)
        dz = kitchen.uniform(-0.022, 0.021)
        lathe(
            "Negi",
            x + dx,
            1.085,
            z + dz,
            [(0, 0.005), (0.004, 0.005), (0.004, 0.003)],
            negi,
            7,
            False,
            lean=kitchen.uniform(-0.65, 0.65),
            caps=False,
        )


for x in [0.255, -1.37, 1.454]:
    z = 0.21
    lathe(
        "Plate",
        x,
        1.03,
        z,
        [(0, 0.062), (0.011, 0.068), (0.028, 0.12), (0.031, 0.118), (0.018, 0.066)],
        dish,
        32,
    )
    for j in [-1, 0, 1]:
        slice_roll(x + j * 0.049, z + 0.008 * j, j)
    box("Rest", x + 0.079, 1.039, z + 0.155, 0.026, 0.018, 0.052, ceramic, 0.004)
    for j in (0, 1):
        box("Hashi", x, 1.05, z + 0.148 + 0.012 * j, 0.242, 0.006, 0.006, walnut, 0.001)

# Two asymmetric arrangements of maple leaves, folded along the midrib.
group("07 Autumn and votives")
russet = material("Kaede", "d63708", 12)
ochre = material("Koyo", "ffa822", 12)
lacquer = material("Charcoal glaze", "163639", 7, 0.16)
wax = material("Haze", "ffbe65", 14, 0.3, 0, 3.8)
garden = random.Random(301)


def twig(a, b, r):
    axis = (b - a).normalized()
    u = axis.cross(Vector((0, 0, 1))).normalized()
    v = axis.cross(u)
    points = [
        p + rad * (u * cos(i * tau / 4) + v * sin(i * tau / 4))
        for p, rad in [(a, r), (b, r * 0.62)]
        for i in range(4)
    ]
    make(
        "Twig",
        points,
        [(i, (i + 1) % 4, (i + 1) % 4 + 4, i + 4) for i in range(4)],
        walnut,
    )


def leaf(c, d):
    t = garden.uniform(-1.28, 1.28)
    side = Vector((cos(t), 0, sin(t)))
    along = Vector((-sin(t) * 0.67, -0.74, cos(t) * 0.67))
    v = [c]
    for j in range(11):
        a = (j - 5) * 0.37
        r = d * (0.34 if j % 2 == 0 else 1 - 0.048 * abs(j - 5))
        v.append(c + r * (side * sin(a) + along * cos(a)) + Vector((0, 0.28 * r, 0)))
    make(
        "Maple",
        v,
        [(0, j, j + 1) for j in range(1, 11)],
        garden.choice([russet, russet, ochre]),
    )


for x, z, sign, scale in [(2.63, -0.106, -1, 1.0), (-1.51, -0.326, 1, 0.75)]:
    lathe(
        "Shigaraki",
        x,
        1.03,
        z,
        [
            (0, 0.054),
            (0.04, 0.087),
            (0.118, 0.09),
            (0.19, 0.035),
            (0.224, 0.03),
            (0.225, 0.024),
            (0.20, 0.022),
        ],
        lacquer,
        20,
    )
    root = Vector((x, 1.246, z))
    for k in range(3):
        a = root.copy()
        for j in range(5):
            b = a + scale * Vector(
                (
                    sign * ((k - 1) * 0.063 + garden.uniform(-0.039, 0.061)),
                    0.104 + 0.019 * k,
                    garden.uniform(-0.046, 0.048),
                )
            )
            twig(a, b, 0.006 - 0.00068 * j)
            for i in (-1, 1):
                c = b + scale * Vector(
                    (
                        i * garden.uniform(0.052, 0.15),
                        garden.uniform(-0.04, 0.061),
                        garden.uniform(-0.078, 0.078),
                    )
                )
                twig(b, c, 0.0026)
                leaf(c, garden.uniform(0.043, 0.085) * scale)
                leaf(b.lerp(c, 0.61), garden.uniform(0.033, 0.067) * scale)
            a = b

for x, z in [(-2.41, 0.016), (-0.056, -0.23), (1.44, -0.241), (2.39, 0.148)]:
    cyl("Stand", x, 1.03, z, 0.064, 0.013, gold, 16)
    lathe(
        "Akari",
        x,
        1.043,
        z,
        [(0, 0.042), (0.019, 0.053), (0.105, 0.046), (0.114, 0.042)],
        wax,
        24,
    )
    for h in [1.052, 1.146]:
        cyl("Band", x, h, z, 0.054 if h < 1.10 else 0.047, 0.004, gold, 22)
    area("Wick", (x, 1.19, z), (x, 1.03, z), 1.25, 0.13, (1, 0.41, 0.095))

group("06 Yokocho vending machine")
# Local origin is the centre of the base. Rotate the assembled prop at the curb.
for s in [-1, 1]:
    box("Foot", s * 0.399, 0.055, 0, 0.146, 0.11, 0.61, black, 0.012)
box("Enclosure", 0, 1.015, 0, 1.16, 1.83, 0.646, red, 0.032)
box("Visor", 0, 1.916, 0.09, 1.215, 0.063, 0.844, red, 0.015)
box("Display", 0, 1.37, 0.325, 1.063, 0.951, 0.047, black, 0.011)
box("Icebox", 0, 1.37, 0.354, 1.015, 0.892, 0.025, cool)
for row in range(3):
    y = 1.008 + row * 0.291
    box("Shelf", 0, y - 0.026, 0.411, 1.026, 0.082, 0.14, black, 0.005)
    box("Ribbon", 0, y - 0.061, 0.486, 0.98, 0.004, 0.004, cool)
    for j in range(9):
        x = (j - 4) * 0.109
        k = (row * 3 + j // 2) % 4
        cyl("Can", x, y + 0.015, 0.427, 0.038, 0.173, nickel, 12)
        lathe(
            "Wrapper",
            x,
            y,
            0.427,
            [(0.021, 0.039), (0.181, 0.039)],
            decals[4 + k],
            12,
            True,
            0.48,
        )
        cyl("Button", x, y - 0.032, 0.487, 0.014, 0.013, lit, 8)
        box("Select", x, y - 0.019, 0.486, 0.055, 0.013, 0.01, lit, 0.003)
box("Collection hatch", -0.021, 0.371, 0.342, 0.833, 0.216, 0.054, black, 0.012)
box("Chute", -0.021, 0.35, 0.373, 0.741, 0.133, 0.037, dark, 0.007)
box("Flap", -0.021, 0.416, 0.399, 0.742, 0.018, 0.058, nickel)
box("Payment", 0.302, 0.718, 0.345, 0.317, 0.204, 0.065, black, 0.008)
box("PIN", 0.257, 0.753, 0.38, 0.149, 0.061, 0.014, cool)
box("Slot", 0.294, 0.673, 0.384, 0.193, 0.018, 0.014, nickel)
printface("Drinks", -0.21, 0.702, 0.328, 0.6, 0.279, decals[12])
printface("Brand", 0, 0.19, 0.328, 0.65, 0.092, decals[13])
for o in collection.objects:
    o.rotation_euler.z = 1.28
    o.location = pos(-2.39, 0.148, 2.72)
cam = bpy.data.objects.new("Counter | 35 mm", bpy.data.cameras.new("Counter"))
sc.collection.objects.link(cam)
cam.location = pos(-1.65, 1.565, 3.85)
cam.rotation_euler = (
    (Vector(pos(0.18, 1.433, -0.22)) - cam.location).to_track_quat("-Z", "Y").to_euler()
)
cam.data.lens = 31
sc.camera = cam
bpy.context.view_layer.update()
objects = [o for o in sc.objects if o.type == "MESH"]


# Web delivery. Keep object-level editing in .blend. Quantize at 0.25 mm,
# preserve split normals and decal UV seams. Sort by pass, not Blender name.
def export_web():
    batches = [[], [], [], []]
    for o in objects:
        mat = o.data.materials[0]
        # Only the foreground props need a second, reflected pass.
        rear = o.name in bpy.data.collections["02 Back bar"].objects and o.name.split(
            "."
        )[0] in ("Bottle", "Foil", "Label")
        # The blurred reflection cannot resolve these small details.
        fine = o.name.split(".")[0] in (
            "Twig",
            "Maple",
            "Moulding",
            "Grid",
            "Hashi",
            "Bamboo",
            "Negi",
            "Kumiko",
            "Rafter",
            "Slat",
            "Rest",
            "Menu slip",
            "Calligraphy",
        )
        dest = (
            0
            if o.name in collection.objects
            else 1
            if mat["surface"] == 2
            else 2
            if rear
            or fine
            or max((o.matrix_world @ v.co).z for v in o.data.vertices) < 1.029
            else 3
        )
        batches[dest].append(o)
    data = bytearray(b"YOI1")
    for batch in batches:
        vertices = {}
        indices = []
        for o in batch:
            mesh = o.data
            mat = mesh.materials[0]
            tint = rgb(mat["tint"])
            transform = o.matrix_world
            rot = transform.to_3x3()
            mesh.calc_loop_triangles()
            uv = mesh.uv_layers.active
            corner = mesh.corner_normals

            def web(v, q):
                return (round(v.x * q), round(v.z * q), -round(v.y * q))

            lookup = {}
            # Keep a closed master for editing. Skip only hidden caps in
            # the quantised stream. The moulding discs are inside the bottle.
            part = o.name.split(".")[0]
            for p in mesh.loop_triangles:
                if (
                    part
                    in (
                        "Bottle",
                        "Moulding",
                        "Foil",
                        "Can",
                        "Draft",
                        "Foam",
                        "Heavy base",
                    )
                    and len(mesh.polygons[p.polygon_index].vertices) > 4
                ):
                    if part in ("Moulding", "Bottle", "Draft") or p.normal.z < -0.99:
                        continue
                if p.area <= 1e-11:
                    raise ValueError(o.name + " zero area")
                for i in p.loops:
                    if i not in lookup:
                        point = transform @ mesh.vertices[mesh.loops[i].vertex_index].co
                        normal = rot @ corner[i].vector
                        s, t = uv.data[i].uv if uv else (0, 0)
                        key = struct.pack(
                            "<3h3b7B",
                            *web(point, 4000),
                            *web(normal, 127),
                            round(s * 255),
                            round(t * 255),
                            mat["surface"],
                            *tint,
                            0,
                        )
                        lookup[i] = vertices.setdefault(key, len(vertices))
                    indices.append(lookup[i])
        print("BATCH", len(batch), len(vertices), len(indices) // 3, flush=True)
        data += struct.pack("<2I", len(vertices), len(indices))
        data += b"".join(vertices)
        data += struct.pack("<%dI" % len(indices), *indices)
    (asset / "yoi.bin").write_bytes(kumiko.pack(data))


export_web()

# The browser draws this atlas at runtime. Pack a copy in the editable
# master and GLB, after writing per-label UVs to the web stream.
atlas = bpy.data.images.load(str(out / "Yoi-ink.png"))
atlas.pack()
for m in decals:
    tree = m.node_tree
    tex = tree.nodes.new("ShaderNodeTexImage")
    tex.image = atlas
    shader = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
    tex.location = shader.location - Vector((320, 0))
    tree.links.new(tex.outputs["Color"], shader.inputs["Base Color"])
for obj in objects:
    slot = obj.data.materials[0]["surface"] - 20
    if slot < 0:
        continue
    for loop in obj.data.uv_layers.active.data:
        u, v = loop.uv
        loop.uv = (
            (slot % 4 + 0.012 + 0.976 * u) / 4,
            (3 - slot // 4 + 0.012 + 0.976 * v) / 4,
        )
bpy.ops.wm.save_as_mainfile(filepath=str(out / "Yoi.blend"), compress=True)
bpy.ops.export_scene.gltf(
    filepath=str(out / "Yoi.glb"),
    export_format="GLB",
    export_cameras=False,
    export_lights=False,
)


def stats():
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    pts = [o.matrix_world @ Vector(p) for o in meshes for p in o.bound_box]
    return (
        len(meshes),
        sum(sum(len(f.vertices) - 2 for f in o.data.polygons) for o in meshes),
        [
            (round(min(p[i] for p in pts), 4), round(max(p[i] for p in pts), 4))
            for i in range(3)
        ],
    )


before = stats()
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out / "Yoi.glb"))
bpy.context.view_layer.update()
after = stats()
print("REIMPORT", before, after)
assert before == after
