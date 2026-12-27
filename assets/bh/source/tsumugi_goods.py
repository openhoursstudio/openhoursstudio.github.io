"""Counter stock and shelf editions. Metres in workshop coordinates, Y up.

Keep each display editable in Blender, then batch with the existing room.
Small reliefs are actual shapes so the contours survive the focus pull.
"""
from math import cos, sin, tau, sqrt
from random import Random
from mathutils import Vector

from hana_atelier import Detail, UP, Z, BRASS, WALNUT, CREAM, INK


GLAZES = [('e6c27f', 3), ('aec9be', 3), ('da7357', 3), ('3f7384', 3)]
EBONY = ('191b22', 4)
TANGERINE = ('ff652b', 5)
BLUE = ('507db2', 5)
MINT = ('65c9ae', 5)


def vessels():
    d = Detail('Hanabiyori / Ichirinzashi')
    # Individual hand-thrown bud vases above the stock pails. Leave room
    # either side of the sign, and for the hanging flowers in front.
    for side in (-1, 1):
        cx = side * 1.122
        d.box(WALNUT, (cx, .618, -1.500), (.922, .035, .211))
        d.box(BRASS, (cx, .618, -1.393), (.914, .006, .004))
        d.box(('a45e32', 8), (cx, .597, -1.485), (.860, .008, .016))
        for end in (-1, 1):
            x = cx + end * .354
            d.box(WALNUT, (x, .564, -1.589), (.019, .073, .032))
            d.sweep(BRASS, [(x, .534, -1.58), (x, .601, -1.42)], .007, 6)
        for j in range(6):
            w = [.056, .049, .061, .041, .057, .063][j]
            h = [.17, .245, .135, .21, .182, .15][j]
            center = (cx + (j-2.5)*.148*side, .6355, -1.492)
            r = w * (.62 if j % 2 else .35)
            d.turned(GLAZES[(j+side) % 4], center,
                     [(0, .60*w), (.34*h, w), (.61*h, .91*w),
                      (.81*h, r), (h, r*1.1)], 9)
            d.turned(BRASS, center, [(h, r*1.11), (h+.006, r*1.13)], 9)
            d.turned(INK, center, [(h+.006, r*.8), (h+.007, r*.8)], 9)
    return d


