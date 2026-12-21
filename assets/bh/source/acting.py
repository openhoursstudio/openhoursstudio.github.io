"""Facial plates shared by Kanpai, Hotaru, Kaede, Propaganda and Amagasa.
Author in head-local millimetres, lateral X / up Y / towards viewer Z.
The shader evaluates the same eight weight fields analytically. Blender saves
independent, editable shape keys and a control object per performer.
"""
from math import exp, sin, cos, pi
import bpy

# Joint 2 also carries the skull, ears, spectacles, hair and nose. The rest
# identify surfaces whose displacement differs even at coincident vertices.
SKULL, LOWER, IRIS, BROW, UPPER_LID, LOWER_LID, UPPER, MOUTH, TEETH, SCLERA, TONGUE = (
    2, 3, 7, 8, 9, 10, 11, 12, 13, 14, 15)
STREET = {j:j+6 for j in range(8,16)} | {SKULL:7, LOWER:13, IRIS:12}
CHANNELS = ('jawOpen','mouthWide','mouthFunnel','lipSeal','blink','squint','brow','smile')


def features(emit, skin, lip, hair, delicate=False, senior=False, compact=False):
    """Raise the exposed features from the skull, with a tapered commissure,
    rolled vermilion edges, almond eye sockets and a split tarsal crease."""
    def patch(name, colour, joint, rows, flip=False, fine=False):
        n=len(rows[0])
        faces=[(a,a+1,a+1+n,a+n) for row in range(len(rows)-1)
               for a in range(row*n,row*n+n-1)]
        emit(name,colour,joint,sum(rows,[]),[f[::-1] for f in faces] if flip else faces,fine)

    # Sweep a tapered nose patch back into the cheek and glabella. A pair of
    # shallow alar folds frames each nostril instead of a separate sphere.
    width=.845 if delicate else 1.005 if senior else .92
    bridge=[]
    for y,profile in [
        (-49,(78,77,77,76,75,74,72)),(-46,(87,86,84,83,82,81,76)),
        (-43,(93,91,89,89,88,85,76)),(-40,(97,96,92,89,90,86,76)),
        (-36,(99,98,94,89,87,84,76)),(-32,(97,96,92,87,84,82,76)),
        (-24,(92,91,87,84,81,78,73)),(-15,(87,86,83,80,78,75,71)),
        (-7,(84,83,80,78,76,73,70)),(2,(82,81,80,79,77,74,71)),
        (9,(81.6,81,80,79,77,75,72)),(16,(79,79,79,78,77,75,72))]:
        row=[]
        for k in range(-6,7):
            d=profile[abs(k)]
            d+=(.85 if senior else -1.65 if delicate else 0.)*max(0,(d-82)/17)
            flare=.72+.28*max(0,1-abs(y+40)/14)
            radius=width*flare*k*2.92
            if y>=-15:
                d-=max(0,1-abs(y+6)/21)*(1.35+.5*abs(k))
            row.append((radius,y,d))
        bridge.append(row)
    patch('Nasal bridge','8'+skin[1:],SKULL,bridge)
    for s in (-1,1):
        rows=[]
        for offset in (-1.,1.):
            rows.append([(s*.91*width*x,y+offset*h,z+offset*h)
                for x,y,z,h in [(5,-44.8,89.2,.22),(7.3,-43.7,89.7,.98),
                                (9.3,-43.1,89.4,1.18),(11.5,-43.2,88.7,.66),
                                (12.7,-43.7,87.1,.12)]])
        patch('Nostril','16c332b',SKULL,rows,s<0)

    # The mobile silhouette keeps both lids, iris and brow. The tear line,
    # corneal highlights and upper fold are a second LOD index range.
    for side in (-1,1):
        count=8 if compact else 10
        def eye(t, h=0., depth=0.):
            x=31+16*t
            y=-10.6+1.4*t+(.82 if delicate else -.34 if senior else 0.)*t
            z=75.9-6.4*t-4.*t*t
            return side*x,y+h,z+depth
        def ribbon(name,colour,joint,funcs,fine=False):
            rows=[[eye(t,*f(t,1.-t*t)) for t in (i*2/count-1 for i in range(count+1))] for f in funcs]
            patch(name,colour,joint,rows,side<0,fine)
        ribbon('Sclera','6e2c6b2',SCLERA,[
            lambda t,a:(-3.2*a-.25,-.4),lambda t,a:(.9*a,1.4*a),
            lambda t,a:(5.6*a+.25,-.4)])
        ribbon('Lower rim','1c68268',LOWER_LID,[
            lambda t,a:(-4.8*a-.3,-4.6),
            lambda t,a:(-3.55*a-.2,1.),lambda t,a:(-3.05*a-.1,1.1)])
        ribbon('Upper tarsus',skin,UPPER_LID,[
            lambda t,a:(5.05*a+.2,1.),
            lambda t,a:(7.6*a+1.,1.65*a),
            lambda t,a:(11.8*a+1.4,-3.)])
        ribbon('Lash line','2271619',UPPER_LID,[
            lambda t,a:(3.82*a+.1,1.8),
            lambda t,a:((6.1 if delicate else 5.52)*a+.7,1.6)])
        if not compact:
            ribbon('Lid crease','1b87663',UPPER_LID,[
                lambda t,a:(8.1*a+.6,1.95*a),
                lambda t,a:(8.9*a+.68,1.72*a)],True)
            ribbon('Tear line','6efc7a2',LOWER_LID,[
                lambda t,a:(-3.36*a-.35,1.23),
                lambda t,a:(-3.1*a-.2,1.25)],True)
        # Clipped iris with limbal ring, lighter lower half, pupil and glint.
        def oval(name,colour,radius,dx,dy,dz,count=10,fine=False):
            def position(x,y):
                t=(x+dx)/16
                return eye(t,max(-2.96,min(4.9,y+dy)),dz-.034*x*x-.035*y*y)
            vs=[position(0,0)]
            vs.extend(position(radius*cos(i*2*pi/count),radius*sin(i*2*pi/count))
                      for i in range(count))
            fs=[(0,i+1,(i+1)%count+1) for i in range(count)]
            emit(name,colour,IRIS,vs,[f[::-1] for f in fs] if side<0 else fs,fine)
        oval('Limbus','6271614',5.25,-.6,1.2,2.45,12)
        if not compact:
            oval('Amber iris','66c3826',4.28,-.6,.94,2.69,12,True)
            oval('Pupil','6171014',2.69,-.6,1.12,3.14,10,True)
        oval('Catchlight','6fff8d5',1.17,-.6-side*1.57,2.15,3.7,6)
        row=[]
        for x,y,z,half in [(12,10.8,81,.8),(17,12.1,80.9,2.55),(26,15,79,3.2),
                           (35,16.1,75.7,3.2),(43,14.7,69.6,2.06),(52,9.,59.1,.3)]:
            half*=.86 if delicate else 1.25 if senior else 1
            y+=(1.4 if delicate else -.8 if senior else 0.)+side*.52*(x/48.)
            row.append([(side*x,y+half*f,z+(1.-abs(f))*1.2) for f in (-1.,0.,1.)])
        patch('Brow arch',hair,BROW,[list(r) for r in zip(*row)],side<0)
        if not compact:
            row=[]
            for x,y,z in [(18,-16,77.7),(26,-17.5,76.),(33,-18.1,73.9),(40,-17,70.7),(46,-14,66.9)]:
                row.append([(side*x,y+f,z) for f in (-.47,.47)])
            patch('Under-eye fold','1d38a68',LOWER_LID,[list(r) for r in zip(*row)],side<0,True)

    # Upper and lower lip are separate shells and remain continuous at the
    # corners. Mouth interior, incisal edge and tongue each have their own
    # motion response; none of them protrudes through the lips at rest.
    steps=10 if compact else 14
    def mouth(name,colour,joint,funcs,width=1.,fine=False):
        rows=[]
        for func in funcs:
            row=[]
            for i in range(steps+1):
                t=(2*i/steps-1)*width
                up,forward=func(t,1.-t*t)
                row.append((26*t,-65+3.3*t*t+up,84.35-7.1*t*t+forward))
            rows.append(row)
        patch(name,colour,joint,rows,False,fine)

    mouth('Mouth interior','1331016',MOUTH,[
        lambda t,a:(-.63*a-.2,-1.06),lambda t,a:(.62*a+.2,-1.06)])
    mouth('Incisors','1e8c8a0',TEETH,[
        lambda t,a:(.17*a+.12,-.72),lambda t,a:(.62*a+.18,-.72)],.68)
    if not compact:
        mouth('Tongue','19f4544',TONGUE,[
            lambda t,a:(-.66*a,-.7),lambda t,a:(-.19*a,-.7)],.56,True)
    mouth('Lower vermilion',lip,LOWER,[
        lambda t,a:(-7.2*a-.3,-5.9),lambda t,a:(-4.7*a-.2,1.15*a),
        lambda t,a:(-2.3*a-.1,2.27*a+.2),lambda t,a:(-.62*a-.02,.4)])
    mouth('Cupid bow',lip,UPPER,[
        lambda t,a:(.42*a+.02,.4),lambda t,a:(2.27*a+.1,2.28*a+.2),
        lambda t,a:(a*(5.36-1.62*exp(-39*t*t))+.19,1.02*a),
        lambda t,a:(6.14*a+.5,-5.34)])
    if not compact:
        mouth('Lower lip highlight','1ed9678',LOWER,[
            lambda t,a:(-3.7*a,2.28*a+.56),lambda t,a:(-3.05*a,2.4*a+.56)],.4,True)

