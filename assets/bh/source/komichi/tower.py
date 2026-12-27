"""Tokyo night skyline. Four-foot lattice, two glazed decks and aviation lights.

The working dimensions below are in metres. Only the baked positions are
normalised, so the parent can size all meshes together from the foot up.
"""
from math import cos, sin, tau, pi
from random import Random

import bpy
from mathutils import Vector


class Stock:
    def __init__(self, name, colour, power):
        self.v, self.f = [], []
        self.name = 'Shiba / ' + name
        m = self.material = bpy.data.materials.new(self.name)
        m.use_nodes = True
        p = m.node_tree.nodes.get('Principled BSDF')
        p.inputs['Base Color'].default_value = (*colour, 1)
        p.inputs['Roughness'].default_value = .38
        p.inputs['Emission Color'].default_value = (*colour, 1)
        p.inputs['Emission Strength'].default_value = power
        # A distant practical seen by camera and reflections. Do not dilute
        # the city light tree by sampling the thousands of tiny face lamps.
        m.cycles.emission_sampling = 'NONE'

    def beam(self, a, b, d, n=4):
        a,b = Vector(a),Vector(b)
        w=(b-a).normalized()
        u=w.cross(Vector((0,0,1) if abs(w.z)<.96 else (0,1,0))).normalized()
        v=w.cross(u)
        j=len(self.v)
        ring=[.5*d*(u*cos(tau*i/n)+v*sin(tau*i/n)) for i in range(n)]
        for p in (a,b):
            self.v.extend(p+offset for offset in ring)
        self.join(j,n)

    def join(self,j,n):
        for i in range(n):
            k=(i+1)%n
            self.f.append((j+i,j+k,j+k+n,j+i+n))
        self.f.extend((tuple(reversed(range(j,j+n))),tuple(range(j+n,j+n+n))))

    def collar(self,z,top,r,s=None,sides=12):
        j=len(self.v)
        for h,rad in ((z,r),(top,s if s is not None else r)):
            for k in range(sides):
                a=tau*(k+.5)/sides
                self.v.append(Vector((rad*cos(a),rad*sin(a),h)))
        self.join(j,sides)

    def finish(self):
        mesh=bpy.data.meshes.new(self.name)
        mesh.from_pydata([v/333. for v in self.v],[],self.f)
        mesh.materials.append(self.material)
        mesh.update()
        obj=bpy.data.objects.new(self.name,mesh)
        bpy.context.scene.collection.objects.link(obj)
        return obj


