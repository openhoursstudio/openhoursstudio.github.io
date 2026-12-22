"""Facial plates shared by Kanpai, Hotaru, Kaede, Propaganda and Amagasa.
Author in head-local millimetres, lateral X / up Y / towards viewer Z.
The shader evaluates the same eight weight fields analytically. Blender saves
independent, editable shape keys and a control object per performer.
"""
from math import exp, sin, cos, pi
from pathlib import Path
from functools import lru_cache
import bpy

# Joint 2 also carries the skull, ears, spectacles, hair and nose. The rest
# identify surfaces whose displacement differs even at coincident vertices.
SKULL, LOWER, IRIS, BROW, UPPER_LID, LOWER_LID, UPPER, MOUTH, TEETH, SCLERA, TONGUE = (
    2, 3, 7, 8, 9, 10, 11, 12, 13, 14, 15)
STREET = {j:j+6 for j in range(8,16)} | {SKULL:7, LOWER:13, IRIS:12}
CHANNELS = ('jawOpen','mouthWide','mouthFunnel','lipSeal','blink','squint','brow','smile')


def features(emit, skin, lip, hair, delicate=False, senior=False, compact=False, style="kei"):
    """Raise the exposed features from the skull, with a tapered commissure,
    rolled vermilion edges, almond eye sockets and a split tarsal crease."""
    def patch(name, colour, joint, rows, flip=False, fine=False):
        n=len(rows[0])
        faces=[(a,a+1,a+1+n,a+n) for row in range(len(rows)-1)
               for a in range(row*n,row*n+n-1)]
        return emit(name,colour,joint,sum(rows,[]),[f[::-1] for f in faces] if flip else faces,fine)

    import head
    import grooming
    head.sculpt(emit,skin,style)
    # Keep both lids and the corneal meniscus through reduced detail. The
    # upper crease and receding iris pigment are additional close geometry.
    for side in (-1,1):
        count=9 if compact else 12
        almond={'kaede':.86,'hotaru':-.4,'bar':.18,'nao':1.07,'ame':.56,'kei':.08}[style]
        hood={'kaede':.8,'hotaru':-.58,'bar':-.29,'nao':.1,'ame':.4,'kei':.12}[style]
        # Lower tarsus is supported at the medial canthus. Set the
        # temporal corner according to the individual skull.
        def eye(t, h=0., depth=0.):
            x=31+16*t
            y=-10.6+(.61+.8*almond)*t+(.19*side+hood*.2)*(1-t*t)
            z=75.9-6.4*t-4.*t*t
            return side*x,y+h,z+depth
        def ribbon(name,colour,joint,funcs,fine=False):
            rows=[[eye(t,*f(t,1.-t*t)) for t in (i*2/count-1 for i in range(count+1))] for f in funcs]
            patch(name,colour,joint,rows,side<0,fine)
        def shadow(amount):
            return '1'+''.join('%02x'%round(x*q) for x,q in zip(bytes.fromhex(skin[1:]),amount))
        ribbon('Sclera','6d2b5ab',SCLERA,[
            lambda t,a:(-3.4*a-.13,-.77),lambda t,a:(.81*a,1.32*a),
            lambda t,a:(5.33*a+.12,-.72)])
        ribbon('Lower tarsus',shadow((.95,.886,.89)),LOWER_LID,[
            lambda t,a:(-5.21*a-.34,-2.73),
            lambda t,a:(-4.74*a-.36,.67-.55*t*t),lambda t,a:(-3.67*a-.13,1.13-.53*t*t)])
        ribbon('Lower rim','1965347',LOWER_LID,[
            lambda t,a:(-3.69*a-.21,1.43-.34*t*t),
            lambda t,a:(-3.11*a-.11,1.54-.34*t*t)])
        ribbon('Upper tarsus',shadow((.847,.758,.75)),UPPER_LID,[
            lambda t,a:((4.38-.21*t)*a+.15,1.1-.38*t*t),
            lambda t,a:((6.33+hood-.63*t)*a+.56,1.31*a),
            lambda t,a:((8.68+hood*.64-.24*t)*a+.95,.41+.61*a),
            lambda t,a:((9.25+hood*.64-.24*t)*a+1.033,-1.14-.81*t*t)])
        ribbon('Lash line','2271619',UPPER_LID,[
            lambda t,a:((3.95-.38*t+hood*.29)*a+.13,1.9-.67*t*t),
            lambda t,a:((5.29 if delicate else 4.83)*a+.42+.26*t,1.83-.51*t*t)])
        if not compact:
            ribbon('Lid crease','19e5845',UPPER_LID,[
                lambda t,a:((6.34+hood-.67*t)*a+.49,1.91*a),
                lambda t,a:((6.8+hood-.69*t)*a+.58,1.83*a)],True)
            ribbon('Tear line','6c78b75',LOWER_LID,[
                lambda t,a:(-3.39*a-.16,1.79-.34*t*t),
                lambda t,a:(-3.15*a-.16,1.83-.34*t*t)],True)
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
        oval('Limbus','6231716',5.92,-.55,.58,2.64,16)
        if not compact:
            oval('Amber iris','6553222',4.87,-.55,.58,2.84,12,True)
            oval('Pupil','6171014',2.71,-.55,.58,3.08,10,True)
        # The web material tracks the reflected light on the moving iris.
        oval('Wet glint','6ffecd6',.51,-.55-side*1.68,1.7,3.5,5)
        row=[]
        for x,y,z,half in [(13,12.5,81,.86),(17,13.1,80.9,2.05),(26,14.1,79,2.6),
                           (35,14.42,75.7,2.65),(43,13.22,69.6,1.64),(52,7.8,59.1,.24)]:
            half*=.58 if delicate else .78 if senior else .7
            y-=.42*(y-9.5)+1.5
            y+=dict(kaede=1.6,hotaru=-1.85,bar=-.63,nao=-2.,ame=.6,kei=-1.1)[style]*(x-29)/19
            y+=dict(kaede=.7,hotaru=-.84,bar=.6,nao=.27,ame=.4,kei=-1.33)[style]*exp(-((x-34)/11)**2)
            y+=(-.35 if delicate else -2.85 if senior else -2.2)+side*.68*(x/48.)
            y-=(1.5 if style in ('hotaru','nao') else .73)*exp(-((x-35)/13)**2)
            row.append([(side*x,y+half*f,z+(1.-abs(f))*.62) for f in (-1.,0.,1.)])
        arch=patch('Brow arch','2593629' if delicate else '2523933',BROW,
                   [list(r) for r in zip(*row)],side<0)
        fibres=arch.data.attributes.new('Fibre weave','INT','POINT').data
        fibres.foreach_set('value',[(v*34<<16)+(u*51<<8)+254
                                    for v in range(3) for u in range(6)])
        grooming.brow(emit,row,side,compact)
        if style=='hotaru':
            row=[]
            for x,y,z in [(18,-16,76.2),(26,-17.5,74.4),(33,-18.1,72.9),(40,-17,69.7),(46,-14,64.9)]:
                row.append([(side*x,y+f,z) for f in (-.19,.19)])
            patch('Under-eye fold','1bd7458',LOWER_LID,[list(r) for r in zip(*row)],side<0,True)

    # Upper and lower lip are separate shells and remain continuous at the
    # corners. Mouth interior, incisal edge and tongue each have their own
    # motion response; none of them protrudes through the lips at rest.
    steps=14 if compact else 22
    def mouth(name,colour,joint,funcs,width=1.,fine=False):
        rows=[]
        for func in funcs:
            row=[]
            for i in range(steps+1):
                t=(2*i/steps-1)*width
                up,forward=func(t,1.-t*t)
                smirk=(.16 if style in ('kaede','bar','ame') else -.11)*t
                thick={'kaede':.84,'hotaru':.9,'bar':.83,'nao':1.1,'ame':1.,'kei':.88}[style]
                if joint in (LOWER,UPPER):
                    up*=thick
                row.append((23.5*t,-65+1.07*t*t+up+smirk,
                            83.95-9.99*t*t+forward-1.01*t**6))
            rows.append(row)
        patch(name,colour,joint,rows,False,fine)

    mouth('Mouth interior','15d2527',MOUTH,[
        lambda t,a:(-.72*a-.25,-.85),lambda t,a:(.72*a+.25,-.85)])
    # An ivory arc with gently scalloped incisal edges. The jaw opens
    # underneath. Tooth roots remain concealed by the upper lip.
    mouth('Incisors','1d6b4a0',TEETH,[
        lambda t,a:(.151*a+.088*cos(19*t)+.042*sin(t*13),-.56-.65*t*t),
        lambda t,a:(.62*a+.18,-.51-.53*t*t)],.642)
    if not compact:
        mouth('Tongue','1b7615c',TONGUE,[
            lambda t,a:(-.66*a,-.7),lambda t,a:(-.19*a,-.7)],.56,True)
    mouth('Lower vermilion',lip,LOWER,[
        lambda t,a:(-5.92*a-.15,-2.76),lambda t,a:(-5.17*a-.049,.9*a-.57*t*t),
        lambda t,a:(-2.54*a-.15,1.32*a+.22-.41*t*t),lambda t,a:(-.218*a-.014,.42)])
    mouth('Cupid bow',lip,UPPER,[
        lambda t,a:(.17*a+.02,.45),lambda t,a:(2.21*a+.083,1.22*a+.14),
        lambda t,a:(a*(5.36-1.62*exp(-39*t*t))+.19,1.02*a),
        lambda t,a:(6.14*a+.5,-5.34)])