def ume():
    d = Detail('Hanabiyori / Plum and moss')
    # Glazed stoneware with tapered foot and a narrow unglazed lip.
    for side in (-1, 1):
        x, z = side*.291, -.018 if side == 1 else -.107
        origin = Vector((x, 0, z))
        d.box(WALNUT, (x, .006, z), (.146, .012, .126), .08*side)
        d.turned(('b89b72', 5), origin, [(.012, .030), (.019, .032)], 14)
        d.turned(GLAZES[1 if side == 1 else 3], origin,
                 [(.019, .032), (.024, .044), (.064, .059),
                  (.071, .059), (.074, .054), (.066, .051)], 16)
        d.turned(('678039', 5), origin, [(.066, .050), (.078, .041), (.084, .019)], 12)
        d.turned(BRASS, origin, [(.061, .0584), (.063, .0597)], 16)
        for i in range(7):
            a = i*2.39
            rock = origin + Vector((.030*cos(a), .077, .030*sin(a)))
            r = .005+.005*cos(1.7*i)**2
            d.turned(('79963a' if i % 3 else '9e8d76', 5), rock,
                     [(0, r), (r*.6, .84*r), (r, .35*r)], 6)
        # Forking branches share an offset joint buried in the moss.
        base = origin + UP*.080
        fork = base + Vector((-.009*side, .069+.011*side, -.008))
        bark = ('754631', 1)
        d.sweep(bark, [base, base+Vector((.007*side, .026, .003)),
                       base+Vector((.006*side, .041, .005)), fork],
                [.007, .0055, .0047, .0035], 6)
        if side>0:
            # Handheld macro lens. Moss filaments with a warm side facing
            # the shop window, plus hammered brass wire on the trunk.
            rng=Random(620)
            for i in range(170):
                t=i*2.39996; r=.045*sqrt((i+.5)/170)
                x1,z1=r*sin(t),r*cos(t)
                a=origin+Vector((x1,.08-.009*(r/.045)**2,z1))
                tip=a+Vector((rng.uniform(-.003,.003),rng.uniform(.004,.012),.001))
                wing=Vector((.00155*cos(t),0,-.00155*sin(t)))
                d.solid((rng.choice(['6b8134','768b34','94a43e','475e29','525f24']),5),
                        [a+wing,a-wing,a+Vector((0,.0012,.001)),tip],
                        [(0,1,3),(1,2,3),(2,0,3),(0,2,1)])
            path=[]
            for j in range(45):
                h=j/44
                start=base.lerp(base+Vector((.007,.026,.003)),h*2) if h<.5 else (base+Vector((.007,.026,.003))).lerp(base+Vector((.006,.041,.005)),h*2-1)
                path.append(start+Vector((.0061*cos(5.5*tau*h),0,.0061*sin(5.5*tau*h))))
            d.sweep(('ac642a',2),path,.00071,4)
        for j in range(3):
            bend = Vector(((j - .9)*side*.028, .031+j*.009, .011*cos(j*2.7)))
            elbow = fork + bend
            tip = elbow + Vector(((j-1)*side*.041, .018+j*.017, -.009*j))
            d.sweep(bark, [fork, elbow, tip], [.0034, .0026, .0011], 5)
            for k, point in enumerate((elbow, tip)):
                angle = j*1.7 + k*3.1 + side*.41
                d.leaf(('618950', 5), point,
                       point + Vector((.035*cos(angle), .024, .038*sin(angle))), .010, Z)
                # Five overlapping, folded petals and a golden anther.
                out = Vector((.5*cos(angle), .46, 1.)).normalized()
                w = UP.cross(out).normalized()
                h = out.cross(w)
                for i in range(5):
                    a = angle + tau*i/5
                    tangent = w*cos(a) + h*sin(a)
                    wing = out.cross(tangent)
                    # The rim rolls outward. A deeper rib along its centre
                    # holds a small shadow between neighbouring petals.
                    petal = [point + tangent*.011 + out*.003,
                             point + tangent*.011 + out*.002]
                    for u, v in [(0, 0), (.48, -.82), (.78, -1), (.96, -.64),
                                 (1, 0), (.96, .64), (.78, 1), (.48, .82)]:
                        petal.append(point + tangent*(u*(.021 if k else .018))
                                     + wing*(v*.008) + out*(.010*u*u+.003*v*v))
                    d.solid((['f8e6d4', 'ffe7cd', 'f7b6ac', 'ffa89d'][(i+j+k) % 4], 5),
                            petal, [(0, i+2, (i+1)%8+2) for i in range(8)]
                            + [(1, (i+1)%8+2, i+2) for i in range(8)])
                d.turned(('f5ae46', 5), point, [(0, .006), (.010, .004)], 6, out)
                if side>0:
                    for m in range(7):
                        a=m*tau/7+j*2
                        tip=point+out*(.012+.002*sin(a))+(w*cos(a)+h*sin(a))*.006
                        d.sweep(CREAM,[point+.007*out,tip],.00054,4)
                        d.turned(('ffc75d',5),tip,[(0,.00145),(.0018,.0011)],4,out)
    return d


