"""Two counter pairs for the Japanese shops, authored in Blender.

All pattern measurements are millimetres. +Y is up and +Z faces the room.
The basting lines share the same pattern as the cloth so that the resulting
batch can use one breathing transform for the wearer and the item they hold.
"""
import math
from math import cos, sin, tau, pi

import bpy
from mathutils import Vector as V

X, Y, Z = V((1, 0, 0)), V((0, 1, 0)), V((0, 0, 1))
BRASS = ('b78448', 2)
CREAM = ('efdcaf', 5)
RUSSET = ('8a4730', 29)


def ring_mesh(rows, loop, cap):
    n, m = len(rows[0]), len(rows)
    faces = []
    for r in range(m-1):
        for i in range(n if loop else n-1):
            a, b = r*n+i, r*n+(i+1)%n
            faces.append((a, b, b+n, a+n))
    if cap and loop:
        faces.extend([tuple(reversed(range(n))), tuple(range((m-1)*n, m*n))])
    return [v for row in rows for v in row], faces


def axes(direction, across):
    front = direction.normalized()
    if abs(front.dot(across.normalized())) > .985:
        across = front.orthogonal()
    v = front.cross(across).normalized()
    return v.cross(front).normalized(), v


def along(path, i):
    return path[min(i+1, len(path)-1)] - path[max(i-1, 0)]


def crook(e, a, b, run, n):
    """Sweep the bisector turn at constant radius. Keep an open inner fold."""
    angle = max(.01, a.angle(b))
    radius = run/math.tan(angle/2)
    out = a.cross(a.cross(b)).normalized()
    centre = e-a*run-out*radius
    for j in range(n+1):
        t = angle*j/n
        yield centre + (out*cos(t)+a*sin(t))*radius, a*cos(t)-out*sin(t), radius


