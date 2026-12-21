"""Clothing and hands seated on the existing counter and glass pivots.

All dimensions in millimetres. Work on a section normal to the limb axis
so the wrist stays flatter than the brachioradialis and the fingers narrow
toward the pad. Mobile keeps the complete silhouette, without nail plates,
tool spirals or piping. No separate draw calls or additional joints.
"""
from math import pi, tau, cos, sin
from mathutils import Vector

UP = (0, 1, 0)
FRONT = (1, 0, 0)
SIDE = (0, 0, 1)


def seam(K, label, material, joint, points, width=1.4):
    K.tube(label, material, joint, [(*p, width) for p in points], 4)
    K.collection.objects[-1]['fine'] = True


def sweep(K, name, material, joint, path, sides, broad, pleat=0):
    """Parallel transport a noncircular section with bias-cut creases."""
    axis = Vector(broad)
    rows = []
    for i, (x, y, z, a, b) in enumerate(path):
        v = Vector((x, y, z))
        d = (Vector(path[min(i+1,len(path)-1)][:3])-Vector(path[max(i-1,0)][:3])).normalized()
        axis = (axis-d*axis.dot(d)).normalized()
        side = axis.cross(d)
        row = []
        for k in range(sides):
            t = tau*k/sides
            r = cos(4*t+i*.37)
            diagonal = sin(t+.74*i)
            # Bias the creases towards the compression side of each elbow.
            crinkle = pleat*(.65+.35*sin(t))*(r+1.4*sin(3*t-.79*i))
            bias = pleat*(1.45*diagonal+.47*r)
            row.append(v+axis*(cos(t)*(a+crinkle))+side*(sin(t)*(b+crinkle))+bias*d)
        rows.append(row)
    K.strip(name, material, joint, rows)


def digit(K, joint, path, normal, scale=1, thumb=False, nail=True):
    # Finger pad, interphalangeal constrictions, knuckle and metacarpal.
    points = [Vector(p) for p in path]
    radii = (10.8,10.1,9.3,9.65,8.1,7.8,6.4,3.6)
    shape = [(*p,r*scale,r*scale*(.94 if i<5 else .83))
             for i,(p,r) in enumerate(zip(points,radii))]
    sweep(K,'Thumb' if thumb else 'Finger',K.skin,joint,shape,6,normal)
    if not nail:
        return
    # Tangent nail plate, tapered at its tip. This is a shell facing out.
    centre = .5*(points[5]+points[6])
    direction = (points[-1]-points[4]).normalized()
    axis = Vector(normal)
    axis = (axis-direction*axis.dot(direction)).normalized()
    width = axis.cross(direction)
    vertices = []
    for length,w,h in [(-5,2.8,7.5),(-2,4.7,7.65),(3,4.45,7.1),(5,3.7,6.35)]:
        for side in (-1,0,1):
            vertices.append(centre+(length*direction+w*width*side+(h-.94*abs(side))*axis)*scale)
    quads = [(i,i+3,i+4,i+1) for i in (0,1,3,4,6,7)]
    nail_tint = {'1df9566':'1edb599','1ffb88b':'1ffd3c0','1d69268':'1e4aa91',
                 '1edaf87':'1f5bba5','1f0ae84':'1ffd2b8'}.get(K.skin,K.skin)
    K.mesh('Nail',nail_tint,joint,vertices,quads,True)


