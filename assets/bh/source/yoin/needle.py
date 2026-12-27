"""One side of Midnight Sound. Scale on the deck is centimetres."""
import bpy
import kiln as K
import random
from math import sin,cos,pi,tau
from mathutils import Vector

def group(name):
    ob=bpy.data.objects.new(name,None)
    bpy.context.scene.collection.objects.link(ob)
    return ob

def part(parent,ob):
    ob.parent=parent
    return ob

def turned(name,r,z,h,mat,roll=.008,segments=96):
    p=[(r*.06,z),(r-roll,z),(r,z+roll),(r,z+h-roll),(r-roll,z+h),(r*.06,z+h)]
    pts=[(rr*cos(i*tau/segments),rr*sin(i*tau/segments),zz) for rr,zz in p for i in range(segments)]
    polys=[]
    for k in range(len(p)-1):
        for i in range(segments):
            a=k*segments+i
            b=k*segments+(i+1)%segments
            polys.append((a,b,b+segments,a+segments))
    polys.extend([tuple(reversed(range(segments))), tuple(range(len(pts)-segments,len(pts)))])
    ob=K.mesh(name,pts,polys,mat)
    for poly in ob.data.polygons:
        if poly.index//segments not in (1,2,3):poly.use_smooth=False
    return ob

def etch(parent,s,xyz,height,m,front=False):
    data=bpy.data.curves.new('Print','FONT')
    data.body=s
    data.align_x='CENTER'
    data.align_y='CENTER'
    data.size=height
    ob=bpy.data.objects.new(s,data)
    bpy.context.scene.collection.objects.link(ob)
    data.materials.append(m)
    ob.location=xyz
    if front:ob.rotation_euler.x=pi/2
    return part(parent,ob)

def press():
    m=K.clay('Lacquer • cut on the lathe',(.004,.0045,.006),.19)
    p=m.node_tree.nodes['Principled BSDF']
    (p.inputs.get('Anisotropic') or p.inputs['Anisotropic IOR Level']).default_value=.405
    tan=K.node(m,'Tangent',-210,-600)
    tan.direction_type='RADIAL'
    tan.axis='Z'
    K.link(m,tan.outputs[0],p.inputs['Tangent'])
    coord=K.node(m,'TexCoord',-1190,100).outputs['Object']
    n=K.node(m,'TexWave',-800,130)
    n.wave_type='RINGS'
    n.rings_direction='Z'
    n.inputs['Scale'].default_value=3.31
    K.link(m,coord,n.inputs[0])
    signal=n.outputs['Fac']
    rough=K.paint(m,signal,[(0.,(.192,)*3),(.72,(.169,)*3),(1,(.124,)*3)],-510,150)
    K.link(m,rough,p.inputs['Roughness'])
    K.bump(m,signal,.00093,.47)
    return m

def paper(parent):
    red=K.clay('Vermilion stock',(.61,.038,.009),.66)
    ochre=K.clay('Rising sun ink',(.97,.42,.072),.59)
    ink=K.clay('Black ink',(.021,.004,.002),.66)
    cream=K.clay('Cream ink',(.95,.83,.5),.64)
    part(parent,turned('B side',4.98,0,.026,red,.004,180))
    def ring(r,z,width,mat):
        points=[(q*cos(a*tau/180),q*sin(a*tau/180),z) for q in (r-width,r) for a in range(180)]
        part(parent,K.mesh('Ink ring',points,[(i,i+180,(i+1)%180+180,(i+1)%180) for i in range(180)],mat,False))
    ring(4.88,.027,.05,ochre)
    ring(4.74,.027,.014,cream)
    ring(.474,.035,.034,ink)
    # Ginkgo veins stamped on the label.
    for i in range(-4,5):
        a=i*.186
        end=(2.91+sin(a)*.842,.291+cos(a)*.844,.032)
        part(parent,K.tube('Icho',[(2.91,.291,.032),end],.025,ochre))
    part(parent,turned('Sun',1.45,.027,.005,ochre,.0008)).location.y=2.28
    etch(parent,'Y O I N',(0,2.4,.035),1.31,ink)
    etch(parent,'T O K Y O    R A I N',(0,-2.18,.032),.54,cream)
    etch(parent,'S I D E   A      /      3 3   R P M',(0,-2.94,.035),.291,cream)
    etch(parent,'B H   •   0 1',(2.98,0,.035),.31,cream)
    etch(parent,'S T E R E O',(-2.98,0,.035),.31,cream)
    for i in range(7):
        y=-1.262-i*.062
        dx=2.93+.065*i
        part(parent,K.box('Ultrafine ink',(0,y,.034),(dx*2,.021,.0005),ochre))

