"""Blender 5.3 · Hanabiyori, the bouquet just before collection.

Call build() in an empty scene. Dimensions are metres from the worktop.
The exporter reads each solid's linear diffuse colour and material kind.
The shop shader supplies the fibre, ceramic and brushed metal finishes.
"""
from collections import defaultdict
from math import cos, sin, tau, sqrt, pi
from random import Random

import bpy
from mathutils import Vector


UP = Vector((0, 1, 0))
X = Vector((1, 0, 0))
Z = Vector((0, 0, 1))
BRASS = ("e8b36a", 2)
BRONZE = ("9a613b", 2)
WALNUT = ("794129", 1)
CREAM = ("fff0d3", 5)
RUBY = ("be322d", 5)
INK = ("30261f", 0)
MOSS = ("466948", 5)


def linear(hue):
    def channel(v):
        return v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    return tuple(channel(i / 255) for i in bytes.fromhex(hue)) + (1.,)


class Detail:
    """Group small parts by finish within one editable collection."""
    def __init__(self, title):
        self.title = title
        self.meshes = defaultdict(lambda: ([], [], []))

    def solid(self, finish, points, faces, smooth=False):
        verts, polygons, shading = self.meshes[finish]
        offset = len(verts)
        verts.extend((x, -z, y) for x, y, z in points)
        for f in faces:
            polygons.append(tuple(i + offset for i in f))
            shading.append(smooth and len(f) == 4)

    def commit(self, materials):
        col = bpy.data.collections.new(self.title)
        bpy.context.scene.collection.children.link(col)
        for (hue, kind), (verts, faces, smooth) in self.meshes.items():
            name = self.title + " · " + hue
            mesh = bpy.data.meshes.new(name)
            mesh.from_pydata(verts, [], faces)
            mesh.polygons.foreach_set('use_smooth', smooth)
            mesh.update()
            obj = bpy.data.objects.new(name, mesh)
            col.objects.link(obj)
            if (hue, kind) not in materials:
                mat = bpy.data.materials.new(name)
                mat.diffuse_color = linear(hue)
                mat['kind'] = kind
                mat.roughness = {1: .44, 2: .29, 3: .2, 5: .73, 21: .46}.get(kind, .55)
                mat.metallic = float(kind == 2)
                materials[hue, kind] = mat
            mesh.materials.append(materials[hue, kind])

    def box(self, mat, center, size, angle=0):
        c, s = cos(angle), sin(angle)
        x, y, z = center
        w, h, d = (v / 2 for v in size)
        pts = [(x + a*c - b*s, y + dy, z + a*s + b*c)
               for dy in (-h, h) for a, b in ((-w, -d), (w, -d), (w, d), (-w, d))]
        self.solid(mat, pts, [(0, 1, 2, 3), (4, 7, 6, 5), (0, 4, 5, 1),
                              (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)])

    def sweep(self, mat, path, radius, sides=8):
        pts = [Vector(p) for p in path]
        tangent = (pts[1] - pts[0]).normalized()
        ax = X if abs(tangent.x) < .88 else Z
        ring = [(cos(tau*i/sides), sin(tau*i/sides)) for i in range(sides)]
        shape, faces = [], []
        for j, p in enumerate(pts):
            t = (pts[min(j+1, len(pts)-1)] - pts[max(j-1, 0)]).normalized()
            ax = (ax - t * ax.dot(t)).normalized()
            az = ax.cross(t)
            r = radius[j] if isinstance(radius, (list, tuple)) else radius
            if j:
                for i in range(sides):
                    a, b = len(shape) + i, len(shape) + (i + 1) % sides
                    faces.append((a-sides, a, b, b-sides))
            shape.extend(p + ax * (r*c) + az * (r*s) for c, s in ring)
        faces.extend((tuple(range(sides)), tuple(reversed(range(len(shape)-sides, len(shape))))))
        self.solid(mat, shape, faces, True)

    def turned(self, mat, center, profile, sides=12, axis=UP):
        start = Vector(center)
        self.sweep(mat, [start + h * axis for h, _ in profile],
                   [r for _, r in profile], sides)

    def leaf(self, mat, attach, end, width, front):
        # A cupped edge and a folded midrib catch the window and sky separately.
        a, b = Vector(attach), Vector(end)
        axis = (b-a).normalized()
        wing = Vector(front).cross(axis).normalized() * width
        n = axis.cross(wing)
        points = [a, a.lerp(b, .26) + wing * .84, a.lerp(b, .58) + wing,
                  b, a.lerp(b, .56) - wing * .94, a.lerp(b, .22) - wing * .76,
                  a.lerp(b, .39) + n * .44, a.lerp(b, .39) - n * .07]
        self.solid(mat, points, [(6, (i+1) % 6, i) for i in range(6)]
                   + [(7, i, (i+1) % 6) for i in range(6)])



