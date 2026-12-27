"""Hotaru, after last train. Geometry in units of one bowl diameter / 4.94."""
from math import sin, cos, pi, tau, sqrt
from random import Random

import bpy
from mathutils import Vector

import kiln as K


def vapor_origin():
    return .57, .63, .37


def grain(name, colors, scale, rough, pores, strength=.31, wet=.08):
    m = K.clay(name, colors[0], rough, coat=wet)
    p = m.node_tree.nodes["Principled BSDF"]
    co = K.node(m,'TexCoord', -1260,0).outputs['Object']
    stain = K.noise(m,co,scale,480,4.2)
    color = K.paint(m,stain,list(zip([.23,.46,.61,.8], colors)),-550,300)
    K.link(m,color,p.inputs['Base Color'])
    pore = K.noise(m,co,pores,-240,2.4)
    K.bump(m,pore,.005,strength)
    return m


def room(scene, assets):
    world = bpy.data.worlds.new("Midnight reflections")
    scene.world = world
    env = K.node(world,'TexEnvironment',-610,140)
    env.image = bpy.data.images.load(str(assets/'comfy_cafe.hdr'))
    bg = world.node_tree.nodes['Background']
    K.link(world,env.outputs[0],bg.inputs[0])
    bg.inputs[1].default_value = .095
    counter = K.box("Cedar", (0,0,-.17), (25,9,.34), K.woodgrain(assets),.08)
    counter.data.uv_layers.new(name='Counter UV')
    for loop in counter.data.loops:
        co=counter.data.vertices[loop.vertex_index].co
        counter.data.uv_layers.active.data[loop.index].uv=co[:2]
    black = K.clay("Kuro",(.009,.005,.003),.72)
    cedar = K.clay("Oiled slats",(.085,.021,.006),.41)
    K.box("Shadow", (0,10,5), (37,.2,14),black)
    fire = K.glow("Lanterns",(1.,.303,.079),5.2)
    gold = K.glow("Kitchen light",(1.,.55,.18),3)
    for i in range(-18,20):
        K.box("Slat",(i*.47,8,2.1),(.26,.26,7),cedar,.015)
    for x,z,d in [(-8,2.2,.46),(-4.4,1.52,.107),(3.1,2.7,.26),(4.36,2.89,.57),(5,1.2,.09)]:
        K.ball("Blurred glass",(x,6.1,z),(d,d,d*1.14),fire if d>.2 else gold)
    for x in [-2.9,-2.13,2.54,3.54]:
        K.turned("Tare",[(.1,0),(.35,.03),(.35,.13),(.36,1.02),(.31,1.26),
                     (.18,1.35),(.12,1.39),(.12,1.85),(.15,1.9),(.14,1.94)],
                  [K.clay('Tenmoku',(.018,.008,.005),.19,coat=.4)],segments=48).location=(x,3.7,0)
    K.lamp('Slit',(2,4.91,2.72),(0.,0.,1.4),86,2.6,(.47,.74,1.),.31)
    K.lamp('Noren',(-4.1,3.2,6),(0,0,1.6),482,3.2,(1,.721,.51),1.05)
    K.lamp('Pass',(3.7,1.51,4.91),(0.,0.,1.4),260,2.9,(1,.83,.68),.98)
    K.lamp('Window',(-1,-4.65,4.45),(0.,0.,2.1),102,3,(.68,.78,1.),3.8)
    K.lamp('Red paper lantern',(4.2,3.9,2.65),(0,0,2.),81,1.4,(1,.13,.032),.33)


