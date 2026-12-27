"""Tsubaki. Each camellia grows on its own springy stem, shop scale in decimetres."""
from math import sin, cos, pi, tau, exp, sqrt
from random import Random
import bpy
import kiln as K
from mathutils import Vector as V


def mottled(name, dark, light, rough, coat=0, grain=80):
    m=K.clay(name,dark,rough,coat=coat)
    p=m.node_tree.nodes['Principled BSDF']
    x=K.node(m,'TexCoord',-1200,0).outputs['Object']
    stain=K.noise(m,x,8,90,4)
    K.link(m,K.paint(m,stain,[(.24,dark),(.78,light)],-650,360),p.inputs['Base Color'])
    K.bump(m,K.noise(m,x,grain,-330,2.),.006,.39)
    return m


def thin(name, rough, weight):
    # Pigment is sampled across individual growing petals, not across the whole head.
    m=K.clay(name,(.1,.1,.1),rough)
    p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Specular IOR Level'].default_value=.21
    p.inputs['Sheen Weight'].default_value=.1
    attr=K.node(m,'Attribute',-800,600)
    attr.attribute_name='Pigment'
    K.link(m,attr.outputs['Color'],p.inputs['Base Color'])
    xyz=K.node(m,'TexCoord',-1200,0).outputs['Object']
    K.bump(m,K.noise(m,xyz,168,-350,2.),.003,.26)
    back=K.node(m,'BsdfTranslucent',0,-485)
    K.link(m,attr.outputs['Color'],back.inputs['Color'])
    mix=K.node(m,'MixShader',370,0)
    mix.inputs[0].default_value=weight
    K.link(m,p.outputs[0],mix.inputs[1])
    K.link(m,back.outputs[0],mix.inputs[2])
    K.link(m,mix.outputs[0],m.node_tree.nodes['Material Output'].inputs['Surface'])
    return m


def grid(parent,name,mat,nu,nv,eval_pt):
    vertices,colors,faces=[],[],[]
    for i in range(nu+1):
        for j in range(nv+1):
            p,c=eval_pt(i/nu,2*j/nv-1)
            if i*j:
                a=len(vertices)
                faces.append((a-nv-2,a-1,a,a-nv-1))
            vertices.append(p)
            colors.extend((*c,1.))
    o=K.mesh(name,vertices,faces,mat)
    o.parent=parent
    color=o.data.color_attributes.new('Pigment','FLOAT_COLOR','POINT')
    color.data.foreach_set('color',colors)
    return o


def frame(scene, name, pos, up=(0,0,1), parent=None):
    f=bpy.data.objects.new(name,None)
    scene.collection.objects.link(f)
    f.parent=parent
    f.location=pos
    if up!=(0,0,1):f.rotation_euler=V(up).to_track_quat('Z','Y').to_euler()
    return f


def set_shop(scene, assets, rng):
    scene.world=bpy.data.worlds.new('Flower shop reflections')
    world=scene.world
    env=K.node(world,'TexEnvironment',-610,140)
    env.image=bpy.data.images.load(str(assets/'comfy_cafe.hdr'))
    bg=world.node_tree.nodes['Background']
    K.link(world,env.outputs[0],bg.inputs[0])
    bg.inputs[1].default_value=.18
    table=K.box('Oiled walnut',(0,0,-.15),(19,7,.3),K.woodgrain(assets),.035)
    uv=table.data.uv_layers.new(name='Counter UV')
    for loop in table.data.loops:
        uv.data[loop.index].uv=table.data.vertices[loop.vertex_index].co[:2]
    black=K.clay('Night',(.009,.013,.015),.61)
    framewood=K.clay('Old cedar',(.053,.018,.009),.46)
    K.box('Wall',(0,8.5,2),(27,.1,17),black)
    for i in range(-19,20):
        K.box('Koshi',(i*.41,8.,3),(.11,.22,14),framewood)
    for i in range(3):
        K.box('Drawer',(0,6.6,i*2.9),(22,1.6,.15),framewood)
    bulb=K.glow('Filament',(1,.41,.095),5.)
    paper=K.glow('Washi',(1,.56,.27),1.45)
    window=K.glow('Sky',(.23,.48,.55),.245)
    for i in range(4):
        K.box('Window',(3.7+.61*i,7.4,2.1),(.52,.18,7),window)
    K.box('Lantern',(-4.5,6,4.36),(.98,.74,2.85),paper)
    for i in range(27):
        x=rng.choice((-1,1))*rng.uniform(1.7,6.9)
        z=rng.uniform(-1.3,5.75)
        r=rng.uniform(.025,.11)
        K.ball('Glint',(x,rng.uniform(3.9,7),z),(r,r,r),bulb).visible_glossy=False
    glaze=mottled('Oribe glaze',(.004,.012,.008),(.023,.078,.073),.28,.6,45)
    gold=K.clay('Brass',(.65,.39,.07),.27,1.)
    profile=[(.05,.022),(.72,.022),(.8,.027),(.82,.085),(.87,.158),(.965,.34),
             (.993,.64),(.964,.87),(.889,1.01),(.751,1.12),(.59,1.17),(.483,1.2),
             (.453,1.222),(.455,1.26),(.46,1.29),(.46,1.309),(.425,1.313),
             (.395,1.29),(.405,1.24),(.404,1.15),(.72,.83),(.745,.35),(.46,.22)]
    K.turned('Oribe flower vessel',profile,[glaze,gold],[(13,1),(15,1)])
    K.lamp('Through paper',(-4.3,-4.5,6.2),(0,0,2.3),408,2.7,(1,.83,.68),4.4)
    K.lamp('Evening sun',(2.,2.8,5.),(0,0,3.),405,2.6,(1,.59,.32))
    K.lamp('Alley bounce',(4.2,-2.5,4.2),(0,0,2.4),155,1.8,(.60,.79,1),4.3)
    K.lamp('Narrow transom',(-1,-3.3,5.),(0,0,2.5),39,2.9,(1,.9,.82),.19)
    K.lamp('Cutting bench',(-1,-4,.56),(0,0,2.5),34,1.7,(1,.68,.44),3.1)


