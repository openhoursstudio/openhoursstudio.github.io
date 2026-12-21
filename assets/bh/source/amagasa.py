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

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.dont_write_bytecode = True
import acting
import complexion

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
    return ob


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


# Smooth wool. Oblique tension creases appear at the elbows and the
# waist belt. The lower half still follows the planted foot on each side.
def textile(name,zone,color,rows,n,fold):
    pts=[]
    faces=[]
    for i,(x,y,z,a,b) in enumerate(rows):
        for j in range(n):
            u=tau*j/n
            r,h=fold(i,u)
            pts.append((x+(a+r)*cos(u),y+h,z+(b+r)*sin(u)))
            if i:
                k,l=i*n+j,i*n+(j+1)%n
                faces.append((k-n,k,l,l-n))
    faces.extend([tuple(range(n)),tuple(range(len(pts)-1,len(pts)-n-1,-1))])
    mesh(name,pts,faces,zone,color)


def shaft(name,zone,color,rows,n=7):
    # Transport the cross section over the curve without sudden twists.
    from mathutils import Vector
    pts=[]
    faces=[]
    axis=None
    for i,(x,y,z,r) in enumerate(rows):
        end=Vector(rows[min(i+1,len(rows)-1)][:3])
        d=(end-Vector(rows[max(0,i-1)][:3])).normalized()
        axis=d.orthogonal().normalized() if axis is None else (axis-d*axis.dot(d)).normalized()
        side=axis.cross(d)
        for j in range(n):
            t=tau*j/n
            pts.append(Vector((x,y,z))+r*(axis*cos(t)+side*sin(t)))
            if i:
                k,l=i*n+j,i*n+(j+1)%n
                faces.append((k-n,k,l,l-n))
    faces.extend([tuple(range(n)),tuple(range(len(pts)-1,len(pts)-n-1,-1))])
    mesh(name,pts,faces,zone,color)


def drape(i,t):
    crease=sin(6*t+.1*i)+.55*sin(9*t-.14*i)
    amount=6 if i<5 else 3.3 if i<10 else 1.85
    return (amount*crease, .86*amount*sin(t*3.+.12*i)+1.7*cos(t*7+.43*i))


textile('Herringbone overcoat',1,wool,[
    (0,534,20,224,179),(0,553,20,223,178),(0,600,12,217,170),
    (0,738,3,198,153),(0,882,0,177,135),(0,977,-13,166,129),
    (0,1011,-14,158,119),(0,1040,-17,157,119),(0,1065,-19,167,127),
    (0,1144,-30,170,133),(0,1218,-40,177,135),(0,1304,-51,190,114),
    (0,1353,-52,189,106),(0,1386,-64,151,89),(0,1413,-69,99,80)
],18,drape)
loft('Half belt',1,'3F5565',[(0,1003,-15,165,129),(0,1007,-15,167,131),
                             (0,1045,-15,165,131),(0,1049,-15,162,128)],18)
textile('Storm flap',1,'5D7480',[(0,1214,-37,183,147),(0,1222,-37,184,147),
    (0,1290,-51,197,138),(0,1357,-55,202,126),(0,1385,-63,157,106),
    (0,1402,-69,115,89)],16,lambda i,t:(1.6*sin(7*t+i),7*sin(t-.3*i)+3*cos(4*t)))
for s in (-1,1):
    ribbon('Peak lapel',1,'75919D',[(s*125,1395,-147,s*32,0,18),
            (s*112,1351,-171,s*52,-4,15),(s*92,1324,-184,s*34,-4,12),
            (s*98,1321,-184,s*50,7,12),(s*63,1257,-191,s*37,22,11),
            (s*16,1151,-174,s*10,0,3)])
    ribbon('Storm pocket',1,'4F6472',[(s*150,918,-85,18*s,0,16),
                                      (s*93,817,-129,16*s,0,13)])
    for i,z in enumerate((-165,-145,-135,-144,-148)):
        x,y=s*48,1156-114*i
        shaft('Horn button',1,'4C352A',[(x,y,z+9,11),(x,y,z-6,9)],7)
        ribbon('Thread',1,'AA8B6E',[(x-3,y,z-6.4,0,1.,0),(x+3,y,z-6.4,0,1.,0)])

def knit(i,t):
    return (2.3*sin(5*t+.57*i), 11*cos(t-.13*i)+4*sin(3*t+.55*i))


textile('Scarf',1,carmine,[(0,1342,-83,90,113),(0,1367,-79,132,132),
      (0,1393,-79,143,139),(0,1430,-78,122,121),(0,1460,-72,94,99)],16,knit)
textile('Folded collar',1,'BC3924',[(-10,1378,-88,117,130),(1,1395,-89,139,141),
        (8,1407,-85,140,143),(8,1419,-85,132,136),(-5,1437,-77,114,115)],20,
        lambda i,t:(3.2*cos(6*t-.3*i),-16*cos(t)+6*sin(t*2+.13*i)))