def grip(K, joint, x, y, z, radius, sign, wrist, scale=1., bowl=False):
    """A four-finger curl and opposing thumb. Radius is the outer vessel,
    sampled at the height of each pad for the tapered bowl."""
    def at(theta, r, h):
        return (x+r*sin(theta),y+h,z+sign*r*cos(theta))
    # The side of the palm cushions the glass. Stop at the proximal joints.
    sweep(K,'Thenar and palm',K.skin,joint,[
        (*wrist,25*scale,22*scale),(*at(-1.02,radius+13,2),30*scale,20*scale),
        (*at(-.66,radius+14,4),36*scale,18*scale),
        (*at(-.38,radius+12,3),36*scale,16*scale),
        (*at(-.18,radius+10,1),31*scale,13*scale),
        (*at(-.025,radius+9,1),27*scale,7*scale)],9,UP)
    for i in range(4):
        # Four unequal lengths, wrapping progressively farther as the grip
        # moves from the little finger to the middle finger and index.
        length = (62,76,84,77)[i]*scale
        height = (i-1.5)*16.1*scale
        if bowl:
            r = radius*(.91+.06*i) if radius<55 else radius*(.74+.087*i)
        else:
            r = radius+height*.035
        span = length/(r+10)
        start = (-.38,-.29,-.25,-.21)[i]
        end = start+span
        path=[]
        for s, lift, h in zip((0,.18,.37,.51,.73,.84,.941,1),
                              (13,11,9,10,8.2,7.5,6.7,5),
                              (0,1,2,2.4,3,3.3,3.5,3.7)):
            a = start+span*s
            bend = sin(s*pi)*(i-1.6)*.95
            path.append(at(a, r+lift*scale+(radius-r)*max(0,1-s*3),
                           height+h*scale+bend))
        outward = (sin(end-.16),0,sign*cos(end-.16))
        digit(K,joint,path,outward,scale*(.87,.96,1,.97)[i])
    r = radius+2
    thumb = [at(-a, r+h*scale,dy*scale) for a,h,dy in [
        (.64,10,11),(.93,10,19),(1.17,9,23),(1.53,9,27),
        (1.85,8,32),(2.06,8,34),(2.21,8,34),(2.28,7,32)]]
    digit(K,joint,thumb,(-.86,.28,-.43*sign),1.19*scale,True)


def forearm(K, joint, path, cloth=None):
    # Sections run from elbow to the metacarpals. A long flexor taper
    # meets the two wrist bones, with a shallow dip above the carpals.
    sweep(K,'Forearm',cloth or K.skin,joint,path,11,UP,1.9 if cloth else 0)


def staff_sleeve(K, s, shirt, cuff, bar, cafe):
    # Shoulder dome slopes towards the neck. Gather the fabric above a
    # rolled double cuff, leaving the bend free for stirring or wiping.
    j = 4 if s>0 else 5
    z = 213*s-25
    h = 1068+30*s if not bar else 1064+8*s
    sweep(K,'Sleeve',shirt,1,[(x,y,-25+s*r,a,b) for x,y,r,a,b in [
          (51,1324,128,33,21),(42,1306,158,54,44),
          (39,1275,181,64,58),(37,1249,190,68,61),
          (37,1218,199,66,59),(42,1193,206,63,55),
          (47,1176,210,65,58),(48,1166,210,58,53),
          (43,1151,211,64,58),(49,h+39,212,58,53),
          (55,h+25,214,62,57),(57,h+14,214,56,55),
          (62,h,215,59,51),(79,h-3,214,52,49),
          (109,h+12,207,44,44)]],14,FRONT,3.7)
    sweep(K,'Turned cuff',cuff,j,[
          (74,h+4,z,54,52),(81,h+7,z-3*s,59,55),
          (89,h+10,z-5*s,60,54),(94,h+11,z-7*s,57,52),
          (99,h+13,z-10*s,58,55),(121,h+21,z-20*s,55,50),
          (125,h+22,z-21*s,53,49),(123,h+21,z-20*s,44,42)],12,UP,.83)
    # Narrow topstitching follows the layer of cloth turned back at the elbow.
    if bar or cafe:
        edge = '0e1cfaf' if bar else '0e3bd8f'
        for y in [0,4]:
            seam(K,'Sleeve topstitch',edge,j,[(73+y,h+50,z+33*s),
                 (84+y,h+41,z+43*s),(93+y,h+24,z+48*s),
                 (107+y,h+8,z+43*s),(116+y,h-11,z+25*s)],.85)
        K.ball('Stud', K.brass,j,102,h+12,z+46*s,5,5,3,6,4)


