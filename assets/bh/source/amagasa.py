"""One commuter under a scarlet umbrella. Blender edit source in mm,
Y up, authored facing -Z, rotated in the shader to approach along +Z. Rigid/deform tags drive the compact web gait.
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
            if name=='Herringbone overcoat' and j%2:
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



wool='657C89'
leather='854631'
skin='DA9777'
carmine='A52B23'
hair='2F2224'


def ribbon(name, zone, color, nodes):
    """A folded strip for trim, hair wisps and umbrella spokes."""
    pts=[]
    quads=[]
    for i, (x,y,z,a,b,c) in enumerate(nodes):
        pts.extend([(x-a,y-b,z-c),(x+a,y+b,z+c)])
        if i:
            k=2*i
            quads.append((k-2,k-1,k+1,k))
    mesh(name, pts, quads, zone, color)


loft('Herringbone overcoat',1,wool,[
    (0,534,20,220,175),(0,553,20,220,175),(0,596,12,217,166),
    (0,882,0,177,135),(0,1030,-15,155,117),(0,1218,-40,177,135),
    (0,1351,-52,190,107),(0,1378,-61,170,89),(0,1413,-69,99,80)
],14)
loft('Half belt',1,'3F5565',[(0,1005,-15,160,125),(0,1045,-15,162,123)],10)
loft('Storm flap',1,'5D7480',[(0,1220,-37,180,143),(0,1360,-55,193,121),
                             (0,1408,-69,109,88)],12)
for s in (-1,1):
    ribbon('Peak lapel',1,'779298',[(s*123,1374,-142,s*31,0,21),
            (s*83,1300,-175,s*62,18,20),(s*14,1141,-168,s*10,0,3)])
    ribbon('Storm pocket',1,'4F6472',[(s*150,918,-80,18*s,0,16),
                                      (s*93,817,-126,16*s,0,13)])
    for i,z in enumerate((-176,-145,-145,-146,-153)):
        block('Horn button',1,'382626',s*43,1156-114*i,z,16,16,8)
loft('Scarf',1,carmine,[(0,1345,-83,88,120),(0,1403,-79,144,137),
                        (0,1441,-78,117,116),(0,1470,-72,90,98)],12)
loft('Folded collar',1,'C4341E',[(-10,1374,-88,120,130),(1,1405,-89,141,140),(8,1424,-85,133,134),
                        (-5,1430,-77,114,109)],16)
loft('Scarf end',11,carmine,[(-86,1020,-193,48,10),(-77,1104,-199,47,14),(-68,1160,-214,51,19),
                              (-78,1217,-212,52,20),(-87,1265,-210,58,19),(-68,1341,-208,52,20),(-39,1396,-197,49,20)],10)
for h in (1045,1063):
    ribbon('Scarf border',11,'DF8953',[(-125,h,-201,0,3,0),(-109,h,-207,0,3,0),
                                      (-82,h,-211,0,3,0),(-57,h,-208,0,3,0),
                                      (-42,h,-203,0,3,0)])

# Ten radial samples face the camera. Use separate brows, lashes,
# a small nose bridge and a faint smile to read in the reflected shop light.
loft('Neck',7,skin,[(0,1398,-82,55,68),(0,1528,-85,54,72)])
loft('Head',7,skin,[(0,1441,-153,22,33),(0,1451,-138,39,60),(0,1463,-130,53,70),
                    (0,1473,-127,58,76),
                    (0,1492,-117,68,87),(0,1513,-117,75,89),(0,1529,-112,79,94),
                    (0,1543,-107,81,95),(0,1550,-107,81,95),(0,1574,-107,81,98),
                    (0,1623,-101,78,94),(0,1662,-89,55,65),
                    (0,1677,-93,25,36)],20)
loft('Nose',7,'D89577',[(0,1508,-203,7,7),(0,1514,-207,13,11),(0,1522,-211,11,13),
                       (0,1531,-205,9,12),(0,1557,-198,6,8)],10)
for s in (-1,1):
    loft('Ear',7,'CC7D5E',[(s*75,1490,-111,7,10),(s*80,1522,-120,14,19),
                            (s*78,1548,-109,8,12)],7)
    loft('Earring',7,'FFC475',[(s*83,1470,-117,3,3),(s*83,1477,-117,7,8),
                                (s*83,1495,-117,3,3)],6)
    ribbon('Eyebrow',7,'4B2B26',[(s*11,1570,-205,0,2,0),(s*36,1576,-197,0,4,0),
                                  (s*55,1572,-182,0,1,0)])
    loft('Sclera',12,'EFD6B7',[(s*32,1540,-197,6,1),(s*32,1545,-196,15,5),
                              (s*32,1549,-197,8,3)],8)
    ribbon('Eyelid',12,'321C1D',[(s*18,1544,-204,0,1,0),(s*33,1549,-198,0,3,0),
                                (s*51,1547,-186,0,1,0)])
    loft('Iris',12,'371F1F',[(s*32,1540,-199,3,3),(s*32,1544,-199,5,5),(s*32,1549,-199,4,4)],7)
    block('Eye glint',12,'FCDEAB',s*32-2,1546,-204,2,2,2)
    loft('Nostril',7,'824832',[(s*8,1511,-215,2,2),(s*8,1514,-215,3,3)],5)
ribbon('Smile',7,'83332B',[(-22,1493,-203,0,1,0),(-8,1487,-207,0,4,0),
                            (8,1487,-207,0,4,0),(22,1493,-203,0,1,0)])
ribbon('Lower lip',13,'BB6359',[(-21,1492,-203,0,1,0),(-7,1482,-207,0,2,0),
                            (7,1482,-207,0,2,0),(21,1492,-203,0,1,0)])
for s in (-1,1):
    for i in range(4):
        ribbon('Strays',7,'50312B',[(s*(79+i*2),1487+i*5,-148,1,0,0),
             (s*(81+i),1545,-147,3,0,2),(s*(53+i*4),1609,-183+i,4,0,1),
             (s*(32+i),1641,-194+i,2,0,2)])
loft('Swept hair',7,hair,[(0,1454,-21,51,52),(0,1538,-55,88,83),
                          (0,1605,-77,96,127),(0,1644,-88,84,118),
                          (0,1682,-83,53,82),(0,1691,-78,29,40)],14)
loft('Chignon',7,'39262A',[(0,1492,32,17,35),(0,1526,47,56,53),
                            (0,1579,38,48,60),(0,1594,34,25,27)],9)
for s in (-1,1):
    loft('Swept fringe',7,hair,[(79*s,1510,-136,3,6),(74*s,1584,-151,14,28),
                           (47*s-10,1619,-171,38,32),
                           (-7,1659,-137,49,43)],11)
    ribbon('Sideburn',7,'362127',[(82*s,1461,-140,1,0,0),(76*s,1530,-150,5,0,-7),
                        (61*s,1583,-180,12,0,9),(21*s,1631,-198,17,0,7)])
for i in range(4):
    ribbon('Forelock',7,'442828',[(-67+i*21,1560+(i%2)*24,-185-7*i,1,0,0),
                   (-49+i*15,1594,-201-i*2,9,0,-4),(-13,1638,-199,10,0,0)])

for side in [-1,1]:
    x=80*side
    loft('Trouser crease',2,'292F39',[(x,91,0,59,75),(x,132,12,63,76),
                                      (x,199,0,58,69),(x,449,-30,64,72),
                                      (x,624,-13,73,79),(x,846,0,85,97)])
    loft('Boot',2,'281F20',[(x,2,-51,60,145),(x,28,-51,62,147),
                            (x,59,-54,58,139),(x,101,5,48,69)],7)
    loft('Sole',2,'1E191F',[(x,2,-54,63,151),(x,17,-54,63,151)],8)
    loft('Rolled cuff',2,'3E4553',[(x,114,5,67,83),(x,153,8,67,82)],7)

# Moving elbow seam is hidden by the turned-up folds in the overcoat.
loft('Free upper sleeve',3,wool,[(-253,1025,8,49,57),(-253,1075,8,69,78),
                  (-232,1207,-17,74,80),(-220,1285,-39,74,89),(-209,1336,-43,69,81),
                  (-187,1367,-53,52,61),(-171,1371,-63,37,39)],11)
loft('Free elbow',8,wool,[(-249,832,-59,50,54),(-251,964,-22,61,64),(-252,998,-12,68,74),
                 (-255,1037,1,65,67),(-253,1075,8,71,75),(-250,1128,6,45,53)],9)
loft('Cuff belt',8,'43535E',[(-249,843,-55,57,57),(-248,867,-50,55,61)],9)
loft('Wrist',8,skin,[(-249,805,-68,31,21),(-249,850,-56,33,29)],7)
loft('Palm',9,skin,[(-249,742,-74,33,16),(-249,764,-72,39,19),
                    (-249,811,-65,32,20),(-249,819,-64,26,16)],8)
for j in range(4):
    x=-249+17*(j-1.5)
    y=(691,676,671,680)[j]
    loft('Finger',9,'E29B7A',[(x*1.46+115,y,-75,5,5),(x*1.39+97,y+8,-78,7,8),
                               (x*1.27+67,y+28,-81,8,9),
                               (x,751,-76,9,10)],6)
loft('Thumb',9,'DD9273',[(-181,723,-99,6,8),(-193,744,-96,10,12),
                           (-221,784,-74,16,16)],6)
loft('Umbrella sleeve',1,wool,[(240,1010,-75,49,63),(233,1086,-81,75,123),
                               (214,1262,-53,70,89),(209,1323,-55,67,80),
                               (181,1367,-53,52,67),(164,1371,-62,38,43)],10)
loft('Raised cuff',1,wool,[(235,1035,-98,46,70),(215,1124,-165,62,100),
                           (179,1199,-241,49,66)],9)
loft('Grip',1,skin,[(173,1182,-241,47,45),(161,1238,-240,51,52),
                    (154,1271,-245,30,40)],9)
loft('Leather strap on cuff',1,'30465A',[(187,1164,-218,59,80),(179,1193,-240,54,72)],9)
for j in range(4):
    y=1200+17*j
    x=164-(j-2)*4
    loft('Curled fingers',1,'D89170',[(x,y,-279,30,9),(x,y+7,-279,38,15),
                                      (x,y+15,-279,35,9)],7)
loft('Grip thumb',1,'E39C78',[(169,1220,-290,8,6),(195,1242,-281,13,13),
                          (193,1256,-259,13,11)],6)
# City satchel and cross-body strap.
mesh('Shoulder strap',[(x+u,y,z) for x,y,z in
     [(-179,1368,10),(-136,1311,77),(-66,1222,119),
      (43,1092,106),(171,943,143),(201,908,135)] for u in (-18,18)],
     [(i,i+1,i+3,i+2) for i in range(0,10,2)],1,'552A1A')
block('Satchel',4,'633826',169,862,123,237,192,81)
block('Flap',4,leather,169,901,166,242,116,17)
block('Brass clasp',4,'D8994F',169,847,178,32,26,7)
for x in (90,248):
    block('Satchel tape',4,'522C20',x,860,177,16,181,6)
    block('Fastener',4,'C19058',x,846,181,23,9,4)

ribbon('Strap on front',1,'512E21',[(-169,1369,-115,15,0,18),
                                   (-72,1231,-181,17,0,-3),
                                   (1,1167,-182,17,0,0),
                                   (60,1098,-156,19,0,9),
                                   (141,958,-107,16,0,22),
                                   (202,904,105,7,0,20)])
# A 16-panel kasa. The projected centre of its shaft runs through the fist.
loft('Shaft',5,'9A724F',[(179,1128,-250,11,11),(31,1964,-121,11,11)],5)
loft('Washi',6,'EA2E21',[(38,1726,-118,576,576),(34,1799,-118,516,516),
                         (30,1880,-118,374,374),(29,1946,-118,147,147),
                         (28,1963,-118,9,9)],32,True)
loft('Ferrule',5,'332A27',[(28,1956,-118,60,60),(27,1971,-118,29,29),
                          (21,2012,-118,8,8)],8)


loft('Runner',5,'C49760',[(68,1715,-152,18,18),(61,1754,-150,23,25)],8)
loft('Rosewood grip',5,'572F22',[(188,1111,-268,16,16),(163,1255,-236,18,18)],7)
# Lacquered spokes. Barely separated from the washi so their gold edge
# survives a grazing angle on the underside as the passer raises the frame.
for i in range(16):
    a=tau*i/16
    x,z=cos(a),sin(a)
    ribbon('Umbrella rib',5,'642A1A',[(o+r*x,y,-118+r*z,4*z,0,-4*x)
                for o,y,r in [(38,1718,581),(34,1791,516),(30,1873,374),
                              (29,1939,147),(28,1952,10)]])
    ribbon('Stretcher',5,'AF7441',[(64,1746,-150,5*z,0,-5*x),
                    (30+374*x,1874,-118+374*z,4*z,0,-4*x)])
    loft('Tip',5,'E5B169',[(38+579*x,1704,-118+579*z,4,4),
                              (38+573*x,1729,-118+573*z,6,6)],4)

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
