"""Small storefronts in metres. Blender -b --factory-startup -P nokiba.py -- <output>"""
import bpy
import gzip
import random
import struct
import sys
from pathlib import Path
from math import cos, sin, pi, ceil
from mathutils import Vector
from mathutils.bvhtree import BVHTree

out = Path(sys.argv[sys.argv.index("--") + 1])
out.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
rng = random.Random(1907)
materials = {}
CEDAR, ZINC, REED, GILT = '74432d', '5a656a', 'c39759', 'd69d51'


def block(name):
    global collection
    collection = bpy.data.collections.new(name)
    scene.collection.children.link(collection)


def part(name, pts, faces, tint, kind=0):
    key = (tint, kind)
    if key not in materials:
        mat = materials[key] = bpy.data.materials.new(name + ' ' + tint)
        mat.diffuse_color = tuple((c/255)**2.2 for c in bytes.fromhex(tint)) + (1,)
        mat.metallic = .75 if kind == 1 else .0
        mat.roughness = .28 if kind == 1 else .65
        mat['pigment'] = (*bytes.fromhex(tint), kind)
    geo = bpy.data.meshes.new(name)
    geo.from_pydata([(x, -z, y) for x, y, z in pts], [], faces)
    geo.materials.append(materials[key])
    geo.update()
    ob = bpy.data.objects.new(name, geo)
    collection.objects.link(ob)
    if kind >= 8:
        uv = geo.uv_layers.new()
        for corner, coord in enumerate([(0,0), (1,0), (1,1), (0,1)]):
            uv.data[corner].uv = coord


def box(x, y, z, d, h, w, tint=CEDAR, kind=0):
    pts = [(x+d*i/2, y+h*j/2, z+w*k/2) for k in [-1, 1]
           for i, j in [(-1,-1), (1,-1), (1,1), (-1,1)]]
    part('Joinery', pts, [(3,2,1,0), (4,5,6,7)] +
         [(j,(j+1)%4,4+(j+1)%4,4+j) for j in range(4)], tint, kind)


def rod(a, b, r, tint=ZINC, kind=1, n=6):
    axis = (Vector(b)-Vector(a)).normalized()
    u = axis.orthogonal().normalized()
    v = axis.cross(u)
    pts = [Vector(p)+r*(u*cos(2*pi*i/n)+v*sin(2*pi*i/n)) for p in (a,b) for i in range(n)]
    part('Binding', pts, [(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)], tint, kind)


def card(s, x, y, z, w, h, tile, tint='ffeabd'):
    part('Painted slip', [(s*x,y+j*h/2,z+s*i*w/2) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],
         [(0,1,2,3)], tint, 8+tile)


def awning(s, a, b, count, palette, depth, bottom):
    """Rain-shedding quarter barrel, scalloped valance, piped hem and iron frame."""
    step = (b-a)/count
    for i in range(count):
        tint = palette[i%len(palette)]
        z = a+i*step
        def roof(t, v):
            return (s*(2.71-(2.71-depth)*sin(t*pi*.5)),
                    bottom+.17+(.372-.022*sin(v*pi))*cos(t*pi*.5),
                    z+step*v)
        pts = [roof(k/6,v) for k in range(7) for v in [0,.5,1]]
        part('Dyed cotton', pts, [(k,k+1,k+4,k+3) for k in range(18) if k%3 != 2], tint, 2)
        # Keep the bottom edge slightly bowed. Only the loose hem lifts in gusts.
        pts = []
        for j in range(6):
            h = bottom+.048-.05*sin(j*pi/5)
            pts.extend([(s*(depth-.008*f),y,z+step*j/5)
                        for f,y in [(0,bottom+.17),(1,h+.012),(1,h)]])
        faces = [(k,k+3,k+4,k+1) for k in range(0,15,3)]
        part('Valance', pts, faces, tint, 3)
        part('Piping', pts, [tuple(i+1 for i in face) for face in faces], 'ffdb98', 3)
    for z in (a,b):
        pts = [(s*2.71,bottom+.17,z)]
        for k in range(7):
            pts.append((s*(2.71-(2.71-depth)*sin(pi*k/12)),bottom+.17+.372*cos(pi*k/12),z))
        part('Cheek',pts,[(0,j,j+1) for j in range(1,7)],palette[0],2)
        rod((s*depth,bottom+.17,z),(s*2.79,bottom+.17,z),.014)
        rod((s*(depth+.18),bottom+.17,z),(s*2.71,bottom-.12,z),.012)
    rod((s*(depth+.025),bottom+.167,a),(s*(depth+.025),bottom+.167,b),.018)
    rod((s*(depth+.16),bottom+.15,a+.025),(s*(depth+.16),bottom+.15,b-.025),.014,'ffe1a0',5)


