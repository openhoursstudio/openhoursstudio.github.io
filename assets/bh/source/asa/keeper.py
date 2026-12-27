"""Opening the shop. Orthographic portrait in mm-like plate coordinates, Y down.
Each cross section has a shoulder-to-camera depth independent of its projected
width. Drapery follows the pelvis; the two hands run on the bamboo rail.
"""
import numpy as np
from math import sin, cos, pi, sqrt

def ease(a,b,x):
    k = np.clip((x-a)/(b-a),0,1)
    return k*k*(3-2*k)

def reach(t,a,b,c,d):
    return float(ease(a,b,t)-ease(c,d,t))

def sections(rows, depth, width, n=None, m=32):
    # Elliptical sections with denser samples near silhouette & fitted landmarks.
    rows = np.array(rows)
    Y = rows[:,0]
    v = np.unique(np.concatenate([Y, np.linspace(Y.min(), Y.max(), n or int((Y.max()-Y.min())/4)+1)]))
    mid, edge = [np.interp(v,Y,z)[:,None] for z in rows[:,1:3].T]
    u = np.linspace(-np.pi/2,np.pi/2,m+1)[None,:]
    front = np.cos(u)
    z = np.interp(v,Y,rows[:,3])[:,None] if rows.shape[1]>3 else depth
    return ((mid+edge)*.5+(edge-mid)*.5*np.sin(u),v[:,None]+0*u,z+width*front+0*v[:,None],front)

# Closely spaced landmarks on the flyaway hairs and folds on the rolled cuffs.
fittings = {
'Low apron': ([(351,1030,1140),(361,1029,1141),(373,1022,1142),(386,1020,1143),(392,1022,1145),
    (400,1015,1149),(421,1007,1158),(434,1004,1160),(442,1001,1161),(451,1003,1164),
    (475,999,1167),(532,997,1176),(596,996,1181),(650,995,1186),(684,993,1188),
    (716,993,1184),(767,992,1186),(776,1003,1161),(781,1021,1160),(785,1068,1112)],62,53),
'Ankles': ([(755,1022,1118),(781,1025,1113),(802,1029,1106),(818,1031,1108),
    (835,1027,1110),(855,1025,1110)],36,12),
'Blouse': ([(225,1034,1074),(229,1013,1085),(233,1005,1105),(239,996,1124),(245,991,1141),
    (255,988,1146),(265,987,1150),(275,990,1155),(288,995,1148),(299,999,1146),
    (311,1003,1145),(323,1009,1145),(338,1008,1144),(348,1007,1142),(355,1011,1140),
    (367,1018,1133),(374,1029,1115)],76,54),
'Neck': ([(180,1021,1069),(208,1020,1074),(230,1015,1076),(240,1012,1079),(254,1033,1075)],80,36),
'Chignon': ([(119,1025,1045),(121,1014,1052),(125,1006,1059),(132,998,1068),(146,987,1076),
    (155,983,1079),(169,981,1082),(179,984,1083),(185,986,1084),(191,983,1082),(202,985,1079),
    (208,989,1071),(217,997,1072),(221,1008,1064),(226,1026,1053),(228,1034,1046)],129,57,38,44),
'Left forearm': ([(84,1121,1127,14),(86,1114,1131,14),(89,1105,1133,15),(94,1097,1135,16),
    (101,1094,1131,17),(113,1093,1124,19),(122,1090,1111,24),(145,1075,1098,31),
    (179,1055,1087,38),(217,1024,1064,45),(245,1009,1048,50)],0,16,43),
'Right hand': ([(58,1259,1261,12),(60,1253,1264,12),(62,1243,1264,12),(66,1234,1265,12),
    (71,1228,1263,13),(79,1224,1259,15),(92,1223,1252,18),(102,1221,1244,20),
    (114,1217,1240,22),(132,1210,1237,24),(155,1199,1231,31),(180,1188,1222,38),
    (200,1172,1211,40),(209,1168,1203,47)],0,17,45),
'Sleeve': ([(163,1193,1203,54),(166,1186,1209,55),(171,1180,1214,56),(177,1176,1216,57),
    (183,1175,1219,58),(187,1167,1220,59),(201,1149,1221,60),(211,1138,1216,62),
    (221,1114,1209,64),(226,1101,1204,65),(234,1094,1199,67),(243,1092,1196,70),
    (256,1093,1184,75),(271,1098,1168,79),(288,1105,1148,81),(312,1100,1145,86),
    (327,1100,1129,87)],0,36,47,44)
}
rest = {name: sections(*params) for name,params in fittings.items()}

