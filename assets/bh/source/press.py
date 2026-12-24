"""Cycles paper reliefs for the Onkei LPs and Hanabiyori signs.

From assets/bh/source, run Blender 5.3 in background:
blender -b --factory-startup -t 5 --python-exit-code 1 -P press.py -- ..
Pass a scratch directory instead of .. plus --draft or --save for review.
"""

import argparse
import sys
from math import cos, sin, tau
from pathlib import Path
from random import Random

import bpy
from mathutils import Vector

parser = argparse.ArgumentParser()
parser.add_argument("out", type=Path)
parser.add_argument("--draft", action="store_true")
parser.add_argument("--save", action="store_true")
parser.add_argument("--only", choices=["onkei", "hana"])
args = parser.parse_args(sys.argv[sys.argv.index("--") + 1 :])
args.out = args.out.resolve()
args.out.mkdir(parents=True, exist_ok=True)
if not bpy.app.background:
    raise RuntimeError("Run as a standalone background job")

gold = "f4b655"
ink = "102239"
ivory = "ffebbe"


def begin(count):
    global scene, rng
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rng = Random(31)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 6 if args.draft else 56
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.035
    scene.cycles.use_denoising = True
    scene.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    scene.cycles.max_bounces = 5
    scene.cycles.sample_clamp_indirect = 6.0
    scene.world = bpy.data.worlds.new("Overcast")
    scene.world.color = (0.23, 0.255, 0.314)
    scene.view_settings.view_transform = "Khronos PBR Neutral"
    scene.view_settings.exposure = -0.36
    camera = bpy.data.cameras.new("Copy stand")
    camera.type = "ORTHO"
    camera.ortho_scale = count
    scene.camera = place(camera, (count / 2, 0.5, 6))
    for name, pos, size, power, color in [
        ("Skylight", (count / 2 - 2.0, 2.4, 2.25), 1.14, 355, (1, 0.905, 0.815)),
        ("Bounce", (count / 2 + 1.35, 0.17, 2.7), 3.2, 118, (0.72, 0.86, 1)),
        ("Foil", (count / 2, -1, 0.61), 1.3, 54, (1, 0.728, 0.431)),
    ]:
        lamp = bpy.data.lights.new(name, "AREA")
        lamp.energy = power
        lamp.size = size
        lamp.color = color
        obj = place(lamp, pos)
        obj.rotation_euler = (
            (Vector((count / 2, 0.5, 0)) - obj.location)
            .to_track_quat("-Z", "Y")
            .to_euler()
        )
    px = 224 if args.draft else (384 if count == 3 else 448)
    scene.render.resolution_x = count * px
    scene.render.resolution_y = px
    scene.render.resolution_percentage = 100
    image = scene.render.image_settings
    image.file_format = "WEBP"
    image.color_mode = "RGB"
    image.quality = 86


def place(data, p):
    obj = bpy.data.objects.new(data.name, data)
    scene.collection.objects.link(obj)
    obj.location = p
    return obj


def stock(col):
    if col in bpy.data.materials:
        return bpy.data.materials[col]
    mat = bpy.data.materials.new(col)
    if not mat.node_tree:
        mat.use_nodes = True
    bs = mat.node_tree.nodes.get("Principled BSDF")
    rgb = [(v / 255.0) ** 2.2 for v in bytes.fromhex(col)]
    bs.inputs["Base Color"].default_value = (*rgb, 1)
    bs.inputs["Metallic"].default_value = 0.63 if col == gold else 0
    bs.inputs["Roughness"].default_value = 0.31 if col == gold else 0.74
    bs.inputs["Specular IOR Level"].default_value = 0.24
    return mat


def cut(col, z, points, edge=0.0013):
    mesh = bpy.data.meshes.new("Cut paper")
    mesh.from_pydata([(x, y, 0) for x, y in points], [], [tuple(range(len(points)))])
    mesh.update()
    mesh.materials.append(stock(col))
    obj = place(mesh, (0, 0, z))
    if edge:
        layer = obj.modifiers.new("Board", "SOLIDIFY")
        layer.offset = 0
        layer.thickness = 2.2 * edge
        bevel = obj.modifiers.new("Fold", "BEVEL")
        bevel.segments = 2
        bevel.width = edge
    return obj


def rect(col, z, x, y, w, h, edge=0.001):
    cut(col, z, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], edge)