def collection_gift():
    # The lid, footprint and paper bands follow the same rotation on the counter.
    d = Detail("01 · Mizuhiki gift")
    angle = -.205
    c, s = cos(angle), sin(angle)

    def at(x, y, z):
        return (-.326 + c*x - s*z, y, .272 + s*x + c*z)

    d.box(INK, at(0, .002, 0), (.195, .004, .126), angle)
    d.box(("304550", 5), at(0, .034, 0), (.197, .062, .128), angle)
    d.box(("ba8f51", 5), at(0, .062, 0), (.199, .0017, .13), angle)
    d.box(("f6dbac", 5), at(0, .073, 0), (.203, .019, .132), angle)
    d.box(CREAM, at(0, .042, 0), (.092, .084, .135), angle)
    for x in (-.039, .039):
        d.box(("c69552", 5), at(x, .042, 0), (.0015, .0844, .1353), angle)
    for z, mat in [(-.005, RUBY), (0., BRASS), (.005, RUBY)]:
        d.box(mat, at(0, .043, z), (.204, .085, .0032), angle)

    # Five gently lifted folded cords form a plum blossom. Adjacent loops
    # alternate over and under. The two tails lie back onto the paper.
    for j in range(5):
        a = tau*j/5 + .18
        for radius, colour in ((.043, RUBY), (.037, BRASS)):
            loop = []
            for n in range(13):
                t = n/12
                reach = .005 + radius*sin(t*pi)
                spread = .017*sin(t*tau)*sqrt(sin(t*pi))
                h = .087 + .009*sin(t*pi) + .002*cos(t*tau)
                loop.append(at(reach*cos(a) - spread*sin(a), h,
                               reach*sin(a) + spread*cos(a)))
            d.sweep(colour, loop, .00166, 5)
    d.turned(BRASS, at(0, .085, 0), [(0, .006), (.006, .008), (.009, .004)], 10)
    for side in (-1, 1):
        d.sweep(RUBY, [at(side*x, y, z) for x, y, z in
                       [(0, .090, 0), (.023, .087, .016), (.050, .088, .023),
                        (.060, .084, .038), (.073, .0845, .046)]], .00175, 5)
    # Travel stamp and vermilion ink pad, on the customer's side of the
    # bucket. A second fine stroke on the lacquer is caught by the sky.
    d.box(WALNUT, (-.56, .006, .283), (.178, .012, .114), .13)
    for dx in (-.078, .078):
        d.box(BRASS, (-.56+dx, .014, .283+.13*dx), (.004, .004, .113), .13)
    d.turned(("70261e", 3), (-.528, .012, .288),
             [(0, .029), (.01, .034), (.016, .034), (.017, .032)], 16)
    d.turned(BRASS, (-.528, .029, .288), [(0, .032), (.0025, .032)], 16)
    d.turned(("ee4935", 5), (-.528, .0315, .288), [(0, .028), (.0015, .027)], 16)
    d.box(BRONZE, (-.595, .017, .270), (.037, .010, .037), -.28)
    d.box(WALNUT, (-.595, .032, .270), (.037, .020, .037), -.28)
    d.turned(("602523", 3), (-.595, .042, .270),
             [(0, .016), (.007, .01), (.028, .009), (.044, .017), (.05, .014)], 12)
    d.turned(BRASS, (-.595, .092, .270), [(0, .007), (.0015, .007)], 10)
    return d


