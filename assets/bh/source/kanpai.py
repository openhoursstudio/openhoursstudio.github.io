"""Kanpai | two regulars, at the last two stools of Yoi.
blender -b -t 4 -P kanpai.py -- <working-directory>
The rest sculpt uses local millimetres. Named components can be adjusted
individually before export. Animation hinges live in kanpai.js.
"""
import sys, math, bpy, gzip, struct
from math import sin, cos, tau
from pathlib import Path
from mathutils import Vector as V
from mathutils.bvhtree import BVHTree

out = Path(sys.argv[sys.argv.index("--")+1])
out.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
mats = {}
# Material response groups: cloth, skin, hair, brass, highball, embroidery,
# cornea. Their base colours stay in the same space as the room.
brass, iron, ink = '3dca352','3382521','11f1116'
trousers, shoes = '0242b3a','0312022'
def mesh(label, mat, joint, points, faces):
    if mat not in mats:
        g = bpy.data.materials.new(mat)
        g.diffuse_color=tuple((x/255)**2.2 for x in bytes.fromhex(mat[1:]))+(1,)
        g.metallic=.84 if mat[0]=='3' else .0
        g.roughness=.24 if mat[0] in '346' else .68
        mats[mat]=g
    vertices=[]
    for x,y,z in points:
        if joint in (2,3,7):
            x,y,z=x+99,y+1508,z-25
        vertices.append(((base+sign*x)*.001,-(depth+z)*.001,(764+(y-764)*height)*.001))
    g=bpy.data.meshes.new(label)
    g.from_pydata(vertices,[],faces if sign==1 else [f[::-1] for f in faces])
    g.materials.append(mats[mat])
    g.update()
    for face in g.polygons:
        face.use_smooth=True
    ob=bpy.data.objects.new(label,g)
    ob['joint']=joint+16*person
    ob['fine']=label in {'Nostril','Helix','Pearl','Drop','Catchlight','Twist','Hands','Buckle','Stitch','Hair strand','Stud','Bow folds','Buttons','Chain','Dial','Pin','Glass detail','Smile line','Label trim'}
    collection.objects.link(ob)

def strip(name,c,j,rows,cap=True):
    n=len(rows[0])
    f=[(p,p+n,q+n,q) for k in range(len(rows)-1) for i in range(n)
       for p,q in [(k*n+i,k*n+(i+1)%n)]]
    if cap:
        f.extend([tuple(range(n)),tuple(reversed(range(len(rows)*n-n,len(rows)*n)))])
    mesh(name,c,j,sum(rows,[]),f)
def loft(name,c,j,rs,n=12,angle=0,warp=None):
    rows=[]
    a,b=cos(angle),sin(angle)
    for k,(x,y,z,rx,rz) in enumerate(rs):
        row=[]
        for i in range(n):
            t=tau*i/n
            u,v=cos(t)*rx,sin(t)*rz
            X,Y,Z=x+a*u-b*v,y,z+b*u+a*v
            row.append(warp(k,t,X,Y,Z) if warp else (X,Y,Z))
        rows.append(row)
    strip(name,c,j,rows)
def ball(label,mat,j,x,y,z,rx,ry,rz,n=8,rings=5):
    loft(label,mat,j,[(x,y+ry*sin(t),z,rx*cos(t),rz*cos(t))
         for i in range(rings) for t in [-1.43+i*2.86/(rings-1)]],n)

def tube(name,c,j,rs,n=7,aspect=1):
    axis=None
    rows=[]
    for k,(*p,r) in enumerate(rs):
        d=(V(rs[min(k+1,len(rs)-1)][:3])-V(rs[max(0,k-1)][:3])).normalized()
        axis=(axis-d*axis.dot(d)).normalized() if axis is not None else d.orthogonal().normalized()
        side=axis.cross(d)
        rows.append([V(p)+r*(axis*cos(t)*aspect+side*sin(t)) for i in range(n) for t in [tau*i/n]])
    strip(name,c,j,rows)