def bowl():
    dark = grain('Iron reduction',[(.004,.003,.003),(.008,.013,.012),(.021,.036,.03),
                (.22,.12,.064)],3.8,.29,79,.66,.29)
    rim = grain("Copper wash",[(.045,.007,.002),(.13,.05,.01),(.27,.12,.035),
                (.51,.33,.15)],8,.24,42)
    profile = [(.15,.077),(.7,.077),(.744,.06),(.745,.01),(.82,0),(.86,.011),(.88,.096),
               (.916,.128),(1.4,.225),(1.66,.35),(1.98,.653),(2.195,.94),(2.36,1.34),
               (2.43,1.54),(2.476,1.604),(2.48,1.632),(2.445,1.667),(2.41,1.664),
               (2.371,1.614),(2.35,1.57),(2.29,1.386),(2.13,1.019),(1.97,.814),
               (1.73,.609),(1.41,.462),(.94,.33),(.12,.32)]
    K.turned('Mino ware',profile,[dark,rim],[(15,1),(16,1),(17,1)],segments=220)
    soup = grain("Double stock",[(.013,.0007,.0002),(.071,.011,.002),(.164,.038,.003),
                (.52,.24,.05)],3.5,.096,24,.43,.28)
    skin = soup.node_tree.nodes['Principled BSDF']
    skin.inputs["IOR"].default_value=1.335
    skin.inputs["Transmission Weight"].default_value=.21
    K.turned("Shoyu",[(.012,.62),(1.8,.62),(2.326,1.353),(2.315,1.398),
             (2.291,1.432),(2.28,1.407),(2.26,1.393),(2.23,1.39),(.03,1.39)],[soup],hand=False)


def ajitama():
    outer = grain("Soy egg",[(.184,.044,.005),(.322,.132,.029),(.492,.262,.064),
                 (.73,.46,.179)],7.5,.218,82,.31,.25)
    white = grain("Albumen",[(.55,.427,.256),(.71,.61,.45),(.812,.74,.548),
                 (.854,.79,.64)],5.4,.275,104,.19,.12)
    yolk = grain("Runny center",[(.56,.038,.0004),(.74,.097,.0012),(.954,.21,.005),
                 (1.,.41,.015)],14,.161,33,.48,.56)
    custard = grain("Set yolk",[(.58,.089,.001),(.87,.248,.01),(.96,.355,.017),
                     (.93,.431,.028)],29,.344,111,.83,.15)
    for mat in white,yolk,custard:
        p=mat.node_tree.nodes['Principled BSDF']
        p.inputs['Subsurface Weight'].default_value=.24
        p.inputs['Subsurface Scale'].default_value=.053
    levels=[(.015,-.505),(.19,-.462),(.322,-.403),(.435,-.289),(.516,-.148),
             (.521,-.052),(.517,-.008),(.499,0),(.464,.003),(.394,.003),
             (.315,.002),(.3,.013),(.284,.018),(.25,.023),(.224,.021),(.197,.036),
             (.161,.048),(.129,.05),(.083,.043),(.022,.048)]
    ob=K.turned('Ajitama',levels,[outer,white,custard,yolk],
                [(k,1 if k<10 else 2 if k<13 else 3) for k in range(7,19)])
    ob.data.polygons[-1].material_index=3
    for v in ob.data.vertices:
        x,y,z=v.co
        blend=min(1.,max(0.,(.461-sqrt(x*x+y*y))/.151))*max(0,1+z*4)
        v.co.x += .108*blend-.006*sin(19*y)*blend
        v.co.y += .006*sin(31*x)*blend-.009*cos(15*y)*blend
        v.co.x *= 1.322-.312*blend
        v.co.y *= 1-.105*x
        v.co.z += (.009+.013*blend)*(sin(13*x+7*y)+.55*cos(21*y-.94*x))
    ob.location=(.971,-.85,1.675)
    ob.rotation_euler=(.361,-.187,.472)


