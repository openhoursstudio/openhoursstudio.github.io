"""Hotaru and Kaede. Standalone half-length portraits behind the counters.
blender -b --factory-startup -P chef.py -- <working-directory>
Uses the same vertex layout and local portrait hinges as kanpai.py.
"""
import sys, struct, gzip, bpy
from pathlib import Path
from math import sin, cos, pi
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.dont_write_bytecode = True
import kanpai as K
from kanpai import mesh, ball, tube, loft, brass, out, scene

linen, indigo, seal = '0fff2de', '0223446', '0bd281c'
jade, caramel, leather = '022504a','0c17b3f','0693c25'

def uniform(cafe):
    # Patterns cut on the bias. The apron and lapels follow the jersey,
    # and the sleeves gather at the folded hems.
    def drape(k,t,x,y,z):
        d=sin(6*t+.83*k)+.57*sin(4*t-2*k)
        return (x+5*d, y+4*d, z+4*sin(8*t+.54*k))
    shirt='0e2bb8a' if cafe else indigo
    loft('Throat',K.skin,1,[(43,1305,-25,57,68),(61,1354,-25,56,53),
         (80,1412,-24,49,51),(95,1449,-25,59,52)])
    loft('Shirt' if cafe else 'Samue',shirt,1,
         [(21,623,-25,105,144),(20,731,-25,122,151),(16,884,-25,115,147),
          (13,934,-25,119,144),(18,1023,-25,117,152),(15,1115,-25,125,164),
          (33,1198,-25,128,178),(40,1257,-25,116,198),(40,1304,-25,95,205),
          (50,1336,-25,73,133),(53,1356,-25,54,67)],16,warp=drape)
    if cafe:
        loft('Canvas apron',jade,1,[(12,619,-25,131,166),(13,756,-25,126,169),
             (20,940,-25,118,158),(24,984,-25,121,157)],13)
        loft('Collar',linen,1,[(52,1327,-25,88,80),(61,1351,-25,70,71),
             (69,1384,-25,60,65)],12)
        for s in (-1,1):
            tube('Apron strap',leather,1,[(15,1347,-25+s*98,12),(71,1350,-25+s*94,12),
                (113,1325,-25+s*93,12),(146,1280,-25+s*92,12),
                (158,1234,-25+s*88,12)],6,.39)
            ball('Buckle',brass,1,172,1227,-25+s*91,4,7,7,6,4)
        pts=[]
        for y,x,w in [(967,155,131),(1055,159,122),(1149,167,112),(1205,176,106),(1240,169,100)]:
            pts.extend([(x-32*t*t,y,-25+w*t) for t in [-1,-.5,0,.5,1]])
        mesh('Bib',jade,1,pts,[(i,i+5,i+6,i+1) for i in range(20) if i%5!=4])
        tube('Hem',caramel,1,[(p[0]+1,*p[1:],2) for p in pts[-5:]],5)
        ball('Medallion',brass,1,172,1179,-78,6,14,14,9,4)
    else:
        loft('Cotton undercollar',linen,1,[(54,1317,-25,86,87),(58,1346,-25,77,68),
            (59,1359,-25,71,69)],12)
        for s in (-1,1):
            path=[(52,1363,-25+s*82),(103,1345,-25+s*75),(142,1311,-25+s*54),
                  (161,1265,-27+s*22),(164,1245,-25)]
            if s>0:
                path+=[(166,1190,-81),(139,1140,-127),(104,1085,-156)]
            tube('Cross collar', '0335263',1,[(*p,19) for p in path],8,.38)
            tube('Piping',linen,1,[(x+7,y,z-s*14,3) for x,y,z in path],5)
        loft('Maekake','02c2223',1,[(19,613,-25,133,170),(20,772,-25,123,161),
            (15,938,-25,125,153)],12)
        loft('Woven ties',seal,1,[(16,929,-25,129,155),(18,953,-25,129,154)],12)
        # White tenugui knotted at the nape, with red trim.
        loft('Tenugui',linen,2,[(-4,24,0,102,86),(-4,30,0,104,88),(-8,62,0,105,90),
            (-8,73,0,99,86),(-7,77,0,93,82)],18)
        loft('Stripe',seal,2,[(-3,31,0,106,89),(-3,36,0,106,89)],18)
        ball('Rising sun',seal,2,99,52,0,4,14,14,10,5)
        ball('Knot',linen,2,-107,47,3,18,23,23,7,5)
        for s in (-1,1):
            tube('Ends',linen,2,[(-112,41,0,11),(-131,30,s*26,13),(-135,2,s*41,17),
                (-140,-35,s*55,18)],6,.25)
        for s in (-1,1):
            tube('Temple','24e4541',2,[(6,29,72*s,10),(14,8,75*s,9),(16,-21,71*s,3)],6)
            tube('Moustache','23b2e29',2,[(83,-53,0,2),(86,-55,8*s,5),(83,-56,17*s,4),
                (77,-60,26*s,1)],6)
        tube('Goatee','23b2e29',2,[(77,-83,0,7),(73,-95,0,10),(67,-108,0,6)],7)

    # Elliptic porcelain bowl and two hands wiping the inside with a towel.
    X,Y,Z=319,1084,-25
    vessel='6e8b26e' if cafe else '6fff6dc'
    radius=49 if cafe else 85
    loft('Coffee' if cafe else 'Donburi',vessel,5,[(X,Y+y,Z,r*radius,r*radius) for y,r in [
          (0,.39),(7,.47),(12,.49),(19,.68),(39,.89),(60,.98),(77,1.),
          (77,.9),(52,.8),(33,.61),(25,.33)]],16)
    loft('Glaze',indigo if cafe else seal,5,[(X,Y+67,Z,radius,radius),
        (X,Y+72,Z,radius+1,radius+1)],16)
    if cafe:
        tube('Handle',vessel,5,[(X,Y+47+24*sin(t),Z+40+27*cos(t),6)
            for t in [-1.71+i*3.42/8 for i in range(9)]],6)
    for s in (-1,1):
        # Forearms converge, right on the rim, left over the cotton.
        h=1068+30*s
        z=-25+s*213
        part=4 if s>0 else 5
        tube('Sleeve',shirt,1,[(40,1298,-25+154*s,46),(48,1261,-25+181*s,65),
            (44,1214,z-19*s,70),(45,1170,z,69),(53,1141,z+7*s,74),
            (58,1125,z+5*s,67),(72,1113,z+8*s,72),(83,1090,z,68),
            (95,h+18,z-3*s,64)],10)
        tube('Ribbed cuff',linen if cafe else '0435a68',part,[
            (91,h+23,z,66),(103,h+12,z-7*s,65),(127,h+4,z-23*s,61)],9)
        y=1181 if s>0 else 1116
        goal=Z+radius*s if s<0 else Z+52
        tube('Wrist',K.skin,part,[(93,h+11,z,49),(135,h,z-24*s,50),
             (204,.48*(y-h)+h,z-57*s,44),(247,y-18,goal+49*s,31),
             (275,y-8,goal+22*s,27),(299,y,goal,29)],10)
        if s>0:
            tube('Towel',linen,4,[(320,1137,-28,26),(342,1172,-17,34),
                 (364,1178,-6,28),(389,1156,8,28),(398,1119,20,31)],8,.56)
            tube('Palm',K.skin,4,[(282,1171,53,26),(308,1181,7,32),(330,1192,-8,24)],8)
            for i in range(4):
                x=308+14*i
                tube('Polishing',K.skin,4,[(x,1191,10,9),(x+5,1200,-17,9),
                     (x+9,1194,-36,8),(x+7,1185,-49,6)],5)
            tube('Thumb',K.skin,4,[(309,1179,18,13),(332,1186,24,10),(355,1183,22,8)],5)
        else:
            tube('Palm',K.skin,5,[(275,1105,goal-6,25),(305,1111,goal+8,34),(327,1113,goal+15,25)],8)
            for i in range(4):
                y=1093+14*i
                tube('Secure grip',K.skin,5,[(300,y,goal+7,10),(331,y,goal+1,9),
                    (357,y+4,goal+12,8),(370,y+7,goal+22,6)],5)
            tube('Thumb',K.skin,5,[(283,1126,goal+6,15),(287,1142,goal+15,12),(310,1148,goal+1,10)],6)