def build(scene,assets):
    rng=Random(178)
    rand=rng.uniform
    set_shop(scene,assets,rng)
    stem=mottled('Bark',(.018,.014,.003),(.14,.10,.018),.52)
    petal=thin('Crêpe',.53,.28)
    foliage=thin('Laurel',.34,.21)
    vein=K.clay('Midrib',(.083,.103,.015),.46)
    silk=K.clay('Filament',(.975,.67,.24),.4)
    pollen=mottled('Anther',(.74,.25,.006),(1,.57,.018),.48)
    rain=K.clay('Dew',(.95,.986,1.),.026)
    bsdf=rain.node_tree.nodes['Principled BSDF']
    bsdf.inputs['IOR'].default_value=1.333
    bsdf.inputs['Transmission Weight'].default_value=.973
    bsdf.inputs['Coat Weight'].default_value=.51
    bsdf.inputs['Coat Roughness'].default_value=.013
    # Dew beads remain translucent at grazing angles under the back light.
    mixer=K.node(rain,'MixShader',320,100)
    fresnel=K.node(rain,'Fresnel',-960,360)
    fresnel.inputs[0].default_value=1.33
    K.link(rain,K.paint(rain,fresnel.outputs[0],[(.02,(.55,)*3),(.28,(.29,)*3)],-510,565),mixer.inputs[0])
    K.link(rain,bsdf.outputs[0],mixer.inputs[1])
    K.link(rain,K.node(rain,'BsdfTransparent',0,400).outputs[0],mixer.inputs[2])
    K.link(rain,mixer.outputs[0],rain.node_tree.nodes['Material Output'].inputs['Surface'])
    pearl=K.ball('Pearl',(0,0,0),(1,1,1),pollen)
    pearl.hide_render=pearl.hide_viewport=True
    pool={}
    bends=[]
    def bead(body,pt,material,sizes,up):
        if material not in pool:
            mesh=pearl.data.copy()
            mesh.materials[0]=material
            pool[material]=mesh
        ob=bpy.data.objects.new(material.name,pool[material])
        scene.collection.objects.link(ob)
        ob.parent=body
        ob.location=pt
        ob.rotation_euler=V(up).to_track_quat('Z','Y').to_euler()
        ob.scale=sizes
        return ob
    def move(ob,power):
        bends.append((ob,ob.rotation_euler.copy(),rand(-2,3),power))
    def dewdrop(body,fn,t,v,r):
        q=fn(t,v)[0]
        n=(fn(t+.001,v)[0]-q).cross(fn(t,v+.001)[0]-q).normalized()
        bead(body,q+n*r*.36,rain,(r,r*.95,r*.766),n)
    def sprig(pos):
        base=(pos[0]*.065,pos[1]*.078,1.08)
        pivot=frame(scene,'Spring',base)
        delta=V(pos)-V(base)
        K.tube('Branch',[(0,0,-.25,1.6),V((.018,.016,.205)),delta*.58+V((-.04,.08,.157)),delta],.032,stem).parent=pivot
        move(pivot,.022)
        return pivot,delta
    def leaf(pivot,start,end,w):
        d=end-start
        side=d.cross(V((rand(-.85,.85),-.84,rand(.2,2.7)))).normalized()
        side=-side
        z=d.normalized().cross(side)
        k=rand(1,7)
        g=rand(.51,1.32)
        def surface(t,v):
            width=w*max(0,sin(pi*t))**.81
            ribs=abs(sin(t*pi*10.4-abs(v)*3.94+.31*sin(t*tau)))
            ridges=exp(-abs(v)*26)
            height=.16*sin(pi*t)+width*(.26*abs(v)+.26*v*sin(4*t+k)+.048*ridges+.029*ribs)
            pos=d*t+width*v*(1+.013*cos(134*t)*abs(v)**7)*side+z*height
            value=(.64+.27*t+.21*ribs+.7*ridges+.9*(1-ribs)**5)*g
            return pos,V((.018,.056,.014))*value
        arm=frame(scene,'Petiole',start,parent=pivot)
        move(arm,.043)
        grid(arm,'Leaf',foliage,66,20,surface)
        K.tube('Midrib',[(*surface(i/8,0)[0],1.2-i*.13) for i in range(9)],.012,vein).parent=arm
        for i in range(rng.randrange(2,7)):
            dewdrop(arm,surface,rand(.29,.83),rand(-.72,.72),rand(.018,.046))
    crimson=V((.32,.004,.011)),V((.975,.079,.12))
    ivory=V((.815,.49,.21)),V((.992,.938,.801))
    blush=V((.52,.051,.098)),V((.998,.497,.455))
    def flower(pos,normal,radius,colors):
        base,delta=sprig(pos)
        head=frame(scene,'Tsubaki',delta,normal,base)
        head.scale=(radius,)*3
        move(head,.032)
        bead(head,(0,0,.03),stem,(.24,.24,.14),(0,0,1))
        for ring,(count,length,rise) in enumerate([(7,1.,.08),(7,.89,.28),(6,.72,.44),(6,.57,.445),(5,.375,.456)]):
            for i in range(count):
                a=tau*(i/count+ring*.084+rand(-.019,.019))
                f=V((cos(a),sin(a),0))
                side=V((-sin(a),cos(a),0))
                l=length*rand(.87,1.059)
                h=rise+rand(-.058,.064)
                w=l*rand(.49,.563)
                curl=rand(.01,.118)
                seed=rand(-7,7)
                intensity=rand(.70,1.19)
                def pet(t,v):
                    # Ruffled lip, curled wings and radial ribs; a small tilt tucks
                    # each petal under its neighbour in the same whorl.
                    width=(.052+.948*sin(t*pi)**.48)*(1+.44*(t-.5))
                    sideway=v*width*w
                    y=sideway+l*.039*sin(seed+t*4)
                    x=l*(.08+t*.94+.021*sin(seed+v*5)*t**3)+.017*ring
                    ridge=.012*sin(v*11+seed+2*t)+.005*sin(v*26+seed-t)
                    edge=t**6*(.009*sin(18*v+seed+t)+.006*sin(33*v+t*3))
                    height=(.05*ring+h*t+curl*sin(t*pi)-.103*t**5+
                            .21*sideway+.139*v*v*l*width+ridge*t+edge*l)
                    pt=f*x+side*y+V((0,0,height))
                    warmth=t**1.32
                    tone=colors[0].lerp(colors[1],warmth)
                    veins=.922+.046*sin(37*v+seed+.57*t)+.034*sin(71*v-seed+t)
                    veins+=.22*(1-abs(sin(v*31+seed+t*.63)))**3+.046*cos(v*19+t*1.72)
                    return pt,tone*intensity*veins
                grid(head,'Petal',petal,27,58,pet)
                if ring<3:
                    for _ in range(rng.choice((0,0,0,1,1,3))):
                        dewdrop(head,pet,rand(.52,.92),rand(-.78,.74),rand(.012,.036))
                if ring in (2,3,4) and i in (0,3) and radius>1.:
                    for vt,vu,size in ((.75,.11,.034),(.69,.08,.018),(.74,-.12,.013)):
                        dewdrop(head,pet,vt,vu,size)
        for i in range(89):
            a=2.39996*i
            dist=sqrt(i/89)
            rad=dist*rand(.152,.236)
            tip=V((cos(a)*rad,sin(a)*rad,.564+rand(-.045,.061)-dist*.062))
            root=V((tip.x*.53,tip.y*.53,.083))
            middle=root.lerp(tip,.64)
            middle.xy*=.78
            ob=K.tube('Silk',[root,middle,tip],.01,silk)
            ob.data.resolution_u=4
            ob.data.bevel_resolution=1
            ob.parent=head
            bead(head,tip,pollen,(.019,.015,.033),tip-middle)
        return base,delta
    flower((.12,-.60,2.91),(.097,-1,.385),1.105,crimson)
    flower((-1.40,-.082,3.59),(-.515,-1,.77),.855,ivory)
    flower((1.69,-.056,2.28),(.78,-1,.53),.954,blush)
    flower((1.04,.78,3.91),(.52,-.72,.93),.678,blush)
    flower((-1.35,-.61,2.02),(-.6,-.84,.42),.63,crimson)
    for pos,direction,color in [
        ((-2.27,.41,2.44),(-.73,.03,.35),blush),
        ((-1.11,.87,4.52),(-.5,0,.95),ivory),
        ((2.42,.63,3.81),(.35,.03,.95),crimson),
        ((2.85,.56,3.03),(.88,-.1,.42),blush),
        ((.68,-.91,1.76),(.65,-.87,.49),ivory)]:
        base,d=sprig(pos)
        bud=frame(scene,'Bud',d,direction,base)
        m=mottled('Bud pigment',*color,.43)
        bead(bud,(0,0,-.045),stem,(.139,.139,.161),(0,0,1))
        bead(bud,(0,0,.097),m,(.139,.139,.20),(0,0,1))
        for i in range(4):
            a=i*pi*.5
            v=V((cos(a),sin(a),0))
            bead(bud,v*.098+V((0,0,-.049)),stem,(.063,.065,.158),V((0,0,1))+.29*v)
    leaves=[(-3.2,.36,2.16),(-2.51,-.42,1.43),(-2.23,.55,4.49),
            (-1.38,.22,4.2),(-.62,.22,4.39),(-1.42,-.95,1.17),(1.42,-.95,1.05),
            (2.14,1.6,4.51),(3.04,1.35,3.34),(3.1,-.28,1.66),(2.33,-.15,.85)]
    for i,end in enumerate(leaves):
        if end[2]>2.5:end=(end[0],end[1]+1.11,end[2]-.11)
        anchor=V((end[0]*.36,end[1]*.5,(end[2]-1)*.46+1.07))
        base,d=sprig(anchor)
        leaf(base,d,V(end)-base.location,rand(.32,.44))
        leaf(base,d,V(end)-base.location+V((rand(-.56,.5),.59,rand(-.73,.76))),rand(.24,.43))
    # Smaller fern fronds fill spaces behind the blooms.
    for i in range(13):
        x=rand(-1.9,1.8)
        y=rand(.64,1.15)
        base,d=sprig((x,y,rand(1.67,2.31)))
        for j in range(3):
            leaf(base,d,d+V((rand(-1.1,1.09),rand(-.38,.29),rand(.67,1.72))),rand(.18,.37))
    # Staggered sprays of smaller pink buds, behind the principal cut.
    catkin=mottled('Coral wax',(.35,.059,.038),(.966,.39,.30),.47)
    for sign,offset in [(-1.,0.),(1.,.55)]:
        base,d=sprig((sign*1.82,.36,2.36+offset))
        for i in range(4):
            root=V(d)
            top=d+V((sign*rand(.39,1.4),rand(-.6,.25),rand(.29,1.54)))
            branch=K.tube('Silhouette',[root,root.lerp(top,.61)+V((.15,0,-.074)),top],.015,stem)
            branch.parent=base
            ends=branch.data.splines[0].bezier_points
            ends[1].handle_right_type=ends[2].handle_left_type='VECTOR'
            for j in range(5):
                direction=V((rand(-.16,.16),rand(-.08,.14),rand(.15,.26)))
                start=branch.data.splines[0].bezier_points[1].co.lerp(top,j/4)
                sprout=K.tube('Fork',[start,start+direction],.008,stem)
                sprout.parent=base
                bead(base,start+direction,catkin,(.046,.044,.064),direction)
    camera=bpy.data.cameras.new('Close focus')
    cam=bpy.data.objects.new('A breeze',camera)
    scene.collection.objects.link(cam)
    scene.camera=cam
    camera.lens=73
    camera.dof.use_dof=True
    camera.dof.aperture_fstop=.143
    camera.dof.aperture_blades=9
    def animate(u):
        a=u*tau
        for ob,o,k,power in bends:
            ob.rotation_euler=(o.x+power*.42*sin(a+k),o.y+power*(sin(a+.3*k)+.21*sin(2*a+k)),o.z)
        cam.location=(.91*sin(a),-14.9+.68*cos(a),4.4+.12*sin(a+.7))
        cam.rotation_euler=(V((0,0,2.57))-cam.location).to_track_quat('-Z','Y').to_euler()
        camera.dof.focus_distance=(V((.08,-.94,3.16))-cam.location).length+.089*sin(a-.9)
    animate(0)
    return animate