def circle(col, z, x, y, r, n=128):
    cut(
        col,
        z,
        [(x + r * cos(tau * i / n), y + r * sin(tau * i / n)) for i in range(n)],
        min(0.0025, r * 0.22),
    )


def thread(col, z, points, r=0.0016):
    crv = bpy.data.curves.new("Raised line", "CURVE")
    crv.dimensions = "3D"
    crv.bevel_depth = r
    crv.bevel_resolution = 2
    line = crv.splines.new("POLY")
    line.points.add(len(points) - 1)
    for pt, (x, y) in zip(line.points, points):
        pt.co = x, y, 0, 1
    crv.materials.append(stock(col))
    place(crv, (0, 0, z))


def skyline(x0, y, z, col, lit):
    x = x0 + 0.01
    while x < x0 + 0.97:
        w = min(x0 + 0.999 - x, rng.uniform(0.025, 0.109))
        h = rng.uniform(0.052, 0.213)
        rect(col, z, x, y, w + 0.001, h)
        rect(col, z, x + 0.15 * w, y + h - 0.002, 0.24 * w, 0.018)
        if lit:
            for j in range(1, int(h / 0.017)):
                if rng.random() < 0.39:
                    rect(
                        rng.choice((gold, ivory)),
                        z + 0.003,
                        x + 0.18 * w,
                        y + 0.016 * j,
                        w * rng.uniform(0.17, 0.55),
                        0.005,
                        0,
                    )
        x += w


