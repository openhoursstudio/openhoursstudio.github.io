"""Counter and street hands in millimetres, built in Blender at authoring time.

The dorsal and palmar faces meet at each interdigital web. The pad side
follows the changing radius of the prop. Every part uses the same joint as
the contact object. The optional pressure field shares the same vertices.
"""
from math import cos, sin, pi, tau
from mathutils import Vector as V

UP = V((0,1,0))

# From metacarpal head to fingertip. Asymmetric section and distal taper
# leave a soft pad opposite a flatter nail bed.
FOLD = (0., .19, .39, .52, .68, .78, .932, 1.)
WIDTH = (9.95, 9.0, 8.4, 8.95, 7.63, 7.92, 6.54, 3.15)
DEPTH = (11.25, 9.42, 8.95, 9.35, 7.85, 7.0, 6.7, 3.52)
SECTION = ((1,0),(.73,.75),(0,1),(-.78,.77),(-1,0),(-.78,-.77),(0,-1),(.73,-.75))
NAIL = {'1df9566':'1edac8e','1ffb88b':'1ffc4ae','1d69268':'1e4aa91',
        '1edaf87':'1fac0aa','1f0ae84':'1fdbea2','DA9777':'EDB798'}


def ring(center, outward, across, scale, k):
    return [center + outward*(d*DEPTH[k]*scale) + across*(h*WIDTH[k]*scale)
            for d,h in SECTION]


NAIL_PROFILE=((4,.71,.39,-.22),(5,.17,.74,.32),(5,.96,.82,.34),(6,.39,.75,-.13))
# A shallow nail bed with the central arch rising clear of the side folds.
# Stations are on the deformed distal phalanx. The two lateral columns
# start slightly further forward and return below the skin at the corners.
BED=((4,.79,.54,-.16),(5,.16,.84,.46),(5,.94,.88,.53),(6,.43,.68,.19))


def sculpt(rows, thumb=False):
    # Work in each phalanx frame so a pronated wrist and mirrored grip
    # share one anatomical profile. Leave the three palmar contact rails
    # alone, particularly when the vessel tapers beneath the distal pad.
    out=[]
    for k,row in enumerate(rows):
        back=(row[0]-row[4]).normalized()
        side=(row[2]-row[6]).normalized()
        scale=(row[2]-row[6]).length/(2*WIDTH[k])
        ridge=(1.82,.39,-.21,1.07,-.24,.55,.36,-.54)[k]
        narrowing=(0.,.36,.28,.09,.41,.12,-.12,-.17)[k]
        raised=[]
        for j,(d,x) in enumerate(SECTION):
            p=row[j].copy()
            if d>=0:
                # Two condyles at the proximal joint, one finer ridge
                # along the extensor tendon toward the metacarpal.
                crown=ridge*d*d
                if k==3 and j in (1,7):
                    crown+=.52
                if thumb:
                    crown+=d*(2.15,1.42,.37,0.,0.,0.,0.,0.)[k]
                p+=scale*(back*crown-side*(narrowing*x))
            raised.append(p)
        out.append(raised)
    return out


def fingertip(rows,points,faces,last):
    # A single new vertex rounds the previous octagonal end cap. Carry
    # the short edge of the nail over the tip and leave the pulp fuller.
    centre=sum(rows[-1],V())*.125
    forward=(centre-sum(rows[-2],V())*.125).normalized()
    back=(rows[-1][0]-rows[-1][4]).normalized()
    radius=(rows[-1][2]-rows[-1][6]).length*.5
    index=len(points)
    points.append(centre+radius*(.366*forward-.085*back))
    faces.extend((last[(i+1)%8],last[i],index) for i in range(8))


