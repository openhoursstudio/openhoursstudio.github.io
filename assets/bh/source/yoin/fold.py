"""A small folded tsuru caught by the earliest sun off a lacquer counter."""
from math import cos,sin,pi,tau
from mathutils import Vector
import random
import bpy
import kiln as K


def kozo(name,colour):
    m=K.clay(name,colour,.56)
    shader=m.node_tree.nodes['Principled BSDF']
    shader.inputs['Sheen Weight'].default_value=.038
    tex=K.node(m,'TexCoord',-1200,0).outputs['Object']
    local=K.noise(m,tex,72,540,2.4)
    fibre=K.noise(m,tex,211,-220,2.1)
    tint=K.paint(m,local,[(.19,tuple(c*.61 for c in colour)),
                          (.62,tuple(c*1.10 for c in colour)),(.89,tuple(c*1.52 for c in colour))],-630,430)
    K.link(m,tint,shader.inputs['Base Color'])
    K.bump(m,fibre,.0031,.34)
    return m


def crane():
    rng=random.Random(920)
    scarlet=kozo('Shu • vermilion',(.644,.017,.007))
    madder=kozo('Akane • inner pleats',(.413,.008,.003))
    bright=kozo('Beni • handmade paper',(.827,.041,.013))
    trim=K.clay('Kinpaku • gold leaf',(.954,.616,.184),.245,1)
    glint=trim.node_tree.nodes['Principled BSDF']
    glint.inputs['Emission Color'].default_value=(1,.531,.089,1)
    glint.inputs['Emission Strength'].default_value=.235
    fibre=K.clay('Unbleached kozo fibre',(.868,.316,.079),.484)
    gold=[]
    fibres=[]

    def fold(name,v,ids,stock=scarlet,rich=1):
        ob=K.mesh(name,v,ids,stock,False)
        thick=ob.modifiers.new('Paper thickness','SOLIDIFY')
        thick.thickness=.0082
        thick.offset=0
        bevel=ob.modifiers.new('Thumb crease','BEVEL')
        bevel.width=.004
        bevel.segments=3
        bevel.use_clamp_overlap=True
        for indices in ids:
            a,b,c=(Vector(v[i]) for i in indices)
            n=(b-a).cross(c-a)
            area=n.length/2
            n.normalize()
            x=(b-a).normalized()
            y=n.cross(x)
            for i in range(round(42*area*rich)):
                u=rng.random()
                w=rng.random()
                if u+w>1:u,w=1-u,1-w
                if min(u,w,1-u-w)<.046:continue
                center=a+(b-a)*u+(c-a)*w
                r=rng.uniform(.005,.021)
                t=rng.random()*tau
                vec=x*cos(t)+y*sin(t)
                perp=x*sin(t)-y*cos(t)
                foil=i%2==0
                A=vec*r*(1.2 if foil else 2.4)
                B=perp*r*(rng.uniform(.24,.83) if foil else .112)
                for side in (-1,1):
                    p=center+n*.0046*side
                    dest=gold if foil else fibres
                    dest.append([p-A-B*.36,p+A*.84-B,p+A+B*.33,p-A*.85+B*.8])
        return ob

    def edge(a,b):
        a,b=Vector(a),Vector(b)
        K.tube('Glint at the crease',[tuple(a),tuple(b)],.0052,trim)

    def foil(tip,base,inner):
        # Two pressed pinstripes echo the foil line on the opening crane.
        tip,base,inner=map(Vector,(tip,base,inner))
        n=(base-tip).cross(inner-tip).normalized()*.00478
        for sign in (-1,1):
            for d,e in ((.034,.054),(.077,.086)):
                quad=[tip.lerp(inner,d),base.lerp(inner,d),base.lerp(inner,e),tip.lerp(inner,e)]
                gold.append([pt+n*sign for pt in quad])

    def surf(tip,base,inner):
        # Seigaiha combs silk-screened onto the outermost folded panel.
        tip,base,inner=map(Vector,(tip,base,inner))
        n=(base-tip).cross(inner-tip).normalized()
        length=(base-tip).length
        x=(base-tip).normalized()
        y=n.cross(x)
        origin=tip+n*.00483
        if n.y>0:origin=tip-n*.00483
        for row in range(3):
            for i in range(-2+row,3-row):
                cx=length*(.565+i*.079+.016*row)
                cy=.079+row*.082
                for j in range(3):
                    r=.047+j*.018
                    run=[]
                    for step in range(16):
                        a=pi*(step/15)
                        for width in (.0,.0056):
                            run.append(origin+x*(cx+(r+width)*cos(a))+y*(cy+(r+width)*sin(a)))
                        if step:gold.append([run[-4],run[-3],run[-1],run[-2]])

    # The inflated back, four creases and two reverse folds.
    front=(-.827,0,.751)
    rear=(.673,0,.916)
    apex=(.029,0,1.413)
    bottom=(-.152,0,.006)
    point=(-1.778,.028,2.535)
    chin=(-1.724,.022,2.206)
    beak=(-2.423,.022,1.858)
    tail=(2.65,-.015,2.123)
    for side in (-1,1):
        neck=(-.375,.117*side,.209)
        foldpoint=(-1.473,.112*side,2.14)
        anchor=(-.335,.396*side,.714)
        hip=(.456,.387*side,.703)
        seat=(.189,.071*side,.006)
        fold('Breast',[front,anchor,apex,hip,rear,bottom,seat],
             [(0,1,2),(1,3,2),(2,3,4),(1,0,5),(1,5,6),(1,6,3),(3,6,4)],scarlet)
        fold('Neck',[front,neck,foldpoint,point],[(0,1,2),(0,2,3)],bright)
        fold('Throat',[neck,foldpoint,chin],[(0,1,2)],madder)
        fold('Breast gusset',[neck,bottom,front,anchor],[(0,1,2),(0,3,1)],madder)
        edge(tuple(Vector(neck).lerp(Vector(foldpoint),.109)),foldpoint)
        fold('Beak',[point,foldpoint,chin,beak],[(0,1,2),(0,2,3)],scarlet)
        outer=(.461,.158*side,.03)
        crease=(.948,.152*side,.64)
        fold('Tail',[rear,crease,outer,tail],[(0,1,2),(1,3,2),(0,3,1)],bright)
        # Wing valleys meet under the ridge like the paper model.
        wingtip=(-.229,side*3.018,2.451)
        spar=(.159,1.428*side,1.063)
        aft=(1.184,.687*side,.69)
        fold('Wing',[anchor,wingtip,spar,aft,hip],[(0,1,2),(2,1,3),(0,2,4),(4,2,3)],scarlet,1.7)
        fold('Return fold',[aft,hip,seat,outer],[(0,1,2),(3,0,2)],madder)
        edge(tuple(Vector(wingtip).lerp(Vector(aft),.013)),aft)
        foil(wingtip,aft,spar)
        if side==-1:surf(wingtip,aft,spar)
    edge(point,beak)
    for name,chips,material in [('Gold leaf',gold,trim),('Kozo threads',fibres,fibre)]:
        K.mesh(name,[point for quad in chips for point in quad],
               [(4*i,4*i+1,4*i+2,4*i+3) for i in range(len(chips))],material,False)


