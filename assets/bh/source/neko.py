"""A small mackerel tabby listening to the street. Sculpt in millimetres,
store a single indexed mesh in metres plus the deform zones used by neko.js.
Run with Blender --background --python neko.py -- <working-directory>.
"""
import bpy
import sys
import struct
import gzip
from pathlib import Path
from math import sin, cos, tau
from mathutils import Vector
from mathutils.bvhtree import BVHTree

out = Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
mats = {}


def mesh(name, points, polygons, zone, color):
    if color not in mats:
        material = bpy.data.materials.new(color)
        material.diffuse_color = tuple((u/255)**2.2 for u in bytes.fromhex(color))+(1,)
        mats[color] = material
    g = bpy.data.meshes.new(name)
    g.from_pydata([(x*.001, -z*.001, y*.001) for x,y,z in points], [], polygons)
    g.materials.append(mats[color])
    g.update()
    for face in g.polygons:
        face.use_smooth = zone != 0
    ob = bpy.data.objects.new(name, g)
    ob['zone'] = zone
    bpy.context.collection.objects.link(ob)


def join(n, rings):
    return [(k-n, k, k-j+(j+1)%n, k-j+(j+1)%n-n)
            for i in range(1,rings) for j in range(n) for k in [i*n+j]]


def loft(name, zone, color, rows, n=10):
    points = []
    for x,y,z,a,b in rows:
        for i in range(n):
            u = tau*i/n
            points.append((x+a*cos(u), y, z+b*sin(u)))
    faces = join(n, len(rows))
    faces.extend([tuple(range(n)), tuple(range(len(points)-1,len(points)-n-1,-1))])
    mesh(name, points, faces, zone, color)


def stave(x,y,z,a,b,c,color):
    corners = [(x+s*a/2,y+t*b/2,z+u*c/2)
               for s in (-1,1) for t in (-1,1) for u in (-1,1)]
    mesh('Hinoki', corners, [(0,1,3,2),(4,6,7,5),(0,2,6,4),(1,5,7,3),
                             (0,4,5,1),(2,3,7,6)],0,color)


# Dark grooves between scuffed hinoki slats, stopper blocks at the corners.
stave(0,-156,0,535,298,324,'4C2E24')
for j in range(5):
    stave(j*110-220,-6,0,108,12,346,['C1895D','A76645','B87F57'][j%3])
for j in range(4):
    y = -49-74*j
    color = ['AA613B','BD7853','9D4F36','9F5437'][j]
    stave(0,y,167,541,70,11,color)
    for s in (-1,1):
        stave(s*270,y,0,11,70,340,color)
for s in (-1,1):
    stave(s*242,-154,176,36,282,9,'482F30')
    for y in (-32,-267):
        stave(s*242,y,182,10,10,5,'D7BD89')


coat = 'E18D48'
bib = 'FFF1D7'
loft('Ribs / scapula / throat', 1, coat, [
    (0,5,-67,61,80),(0,25,-62,80,91),(0,71,-49,86,108),
    (0,120,-29,82,115),(0,169,-10,74,110),(0,209,14,70,92),
    (0,236,28,67,82),(0,257,38,64,75),(0,279,51,53,58),
    (0,294,57,49,51),(0,322,63,43,41)
], 14)
loft('Crown / cheeks / chin', 2, coat, [
    (0,270,90,26,31),(0,278,85,43,43),(0,292,78,63,55),
    (0,308,74,70,58),(0,326,75,67,58),(0,341,73,61,56),
    (0,357,71,52,45),(0,367,68,36,31),(0,371,68,16,16)
], 16)
for s in (-1,1):
    def side(name,zone,color,rows,n=10):
        loft(name,zone,color,[(x*s,y,z,a,b) for x,y,z,a,b in rows],n)
    side('Hind foot',1,coat,[
        (69,1,-40,18,49),(69,17,-43,21,57),(64,34,-53,14,39)
    ], 7)
    side('Folded haunch',1,coat,[
        (52,10,-74,25,52),(55,29,-61,40,73),(59,63,-39,43,76),
        (60,100,-32,41,67),(57,137,-28,32,51),(50,156,-25,18,21)
    ])
    side('Foreleg',1,coat,[
        (27,12,92,16,17),(27,53,87,17,18),(30,121,71,20,24),
        (39,159,48,24,39),(41,202,39,29,41),(37,231,39,19,29)
    ], 9)
    side('Mitten',1,bib,[
        (28,1,105,20,30),(28,10,106,22,31),(28,22,102,18,23),
        (27,28,95,15,14)
    ], 8)
    side('Ear',3,coat,[
        (40,334,64,26,24),(45,347,64,23,21),
        (53,362,62,17,14),(60,385,60,8,9),(64,398,60,2,3)
    ], 8)
    mesh('Inner pinna',[(s*x,y,z) for x,y,z in
        [(30,348,82),(60,344,82),(62,389,68),(47,360,82)]],
        [(0,1,3),(0,3,2),(3,1,2)],3,'9D4C40')
    side('Muzzle',2,bib,[
        (10,276,123,11,12),(11,284,128,18,17),
        (12,295,129,16,18),(9,302,124,10,15)
    ],8)
    # Almond-shaped lash line, light-catching iris, pupil and glint.
    for k,(width,h,d,tint) in enumerate([
        (12.8,9.7,0,'2A1813'),(11.5,7.7,1.4,'DBC964'),(4.9,7.9,2.7,'100C0B'),
        (1.75,2.2,3.2,'FFFFED')
    ]):
        pts=[]
        for u in range(11):
            a = u*tau/10
            x = width*cos(a) if u<10 else 0
            y = h*sin(a) if u<10 else 0
            pts.append((s*(26+x)-3*(k==3),320+y+.18*x+3*(k==3),
                        129-.39*x+d+(.8 if u==10 else 0)))
        mesh('Eye',pts,[(10,j,(j+1)%10) for j in range(10)],4,tint)
    for i in range(3):
        mesh('Whiskers',[(s*x,y,z) for x,y,z in
             [(18,288+i*3,145),(18,289+i*3,146),(78+5*i,272+i*14,163)]],
             [(0,1,2)],2,'E6CCAA')