def chashu():
    char = grain("Torch glaze",[(.025,.003,.001),(.081,.015,.003),(.235,.061,.009),
                 (.42,.134,.015)],12.4,.221,77,.61,.2)
    fat = grain("Rendered belly",[(.19,.051,.011),(.38,.157,.055),(.68,.42,.201),
                      (.77,.619,.319)],10.2,.25,87,.43,.19)
    lean = grain("Slow braise",[(.09,.009,.002),(.21,.045,.009),(.407,.143,.044),
                  (.707,.361,.215)],8,.315,108,.57,.17)
    muscle = grain("Pull apart fibers",[(.11,.018,.008),(.28,.071,.02),
                 (.483,.184,.076),(.64,.31,.123)],23,.28,125,.52,.21)
    # Continuous hand-tied spiral of rendered fat, parallel grain in the meat.
    points=[];faces=[]; ids=[]
    count=192
    for j in range(97):
        rad=j/96
        for i in range(count):
            a=tau*i/count
            irregular=(.034*sin(7*a+.5)+.011*cos(14*a+.5*rad)+.017*sin(3*a)-.021*cos(5*a))
            r=.704*rad*(1+irregular+rad**6*(.006*sin(64*a+2*j)))
            band=rad*3.13 + a/tau + .066*sin(5*a+rad*4)+.053*sin(14*rad+2*a)+.019*sin(14*a+rad)
            fatness=band%1
            meat= 3 if .27<fatness<.36 or .55<fatness<.58 or .68<fatness<.8 else 2
            ident=0 if rad>.93+.023*sin(a*12)+.017*sin(42*a) or (.23<fatness<.4 and sin(8*a+rad*19)>.82) else (
                1 if fatness<.213+.07*sin(2*a+.26)+.054*sin(7*a) else meat)
            x=r*cos(a)
            y=r*sin(a)
            z=(.048+.025*cos(x*8+y*2)+.021*cos(y*12+x*6)+.036*sin(y*5-x*4)
               +.018*rad*cos(tau*band)+.001*rad*sin(tau*band*4)
               +.007*sin(x*46-y*68+1.4*sin(x*23)+1.4*cos(y*18))+.005*cos(x*135+y*206))
            points.append((x*1.092,y,z-.18*rad**98))
            if j:
                p=(j-1)*count+i;q=(j-1)*count+(i+1)%count
                faces.append((p,p+count,q+count,q));ids.append(ident)
    a=K.mesh("Chashu",points,faces,char)
    for m in fat,lean,muscle:a.data.materials.append(m)
    a.data.polygons.foreach_set('material_index',ids)
    b=a.copy()
    bpy.context.scene.collection.objects.link(b)
    a.location=(-1.28,-.35,1.414)
    a.rotation_euler=(.149,.173,.12)
    b.location=(-1.085,.45,1.552)
    b.rotation_euler=(.356,.07,-.545)


def seaweed(rng):
    nori=grain("Toasted seaweed",[(.002,.003,.001),(.005,.013,.005),(.013,.029,.008),
               (.053,.07,.017)],10.7,.42,85,1.,.04)
    for k in range(2):
        pts=[]; faces=[]; n=33
        for j in range(n):
            t=j/(n-1)
            for i in range(n):
                u=i/(n-1)-.5
                dx=.027*(.51*cos(12*t)+sin(4*t+u))
                x=u+dx+rng.uniform(-.015,.015)
                y=.112*sin(u*3.74+t*1.77)+.035*sin(u*12)-.015*t+rng.uniform(-.009,.009)
                z=1.664*t+.05*sin(4*u-.5)-.048*t*u+rng.uniform(-.014,.014)
                pts.append((x,y,z))
                if i*j:
                    p=j*n+i
                    faces.append((p-n-1,p-n,p,p-1))
        ob=K.mesh("Ariake",pts,faces,nori)
        ob.location=(-1.4+.51*k,.978+.135*k,1.232)
        ob.rotation_euler=(-.384,-.26+.26*k,.627)