def fingernail(emit, skin, rows, reverse=False, indoor=True):
    # The cuticle sinks into the dorsal facet. Follow the actual four
    # support rows rather than floating a flat plate above a bent tip.
    points=[]
    for k,f,w,bias in BED if indoor else NAIL_PROFILE:
        p=[a.lerp(b,f) for a,b in zip(rows[k],rows[k+1])]
        back=(p[0]-p[4]).normalized()
        rise=back*bias
        curl=V()
        if indoor:
            axis=(rows[k+1][0]-rows[k][0]).normalized()
            curl=axis*(.94,.28,-.09,-.83)[len(points)//3]-back*(.21 if k==5 else .36)
        points.extend([p[0].lerp(p[7],w)+rise+curl,p[0]+rise,p[0].lerp(p[1],w)+rise+curl])
    faces=[(i,i+3,i+4,i+1) for i in (0,1,3,4,6,7)]
    emit('Nail',NAIL.get(skin,skin),points,[q[::-1] for q in faces] if reverse else faces,True)


def hand(emit, skin, fingers, palm, reverse=False, indoor=True):
    # Four octagons share three web points. The 26-point perimeter
    # continues onto the metacarpals, with no cap or cracks at the roots.
    points=[]
    faces=[]
    roots=[]
    caps=[]
    if indoor:
        fingers=[sculpt(rows) for rows in fingers]
    for i,rows in enumerate(fingers):
        root=[]
        for k,p in enumerate(rows[0]):
            if i and k==6:
                shared=roots[-1][2]
                points[shared]=points[shared].lerp(p,.5)
                root.append(shared)
            else:
                root.append(len(points))
                points.append(p)
        roots.append(root)
        prev=root
        for row in rows[1:]:
            curr=list(range(len(points),len(points)+8))
            points.extend(row)
            faces.extend((prev[k-1],curr[k-1],curr[k],prev[k]) for k in range(8))
            prev=curr
        if indoor:
            caps.append(prev)
        else:
            faces.append(tuple(reversed(prev)))
        fingernail(emit, skin, rows, reverse, indoor)
    for a,b in zip(roots,roots[1:]):
        faces += [(a[1],a[2],b[7]),(b[5],a[2],a[3])]
    prev=[roots[0][6],*(r[k] for r in roots for k in (7,0,1)),roots[3][2],
          *(r[k] for r in reversed(roots) for k in (3,4,5))]
    boundary=[points[x] for x in prev]
    for layer,row in enumerate(palm(boundary)):
        if indoor and layer<2:
            # The four metacarpals fan toward the roots. The valleys
            # between them shallow as they converge into the wrist.
            for j in range(1,13):
                axis=(row[j]-row[26-j]).normalized()
                amount=(1.24 if j%3==2 else -.31)*(1. if layer==0 else .43)
                row[j]+=axis*amount
        # Drop alternate samples as the form narrows into the wrist.
        n=len(row)
        seam=len(prev)==2*n
        curr=list(range(len(points),len(points)+n))
        points.extend(row)
        for k in range(n):
            if seam:
                faces.extend([(curr[k-1],prev[2*k-2],prev[2*k-1]),
                              (curr[k-1],prev[2*k-1],prev[2*k],curr[k])])
            else:
                faces.append((curr[k-1],prev[k-1],prev[k],curr[k]))
        prev=curr
    faces.append(tuple(prev))
    for rows,last in zip(fingers,caps):
        fingertip(rows,points,faces,last)
    if reverse:
        faces=[f[::-1] for f in faces]
    emit('Knuckles and fingers',skin,points,faces,False)


def free_rows(path, outward, scale):
    pts=[V(p) for p in path]
    rows=[]
    normal=V(outward)
    for i,p in enumerate(pts):
        tangent=(pts[min(7,i+1)]-pts[max(0,i-1)]).normalized()
        normal=(normal-tangent*normal.dot(tangent)).normalized()
        rows.append(ring(p,normal,normal.cross(tangent),scale,i))
    return rows


def digit(emit, skin, rows, label='Thumb', nail=True, indoor=True):
    if indoor:
        rows=sculpt(rows,label=='Thumb')
    faces=[(k*8+j,(k+1)*8+j,(k+1)*8+(j+1)%8,k*8+(j+1)%8)
           for k in range(7) for j in range(8)]
    faces.append(tuple(range(8)))
    points=sum(rows,[])
    if indoor:
        fingertip(rows,points,faces,range(56,64))
    else:
        faces.append(tuple(reversed(range(56,64))))
    emit(label,skin,points,faces,False)
    if nail:
        fingernail(emit,skin,rows,indoor=indoor)


def wrist(center,dorsal,up,length,width):
    return [center + dorsal*(width*sin(t)) - up*(length*cos(t))
            for i in range(26) for t in [tau*i/26]]


def blend(a,b,t):
    return [p.lerp(q,t) for p,q in zip(a,b)]


def hold(emit, skin, center, profile, sign, anchor, scale=1., pole=False):
    """Fit the whole wrap to a lathed surface including a slanted handle."""
    x,y,z=center
    def foot(h):
        if pole:
            return V((188-25*(h-1111)/144,h,-268+32*(h-1111)/144))
        return V((x,h,z))
    def wall(h):
        if ceramic and h<1103:
            return profile[3][1]+(h-1103)*(profile[4][1]-profile[3][1])/20
        if h<=profile[0][0]:
            return profile[0][1]
        for (a,r),(b,s) in zip(profile,profile[1:]):
            if h<=b:
                return r+(s-r)*(h-a)/(b-a)
        return profile[-1][1]
    def radial(a):
        return V((cos(a),0,-sin(a))) if pole else V((sin(a),0,sign*cos(a)))
    def place(a,h,r):
        return foot(h)+radial(a)*(wall(h)+r)
    def protect(p):
        # Inner faces have a chord between samples. Reserve a little
        # space for the chord and the final 1/12 mm stream quantisation.
        c=foot(p.y)
        d=p-c
        return c+d.normalized()*max(d.length,wall(p.y)+(.32 if not ceramic else .52+max(0,1116-p.y)*.072))
    ceramic=profile[0][0]==1084
    size=wall(y)
    bowl=size>60
    fingers=[]
    for i in range(4):
        width=(.841,.969,1.,.947)[i]*scale
        start=(-.45,-.30,-.253,-.23)[i] if not pole else (-.43,-.31,-.26,-.29)[i]
        h0=y+(-26.0,-9.3,9.6,28.3)[i]*scale
        length=(58,75,82,74)[i]*scale
        arc=length/(wall(h0)+9)
        if pole:
            arc=(2.08,2.45,2.63,2.44)[i]
        if bowl:
            arc=min(arc, .87+.015*i)
        rows=[]
        for k,f in enumerate(FOLD):
            a=start+f*arc
            h=h0+(2.4*sin(pi*f)+(-4.2,-2.7,-1.6,1.7)[i]*f)*scale
            if ceramic:
                h+=4.6*(1-i*.3)
            if pole:
                h=h0+3*sin(pi*f)-3*f
            lift=(14.8,10.8,10.5,10.22,8.6,7.98,7.02,5.3)[k]*width
            slope=(wall(h+10)-wall(h-10))*.05
            n=radial(a)
            p=place(a,h,lift*(1+slope**2)**.5)
            rows.append([protect(q) for q in ring(p,(n-slope*UP).normalized(),
                       (UP+slope*n).normalized(),width,k)])
        fingers.append(rows)

    a=V(anchor)
    if pole:
        dors=V((.94,.10,-.19)).normalized()
        up=V((.1,.746,.658)).normalized()
        elbow=V((-.18,.53,-.819)).normalized()
    else:
        dors=V((-.20,0,sign)).normalized()
        up=UP
        elbow=V((.94,.26,.23*sign))
    def palm(edge):
        heel=wrist(a+5*elbow,dors,up,26.7*scale,21.7*scale)
        mid=wrist(a.lerp(place(-.48,y,14),.56),dors,up,36*scale,19.5*scale)
        # Pull the saddle behind the knuckles. Round out the thenar pad.
        yield [protect(p) for p in blend(edge,mid,.32)]
        yield [protect(p) for p in mid]
        yield [protect(p) for p in heel]
        yield [protect(p) for p in wrist(a-10*elbow,dors,up,19*scale,16*scale)[::2]]
    hand(emit,skin,fingers,palm,sign<0,indoor=not pole)
    # The thumb turns out of the grip plane and wraps the opposing wall.
    if pole:
        path=[(202,1221,-212),(195,1230,-211),(181,1240,-207),
              (164,1244,-208),(152,1243,-211),(143,1240,-216),
              (143,1237,-227),(143,1235,-232)]
    else:
        thumb_arc=min(1.63,63/(size+10))
        path=[place(-.82-t*thumb_arc,y+scale*h,r*scale) for t,h,r in zip(
            FOLD,(11,17,24,28,31,32,30,28),(17,14,12.2,12.,10.5,9.1,8.53,6.5))]
        path[0]=path[0].lerp(a,.52)
    rows=free_rows(path,(0,.95,.3) if pole else (-.66,.81,0),1.16*scale)
    digit(emit,skin,[[protect(q) for q in row] for row in rows],indoor=not pole)

def pour(emit, skin, arm):
    # The middle and ring fingers guide the shank against the thumb.
    # Leave room to roll the barspoon under the index finger.
    fingers=[]
    for i,path in enumerate((
        [(308,1250,40),(317,1250,34),(323,1250,25),(325,1252,18),
         (324,1255,10),(319,1257,5),(313,1259,3),(309,1260,3)],
        [(311,1266,38),(324,1266,32),(332,1267,24),(335,1269,16),
         (332.6,1272,6),(329.3,1274,-2),(327,1275,-8),(322,1275,-10)],
        [(312,1285,40),(325,1285,35),(331.7,1286,25),(333.2,1287,14),
         (335,1289,5),(331,1291,-3),(325,1294,-8),(320,1294,-9)],
        [(308,1303,45),(325.5,1304,42),(334.7,1306,31),(335,1308,20),
         (335,1309,11),(332,1310,4),(327,1311,0),(322,1311,-3)])):
        fingers.append(free_rows(path,(.47,-.07,.86),(.78,.905,.982,.924)[i]))
    def palm(edge):
        dors=V((.58,-.04,.76)).normalized()
        up=V((-.33,.91,.32)).normalized()
        middle=wrist(V((291,1269,51)),dors,up,36,21)
        yield middle
        yield wrist(V((274,1252,56)),dors,up,30,22)
        # Continue the actual skin sheet all the way to the elbow. A
        # separate capped wrist would bake a dark crease around the arm.
        path=[V(p[:3]) for p in arm]+[V((274,1252,56))]
        for k in reversed(range(len(arm))):
            d=(path[k+1]-path[max(0,k-1)]).normalized()
            up=(up-d*up.dot(d)).normalized()
            yield wrist(path[k],d.cross(up),up,*arm[k][3:])[::2]
    hand(emit,skin,fingers,palm)
    digit(emit,skin,free_rows([(279,1265,45),(279,1281,34),(285,1294,27),
          (292,1302,24),(299,1309,23),(305,1313,24),
          (313.6,1314,30),(317.1,1314,31)],(-.39,.86,-.21),1.165))


def grasp(K,joint,x,y,z,radius,sign,anchor,scale,bowl):
    if bowl:
        contour=[(1084+h,r*radius) for h,r in [
            (0,.39),(7,.47),(12,.49),(19,.68),(39,.89),(60,.98),
            (67,1.),(72,1.+1/radius),(77,1.)]]
    elif sign>0:
        contour=[(1112,34),(1236,38)]
    else:
        contour=[(1113,40),(1218,47)]
    def emit(name,tint,v,f,fine):
        K.mesh(name,tint,joint,v,f,fine)
    hold(emit,K.skin,(x,y,z),contour,sign,anchor,scale)


def umbrella(mesh, skin):
    def emit(name,tint,v,f,fine):
        mesh(name,v,f,5,tint)
    hold(emit,skin,(0,1227,0),[(1111,16),(1255,18)],1,(214,1185,-201),.962,True)


# Optional indoor articulation. The shipping layout keeps one ordinary
# vertex stream. The base pose stays in the Blender masters. At export
# bake each phalanx's range of motion into its available material bytes.
def articulations(objects):
    """Return tagged displacement fields keyed by Blender mesh and vertex."""
    from mathutils import Quaternion
    groups={}
    motions={}
    spoon='Spoon' in objects
    seated='Cut crystal' in objects
    for ob in sorted(objects,key=lambda o:o.name):
        key=ob.name.partition('.')[0]
        if key not in {'Finger','Thumb','Nail','Knuckles and fingers'}:
            continue
        groups.setdefault(ob['joint'],{}).setdefault(key,[]).append(ob)
    for joint,parts in groups.items():
        hand_id=joint%16
        rest=hand_id==6
        tool=hand_id==4 and spoon
        polish=hand_id==4 and not spoon
        grip=hand_id==5
        mirrored=seated and joint>=16
        assert len(parts['Nail'])==5
        def local(pt):
            # Staff are already facing the camera. The guests animate in
            # a common pre-mirror, pre-height-scaled frame.
            x,y,z=pt
            return V((-x if mirrored else x,z/.93 if mirrored else z,-y))*1000
        def assign(ob,index,part,vector):
            payload=motions.setdefault(ob.name,{})
            q=bytes(max(1,min(255,round(v*16)+128)) for v in vector)
            payload[index]=(32+part*8+digit_id,q)
        for digit_id in range(5):
            thumb=digit_id==4
            joined=not thumb and 'Knuckles and fingers' in parts
            finger=parts['Thumb'][0] if thumb else (
                parts['Knuckles and fingers'][0] if joined else parts['Finger'][digit_id])
            nail=parts['Nail'][digit_id]
            base=63*digit_id if joined else 0
            verts=finger.data.vertices
            # Skip the root row which shares a web with the next digit.
            rows={k:[local(verts[base+k*8+j].co) for j in range(8)] for k in range(1,8)}
            centers={k:sum(row,V())*.125 for k,row in rows.items()}
            motion={}
            for k,row in rows.items():
                outward=(row[0]-row[4]).normalized()
                tangent=(centers[min(7,k+1)]-centers[max(1,k-1)]).normalized()
                hinge=tangent.cross(outward).normalized()
                strength=(.81,1.,.94,.87,.65)[digit_id]
                for j,p in enumerate(row):
                    dorsal=max(0.,SECTION[j][0])
                    lift=(0,.28,.69,1.,.8,.28,.07,0)[k]
                    # Relax the bent finger about the proximal and distal
                    # joints, preserving the root. Leave the load-bearing
                    # side of the curved pads registered against the prop.
                    amount=.052 if grip else .043
                    if rest:
                        amount=.121
                    elif tool and digit_id in (0,3):
                        amount=.104
                    delta=V()
                    for index,ratio in ((1,.46),(3,.76),(5,.48)):
                        if k>index:
                            arm=p-centers[index]
                            delta+=Quaternion(hinge,amount*strength*ratio)@arm-arm
                    if grip or tool or polish:
                        # Pinned surfaces use the authored contact pose as
                        # a hard limit. Tension is still visible above the pad.
                        if grip:
                            delta*=.54*dorsal
                        elif tool and digit_id in (1,2,4):
                            delta*=.38*dorsal
                        elif polish:
                            delta*=.49
                    delta+=outward*(dorsal*lift*(.65 if rest else 1.04))
                    motion[k,j]=delta
                    part=2 if k in (2,3,5) and dorsal else 3 if k>=5 else 0
                    # Compact draw omits the raised nail. A pale central
                    # support keeps a hint of nail colour on those hands.
                    if k==6 and j==0:
                        part=7
                    assign(finger,base+k*8+j,part,delta)
            if joined:
                # The extensor tendons surface between the web and wrist.
                for section,factor in enumerate((1.,.49)):
                    idx=253+26*section+digit_id*3+2
                    tendon=verts[idx].normal
                    assign(finger,idx,1,-.00076*factor*local(tendon))
            # The nail follows its three dorsal support columns and cannot
            # slide sideways independently of the fingertip.
            cap=len(verts)-4+digit_id if joined else 64
            assign(finger,cap,3,sum((motion[7,j] for j in range(8)),V())*.125)
            for i,(k,t,w,_) in enumerate(BED):
                axis=motion[k,0].lerp(motion[k+1,0],t)
                for col,j in enumerate((7,0,1)):
                    edge=motion[k,j].lerp(motion[k+1,j],t)
                    assign(nail,3*i+col,(5,4,4,6)[i],axis.lerp(edge,w))
    return motions