mesh('Nose', [(-9,301,147),(9,301,147),(0,292,149),(0,298,151),(0,301,140)],
     [(0,2,3),(2,1,3),(3,1,0),(1,2,4),(4,2,0)],2,'60322E')
# Tail hangs in front of the slats so only its distal half can swing free.
tail=[(0,50,-136,17),(-71,39,-139,21),(-111,28,-95,21),
      (-121,22,-31,21),(-117,22,44,20),(-101,22,101,21),
      (-99,22,142,20),(-98,18,174,20),(-100,5,193,20),
      (-104,-22,201,20),(-112,-62,205,18),(-123,-112,207,17),
      (-141,-151,210,17),(-162,-177,213,16),(-182,-181,214,15),
      (-195,-177,216,11),(-199,-174,217,5)]
rings=[]
axis=Vector((0,1,0))
for i,(*p,r) in enumerate(tail):
    t = (Vector(tail[min(i+1,len(tail)-1)][:3])-Vector(tail[max(0,i-1)][:3])).normalized()
    axis=(axis-axis.dot(t)*t).normalized()
    ortho=axis.cross(t)
    rings += [Vector(p)+r*(cos(j*tau/8)*axis+sin(j*tau/8)*ortho) for j in range(8)]
mesh('Tail',rings,join(8,len(tail)),5,coat)

# Ambient occlusion and the skinning groups travel with the quantized mesh.
bpy.context.view_layer.update()
vertices,triangles,normals,groups=[],[],[],[]
for obj in bpy.context.scene.objects:
    g = obj.data
    g.calc_loop_triangles()
    base=len(vertices)
    triangles += [tuple(base+i for i in f.vertices) for f in g.loop_triangles]
    for pt in g.vertices:
        x,y,z=pt.co
        a,b,c=pt.normal
        vertices.append(Vector((x,z,-y)))
        normals.append(Vector((a,c,-b)).normalized())
        groups.append((obj['zone'],bytes.fromhex(g.materials[0].name)))
tree=BVHTree.FromPolygons(vertices, triangles, all_triangles=True)
data=bytearray(struct.pack('<4sHH',b'CAT1',len(vertices),len(triangles)))
for v,n,(zone,col) in zip(vertices,normals,groups):
    u=n.orthogonal().normalized()
    w=n.cross(u)
    ao=1.
    if zone not in (0,4):
        for j in range(20):
            f=(j+.5)/20
            d=(cos(2.4*j)*u + sin(2.4*j)*w) * f**.5 + n*(1-f)**.5
            hit=tree.ray_cast(v+n*.00054, d, .091)[3]
            if hit is not None:
                ao-=.042/(1+hit*32)
    data+=struct.pack('<3h3b5B',*(round(x*60000) for x in v),
                      *(round(x*127) for x in n),zone,*col,round(255*max(.27,ao)))
for face in triangles:
    data.extend(struct.pack('<3H',*face))
payload=gzip.compress(data,9,mtime=0)
(out/'neko.bin').write_bytes(payload)
print('Neko',len(vertices),len(triangles),len(payload))
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Neko.blend'),compress=True)