def smooth(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)))
    return t*t*(3.-2.*t)


def pad(u,v):
    # C1 compact support. Masks are evaluated on the neutral mesh so
    # individual poses remain additive at arbitrary speech/gesture mixes.
    return max(0.,1.-u*u-v*v)**2


def tissue(x,y,z,jaw,wide,purse,seal,blink,narrow,brow,smile):
    """Skin slide in local mm. Lip, tooth and gaze plates stay independent."""
    front=smooth(27,73,z)
    a=abs(x)
    s=max(-1.,min(1.,x*.125))
    lift=smile*(1.+.0024*x)
    dx=dy=dz=0.
    if y>-15:
        # Frontalis and corrugator slide together at the inner eyebrow.
        band=pad((a-18)*.023,(y-14)*.033)
        knit=pad((a-12)*.048,(y-9)*.056)
        raise_brow=brow*(1.-.003*x)
        dx-=1.26*knit*narrow
        dy+=band*(2.64*raise_brow+.47*lift)-knit*1.06*narrow
        dz+=band*.54*raise_brow+knit*.58*narrow
    if y<2:
        # The cheek bunches below the outer eye. Squint raises the
        # infraorbital pad more strongly than a small social smile.
        cheek=pad((a-37)*.029,(y+38)*.026)
        orbit=pad((a-34)*.043,(y+20)*.063)
        up=cheek*(lift+.34*narrow)
        bunch=orbit*(.9*lift+1.12*narrow+.28*blink)
        dx+=cheek*(1.94*lift+1.38*wide-.63*purse)
        dy+=3.56*up+1.07*bunch
        dz+=2.33*up+.74*bunch
    if y<-25:
        # Alar wing and oblique nasolabial groove. The groove follows
        # the corner as it spreads, the alar root rises only slightly.
        wing=pad((a-12)*.086,(y+42)*.078)
        fold=pad((a-22+.54*(y+51))*.1,(y+51)*.04)
        traction=lift+.49*wide-.34*purse
        dx+=wing*(.64*lift+.32*jaw)+fold*1.42*traction
        dy+=wing*(.94*lift+.33*narrow)+fold*1.76*traction
        dz+=wing*(.31*lift+.18*jaw)-fold*.94*traction
        # The jaw recedes on opening. Buccinator tension hollows the
        # lower cheek. Mentalis lifts the chin pad into a labial seal.
        chin=(1-smooth(-83,-56,y))*(1-smooth(22,67,a))*jaw
        hollow=pad((a-39)*.038,(y+61)*.039)
        mental=pad(x*.041,(y+82)*.067)*(.82*seal+purse)
        dx-=hollow*(.92*purse+.48*jaw)
        dy+=.88*mental-7.7*chin-hollow*1.02*jaw
        dz+=.93*mental-2.1*chin-hollow*(.95*jaw+.72*purse)
    return x+s*front*dx,y+front*dy,z+front*dz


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
        lift=smile*cut*(.94+.0024*x)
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
            z+=cut*(.5*blink+.64*smile+.32*narrow)
    elif j==BROW:
        root=1-smooth(14,53,a)
        y+=brow*(1.-.003*x)*(1.62+2.54*root)+(.96+.0024*x)*smile-1.55*narrow
        z+=.84*brow
        x-=s*1.62*narrow*root
    elif z>27 and y<45:
        if j==SKULL:
            return tissue(x,y,z,*weights)
        else:
            u=a/23.5
            cut=max(0,1-u*u)
            h=y+65-1.07*u*u
            low=float(j in (LOWER,TONGUE) or (j==MOUTH and h<0))
            y+=smile*(.68+2.92*u*u+.3*x/23.5)+.63*wide*u*u-1.84*jaw*u*u
            x*=1+.119*wide-.31*purse+.071*smile
            z+=purse*(1.4+3.42*cut)
            opening=(-2.36 if correct else 7.82*jaw+.72*smile+1.64*wide)*cut
            y+=opening*(.104-low)
            z-=low*jaw*cut*2
            if j==TEETH:
                y-=.394*opening*float(h<.4*cut+.12)
                z-=1.45*seal
            elif j==TONGUE:
                y+=.212*opening*float(h>=-.4*cut)
                z-=1.45*seal
            elif j in (LOWER,UPPER):
                inner=1-smooth(.41,3.7,abs(h))
                y+=(2*low-1)*.45*seal*cut*inner
                z+=.54*inner*seal
    return x,y,z