def stirring_hand(K):
    # Pinch the spiral shaft between the thumb and the crook of the index.
    # Lower fingers curl toward the palm in progressively shallower arcs.
    sweep(K,'Stirring arm',K.skin,4,[(83,1083,188,41,43),(110,1091,179,43,39),
                 (147,1117,161,42,37),(170,1142,140,38,34),
                 (202,1178,110,33,31),(241,1221,80,28,25),
                 (256,1236,71,24,22),(265,1244,65,25,21),
                 (276,1255,56,30,21),(295,1268,41,37,21),
                 (304,1276,31,39,18),(314,1281,20,35,12)],12,UP)
    for i in range(4):
        # Offset the index so the shaft sits between finger and thumb.
        y=1253+15.6*i
        reach=(23,27,29,29)[i]
        z=31-1.5*i
        x=299+3*i
        f=(.80,.89,1,.99)[i]
        path=[(x-7,y-2,z+13),(x+12,y+1,z+7),
              (x+reach*.86,y+4,z-1),(x+reach,y+6,z-7),
              (x+reach+1,y+8,z-16),(x+reach-1,y+10,z-21),
              (x+reach-6,y+12,z-25),(x+reach-9,y+13,z-26)]
        digit(K,4,path,(1,.15,-.25),f)
    digit(K,4,[(274,1266,51),(278,1280,35),(286,1294,24),
          (294,1302,20),(300,1309,18),(309,1314,20),
          (318,1315,24),(323,1313,26)],(-.2,.88,-.35),1.15,True)
    # Bar spoon with a helically knurled handle and a turned counterweight.
    K.tube('Spoon','3b7c8c7',4,[(319,1198,-51,3),(321,1278,8,2.7),(323,1369,69,2.6)],8)
    seam(K,'Fluted stirrer',K.brass,4,[(322+3.1*cos(i*1.03),1328+i*1.18,
           41.8+.79*i+2.65*sin(i*1.03)) for i in range(30)],.73)
    K.tube('Counterweight',K.brass,4,[(323,1365,66,3),(323,1368,68,5),
           (323,1373,71,5),(323,1377,74,3)],8)


def polishing_hand(K, linen, cafe):
    sweep(K,'Polishing arm',K.skin,4,[(89,1102,184,43,43),(124,1116,165,46,44),
                 (155,1129,144,41,38),(186,1143,121,35,34),
                 (235,1165,92,29,31),(255,1171,76,24,29),
                 (268,1176,67,25,27),(282,1181,55,26,31),
                 (304,1187,36,20,38),(319,1191,18,16,36),(324,1195,8,13,31)],11,UP)
    edge=406 if not cafe else 372
    sweep(K,'Folded polishing cloth',linen,4,[
        (315,1131,-20,22,12),(332,1159,-11,32,21),
        (352,1170,-5,36,24),(edge-14,1172,5,30,13),
        (edge+4,1162,8,31,9),(edge+7,1146,12,34,7),
        (edge+5,1110,18,32,7),(edge+6,1097,19,35,7)],10,SIDE,1.6)
    for y in [1105,1109]:
        seam(K,'Towel line','0ab7962',4,[(edge+10,y,-12),(edge+14,y,8),
             (edge+13,y,24),(edge+11,y,43)],1.2)
    for i in range(4):
        x=298+16*i
        y=1193+2*sin(i)
        z=9+7*(i-1.6)**2
        digit(K,4,[(x,y,z+7),(x+2,y+4,z-6),(x+5,y+7,z-20),
              (x+7,y+6,z-27),(x+11,y+1,z-39),
              (x+12,y-4,z-47),(x+13,y-10,z-52),(x+12,y-13,z-53)],
              (0,.56,-.83),(.8,.94,.96,.95)[i]*(.92 if cafe else 1))
    digit(K,4,[(308,1176,49),(320,1176,43),(330,1178,38),(337,1180,34),
          (345,1181,32),(354,1179,30),(360,1176,26),(364,1173,24)],(.38,.49,.79),1.1,True)


def service(K, cafe, bar, shirt, cuff, linen, radius):
    for s in (-1,1):
        staff_sleeve(K,s,shirt,cuff,bar,cafe)
    # The hand and vessel share joint 5, independent from the wiping hand.
    z=(-56 if bar else -25)-radius
    y=1160 if bar else 1122
    x=318 if bar else 319
    h=1056 if bar else 1038
    wrist=(x-radius-31,y-11,z-10)
    forearm(K,5,[(85,h+8,-234,41,42),(123,h+21,-218,46,44),
             (157,h*.67+y*.33,-199,38,39),
             (181,h*.48+y*.52,-182,35,35),(203,h*.34+y*.66,-167,30,31),
             (wrist[0]-17,y-20,z-18,27,25),
             (*wrist,27,23),(wrist[0]+10,y-6,z-7,25,20)])
    grip(K,5,x,y,-56 if bar else -25,radius,-1,wrist,.89 if cafe else .99,not bar)
    if bar:
        stirring_hand(K)
    else:
        polishing_hand(K,linen,cafe)