def cartridge(metal,brass,rubber):
    head=group('Moving magnet')
    shell=K.clay('Smoked anodised aluminium',(.039,.035,.034),.335,1)
    body=K.clay('Bengara lacquer',(.35,.023,.009),.233,coat=.45)
    bone=K.clay('Honey-coloured insulator',(.98,.675,.314),.34)
    black=K.clay('Enamel',(.003,.004,.007),.19)
    diamond=K.clay('Stylus',(.81,.88,.95),.118)
    def box(n,loc,size,m,r=.02):
        return part(head,K.box(n,loc,size,m,r))
    def line(n,pts,r,m):
        return part(head,K.tube(n,pts,r,m))
    def disc(n,x,y,r,z,h,m,b=.009):
        ob=part(head,turned(n,r,z,h,m,b,48))
        ob.location.xy=(x,y)
        return ob
    # The cantilever is pivoted at the rear. Only the gemstone tip touches the record.
    line('Diamond',[(0,0,.001,.1),(0,0,.039,.77),(0,0,.091)],.024,diamond)
    line('Boron',[(0,-.055,.066,.60),(0,.48,.207),(0,.83,.303,1.52)],.029,metal)
    box('Damper',(0,.79,.373),(.39,.4,.226),black,.08)
    box('Lower magnet',(0,.566,.529),(.917,1.37,.301),rubber,.072)
    box('Cartridge',(0,.573,.787),(1.205,1.63,.469),body,.079)
    box('Inlay',(0,.565,.928),(1.213,1.653,.042),brass,.012)
    box('Shield',(0,.698,1.091),(1.29,1.81,.233),black,.035)
    box('Needle mark',(0,-.242,.656),(.037,.013,.102),bone,.004)
    etch(head,'Y O I N',(0,-.244,.814),.204,bone,True)
    box('Shim',(0,.596,1.225),(1.508,1.67,.074),metal,.017)
    box('Headshell',(0,.847,1.347),(1.73,2.35,.181),shell,.052)
    box('Rib',(0,1.394,1.461),(.339,1.196,.113),shell,.032)
    for sign in (-1,1):
        x=.633*sign
        box('Adjustable slot',(x,.39,1.438),(.209,1.157,.013),black,.012)
        disc('Washer',x,.552,.204,1.435,.045,brass)
        disc('M2',x,.552,.173,1.473,.094,metal)
        slot=box('Screw slot',(x,.552,1.568),(.286,.033,.007),black,.003)
        slot.rotation_euler.z=sign*.687+.2
        for i in range(4):disc('Recess',sign*.298,.717+.287*i,.097,1.43,.012,black,.003)
    # Arched finger lift and rubber grip.
    line('Finger lift',[(.72,.24,1.36),(.97,.24,1.442),(1.265,.23,1.946),(1.919,.213,2.159)],.051,metal)
    line('Grip',[(1.36,.231,2.009,.774),(1.76,.219,2.136),(2.14,.19,2.198,.791)],.088,black)
    for i,col in enumerate([(.041,.15,.22),(.54,.04,.021),(.065,.19,.073),(.46,.456,.415)]):
        x=(-.335 if i<2 else .335)
        z=.756+.256*(i%2)
        wire=K.clay('Output pair',col,.35)
        line('Pin',[(x,1.28,z),(x,1.669,z)],.061,brass)
        line('Wire',[(x,1.63,z),(x*1.29,1.96,z-.07),(x*.71,2.351,1.01),(x*.55,2.507,1.402)],.038,wire)
    line('Mount',[(0,1.62,1.44),(0,2.72,1.44)],.295,shell)
    line('Tonearm',[(0,2.526,1.44),(0,4.76,1.44),(1.61,8.52,1.51),(2.21,16.3,1.71)],.466,metal)
    for j,(y,l,r,m) in enumerate([(2.254,.13,.433,metal),(2.37,.153,.46,brass),(2.521,.797,.585,shell),
                                   (3.328,.064,.576,brass),(3.43,.14,.515,black)]):
        line('Bayonet ferrule',[(0,y,1.44),(0,y+l,1.44)],r,m)
    for i in range(13):
        y=2.57+i*.058
        line('Machined ring',[(0,y,1.44),(0,y+.021,1.44)],.592,metal)
    for i in range(4):
        box('Copper vent',(.607,.28+.22*i,.771),(.008,.066,.171),black,.002)
    return head

