"""Directional diffuse transport with a second bounce from the actual Yokocho mesh, sampled in metres, Y up.
Blender 5.3. Run street-study.cjs first in the same scratch directory.
RGB is square-root encoded scene radiance. A is upward sky visibility.
The second layer holds incident direction and short-range visibility.
"""
from pathlib import Path
import math, gzip, struct, json, sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent))
import kumiko

out = Path(sys.argv[sys.argv.index('--')+1])
points, faces, surfaces = [], [], []
windows = [(1.,.34,.104),(.88,.4,.19),(.17,.55,.72),(1.,.26,.081)]
signs = [(1.,.092,.014),(1.,.49,.106),(1.,.048,.013),(1.,.218,.014),
         (.008,.84,1.),(1.,.112,.008),(1.,.058,.01),(1.,.046,.003),
         (.76,.34,.21),(.42,.3,.19),(.61,.044,.019),(.77,.38,.12),
         (.54,.3,.09),(.88,.54,.175),(.32,.53,.52),(.74,.18,.063)]
for xyz, col, kind, uv, indices in json.loads((out/'town.json').read_text()):
    base = len(points)
    points.extend(zip(*[iter(xyz)]*3))
    for a,b,c in zip(*[iter(indices)]*3):
        faces.append((a+base,b+base,c+base))
        k, color = int(kind[a]), Vector(col[3*a:3*a+3])
        emitted = Vector()
        if k == 1: # position of the window in the 2x2 atlas
            emitted = .39 * Vector(windows[int(2*uv[a*2])+2*int(2*uv[a*2+1])])
        if k == 2:
            emitted = 2.8 * Vector(signs[int(16*uv[2*a])])
        if k in (9,10):
            emitted = Vector((.17,.091,.045))
        if k in (3,7):
            emitted = color * 1.8
        if k in (5,6):
            color = Vector((.21,.06,.035))
        surfaces.append((color,emitted))
base = len(points)
raw = kumiko.unpack((Path(__file__).resolve().parents[1]/'roji.bin').read_bytes())
count,tris = struct.unpack_from('<II',raw)
tints=[]
for x,y,z,r,g,b in struct.iter_unpack('<3h3x3Bx',raw[8:8+13*count]):
    points.append((x/8000,y/5000,z/960))
    tints.append(Vector(((r/255)**2,(g/255)**2,(b/255)**2)))
for a,b,c in struct.iter_unpack('<3H',raw[8+13*count:]):
    faces.append((base+a,base+b,base+c))
    surfaces.append((tints[a],Vector()))
# Bake the same architecture as the upper floor and eaves shaders, in metres.
# Include static occlusion and light emitted by paper shades and window panes.
def surface(indices, color, glow):
    faces.append(indices)
    surfaces.append((color,glow))

def tint(rgb):
    return Vector([(c/255)**2 for c in rgb])

root = Path(__file__).resolve().parents[1]
data = gzip.decompress((root/'uwakai.bin').read_bytes())
assert data[:4] == b'UWK1'
cursor = 4
for _ in range(20):
    _,quads = struct.unpack_from('<hH',data,cursor)
    cursor += 4
    for _ in range(quads):
        color = tint(data[cursor:cursor+3])
        kind = data[cursor+3]
        glow = color*(.46 if kind in (6,9,10) else 0.)
        first = len(points)
        for x,y,z in struct.iter_unpack('<3h',data[cursor+4:cursor+28]):
            points.append((x/8000,y/4000,z/960))
        for a,b,c in ((0,1,2),(0,2,3)):
            surface((first+a,first+b,first+c),color,glow)
        cursor += 28
assert cursor == len(data)
data = gzip.decompress((root/'nokiba.bin').read_bytes())
magic,count,tris = struct.unpack_from('<4sII',data)
assert magic == b'NKB1' and len(data)==12+count*12+tris*6
base = len(points)
colors=[]
for x,y,z,r,g,b,k in struct.iter_unpack('<3h4B2x',data[12:12+count*12]):
    points.append((x/8000,y/8000,z/1000))
    color=tint((r,g,b))
    glow=Vector((1.01,.53,.14)) if k in (5,16,23) else Vector()
    colors.append((color,glow))
for a,b,c in struct.iter_unpack('<3H',data[12+count*12:]):
    surface((base+a,base+b,base+c),*colors[a])
base = len(points)
points.extend([(-4,0,-34),(-4,0,13),(4,0,13),(4,0,-34)])
faces.extend([(base,base+1,base+2),(base,base+2,base+3)])
surfaces.extend([(Vector((.075,.079,.089)),Vector())]*2)
tree = BVHTree.FromPolygons(points,faces,all_triangles=True)
lights = [(Vector((x,3.515,z)),Vector((.36,3.42,4.55))) for x,z in
          ((1.24,2.3),(-1.28,-7.3),(1.24,-14),(-1.22,-21.4))]
