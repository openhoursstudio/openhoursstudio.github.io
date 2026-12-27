"""One street, six lit shops. XY in metres, Z up. Looking along +Y."""
from math import sin,cos,pi,tau,atan2
from random import Random
import bpy
from mathutils import Vector as V
import kiln as k
import stone

centres=[(1,3.75),(-1,7.40),(1,14.42),(-1,18.95),(1,22.12),(-1,26.65)]
names=['propaganda','hotaru','kaede','hanabiyori','onkei','asa']
warm=(1,.423,.157)
ivory=(1,.673,.37)
blue=(.215,.658,1)
lampRig=[]
practicals=[]

def glow(name,color,power):
    m=k.clay(name,tuple(i*.36 for i in color),.42)
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Emission Color'].default_value=(*color,1)
    p.inputs['Emission Strength'].default_value=power
    m.cycles.emission_sampling='NONE'
    return m

def grime(name,color,scale=11,metal=0.,coat=.34):
    m=k.clay(name,color,.34,metal,coat)
    p=m.node_tree.nodes.get('Principled BSDF')
    nodes=m.node_tree.nodes
    n=nodes.new("ShaderNodeTexNoise")
    n.inputs['Scale'].default_value=scale
    n.inputs['Detail'].default_value=5.
    k.link(m,nodes.new('ShaderNodeTexCoord').outputs['Object'],n.inputs['Vector'])
    r=k.paint(m,n.outputs[0],[(.26,tuple(x*.29 for x in color)),(.61,color),(.74,tuple(x*1.14 for x in color))],-210,230)
    k.link(m,r,p.inputs['Base Color'])
    k.bump(m,n.outputs[0],.003,.24)
    return m

def root(name,pos=(0,0,0)):
    ob=bpy.data.objects.new(name,None)
    bpy.context.scene.collection.objects.link(ob)
    ob.location=pos
    return ob

def family(start,name,pos):
    objs=[o for o in bpy.context.scene.objects if o not in start and not o.parent]
    main=root(name,pos)
    for o in objs:
        o.parent=main
    return main

def wire(name,pts,radius,mat):
    ob=k.tube(name,pts,radius,mat)
    ob.data.resolution_u=6
    ob.data.bevel_resolution=1
    return ob

def lantern(i,size):
    e=1.86
    x=-1.58
    y=-.916 if i==3 else -.739
    k.box("Cedar / hanger",(x,-.416,2.38),(.045,.852,.053),cedar,.004)
    k.box("Brass shoe",(x,y,2.38),(.054,.045,.059),brass,.003)
    wire('Waxed cord',[(x,y,2.39),(x,y,2.03)],.006,cable)
    l=root("Chōchin %d"%i,(x,y,2.32))
    l.scale=(size,)*3
    pal=[paperRed,paperRed,paperIvory,paperPink,paperIvory,paperIvory]
    profile=[(.086,-.685),(.107,-.67)]
    for j in range(47):
        t=j/46
        w=.096+.087*(sin(t*pi)**.39)
        z=-.657+.539*t
        profile.extend([(w-.002,z-.003),(w+.001,z),(w-.002,z+.003)])
    profile.extend([(.094,-.095),(.081,-.076)])
    shell=k.turned("Oiled washi",profile,[pal[i]],segments=48,hand=False)
    shell.modifiers.clear()
    shell.parent=l
    # Bamboo rib shadows and uneven brightness at the top and bottom ties.
    light=pal[i].copy()
    lamp=light.node_tree.nodes.get('Principled BSDF')
    loc=light.node_tree.nodes.new('ShaderNodeTexCoord')
    sep=light.node_tree.nodes.new('ShaderNodeSeparateXYZ')
    k.link(light,loc.outputs['Generated'],sep.inputs[0])
    c=pal[i].node_tree.nodes.get('Principled BSDF').inputs['Emission Color'].default_value[:3]
    tint=k.paint(light,sep.outputs[2],[(t,tuple(f*x for x in c)) for t,f in [(0,.061),(.18,.404),(.48,1.),(.84,.411),(1,.03)]],-375,30)
    k.link(light,tint,lamp.inputs['Emission Color'])
    shell.data.materials[0]=light
    for j in range(1,47):
        t=j/46
        w=.096+.087*(sin(t*pi)**.39)
        ob=wire('Split bamboo',[(w*sin(q*pi/10),-w*cos(q*pi/10),-.659+.539*t) for q in range(21)],.00125,ink)
        ob.parent=l
    for z in [-.696,-.099]:
        cap=k.turned("Lacquered rim",[(.093,z),(.102,z+.009),(.104,z+.051),(.095,z+.064)],[cable],segments=32,hand=False)
        cap.parent=l
    # Open three-leaf crest. Individual strokes follow the lantern curvature.
    for a in (-1.94,.04,2.1):
        for r in (.105,.094):
            def surf(px,pz):
                return (.19*sin(a+px/.18),-.19*cos(a+px/.18),-.383+pz)
            ob=wire('Hanko', [surf(r*cos(t*pi/14),r*sin(t*pi/14)) for t in range(29)],.0037,ink)
            ob.parent=l
        for arm in range(3):
            ang=tau*arm/3
            ob=wire('Tomoe',[surf(.034*cos(ang+t*.37)+.037*cos(ang)-.014*sin(ang),.034*sin(ang+t*.37)+.037*sin(ang)+.014*cos(ang)) for t in range(6)],.012,ink)
            ob.parent=l
    lampRig.append(l)