def resting(K):
    sweep(K,'Resting palm',K.skin,6,[(224,1069,-490,24,21),
        (246,1066,-495,29,21),(278,1062,-496,35,19),
        (295,1060,-497,38,16),(301,1059,-498,34,14)],9,SIDE)
    for i in range(4):
        z=-472-i*17
        l=(59,68,64,53)[i]
        r=(.9,1,.91,.8)[i]
        path=[(290+l*t,y,z+(1.7-i)*s) for t,y,s in [
            (0,1059,0),(.26,1061,.5),(.38,1061,1),
            (.52,1060,1.7),(.69,1054,2.5),(.82,1048,2.9),
            (.93,1042,3),(1,1040,3.2)]]
        digit(K,6,path,(.57,.87,0),r)
    digit(K,6,[(250,1066,-473),(260,1064,-462),(269,1058,-454),
          (280,1053,-447),(292,1049,-442),(300,1045,-437),
          (310,1043,-434),(315,1040,-432)],(.17,.84,.51),1.13,True)


def patrons(K):
    shirt=K.coat
    cuff='5751c29' if K.person else '0d8e0df'
    scale=.87 if K.person else 1.
    # Keep the moving near sleeve on the shoulder and meet the forearm
    # exactly over the elbow. The far sleeve passes under the back panel.
    for j,rows in [(4,[
            (73,1327,112,23,29),(74,1313,129,42,45),(76,1284,141,61,57),
            (74,1254,155,68,65),(68,1214,182,65,62),(62,1168,208,58,57),
            (61,1139,220,62,59),(65,1123,224,57,52),(66,1106,228,62,56),
            (58,1087,230,58,52),(59,1068,235,62,56),(63,1045,240,55,51),
            (67,1026,241,57,52),(82,1021,241,51,48),(101,1026,238,43,43)]),
        (6,[
            (32,1322,-151,28,35),(31,1305,-165,42,47),(25,1280,-188,59,59),
            (16,1253,-207,63,64),(19,1215,-227,63,62),(41,1178,-267,58,56),
            (47,1155,-285,61,60),(54,1142,-302,57,54),(59,1129,-317,62,56),
            (64,1115,-334,58,53),(79,1103,-349,62,59),(94,1093,-363,56,53),
            (109,1089,-382,53,52),(121,1086,-393,43,43)])]:
        sweep(K,'Gathered sleeve',shirt,j,[(x,y,z,a*scale,b*scale)
                  for x,y,z,a,b in rows],12,FRONT,3.6)
    for j,rows in [(5,[(75,1028,241,54),(85,1032,239,58),
            (96,1039,237,59),(101,1042,236,56),
            (113,1049,234,58),(123,1055,233,55),(126,1057,232,49)]),
        (6,[(88,1090,-352,54),(95,1089,-361,58),
            (101,1088,-371,57),(109,1086,-380,55),
            (115,1086,-390,57),(121,1086,-398,55),(125,1086,-401,49)])]:
        sweep(K,'Folded cuff',cuff,j,[(x,y,z,r*scale,r*scale*.98) for x,y,z,r in rows],10,UP,1.4)
    fabric=shirt if K.person else None
    forearm(K,5,[(77,1037,240,41,43),(109,1054,235,46,46),(144,1071,230,47,43),
             (168,1086,224,44,41),(204,1106,217,37,34),(239,1127,208,31,28),
             (269,1140,201,27,26),(283,1146,198,28,23),(296,1150,195,24,22)],fabric)
    forearm(K,6,[(93,1086,-356,39,42),(124,1087,-402,45,46),(141,1086,-426,47,45),
             (156,1083,-445,44,41),(177,1078,-467,39,38),(201,1073,-482,31,34),
             (222,1069,-490,26,27),(238,1065,-495,26,26),(246,1064,-495,22,23)],fabric)
    if K.person:
        K.tube('Ribbing',cuff,5,[(262,1137,202,32),(280,1146,197,32),(288,1148,196,31)],10)
        K.tube('Ribbing',cuff,6,[(218,1070,-488,32),(236,1066,-493,31)],10)
    else:
        # A pale stitch picks out the diagonal turn of the Oxford cuff.
        for k in (0,5):
            seam(K,'Turnback seam','0a8bccb',5,[(88+k,1095,257),
                 (96+k,1081,278),(106+k,1055,288),(118+k,1033,284),
                 (130+k,1015,270)],.97)
    resting(K)
    grip(K,5,377,1167,177,36,1,(289,1151,196),.91 if K.person else .99)