def sudare(s, z, w, h, base):
    """Reed roll-screen. The shader resolves the individual horizontal reeds."""
    x=s*2.49
    box(x,base+h*.5,z,.022,h,w,REED,4)
    for y, r in [(base+h,.019),(base,.042)]:
        rod((x,y,z-w*.52),(x,y,z+w*.52),r,'b48245',0,8)
    for k in [-.43,-.21,.21,.43]:
        zz=z+k*w
        box(x-s*.017,base+h*.5,zz,.008,h,.018,'4d3123')
        box(x-s*.017,base,zz,.078,.083,.021,'543827')
        if abs(k)>.4:
            rod((x,base+h,zz),(s*2.59,2.79,zz),.007,'503526',0,4)


def slips(s, z, base, tiles, h=.51, w=.142):
    box(s*2.465,base+h-.045,z,.18,.07,len(tiles)*w+.08)
    for d in [-1,1]:
        box(s*2.738,base+h-.045,z+d*len(tiles)*w*.4,.407,.044,.045)
    for i, tile in enumerate(tiles):
        zz = z+s*(i-(len(tiles)-1)/2)*w
        y = base+h*.5+rng.uniform(-.019,.018)
        box(s*2.356,y,zz,.046,h,w-.009,'c18f55')
        card(s,2.331,y,zz,w-.018,h-.011,tile)
        box(s*2.328,y+h*.433,zz,.012,.013,.013,ZINC,1)


def lamp(s,z,y,tile):
    """Bracket and cedar frame on four sides of a standing paper light."""
    x=s*2.322
    box(s*2.59,y+.365,z,.755,.051,.05)
    rod((x,y+.362,z),(x,y+.27,z),.016,GILT)
    for d in [-1,1]:
        box(x,y+.277*d,z,.239,.041,.239,'40231a')
        for t in [-1,1]:
            box(x+.099*d,y,z+.099*t,.019,.55,.019,'663924')
    box(x,y,z,.194,.527,.194,'ffd189',5)
    card(s,2.222,y,z,.18,.509,tile)
    part('Andon',[(x+i*.09,y+j*.254,z+.099) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],
         [(0,1,2,3)],'ffdfa4',8+tile)


def cabinet(s,z,width,base):
    """A raised service counter in cream render with a projecting kawara roof."""
    x=s*2.529
    box(x,base+.49,z,.37,.98,width,'442b22')
    box(s*2.337,base+.49,z,.03,.92,width-.08,'e2cc94',4)
    for k in range(8):
        box(s*2.302,base+.49,z+width*(k-3.5)/7.6,.046,.94,.034)
    for h in (.03,.957):
        box(x,base+h,z,.472 if h<.05 else .553,.079,width+.1,'56301a')
    for k in (-1,1):
        zz=z+k*width*.48
        box(s*2.315,1.22,zz,.077,2.14,.081)
        rod((s*2.315,1.963,zz),(s*2.67,2.316,zz),.034,CEDAR,0,4)
    box(s*2.489,2.268,z,.52,.066,width+.12)
    rod((s*2.482,2.214,z-width*.38),(s*2.482,2.214,z+width*.38),.016,'ffe59a',5)
    # Sectioned brass warming tray, cypress lid and nested porcelain bowls.
    box(s*2.492,1.221,z-.099,.32,.151,.364,'a87242',1)
    for k in range(5):
        box(s*2.492,1.309,z-.251+k*.076,.344,.026,.074,'cea46d')
    box(s*2.492,1.341,z-.106,.03,.04,.323,'b77c4c')
    for i in range(3):
        h=1.14+i*.041
        rod((s*2.456,h,z+.238),(s*2.456,h+.085,z+.238),.067+i*.009,'f0dfc3',0,10)
        rod((s*2.456,h+.075,z+.238),(s*2.456,h+.085,z+.238),.071+i*.009,'244456',0,10)
    # Individual overhanging, curved fired tiles catch the light down the alley.
    n=round(width/.14)
    w=(width+.18)/n
    for i in range(n):
        center=z+(i-(n-1)/2)*w
        pts=[]
        for d,h in [(2.746,2.503),(2.404,2.386),(2.202,2.347),(2.202,2.305)]:
            for k in range(5):
                pts.append((s*d,h-.034*sin(pi*k/4),center+w*(k*.25-.5)))
        part('Kawara',pts,[(k,k+1,k+6,k+5) for k in range(15) if k%5!=4],
             rng.choice(['374451','3b484d','475358']),1)
        rod((s*2.746,2.503,center-w/2),(s*2.199,2.342,center-w/2),.022,'5e6260')
    # Short split curtain and brass ferrules.
    rod((s*2.255,2.22,z-width*.54),(s*2.255,2.22,z+width*.54),.017)
    for k,t in enumerate([12,13,14]):
        card(s,2.255,2.073+rng.uniform(-.01,.01),z+s*width*(k-1)*.273,width*.267,.31,t)