def smooth(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)))
    return t*t*(3.-2.*t)


def pose(v,j,weights,correct=False):
    """Shape deltas use local mm. Keep aligned to facial.js, including
    the active lid and lip corrective weights at blended poses."""
    x,y,z=v
    a=abs(x)
    s=-1 if x<0 else 1
    jaw,wide,purse,seal,blink,narrow,brow,smile=weights
    if j in (IRIS,UPPER_LID,LOWER_LID,SCLERA):
        u=(a-31)/16
        cut=max(0,1-u*u)
        h=y+10.6-1.4*u
        lift=smile*cut*.94
        if j in (IRIS,SCLERA):
            y+=lift-(h+.91*cut)*(blink+.53*narrow)
            z-=8.2*blink+1.5*narrow
        elif j==UPPER_LID:
            roll=(1-smooth(5.5,11,h))*(5.18*cut+.13)
            y+=lift-roll*(blink+.41*narrow)
            z+=.76*blink*cut
        else:
            rim=cut*(1-smooth(3.5,8,-h))
            y+=lift+rim*(2.21*blink+1.71*narrow)+.62*smile*cut
            z+=.5*cut*(blink+smile)
    elif j==BROW:
        root=1-smooth(14,53,a)
        y+=brow*(2.46+3.78*root)+.96*smile-1.55*narrow
        z+=.84*brow
        x-=s*1.62*narrow*root
    elif z>27 and y<35:
        if j==SKULL:
            front=smooth(27,73,z)
            chin=front*(1-smooth(-83,-56,y))*(1-smooth(22,67,a))*jaw
            cheek=front*max(0,1-.45*(((a-36)*.045)**2+((y+40)*.035)**2))
            up=cheek*(smile+.41*narrow)
            browPad=front*(1-smooth(3,22,abs(y-12)))*(1-smooth(34,65,a))
            y+=-11.1*chin+up*3.64+1.9*brow*browPad
            z+=-3.2*chin+up*2.64
            x+=s*cheek*(smile*1.83+wide*1.55)
        else:
            u=a/26
            cut=max(0,1-u*u)
            h=y+65-3.3*u*u
            low=float(j in (LOWER,TONGUE) or (j==MOUTH and h<0))
            y+=smile*(.87+4.41*u*u+.34*x/26)+1.14*wide*u*u-2.6*jaw*u*u
            x*=1+.158*wide-.32*purse+.089*smile
            z+=purse*(1.4+3.42*cut)
            opening=(-4.07 if correct else 11.65*jaw+1.49*smile+2.58*wide)*cut
            y+=opening*(.104-low)
            z-=low*jaw*cut*2
            if j==TEETH:
                y-=.23*opening*float(h<.4*cut+.12)
            elif j==TONGUE:
                y+=.164*opening*float(h>=-.4*cut)
            elif j in (LOWER,UPPER):
                inner=1-smooth(.41,3.7,abs(h))
                y+=(2*low-1)*.45*seal*cut*inner
                z+=.54*inner*seal
    return x,y,z