def cuts(rng):
    jade = grain("Leek",[(.011,.047,.001),(.026,.151,.006),(.172,.316,.044),
                  (.427,.544,.092)],44,.262,124,.41)
    white=grain("Leek cuts",[(.071,.153,.008),(.21,.425,.046),(.407,.61,.12),
                (.663,.741,.351)],58,.285,98,.37)
    # A loose nest of finely sliced white spring onion supports the leaves.
    wisps=Random(81)
    for k in range(49):
        a=wisps.uniform(0,tau)
        points=[]
        radius=wisps.uniform(.183,.571)
        for j in range(12):
            t=j/11
            angle=a+t*2.7
            x=.945+cos(angle)*radius
            y=.38+sin(angle)*radius
            h=1.319+sin(pi*t)*(.614-.49*radius)+.042*sin(2*angle)
            points.append((x,y,h,.57+.57*sin(pi*t)))
        curl=K.tube('Silk cut',points,wisps.uniform(.015,.031),white if k%4==0 else jade)
        curl.data.bevel_resolution=2
        curl.data.resolution_u=4
    for i in range(91):
        cluster=i<69
        if cluster:
            a=rng.uniform(0,tau)
            r=sqrt(rng.random())*.67
            x=.951+r*cos(a)
            y=.38+r*sin(a)
            z=1.582+(.653-r)*.49+rng.uniform(-.067,.095)
        else:
            a=rng.uniform(-pi*.94,pi*.28)
            r=rng.uniform(1.231,2.125)
            x=r*cos(a);y=r*sin(a);z=1.399
        radius=rng.uniform(.051,.13)
        length=rng.uniform(.042,.153)
        thickness=radius*rng.uniform(.24,.38)
        obj = K.turned("Negi",[(radius-thickness,0.),(radius,0.),(radius,length*.084),
                       (radius,.928*length),(radius,length),(radius-thickness,length),
                       (radius-thickness,length*.9),(radius-thickness,length*.094),
                       (radius-thickness,0.)],[jade,white],[(0,1),(4,1)],segments=18)
        # Discard both end disks to keep the cross-section hollow.
        import bmesh
        bm=bmesh.new()
        bm.from_mesh(obj.data)
        bmesh.ops.delete(bm,geom=[f for f in bm.faces if len(f.verts)>8],context='FACES_ONLY')
        bm.to_mesh(obj.data);bm.free()
        obj.location=(x,y,z)
        obj.rotation_euler=(rng.uniform(-1.3,1.3),rng.uniform(-.83,.73),a)
        obj.scale.y=rng.uniform(.5,1.02)
    chili=grain('Ito togarashi',[(.111,.0008,.0001),(.41,.002,.001),(.602,.009,.002),
                (.74,.025,.002)],34,.296,84)
    for k in range(17):
        phase=rng.random()*tau
        start=rng.uniform(.59,1.08)
        rot=rng.uniform(-.97,1.2)
        pts=[]
        for i in range(8):
            t=i/7-.5
            lat=.097*cos(t*5+phase)
            z=1.964-.551*t*t+.076*sin(7.7*t+phase)+.013*sin(t*16+phase)
            pts.append((start+t*cos(rot)+lat*sin(rot),.382+t*sin(rot)-lat*cos(rot),z,
                    .4+sin(i*pi/7)*.89))
        K.tube('Fine chili',pts,.0075,chili)


def stock_surface(rng):
    oil=K.clay('Chicken oil',(.317,.105,.006),.063,coat=.075)
    oil.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value=.43
    spice=K.clay('Chili oil',(.221,.013,.001),.139)
    sesame=grain("Sesame",[(.112,.045,.002),(.46,.228,.029),(.656,.427,.126),
                 (.825,.629,.369)],17,.336,72)
    # One low-cost mesh for all beads on the soup.
    for m in [oil,spice,sesame]:
        points=[]; faces=[]
        for i in range(295 if m==oil else 101):
            a=rng.uniform(0.,tau)
            r=rng.uniform(.29,2.258)
            c,s=cos(a),sin(a)
            x,y=r*c,r*s
            w=rng.uniform(.015,.039) if m==sesame else (.008+rng.random()**3*.049)*(1 if m==spice else 1.406)
            length=w*rng.uniform(.4,.627) if m==sesame else w
            z=1.411 if m==sesame else 1.391
            height=.012 if m==sesame else w*.138
            yaw=rng.uniform(0,tau)
            for j in range(5):
                ph=(j-2)*.75
                for l in range(12):
                    t=l*tau/12
                    xx=cos(t)*w*cos(ph)
                    yy=sin(t)*length*cos(ph)
                    p=len(points)
                    points.append((x+xx*cos(yaw)-yy*sin(yaw),y+yy*cos(yaw)+xx*sin(yaw),z+height*sin(ph)))
                    if j:
                        q=p+1 if l<11 else p-11
                        faces.append((p-12,q-12,q,p))
        K.mesh(m.name,points,faces,m)


