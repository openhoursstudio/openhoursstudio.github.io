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


def encoded(ob):
    """Only groom cards repurpose the flat dye. R runs across a card, G
    follows the guide and B identifies the dye and strand family. Keep R
    below .3 for the street rig's grey-haired silhouette variation."""
    guide=ob.data.attributes.get('Fibre weave')
    if guide is None:
        return None
    return [p.value.to_bytes(3,'big') for p in guide.data]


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
    for k in range(18):
        t = k/18
        u = (.15+4.15*t)+rng.uniform(-.08,.08)
        v = .11+.51*t+rng.uniform(-.32,.26)
        w = min(4.997,u+.19+.59*t)
        h = rng.uniform(1.71,2.54)
        a,b,c = at(u,v,.24),at((u+w)*.5,h*.86,.55),at(w,h,.23)
        half = V((side*.27,-.13-.11*t,0))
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
    def patch(label, pigment, points, faces, fine=False, width=0):
        key=(label,tone[pigment] if isinstance(pigment,int) else pigment,fine)
        pts,fs,cards=patches.setdefault(key,([],[],[]))
        if width:
            # Match a guide's dye across both halves and both triangles.
            # Deterministic seed also works in reflected and reversed shots.
            tint=(244 if label=="Parted roots" else 128+pigment*23+((len(pts)*11+7*len(fs)+91)%23))
            for i in range(len(points)):
                u=round(68*(i%width)/(width-1))
                v=round(255*(i//width)/(len(points)//width-1))
                cards.append((u<<16)+(v<<8)+tint)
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
        patch(name,pigment,strip,grid(3 if lift else 2,len(p)),fine,3 if lift else 2)

    # Curved hairline, temple recession and nape. The inner rim turns
    # into the forehead to avoid a hollow edge under grazing light.
    side = {'kei':-1,'nao':1,'kaede':-1,'ame':1,'bar':-1,'hotaru':1}[style]
    rx,ry,rz=(81,91,99) if chef else (80,92,99) if bar else (82,93,101)
    def scalp(theta,t):
        a=abs((theta+pi)%tau-pi)
        hairline=(58-23*a**1.25-8.6*exp(-((a-.85)/.17)**2)
                  -13*exp(-((a-1.53)/.36)**2)+4.6*exp(-((a-.53)/.22)**2)
                  +2.4*sin(8*theta)+1.6*sin(theta*17+1.64)+1.9*cos(3*theta))
        start=asin((max(-61,hairline)-22)/ry)
        phi=start*(1-t)+1.49*t
        u=cos(phi)
        groove=exp(-((sin(theta*side)-.40)/.11)**2)*(1-t)
        return V((rx*sin(theta)*u+side*2*sin(phi)**2,
                  22+ry*sin(phi)-1.6*groove,
                  -10+(rz-1.5*groove)*cos(theta)*u))
    n=24 if street else 34
    rows=[]
    for v in [-.02,0,.12,.31,.57,.79,1]:
        row=[]
        for i in range(n):
            theta=tau*i/n
            h=scalp(theta,v)
            if v<0:
                h.x*=.826
                h.z*=.78
            row.append(h)
        rows+=row
    fs=[(a,b,b+n,a+n) for k in range(6) for i in range(n)
        for a,b in [(k*n+i,k*n+(i+1)%n)]]
    fs.append(tuple(6*n+i for i in range(n)))
    patch('Root shadow',0,rows,fs)

    def clump(name,guide,widths,c,amount=2.3,fibres=0,origin=(0,22,-9)):
        # A guide crossing the cranium would leave a bald patch. Comb the
        # interior control points over a shared ellipsoid, with slightly
        # more lift under the loose side and almost none at the roots.
        if name in ('Temple sweep', 'Crown wave'):
            def wrap(p,j):
                x,y,z=p
                delta=V((x,y-22,z+10))
                radius=((x/rx)**2+((y-22)/ry)**2+((z+10)/rz)**2)**.5
                puff = {'Crown wave':2.95,'Temple sweep':1.61}[name]
                if chef: puff*=.25
                f = j/(len(guide)-1)
                outer = 1 +(puff + 0.7*sin(9*f))*sin(f*pi)**.6*.01-.064*abs(2*f-1)**3
                size=max(outer-.007,min(outer+.009,radius))
                return delta*(size/radius)+V((0,22,-10))
            guide=[wrap(p,j) for j,p in enumerate(guide)]
        sweep(name,guide,widths,c,amount,False,origin)
        if street:
            return
        for f in range(fibres):
            pts=[]
            offset=rng.uniform(-.78,.78)
            lost=rng.uniform(.82,3.65)
            for j,point in enumerate(guide):
                p=V(point)
                t=(V(guide[min(j+1,len(guide)-1)])-V(guide[max(0,j-1)])).normalized()
                d=(p-V(origin)).normalized()
                w=widths[j]
                off=offset+.14*sin(.6*j+f)
                pts.append(p+t.cross(d).normalized()*w*off+d*min(.58*w,amount*(1.-abs(off))+lost))
            tip=pts[-1]-pts[-2]
            pts[-1]+=tip.normalized()*rng.uniform(1.2,6.1)
            sweep('Grazing strands',pts,[.24]+[rng.uniform(.22,.51) for _ in pts[2:]]+[.1],
                  min(4,c+2) if not f else 0,0,True,origin)

    # Cut each part in two independent sections. Lift the overlapping side
    # away from the forehead. The flatter short side drains into the temple.
    # Taper and release are shared by the full and the phone groom.
    if not chef:
        part,fall={'kei':(31,14),'nao':(19,8),'kaede':(15,17),
                   'ame':(8,10),'bar':(35,-5)}[style]
        for sign in (1,-1):
            signx=side*sign
            broad=sign<0
            def comb(u,t,loose=0):
                # Interpolate guides on the scalp, preserving shared
                # boundaries between locks even at the tight side part.
                reach=part*(1.-.55*u)
                root=(side*reach,53+59*u,79-88*u)
                if broad:
                    low=fall*(1-u)**2
                    guide=[root,
                           (side*(reach-14),68+45*u-.25*low,86-99*u),
                           (signx*11,59+54*u-low,98-120*u),
                           (signx*48,43+49*u-.71*low,76-123*u),
                           (signx*76,17+49*u-.42*low,42-118*u),
                           (signx*82,8+38*u,10-98*u),
                           (signx*66,2+44*u,-30-66*u)]
                else:
                    guide=[root,
                           (signx*(reach+13),58+51*u,71-84*u),
                           (signx*63,40+44*u,53-112*u),
                           (signx*78,11+42*u,20-96*u),
                           (signx*69,1+35*u,-23-85*u)]
                t1=max(0,min(1,t))*(len(guide)-1)
                i=min(int(t1),len(guide)-2)
                a=t1-i
                p,q,r,s1=(V(guide[max(0,min(len(guide)-1,k))])
                          for k in (i-1,i,i+1,i+2))
                x,y,z=q+((r-p)+(2*p-5*q+4*r-s1+(3*q-3*r+s1-p)*a)*a)*(.5*a)
                radius=((x/rx)**2+((y-22)/ry)**2+((z+10)/rz)**2)**.5
                lift=(.083 if bar else .061) if broad else .043
                # Preserve the slight wave down the wide side. Fold both
                # ends into the cap; the hard boundary disappears in it.
                swell=sin(t*pi)**.67*(lift+.017*sin(29*u+3*t)+.01*cos(14*u-3*t))
                soft=1.-.056*(1.-t)**14-.092*t**10-.057*max(0.,1-u*13)**2
                h=(soft+swell+loose)/radius
                return V((h*x,22+h*(y-22),-10+h*(z+10)))
            rows=9 if street else 13
            cols=(12 if broad else 9) if street else (17 if broad else 12)
            points=[comb(i/(rows-1),k/(cols-1)) for k in range(cols) for i in range(rows)]
            faces=grid(rows,cols)
            if signx>0:
                faces=[f[::-1] for f in faces]
            patch('Parted roots',1,points,faces,False,rows)
            for j in range(3 if street else 8):
                u=(.36+j)/(3 if street else 8)
                rough=rng.uniform(.016,.052)
                guide=[comb(u+.026*sin(5*t+u*7),t,rough*sin(pi*t))
                       for t in (i/8 for i in range(9))]
                w=rng.uniform(.25,.72)
                sweep('Loose wave',guide,[.21,w,w,w,w,w,w,.24,.10],
                      rng.choice([1,1,2,3]),0.,j%2==1)
            if broad:
                # Sweep a few fine strands down over the brow without
                # cutting a single straight-edged fringe across the face.
                for j in range(4 if street else 11):
                    end=.21+(.121 if street else .044)*j
                    loose=rng.uniform(-.23,-.17) if not j%3 else rng.uniform(-.18,-.114)
                    guide=[]
                    for k in range(7):
                        t=k/6.
                        u=.125+loose*t**1.15+.024*sin(6.*t)
                        guide.append(comb(max(.062,u),.081+t*end,.024*sin(t*pi)+.026)
                                     +V((0,min(0,u)*112-9.6*t,4.*t)))
                    w=rng.uniform(.19,.91)
                    sweep('Soft fringe',guide,[.15,w,1.3*w,w,w,.36*w,.1],
                          rng.choice([1,1,2,2]),0,j%3==1)
        # Temple flyaways lie on the curved edge of the scalp. Offset the
        # tips in height, direction and length; the leading outline should
        # soften even without transparent fragments or a second draw.
        for s in (-1,1):
            for j in range(4 if street else 9):
                angle=.20+(j+rng.uniform(-.25,.25))*(.22 if street else .11)
                length=rng.uniform(2.3,6.9)
                roll=rng.uniform(.09,.26)
                guide=[]
                for k in range(4):
                    t=k/3
                    h=scalp(s*(angle+roll*t*t),.083*(1.-t))
                    h+=V((s*2.9*t,-length*t*t,1.8*t))
                    guide.append(h)
                sweep('Hairline',guide,[.18,.59,.42,.095],1+j%3,0.,j%3==2)
    for s in (-1,1):
        # Keep the ear clear and tuck the ends in behind it.
        for j in range(2 if street else 3):
            u=.32+j*.31
            g=[(s*(36-32*u),87+8*u,36-59*u),
               (s*(73-34*u),66+24*u,20-77*u),
               (s*(84-21*u),39+18*u,-2-66*u),
               (s*(85-24*u),12+21*u,-20-60*u),
               (s*(74-21*u),-8+12*u,-48-35*u),
               (s*(55-15*u),-32+6*u,-60-31*u)]
            clump('Temple sweep',g,[1,8,9,8,4,.3],3 if chef and j%2 else 1+(j%2),1.5)
        for j in range(2 if street else 3):
            v=j*6
            end= -33 if tied else -23 if bar else -19
            g=[(s*58,53,51-v),(s*73,34,41-v),(s*76,11,31-v*.55),
               (s*(74+1.7*j),-6,24-v*.4),(s*(72+1.7*j),end+j*4,18-v*.27)]
            clump('Sideburn',g,[4,8,7,2.8,.22],3 if chef else 1+(j%2),1.3)
        if tied:
            for j in range(2 if street else 5):
                g=[(s*62,49,57),(s*(74+j),26,51-j*1.8),(s*(79+j),6,40-j),
                   (s*(79+j*1.6),-26,32+j),(s*(71+j*2.8),-52-j*3,37+j),
                   (s*(69+j*2.1),-65-j*5,31+j*2)]
                sweep('Loose wisp',g,[.4,1.2,1.6,1.1,.6,.11],2+j%2,0,j>1)

    # The crown carries the secondary wave over the bare scalp and into
    # the topknot. Stagger the tails and break the silhouette at the part.
    for k in range(5 if street else 7):
        u=(k-2)/2 if street else (k-3)/3
        q=u*u
        loft=-4 if chef else (2 if bar else 1)
        g=[(u*38,86+loft,29),
           (u*52,108-15*q+loft,15-8*q),
           (u*59+3,120-26*q+loft+rng.uniform(-1,2),0),
           (u*61+6,117-34*q+loft,-44),
           (u*58,90-29*q+loft,-79),
           (u*43,61-24*q,-96)]
        clump('Crown wave',g,[.2,6,8,8,6,.33],1+(k%2),1.4)
    if tied:
        # Rope bun. The low style is tied just behind the ear on Amagasa.
        origin=V((5, -17 if street else 96 if style=='kaede' else 43,
                  -111 if street else -70 if style=='kaede' else -105))
        r=41 if street else 46
        def roll(a,b):
            return origin+r*V((sin(a)*cos(b),sin(b)*.91,cos(a)*cos(b)))
        m=11
        bun=[roll(tau*j/m,1.49*(k/3-1)) for k in range(7) for j in range(m)]
        fs=[(a,b,b+m,a+m) for k in range(6) for j in range(m)
            for a,b in [(k*m+j,k*m+(j+1)%m)]]
        patch('Tucked knot',1,bun,fs)
        for j in range(6 if street else 8):
            a=tau*j/(6 if street else 8)
            g=[roll(a+.53*k-.019*k*k,-1.25+.409*k) for k in range(7)]
            clump('Coiled locks',g,[1,8,13,15,13,9,.46],1+(j%3),3,0,origin)

    if chef:
        # Part the moustache at the philtrum and leave the mouth free.
        for s in [-1,1]:
            for j in range(5):
                v=(j-2)*.85
                g=[(s*.54,-51+v,84.7),(s*6,-52+v,86.2),
                   (s*13,-54+v,85.2),(s*19,-56.8+v,81.32),(s*(20+j*.94),-61-j,76-j*.7)]
                clump('Moustache',g,[.42,1.28,1.51,1.34,.18],1+(j%3),.89,1)
            for k in range(14):
                u=k/14
                x=19*u + .44
                z=85.9-4.3*u*u
                g=[(s*x,-49.7-u*5,z-.7),(s*(x+2.8),-52.6-u*4,z+.44),
                   (s*(x+6),-56.9-u*5.5-rng.uniform(.19,1.8),z-2.9)]
                sweep('Whiskers',g,[.14,.51,.13],rng.choice([1,2,3,4]),0,k%2==1)

        for j in range(9):
            u=(j-4)/4
            g=[(u*6,-84+sin(j*3.9),79.3),(u*9,-87+1.54*u*u,81.9-1.5*u*u),
               (u*11,-96,81.4-2.4*u*u),(u*8,-105+u*u*4,74-2*u*u),
               (u*7,-108+u*u*7+sin(7.6*j),66)]
            clump('Chin tuft',g,[.19,1.31,1.65,1.79,.21],rng.choice([1,1,2,3,4]),1.,0)
    for (label,mat,fine),(pts,fs,cards) in patches.items():
        ob=emit(label,mat,2,pts,fs,fine)
        if cards:
            assert len(cards)==len(pts)
            data=ob.data.attributes.new('Fibre weave','INT','POINT').data
            data.foreach_set('value',cards)