def keys(collection,style,origin=None):
    """Single controller for each role. Sparse keys, no empty channels;
    jaw and squint are gated by lip seal and blink via Blender drivers."""
    if style=='street':
        center=(0,.124,1.554)
        idx=(0,2,1)
        scale=(1.,1.,1.)
    elif style=='service':
        center=(0,-.099,1.508)
        idx=(0,2,1)
        scale=(1.,1.,-1.)
    else:
        base,depth,height,sign=origin
        center=((base+99*sign)*.001,-(depth-25)*.001,(764+744*height)*.001)
        idx=(1,2,0)
        scale=(-1.,height,sign)
    control=bpy.data.objects.new('Expression · '+collection.name,None)
    control.empty_display_type='PLAIN_AXES'
    control.empty_display_size=.029
    control.location=center
    collection.objects.link(control)
    for c in CHANNELS:
        control[c]=0.
        control.id_properties_ui(c).update(min=-1. if c=='brow' else 0.,max=1.)
    street={v:k for k,v in STREET.items()}
    def local(p):
        return tuple((p[i]-center[i])*1000/s for i,s in zip(idx,scale))
    def world(p):
        v=list(center)
        for i,s,x in zip(idx,scale,p):
            v[i]+=x*.001*s
        return v
    driven=0
    for ob in collection.objects:
        if ob.type!='MESH':
            continue
        j=street.get(ob.get('zone')) if style=='street' else ob['joint']%16
        if j not in STREET:
            continue
        rest=[local(v.co) for v in ob.data.vertices]
        # Cancel just the vertical aperture from smile and spread when
        # pronouncing M, B or P. Keep the horizontal stretch unchanged.
        for i,c in enumerate(CHANNELS+('sealCorrective',)):
            case=[float(i==k) for k in range(8)]
            form=[pose(v,j,case,c=='sealCorrective') for v in rest]
            if all(abs(a-b)<.025 for v,w in zip(rest,form) for a,b in zip(v,w)):
                continue
            if not ob.data.shape_keys:
                ob.shape_key_add(name='Basis',from_mix=False)
            k=ob.shape_key_add(name=c,from_mix=False)
            if c=='brow':
                k.slider_min=-1.
            for vert,p in zip(k.data,form):
                vert.co=world(p)
            driver=k.driver_add('value').driver
            terms=[c]
            if c=='jawOpen':
                terms.append('lipSeal')
            elif c=='squint':
                terms.append('blink')
            elif c=='sealCorrective':
                terms=['lipSeal','smile','mouthWide']
            for name in terms:
                var=driver.variables.new()
                var.name=name
                var.targets[0].id=control
                var.targets[0].data_path='["'+name+'"]'
            if c=='sealCorrective':
                driver.expression='lipSeal*(1.49*smile+2.58*mouthWide)/4.07'
            else:
                driver.expression=c if len(terms)==1 else c+'*(1.0-'+terms[1]+')'
            driven+=1
    print(control.name,driven,'shape keys')