def cassette(d, center, accent, flat=False):
    """A 100 × 64 mm shell with bevelled corners and recessed tape window."""
    def part(x, y, z):
        return center + (Vector((x, z, -y)) if flat else Vector((x, y, z)))

    def block(mat, x, y, z, w, h, depth):
        d.box(mat, part(x, y, z), (w, depth, h) if flat else (w, h, depth))

    def disc(mat, x, y, z, radius, sides=12):
        d.turned(mat, part(x, y, z), [(0, radius), (.0008, radius)], sides, UP if flat else Z)

    outline = [(-.047, -.032), (.047, -.032), (.050, -.029), (.050, .029),
               (.047, .032), (-.047, .032), (-.050, .029), (-.050, -.029)]
    d.solid(EBONY, [part(x, y, z) for z in (-.006, .006) for x, y in outline],
            [tuple(reversed(range(8))), tuple(range(8, 16))] +
            [(j, (j+1) % 8, 8+(j+1) % 8, j+8) for j in range(8)])
    block(CREAM, 0, .005, .0064, .086, .039, .0008)
    block(accent, 0, .018, .0071, .086, .013, .0006)
    block(INK, 0, -.0009, .0073, .058, .017, .001)
    block(('847165', 3), 0, -.001, .0081, .020, .010, .0006)
    block(CREAM, -.017, .018, .0077, .041, .0025, .0006)
    block(INK, .028, .018, .0077, .016, .006, .0006)
    block(('35373a', 3), 0, -.025, .0068, .063, .014, .0016)
    for s in (-1, 1):
        disc(CREAM, s*.021, -.001, .0078, .0069)
        disc(INK, s*.021, -.001, .0086, .0041, 6)
        disc(INK, s*.016, -.024, .0076, .0029, 8)
        for t in (-1, 1):
            disc(BRASS, s*.045, t*.027, .006, .00165, 6)


def tapes():
    d = Detail('Onkei / Compact cassette editions')
    # The loose tape lies just inside the headphone cable. Two matching
    # counter stands occupy the narrow gaps either side of the preamp.
    cassette(d, Vector((-.317, .006, .165)), TANGERINE, True)
    for x, z, tone in [(-.318, -.242, BLUE), (.218, -.310, MINT)]:
        d.box(WALNUT, (x, .009, z), (.126, .018, .108))
        for s in (-1, 1):
            d.box(BRASS, (x+s*.059, .037, z), (.006, .039, .102))
        for j in range(4):
            zz = z-.042 + .019*j
            h = .018+.014*(4-j)
            d.box(WALNUT, (x, (.018+h)*.5, zz), (.108, h-.018, .019))
            d.box(EBONY, (x, h+.033, zz), (.105, .066, .017))
            d.box((MINT, BLUE, TANGERINE, CREAM)[j], (x, h+.067, zz), (.102, .002, .015))
            d.box(CREAM, (x-.012, h+.0684, zz), (.049, .0008, .0028))
        cassette(d, Vector((x, .050, z+.038)), tone)
        d.box(BRASS, (x, .022, z+.050), (.116, .008, .003))
    return d


