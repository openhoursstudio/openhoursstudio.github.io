"""One commuter under a scarlet umbrella. Blender edit source in mm,
Y up, walking down -Z. Rigid/deform tags drive the compact web gait.
blender -b --factory-startup --python amagasa.py -- <output-directory>
"""
import bpy
import sys
import struct
import gzip
from math import cos, sin, tau
from pathlib import Path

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
        face.use_smooth = True
    ob = bpy.data.objects.new(name, g)
    ob['zone'] = zone
    bpy.context.collection.objects.link(ob)


def loft(name, zone, color, rows, n=6, panel=False):
    pts = []
    faces = []
    for i,(x,y,z,a,b) in enumerate(rows):
        for j in range(n):
            u = tau*j/n
            # Cover pulled taut at the ribs. Shallow pleats along the trunk.
            hem = 1.
            rise = 0.
            if panel and j%2:
                rise = 6. if i == 0 else 2.
                hem = .968 if i==0 else .989
            if zone==1 and j%2:
                hem = 1.07 if i<2 else .99
                rise = 11.*sin(u*4.) if not i else 0.
            pts.append((x+hem*a*cos(u), y+rise, z+hem*b*sin(u)))
            if i:
                k,l=i*n+j,i*n+(j+1)%n
                faces.append((k-n,k,l,l-n))
    if not panel:
        faces.extend([tuple(range(n)),tuple(range(len(pts)-1,len(pts)-n-1,-1))])
    mesh(name, pts, faces, zone, color)


def block(name,zone,color,x,y,z,a,b,c):
    corners = [(x+s*a/2,y+t*b/2,z+u*c/2)
               for s in (-1,1) for t in (-1,1) for u in (-1,1)]
    mesh(name, corners, [(0,1,3,2),(4,6,7,5),(0,2,6,4),(1,5,7,3),
                         (0,4,5,1),(2,3,7,6)],zone,color)


wool='364350'
leather='854631'
skin='AD7554'
loft('Herringbone overcoat',1,wool,[
    (0,531,20,230,177),(0,596,12,226,169),(0,882,0,178,135),
    (0,1030,-15,157,113),(0,1218,-40,176,132),(0,1351,-57,190,106),
    (0,1378,-61,170,89),(0,1413,-69,99,80)
],12)
loft('Half belt',1,'252936',[(0,1010,-15,167,123),(0,1052,-15,167,122)],10)
loft('Storm flap',1,'42505F',[(0,1230,-33,184,143),(0,1369,-60,209,119),
                             (0,1410,-69,111,86)],10)
loft('Scarf',1,'903B34',[(0,1374,-81,108,111),(0,1426,-83,142,133),
                        (0,1487,-78,109,110),(0,1494,-88,89,98)],8)
loft('Head',1,skin,[(0,1451,-101,52,85),(0,1510,-113,82,102),
                    (0,1593,-119,82,97),(0,1634,-106,70,78)],7)
loft('Rain dark hair',1,'241E20',[(0,1470,-69,80,92),(0,1560,-91,100,119),
                                  (0,1620,-92,96,122),(0,1672,-89,73,98),
                                  (0,1694,-92,30,34)],9)

for side in [-1,1]:
    x=80*side
    loft('Trouser crease',2,'292F39',[(x,91,0,59,75),(x,132,12,63,76),
                                      (x,199,0,58,69),(x,449,-30,64,72),
                                      (x,624,-13,73,79),(x,846,0,85,97)])
    loft('Boot',2,'281F20',[(x,2,-51,60,145),(x,28,-51,62,147),
                            (x,59,-54,58,139),(x,101,5,48,69)],7)

loft('Free sleeve',3,wool,[(-246,827,-10,52,62),(-251,891,-19,62,73),
                          (-251,1108,47,65,80),(-217,1320,-41,69,90),
                          (-181,1364,-47,53,65)])
loft('Free hand',3,skin,[(-245,715,-48,23,28),(-251,765,-32,29,48),
                         (-245,842,-19,37,35)],5)
loft('Umbrella sleeve',1,wool,[(240,1010,-75,49,63),(233,1086,-81,75,123),
                               (214,1262,-53,70,89),(177,1367,-53,57,69)])
loft('Raised cuff',1,wool,[(235,1035,-98,46,70),(215,1124,-165,62,100),
                           (179,1199,-241,49,66)])
loft('Grip',1,skin,[(173,1182,-241,47,45),(161,1238,-240,51,52),
                    (154,1271,-245,30,40)])
# City satchel and cross-body strap.
mesh('Shoulder strap',[(x+u,y,z) for x,y,z in
     [(-179,1388,10),(-136,1311,77),(-66,1222,119),
      (43,1092,106),(171,943,143),(201,908,135)] for u in (-18,18)],
     [(i,i+1,i+3,i+2) for i in range(0,10,2)],1,'552A1A')
block('Satchel',4,'633826',169,862,123,237,192,81)
block('Flap',4,leather,169,901,166,242,116,17)
block('Brass clasp',4,'D8994F',169,847,178,32,26,7)
for x in (90,248):
    block('Satchel tape',4,'522C20',x,860,177,16,181,6)
    block('Fastener',4,'C19058',x,846,181,23,9,4)
# A 16-panel kasa. The projected centre of its shaft runs through the fist.
loft('Shaft',5,'9A724F',[(179,1128,-250,11,11),(31,1964,-121,11,11)],5)
loft('Washi',6,'EA2E21',[(38,1726,-118,576,576),(34,1799,-118,516,516),
                         (30,1880,-118,374,374),(29,1946,-118,147,147),
                         (28,1963,-118,9,9)],32,True)
loft('Ferrule',5,'332A27',[(28,1956,-118,60,60),(27,1971,-118,29,29),
                          (21,2012,-118,8,8)],8)

bpy.context.view_layer.update()
vertices,triangles=[],[]
for obj in bpy.context.scene.objects:
    g = obj.data
    g.calc_loop_triangles()
    base=len(vertices)
    triangles += [tuple(base+i for i in f.vertices) for f in g.loop_triangles]
    for pt in g.vertices:
        x,y,z=pt.co
        a,b,c=pt.normal
        vertices.append(struct.pack('<3h3b4B',
            *(round(p*12000) for p in (x,z,-y)),
            *(round(p*127) for p in (a,c,-b)),
            obj['zone'], *bytes.fromhex(g.materials[0].name)))
data=struct.pack('<4sHH',b'KSA1',len(vertices),len(triangles))+b''.join(vertices)
payload=gzip.compress(data+b''.join(struct.pack('<3H',*f) for f in triangles),9,mtime=0)
(out/'amagasa.bin').write_bytes(payload)
print('Commuter',len(vertices),len(triangles),len(payload))
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Amagasa.blend'),compress=True)