def portrait(staff=False,bar=False):
    # Brow break, cheek ridge, tapered jaw and a protruding muzzle.
    def contour(k,t,x,y,z):
        cheek=math.exp(-((abs(z)-40)/19)**2)*max(0,cos(t))**.3
        front=max(0,cos(t))**4
        # Offset the vermilion border and the under-lip shadow. Keep
        # distinct jaw lines while preserving the eyes and speech hinges.
        lip=math.exp(-(z/21)**2)
        x+=cheek*(6 if k in (6,7) else -4 if k==8 else 1)
        if k==4: x-=3*front*lip
        if k<5:
            z*=.955 if person else 1.065 if bar else 1.03
            if k<3: y+=4 if person else -3 if bar else 0
        return (x,y,z)
    loft('Portrait','8'+skin[1:],2,[
        (48,-110,0,14,17),(39,-103,0,33,29),(24,-95,0,53,43),
        (13,-84,0,67,53),(8,-69,0,76,59),(6,-55,0,76,63),
        (2,-36,0,79,69),(1,-20,0,79,72),(-3,-5,0,77,72),
        (-3,9,0,84,74),(-6,27,0,88,75),(-9,51,0,86,73),
        (-11,80,0,72,61),(-12,97,0,45,43),(-12,105,0,20,20)],26,warp=contour)
    loft('Nasal bridge',skin,2,[(78,-47,0,7,6),(83,-43,0,10,13),(85,-39,0,11,14),(88,-35,0,12,10),
        (81,-25,0,10,8),(76,-8,0,6,7),(76,8,0,5,8)],10)
    for s in (-1,1):
        ball('Nostril','1824636',2,87,-43,s*9,4,2,3,6,3)
        ball('Pinna',skin,2,-7,-27,s*72,14,27,9)
        ball('Helix','1ab5e47',2,-6,-25,s*79,9,17,4,7,4)
        if person:
            ball('Pearl','3fff5bd',2,-6,-50,s*79,5,5,5,6,4)
            tube('Drop',brass,2,[(-6,-54,s*79,1),(-8,-73,s*81,2)],4)
        # Almond lids, iris, lash line, brows.
        tube('Sclera','6e0c3a2',7,[(73,-10,s*15,1),(72,-9,s*26,4.8),(68,-9,s*35,4.4),(60,-10,s*46,.5)],6)
        ball('Iris','6301916',7,74.5,-9,s*30,3,4.6,5.1,7,4)
        ball('Catchlight','6fff1d1',7,77.5,-7.8,s*30-1.1,1,.9,1,5,3)
        tube('Lashes',ink,7,[(74,-10,s*15,.7),(74,-4,s*25,1.3),(69,-4,s*36,1.6),(61,-9,s*47,.6)],5)
        tube('Arch',hair,2,[(80,11,s*14,1.3),(79,14,s*23,3.7 if bar else 3.1),
             (74,15,s*36,3.6 if bar else 2.9),(61,8,s*51,.7)],6)
        tube('Smile line','1bf7961',2,[(74,-15,20*s,.4),(71,-16,30*s,.82),(65,-14,41*s,.3)],4)
        if not person and not staff:
            # Keyhole bridge and thin tortoiseshell temples.
            tube('Lens rim',iron,2,[(80-7*cos(t),-9+18*sin(t),s*(32+23*cos(t)),1.9)
                for t in [i*tau/12 for i in range(13)]],4)
            tube('Temple',iron,2,[(74,-3,s*54,2.5),(53,-2,s*61,2.5),(-10,0,s*76,2)],5)
    if not person and not staff:
        tube('Bridge',iron,2,[(86,-4,-10,1.9),(88,-1,0,2),(86,-4,10,1.9)],6)
    for k,(y,c,r) in enumerate([(-62,lip,2.2),(-65,'1452021',2.1),(-68,lip,2.8)]):
        tube('Smile',c,3 if k==2 else 2,[(83.1-i*i*1.1,y+(-59-y)*i*i/9,i*8.7,r*(1.04-.083*i*i)) for i in range(-3,4)],6)
    # Fitted hairline with a low nape, a single part, and offset locks.
    def line(k,t,x,y,z):
        return x,y-min(1,max(0,(4-k)/4))*max(0,1-cos(t))**.65*(70 if person else 77),z
    loft('Silhouette',hair,2,[
        (-6,48,0,88,75),(-6,60,0,98,84),(-8,79,0,93,82),(-9,101,0,77,72),
        (-14,115,0,53,47),(-13,121,0,20,19)],20,warp=line)
    if bar:
        for side in (-1,1):
            tube('Sideburn',hair,2,[(27,44,side*69,16),(28,12,side*74,10),
                 (22,-20,side*72,6),(20,-35,side*68,2)],7)
            for i in range(5):
                x=i*7
                c='2443f3c' if i%3 else '2696361'
                tube('Hair strand',c,2,[(57-x,77,side*44,7),
                     (48-x,58,side*72,10),(14-x,41,side*77,7),(-27-x,11,side*63,2)],5)
        for i in range(6):
            tube('Pomade',hair if i%2 else strand,2,[(78,44+i*2,40-i*14,7),
                 (76,73+i*3,38-i*14,13),(49,102+i*2,25-i*13,14),
                 (14,119,12-i*12,12),(-36,114-i*2,12-i*10,4)],7)
        return
    if staff and not person:
        return
    if person:
        ball('Loose chignon',hair,2,-105,64,0,53,49,52,10,6)
        for i in range(5):
            tube('Twist',strand,2,[(-113,94,-38+i*4,4),(-118-i*7,108-i*7,-13,8),
                (-121-i*7,105-i*9,16,8),(-105,76,43,5)],6)
        tube('Kanzashi',brass,2,[(-83,100,72,2.4),(-120,39,-59,2.2)])
        ball('Coral','3ff6430',2,-83,100,72,7,7,7)
    for s in [-1,1]:
        tube('Temple lock',hair,2,[(46,61,s*57,16),(38,27,s*70,11),(21,-10,s*72,7),
            (13,-60 if person else -26,s*71,1)],7)
        for i in range(2 if staff else 4 if person else 3):
            b=14*i
            tube('Swept fringe',strand if i%2 else hair,2,[
                (42-b,102+i*3,-20 if person else -47,10),(76-b,83,s*27,17),
                (79-b,59,s*(47+6*i),16),(59-b,35,s*(58+6*i),13),
                (34-b,8+i*7,s*74,6),(19-b,-23+i*11,s*73,.8)],6)

