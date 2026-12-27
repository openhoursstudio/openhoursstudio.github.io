"""Onkei listening counter, built in Blender. Dimensions in metres, Y up.

The amp, pickup brush and tea service are separate from the moving deck.
A single shader slot per part keeps these in the existing room batch.
"""
from math import cos, sin, tau, pi, atan2, hypot
import bpy


def build():
    def group(name):
        g = bpy.data.collections.new('Onkei / ' + name)
        bpy.context.scene.collection.children.link(g)
        return g

    def stock(name, srgb, kind):
        m = bpy.data.materials.new(name)
        m['kind'] = kind
        m.diffuse_color = tuple((channel / 255)**2.2 for channel in bytes.fromhex(srgb)) + (1,)
        m.metallic = .88 if kind == 2 else 0
        m.roughness = {1: .44, 2: .235, 3: .17}.get(kind, .67)
        # Use the same physical stock in the editable master. The runtime
        # reconstructs grain and reflections from the kind and linear swatch.
        m.use_nodes = True
        nodes, links = m.node_tree.nodes, m.node_tree.links
        bsdf = nodes.get('Principled BSDF')
        bsdf.inputs['Base Color'].default_value = m.diffuse_color
        bsdf.inputs['Roughness'].default_value = m.roughness
        bsdf.inputs['Metallic'].default_value = m.metallic
        if kind in (1, 2, 3, 5):
            coords = nodes.new('ShaderNodeTexCoord')
            coords.location = (-1060, -180)
            scales = nodes.new('ShaderNodeVectorMath')
            scales.operation, scales.location = 'MULTIPLY', (-850, -180)
            # Blender object-space metres, lengthwise grain and fine turning.
            scales.inputs[1].default_value = {
                1:(2, 19, 27), 2:(33, 75, 186), 3:(65, 65, 65), 5:(95, 95, 150)
            }[kind]
            noise = nodes.new('ShaderNodeTexNoise')
            noise.location = (-600, -180)
            noise.inputs['Scale'].default_value = 5
            noise.inputs['Detail'].default_value = 2.8
            tint = nodes.new('ShaderNodeValToRGB')
            tint.location = (-320, 175)
            contrast = .46 if kind in (1, 5) else .16
            for i, stop in enumerate(tint.color_ramp.elements):
                stop.position = .25 + .5*i
                stop.color = tuple(min(1., c*(1.+(i*2-1)*contrast))
                                   for c in m.diffuse_color[:3]) + (1.,)
            bump = nodes.new('ShaderNodeBump')
            bump.location = (-310, -190)
            bump.inputs['Strength'].default_value = .18
            bump.inputs['Distance'].default_value = .000075 if kind != 2 else .000018
            links.new(coords.outputs['Object'], scales.inputs[0])
            links.new(scales.outputs[0], noise.inputs['Vector'])
            links.new(noise.outputs['Fac'], tint.inputs['Fac'])
            links.new(tint.outputs[0], bsdf.inputs['Base Color'])
            links.new(noise.outputs['Fac'], bump.inputs['Height'])
            links.new(bump.outputs[0], bsdf.inputs['Normal'])
        if kind in (1, 3):
            bsdf.inputs['Coat Weight'].default_value = .4
            bsdf.inputs['Coat Roughness'].default_value = .20
        if kind == 5:
            bsdf.inputs['Sheen Weight'].default_value = .22
        if kind == 8:
            bsdf.inputs['Emission Color'].default_value = m.diffuse_color
            bsdf.inputs['Emission Strength'].default_value = 2.8
        return m

    walnut = stock('Persimmon lacquer', 'a65326', 1)
    mahogany = stock('Smoked joinery', '522a24', 1)
    brass = stock('Turned brass', 'c49050', 2)
    nickel = stock('Nickel skirt', 'c9bda2', 2)
    dark = stock('Black chrome', '333843', 2)
    rim = stock('Mercury getter', '958e89', 2)
    rubber = stock('Insulation', '201d23', 0)
    cloth = stock('Woven grille', '252127', 5)
    enamel = stock('Valve housing', '30343a', 3)
    amber = stock('Amber cathode', 'fc6016', 8)
    lamp = stock('Filament', 'ffb646', 8)
    flash = stock('Catchlight', 'efd5ab', 3)
    vermilion = stock('Red alignment mark', 'f05033', 0)

    def mesh(name, verts, faces, mat, smooth=0, bevel=0):
        geom = bpy.data.meshes.new(name)
        geom.from_pydata([(x, -z, y) for x, y, z in verts], [], faces)
        geom.update()
        for i in range(smooth):
            geom.polygons[i].use_smooth = True
        item = bpy.data.objects.new(name, geom)
        grp.objects.link(item)
        geom.materials.append(mat)
        if bevel:
            edge = item.modifiers.new('Light-catching arris', 'BEVEL')
            edge.width, edge.segments = bevel, 1
        return item

    def box(name, x, y, z, w, h, d, mat, bevel=0, angle=0, yaw=0):
        ca, sa = cos(angle), sin(angle)
        cy, sy = cos(yaw), sin(yaw)
        vs = []
        for dz in (-d*.5, d*.5):
            for u, v in ((-w,-h),(w,-h),(w,h),(-w,h)):
                dx, dy = .5*(u*ca-v*sa), .5*(u*sa+v*ca)
                vs.append((x+dx*cy+dz*sy, y+dy, z+dz*cy-dx*sy))
        return mesh(name, vs, [(3,2,1,0),(4,5,6,7),(0,1,5,4),
                    (1,2,6,5),(2,3,7,6),(3,0,4,7)], mat, bevel=bevel)

    def turn(name, x, y, z, profile, mat, n=16, front=False, ring=False):
        # Radial profile (radius, offset), travelling from bottom to top.
        vs, fs = [], []
        for radius, level in profile:
            for j in range(n):
                theta = j*tau/n
                dx, dz = radius*cos(theta), -radius*sin(theta)
                vs.append((x+dx, y-dz, z+level) if front else (x+dx, y+level, z+dz))
        top = (len(profile)-1)*n
        for base in range(0, top + (n if ring else 0), n):
            next_base = (base + n) % len(vs)
            for j in range(n):
                k = (j+1) % n
                fs.append((base+j, base+k, next_base+k, next_base+j))
        smooth = len(fs)
        if not ring:
            fs.append(tuple(reversed(range(n))))
            fs.append(tuple(range(top, top+n)))
        return mesh(name, vs, fs, mat, smooth)

    # Working tube amp between the deck and the wall of sleeves. The four
    # nickel chimneys have separate hot centres and smoked, faceted crowns.
    grp = group('01  KT series stereo')
    origin = -.048
    for s in (-1, 1):
        for z in (-.385, -.246):
            turn('Motor isolator', origin+.163*s, 0, z, [(.014,0),(.016,.011)], rubber, 10)
        box('Rosewood cheek', origin+s*.189, .05, -.315, .016, .082, .198, walnut, .002)
        box('Case pinstripe', origin+s*.179, .05, -.315, .004, .076, .195, brass)
    box('Chassis', origin, .048, -.315, .355, .074, .194, enamel, .002)
    box('Brushed faceplate', origin, .048, -.217, .354, .067, .006, nickel, .0012)
    box('Rubber gasket', origin, .085, -.315, .352, .004, .184, rubber)
    box('Brass deck', origin, .087, -.315, .346, .003, .180, brass, .0007)
    for x in (origin-.11, origin, origin+.11):
        box('Potted transformer', x, .129, -.366, .099, .082, .074, enamel, .004)
        box('Anchor flange', x, .091, -.366, .104, .006, .081, dark, .001)
        box('Brass maker plate', x, .1708, -.368, .052, .002, .025, brass)
        for t in range(-2,3):
            box('Transformer stamp', x, .172, -.368+.0037*t, .032 if t else .042,
                .0007, .0014, rubber)
    for dx in (-.133, -.067, .067, .133):
        x, z = origin+dx, -.272
        turn('Porcelain socket', x,0,z,[(.027,.088),(.027,.095),(.024,.098)], dark)
        turn('Retaining band', x,0,z,[(.024,.098),(.024,.104)], nickel)
        turn('Anode',x,0,z,[(.02,.104),(.022,.11),(.022,.157),(.021,.162)], enamel)
        turn('Heater at base',x,0,z,[(.022,.104),(.023,.11)], amber)
        for a in range(10):
            t = a*tau/10
            box('Filament slot', x+.02235*sin(t), .132, z+.02235*cos(t), .004, .037, .0032,
                amber if a%2 else lamp, yaw=t)
        turn('Crown ring',x,0,z,[(.023,.154),(.023,.158)], amber)
        turn('Mirrored envelope',x,0,z,[(.023,.158),(.021,.165),(.015,.17),
            (.005,.173),(.002,.177)], rim)
        for h in (.116,.149):
            turn('Mica spacer',x,0,z,[(.024,h),(.024,h+.002)], dark)
    for s in (-1,1):
        x = origin+.131*s
        turn('Volume collar',x,.048,-.214,[(.024,0),(.024,.002)], rubber, 24, True)
        turn('Lathed dial',x,.048,-.212,[(.02,0),(.021,.002),(.021,.015),
             (.019,.017)], brass, 24, True)
        turn('Dial cap',x,.048,-.195,[(.017,0),(.017,.001)], dark, 20, True)
        box('Level mark',x+s*.004,.06,-.1938,.0023,.009,.001,flash,angle=-s*.31)
        for j in range(11):
            a = (j-5)*.37
            box('Dial graduation',x+.027*sin(a),.048+.027*cos(a),-.2137,.0011,
                .005 if j%5==0 else .003,.001,vermilion if j==10 else rubber,angle=-a)
    # Illuminated input selector scale with alternating long/short indices.
    box('Scale bezel',origin,.049,-.213,.17,.041,.004,dark,.001)
    box('Dial glass',origin,.049,-.2108,.154,.029,.001,enamel)
    box('Backlight',origin,.05,-.21,.145,.0015,.001,lamp)
    for j in range(-12,13):
        box('Scale mark',origin+.00555*j,.055,-.210,.0011,.009 if j%4==0 else .004,.001,
            lamp if j%4==0 else brass)
    box('Tuning cursor',origin+.022,.049,-.2092,.0027,.025,.001,amber)
    turn('Bias jewel',origin,0,-.268,[(.016,.088),(.016,.099),(.013,.100)],dark)
    turn('Bias pilot light',origin,0,-.268,[(.01,.1),(.009,.103)],lamp)
    for s in (-1,1):
        for j in range(7):
            box('Cooling louvre',origin+s*.032,.0887,-.312+j*.012,.013,.0015,.005,rubber)
    # Turned hardwood pickup brush. It lies just in front of the existing
    # headphone lead, with the working fibres facing the listener.
    grp = group('02  Record care')
    bx, bz, tilt = -.127, .371, -.159
    def brush(name, x, y, z, w, h, d, mat, bevel=0):
        box(name,bx+x*cos(tilt)+z*sin(tilt),y,bz+z*cos(tilt)-x*sin(tilt),
            w,h,d,mat,bevel,yaw=tilt)
    brush('Walnut handle',0,.009,0,.151,.018,.033,walnut,.0032)
    brush('Ebony laminate',0,.0165,-.002,.137,.004,.018,enamel,.001)
    brush('Foil signature',-.006,.0187,-.002,.077,.00065,.0025,brass)
    brush('Plated ferrule',0,.0085,.017,.142,.014,.006,brass,.0012)
    brush('Carbon pile',0,.007,.029,.139,.0095,.021,cloth,.0013)
    for i in range(-18,19):
        brush('Fibre glint',i*.0037,.0117,.029,.0007,.0006,.019,
              dark if i%3 else enamel)
    for s in (-1,1):
        turn('Countersunk pin',bx+.059*s*cos(tilt),0,bz-.059*s*sin(tilt),
             [(.0026,.018),(.0023,.0192)], brass, 8)
    # A hand-thrown indigo porcelain yunomi, cut foot on vermilion lacquer.
    # The amber tea rises very slightly against the inside of the bowl.
    grp = group('03  Afternoon tea')
    indigo = stock('Cobalt glaze','28476b',3)
    porcelain = stock('Feldspar white','f5e6ca',3)
    lacquer = stock('Urushi lip','a93922',3)
    tea = stock('Hojicha','633019',3)
    x, z = .531,.278
    turn('Saucer',x,0,z,[(.044,0),(.05,.001),(.073,.010),(.075,.013),
         (.074,.014),(.069,.013),(.046,.006)],lacquer,24)
    turn('Saucer crest',x,0,z,[(.022,.0061),(.055,.0075),(.048,.008)],rubber,24)
    turn('Yunomi foot',x,0,z,[(.021,.008),(.021,.014),(.026,.016)],porcelain,18)
    turn('Lower glaze',x,0,z,[(.026,.016),(.031,.021),(.034,.031),(.035,.045)],
         indigo,24)
    turn('Cream band',x,0,z,[(.035,.045),(.036,.068)],porcelain,24)
    for i in range(18):
        theta = i*tau/18
        # Narrow vertical pigment strokes on the sides of the cup.
        box('Blue brushmark',x+.0356*sin(theta),.056,z+.0356*cos(theta),
            .005,.015+.004*cos(3*theta),.0014,indigo,yaw=theta)
    turn('Cobalt rim',x,0,z,[(.036,.068),(.036,.074),(.035,.078),
         (.034,.081),(.033,.081),(.032,.079),(.032,.068)],indigo,24)
    turn('Kintsugi edge',x,0,z,[(.034,.080),(.0343,.081),(.033,.0817),
         (.0318,.080)],brass,24,ring=True)
    turn('Tea',x,0,z,[(.0321,.070),(.0321,.073),(.030,.0717)],tea,24)

    # Above the rear LP crates a backlit kumiko fanlight follows the same
    # pitch as the uprights. Keep the centre sign and pendant shades clear.
    grp = group('04  Walnut transom')
    paper = stock('Lit washi', '9c501c',8)
    for y in (1.612,1.975):
        box('Mortised sill',0,y,-1.059,4.997,.035,.075,mahogany)
        box('Sill highlight',0,y-.012,-1.020,4.967,.004,.005,brass)
    for i in range(-4,5):
        box('Through post',i*.623,1.794,-1.054,.031,.363,.072,mahogany)
    for i in range(-4,4):
        x = (i+.5)*.623
        box('Washi screen',x,1.794,-1.104,.614,.33,.024,paper)
        box('Transom centre rail',x,1.794,-1.061,.61,.012,.018,mahogany)
        for j in (-1,1):
            u = x+j*.155
            box('Lattice seam',u,1.794,-1.064,.009,.33,.026,mahogany)
            for s in (-1,1):
                for t in (-1,1):
                    box('Diamond',u+s*.074,1.794+t*.079,-1.055,
                        hypot(.149,.162),.012,.025,mahogany,
                        angle=-s*t*atan2(.162,.149))
            box('Square tenon',u,1.794,-1.042,.045,.045,.004,mahogany,angle=pi/4)
            box('Gold insert',u,1.794,-1.038,.017,.017,.007,brass,angle=pi/4)

    # Rolled rims and screw heads on the existing drivers. Open rings
    # preserve the cones and the original phase plugs in the boxes.
    grp = group('05  Listening room')
    for s in (-1,1):
        x = 1.12*s
        for y,r in ((.078,.202),(.498,.159),(.83,.08)):
            turn('Basket reveal',x,y,-.55,[(r*.962,.008),(r*.966,.018),
                (r*.945,.022),(r*.933,.021),(r*.933,.008)],brass,30,True,True)
            for j in range(8):
                t = j*tau/8
                turn('Baffle bolt',x+r*.98*sin(t),y+r*.98*cos(t),-.537,
                    [(.004,0),(.004,.003)],nickel,6,True)
        box('Speaker nameplate',x,.965,-.557,.189,.048,.03,brass,.003)
        box('Speaker badge',x,.965,-.54,.172,.037,.005,enamel)
        for j in range(-4,5):
            box('Signal',x+.012*j,.965,-.536,.006,.02-.009*sin(j*1.98),.003,brass)
