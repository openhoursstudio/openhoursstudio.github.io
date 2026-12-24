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
        s = 1 if female else 1.15
        d = 0 if female else 17
        self.tube('Throat', [self.eye-Y*h-self.N*z for h,z in
                 [(39,8),(80,9),(109,13),(131,14),(155+d,14),(178+d,14),(198+d,13)]],
                 [(45*s,48*s),(43*s,49*s),(44*s,47*s),(48*s,48*s),
                  (53*s,46*s),(78*s,56*s),(92*s,63*s)],self.skin,20,self.H)
        pattern = [
            (143,53,52,-14,0),(149,63,59,-14,1),(163,98,68,-13,1.5),
            (181,142,76,-14,1),(197,163,81,-14,1),(216,165,86,-13,3),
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
        # A continuous bias binding folds across the entire open neckline
        # and returns under the outer layer. The front sits below the nape.
        band = []
        first = self.florist and not self.person
        for radius,h in ((.8,16),(.97,17),(1.04,13),(1.04,8),(1.09,3),(1.17,-2),(1.18,-10)):
            row = []
            for j in range(24):
                a = -tau*j/24
                lift = h + (1-cos(a))*4 + (0 if first else 4)
                row.append(self.eye + self.H*(sin(a)*radius*54*s)
                           + self.N*(cos(a)*radius*54*s-14)
                           - Y*(143+d-lift))
            band.append(row)
        self.add('Bias binding',ring_mesh(band,True,False),lining)
        trim = 'bf9e76' if first else ('ceb794' if self.person else '44665b')
        edge = band[3][-6:]+band[3][:7]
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
                return .077 if i<4 else .089-.057*sin(min(1,(i-4)/13)*pi*.67)
            rows = []
            for i in range(0,22):
                q = hem(i)
                row = [self.cloth_point(i,side*(q+(1-q)*j/17),10) for j in range(18)]
                rows.append(row[::-1] if side==1 else row)
            self.add('Jacket panel',ring_mesh(rows,False,False),self.cloth)
            self.tube('Placket',[self.cloth_point(i,side*hem(i),11) for i in range(0,22)],
                      (6,3),self.cloth,6,self.H)
            lapel = [[self.cloth_point(i,t*side,18) for t in (a,(a+b)*.5,b)]
                     for i,a,b in [(0,.06,.405),(1,.06,.36),(2,.07,.29),(3,.071,.21),
                                   (4,.082,.186),(5,.087,.108)]]
            if side==1:
                lapel=[row[::-1] for row in lapel]
            self.add('Collar point',ring_mesh(lapel,False,False),self.cloth)
            self.tube('Rolled edge',[row[-1 if side<0 else 0] for row in lapel],2.2,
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
        s = self.eye + self.H*(side*(151 if fem else 176)) - Y*(216 if fem else 233) - self.N*13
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
        sew(s-upper*37, 16, .055)
        sew(s-upper*32, 31, .06)
        sew(s-upper*21, 46, .06)
        sew(s+upper*1, 52, .064)
        sew(s+upper*26, 56, .075)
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
                  14,lateral,lambda a,i: 1+.028*sin(3*a+i*.2))
        stitch = ('ac885f' if rolled else 'c48e61',27)
        self.tube('Sleeve facing',cuff_rows[5],1.15,
                  stitch,4,lower,cap=False)
        self.button('Cuff button',end-lower*14+lateral*(q+5),lateral,4)
        return cuff

    def digits(self, base, palm, width, reach, fold, size):
        """Finger rays. fold is the total grip angle in radians per ray."""
        for j in range(4):
            k = (.96,1,.955,.81)[j]*size
            length = (76,83,78,67)[j]*size
            lateral = (1.5-j)*18*size
            p = base+width*lateral+reach*((-3,1,-1,-8)[j]*size)+palm*(abs(lateral)*.12)
            path = [p-reach*8]
            for u, a in zip((.1,.22,.11,.08,.19,.085,.12,.055,.04),
                            (.07,.10,.14,.275,.58,.67,.91,.97,.99)):
                angle = fold[j]*a
                p = (p+(reach*cos(angle)+palm*sin(angle)+width*(1.4-j)*.046)*u*length)
                path.append(p.copy())
            self.tube('Finger '+str(j+1),path,[(r*k,r*k*.904) for r in
                      (10.3,10.6,9.3,9.45,8.75,8.05,8.2,7.3,6.1,3.8)],
                      self.skin,8,width)
            if j == 2 and self.florist and not self.person:
                axis = (path[2]-path[1]).normalized()
                mid = path[1].lerp(path[2],.54)
                self.tube('Fine brass band',[mid-axis*1.6,mid+axis*1.6],
                          (10.4*k,9.7*k),BRASS,10,width)
            if fold[j] < 2:
                tip = path[-1]
                axis = (tip-path[-4]).normalized()
                across = (width-axis*width.dot(axis)).normalized()
                outward = -(palm*cos(fold[j])-reach*sin(fold[j]))
                rows = [[tip-axis*dist+(across*span*m+outward*(high-1.6*m*m))*k
                         for m in (-1,0,1)] for dist,span,high in
                         [(2,3.1,5.9),(5,5.6,6.8),(10,5.9,7.44),(13,4.2,7.55)]]
                if across.cross(-axis).dot(outward)<0:
                    rows=[row[::-1] for row in rows]
                self.add('Nail', ring_mesh(rows,False,False),
                         ('f1c1a8' if self.female else 'd39c85',26))

    def hand(self, side, elbow, wrist, reach, palm, fold, thumb=None):
        d = reach.normalized()
        b = d.cross(palm).normalized()*(-side)
        p = (palm-d*palm.dot(d)).normalized()
        r = .926 if self.female else 1
        cuff = self.sleeve(side,elbow,wrist)
        # Flatten from carpus toward the metacarpal heads and cup the palm.
        low = (wrist-elbow).normalized()
        rows=[]
        def skin(pos,tangent,x,y,limit=99):
            u,v = axes(tangent,b)
            rows.append([pos + u*(cos(q)*r*min(x,limit)) + v*(sin(q)*r*min(y,limit))
                         for q in (i*tau/16 for i in range(16))])
        skin(cuff,low,38,33)
        turn = min(32,.75*(wrist-cuff).length)
        skin(cuff.lerp(wrist-low*turn,.6),low,34,27)
        for pos,dx,rad in crook(wrist,low,d,turn,4):
            skin(pos,dx,30,20,rad-2)
        for f,x,y,h in [(40,36,19,3),(58,39,16.5,2),(75,40,14,1),(84,37,12,0),(91,30,7,0)]:
            skin(wrist+(d*f+p*h)*r,d,x,y)
        self.add('Palm and forearm',ring_mesh(rows,True,True),self.skin)
        base = wrist+d*(83*r)
        self.digits(base,p,b,d,fold,r)
        knots = thumb or [(24,9,10),(28,11,25),(33,16,38),(39,19,52),
                          (45,22,72),(44,24,80),(42,28,95),(41,28,101)]
        self.tube('Thumb',[wrist+(b*u+p*v+d*z)*r for u,v,z in knots],
                  [x*r for x in (11,16,16,12,11,10,9,6)],self.skin,9,b)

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
                  up*.91+across*.45,front,[.22,.19,.24,.36],
                  [(17,12,9),(28,18,18),(38,34,27),(44,47,37),
                   (47,47,59),(46,44,71),(43,42,84),(40,40,90)])
        self.hand(1,V((-16,217,-732)),pt(196,-111,-27),
                  -across+up*.23,front,[.18,.18,.22,.3],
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
        self.hand(-1,V((-386,223,-634)),V((-235,184,-538)),
                  V((1,.24,.1)),Z,[1.34,1.59,1.62,1.8],
                  [(21,10,10),(28,13,22),(35,18,35),(37,25,51),
                   (33,27,73),(29,27,80),(25,23,92),(23,22,98)])

    def guest(self):
        if self.florist:
            self.hand(-1,V((111,286,-867)),V((126,294,-637)),
                      V((-.46,.08,1)),Y,[.46,.57,.72,.95])
            self.hand(1,V((467,261,-648)),V((242,205,-604)),
                      V((-1,.23,-.27)),Y,[.54,.66,.94,1.13])
        else:
            self.hand(-1,V((139,208,-776)),V((163,321,-602)),
                      V((-.47,.21,1)),V((-1,1,.17)),[.23,1.25,1.48,1.72])
            # Fingers cup the strap where it crosses the clavicle.
            self.hand(1,V((484,174,-677)),V((397,332,-506)),
                      V((-.76,.7,-.24)),-Z,[1.44,1.53,1.87,1.94])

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