textile('Scarf end',11,carmine,[(-86,1017,-193,48,10),(-85,1032,-194,48,12),
        (-79,1104,-199,47,14),(-68,1160,-214,51,19),(-78,1217,-212,52,20),
        (-83,1265,-212,54,21),(-68,1341,-216,52,22),(-39,1380,-227,48,24),
        (-31,1394,-208,39,21),(-25,1401,-179,30,19)],13,
        lambda i,t:(3.2*sin(5*t+.22*i),2.7*sin(3*t)))
for h in (1042,1057):
    ribbon('Scarf border',11,'DB8958',[(-124,h,-205,0,2,0),(-109,h,-210,0,2,0),
                                      (-82,h,-213,0,2,0),(-57,h,-211,0,2,0),
                                      (-42,h,-204,0,2,0)])
for i in range(13):
    x=-127+7*i
    ribbon('Tassel',11,carmine,[(x,1022,-194,2.8,0,0),(x+1,1011,-195,2.6,0,0),
                                  (x+4*sin(i),993+4*cos(i),-196,1.1,0,0)])

loft('Neck',7,skin,[(0,1398,-82,55,68),(0,1528,-85,54,72)])
for s in (-1,1):
    loft('Earring',7,'FFC475',[(s*74,1490,-121,1,1),(s*74,1497,-121,4,4),
                                (s*74,1503,-121,1,1),(s*74,1509,-121,2,2),
                                (s*73,1512,-121,3,3)],6)

def face_patch(name,mat,joint,points,polys,fine):
    return mesh(name,[(x,y+1554,-124-z) for x,y,z in points],
         [f[::-1] for f in polys],acting.STREET[joint],mat[1:].upper())

acting.features(face_patch,'1'+skin,'1A34E49','23E2225',delicate=True,compact=True,style="ame")
import grooming
grooming.design(face_patch,'ame')

for side in [-1,1]:
    x=80*side
    loft('Trouser crease',2,'292F39',[(x,91,0,59,75),(x,132,12,63,76),
                                      (x,199,0,58,69),(x,449,-30,64,72),
                                      (x,624,-13,73,79),(x,846,0,85,97)])
    loft('Boot',2,'281F20',[(x,2,-51,60,145),(x,28,-51,62,147),
                            (x,59,-54,58,139),(x,101,5,48,69)],7)
    loft('Sole',2,'1E191F',[(x,2,-54,63,151),(x,17,-54,63,151)],8)
    loft('Rolled cuff',2,'3E4553',[(x,114,5,67,83),(x,153,8,67,82)],7)

# A raglan cap centred inside each shoulder. Rounded lower sections
# overlap throughout abduction and the cuff covers the hand pivot.
def sleeve(i,t):
    return (2.5*sin(4*t+.76*i)+1.54*cos(2*t-1.4*i),
            4*cos(2*t+.54*i)+3.2*sin(t+.75*i))


textile('Free upper sleeve',3,wool,[
    (-253,1017,8,27,29),(-253,1038,8,53,56),(-253,1074,6,65,70),
    (-252,1101,0,67,72),(-250,1117,-5,61,64),(-247,1129,-7,66,67),
    (-246,1141,-10,60,64),(-235,1209,-20,67,77),(-223,1251,-35,73,84),
    (-205,1310,-45,80,84),(-196,1340,-49,77,82),(-169,1373,-53,76,70),
    (-150,1384,-55,54,50),(-130,1387,-63,29,32)],13,sleeve)
textile('Free elbow',8,wool,[
    (-249,822,-62,47,49),(-249,833,-60,51,54),(-249,868,-53,52,55),
    (-250,919,-39,56,60),(-251,971,-25,62,67),(-253,1006,-11,64,69),
    (-254,1020,-6,59,65),(-254,1033,-3,64,68),(-253,1046,2,62,67),
    (-253,1076,8,61,65),(-253,1103,8,55,59),(-253,1123,6,39,44)],11,sleeve)
loft('Cuff belt',8,'43535E',[(-249,835,-59,53,56),(-249,839,-58,55,58),
                             (-249,865,-53,56,60),(-249,869,-53,53,58)],12)
loft('Wool lining',8,'3B4C57',[(-249,801,-65,37,37),(-249,817,-64,44,40),
                               (-249,842,-59,42,41)],10)

# One continuous wrist and palm. The finger roots start inside the web
# so there are no exposed end caps even on the full wave.
loft('Waving hand',9,skin,[
    (-249,732,-73,29,9),(-249,741,-74,36,14),(-249,755,-72,38,18),
    (-249,777,-71,36,19),(-249,791,-68,32,19),(-249,806,-66,26,19),
    (-249,820,-64,25,20),(-249,837,-60,28,24)],11)