def finishing_table():
    d = Detail("02 · Ribbon and eucalyptus")
    # Standing wood bobbin with a scarlet ribbon cascading in loose bends
    # over the counter. Its end has a proper swallow-tail cut.
    d.turned(WALNUT, (.38, 0, .281), [(0, .038), (.002, .041), (.008, .041),
              (.010, .015), (.061, .015), (.062, .041), (.068, .041), (.069, .038)], 16)
    d.turned(RUBY, (.38, 0, .281), [(.01, .034), (.061, .034)], 20)
    d.turned(BRASS, (.38, 0, .281), [(.069, .009), (.071, .010)], 12)
    d.turned(INK, (.38, 0, .281), [(.071, .005), (.072, .005)], 10)
    # Twisted ribbon, with its narrow woven gold selvedge on either side.
    path = [( .384, .035, .314, 1.57), (.355, .035, .318, 1.41),
            (.331, .032, .325, 1.2), (.309, .025, .343, .92),
            (.283, .011, .352, .29), (.257, .0031, .351, -.07),
            (.235, .0042, .335, -.11), (.203, .0014, .318, 0.),
            (.178, .0014, .312, 0.), (.146, .0014, .322, 0.)]
    for width, start, mat in [(.05, 0., RUBY), (.002, .021, BRASS), (.002, -.021, BRASS)]:
        strip, faces = [], []
        for j, (x, y, z, turn) in enumerate(path):
            for side in (-1, 1):
                r = start + side * width * .5
                strip.append((x, y + r*sin(turn) + (0 if mat == RUBY else .0012*cos(turn)),
                              z+r*cos(turn) - (0 if mat == RUBY else .0012*sin(turn))))
            i = j*2
            if i:
                faces.append((i-2, i-1, i+1, i))
        if mat == RUBY:
            strip.append((.16, .0014, .322))
            faces.pop()
            faces.extend([(i-2, i-1, i+2), (i-2, i+2, i), (i+2, i-1, i+1)])
        count = len(strip)
        back = [(x, y-.0011*cos(path[min(j//2, len(path)-1)][3]),
                 z+.0011*sin(path[min(j//2, len(path)-1)][3]))
                for j, (x, y, z) in enumerate(strip)]
        border = list(range(0, i+1, 2)) + ([i+2] if mat == RUBY else []) + list(range(i+1, 0, -2))
        faces += [tuple(j+count for j in reversed(face)) for face in faces]
        for a, b in zip(border, border[1:] + border[:1]):
            faces.append((a, b, b+count, a+count))
        d.solid(mat, strip+back, [face[::-1] for face in faces])
    for j in range(2):
        a = Vector((.233 - j*.046, .003, .233 + j*.036))
        b = Vector((.039, .004, .245 - .038*j))
        d.sweep(MOSS, [a, a.lerp(b, .44) + UP*.015, b], [.0019, .0017, .0012], 5)
        for i in range(5):
            p = a.lerp(b, .38 + .132*i)
            p.y += .013 * sin(i*.51+.87)
            dz = .024 * (-1 if i%2 else 1)
            d.leaf((["85a887", "406d50", "608473"][(i+j)%3], 5),
                   p, p+Vector((-.034, .001, dz)), .014, UP)
    return d



def washi_pendants():
    d = Detail("03 · Washi lanterns")
    # Two pendant shapes in the space between the three existing shades.
    for x, y, z, width, height in [(-.933, 1.095, -.274, .137, .303),
                                   (1.043, 1.185, -.192, .157, .241)]:
        d.turned(INK, (x, y, z), [(height*.5, .0045), (2.31-y, .0045)], 7)
        for side in (-1, 1):
            t = y + side*height*.50
            d.turned(BRONZE, (x, t, z), [(-.012, width*.386), (.012, width*.386)], 14)
            d.turned(INK, (x, t, z), [(.012*side, width*.351), (.021*side, width*.314)][::side], 14)
        # A graded bulb inside a cage of reeds. On the first and last
        # ring the profile rolls back under the lacquered end caps.
        def section(k):
            a = (k/10 - .5) * 2.44
            return (.51*height*sin(a), width*cos(a))

        origin = (x, y, z)
        for lo, hi, tint in [(0, 2, "c17843"), (2, 4, "dc9c65"),
                             (4, 7, "ffca89"), (7, 9, "e6a76b"), (9, 10, "c27e4c")]:
            # Closed bands end at the same seam. The reed covers the join.
            profile = [section(k) for k in range(lo, hi+1)]
            d.turned((tint, 8), origin, profile, 16)
        for k in range(1, 10):
            # Thin flat bamboo ribs lie on the outside of the paper.
            yy, radius = section(k)
            band = []
            for off, delta in ((-.00188, .0002), (.00188, .0002), (0., .0032)):
                for i in range(16):
                    a = tau*i/16
                    band.append((x+(radius+delta)*cos(a), y+yy+off, z+(radius+delta)*sin(a)))
            d.solid(("bc7c4c", 5), band,
                    [(j*16+i, ((j+1)%3)*16+i, ((j+1)%3)*16+(i+1)%16,
                      j*16+(i+1)%16)[::-1] for i in range(16) for j in range(3)])
    return d


def drying_rail(rng):
    d = Detail("04 · Trailing greens")
    d.turned(BRONZE, (0, 1.50, -1.156), [(-2.05, .015), (2.05, .015)], 10, X)
    for x in (-2., -.5, .5, 2.):
        d.turned(INK, (x, 1.50, -1.156), [(0, .006), (.64, .006)], 6)
        d.turned(BRASS, (x, 1.50, -1.156), [(-.017, .020), (.017, .020)], 10, X)
    # The exposed middle acts as a frame, with an opening for the seal
    # and room for both people to turn towards the central arrangement.
    greens = ["738448", "8ca74f", "365b39", "305c3c", "829253",
              "9faf65", "60864b", "547854", "bec87c"]
    for x, length in (
            (-1.87, .55), (-1.80, .68), (-1.63, .34), (-1.37, .25),
            (-1.09, .41), (-1.035, .63), (-.93, .78), (-.79, .37),
            (-.66, .32), (-.48, .25), (-.32, .20), (-.17, .11),
            (.23, .14), (.44, .237), (.57, .342), (.62, .291),
            (.72, .67), (.816, .514), (1.12, .213), (1.25, .346),
            (1.344, .493), (1.47, .375), (1.8, .614), (1.93, .55)):
        phase = rng.random()*tau
        path = [Vector((x, 1.50, -1.156))]
        count = round(3+length*9)
        for i in range(1, count+1):
            k = i/count
            bend = .047*sin(phase + k*6)*sin(k*1.7)
            path.append(Vector((x+bend, 1.50-k*length, -1.156+.07*sin(2*k+phase)*k)))
        # Every vertex below this bar samples the same continuous wind
        # field, including the bases of leaves and their little branchlets.
        d.sweep(("728449", 21), path, .0037, 5)
        for i, p in enumerate(path[1:], 1):
            k = i/count
            a = phase + 2.75*i
            span = rng.uniform(.097, .165)*(1.-.39*k)
            side = (1 if cos(a) > 0 else -1)
            q = p+Vector((.85*span*side, -span*(.41+.6*k), .86*span*sin(a)))
            d.leaf((rng.choice(greens), 21), p, q, span*.298, (.58*cos(a), .55, 1))
    return d


def everlasting(rng):
    # Strawflowers and amaranth hung upside-down to dry.
    d = Detail("05 · Suspended stems")
    for x, length, colors in [(-1.43, .49, ("f9c375", "e88a47", "f7cf8e")),
                              (-.66, .56, ("fdb597", "d86954", "db856a")),
                              (.974, .51, ("ecbe8b", "eddaae", "f7b76b")),
                              (1.64, .48, ("c14d3a", "ef9a65", "d67e50"))]:
        root = Vector((x, 1.50, -1.155))
        collar = root + Vector((0, -.164, .068))
        d.sweep(("dac194", 21), [root, collar], .005, 5)
        d.sweep(("91422f", 21), [collar + UP*.021, collar - UP*.012], .016, 8)
        for j in range(7):
            a = j * 2.39996
            r = .04+.083*(j/7)
            head = root + Vector((r*cos(a), rng.uniform(-.064, .052)-length, .104+r*sin(a)))
            d.sweep(("ba9756", 21), [collar, head], .003, 5)
            attach = collar.lerp(head, rng.random()*.54+.13)
            for s in (-1, 1):
                d.leaf(("9a9545" if s == 1 else "cfab5a", 21), attach,
                       attach+Vector((s*.05, -.104, .058*sin(a))), .014, Z)
            offset = Vector((.012*cos(a), -.064, .007*sin(a)))
            d.sweep((colors[j%3], 21),
                    [head, head+offset*.44, head+offset, head+offset*1.32],
                    [.006, .022, .027, .009], 7)
            # Uneven flared calyx with a pinched, scalloped lower margin.
            tip = head+offset
            crown = [head, tip+offset*.42]
            for i in range(12):
                r = .034 if i%2 else .025
                aa = tau*i/12 + a
                crown.append(tip+Vector((r*cos(aa), (.013 if i%2 else -.009), r*sin(aa))))
            d.solid((colors[(j+1)%3], 21), crown,
                    [(0, (i+1)%12 + 2, i+2) for i in range(12)]
                    + [(1, i+2, (i+1)%12 + 2) for i in range(12)])
    return d


def build():
    materials = {}
    rng = Random(247)
    for group in (collection_gift(), finishing_table(), washi_pendants(),
                  drying_rail(rng), everlasting(rng)):
        group.commit(materials)