def entrance(s, z, cafe):
    """Koshi sidelights and copper weather moulding on the six shop doors.
    The returns, lintel and sill sit in front of the existing shopDoor frame,
    outside its moving leaves and the painted rectangle of the tenant sign.
    """
    timber = '975b39' if cafe else '7e4229'
    metal = 'ab8858' if cafe else 'ad7341'

    def profile(name, section, a, b, tint, kind=0):
        # Sweep the open profile along the wall. Hidden backs meet the door.
        pts = [(s*x, y, z+u) for x,y in section for u in (a,b)]
        part(name, pts, [(i,i+1,i+3,i+2) for i in range(0,len(pts)-2,2)], tint, kind)

    profile('Folded copper cap', [(2.68,2.74),(2.48,2.709),(2.48,2.674),
                                    (2.513,2.669)], -1.266,1.266,metal,1)
    profile('Cypress reveal', [(2.63,2.25),(2.53,2.25),(2.55,2.213),
                                 (2.67,2.213)], -1.213,1.213,timber)
    for side in (-1,1):
        u = side*1.222
        # The brass end grain guard wraps the exposed mitre.
        box(s*2.574,2.465,z+u,.087,.441,.041,metal,1)
        for y in (.361,1.027,2.171):
            profile('Koshi rail',[(2.76,y+.03),(2.531,y+.021),(2.53,y-.033),
                                  (2.76,y-.033)],u-.308,u+.308,timber)
        for i in range(7):
            # Alternating deep stiles and shorter, recessed muntins give a
            # pronounced parallax without shading the entire display.
            lower = .38 if i%2 == 0 else 1.045
            front = 2.55 if i%2 == 0 else 2.596
            c = u+(i-3)*.087
            half = .018 if i%2 == 0 else .012
            section = [(2.709,c-half),(front,c-half),(front,c+half),(2.709,c+half)]
            pts = [(s*x,y,z+p) for x,p in section for y in (lower,2.154)]
            part('Rebated stile',pts,[(k,k+1,k+3,k+2) for k in (0,2,4)],
                 timber if i%2 == 0 else '603927')


block('01 - Drinks and grill')
awning(-1,2.49,4.405,9,['284867','2d536a','d4b486','284867'],1.76,2.102)
sudare(1,4.81,1.827,.611,1.966)
slips(1,4.78,1.468,[0,1,2,3,4,5,6,7])
cabinet(1,.983,.887,.151)
block('02 - Late service')
lamp(1,-2.591,1.837,8)
awning(1,-7.425,-5.492,7,['963623','a9371f','93261d'],2.106,1.976)
slips(-1,-8.753,1.318,[9,10,11],.626,.17)
sudare(-1,-10.64,1.634,1.03,1.521)
slips(-1,-10.68,1.66,[0,3,2,5,7,4],.495)
block('03 - Breakfast stands')
awning(-1,-15.826,-14.424,7,['234f49','efe2c5'],2.181,1.981)
lamp(1,-13.133,1.787,15)
cabinet(1,-18.183,1.157,.151)
sudare(1,-20.8,.57,.761,1.778)
block('04 - First light')
awning(-1,-23.965,-22.62,5,['9d562d','90422f'],2.112,1.955)
lamp(-1,-27.934,1.713,15)
sudare(-1,-29.216,.95,.889,1.585)
awning(1,-27.446,-24.738,11,['21403e','23514a','2f5751'],2.013,1.993)
block('05 - Shop thresholds')
for z in (-3.75, -14.42, -22.12):
    entrance(1,z,True)