def build():
    rng=Random(892)
    shadow=Stock('backlit oxide',(.26,.021,.004),.46)
    rust=Stock('vermilion',(.99,.068,.008),1.96)
    orange=Stock('upwash',(1.,.165,.028),4.45)
    gold=Stock('floodlit enamel',(1.,.39,.14),7.6)
    ivory=Stock('white enamel',(1.,.68,.37),5.5)
    dark=Stock('parapets',(.036,.024,.021),.2)
    beacon=Stock('warning lights',(1.,.009,.002),26.)
    lamps=Stock('observation windows',(1.,.754,.456),12.)
    dim=Stock('gallery glass',(.134,.116,.112),.34)
    # A lattice apron flares into four independent legs. Each radial
    # section uses its own offset on the soil side and the opening side.
    levels=[
        (1.3,47.,34.),(12.,41.9,29.),(25.,36.8,24.),
        (37.,32.6,19.5),(49.,29.3,15.2),(59.,27.,10.2),
        (66.,25.7,.0),(77.,23.4,.0),(89.,21.2,.0),
        (102.,19.25,.0),(114.,17.6,.0),(125.,16.1,.0),
        (137.,14.9,.0),(148.,13.8,.0),(158.,13.1,.0),
        (170.,12.,.0),(182.,11.,.0),(194.,9.85,.0),
        (206.,8.93,.0),(218.,8.05,.0),(230.,7.14,.0),
        (241.,6.37,.0),(252.,5.49,.0),(263.,4.7,.0)]
    def at(side,x,y,z):
        return ((x,y,z),(-y,x,z),(-x,-y,z),(y,-x,z))[side]
    for side in range(4):
        p=at(side,40.,40.,0.)
        dark.beam(p,at(side,40.,40.,2.),19.,8)
        for j,((z,r,g),(h,s,f)) in enumerate(zip(levels,levels[1:])):
            hot,mid,cold=(
                (gold,orange,rust) if z<25 or 148<=z<182 else
                (ivory,gold,orange) if 206<=z<230 or z>=241 else
                (orange,rust,shadow))
            q=max(.62,1-z*.002)
            hot.beam(at(side,r,r,z),at(side,s,s,h),2.68*q,6)
            # Cross-girders run only across the two feet below the arch.
            for k in (-1,1):
                a,b,c,d=at(side,g*k,r,z),at(side,r*k,r,z),at(side,f*k,s,h),at(side,s*k,s,h)
                mid.beam(a,b,1.3*q)
                if z<66 or k==1:
                    hot.beam(a,c,2.14*q if z<66 else 1.18*q)
                mid.beam(a,d,1.19*q)
                cold.beam(b,c,1.08*q)
                lo=(Vector(a)+Vector(b))*.5
                hi=(Vector(c)+Vector(d))*.5
                cold.beam(lo,hi,.72*q)
                if j%3==0:
                    lamp=Vector(a).lerp(Vector(b),.88)
                    gold.beam(lamp,lamp+Vector((0,0,1.7)),1.6*q)
            if j in (6,11,15,19):
                hot.beam(at(side,-r,r,z+1.6),at(side,r,r,z+1.6),.85)
            if j in (6,12,17,20):
                beacon.beam(at(side,r,r,z),at(side,r,r,z+1.6),1.25,6)
    # Central lift shafts. A luminous side catches the practical light,
    # leaving the diagonals on the opposite side readable at distance.
    for sign in (-1,1):
        shadow.beam((sign*2.7,0,.0),(sign*2.7,0,252),5.25)
        rust.beam((sign*2.7,-1.7,148),(sign*2.7,-1.7,244),2.6)
        for i in range(11):
            a=153+i*8.
            orange.beam((sign*2.45,0,a),(sign*2.45,0,a+5.9),4.)
    def deck(z,r,h,n):
        dark.collar(z-.21*h,z,.77*r,r,n)
        rust.collar(z,z+.12*h,r,1.01*r,n)
        dim.collar(z+.12*h,z+.8*h,r*.978,None,n)
        ivory.collar(z+.39*h,z+.46*h,r,None,n)
        dark.collar(z+.8*h,z+.97*h,r*1.04,None,n)
        gold.collar(z+.97*h,z+h,r*1.01,None,n)
        for i in range(n):
            ang=tau*i/n
            a,b=r*cos(pi/n)*.984,r*sin(pi/n)
            def window(x,e):
                return (a*cos(ang)-x*sin(ang),a*sin(ang)+x*cos(ang),z+h*e)
            for x in (-.64,0,.64):
                for e in (.25,.618):
                    m=rng.choice((dim,dim,lamps,ivory,gold,dark))
                    m.beam(window((x-.24)*b,e),window((x+.24)*b,e),h*.178,6)
            if i%(n//4)==0:
                beacon.beam(window(0,1),window(0,1.105),1.36,6)
    deck(138.,21.,13.,12)
    deck(243.,10.4,10.,16)
    orange.collar(253,261,5.3,4.4)
    gold.collar(260.7,262,6.6)
    for j in range(8):
        z=262.+8.25*j
        r=4.15-.438*j
        (rust if j%2==0 else ivory).collar(z,z+8.25,r,r-.438)
        (gold if j<5 else orange).collar(z,z+.68,r+.53)
        if j<4:
            for k in range(4):
                orange.beam(at(k,r,0,z),at(k,r-.438,0,z+8.25),.66)
    ivory.collar(328.,331.5,.51,.36)
    beacon.collar(331.5,333.,.92)
    return [batch.finish() for batch in (shadow,rust,orange,gold,ivory,dark,beacon,lamps,dim)]