def outer(i,assets):
    import front,goods
    side,y=centres[i]
    start=set(bpy.context.scene.objects)
    front.build(i,assets)
    goods.build(i,assets)
    import green
    green.build(i,assets)
    lantern(i,.93 if i==3 else 1.)
    # Street level soft boxes stand in for the diffusers under each eave.
    k.lamp('Inside',(.04,.77,2.14),(.12,.06,.47),54,1.28,ivory,.42)
    k.lamp('Eaves',(.22,-.76,2.23),(.3,-.08,.24),36,2.96,ivory,.1)
    k.lamp('Washi pool',(-1.58,-.77,1.55),(-1.44,-.91,0),27,.47,(1,.11,.029) if i in (0,1) else warm)
    k.lamp('Hood',(.05,-.96,3.25),(.1,-.28,2.19),21,2.5,warm,.21)
    # Standing sign with flanged bracket, enamel shop number.
    k.box('Bracket',(1.86,-.48,3.86),(.052,1.13,.052),cable)
    k.box('Blade',(1.86,-.67,3.41),(.161,.488,1.02),cable,.021)
    for f in (-1,1):
        k.box('Blade • rim',(1.86+.082*f,-.67,3.41),(.009,.446,.957),paperRed if i in (0,2,4) else paperIvory,.003)
        for z in (3.81,3.01):
            k.box("Stripe",(1.86+.092*f,-.67,z),(.011,.394,.021),ink)
        ob=bpy.data.curves.new('Shop name','FONT')
        ob.body='\n'.join(['酒場','麺屋','喫茶','生花','音盤','珈琲'][i])
        ob.align_x=ob.align_y='CENTER'
        ob.size=.322
        ob.font=font
        text=bpy.data.objects.new('Street typography',ob)
        bpy.context.scene.collection.objects.link(text)
        text.rotation_euler=(pi*.5,0,pi*.5*f)
        text.location=(1.86+.095*f,-.67,3.41)
        ob.materials.append(ink)
    anchor=family(start,names[i],(2.48*side,y,0))
    anchor.rotation_euler.z=-side*pi*.5

class Batch:
    def __init__(self):
        self.b={}
    def box(self,loc,dimensions,mat):
        vs,fs=self.b.setdefault(mat,([],[]))
        a=len(vs)
        x,y,z=loc
        dx,dy,dz=[v*.5 for v in dimensions]
        vs.extend((x+i*dx,y+j*dy,z+l*dz) for l in (-1,1) for j in (-1,1) for i in (-1,1))
        fs.extend(tuple(n+a for n in q) for q in [(0,2,3,1),(4,5,7,6),(0,1,5,4),(1,3,7,5),(3,2,6,7),(2,0,4,6)])
    def emit(self):
        for m,(v,f) in self.b.items():k.mesh(m.name,v,f,m,False)