def portable():
    d = Detail('Onkei / Portable stereo')
    # Machined alloy back and metal cassette door, angled away from the
    # headphone lead running along the adjacent row of the record deck.
    blue = ('225ba0', 2)
    steel = ('c7c9c1', 2)
    yaw = -.143

    def at(x, y, z):
        return (.347+x*cos(yaw)-z*sin(yaw), y, .339+x*sin(yaw)+z*cos(yaw))

    def bar(mat, x, y, z, w, h, depth):
        d.box(mat, at(x, y, z), (w, h, depth), yaw)

    def casing(mat, x, y, w, h, depth):
        # A rolled edge, inset 0.6 mm at both seams, catches moving light.
        points, sides = [], []
        radius = .0032
        for inset, level in [(.0006, -h/2), (0, .0006-h/2),
                             (0, h/2-.0006), (.0006, h/2)]:
            for corner, (a, b) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
                for step in range(4):
                    angle = (corner+step/3)*tau/4
                    points.append(at(x + a*(w/2-radius) + (radius-inset)*cos(angle),
                                     y+level, b*(depth/2-radius) + (radius-inset)*sin(angle)))
        for j in range(48):
            k = j-15 if j%16 == 15 else j+1
            sides.append((j, j+16, k+16, k))
        d.solid(mat, points, sides + [tuple(range(16)), tuple(range(63, 47, -1))])

    for level, w, h, depth, mat in [
            (.004, .131, .008, .089, EBONY), (.011, .134, .006, .091, steel),
            (.021, .133, .014, .090, blue), (.029, .130, .002, .089, EBONY)]:
        casing(mat, 0, level, w, h, depth)
    casing(steel, -.056, .0325, .019, .005, .089)
    casing(blue, .010, .0325, .110, .005, .089)
    bar(steel, .010, .0355, -.005, .081, .001, .037)
    bar(EBONY, .010, .0365, -.005, .074, .001, .032)
    bar(('b7ad88', 4), .010, .0375, -.005, .065, .001, .021)
    for s in (-1, 1):
        loc = at(.010+s*.021, .038, -.005)
        d.turned(INK, loc, [(0, .009), (.0008, .009)], 14)
        d.turned(CREAM, loc, [(.0008, .007), (.0015, .007)], 12)
        d.turned(INK, loc, [(.0015, .004), (.0019, .004)], 6)
        loc = at(.061, .035, .036*s)
        d.turned(BRASS, loc, [(0, .002), (.0008, .002)], 7)
        # The two driven spindles and individual chrome contact pins.
        for j in range(6):
            a=tau*j/6
            center=at(.010+s*.021+.0058*sin(a),.03963,-.005+.0058*cos(a))
            d.turned(steel,center,[(0,.00087),(.00042,.00077)],6)
    for x in (-.060,.059):
        for z in (-.037,.036):
            pos=at(x,.0351,z)
            d.turned(EBONY,pos,[(0,.00235),(.0004,.00235)],10)
            d.turned(steel,pos,[(.0004,.00191),(.00088,.0017)],10)
            bar(INK,x,.036,z,.0028,.0002,.00052)
    # Printed equalizer and a tiny channel marker, silk-screened on blue.
    for i in range(9):
        bar(CREAM,.058,.0353,-.021+.004*i,.004+.003*(i%4==0),.00042,.00054)
    bar(TANGERINE,.052,.03535,-.005,.002,.0005,.0016)
    for j in range(4):
        x = -.026+.019*j
        bar(TANGERINE if j == 2 else steel, x, .021, .048, .015, .011, .007)
        if j == 3:
            bar(CREAM, x, .0354, .037, .004, .0008, .004)
        else:
            for k in ((0,) if j == 2 else (-.0022, .0022)):
                dx = -.002 if j == 0 else .002
                d.solid(CREAM, [at(x+k+a, h, .037+b) for h in (.035, .0358)
                                for a, b in [(-dx, -.002), (dx, 0), (-dx, .002)]],
                        [f if dx>0 else f[::-1] for f in [
                            (0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)]])
    for j in range(10):
        bar(INK, -.056, .0355, -.025+j*.004, .013, .001, .0014)
    bar(CREAM, .016, .0355, .029, .064, .001, .002)
    bar(TANGERINE, -.029, .0355, .029, .019, .001, .006)
    return d


def pressings():
    d = Detail('Onkei / Seven inch singles')
    # Two independent sets of 7-inch sleeves on the existing uprights.
    # Relief stock gives the obi, skyline and foil sun different sheens.
    for side in (-1, 1):
        x0 = side*.664
        d.box(WALNUT, (x0, .556, -1.143), (.459, .024, .077))
        d.box(BRASS, (x0, .569, -1.104), (.453, .011, .004))
        d.box(('ca8855', 8), (x0, .542, -1.142), (.442, .005, .016))
        for j in range(2):
            x = x0+side*.103*(1 if j else -1)
            sky, sun = ((MINT, TANGERINE), (BLUE, CREAM), (TANGERINE, CREAM), (CREAM, MINT))[2*(side > 0)+j]
            d.box(INK, (x, .663, -1.135), (.191, .190, .018))
            d.box(sky, (x, .663, -1.125), (.190, .189, .002))
            d.turned(sun, (x+.014, .682, -1.124), [(0, .054), (.002, .054)], 24, Z)
            for i in range(10):
                height = .046+.041*sin(i*3.7+j*1.5+side)**2
                d.box(INK, (x-.059+.016*i, .571+height/2, -1.120),
                      (.016, height, .003))
            d.box(BRASS, (x+.02, .588, -1.118), (.105, .004, .001))
            d.box(CREAM if sky != CREAM else TANGERINE, (x-.081, .663, -1.118),
                  (.020, .189, .003))
            for k in range(4):
                d.box(INK, (x-.081, .735-.015*k, -1.116), (.009, .008, .001))
    return d


def build(shop):
    materials = {}
    groups = {'bloom': (vessels, ume), 'vinyl': (tapes, portable, pressings)}
    for fn in groups[shop]:
        fn().commit(materials)