def sleeves():
    begin(3)
    for j, (sky, sun) in enumerate(
        [("e44e29", "ffbb45"), ("254c77", "ffe9b7"), ("569c93", "ff8a55")]
    ):
        rect(sky, 0, j, 0, 1, 1, 0)
        x = j + 0.573
        for radius in (0.289, 0.305):
            thread(
                gold,
                0.005,
                [
                    (
                        x + radius * cos(a * 0.01 * tau),
                        0.608 + radius * sin(a * 0.01 * tau),
                    )
                    for a in range(101)
                ],
                0.00125,
            )
        circle(sun, 0.021, x, 0.608, 0.268)
        for i in range(8):
            w = rng.uniform(0.04, 0.31)
            left = j + (0.12 if i % 2 else 1 - w - 0.012)
            rect(
                ivory if j == 1 else gold,
                0.032,
                left,
                rng.uniform(0.56, 0.945),
                w,
                0.003,
                0,
            )
    # Rain over a steel tower and rooftops, seen from across the bay.
    skyline(0, 0.386, 0.044, "a53b2b", False)
    for s in (-1, 1):
        thread(
            ink,
            0.057,
            [
                (0.461 + s * r, 0.413 + h)
                for r, h in [(0.094, 0), (0.04, 0.166), (0.018, 0.28), (0.009, 0.354)]
            ],
            0.012,
        )
    for j in range(6):
        w = 0.076 - j * 0.011
        y = 0.442 + j * 0.05
        for s in (-1, 1):
            thread(
                ink,
                0.059,
                [(0.461 + s * w, y), (0.461 - s * (w - 0.013), y + 0.05)],
                0.003,
            )
    rect(ink, 0.06, 0.456, 0.704, 0.01, 0.189)
    for y, w in [(0.65, 0.097), (0.766, 0.042)]:
        rect(ink, 0.064, 0.461 - w * 0.5, y, w, 0.029)
        rect(ivory, 0.067, 0.461 - w * 0.45, y + 0.011, w * 0.90, 0.006)
    skyline(0, 0.324, 0.071, ink, True)
    # Moonlight and foreshortened cedar ridges.
    for i in range(28):
        circle(
            ivory,
            0.011,
            rng.uniform(1.09, 1.98),
            rng.uniform(0.644, 0.976),
            rng.uniform(0.0015, 0.0044),
            9,
        )
    cut(
        "5089a1",
        0.044,
        [
            (1, 0.27),
            (1, 0.49),
            (1.282, 0.603),
            (1.4, 0.527),
            (1.76, 0.744),
            (2, 0.491),
            (2, 0.27),
        ],
    )
    cut(
        "244869",
        0.058,
        [
            (1, 0.297),
            (1, 0.371),
            (1.311, 0.439),
            (1.486, 0.544),
            (1.674, 0.44),
            (2, 0.518),
            (2, 0.297),
        ],
    )
    cut(
        ink,
        0.079,
        [
            (1, 0.292),
            (1, 0.502),
            (1.182, 0.537),
            (1.386, 0.412),
            (1.554, 0.458),
            (1.737, 0.621),
            (1.82, 0.686),
            (2, 0.519),
            (2, 0.292),
        ],
    )
    for i in range(4):
        x = 1.24 + i * 0.088
        y = 0.69 + 0.074 * sin(i * 1.64)
        thread(
            ink,
            0.046,
            [
                (x - 0.031, y + 0.021),
                (x - 0.008, y + 0.012),
                (x, y),
                (x + 0.017, y + 0.021),
                (x + 0.042, y + 0.029),
            ],
            0.0038,
        )
    # First train on the elevated tracks, seen through the power lines.
    skyline(2, 0.327, 0.044, "266058", False)
    for i in range(3):
        x = 2.126 + i * 0.368
        rect(ink, 0.054, x, 0.32, 0.012, 0.50)
        rect(ink, 0.055, x - 0.068, 0.78, 0.132, 0.013)
    for y in (0.78, 0.716):
        thread(
            ink,
            0.055,
            [
                (
                    2.002 + j * 0.00996,
                    y - 0.073 * sin((j * 0.00996 - 0.126) * tau / 0.736) ** 2,
                )
                for j in range(101)
            ],
            0.0026,
        )
    for i in range(3):
        x = 2.06 + i * 0.285
        rect(ink, 0.066, x, 0.373, 0.276, 0.151)
        rect(ivory, 0.069, x, 0.403, 0.276, 0.114)
        rect("d84426", 0.075, x, 0.413, 0.276, 0.016)
        for k in range(6):
            rect(ink, 0.076, x + 0.012 + k * 0.043, 0.443, 0.035, 0.057)
    cut(
        "124144",
        0.083,
        [
            (2.583, 0.349),
            (2.557, 0.503),
            (2.582, 0.614),
            (2.821, 0.652),
            (2.913, 0.596),
            (2.923, 0.36),
        ],
    )
    cut(
        "f7dd9e",
        0.089,
        [
            (2.628, 0.362),
            (2.628, 0.575),
            (2.674, 0.625),
            (2.851, 0.625),
            (2.91, 0.575),
            (2.921, 0.353),
        ],
    )
    rect(ink, 0.094, 2.645, 0.464, 0.243, 0.124)
    rect(ivory, 0.097, 2.74, 0.458, 0.013, 0.138)
    rect("d83e1f", 0.094, 2.62, 0.428, 0.30, 0.028)
    for x in (2.666, 2.875):
        circle(ivory, 0.101, x, 0.398, 0.021, 25)
        circle(gold, 0.106, x, 0.398, 0.012, 21)
    # Inlaid water and rail lines. Leave the lower band clear for live type.
    for i in range(3):
        rect(ink, 0.116, i, 0, 1, 0.352)
        for row in range(6):
            y = 0.330 - 0.028 * row
            if i == 2:
                rect(
                    gold if row % 2 else ivory,
                    0.12,
                    i + 0.01,
                    y,
                    0.98,
                    0.004 + row * 0.0009,
                )
            else:
                for k in range(4):
                    left = i + rng.uniform(0.041, 0.81)
                    rect(
                        rng.choice((ivory, gold)),
                        0.122 + k * 0.001,
                        left,
                        y,
                        min(i + 0.99 - left, rng.uniform(0.043, 0.251)),
                        0.006,
                        0,
                    )
        rect(ivory, 0.135, i + 0.039, 0, 0.146, 1)
        rect(gold, 0.139, i + 0.169, 0, 0.006, 1)
        rect("bf321e", 0.139, i + 0.07, 0.057, 0.075, 0.075)
    render("onkei")


def render(name):
    target = args.out / (name + "-press.webp")
    scene.render.filepath = str(target)
    if args.save:
        bpy.ops.wm.save_as_mainfile(filepath=str(target.with_suffix(".blend")))
    bpy.ops.render.render(write_still=True)


if args.only != "hana":
    sleeves()