def city():
    rng=Random(72)
    b=Batch()
    glazed=k.clay('Window • blue black',(.013,.032,.04),.162,.45,.37)
    concrete=grime('Age • stucco',(.162,.16,.139),7)
    steel=k.clay('Corrugated steel',(.182,.218,.221),.242,.65)
    screen=glow('Screens',(.21,.56,.81),.69)
    for side in (-1,1):
        edges=[-11]
        for x,y in centres:
            if x==side:edges.extend((y-2.33,y+2.33))
        edges.append(43.)
        for lo,hi in zip(edges[::2],edges[1::2]):
            count=max(1,round((hi-lo)/3.05))
            w=(hi-lo)/count
            for j in range(count):
                y=lo+w*(j+.5)
                h=rng.uniform(6.5,12)
                b.box((side*4.97,y,h*.5),(4.86,w,h),concrete if j%2 else cedar)
                for z in [1.32,4.14,6.94,9.74]:
                    if z>h-.94:break
                    b.box((side*2.52,y,z),( .12,w*.864,1.9),glazed)
                    count2=max(3,round(w*2.7))
                    for f in range(count2):
                        v=y+w*.83*((f+.5)/count2-.5)
                        mat=rng.choice([screen,paperSoft,paperSoft,glazed]) if z<2 or rng.random()>.8 else glazed
                        b.box((side*2.46,v,z),(.046,w*.83/count2-.018,1.71),mat)
                        b.box((side*2.4,v,z),(.077,.024,1.87),cedar)
                    for dz in [-.923,.55,.92]:b.box((side*2.39,y,z+dz),(.12,w*.88,.06),cable)
                    b.box((side*2.35,y,z+1.04),(.58,w,.077),steel)
                    if z<2:
                        for f in range(int(w*9)):
                            b.box((side*2.28,y-.46*w+f*.102,1.29),(.076,.056,2.39),cedar)
                        b.box((side*2.22,y,.18),(.22,w,.36),cable)
                        b.box((side*2.26,y,2.535),(.38,w,.36),ink)
                        b.box((side*2.08,y,2.38),(.06,w*.914,.024),paperIvory)
                if j%2==0:
                    sx=side*1.865
                    b.box((sx,y,3.54),(.22,.32,1.6),ink)
                    for q in (-1,1):
                        b.box((sx,y+.17*q,3.54),(.197,.035,1.54),rng.choice([screen,paperRed,paperIvory]))
                        for t in range(6):
                            b.box((sx,y+.19*q,2.95+t*.224),(.1,.013,.043),ink)
                if y<30:
                    k.lamp('Clerestory',(side*2.1,y,2.26),(side*.7,y,0),rng.uniform(16,54),w*.73,rng.choice([blue,ivory,warm]),.2)
        for n in range(23):
            y=rng.uniform(-6,51)
            h=rng.uniform(10.,31.)
            x=side*rng.uniform(5.1,14.4)
            b.box((x,y,h*.5),(4,6,h),concrete)
            for floor in range(2,int(h/2.5)):
                for column in range(5):
                    b.box((x-2.02*side,y+column-2,floor*2.5),(.1,.81,1.27),rng.choice([screen,paperSoft]) if rng.random()<.232 else glazed)
    for j in range(5):
        y=2+j*7.9
        side=(-1)**j
        pole=k.turned("Pole",[(.093,0),(.084,1.3),(.064,7.92)],[concrete],segments=12,hand=False)
        pole.location=(side*2.,y,0.)
        pole.modifiers.clear()
        for z in [4.1,5.6,6.3,7.5]:
            b.box((side*1.842,y,z),(.97,.054,.084),cable)
            for f in range(4):
                b.box((side*(1.53+f*.21),y,z+.095),(.055,.078,.164),steel)
        if j<4:
            for n in range(9):
                z=rng.uniform(4.38,7.23)
                u=(-1 if n%4 else 1)
                wire('Service drop',[(side*(1.85+rng.uniform(-.255,.16)),y,z),(side*.3,y+3.89,z-.84+rng.uniform(-.26,.064)),(-side*1.875,y+7.9,z+.23)],.011 if u<0 else .024,cable)
            for n in range(4):
                x=side*(1.32+n*.164)
                wire('Parallel feeder',[(x,y-8,6.431),(x,y,6.35),(x,y+8.1,5.91),(x,y+15.8,6.35)],.012,cable)
        b.box((side*1.72,y,4.14),(.76,.38,.16),cable)
        b.box((side*1.62,y,4.056),(.46,.29,.035),screen)
        k.lamp("Sodium",(side*1.62,y,4.01),(.26*side,y,0),79,1.,blue,.28)
    lanternRun(b)
    b.emit()

def build(s,assets):
    global cedar,brass,cable,paperRed,paperIvory,paperPink,paperSoft,ink,font,sky
    font=bpy.data.fonts.load('C:/Windows/Fonts/YuGothB.ttc')
    cedar=grime('Burnished cedar',(.098,.036,.012))
    brass=k.clay('Brass',(.56,.285,.047),.2,.87)
    ink=k.clay('Sumi',(.008,.003,.002),.54)
    cable=k.clay('Weatherproof',(.013,.016,.018),.28,.39)
    paperRed=glow('Beni',(1,.041,.008),3.7)
    paperIvory=glow('Kinari',(1,.493,.16),3.2)
    paperPink=glow('Ume',(1,.26,.18),3.)
    paperSoft=glow('Shoji',(1,.51,.22),1.29)
    stone.build(assets)
    for i in range(6):outer(i,assets)
    city()
    s.world=bpy.data.worlds.new("Rain, before sunrise")
    s.world.use_nodes=True
    sky=s.world.node_tree.nodes.get('Background')
    sky.inputs[0].default_value=(.105,.236,.387,1)
    sky.inputs[1].default_value=.29
    for j in range(7):
        l=k.lamp('Night sky',(.3,5.88*j,9.8),(0,5.88*j,0),510,5,(.247,.51,.855),6)
        practicals.append(l)
    for side,y in centres:
        k.lamp('Cross bounce',(side*-1.14,y-1.6,3.76),(2.3*side,y,1.55),102,3,blue,1.3)
    cam=bpy.data.cameras.new("Kowa")
    s.camera=bpy.data.objects.new("Gimbal",cam)
    s.collection.objects.link(s.camera)
    cam.dof.use_dof=True
    cam.dof.aperture_fstop=1.5
    cam.dof.aperture_blades=9
    cam.clip_end=160
    cam.sensor_fit='HORIZONTAL'
    return s.camera