def bar_uniform():
    # The counter occludes below the waist. Pleated white cotton,
    # stitched midnight vest, wing collar and oxblood bow tie.
    cotton,vest,lapel='0fff5e7','0202b3a','0344550'
    loft('Neck',K.skin,1,[(39,1293,-25,61,68),(60,1348,-25,56,53),
         (80,1412,-24,49,51),(95,1449,-25,59,52)])
    loft('Shirt',cotton,1,[(39,1128,-25,94,112),(54,1174,-25,116,100),
        (60,1260,-25,109,119),(60,1313,-25,84,102),(61,1371,-25,57,62)],16)
    def opening(k,t,x,y,z):
        return x+3*sin(t*7+k),y-(193*max(0,cos(t))**5 if k==8 else 116*max(0,cos(t))**5 if k==7 else 86*max(0,cos(t))**5 if k==6 else 0),z
    loft('Tailored waistcoat',vest,1,[(26,772,-25,128,148),(18,904,-25,123,150),
        (18,942,-25,122,161),(18,957,-25,132,153),(19,1052,-25,136,164),
        (29,1118,-25,132,172),(43,1196,-25,136,180),(46,1250,-25,129,183),
        (60,1345,-25,88,125)],24,warp=opening)
    mesh('Wing shirtfront',cotton,1,[(180,1166,-25),(185,1288,-110),(150,1340,-79),(150,1340,29),(185,1288,60)],[(0,4,1),(1,4,3,2)])
    loft('Banded collar',cotton,1,[(53,1327,-25,87,82),(65,1370,-25,70,68),(69,1389,-25,65,63)])
    for s in [-1,1]:
        tube('Turned lapel',lapel,1,[(50,1346,s*89-25,24),(115,1322,109*s-25,23),
             (146,1274,102*s-25,21),(173,1199,53*s-25,17),(171,1153,-25,6)],8,.5)
        tube('Bow','0591720',1,[(146,1348,-25,11),(152,1346,-25+33*s,22),
             (152,1346,-25+52*s,27)],8,.56)
        tube('Bow folds','0852a32',1,[(163,1348,-25,1),(167,1353,-25+45*s,3)],5)
        tube('Sleeve',cotton,1,[(52,1297,s*153-25,49),(45,1263,174*s-25,71),
             (42,1220,s*197-25,68),(48,1196,206*s-25,73),(49,1173,204*s-25,67),
             (57,1132,213*s-25,70),(58,1102,214*s-25,68),(63,1082,212*s-25,64),
             (87,1073,211*s-25,56)],11)
        z=213*s-25
        part=4 if s>0 else 5
        y=1282 if s>0 else 1165
        target=39 if s>0 else -104
        tube('Cuff',cotton,part,[(72,1086,z,62),(102,1083,z-9*s,66),(131,1103,z-28*s,61)],11)
        tube('Forearm',K.skin,part,[(95,1083,z-9*s,49),(142,1105,z-29*s,52),
             (180,1119+.32*(y-1120),z-50*s,47),(222,1122+.61*(y-1122),target+45*s,36),
             (264,y-9,target+16*s,28),(289,y,target,29)],10)
        tube('Palm',K.skin,part,[(274,y-3,target+11*s,25),(296,y,target,33),(326,y,target,26)],9)
        for i in range(4):
            h=y-21+i*15
            tube('Knuckles',K.skin,part,[(303,h,target,9),(330,h+1,target,9),
                 (344,h+4,target-s*17,8),(350,h+4,target-s*31,6)],6)
        tube('Thumb',K.skin,part,[(275,y+8,target,14),(287,y+27,target-19*s,13),(306,y+29,target-42*s,9)])
    ball('Knot','0772225',1,154,1346,-25,17,15,15)
    for i in range(4):
        ball('Buttons',brass,1,165-6*i,1132-i*54,-25,6,7,7,7,4)
    tube('Pocket',lapel,1,[(119,1198,-165,7),(163,1198,-114,7)],6)
    mesh('Handkerchief',cotton,1,[(124,1198,-164),(142,1227,-150),(168,1198,-114)],[(0,1,2)])
    ball('Pin',brass,1,168,1252,62,6,8,8)
    # Stirring spoon, cut glass and matching foot ring.
    for name,mat,rows in [
        ('Mixing glass','4914720',[(1099,41),(1107,44),(1113,40),(1218,47),(1221,49),
                                  (1221,43),(1198,43),(1194,12)]),
        ('Glass detail','4ffd792',[(1101,44),(1107,45)]),
        ('Rim','4e5be89',[(1215,48),(1220,49)])]:
        loft(name,mat,5,[(318,h,-56,r,r) for h,r in rows],16)
    tube('Spoon','3d4dce2',4,[(319,1198,-51,3),(321,1278,8,3),(323,1369,69,3)],6)
    ball('Tip',brass,4,323,1369,69,6,7,6,6,4)