def petal(x, y, z, angle, length, width, rise, col, leaf=False):
    """Cupped paper petals. Longitudinal folds become veins on a leaf."""
    mesh = bpy.data.meshes.new("Leaf" if leaf else "Petal")
    verts, faces = [], []
    n, m = 24, 12
    for i in range(n + 1):
        t = i / n
        h = sin(t * 3.141593)
        for j in range(m + 1):
            u = 2 * j / m - 1
            if leaf:
                a = t
                b = width * u * (abs(h) ** 0.76 + 0.006) * (1 - 0.19 * t)
                depth = 0.071 * abs(u) * h + 0.084 * h + 0.018 * t
            else:
                a = t - 0.116 * u * u * t * t + 0.029 * sin(8 * u + 0.3) * t * t
                b = width * u * (0.06 + 0.94 * sin(1.95 * t))
                depth = (
                    0.21 * h + 0.13 * u * u * t + 0.012 * sin(16 * u) * t + 0.06 * u * t
                )
            r = length * a
            verts.append(
                (
                    r * cos(angle) - b * sin(angle),
                    r * sin(angle) + b * cos(angle),
                    rise * a + length * depth,
                )
            )
            if i * j:
                q = len(verts) - 1
                faces.append((q - m - 2, q - 1, q, q - m - 1))
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    mesh.materials.append(stock(col))
    for face in mesh.polygons:
        face.use_smooth = True
    obj = place(mesh, (x, y, z))
    layer = obj.modifiers.new("Paper", "SOLIDIFY")
    layer.thickness = 0.001
    if leaf:
        line = [
            (x + vx, y + vy, z + vz + 0.001) for vx, vy, vz in verts[m // 2 :: m + 1]
        ]
        curve = bpy.data.curves.new("Midrib", "CURVE")
        curve.dimensions = "3D"
        curve.bevel_depth = 0.0018
        shape = curve.splines.new("POLY")
        shape.points.add(len(line) - 1)
        for pt, p in zip(shape.points, line):
            pt.co = *p, 1
        curve.materials.append(stock(gold))
        place(curve, (0, 0, 0))


def blossom(x, y, r, colors):
    for j, count in enumerate([10, 8, 7, 5]):
        for i in range(count):
            angle = (i / count + j * 0.18) * tau + rng.uniform(-0.082, 0.082)
            length = r * (1 - 0.185 * j) * rng.uniform(0.89, 1.08)
            petal(
                x,
                y,
                0.081 + j * r * 0.096,
                angle,
                length,
                length * (0.448 + j * 0.043),
                r * (0.031 + j * 0.039),
                colors[j],
            )
    z = 0.081 + r * 0.48
    circle("952a21", z, x, y, r * 0.159)
    for i in range(35):
        d = r * 0.196 * (i / 34) ** 0.59
        circle(
            gold if i % 2 else ivory,
            z + 0.007,
            x + d * cos(i * 2.399),
            y + d * sin(i * 2.399),
            r * 0.028,
            10,
        )


def flowers():
    begin(2)
    rect("174636", 0, 0, 0, 1, 1, 0)
    rect("f0daae", 0, 1, 0, 1, 1, 0)

    def frame(x, d):
        thread(
            gold,
            0.009,
            [
                (x + d, d),
                (x + 1 - d, d),
                (x + 1 - d, 1 - d),
                (x + d, 1 - d),
                (x + d, d),
            ],
            0.0024,
        )

    for x in (0, 1):
        frame(x, 0.034)
        frame(x, 0.049)
    # Reserve the central band of green stock for the live Japanese lettering.
    for sign in (-1, 1):
        x, y = (0.158, 0.129) if sign < 0 else (0.842, 0.871)
        for k in range(5):
            angle = 0.408 * k - 0.5 + (3.142 if sign > 0 else 0)
            petal(
                x,
                y,
                0.019 + 0.003 * k,
                angle,
                0.219 - 0.025 * k,
                0.041,
                0.013,
                "648a52",
                True,
            )
        blossom(x, y, 0.114, ["cf6537", "eb9260", "ffb969", "ffd978"])
    circle("e89943", 0.012, 1.522, 0.633, 0.292)
    for i in range(4):
        r = 0.313 + i * 0.011
        thread(
            gold,
            0.016,
            [
                (1.522 + r * cos(a * 0.01 * tau), 0.633 + r * sin(a * 0.01 * tau))
                for a in range(101)
            ],
            0.00158,
        )
    for k in range(13):
        angle = k * 2.4
        size = rng.uniform(0.337, 0.426)
        petal(
            1.505,
            0.521,
            0.019 + 0.002 * k,
            angle,
            size,
            0.083,
            rng.uniform(0.005, 0.017),
            ["477249", "184636", "518353", "2a6254"][k % 4],
            True,
        )
    blossom(1.504, 0.552, 0.318, ["ad2036", "cf2a32", "fc543f", "ff7862"])
    blossom(1.738, 0.209, 0.123, ["dda370", "fbd19d", "fff1c8", "ffcd8b"])
    render("hana")


if args.only != "onkei":
    flowers()