def evening_dress(K,cotton,vest,lapel):
    # Each face of the V follows the volume of the waistcoat. The two
    # facings meet under the placket. Stitching is a high LOD overlay.
    def panel(name,material,rows,flip=False):
        n=len(rows[0])
        quads=[(i,i+n,i+n+1,i+1) for i in range(n*(len(rows)-1)) if i%n!=n-1]
        K.mesh(name,material,1,sum(rows,[]),[q[::-1] for q in quads] if flip else quads)
    bib=[(1152,183,4),(1185,189,29),(1243,190,64),
         (1290,178,90),(1320,164,75),(1347,145,53)]
    panel('Pleated bib', cotton,[
        [(x-w*.121*f*f,y,-25+w*f) for f in (-1,-.5,-.06,0,.06,.5,1)]
        for y,x,w in bib])
    for y,x in [(1203,190),(1254,190),(1304,174)]:
        K.ball('Onyx stud','3302523',1,x+2,y,-25,4.1,4.8,4.8,7,4)
    for side in (-1,1):
        def row(y,x0,w0,x1,w1):
            return [(x0,y,-25+side*w0),((x0+x1)/2+4,y,-25+side*(w0+w1)/2),
                    (x1,y,-25+side*w1)]
        rolls=[row(1131,174,0,165,1),row(1166,191,6,174,37),
               row(1224,195,43,165,93),row(1242,194,55,154,112),
               row(1287,181,76,122,136),row(1300,179,72,130,107),
               row(1330,151,63,79,110),row(1348,96,51,27,93)]
        panel('Silk shawl lapel',lapel,rolls,side<0)
        seam(K,'Silk piping','04f6471',1,[(r[0][0]+.4,*r[0][1:]) for r in rolls[1:]],1.12)
        panel('Collar wing',cotton,[
              row(1286,180,62,182,64),row(1330,156,9,165,80),
              row(1360,144,25,109,75),row(1370,110,51,78,67)],side<0)
        K.tube('Bow wing','0601722',1,[(153,1341,-25+10*side,8),(158,1340,-25+34*side,17),
               (157,1342,-25+52*side,23),(154,1342,-25+57*side,20)],10,.6)
        for s in (-1,1):
            K.tube('Bow folds','0862934',1,[(164,1341,-25,1),
                (170,1341+s*4,-25+31*side,2.9),(168,1341+s*8,-25+55*side,1.1)],5)
    K.loft('Bow knot','0721a2a',1,[(164,1326,-25,6,10),(166,1330,-25,9,14),
            (166,1352,-25,9,13),(164,1355,-25,6,10)],8)
    K.tube('Pipe pocket',lapel,1,[(115,1203,-175,5),(147,1201,-151,6),(172,1198,-118,6)],6)
    panel('Linen square',cotton,[[(126,1205,-165),(142,1204,-151),(160,1203,-134),(170,1200,-121)],
             [(124,1228,-164),(144,1215,-151),(154,1221,-137),(170,1208,-122)]])
    for i in range(4):
        x=(172,162,157,151)[i]
        y=1128-i*54
        K.ball('Buttons',K.brass,1,x,y,-25,6,7,7,7,4)
        K.ball('Stud', '3352b2a',1,x+4,y,-25,3,6,6,7,4)
    K.ball('Pin',K.brass,1,178,1251,65,5,8,8)


def timepiece(K):
    # The radial side follows the forearm pitch when the toast lifts.
    K.tube('Leather strap','0322322',5,
           [(255,1134,205,33),(259,1136,204,34),(275,1144,202,32),(279,1146,201,31)],12)
    centre=Vector((266,1139,229))
    axis=Vector((-.22,.03,.975)).normalized()
    right=Vector((.90,.46,.20)).normalized()
    north=axis.cross(right)
    def disk(label,color,profile):
        K.tube(label,color,5,[(*(centre+h*axis),r) for h,r in profile],16)
    disk('Watch case',K.brass,[(0,18),(3,22),(9,21),(10,19)])
    disk('Watch crystal','01a1c21',[(9,18),(10.5,18)])
    for i in range(12):
        a=i*tau/12
        v=sin(a)*right+cos(a)*north
        c=centre+11*axis
        seam(K,'Dial',K.brass,5,[c+(12 if i%3==0 else 14)*v,c+16*v],.85)
    c=centre+11.3*axis
    seam(K,'Hands','3fff5bd',5,[c-7*right+5*north,c,c+10*right+8*north],1.1)