def aim(cam,n,u):
    a=tau*u
    stone.update(u)
    for j,o in enumerate(lampRig):
        o.rotation_euler=(.027*sin(a+j),.065*sin(a+j+.4),.092*cos(a+j*.75))
    if n<0:
        eye=(.09+.078*sin(a),-1.34-.223*cos(a),1.255)
        target=(.06,9.2,2.08)
        mm=25.
        focus=6.47
    else:
        side,y=centres[n]
        eye=(-side*(1.364+.108*cos(a)),y-[1.94,1.69,.75,.93,1.27,1.69][n]+.156*sin(a),1.364)
        target=(side*2.28,y-.08,1.535)
        mm=22.3
        focus=3.36
    sun=max(0,n-2)/3
    for l in practicals:
        l.data.energy=192+sun*1850
        l.data.color=(.247+sun*.47,.51+sun*.14,.855-sun*.22)
    sky.inputs[1].default_value=.162+sun*.916
    cam.location=eye
    cam.rotation_euler=(V(target)-V(eye)).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=mm
    cam.data.dof.focus_distance=focus

def lanternRun(b):
    # The shot recedes into a T-junction behind a small red shrine gate.
    obs=glow('Night windows',(.047,.117,.148),.295)
    for z in range(11):
        for j in range(-9,10):
            b.box((j*.78,43.04,.71+1.5*z),(.78,.32,1.52),ink)
            if abs(j)>1 and (j*17+z*13)%7<2:
                b.box((j*.78,42.84,.77+1.5*z),(.51,.09,.75),obs if (j*z)%4 else paperSoft)
    lacquer=grime('Bengara',(.328,.017,.007))
    for j in (-1,1):
        col=k.turned("Shrine",[(.25,0),(.205,3.8)],[lacquer],segments=32,hand=False)
        col.location=(j*1.63,36.,0)
        col.rotation_euler.y=-j*.059
        k.lamp('Sill',(j*1.68,35.63,.19),(j*1.46,36,2.4),54,.25,(1,.095,.026))
        for t in range(9):
            b.box((j*1.46,37.4+t*.58,1.09),(.092,.092,2.1),lacquer)
            b.box((j*1.46,37.4+t*.58,1.79),(.28,.28,.52),paperRed)
    b.box((0,36,3.37),(4.46,.234,.245),lacquer)
    b.box((0,36,3.87),(4.88,.362,.312),lacquer)
    b.box((0,36,4.083),(5.15,.62,.16),ink)
    b.box((0,35.94,3.65),(.294,.39,.61),brass)
    b.box((0,42.86,2.4),(2.28,.14,4.81),glow('End of street',(.013,.052,.059),.64))
    for j in range(7):
        b.box((-.876+j*.296,42.69,1.59),(.042,.32,3.1),cable)
    for j in [-1,1]:
        k.lamp('Street arch',(j*.91,38,3.11),(0,32,.08),113,2.25,blue)
    for n in range(4):
        y=9.81+n*7.1
        wire('String of lights',[(-2.39,y,4.89),(0,y,4.166),(2.39,y,4.89)],.012,cable)
        for t in range(-3,4):
            x=t*.59
            h=4.16+.124*x*x
            bulb=k.turned('Matsuri',[(.052,h-.32),(.138,h-.267),(.14,h-.087),(.066,h-.049)],[paperRed if (t+n)%3 else paperIvory],segments=12,hand=False)
            bulb.location=(x,y,0.)
            b.box((x,y,h-.051),(.14,.14,.12),ink)
            b.box((x,y,h-.328),(.132,.14,.072),ink)
    for y in [4.57,10.7,17.41,23.51,30.23]:
        s=1 if y in [4.57,17.41] else -1
        b.box((s*2.35,y,4.676),(.46,1.04,.676),cedar)
        b.box((s*2.09,y,4.676),(.093,.99,.601),ink)
        for j in range(26):
            b.box((s*2.04,y,4.396+j*.022),(.047,.94,.009),cable)
        wire("Coolant",[(s*2.11,y+.52,4.461),(s*2.1,y+.58,4.11),(s*2.24,y+.654,3.877),(s*2.32,y+.626,3.12)],.041,cable)