def solve(shoulder, wrist, pole, arm, forearm):
    # Two link IK; bend towards the elbow pole, preserve the two segment lengths.
    S, W, P = map(np.array, (shoulder,wrist,pole))
    v = W-S
    d = np.linalg.norm(v)
    u = v / d
    p = P - S - np.dot(P-S,u)*u
    a = (arm*arm - forearm*forearm + d*d)/(2*d)
    return S + u*a + p*sqrt(max(0,arm*arm-a*a))/np.linalg.norm(p)

def elbow(side, shoulder, hand):
    S = np.array([1117,254,96] if side else [1017,259,92])
    H = np.array([1234,99,21] if side else [1105,117,18])
    E = np.array([1194,201,57] if side else [1022,176,35])
    return solve(S+shoulder,H+hand,E,np.linalg.norm(E-S),np.linalg.norm(E-H))-E

def keeper(t):
    if t is None:
        for name,(x,y,z,_) in rest.items():
            yield name,np.stack([x,y,z],axis=-1),np.ones_like(x)
        return
    t %= 12
    a = t*pi/6
    lean = reach(t,.58,2.77,4.14,6.27)
    check = reach(t,2.1,3.54,4.61,6.02)
    tidy = reach(t,5.1,6.4,8.52,10.26)
    pull = reach(t,1.08,2.67,6,8.04)
    breathe = sin(a*3-.51) + .25*sin(a*5)
    hip = 7*lean - 8*tidy + 1.6*sin(a*2)
    chest = np.array([10*lean-10*tidy+1.5*sin(a*2), -4*lean+2*check-1.6*breathe-2*tidy, -6*lean+5*check-5*tidy])
    r = 22*pull + 1.7*reach(t,2.86,3.2,3.55,3.97)
    l = -12*reach(t,5.46,6.67,8.91,10.84)
    right, left = np.array([r,-.196*r,0]),np.array([l,-.174*l,0])
    er, el = elbow(True,chest,right),elbow(False,chest,left)
    nod = .055*check - .036*tidy - .018*sin(a*2)
    yaw = .075*lean - .085*tidy + .022*sin(a*3)
    for name,(x,y,z,front) in rest.items():
        xyz = np.stack([x,y,z],axis=-1)
        X,Y,Z = xyz.transpose(2,0,1)
        m = np.ones_like(x)
        if name == 'Low apron':
            w = 1-ease(440,840,y)
            sway = (np.sin(3*a-y*.011) + .55*np.sin(5*a-.009*y))*ease(474,751,y)
            X += hip*(.20+.80*w)+2.2*sway + .032*(z-94)*w*lean
            Y += (x-1080)*.014*(lean-tidy)*w + .72*sway
            Z += -4*lean*w+2.7*np.sin(.055*x+3*a-y*.007)*ease(410,669,y)
            m += .056*ease(420,664,y)*np.cos(.071*x+3*a-y*.012)*front
        elif name == 'Ankles':
            X += hip*.24*(1-ease(771,824,y))
        elif name == 'Chignon':
            # Small independent head rotation about C1, bun follows through.
            X += chest[0] + (z-111)*yaw - (y-226)*nod + 1.6*check
            Y += chest[1] + (x-1040)*nod + 3*check - 1.5*tidy
            Z += chest[2] - (x-1047)*yaw
            m += .06*check*(1-front)
        elif name == 'Neck':
            xyz += chest
            X += (z-111)*yaw*ease(245,198,y)
        elif name == 'Blouse':
            w = ease(244,374,y)
            xyz += chest*(1-w[:,:,None]) + np.array([hip,0,-4*lean])*w[:,:,None]
            X += breathe*(x-1076)*.01*front
            Y += .013*(x-1060)*(tidy-lean)
            Z += 2.4*breathe*front
            m += .025*np.sin(.18*y+.058*x+a*3)
        else:
            if name == 'Sleeve':
                w = ease(1110,1186,x)*ease(303,225,y)
                xyz += chest + (er-chest)*w[:,:,None]
                # Sleeve tension runs towards the elbow; crease occlusion lags.
                fold = np.sin(.23*x+.12*y + 1.14*pull - .9*lean)
                Y += 1.3*fold*front*w
                Z += 3*fold*w
                m += .052*np.cos(.23*x+.12*y + 1.14*pull-.9*lean)*front*w
            else:
                hand, e, y0 = (right,er,95) if name=='Right hand' else (left,el,110)
                w = .4*ease(y0,y0+88,y)+.6*np.clip((y-y0+8)/100,0,1)
                xyz += hand + (e-hand)*w[:,:,None]
                m += .045*(e[2]/10)*front
        yield name,xyz,m
