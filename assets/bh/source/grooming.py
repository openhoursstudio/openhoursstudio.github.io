"""Swept, tapered hair cards for the counter and street rigs.

Local millimetres, Y up, Z towards the eyes. The dark scalp and major locks
are in the short mesh. Less than a pixel at street distance, stray hairs
share longer opaque ribbons in the close version instead of alpha layers.
"""
from math import sin, cos, pi, tau, asin, exp
from random import Random
from mathutils import Vector as V

# Same hair response group as the authored brow strip.
PALETTE = {
    'kei': ('2151113','21f1816','22b2020','2342724','2443836'),
    'nao': ('2231212','22b1614','2351c19','23f2420','24c2a1f'),
    'bar': ('2191211','2231c1a','22c2220','2362c2c','2473d39'),
    'kaede': ('2211311','22a1916','235211c','23b2520','2483028'),
    'hotaru': ('21b1615','2221c1c','22f2928','23b3533','24c4440'),
    'ame': ('2211617','229191b','2301d1b','23e2b26','2473228'),
}


def brow(emit, row, side, compact):
    """Lay short, separate eyebrow tufts over the existing animated arch."""
    if compact:
        return
    rng = Random(10+side)
    # Follow both the arch and its taper. At the inner canthus brows rise
    # nearly vertically, then grow more horizontal towards the temple.
    pts, fs = [], []
    def at(u, v, z):
        j = max(0, min(len(row)-2, int(u)))
        i = int(v >= 1)
        a = V(row[j][i]).lerp(V(row[j][i+1]), v-i)
        b = V(row[j+1][i]).lerp(V(row[j+1][i+1]), v-i)
        p = a.lerp(b,u-j)
        p.z += z
        return p
    for k in range(23):
        t = k/23
        u = (.15+4.15*t)+rng.uniform(-.08,.08)
        v = .31+.45*t+rng.uniform(-.24,.11)
        w = min(4.997,u+.19+.59*t)
        h = rng.uniform(1.79,2.29)
        a,b,c = at(u,v,.24),at((u+w)*.5,h*.86,.55),at(w,h,.23)
        half = V((side*.38,-.19-.16*t,0))
        i = len(pts)
        pts.extend((a-half,a+half,b+half*.66,b-half*.66,c))
        fs.extend(((i,i+1,i+2,i+3),(i+3,i+2,i+4)))
    emit('Brow fibres','22a1917',8,pts,[f[::-1] for f in fs] if side<0 else fs,True)