def tailor():
    def folds(k,t,x,y,z):
        f=.62*sin(3*t-k*2)+.38*sin(6*t-1.3*k)
        return x+8*f,y+7*f,z+5*sin(5*t+k)
    loft('Neck',skin,1,[(49,1299,-20,72,68),(61,1353,-20,54,54),(79,1413,-24,47,47),
        (97,1484,-25,57,56)])
    size=.83 if person else 1
    loft('Silk' if person else 'Oxford',coat,1,[(x,y,z,u*size,v*size) for x,y,z,u,v in [
        (1,840,0,116,139),(-6,874,-5,131,150),(3,918,-3,119,153),
        (6,940,-2,129,141),(8,978,-7,114,137),(9,1004,-9,122,141),
        (13,1053,-9,119,151),(31,1126,-10,131,162),
        (48,1202,-21,135,179),(48,1240,-20,128,192),
        (46,1289,-26,110,206),(47,1318,-24,91,179),
        (52,1344,-20,73,110),(57,1355,-20,57,66)]],16,-.26,folds)
    if not person:
        loft('Turn down collar','0efe7d3',1,[(62,1321,-22,87,85),(63,1346,-22,75,75),
            (68,1382,-22,67,65)],14,-.26)
        for s in (-1,1):
            mesh('Collar points','0fff9e6',1,
                 [(139,1361,-38+s*6),(88,1374,-19+s*64),(127+s*22,1280,-55+s*65),(150,1329,-53)],
                 [(0,1,2),(0,2,3)] if s>0 else [(0,2,1),(0,3,2)])
        tube('Tie','0522330',1,[(144,1345,-56,17),(149,1327,-56,12),(169,1271,-52,12),
            (182,1200,-57,19),(164,1135,-52,23),(144,1053,-36,20),(137,1008,-31,7)],6,.45)
        loft('Belt',shoes,1,[(-3,866,0,129,157),(-3,894,0,128,155)],14,-.26)
    else:
        loft('Mock neck','5872233',1,[(50,1312,-18,80,87),(62,1353,-22,66,69),(63,1380,-22,65,66),
            (66,1388,-24,61,64)],14,-.26)
        tube('Chain',brass,1,[(80,1330,-90,1.6),(126,1302,-108,1.6),(158,1250,-61,1.6),
            (164,1234,-50,2),(171,1258,8,1.5),(130,1304,40,1.5),(76,1329,60,1.5)],5)
        ball('Charm',brass,1,166,1227,-49,6,8,3)
    for s in (-1,1):
        # Bent thighs, shins and instep aligned to the foot rail.
        kx=314+42*s
        kz=93*s-116
        tube('Trouser seam',trousers,0,[(-113,833,s*72,47),(-45,842,s*84,90),
            (40,842,s*87,96),(163,846,s*95-57,89),(kx-48,845,kz,72),
            (kx,817,kz,73),(kx+3,751,kz,64),(kx-26,675,kz+8,66),
            (kx-56,562,kz+11,59),(kx-92,469,kz+24,50),(kx-92,444,kz+25,57),
            (kx-111,411,kz+28,51),(kx-114,383,kz+29,56),(kx-116,359,kz+30,53)],7)
        for y,r,mat in [(273,13,ink),(294,19,shoes)]:
            loft('Oxfords',mat,0,[(kx-72,y-r,kz+10,113,45),(kx-69,y+r,kz+10,119,46)],7,-.3)
        loft('Heel',shoes,0,[(kx-67,301,kz+10,118,47),(kx-98,330,kz+20,82,45),
            (kx-119,372,kz+31,51,44)],7,-.3)