@lru_cache(maxsize=1)
def atlas():
    # Non-colour, linearly filtered as in atelier.js. Blender's first row
    # is the bottom row. The browser requests flipY=false.
    image=bpy.data.images.load(str(Path(__file__).resolve().parents[1]/'mimic.webp'))
    image.colorspace_settings.name='Non-Color'
    assert tuple(image.size)==(128,128)
    pixels=bytes(round(v*255) for v in image.pixels[:])
    bpy.data.images.remove(image)
    return pixels


BASIS={'jawOpen':(0,64,.107),'smile':(0,0,.209),
       'squint':(64,0,.26),'brow':(64,64,.155)}


def retarget(rest,posed,channel):
    x,y,z=rest
    if z<=24 or y>50:
        return posed
    sx,sy,weight=BASIS[channel]
    t=smooth(24,62,z)*weight/8
    u=sx+max(.008,min(.992,(x+80)/160))*64-.5
    v=sy+max(.008,min(.992,(50-y)/160))*64-.5
    pos=((127-int(v))*128+int(u))*4
    a,b=u%1,v%1
    field=atlas()
    def sample(idx):
        i=idx+pos
        return (1-b)*((1-a)*field[i]+a*field[i+4])+b*((1-a)*field[i-512]+a*field[i-508])
    return tuple(value+t*(sample(i)-128) for i,value in enumerate(posed))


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
            if 'counter' in ob:
                if c=='sealCorrective':continue
                import counter_head
                grid=counter_head.encode(ob)
                form=[counter_head.morph(p,((a*16+d//16)/4095,(b*16+d%16)/4095),ob['counter'],case)
                      for p,(a,b,d) in zip(rest,grid)]
            else:
                form=[pose(v,j,case,c=='sealCorrective') for v in rest]
            if c in BASIS and ob.get('portrait_uv'):
                form=[retarget(v,p,c) for v,p in zip(rest,form)]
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
                driver.expression='lipSeal*(.72*smile+1.64*mouthWide)/2.36'
            else:
                driver.expression=c if len(terms)==1 else c+'*(1.0-'+terms[1]+')'
            driven+=1
    print(control.name,driven,'shape keys')