def build(scene,assets):
    crane()
    world=bpy.data.worlds.new('Studio • morning')
    scene.world=world
    env=K.node(world,'TexEnvironment',-610,140)
    env.image=bpy.data.images.load(str(assets/'comfy_cafe.hdr'))
    bg=world.node_tree.nodes['Background']
    K.link(world,env.outputs[0],bg.inputs[0])
    bg.inputs[1].default_value=.183
    K.lamp('Lower bounce',(-2,-6,.185),(0,-.8,1.1),177,3.8,(1,.855,.79),1.21)
    K.lamp('Garden veil',(4,-4.43,2.013),(0,-.6,1),138,2.07,(1,.685,.391),.88)
    # Deep, gently mottled lacquer.
    black=K.clay('Polished urushi',(.016,.006,.003),.096,coat=.033)
    noise=K.noise(black,K.node(black,'TexCoord',-1150,30).outputs['Object'],4.21,100,2.3)
    K.bump(black,noise,.0035,.18)
    K.box('Desk',(0,-.8,-.14),(34,11,.285),black,.041)
    walnut=K.woodgrain(assets)
    shoji=K.glow('Washi screen',(1,.41,.154),1.)
    sh=shoji.node_tree.nodes['Principled BSDF']
    coords=K.node(shoji,'TexCoord',-1220,0).outputs['Object']
    dist=K.node(shoji,'VectorMath',-940,0)
    dist.operation='DISTANCE'
    dist.inputs[1].default_value=(9.87,0,.668)
    K.link(shoji,coords,dist.inputs[0])
    atten=K.node(shoji,'Math',-760,0)
    atten.operation='MULTIPLY'
    atten.inputs[1].default_value=.081
    K.link(shoji,dist.outputs['Value'],atten.inputs[0])
    sky=K.paint(shoji,atten.outputs[0],[(.01,(2.21,.794,.122)),(.134,(.364,.086,.011)),
             (.293,(.099,.02,.004)),(.559,(.019,.007,.003)),(1,(.0038,.003,.003))],-386,44)
    K.link(shoji,sky,sh.inputs['Emission Color'])
    sh.inputs['Base Color'].default_value=(.014,.011,.008,1)
    light=K.glow('Daybreak',(1,.401,.086),4.)
    K.box('Sliding screen',(0,10.255,1),(39,.056,15),shoji)
    for i in range(-9,12):
        K.box('Cedar slat',(i*2.18-.119,9.82,1),(.141,.301,14),walnut,.017)
    for i in range(-3,6):
        K.box('Lattice',(0,9.714,.223+i*2.646),(33,.272,.106),walnut,.009)
    K.ball('Sunrise',(9.87,10.03,1.668),(.717,.041,.717),light)
    rim=K.lamp('Eastern light',(8,7,2.21),(.06,-.31,.94),169,1.445,(1,.494,.137),3)
    rim.visible_glossy=False
    K.lamp('Window',(-1,-3,6),(0,0,1),221,4.2,(1,.699,.563),3.7)
    K.lamp('Bounce',(-4.3,1,3),(0,0,.81),131,3.8,(.699,.814,1))
    c=bpy.data.cameras.new('Studio camera')
    cam=bpy.data.objects.new('A slow turn',c)
    scene.collection.objects.link(cam)
    scene.camera=cam
    c.dof.use_dof=True
    c.dof.aperture_fstop=.266
    c.dof.aperture_blades=11
    c.lens=64
    def animate(u):
        a=u*tau
        rim.data.energy=172+8*cos(a)
        cam.location=(-4.67+.418*sin(a),-11.82-.24*cos(a),3.061+.171*sin(a))
        target=Vector((-.09,0,1.231))
        cam.rotation_euler=(target-Vector(cam.location)).to_track_quat('-Z','Y').to_euler()
        c.dof.focus_distance=(Vector((-.29,-.197,1.21))-Vector(cam.location)).length
    animate(0)
    return animate