def arms():
    # Joint 4 spans the sleeve from shoulder to elbow, 5 bends around
    # that elbow, 6 the far arm, with the fingertips clear of the lacquer.
    cuff='56d172a' if person else '0fff1d8'
    for s in (-1,1):
        if s==1:
            j=4
            path=[(82,1293,129,48),(78,1252,151,73),(76,1206,184,70),
                  (72,1155,212,64),(69,1122,224,65),(66,1103,228,73),
                  (63,1079,232,64),(64,1059,235,69),(69,1024,242,58),
                  (100,1022,242,55),(128,1045,236,51)]
            fore=[(73,1027,241,46),(127,1059,232,52),(171,1083,225,50),
                  (222,1114,216,42),(281,1145,199,30),(300,1152,195,29)]
        else:
            j=6
            path=[(10,1295,-163,43),(8,1252,-181,73),(26,1203,-229,68),
                  (51,1162,-273,65),(57,1148,-296,70),(70,1131,-310,63),
                  (72,1117,-318,69),(80,1105,-328,63),(88,1091,-340,57),
                  (100,1084,-367,56),(115,1086,-389,53)]
            fore=[(100,1084,-367,44),(127,1087,-413,48),(156,1087,-452,45),
                  (185,1080,-474,40),(226,1070,-491,28),(249,1063,-499,27)]
        tube('Sleeve',coat,j,path,10)
        tube('Cuff',cuff,j,[(*p[:3],p[3]+3) for p in path[-3:]],10)
        tube('Forearm',skin if not person else coat,5 if s==1 else 6,fore,10)
        if person:
            tube('Ribbing',cuff,5 if s==1 else 6,[(*p[:3],p[3]+4) for p in fore[-2:]],10)
    if person:
        tube('Bangle',brass,5,[(293,1150,196,33),(298,1153,196,33)],12)
    else:
        tube('Watch strap',shoes,5,[(255,1131,208,39),(279,1143,201,36)],10)
        tube('Watch case',brass,5,[(268,1138,233,22),(266,1140,246,21)],12)
        tube('Dial',iron,5,[(266,1140,245,17),(266,1140,248,17)],12)
        tube('Hands',brass,5,[(259,1148,249,1),(266,1140,249,1),(274,1141,249,1)],4)
    # One hand loosely rests beside the saucer while the other encircles the glass.
    tube('Resting palm',skin,6,[(231,1065,-495,24),(271,1066,-499,29),(306,1059,-498,22)],8)
    for i in range(4):
        z=-468-i*18
        tube('Fingers',skin,6,[(276,1064,z,11),(308,1062,z,10),(334-i*4,1056,z-4,9),
            (348-i*3,1042,z-3,7)],5)
    tube('Thumb',skin,6,[(269,1064,-485,13),(282,1053,-453,12),(313,1044,-438,9)],6)
    tube('Grip',skin,5,[(287,1148,195,28),(316,1158,195,34),(340,1166,201,32),(350,1169,203,24)],9)
    for i in range(4):
        y=1142+17.5*i
        tube('Grip fingers',skin,5,[(329+3*i,y-3,204,10),(360+2*i,y,215,10),(386+2*i,y+5,214,9.4),
             (399+3*i,y+7,206,8.4),(403+4*i,y+8,197-3*i,6)],6)
    tube('Thumb',skin,5,[(313,1171,184,17),(332,1196,166,15),(349,1202,144,11),
         (371,1204,140,9)],7)
    x,z=377,177
    loft('Cut crystal','4ef9c30',5,[(x,y,z,r,r) for y,r in [
         (1095,32),(1098,36),(1106,36),(1112,34),(1236,38),(1239,38)]],16)
    loft('Cap','4fff2bd',5,[(x,1216,z,38.7,38.7),(x,1237,z,39,39),(x,1241,z,33,33)],14)
    loft('Foot','4b88b50',5,[(x,1094,z,36,36),(x,1106,z,36.9,36.9)],14)