def lift(rng):
    wheat = grain('Egg noodle',[(.36,.137,.004),(.581,.296,.055),(.816,.583,.224),
                  (.935,.768,.382)],7,.202,73,.16,.28)
    p=wheat.node_tree.nodes['Principled BSDF']
    p.inputs['Subsurface Weight'].default_value=.21
    p.inputs['Subsurface Scale'].default_value=.023
    bamboo = grain('Hinoki',[(.008,.002,.001),(.031,.007,.002),(.093,.016,.005),
                   (.47,.173,.044)],5.4,.221,77,.23,.28)
    # A nest of crinkled noodles resting just under the surface.
    for i in range(41):
        yaw=rng.uniform(0,tau)
        start=rng.uniform(-.375,.375)
        height=rng.uniform(1.298,1.446)
        pts=[]
        for j in range(29):
            a=j*tau/28+yaw
            x=start+.452*cos(a)+.246*sin(a*2+i)+.078*sin(5*a-i)
            y=-.218+.75*sin(a)+.493*cos(a*3+1.23*i)+.055*cos(7*a+.75*i)
            z=height+.049*cos(a*8+yaw)+.057*sin(a*3-i*.96)+.082*(1.-abs(y))
            pts.append((x,y,z))
        pasta=K.tube('Curled noodles',pts,.031,wheat)
        pasta.data.bevel_resolution=3
        pasta.data.resolution_u=4
    sticks=[]
    for i in [-1,1]:
        bar=K.tube('Chopstick',[(0,0,0,.84),(.014,0,0,.988),(.029,0,0),
                     (1.5,.129*i,.196,1.24),(6,.68*i,.789,1.83)],.048,bamboo)
        sticks.append(bar)
    hanging=[]
    for k in range(10):
        strand=K.tube("Lift",[(0,0,0),(0,0,0)],.0295*rng.uniform(.89,1.15),wheat)
        strand.data.bevel_resolution=4
        strand.data.resolution_u=4
        line=strand.data.splines[0]
        line.bezier_points.add(41)
        for q in line.bezier_points:
            q.handle_left_type=q.handle_right_type="AUTO"
        hanging.append(line)

    def animate(u):
        a=u*tau
        high=3.145-.254*cos(a)
        drift=.127*sin(a-.55)
        cy=.298+.054*sin(a+.7)
        for i,bar in zip([-1,1],sticks):
            bar.location=(-.453+drift,cy+.074*i,high-.037*i)
        # Each folded loop rests across one or both bamboo tips. Its
        # lower ends remain in the broth while the upper bend follows the
        # sticks. The lateral lag is strongest near the soup.
        for k,line in enumerate(hanging):
            xc=-.315+.066*k+drift+.014*sin(k*11)
            h=high+.022+.007*k+.017*sin(k*6.79)
            r=.138+.0068*k
            for i,pt in enumerate(line.bezier_points):
                if i<17 or i>25:
                    sign=1 if i>25 else -1
                    f=(i-25)/17 if i>25 else (17-i)/17
                    amp=.016+.073*f
                    x=xc+.327*sin(k*2.83)*f+.108*sin(a+1.3)*f+.033*sin(k*.971+.17*sign)*sign*min(1.,f*4.)
                    x+=amp*sin(f*8.46+2.1*k+.38*cos(a+k))
                    x+=.027*sin(f*18.72+3.1*k+sign*3.1)*min(1.,f*4.)
                    y=cy+sign*(r+f*(.385+.24*sin(k*4.5))+amp*cos(f*8.334+2.6*k))
                    y+=.029*sin(f*20.8+.28*k+.57*cos(a+k*5))*f
                    z=h+(1.296-h)*f + (.031+.026*sin(f*11.06-4*k))*f
                else:
                    t=(i-17)*pi/8
                    x=xc+.015*sin(k*2.13)+.014*sin(t*2.4-k)
                    y=cy-r*cos(t)
                    z=h+r*sin(t)
                pt.co=(x,y,z)
    return animate


def build(scene,assets):
    rng=Random(1384)
    room(scene,assets)
    bowl()
    chashu()
    seaweed(rng)
    ajitama()
    cuts(rng)
    stock_surface(rng)
    lift_pose=lift(rng)
    cam=bpy.data.objects.new("At the pass",bpy.data.cameras.new("Hotaru 62mm"))
    scene.collection.objects.link(cam)
    scene.camera=cam
    cam.data.lens=62
    cam.data.dof.use_dof=True
    cam.data.dof.aperture_fstop=.196
    cam.data.dof.aperture_blades=9

    def animate(u):
        a=u*tau
        lift_pose(u)
        cam.location=(.424*sin(a),-11.19-.451*cos(a),7.88+.113*cos(a))
        target=Vector((-.531,0,1.738-.078*cos(a)))
        cam.rotation_euler=(target-Vector(cam.location)).to_track_quat('-Z','Y').to_euler()
        focus=Vector((.12,-.64+.654*(.5-.5*cos(a)),1.57+.976*(.5-.5*cos(a))))
        cam.data.dof.focus_distance=(focus-Vector(cam.location)).length
    animate(0)
    return animate