def design(emit, style):
    rng = Random(708+list(PALETTE).index(style))
    tone = PALETTE[style]
    chef, bar, street = style=='hotaru',style=='bar',style=='ame'
    tied = style in ('nao','kaede','ame')
    # Group by tone, joint and detail, keeping the Blender file manageable.
    patches={}
    def patch(label, pigment, points, faces, fine=False):
        key=(label,tone[pigment] if isinstance(pigment,int) else pigment,fine)
        pts,fs=patches.setdefault(key,([],[]))
        first=len(pts)
        pts.extend(points)
        fs.extend(tuple(first+i for i in f) for f in faces)

    def grid(n,m):
        return [(j,j+1,j+1+n,j+n) for k in range(m-1)
                for j in range(n*k,n*k+n-1)]

    def sweep(name, points, widths, pigment, lift=0., fine=False, origin=(0,22,-9)):
        # Parallel guide strips over a low crown. A raised centre ridge
        # softens strand highlights in the two-sided opaque web material.
        p=list(map(V,points))
        strip=[]
        prev=None
        for j,(v,width) in enumerate(zip(p,widths)):
            tangent=(p[min(j+1,len(p)-1)]-p[max(0,j-1)]).normalized()
            normal=(v-V(origin)).normalized()
            axis=tangent.cross(normal).normalized()
            if prev and axis.dot(prev)<0:
                axis=-axis
            prev=axis
            strip.append(v-axis*width)
            if lift:
                strip.append(v+normal*min(width*.62,lift))
            strip.append(v+axis*width)
        patch(name,pigment,strip,grid(3 if lift else 2,len(p)),fine)

    # Curved hairline, temple recession and nape. The inner rim turns
    # into the forehead to avoid a hollow edge under grazing light.
    side = {'kei':-1,'nao':1,'kaede':-1,'ame':1,'bar':-1,'hotaru':1}[style]
    rx,ry,rz=(83,93,100) if chef else (85,97,102) if bar else (86,97,104)
    def scalp(theta,t):
        a=abs((theta+pi)%tau-pi)
        hairline=(55-27*a**1.28-9*exp(-((a-.82)/.19)**2)
                  -13*exp(-((a-1.53)/.36)**2)
                  +2.4*sin(8*theta)+1.6*sin(theta*17+1.64)+1.9*cos(3*theta))
        start=asin((max(-61,hairline)-22)/ry)
        phi=start*(1-t)+1.49*t
        u=cos(phi)
        groove=exp(-((sin(theta*side)-.40)/.11)**2)*(1-t)
        return V((rx*sin(theta)*u+side*2*sin(phi)**2,
                  22+ry*sin(phi)-1.6*groove,
                  -10+(rz-1.5*groove)*cos(theta)*u))
    n=22 if street else 27
    rows=[]
    for v in [-.02,0,.08,.23,.42,.63,.84,1]:
        row=[]
        for i in range(n):
            theta=tau*i/n
            h=scalp(theta,v)
            if v<0:
                h.x*=.826
                h.z*=.78
            row.append(h)
        rows+=row
    fs=[(a,b,b+n,a+n) for k in range(7) for i in range(n)
        for a,b in [(k*n+i,k*n+(i+1)%n)]]
    fs.append(tuple(7*n+i for i in range(n)))
    patch('Root shadow',0,rows,fs)

    def clump(name,guide,widths,c,amount=2.3,fibres=2,origin=(0,22,-9)):
        # A guide crossing the cranium would leave a bald patch. Comb the
        # interior control points over a shared ellipsoid, with slightly
        # more lift under the loose side and almost none at the roots.
        if name in ('Pompadour', 'Temple sweep', 'Side part', 'Crown wave'):
            def wrap(p,j):
                x,y,z=p
                delta=V((x,y-22,z+10))
                radius=((x/rx)**2+((y-22)/ry)**2+((z+10)/rz)**2)**.5
                puff = {'Pompadour':8.4,'Side part':6.6,'Crown wave':2.8,'Temple sweep':1.9}[name]
                if chef: puff*=.25
                f = j/(len(guide)-1)
                outer = 1 +(puff + 0.7*sin(9*f))*sin(f*pi)**.6*.01-.019*abs(2*f-1)**3
                size=max(outer-.007,min(outer+.009,radius))
                return delta*(size/radius)+V((0,22,-10))
            guide=[wrap(p,j) for j,p in enumerate(guide)]
        sweep(name,guide,widths,c,amount,False,origin)
        if street:
            return
        for f in range(fibres):
            pts=[]
            for j,point in enumerate(guide):
                p=V(point)
                t=(V(guide[min(j+1,len(guide)-1)])-V(guide[max(0,j-1)])).normalized()
                d=(p-V(origin)).normalized()
                w=widths[j]
                off=(-.46 if f==0 else .69)+rng.uniform(-.12,.12)
                pts.append(p+t.cross(d).normalized()*w*off+d*min(.58*w,amount*(1.-abs(off))+.74))
            tip=pts[-1]-pts[-2]
            pts[-1]+=tip.normalized()*rng.uniform(1.2,6.1)
            sweep('Grazing strands',pts,[.26]+[rng.uniform(.43,1.02) for _ in pts[2:]]+[.13],
                  min(4,c+2) if not f else 0,0,True,origin)

    # Sweep top hair away from the part towards the ears. Longer, tied
    # styles continue to the nape. Each role has a distinct release point.
    if not chef and not bar:
        fall={'kei':19,'nao':9,'kaede':28,'ame':17}[style]
        for sign in [1,-1]:
            s=side*sign
            broad=sign<0
            layers=6 if street else (10 if broad else 8)
            for j in range(layers):
                u=j/(layers-1)
                low=fall*(1-u)**2*(1. if broad else .46)
                sweep_z=9 if style=='kei' and broad else 1 if tied else 0
                loose=rng.uniform(-3,3)
                guide=[
                    (side*(23+5*u),60+37*u,75-49*u),
                    (side*(16 if broad else 33),64+35*u,81-47*u),
                    (s*(19 if broad else 56),56+40*u-low,92-56*u+sweep_z if broad else 60-50*u),
                    (s*(56 if broad else 75),42+42*u-.76*low+loose,73-60*u+sweep_z if broad else 34-38*u),
                    (s*(76 if broad else 84),22+53*u+loose,46-59*u if broad else 6-29*u),
                    (s*(84 if broad else 82),9+51*u+loose,12-51*u if broad else -17-24*u),
                    (s*76,-4+49*u+loose,-20-30*u)]
                clump('Side part',guide,[2,7,11,12,9,6,.51],rng.choice([1,1,2,2,3]),2.4,2)
        # Finer broken edge just over the forehead and temples.
        for j in range(4 if street else 9):
            u=j/9
            p=[(side*32,63,72),(side*(16-16*u),63-6*u,94),
               (side*(-3-48*u),52-fall+u*14+0.8*sin(j*7),96-16*u),
               (side*(-16-48*u),40-fall+u*9+rng.uniform(-4,4),88-23*u)]
            sweep('Soft fringe',p,[1.1,3.82,1.46,.14],rng.choice([1,2]),.7)
    elif bar:
        # Polished roll on top, clipped at the temple. The leading edge
        # lifts off the forehead before curving back towards the crown.
        for k in range(18):
            u=(k-8.5)/8.5+rng.uniform(-.034,.034)
            q=u*u
            tilt=rng.uniform(-5,5)
            g=[(u*67,41-19*q+tilt+5*sin(4*u),75-30*q),
               (u*72+5,60-18*q+tilt+3.9*sin(6*u),90-37*q),
               (u*75+17,79-29*q+tilt+5.1*sin(4*u),87-45*q),
               (u*73+19,109-44*q+tilt+5*u,58-36*q),
               (u*69+7,122-43*q+tilt+4*u,22-27*q),
               (u*64,117-29*q,-22-14*q),
               (u*54,96-22*q,-62)]
            clump('Pompadour',g,[2,6.2,8.2,8.6,8.1,6,.42],rng.choice([1,1,2,3]),1.51)

        for j in range(22):
            u=(j-10.5)/10.5
            x=58*u
            y=43-16*u*u+5*sin(4*u)
            z=87-30*u*u
            g=[(x,y-5+rng.uniform(-3,3),z-2),(x+6,y+4,z+3),
               (x+8,y+11,z+5),(x+4,y+24,z+1)]
            sweep('Pomade wisps',g,[.19,.95,1.52,.5],1+j%3,.6,j%3==1)
    for s in (-1,1):
        # Keep the ear clear and tuck the ends in behind it.
        for j in range(3 if street else 6):
            u=j/5
            g=[(s*(36-32*u),87+8*u,36-59*u),
               (s*(73-34*u),66+24*u,20-77*u),
               (s*(84-21*u),39+18*u,-2-66*u),
               (s*(85-24*u),12+21*u,-20-60*u),
               (s*(74-21*u),-8+12*u,-48-35*u),
               (s*(55-15*u),-32+6*u,-60-31*u)]
            clump('Temple sweep',g,[1,11,12,12,8,.69],3 if chef and j%2 else 1+(j%2),2.,1)
        for j in range(2 if street else 3):
            v=j*6
            end= -55 if tied else -31 if bar else -21
            g=[(s*58,53,51-v),(s*73,34,41-v),(s*76,11,31-v*.55),
               (s*(74+1.7*j),-9,24-v*.4),(s*(72+1.7*j),end+j*4,18-v*.27)]
            clump('Sideburn',g,[4,8,7,3.8,.39],3 if chef else 1+(j%2),2.,1)
        if tied:
            for j in range(2 if street else 5):
                g=[(s*62,49,57),(s*(74+j),26,51-j*1.8),(s*(79+j),6,40-j),
                   (s*(79+j*1.6),-26,32+j),(s*(71+j*2.8),-52-j*3,37+j),
                   (s*(69+j*2.1),-65-j*5,31+j*2)]
                sweep('Loose wisp',g,[.4,1.2,1.6,1.1,.6,.11],2+j%2,0,j>1)

    # The crown carries the secondary wave over the bare scalp and into
    # the topknot. Stagger the tails and break the silhouette at the part.
    for k in range(7 if street else 12):
        u=(k-3)/3 if street else (k-5.5)/5.5
        q=u*u
        loft=-4 if chef else (2 if bar else 1)
        g=[(u*38,86+loft,46),
           (u*52,108-15*q+loft,38-8*q),
           (u*59+3,120-26*q+loft+rng.uniform(-1,2),0),
           (u*61+6,117-34*q+loft,-44),
           (u*58,90-29*q+loft,-79),
           (u*43,61-24*q,-96)]
        clump('Crown wave',g,[.2,6,8,8,6,.33],1+(k%2),1.4,1)
    if tied:
        # Rope bun. The low style is tied just behind the ear on Amagasa.
        origin=V((5, -17 if street else 96 if style=='kaede' else 43,
                  -111 if street else -70 if style=='kaede' else -105))
        r=47 if street else 52
        def roll(a,b):
            return origin+r*V((sin(a)*cos(b),sin(b)*.91,cos(a)*cos(b)))
        m=11
        bun=[roll(tau*j/m,1.49*(k/3-1)) for k in range(7) for j in range(m)]
        fs=[(a,b,b+m,a+m) for k in range(6) for j in range(m)
            for a,b in [(k*m+j,k*m+(j+1)%m)]]
        patch('Tucked knot',1,bun,fs)
        for j in range(6 if street else 11):
            a=tau*j/(6 if street else 11)
            g=[roll(a+.53*k-.019*k*k,-1.25+.409*k) for k in range(7)]
            clump('Coiled locks',g,[1,8,13,15,13,9,.46],1+(j%3),4,1,origin)

    if chef:
        # Part the moustache at the philtrum and leave the mouth free.
        for s in [-1,1]:
            for j in range(6):
                v=(j-2)*.85
                g=[(s*.54,-51+v,84.7),(s*6,-52+v,86.2),
                   (s*13,-54+v,85.2),(s*20,-56+v,81.32),(s*(25+j*.66),-62-j,76-j*.7)]
                clump('Moustache',g,[.42,1.28,1.51,1.34,.18],1+(j%3),.89,1)
            for k in range(14):
                u=k/14
                x=19*u + .44
                z=85.9-4.3*u*u
                g=[(s*x,-49.7-u*5,z-.7),(s*(x+2.8),-52.6-u*4,z+.44),
                   (s*(x+6),-56.9-u*5.5-rng.uniform(.19,1.8),z-2.9)]
                sweep('Whiskers',g,[.14,.51,.13],rng.choice([1,2,3,4]),0,k%2==1)

        for j in range(11):
            u=(j-5)/5
            g=[(u*6,-84,79.3),(u*9,-87,81.9-1.5*u*u),
               (u*12,-96,81.4-2.4*u*u),(u*9,-106,74-2*u*u),
               (u*8,-110+u*u*6,66)]
            clump('Chin tuft',g,[.19,1.31,1.65,1.79,.21],rng.choice([1,1,2,3,4]),1.,1)
    for (label,mat,fine),(pts,fs) in patches.items():
        emit(label,mat,2,pts,fs,fine)