lights.append((Vector((1.33,1.87,-5)),Vector((2.44,.39,.082))))
lights.append((Vector((-1.79,1.48,2.86)),Vector((.76,2.22,3.5))))
for s in (-1,1):
    for i in range(12):
        if s==1 and i in (4,5): continue
        lights.append((Vector((s*1.98,2.31+.12*math.cos(i),8-2.7*i+s*.44)),
                       Vector((1.48,.308,.085))))
# Cache diffuse lighting in small surface patches, reusing visibility samples.
cache={}
nearby = {z:[(p,c) for p,c in lights if abs(z-p.z)<4.4] for z in range(-36,16)}
def reflected(p,n,idx):
    base,emission = surfaces[idx]
    if emission.length_squared: return emission
    key=(idx,round(p.x*6),round(p.y*6),round(p.z*6))
    if key in cache: return cache[key]
    irradiance = Vector((.033,.067,.088))
    for light,color in nearby.get(round(p.z),[]):
        delta = light - p
        d = delta.length
        if d<.001: continue
        delta /= d
        falloff = n.dot(delta)/(.35+d*d)
        if falloff>.012 and tree.ray_cast(p+.005*n, delta,max(.001,d-.065))[0] is None:
            irradiance += color*falloff
    cache[key]=Vector([base[k]*irradiance[k] for k in range(3)])
    return cache[key]

# A paired cosine-weighted ray transports indirect light back from a
# second surface. The receiving patch is diffuse, so the cosine and PDF
# cancel. Keep this result out of the direct cache to prevent recursion.
from random import Random
rng = Random(9508)
def gather(pt, n, idx):
    base, emitted = surfaces[idx]
    if emitted.length_squared: return emitted, 0.
    direct = reflected(pt, n, idx)
    # Normalising n plus a uniform sphere sample gives a cosine hemisphere.
    y = 2*rng.random()-1
    a = 2*math.pi*rng.random()
    r = math.sqrt(1-y*y)
    ray = n + Vector((r*math.cos(a), y, r*math.sin(a)))
    ray.normalize()
    q, axis, j, _ = tree.ray_cast(pt+.003*n, ray, 7.)
    if q is None or axis.dot(ray)>=0: return direct, 0.
    secondary = reflected(q, axis, j)
    diffuse = Vector([secondary[k]*min(.82,base[k]) for k in range(3)])
    return direct + diffuse, sum(diffuse)

# Both layers share exactly the same grid. Use 3D hardware interpolation
# for each half of the texture. The sky and moment travel with each probe.
count = 192
rays = []
for i in range(count):
    y = 2*(i+.5)/count-1
    r = math.sqrt(1-y*y)
    rays.append(Vector((r*math.cos(2.39996323*i),y,r*math.sin(2.39996323*i))))
luma = Vector((.28,.56,.16))
data, incident = bytearray(), bytearray()
total = extra = 0.
for z in range(97):
    for y in range(9):
        for x in range(13):
            p = Vector(((x-6)*.46,.17+y*.56,-32+z*.45))
            energy, moment = Vector(), Vector()
            sky = blocked = 0.
            for d in rays:
                pt, n, i, h = tree.ray_cast(p,d,8.)
                if pt is None:
                    sky += max(0.,d.y)
                    continue
                blocked += max(0.,1-h/1.24)**2
                if n.dot(d) >= 0: continue
                e, transport = gather(pt,n,i)
                energy += e
                moment += d * e.dot(luma)
                extra += transport
            total += sum(energy)
            moment /= max(energy.dot(luma), .0025*count)
            data.extend(min(255,round(356*math.sqrt(c/count))) for c in energy)
            data.append(min(255,round(sky*1020/count)))
            # Five significant bits per direction are sufficient after
            # trilinear reconstruction. Store zero exactly at byte 128.
            incident.extend(max(0,min(255,128+round(c*16)*8)) for c in moment)
            incident.append(255-min(255,round(31*blocked/count)*8))
    if z%16==0: print("slice",z,"of 97",flush=True)
print(len(faces),"faces",len(cache),"surfels","secondary fraction",extra/total)
assert 0 < extra < total and len(data)==len(incident)==13*9*97*4
for k in range(4):
    ch=sorted(data[k::4])
    print("distribution",k,[ch[int(q*len(ch))] for q in (0,.05,.25,.5,.75,.95,.999)])
(out/'spill.bin').write_bytes(gzip.compress(data+incident,9,mtime=0))