class Tailor:
    def __init__(self, florist, person):
        self.florist = florist
        self.person = person
        self.female = florist != bool(person)
        self.eye = V((265 if person else -235, 686 if self.female else 758,
                      -830 if florist else -720))
        angle = ((.38, -.46) if florist else (.28, -.51))[person]
        self.H = X*cos(angle)-Z*sin(angle)
        self.N = X*sin(angle)+Z*cos(angle)
        self.role = 2*int(not florist)+person
        self.skin = (('e2a584','bc805e') if florist else ('c88868','ecb292'))[person], 26
        self.name = (('Florist', 'Visitor') if florist else ('Curator', 'Listener'))[person]
        self.cloth = (('edd8b6', 27), ('35556c', 27), ('71412d', 28), ('af4627', 28))[
            person + (0 if florist else 2)]
        self.materials = {}

    def add(self, name, data, finish, smooth=True):
        vs, fs = data
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata([(x*.001, -z*.001, y*.001) for x, y, z in vs], [], fs)
        mesh.update()
        if smooth:
            for poly in mesh.polygons:
                poly.use_smooth = True
        item = bpy.data.objects.new(self.name+' · '+name, mesh)
        item['person'] = self.person
        bpy.context.collection.objects.link(item)
        if finish not in self.materials:
            tint, kind = finish
            mat = bpy.data.materials.new(name+' '+tint)
            mat.diffuse_color = tuple((v/255.)**2.2 for v in bytes.fromhex(tint))+(1.,)
            mat['kind'] = kind
            mat.roughness = {2:.26, 26:.47, 29:.54}.get(kind, .76)
            self.materials[finish] = mat
        mesh.materials.append(self.materials[finish])

    def tube(self, name, path, radii, finish, n=8, axis=X, relief=None, cap=True):
        rows = []
        for i, p in enumerate(path):
            u,v = axes(along(path,i),axis)
            axis = u
            r = radii[i] if isinstance(radii, list) else radii
            a,b = r if isinstance(r, tuple) else (r,r)
            row = []
            for j in range(n):
                t = j*tau/n
                k = relief(t,i) if relief else 1
                row.append(p+(u*(cos(t)*a)+v*(sin(t)*b))*k)
            rows.append(row)
        self.add(name, ring_mesh(rows,True,cap),finish)
        return rows

    def button(self, name, origin, n, radius, finish=BRASS):
        self.tube(name,[origin-n*2,origin+n*1.6,origin+n*3],
                  [radius,radius,.65*radius],finish,9)

    def cloth_point(self, i, u, lift=0):
        """Map a seam to a body ring measured from centre front."""
        d,w,h,f,r = self.pattern[i]
        a = u*pi
        x,z = sin(a), cos(a)
        # Drop the front of the neck while retaining the back shoulder seam.
        # All layers share these offsets, including collar stands and plackets.
        if i < 7:
            front = max(0,z)
            depth = (32,36,26,43)[self.role]
            ease = (1,.954,.8,.68,.51,.28,.09)[i]
            d += ease*(front**1.95*depth + x*x*9.5+min(0,z)*6)
            h += ease*front*depth*.44
            w += ease*5
            if i>=3:
                d += 3*(1-ease)*abs(x)**3
        # Tight tension wrinkles above the waist, release below the belt.
        ripple = r*(.47*sin(11*a+i*.59)+.22*cos(14*a+i*.18)+.29*sin(5*a-i*.49))
        # Oblique pull lines converge at the front armhole. Ease the bias
        # at the shoulder and allow the waist to tuck under the placket.
        easing = max(0,1-abs(d-260)/104)
        ripple += easing*(3.25*sin(12*a-.069*d)+2.25*cos(8*a+.094*d))*max(z,0)
        ripple += max(0,1-abs(d-430)/82)*3.1*cos(5.5*x+.083*d)
        bias = max(0, d-240)
        return (self.eye + self.H*(x*(w+lift+ripple)+.018*bias)
                + self.N*(z*(h+lift+ripple)+f)
                - Y*(d+min(d/65, 5)*sin(2*a+.021*d)))

    def chest(self):
        female = self.female
        # Depth measured downward from eye line. Neck shares the cervical axis.
        s = 1 if female else 1.14
        d = 0 if female else 17
        pattern = [
            (143,53,52,-14,0),(149,63,59,-14,1),(163,98,68,-13,1.5),
            (184,137,78,-14,1),(203,162,83,-14,1),(223,166,86,-13,3),
            (244,156,91,-9,4),(268,150,99,-4,4),
            (294,149,106,-2,4),(320,144,106,-2,6),
            (346,138,99,-3,6),(382,130,91,-6,5),(414,128,91,-6,6),
            (439,135,97,-7,9),(448,130,94,-8,6),(466,134,92,-8,7),
            (481,134,98,-7,6),(518,150,105,-9,8),(558,159,113,-10,5),
            (604,164,115,-10,6),(658,165,118,-11,6),(738,168,122,-16,5)]
        self.pattern = [(a+d, b*(1 if female else 1.11)+(0 if female or i<9 else 7),
                         c*(1 if female else 1.1),f,r)
                        for i,(a,b,c,f,r) in enumerate(pattern)]
        lining = self.cloth if self.florist and not self.person else (
                  ('eadcc4',28) if self.person else ('28403f',27))
        rows = [[self.cloth_point(i,-j/16) for j in range(32)] for i in range(len(pattern))]
        self.add('Linen foundation',ring_mesh(rows,True,False),lining)
        self.neck(rows[0],s)
        # A continuous bias binding folds across the entire open neckline
        # and returns under the outer layer. The front sits below the nape.
        band = []
        first = self.florist and not self.person
        rise = (11.,6.,20.,10.)[self.role]
        for inset,offset in ((-13,-.72),(-3,-1),(2,-.91),(4,-.54),(5,0),(10,.38),(12,.81)):
            row = []
            for j in range(32):
                a = -tau*j/32
                tall = rise+3.1*sin(a*2.0+.5)+max(0,-cos(a))*4
                slope = 1.+.21*sin(a-.91)
                row.append(self.cloth_point(0,-j/16,inset*slope)-Y*(offset*tall))
            band.append(row)
        self.add('Bias binding',ring_mesh(band,True,False),lining)
        trim = 'bf9e76' if first else ('ceb794' if self.person else '44665b')
        edge = band[3][-7:]+band[3][:8]
        self.tube('Collar piping',edge,1.8,(trim,28),5,Y)
        if first:
            self.tube('Short facing',[self.cloth_point(i,.014,2) for i in range(6)],
                      (7,2.1),lining,6,self.H)
            for i in (2,4):
                self.button('Shell button', self.cloth_point(i,.014,5), self.N,4.4,CREAM)
        if first:
            self.bib()
        else:
            self.coat()
        if not self.florist and self.person:
            self.bag()
        self.trousers()

    def neck(self, seam, scale):
        """Vertical profiles sweep from the mandible to the collarbone.

        The angle of the tether at each clavicle tracks the matching garment
        vertex. Offset under the facing so the join survives a conversational
        turn, leaving the two sternomastoid ridges free above the neckline.
        """
        rows = []
        profile = [(36,48,54,10),(58,48,53,10),(77,45,51,10),
                   (93,42,49,11),(105,40,47,12),(116,40,45,13)]
        for d,w,h,f in profile:
            row = []
            for j in range(32):
                a = -tau*j/32
                shift = (d-36)/80
                jaw = 10*max(0,cos(a))**2*math.exp(-((d-86)/19)**2)
                ridge = 3.7*math.exp(-((abs(sin(a))-(1-.3*shift))/.19)**2)
                side = sin(a)*(w*scale+ridge)
                front = cos(a)*(h*scale + ridge + jaw)-f
                row.append(self.eye + self.H*side+self.N*front-Y*d)
            rows.append(row)
        for t in (.20,.46,.68,.85,1.,1.16):
            row=[]
            for j in range(32):
                a = -tau*j/32
                x,z = sin(a),cos(a)
                tension = math.exp(-((abs(x)-(.68-.52*t))/.135)**2)
                edge = seam[j]+(self.N*z+self.H*x)*1.3
                p = rows[5][j].lerp(edge,t)
                p += self.H*(x*(-5.2*sin(pi*t)))
                roll = (3.4*tension - 1.8*math.exp(-(x/.12)**2)
                        + (2.3 if self.female else 3.9)*math.exp(-(x/.23)**2-((t-.22)/.2)**2))
                p += self.N*(max(0,z)*sin(t*pi)*(roll-4.1))
                row.append(p)
            rows.append(row)
        self.add('Throat',ring_mesh(rows,True,True),self.skin)

    def trousers(self):
        # The high oblique camera can see between the worktop and the hem.
        # Tuck the waistband into the shirt, taper to a relaxed planted stance.
        ground = -860 if self.florist else -885
        root = V((self.eye.x,0,self.eye.z))-self.N*8
        m = 1. if self.female else 1.1
        finish = ('34323b' if self.person else '243236',27)
        self.tube('Waist yoke',[root+Y*80,root,root-Y*72,root-Y*121],
                  [(122*m,81),(142*m,92),(147*m,96),(133*m,81)],finish,14,self.H)
        for side in (-1,1):
            # Foot offset shifts a little of the weight toward the counter.
            shape = [(20,69,67,81),(-89,74,78,94),(-153,81,75,94),
                     (-266,92,68,82),(-381,98,63,76),(-430,99,65,68),
                     (-561,103,63,71),(ground+57,113,58,66),(ground,113,63,67)]
            self.tube('Twill trouser leg',
                      [root+self.H*(x*side*m)+Y*h+self.N*(min(max(-h,0),780)*.021*side)
                       for h,x,w,b in shape],
                      [(w*m,b) for h,x,w,b in shape],finish,10,self.H)

    def bib(self):
        sage = ('345c50',27)
        rows = []
        for i in range(5,22):
            spread = min(.47,.153+max(0,i-8)*.04)
            rows.append([self.cloth_point(i,spread*(1-j/9),8) for j in range(19)])
        self.add('Waxed linen pinafore',ring_mesh(rows,False,False),sage)
        self.tube('Bound bib edge',rows[0],2.6,('223f37',27),5,Y)
        for side in (-1,1):
            strap = []
            for i,t in [(15,1.49),(13,1.295),(10,1.03),(7,.81),(5,.694),(4,.594),
                        (3,.452),(3,.352),(4,.237),(5,.172),(6,.141),(7,.127)]:
                lift = (19 if side>0 else 10) if t>.7 else 11
                strap.append(self.cloth_point(i,t*side,lift)+Y*(5 if i==3 else 0))
            self.tube('Bridle leather braces',strap[::-1],(10,2.4),RUSSET,7,self.H)
            self.button('Bib rivet',strap[-2]+self.N*1.2,self.N,4)
        pocket = [[self.cloth_point(i,.135-j*.017,14) for j in range(8)] for i in range(9,13)]
        self.add('Ticket pocket',ring_mesh(pocket,False,False),('487364',27))
        self.tube('Felled seam',pocket[0],1.7,('bfbba0',27),5,Y)
        self.tube('Pencil',[pocket[0][2],pocket[0][2]+Y*31+self.H*5],3,('bba068',5),6)
        self.tube('Waist tie',[self.cloth_point(15,.49-.035*i,10) for i in range(29)],
                  (10,3),('2e493e',27),7,Y)

    def coat(self):
        for side in (-1,1):
            def hem(i):
                return (.198,.194,.154,.119)[i] if i<4 else .102-.068*sin(min(1,(i-4)/13)*pi*.67)
            rows = []
            for i in range(0,22):
                q = hem(i)
                row = [self.cloth_point(i,side*(q+(1-q)*j/17),10) for j in range(18)]
                rows.append(row[::-1] if side==1 else row)
            self.add('Jacket panel',ring_mesh(rows,False,False),self.cloth)
            self.tube('Placket',[self.cloth_point(i,side*hem(i),11) for i in range(0,22)],
                      (6,3),self.cloth,6,self.H)
            # Collar stand opens at the notch. The exposed face rolls
            # out over the placket, rather than forming a flat cutout.
            lapel = []
            for i,a,b,h in [(0,.186,.52,11),(1,.184,.435,8),(2,.145,.309,7),
                            (3,.115,.244,7),(4,.102,.203,4),(5,.095,.154,1),
                            (6,.082,.126,0),(7,.079,.095,0)]:
                row=[]
                for j in range(5):
                    t=j/4
                    u=(a+(b-a)*t)*side
                    off=15+5*sin(pi*t)+1.4*side*t
                    row.append(self.cloth_point(i,u,off)+Y*(h+6*sin(3.2*t)*i/7))
                lapel.append(row)
            # Turn the fabric back into the neckband to give it thickness
            # while leaving the collar point free at the bottom.
            turn=[]
            for j,pt in enumerate(lapel[0]):
                u=side*(.186+(.52-.186)*j/4)
                root=self.cloth_point(0,u,1)-Y*5
                turn.append([root,root.lerp(pt,.45)+Y*8,pt])
            facing=[list(row) for row in zip(*turn)]
            if side==1:
                lapel=[row[::-1] for row in lapel]
                facing=[row[::-1] for row in facing]
            self.add('Turn of cloth',ring_mesh(facing,False,False),self.cloth)
            self.add('Collar point',ring_mesh(lapel,False,False),self.cloth)
            self.tube('Rolled edge',[row[-1 if side<0 else 0] for row in lapel],2.65,
                      self.cloth,5,self.H)
            if side==1:
                for i in (7,10,13,16,18):
                    self.button('Horn button',self.cloth_point(i,(hem(i)+.026),13),self.N,
                                6.4,('392922',29))
            else:
                flap=[[self.cloth_point(i,-.203+j*.015,19) for j in range(8)]
                      for i in (7,8,9,10)]
                self.add('Chest pocket',ring_mesh([r[::-1] for r in flap],False,False),self.cloth)
                self.tube('Double turned hem',flap[0],2.1, self.cloth,5,Y)

    def bag(self):
        path = [self.cloth_point(i,u,21) for i,u in
                [(3,.38),(3,.28),(4,.231),(5,.203),(6,.2),(7,.197),(8,.206),
                 (9,.218),(10,.257),(11,.296),(12,.35),(14,.39),(17,.408)]]
        self.tube('Shoulder sling',path,(13,3),('663728',29),8,self.H)
        self.button('Sling rivet',path[6]+self.N*2,self.N,4)
        c = path[-1]+self.H*22
        self.tube('Satchel',[c+Y*39,c+Y*24,c-Y*96,c-Y*134],
                  [(34,63),(47,96),(55,99),(44,84)],RUSSET,12,self.H)
        band = [c+self.H*(47*cos(j*pi/12)) + self.N*(97*sin(j*pi/12))
                for j in range(13)]
        self.tube('Bound satchel rim',[v+Y*23 for v in band],3.1,('653425',29),6,Y)
        flap = [[v + self.N*5 + Y*y for v in band[3:-3]]
                for y in (23,15,-26,-39)]
        self.add('Satchel flap',ring_mesh(flap,False,False),('844532',29))
        self.button('Satchel snap',band[6]-Y*29+self.N*5,self.N,9)

    def sleeve(self, side, e, w):
        """Continuous sleeve, elbow bias directed toward the crook."""
        fem = self.female
        s = self.eye + self.H*(side*(157 if fem else 181)) - Y*(239 if fem else 253) - self.N*10
        upper = (e-s).normalized()
        lower = (w-e).normalized()
        lateral = upper.cross(lower).normalized()
        r = 1 if fem else 1.06
        rolled = self.florist and not self.person
        run = min(94, .36*(w-e).length, .34*(s-e).length)
        cuff = e.lerp(w,.54 if rolled else .77)
        end = cuff+lower*(41 if rolled else 31)
        rows = []

        def sew(point, radius, folds=.03, tangent=upper, bend_radius=999):
            i = len(rows)
            if bend_radius > 800:
                bend_radius = (point-e).length / math.tan(upper.angle(lower)/2)
            out = tangent.cross(lateral)
            row = []
            for j in range(16):
                a = j*tau/16
                fold = 1+folds*(cos(6*a-.74*i)*.71+sin(4*a+i*.33)+.45*sin(5*a))
                width = radius*r*fold
                # A sleeve compresses at the inner bend. Leave a small crease
                # instead of allowing the swept rings to invert at the elbow.
                depth = width*.95
                if sin(a)<0:
                    depth = min(bend_radius-4,depth)
                row.append(point + lateral*(cos(a)*width)+out*(sin(a)*depth))
            rows.append(row)

        # Round the shoulder cap before easing into the armhole.
        sew(s-upper*51 - self.H*(side*27), 10, .026)
        sew(s-upper*42 - self.H*(side*18), 30, .029)
        sew(s-upper*29 - self.H*(side*9), 43, .037)
        sew(s-upper*5, 51, .038)
        sew(s+upper*21, 54, .046)
        sew(s.lerp(e,.27), 57)
        sew(s.lerp(e,.4), 54)
        sew(s.lerp(e,.51), 54, .06)
        sew(s.lerp(e,.58), 50, .09)
        sew(s.lerp(e,.63), 51, .07)
        pressures = [52,55,49,53,55,51,54,49,53]
        for j,(p,axis,curvature) in enumerate(crook(e,upper,lower,run,8)):
            sew(p,pressures[j],.074,axis,curvature)
        seam = e+lower*run
        for t,width in ((.15,49),(.27,52),(.47,50),(.73,45),(.86,48),(1,44)):
            sew(seam.lerp(cuff,t),width,.065,lower)
        self.add('Eased sleeve', ring_mesh(rows,True,True),self.cloth)
        q = 46 if rolled else 40
        cuff_rows = self.tube('Rolled cuff' if rolled else 'Button cuff',
                  [cuff-lower*6,cuff,cuff+lower*4,cuff+lower*9,end-lower*9,
                   end-lower*5,end-lower*2,end,end+lower*1.1],
                  [q-4,q+6,q+8,q+6,q+4,q+6,q+4,q-5,q-12],self.cloth,
                  14,lateral,lambda a,i: 1+.028*sin(3*a+i*.2),cap=False)
        # Recess the turned cuff, retaining a shadow well around the wrist.
        welt = [end-lower*12+(pt-end)*.68 for pt in cuff_rows[-1]]
        dark = ('937b58' if rolled else '342630',27)
        self.add('Cuff return',ring_mesh([cuff_rows[-1],welt],True,False),dark)
        stitch = ('ac885f' if rolled else 'c48e61',27)
        self.tube('Sleeve facing',cuff_rows[5],1.15,
                  stitch,4,lower,cap=False)
        self.button('Cuff button',end-lower*14+lateral*(q+5),lateral,4)
        return cuff

    def nail(self,rows,above):
        # Trace the actual distal facets. Along both edges the enamel turns
        # under the finger so no detached plane can show against a dark prop.
        patch = []
        end = rows[-5:-1]
        for j,row in enumerate(end):
            n = len(row)
            centre = sum(row,V((0,0,0)))/n
            i = max(range(n),key=lambda q: (row[q]-centre).dot(above))
            breadth = (.64,.95,.95,.64)[j]
            left = row[i].lerp(row[(i-1)%n],breadth)
            right = row[i].lerp(row[(i+1)%n],breadth)
            ridge = row[i]+(row[i]-centre).normalized()*(.31 if j in (1,2) else .08)
            patch.append([left.lerp(centre,.006),ridge,right.lerp(centre,.006)])
        self.add('Nail', ring_mesh(patch,False,False),
                 ('e9aa9a' if self.female else 'd3927b',26))

    def digits(self, base, palm, width, reach, fold, size):
        """Finger rays. fold is the total grip angle in radians per ray."""
        for j in range(4):
            k = (.955,1,.918,.78)[j]*size
            length = (76,83,78,67)[j]*size
            lateral = (26,8,-9,-24.5)[j]*size
            p = base+width*lateral+reach*((-3,1,-1,-8)[j]*size)+palm*(abs(lateral)*.12)
            path = [p-reach*21-width*lateral*.18,p-reach*11-width*lateral*.06,p-reach*4]
            for u, a in zip((.1,.22,.11,.08,.19,.085,.12,.055,.04),
                            (.07,.10,.14,.275,.58,.67,.91,.97,.99)):
                angle = fold[j]*a
                p = (p+(reach*cos(angle)+palm*sin(angle)+width*(1.4-j)*.046)*u*length)
                path.append(p.copy())
            sections = self.tube('Finger '+str(j+1),path,[(r*k,r*k*.965) for r in
                      (5.5,8.2,10.4,10.2,8.9,9.35,8.6,7.5,8.1,7.4,5.75,2.1)],
                      self.skin,9,width)
            if j == 2 and self.florist and not self.person:
                axis = (path[4]-path[3]).normalized()
                mid = path[3].lerp(path[4],.54)
                self.tube('Fine brass band',[mid-axis*1.6,mid+axis*1.6],
                          (10.4*k,9.7*k),BRASS,10,width)
            if fold[j] < 2:
                outward = -(palm*cos(fold[j])-reach*sin(fold[j]))
                self.nail(sections,outward)

    def hand(self, side, elbow, wrist, reach, palm, fold, thumb=None):
        d = reach.normalized()
        b = d.cross(palm).normalized()*(-side)
        p = (palm-d*palm.dot(d)).normalized()
        r = .926 if self.female else 1
        cuff = self.sleeve(side,elbow,wrist)
        # Flatten from carpus toward the metacarpal heads and cup the palm.
        low = (wrist-elbow).normalized()
        rows=[]
        def skin(pos,tangent,x,y,limit=99,at=0):
            u,v = axes(tangent,b)
            row=[]
            for i in range(16):
                q=i*tau/16
                tx, ty=cos(q),sin(q)
                point=pos + u*(tx*r*min(x,limit)) + v*(ty*r*min(y,limit))
                if at:
                    # Thumb pad and heel of the palm; cup the metacarpals.
                    thenar=math.exp(-((at-47)/25)**2)
                    point+=u*(max(0,tx)**2*thenar*4)
                    point+=p*(2.45*tx*tx+4.5*thenar*max(0,tx))
                    if at>54:
                        point-=tangent*(3.25-4.1*tx+4.25*tx*tx)*min(1,(at-54)/36)
                        point+=p*min(0.,p.dot(v*ty))*(2.35*sin(3.9*tx*pi))
                row.append(point)
            rows.append(row)
        skin(cuff,low,38,33)
        turn = min(34,.75*(wrist-cuff).length)
        skin(cuff.lerp(wrist-low*turn,.6),low,34,27)
        for pos,dx,rad in crook(wrist,low,d,turn,4):
            skin(pos,dx,29,20,rad-2)
        for f,x,y,h in [(40,33,19,3),(55,36,16,2),(67,38,14,1),(79,38,12,1),
                        (89,36,10,0),(94,31,7,0)]:
            skin(wrist+(d*f+p*h)*r,d,x,y,at=f)
        self.add('Palm and forearm',ring_mesh(rows,True,True),self.skin)
        base = wrist+d*(83*r)
        self.digits(base,p,b,d,fold,r)
        knots = thumb or [(16,8,14),(23,11,25),(31,17,38),(42,22,51),
                          (48,25,66),(50,26,73),(54,26,89),(54,25,94)]
        ray=[wrist+(b*u+p*v+d*z)*r for u,v,z in knots]
        # Roll the opposing thumb into the thenar pad and round the end of
        # the distal phalanx. Sleeve grips expose the nail to the viewer.
        ray[0] = wrist + (b*14+p*5+d*12)*r
        ray[1] = ray[1].lerp(wrist+(b*19+p*9+d*22)*r,.47)
        ray[2]=ray[2].lerp((ray[1]+ray[3])*.5,.34)
        ray[3]=ray[3].lerp((ray[2]+ray[4])*.5,.31)
        # Interpolate thenar, MCP joint, distal crease and terminal pad
        # along a curved ray to keep the thumb in contact through the bend.
        thumb_path=[]
        for i in range(len(ray)-1):
            t0=along(ray,i)*.5
            t1=along(ray,i+1)*.5
            thumb_path += [ray[i],ray[i].lerp(ray[i+1],.5)+(t0-t1)*.125]
        thumb_path.append(ray[-1])
        thumb_rows = self.tube('Thumb',thumb_path,[(x*r,y*r) for x,y in [
                  (7,9),(14,12),(17.7,15),(19,15.2),(17,14.4),(15,13.3),(12.8,12),
                  (11.9,11.5),(11.4,11.7),(11.5,11.9),(11.4,11.1),(10.1,10.4),
                  (9.5,9.6),(7.8,7.3),(4.1,3.8)]],self.skin,10,b)
        above = (p if not self.person and not self.florist else b)
        self.nail(thumb_rows,above)
        # Bridge the first metacarpal web. The fold recedes into the palm
        # on opposition and stretches when the index finger points.
        membrane=[]
        for i in range(5):
            f=i*.25
            root=wrist+r*(b*(16+5*f)+d*(36+39*f)+p*5)
            tip=ray[i+3]
            row=[]
            for j in range(4):
                t=j/3
                q=root.lerp(tip,t)
                q+=p*math.sin(pi*t)*(5-4*f)
                row.append(q)
            membrane.append(row)
        self.add('First web',ring_mesh(membrane,False,False),self.skin)


    def album(self):
        # The sleeve is gripped from below with the supporting thumb facing out.
        c = V((-125,377,-516))
        across = X*cos(.33)-Z*sin(.33)
        normal = X*sin(.33)+Z*cos(.33)
        up = Y*cos(.075)-normal*sin(.075)
        front = across.cross(up).normalized()
        def pt(x,y,z=0):
            return c+across*x+up*y+front*z

        def block(name,x,y,width,height,z,d,finish):
            a = [pt(x+i*width*.5,y+j*height*.5,z+k*d*.5)
                 for k in (-1,1) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
            faces = [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
            self.add(name,(a,faces),finish,False)

        ink = ('133541',5)
        coral = ('df6043',5)
        block('Folded record sleeve',0,0,312,312,0,6,ink)
        # A screen-printed sunrise, mountains and an uncoated paper obi strip.
        self.tube('Disc', [pt(38,28,3.5),pt(38,28,4.2)],86,coral,44,across)
        for i in range(12):
            block('Screened horizon',35,26-i*9,188,1+i*.58,5.1,.8,ink)
        ridges = [(-153,-49),(-68,-12),(-24,-34),(14,-7),(33,-24),(94,-4),(152,-37)]
        for idx,(dy,finish) in enumerate([(0,('71908c',5)),(-42,('315760',5))]):
            self.add('Horizon',ring_mesh(
                [[pt(x,y+dy,6+idx) for x,y in ridges],
                 [pt(x,-141,6+idx) for x,y in ridges]],False,False),finish)
        block('Obi',-107,0,37,312,9,1,CREAM)
        block('Pressing stamp',-107,-119,24,29,10.2,.9,coral)
        for j in range(7):
            block('Catalogue ink',-107,132-j*18,15 if j<3 else 8,
                  11 if j<3 else 7,10.2,.9,ink)
        for j,width in enumerate([49,32,28,18]):
            block('Liner credits',126-width*.5,-98-7*j,width,3,10,.8,CREAM)
        self.hand(-1,V((-437,188,-595)),pt(-159,-185,-26),
                  up*.91+across*.45,front,[.516,.532,.585,.646],
                  [(17,12,9),(28,18,18),(38,34,27),(44,47,37),
                   (47,47,59),(46,44,71),(43,42,84),(40,40,90)])
        self.hand(1,V((-16,217,-732)),pt(196,-111,-27),
                  -across+up*.23,front,[.551,.571,.621,.689],
                  [(17,12,9),(29,17,14),(37,31,20),(44,42,30),
                   (49,46,52),(50,46,63),(48,44,79),(47,41,84)])

    def sprig(self):
        # A single branch of white anemones presented across the bench.
        olive = ('45633a',27)
        start = V((-176,139,-489))
        top = V((24,513,-536))
        branch = [start,start.lerp(top,.23),start.lerp(top,.44),start.lerp(top,.69),top]
        self.tube('Gift stem',branch,[3,3,3,2.1,1.8],olive,7)
        for j in range(6):
            root = start.lerp(top,.60+j*.055)
            u = -1 if j%2 else 1
            aim = V((u*.96,.49,u*.25)).normalized()
            a = X*(-.45)+Y*u*.86
            tip = root + aim*(99-j*5)
            middle = root.lerp(tip,.48)-Z*15
            self.add('Foliage',([root,middle+a*11,middle-a*11,middle+Z*6,tip],
                               [(0,1,3),(3,2,0),(1,4,3),(3,4,2)]),olive)
        for i,(p,s) in enumerate([(top,1.),(top+V((-68,-21,23)),.77)]):
            if i:
                self.tube('Bud stem',[branch[3],p-Y*38,p],[2,1.8,1.7],olive,6)
            f = V((.67 if i else -.15,.42,1)).normalized()
            a,b = axes(f,X)
            for k in range(9):
                t = k*tau/9
                radial = a*cos(t)+b*sin(t)
                tang = a*(-sin(t))+b*cos(t)
                rows = []
                for off,wide,rise in [(2,3,0),(11,9,3),(24,10,12),(29,4,19)]:
                    rows.append([p+s*(radial*off+tang*wide*j+f*(rise+3*j*j+2*(k%2)))
                                 for j in (-1,0,1)])
                self.add('Anemone petals',ring_mesh(rows,False,False),
                         (('fff4cc','f2ceba','f1d8ce')[k%3],27))
            self.tube('Pollen',[p+f*7,p+f*11,p+f*14],[7*s,8*s,3*s],
                      ('56364c',27),10,a)
        self.hand(1,V((-75,224,-797)),V((-38,305,-588)),V((-.12,.12,1)),
                  V((-.88,.47,-.13)),[3.26,3.26,3.24,2.94],
                  [(21,9,10),(27,12,21),(32,20,36),(38,24,55),
                   (34,23,71),(29,23,82),(20,23,94),(16,24,99)])
        self.hand(-1,V((-386,223,-634)),V((-235,184,-537.35)),
                  V((1,.24,.1)),Z,[1.34,1.59,1.62,1.8],
                  [(21,10,10),(28,13,22),(35,18,35),(37,25,51),
                   (33,27,73),(29,27,80),(25,23,92),(23,22,98)])

    def guest(self):
        if self.florist:
            self.hand(-1,V((111,286,-867)),V((143,349,-632)),
                      V((-.67,.18,.95)),V((-.35,1,.25)),[.18,.44,.74,1.01])
            self.hand(1,V((467,261,-648)),V((249,211,-615)),
                      V((-1,.38,-.39)),V((-.1,.85,-.65)),[.74,.94,1.23,1.38])
        else:
            self.hand(-1,V((152,217,-727)),V((176,354,-517)),
                      V((-.95,.40,.29)),V((-.47,-1,.073)),[.32,1.69,1.95,2.16],
                      [(14,6,14),(20,9,24),(27,11,38),(33,17,51),
                       (34,26,63),(30,34,71),(21,42,81),(19,44,84)])
            # Fingers cup the strap where it crosses the clavicle.
            self.hand(1,V((484,174,-677)),V((397,332,-507)),
                      V((-.76,.7,-.24)),-Z,[1.81,1.79,1.87,1.94],
                      [(14,6,12),(21,10,26),(31,12,35),(37,14,47),
                       (42,15,66),(44,15,72),(44,21,91),(43,22,95)])

    def construct(self):
        self.chest()
        if self.person:
            self.guest()
        elif self.florist:
            self.sprig()
        else:
            self.album()


def build(florist: bool):
    for person in (0,1):
        Tailor(florist,person).construct()