for z in (-7.4, -18.95, -26.65):
    entrance(-1,z,False)

# Bake short-range contact occlusion with the roof, rack and counter in place.
bpy.context.view_layer.update()
points, faces, finishes = [], [], []
for ob in scene.objects:
    mesh = ob.data
    mesh.calc_loop_triangles()
    pigment = tuple(mesh.materials[0]['pigment'])
    n = len(points)
    faces.extend(tuple(n+j for j in f.vertices) for f in mesh.loop_triangles)
    for j,v in enumerate(mesh.vertices):
        x,y,z = v.co
        points.append(Vector((x,z,-y)))
        v = 255 if j in [2,3] else 0
        if pigment[3] == 3:
            v = 255 if j%3 == 0 else 0
        finishes.append((*pigment,255 if j in [1,2] else 0,v))
# Merge the flower pails into the same contact bake, Z sort and web draw.
# Their editable scene stays separate from the eaves and menu placards.
flowers = gzip.decompress((out/'flowers.bin').read_bytes())
tag, n, num = struct.unpack_from('<4sII', flowers)
assert tag == b'NKB1' and len(flowers)==12+12*n+6*num
start=len(points)
for x,y,z,r,g,b,t,u,v in struct.iter_unpack('<3h6B',flowers[12:12+n*12]):
    points.append(Vector((x/8000,y/8000,z/1000)))
    finishes.append((r,g,b,t,u,v))
for tri in struct.iter_unpack('<3H', flowers[12+n*12:]):
    assert max(tri)<n
    faces.append(tuple(start+i for i in tri))
assert 0 < len(points) <= 65535
# Store only referenced vertices. In particular the cotton hem has two
# independent strips sharing a seam, each using only two of its three rows.
used = sorted({j for f in faces for j in f})
index = {j:i for i,j in enumerate(used)}
points = [points[j] for j in used]
finishes = [finishes[j] for j in used]
faces = [tuple(index[j] for j in f) for f in faces]
# Preserve construction order within each metre to compress adjacent
# triangles together. Reproduce nokiba.js Float32 Z rounding at boundaries.
z32 = [struct.unpack('<f',struct.pack('<f',round(p.z*1000)/1000))[0] for p in points]
faces.sort(key=lambda f: (-ceil(sum(z32[i] for i in f)/3), min(f), f))
bvh = BVHTree.FromPolygons(points,faces,all_triangles=True)
directions = []
for k in range(22):
    h = 2*(k+.5)/22-1
    r = (1-h*h)**.5
    directions.append(Vector((r*cos(k*2.4),h,r*sin(k*2.4))))
raw = bytearray(struct.pack('<4sII',b'NKB1',len(points),len(faces)))
for p,(r,g,b,t,u,v) in zip(points,finishes):
    shade = 1
    if t < 5:
        for ray in directions:
            hit = bvh.ray_cast(p+.002*ray,ray,.32)[3]
            if hit is not None:
                shade -= .032*.127/(.127+hit)
    if t<8:
        u = 0
        if t!=3: v = 0
    # Uniform six-bit contact shade preserves the pigment hue. The slips
    # and luminous panels retain the original authored colour and UVs.
    if t<5: shade = round(shade*63)/63
    raw.extend(struct.pack('<3h6B',round(p.x*8000),round(p.y*8000),round(p.z*1000),
                          round(r*shade),round(g*shade),round(b*shade),t,u,v))
for face in faces:
    raw.extend(struct.pack('<3H',*face))
compressed = gzip.compress(raw,9,mtime=0)
(out/'nokiba.bin').write_bytes(compressed)
print('Nokiba:', len(points),'vertices',len(faces),'triangles',len(compressed),'bytes')
bpy.ops.object.camera_add(location=(-.65,-4.49,1.62))
cam = bpy.context.object
scene.camera=cam
cam.rotation_euler=(Vector((2.16,-1.67,1.28))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=40
bpy.ops.object.light_add(type='AREA',location=(1,-2.84,3.37))
bpy.context.object.data.energy=157
bpy.context.object.data.color=(1,.652,.374)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Nokiba.blend'),compress=True)