for j in range(4):
    x=-249+17.3*(j-1.5)
    length=(64,79,84,74)[j]
    reach=(-16,-4,5,16)[j]
    factor=(.85,.98,1.,.98)[j]
    shaft('Finger',9,'DA9777',[(x+reach*f,751-length*f,-74-z,r*factor)
          for f,z,r in [(0,0,9.3),(.19,0,9.7),(.38,1,8.6),(.52,1.6,9.1),
              (.71,1.4,7.7),(.8,1,7.45),(.93,0,6.2),(.984,-.4,4.1),(1,-.4,2)]],6)
loft('Thumb pad',9,skin,[(-223,749,-78,12,11),(-222,763,-77,17,16),
                          (-225,778,-77,15,16),(-233,797,-71,9,12)],7)
shaft('Waving thumb',9,skin,[(-225,775,-74,12),(-212,761,-78,14),
        (-205,752,-81,12.1),(-195,741,-86,10.1),(-189,734,-87,10),
        (-184,728,-88,8.8),(-181,723,-87,7.1),(-180,720,-86,3)],6)

textile('Umbrella sleeve',1,wool,[
    (238,1009,-75,36,47),(236,1034,-84,58,75),(231,1078,-82,66,87),
    (229,1113,-74,60,82),(230,1131,-72,64,85),(227,1148,-68,58,71),
    (224,1184,-63,63,79),(216,1262,-53,72,87),(204,1323,-55,74,84),
    (192,1351,-54,69,78),(171,1376,-57,59,64),(146,1386,-62,34,36)],12,sleeve)
shaft('Raised cuff',1,wool,[(236,1067,-78,55),(230,1072,-109,64),
    (219,1088,-145,59),(213,1109,-166,62),(207,1121,-177,57),
    (199,1140,-197,56),(191,1161,-218,54),(187,1172,-230,53)],12)
shaft('Cuff tab',1,'344756',[(200,1139,-198,59),(198,1146,-206,60),
    (194,1157,-217,58),(191,1160,-220,56)],12)
shaft('Grip cuff lining',1,'425464',[(191,1161,-218,43),(184,1184,-236,42)],11)
shaft('Cuff button',1,'AE8043',[(207,1123,-244,8),(210,1119,-255,9)],9)
loft('Grip',5,skin,[(187,1159,-217,26,25),(186,1186,-228,29,23),
    (187,1199,-233,33,25),(188,1223,-235,31,26),(186,1245,-232,27,27),
    (181,1256,-233,19,18)],11)
for j in range(4):
    h=1199+16.1*j
    x=173-j*3
    z=-248+j*3
    shift=(7,2,0,2)[j]
    scale=(.82,.96,1.,.99)[j]
    shaft('Curled finger',5,'D99475',[(x+dx,h+dy,z+dz,r*scale)
        for dx,dy,dz,r in [(31,0,7,11),(30,.6,-8,10.8),
                            (24,1,-20,10),(14,2,-25,9.5),
                            (0,2,-26,8.8),(-11,3,-23,8.1),
                            (-20+shift,4,-16,7.2),(-22+shift,3,-10,5.5),
                            (-22+shift,2,-8,2.7)]],6)
shaft('Opposing thumb',5,skin,[(169,1230,-216,13),(147,1241,-222,13),
    (138,1248,-234,12),(137,1249,-245,11),(138,1247,-257,10),
    (144,1243,-266,9.5),(153,1239,-273,8.2),(158,1235,-276,4)],8)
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

ribbon('Strap on front',1,'512E21',[(-146,1369,-148,15,0,18),
                                   (-113,1310,-177,17,0,6),
                                   (-72,1231,-198,17,0,-3),
                                   (1,1167,-192,17,0,0),
                                   (60,1098,-156,19,0,9),
                                   (141,958,-112,16,0,22),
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
    coords=complexion.encoded(obj)
    base=len(vertices)
    triangles += [tuple(base+i for i in f.vertices) for f in g.loop_triangles]
    for pt in g.vertices:
        x,y,z=pt.co
        a,b,c=pt.normal
        vertices.append(struct.pack('<3h3b4B',
            *(round(p*12000) for p in (x,z,-y)),
            *(round(p*127) for p in (a,c,-b)),
            22 if coords else obj['zone'], *(coords[pt.index] if coords else bytes.fromhex(g.materials[0].name))))
data=struct.pack('<4sHH',b'KSA1',len(vertices),len(triangles))+b''.join(vertices)
payload=gzip.compress(data+b''.join(struct.pack('<3H',*f) for f in triangles),9,mtime=0)
(out/'amagasa.bin').write_bytes(payload)
print('Commuter',len(vertices),len(triangles),len(payload))
acting.keys(bpy.context.collection,'street')
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Amagasa.blend'),compress=True)