def make(cafe,bar=False):
    if cafe or bar:
        # Clear only this generated scene between the two independent masters.
        for ob in list(scene.objects):
            bpy.data.objects.remove(ob,do_unlink=True)
    K.person=int(cafe)
    K.base=K.depth=0
    K.height=K.sign=1
    K.collection=bpy.data.collections.new('Bartender' if bar else 'Barista' if cafe else 'Master')
    scene.collection.children.link(K.collection)
    K.skin='1f0ae84' if cafe else '1d69268'
    K.lip='1c55744' if cafe else '1ba614f'
    K.hair='22a1b17' if cafe else '2242222'
    K.strand='23f2721'
    if bar:
        K.hair,K.strand,K.skin='221191a','2312725','1edaf87'
    K.portrait(staff=True,bar=bar)
    if bar:
        bar_uniform()
    else:
        uniform(cafe)
    for ob in list(K.collection.objects):
        # Face the doorway. Adjusted height at each counter in chef.js.
        ob['joint']=ob['joint']%16
        ob.data.transform(Matrix.Rotation(-pi/2,4,'Z') @ Matrix.Translation((0,-.025,0)))
        ob.data.update()
    name='Bartender' if bar else 'Kaede' if cafe else 'Hotaru'
    cam=bpy.data.objects.new(name,bpy.data.cameras.new('50mm'))
    scene.collection.objects.link(cam)
    cam.location=(.12,-2.08,1.51)
    cam.rotation_euler=(Vector((0,0,1.24))-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=50
    scene.camera=cam
    for label,pos,power,color in [
        ('Lantern',(.73,-.81,2.04),59,(1.,.69,.4)),
        ('Rim',(-.65,.55,1.86),73,(1.,.63,.28) if cafe else (.39,.66,1.))]:
        g=bpy.data.lights.new(label,'AREA')
        g.color,g.size,g.energy=color,.73,power
        ob=bpy.data.objects.new(label,g)
        scene.collection.objects.link(ob)
        ob.location=pos
        ob.rotation_euler=(Vector((0,0,1.36))-ob.location).to_track_quat('-Z','Y').to_euler()
    data=K.pack_mesh()
    K.acting.keys(K.collection,'service')
    _,n,f=struct.unpack_from('<4sHH',data)
    print(name,n,f)
    bpy.ops.wm.save_as_mainfile(filepath=str(out/(name+'.blend')),compress=True)
    return data

a,b=make(False),make(True)
packed=gzip.compress(struct.pack('<4sI',b'KIT1',len(a))+a+b,9,mtime=0)
(out/'chef.bin').write_bytes(packed)
print('Kitchen',len(packed))

service=gzip.compress(make(False,True),9,mtime=0)
(out/'bartender.bin').write_bytes(service)
print('Bar',len(service))
