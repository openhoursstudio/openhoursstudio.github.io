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
                (169,1229,-25+s*88,12)],6,.39)
            ball('Buckle',brass,1,172,1236,-25+s*88,4,7,7,6,4)
        pts=[]
        for y,x,w in [(967,155,131),(1055,159,122),(1149,167,112),(1205,176,106),(1240,169,100)]:
            pts.extend([(x+5-28*t*t,y,-25+w*t) for t in [-1,-.5,0,.5,1]])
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
            tube('Piping',linen,1,[(x+10,y,z-s*14,3) for x,y,z in path],5)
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
    import tailoring
    tailoring.service(K,cafe,False,shirt,linen if cafe else '0435a68',linen,radius)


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
    import tailoring
    loft('Banded collar',cotton,1,[(53,1327,-25,87,82),(65,1370,-25,70,68),(69,1380,-25,65,63)])
    tailoring.evening_dress(K,cotton,vest,lapel)
    tailoring.service(K,False,True,cotton,'0efe4cf',cotton,44)
    # Stirring spoon, cut glass and matching foot ring.
    for name,mat,rows in [
        ('Mixing glass','4914720',[(1099,41),(1107,44),(1113,40),(1218,47),(1221,49),
                                  (1221,43),(1198,43),(1194,12)]),
        ('Glass detail','4ffd792',[(1101,44),(1107,45)]),
        ('Rim','4e5be89',[(1215,48),(1220,49)])]:
        loft(name,mat,5,[(318,h,-56,r,r) for h,r in rows],16)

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