def build(scene,assets):
    metal=K.clay('Chrome',(.81,.8,.777),.183,1)
    brass=K.clay('Champagne',(.81,.461,.141),.246,1)
    rubber=K.clay('Vulcanised rubber',(.009,.011,.014),.495)
    gloss=K.clay('Lead-in',(.003,.004,.006),.115)
    disc=group('33 1/3 RPM')
    part(disc,turned('Lacquered edge',15,-.186,.175,gloss,.033,280))
    part(disc,turned('Grooves',14.48,-.035,.035,press(),.005,340))
    for j in (6.2,7.916,9.835,11.82,13.067):
        p=[(r*sin(i*tau/320),-r*cos(i*tau/320),.002) for r in (j,j+.074) for i in range(320)]
        part(disc,K.mesh('Silence',p,[(i,320+i,320+(i+1)%320,(i+1)%320) for i in range(320)],gloss,False))
    part(disc,turned('Run out',5.88,0,.005,gloss,.001,196))
    turned('Spindle',.36,0,1.14,metal,.083)
    paper(disc)
    head=cartridge(metal,brass,rubber)
    head.location=(8.82,-2.36,0)
    head.rotation_euler.z=-.249
    turned('Mat',14.9,-.469,.28,rubber,.026,184)
    turned('Platter',15.11,-1.89,1.426,metal,.027,236)
    cabinet=K.woodgrain(assets)
    K.box('Console',(0,1,-4),(47,35,3.8),cabinet,.19)
    K.box('Piano black',(0,1,-2.),(46.4,34.4,.233),gloss,.109)
    # Room behind the deck
    world=bpy.data.worlds.new('Jazz kissa')
    scene.world=world
    env=K.node(world,'TexEnvironment',-610,140)
    env.image=bpy.data.images.load(str(assets/'comfy_cafe.hdr'))
    bg=world.node_tree.nodes['Background']
    K.link(world,env.outputs[0],bg.inputs[0])
    bg.inputs[1].default_value=.31
    K.box('Wall',(10,61,9),(189,1,93),rubber)
    panel=K.clay('Koshi',(.076,.03,.008),.37)
    for i in range(-19,15):
        K.box('Cedar',(i*2.35,47,3),(.95,.83,26),panel,.1)
    K.lamp('Street glow',(-16,40,-.4),(0,47,2),1306,8,(1,.22,.047),25)
    K.lamp('Blue sign',(-28,37,-.3),(-16,47,1),480,7,(.2,.52,1),15)
    led=K.glow('Power • amber',(1,.045,.009),3.7)
    K.box('Valve amplifier',(-6.3,25,-.67),(21,6,6),rubber,.2)
    K.box('Meter plate',(-6.3,21.98,-.67),(20.5,.15,5.5),metal,.11)
    backlight=K.glow('Needle dial',(1,.414,.106),.78)
    meters=[]
    for idx in [-13.17,-8.33]:
        K.box('VU',(idx,21.809,-.03),(4.5,.25,2.967),rubber,.12)
        K.box('Dial',(idx,21.683,-.03),(4.1,.12,2.687),backlight,.075)
        hand=K.tube('VU hand',[(0,0,0),(0,0,2.14)],.058,rubber)
        hand.location=(idx,21.551,-1.288)
        meters.append(hand)
        for j in range(10):
            a=.136*(j-4.5)
            K.tube('Ticks',[(idx+q*sin(a),21.568,-1.288+q*cos(a)) for q in (1.85,2.24)],.029,rubber)
    for j in range(4):
        x=-4.53+1.901*j
        K.tube('Gain',[(x,21.989,-.23),(x,21.062,-.23)],.816,metal)
        K.tube('Power',[(x,21.83,1.19),(x,21.65,1.19)],.124,led)
    amber=K.glow('Filament',(1,.292,.058),3.7)
    gold=K.glow('Old tube',(1,.68,.358),7.4)
    teal=K.glow('Back alley',(.097,.46,.54),2.6)
    rng=random.Random(301)
    for i in range(15):
        x=rng.uniform(-30,9)
        y=rng.uniform(25,57)
        z=rng.uniform(-3,3)
        m=rng.choice([amber,amber,gold,teal])
        if i==0:lamp=K.ball('City light',(x,y,z),(.236,)*3,m)
        else:
            bulb=lamp.copy()
            bulb.data=lamp.data.copy()
            bulb.data.materials[0]=m
            bulb.location=(x,y,z)
            scene.collection.objects.link(bulb)
    K.lamp('Gold key',(1,4,6),(8,-2,0),980,8,(1,.57,.27),2)
    K.lamp('Blue window',(11,5,5),(8,-2,0),369,3,(.29,.633,1),6)
    K.lamp('Bounce',(3,-9,4),(8,-2,.78),164,4.35,(1,.72,.52),2.7)
    K.lamp('Rim',(5,10,3),(8,-2,1.1),242,1.54,(1,.329,.096),3)
    K.lamp('Phono light',(12,-8,3.8),(8.941,-2.36,.63),138,2.13,(1,.714,.491),3.7)
    c=bpy.data.cameras.new('Macro')
    cam=bpy.data.objects.new('Close listen',c)
    scene.collection.objects.link(cam)
    scene.camera=cam
    c.dof.use_dof=True
    c.dof.aperture_fstop=.165
    c.dof.aperture_blades=11
    c.lens=81
    def animate(u):
        a=u*tau
        disc.rotation_euler.z=.137-3*a
        # Slightly offset damped meter arms. Each partial repeats on the loop boundary.
        for channel,hand in enumerate(meters):
            hand.rotation_euler.y=(-.116+.054*channel+.153*sin(4*a+channel*.36)
                                    +.057*cos(10*a+.41*channel)+.034*sin(18*a-.32*channel))
        cam.location=(18.1+.77*sin(a),-28.03-.853*cos(a),6.53+.381*sin(a))
        target=Vector((7.84,-1.85,.458))
        cam.rotation_euler=(target-Vector(cam.location)).to_track_quat('-Z','Y').to_euler()
        c.dof.focus_distance=(Vector((8.82,-2.38,.67))-Vector(cam.location)).length
    animate(0)
    return animate