def light(name,p,energy,color,size):
    g=bpy.data.lights.new(name,'AREA')
    g.energy,g.color,g.size=energy,color,size
    ob=bpy.data.objects.new(name,g)
    scene.collection.objects.link(ob)
    ob.location=p
    ob.rotation_euler=(V((1.807,-.94,1.31))-V(p)).to_track_quat('-Z','Y').to_euler()


def pack_mesh():
    bpy.context.view_layer.update()
    vertices,normals,attrs,faces=[],[],[],[]
    for ob in sorted(scene.objects,key=lambda ob:ob.get('fine',False)):
        if ob.type!='MESH':
            continue
        g=ob.data
        g.calc_loop_triangles()
        m=g.materials[0].name
        start=len(vertices)
        faces.extend(tuple(i+start for i in tri.vertices) for tri in g.loop_triangles)
        for vert in g.vertices:
            x,y,z=vert.co
            a,b,c=vert.normal
            vertices.append(V((x,z,-y)))
            normals.append(V((a,c,-b)).normalized())
            attrs.append((ob['joint'],int(m[0]),bytes.fromhex(m[1:]),ob.get('fine',False)))
    tree=BVHTree.FromPolygons(vertices,faces,all_triangles=True)
    payload=bytearray(struct.pack('<4sHH',b'KNP1',len(vertices),len(faces)))
    for p,n,(joint,kind,col,fine) in zip(vertices,normals,attrs):
        ax=n.orthogonal().normalized()
        az=ax.cross(n)
        ao=1.
        for j in range(24):
            r=(j+.5)/24
            d=(sin(j*2.4)*ax+cos(j*2.4)*az)*r**.5+n*(1-r)**.5
            hit=tree.ray_cast(p+n*.0005,d,.135)[3]
            if hit is not None:
                ao-=.032/(1+28*hit)
        payload+=struct.pack('<3h3b7B',*(round(v*12000) for v in p),*(round(v*127) for v in n),
                             joint,kind,*col,round(255*max(.38,ao)),int(fine))
    for f in faces:
        payload+=struct.pack('<3H',*f)
    return payload


if __name__=='__main__':
    for person in (0,1):
        sign=1-2*person
        base,depth,height=(2255,975,.93) if person else (1353,940,1.)
        collection=bpy.data.collections.new('Nao' if person else 'Kei')
        scene.collection.children.link(collection)
        skin='1ffb88b' if person else '1df9566'
        coat='5b9313d' if person else '0b6cde2'
        hair='23f201d' if person else '21a1517'
        strand='24b271f' if person else '2251e20'
        lip='1c14136' if person else '1a94f37'
        portrait()
        tailor()
        arms()

    light('Lantern',(1.915,.43,2.08),87,(1.,.44,.16),.49)
    light('Window',(3.26,-1.66,1.47),23,(.24,.73,1.),.95)
    light('Apron',(1.79,-2.42,1.94),33,(1.,.58,.42),1.3)
    cam=bpy.data.objects.new("Friends",bpy.data.cameras.new("Portrait"))
    scene.collection.objects.link(cam)
    cam.location=(1.65,-3.1,1.51)
    cam.rotation_euler=(V((1.806,-.95,1.33))-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=48
    scene.camera=cam
    payload=pack_mesh()
    _,vertices,faces=struct.unpack_from('<4sHH',payload)
    packed=gzip.compress(payload,9,mtime=0)
    (out/'kanpai.bin').write_bytes(packed)
    print('Kanpai',vertices,faces,len(packed))
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'Kanpai.blend'),compress=True)
