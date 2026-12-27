"""Hand-thrown ware, inlaid crane and morning shop for the Cycles shot."""
import bpy
import math
import random
from math import sin,cos,pi,tau
from mathutils import Vector

def mesh(name,verts,faces,mat,smooth=True):
    data=bpy.data.meshes.new(name)
    data.from_pydata(verts,[],faces)
    data.update()
    if mat:data.materials.append(mat)
    if smooth:data.polygons.foreach_set('use_smooth',[True]*len(faces))
    ob=bpy.data.objects.new(name,data)
    bpy.context.scene.collection.objects.link(ob)
    return ob

def box(name,loc,size,mat,r=0.):
    x,y,z=[s*.5 for s in size]
    ob=mesh(name,[(i*x,j*y,k*z) for k in (-1,1) for j in (-1,1) for i in (-1,1)],
            [(0,2,3,1),(4,5,7,6),(0,1,5,4),(1,3,7,5),(3,2,6,7),(2,0,4,6)],mat,False)
    ob.location=loc
    if r:
        m=ob.modifiers.new('Edges','BEVEL')
        m.width=r
        m.segments=4
    return ob

def tube(name,points,r,mat):
    data=bpy.data.curves.new(name,'CURVE')
    data.dimensions='3D'
    data.resolution_u=16
    data.bevel_depth=r
    data.bevel_resolution=6
    data.use_fill_caps=True
    line=data.splines.new('BEZIER')
    line.bezier_points.add(len(points)-1)
    for pt,xyz in zip(line.bezier_points,points):
        pt.co=xyz[:3]
        pt.radius=xyz[3] if len(xyz)==4 else 1.
        pt.handle_left_type=pt.handle_right_type='AUTO'
    ob=bpy.data.objects.new(name,data)
    bpy.context.scene.collection.objects.link(ob)
    data.materials.append(mat)
    return ob

def ball(name,loc,scale,mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=14,location=loc,scale=scale)
    ob=bpy.context.object
    ob.name=name
    ob.data.materials.append(mat)
    for face in ob.data.polygons:face.use_smooth=True
    return ob

def clay(name,color,rough=.4,metal=0.,coat=0.):
    m=bpy.data.materials.new(name)
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    p.inputs['Coat Weight'].default_value=coat
    p.inputs['Coat Roughness'].default_value=.195
    return m

def node(m,key,x,y):
    n=m.node_tree.nodes.new('ShaderNode'+key)
    n.location=(x,y)
    return n

def link(m,socket,target):
    m.node_tree.links.new(socket,target)

def paint(m,signal,colors,x,y):
    n=node(m,'ValToRGB',x,y)
    cr=n.color_ramp
    cr.elements.remove(cr.elements[1])
    for i,(v,c) in enumerate(colors):
        e=cr.elements.new(v) if i else cr.elements[0]
        e.position=v
        e.color=(*c,1)
    link(m,signal,n.inputs[0])
    return n.outputs[0]

def noise(m,coord,scale,y,detail=3.):
    n=node(m,'TexNoise',-940,y)
    link(m,coord,n.inputs[0])
    n.inputs['Scale'].default_value=scale
    n.inputs['Detail'].default_value=detail
    return n.outputs['Fac']

def bump(m,factor,dist,strength):
    n=node(m,'Bump',-206,-330)
    n.inputs['Distance'].default_value=dist
    n.inputs['Strength'].default_value=strength
    link(m,factor,n.inputs['Height'])
    link(m,n.outputs[0],m.node_tree.nodes['Principled BSDF'].inputs['Normal'])

def kohiki(rim=False):
    m=clay('Iron and ash' if rim else 'Kohiki · oatmeal',(.55,.41,.30),.265,coat=.25)
    p=m.node_tree.nodes['Principled BSDF']
    xyz=node(m,'TexCoord',-1200,0).outputs['Object']
    wash=noise(m,xyz,5.7,480,4.)
    flecks=noise(m,xyz,34,80,2.)
    grain=noise(m,xyz,121,-320,2.)
    base=paint(m,wash,[(.21,(.075,.029,.008)),(.54,(.32,.115,.033)),(.71,(.63,.37,.11))] if rim else
        [(.26,(.488,.325,.189)),(.42,(.564,.411,.27)),(.59,(.612,.488,.328)),(.75,(.669,.54,.39))],-630,460)
    iron=paint(m,flecks,[(.237,(.011,.008,.003)),(.256,(.075,.029,.008)),(.31,(.89,.79,.64)),(.37,(1.,1.,1.))],-630,60)
    mul=node(m,'MixRGB',-300,265)
    mul.blend_type='MULTIPLY'
    mul.inputs[0].default_value=1
    link(m,base,mul.inputs[1]);link(m,iron,mul.inputs[2])
    link(m,mul.outputs[0],p.inputs['Base Color'])
    rough=paint(m,grain,[(.27,(.135,)*3),(.72,(.38,)*3)],-580,-340)
    link(m,rough,p.inputs['Roughness'])
    bump(m,grain,.0045,.37)
    return m

def wobble(a,z):
    return .0045*sin(5*a+2*z)+.0023*sin(13*a-z)+.007*cos(3*a+.7)+.0017*cos(96*z)

def turned(name,profile,mats,edges=(),segments=180,hand=True):
    points=[]
    for r,z in profile:
        for i in range(segments):
            a=tau*i/segments
            dr=wobble(a,z)*min(r,1.) if hand else 0.
            dz=.006*(sin(a*4)+.43*sin(a*7+.1))*min(1,r)*min(1,max(0,z)) if hand else 0.
            points.append(((r+dr)*sin(a),-(r+dr)*cos(a),z+dz))
    faces=[]
    for j in range(len(profile)-1):
        for i in range(segments):
            a=j*segments+i;b=j*segments+(i+1)%segments
            faces.append((a,b,b+segments,a+segments))
    faces.extend((tuple(reversed(range(segments))),tuple(range(len(points)-segments,len(points)))))
    ob=mesh(name,points,faces,mats[0])
    for m in mats[1:]:ob.data.materials.append(m)
    for j,idx in edges:
        for i in range(segments):ob.data.polygons[j*segments+i].material_index=idx
    sm=ob.modifiers.new('Wheel finish','SUBSURF')
    sm.render_levels=sm.levels=1
    return ob

CUP=[(.04,.066),(.42,.066),(.465,.065),(.472,.013),(.49,.002),(.56,.002),(.574,.014),
     (.576,.061),(.59,.083),(.69,.13),(.775,.216),(.849,.345),(.921,.55),(.97,.78),
     (1.012,1.062),(1.046,1.391),(1.072,1.55),(1.075,1.615),(1.067,1.644),
     (1.043,1.659),(1.014,1.651),(.995,1.632),(.992,1.59),(.975,1.395),
     (.934,.90),(.874,.591),(.804,.4),(.73,.279),(.6,.192),(.47,.165),(.05,.16)]

def tsuru():
    import numpy as np
    sides=[clay('Bengara '+str(i),c,.242,.12,.3) for i,c in enumerate(
      [(.46,.018,.006),(.25,.007,.004),(.73,.069,.021),(.53,.028,.008),(.96,.41,.072)])]
    def pt(x,y):
        a=(x-.5)*.615+.045
        z=.777+y*.41
        r=np.interp(z,[q[1] for q in CUP[12:17]],[q[0] for q in CUP[12:17]])+wobble(a,z)+.0045
        return r*sin(a),-r*cos(a),z
    wing=(.435,.005)
    chest=(.636,.16)
    feathers=[(wing,(0,.57),(.367,.306),1),(wing,(.367,.306),(.515,.223),2),
       ((.367,.306),(.326,1),(.542,.395),1),(wing,(.326,1),(.505,.27),3),
       (wing,(.36,.274),(.993,.822),2),(wing,(.993,.822),chest,0),
       ((.52,.144),(.758,.789),(.711,.78),0),((.758,.789),(.711,.78),(.924,.641),1),
       ((.36,.274),(.368,.262),(.993,.822),4)]
    for index,(a,b,c,k) in enumerate(feathers):
        verts=[];faces=[]
        for i in range(13):
            for j in range(13):
                u=i/12;v=j/12
                x,y=[(1-u)*a[n]+u*((1-v)*b[n]+v*c[n]) for n in (0,1)]
                verts.append(pt(x,y))
                if i*j:
                    q=i*13+j
                    faces.append((q-14,q-1,q,q-13))
        ob=mesh('Tsuru · folded pigment',verts,faces,sides[k])
        ob.location.y=-index*.00032

def porcelain():
    oat,umber=kohiki(),kohiki(True)
    foot=clay('Unslipped foot',(.25,.135,.079),.64)
    turned('Kiln fired • cup',CUP,[oat,umber,foot],[(i,2) for i in range(3,8)]+[(18,1),(19,1)])
    tube('Pulled handle',[(.970,.0,1.315,1.45),(1.207,0,1.35,1.12),(1.482,0,1.363,.985),
          (1.623,0,1.206), (1.603,0,.92,.962),(1.414,0,.654,.948),(1.092,0,.472,.89),(.933,0,.446,1.06),(.810,0,.425,1.30)],.110,oat)
    saucer=[(.05,-.13),(.83,-.135),(.87,-.172),(.94,-.173),(.98,-.134),(1.37,-.083),
       (1.666,.026),(1.773,.106),(1.783,.148),(1.748,.164),(1.697,.147),
       (1.485,.065),(.96,.016),(.71,.017),(.67,.0),(.62,-.005),(.05,-.005)]
    turned('Saucer • matching foot',saucer,[oat,umber],[(8,1)])
    tsuru()

def woodgrain(path):
    m=clay('Oiled walnut',(.14,.04,.019),.31,coat=.19)
    p=m.node_tree.nodes['Principled BSDF']
    coord=node(m,'TexCoord',-1260,0)
    uv=node(m,'Mapping',-1040,0)
    uv.inputs['Scale'].default_value=(.101,.152,1.)
    uv.inputs['Rotation'].default_value[2]=.23
    uv.inputs['Location'].default_value=(.48,.46,0)
    link(m,coord.outputs['Object'],uv.inputs[0])
    def img(key,y):
        tex=node(m,'TexImage',-810,y)
        tex.image=bpy.data.images.load(str(path/('wood_table_'+key+'_1k.jpg')))
        if key!='diff':tex.image.colorspace_settings.name='Non-Color'
        link(m,uv.outputs[0],tex.inputs[0])
        return tex.outputs[0]
    tint=node(m,'MixRGB',-300,420)
    tint.blend_type='MULTIPLY'
    tint.inputs[0].default_value=1.
    tint.inputs[2].default_value=(.298,.254,.215,1)
    link(m,img('diff',440),tint.inputs[1]);link(m,tint.outputs[0],p.inputs['Base Color'])
    rough=paint(m,img('rough',40),[(0,(.16,)*3),(1,(.54,)*3)],-390,100)
    link(m,rough,p.inputs['Roughness'])
    normal=node(m,'NormalMap',-336,-255)
    normal.inputs['Strength'].default_value=.48
    link(m,img('nor_gl',-310),normal.inputs[1]);link(m,normal.outputs[0],p.inputs['Normal'])
    return m

def lamp(name,position,target,power,size,hue,depth=None):
    data=bpy.data.lights.new(name,'AREA')
    data.energy=power
    data.color=hue
    data.shape='RECTANGLE' if depth else 'DISK'
    data.size=size
    if depth:data.size_y=depth
    ob=bpy.data.objects.new(name,data)
    bpy.context.scene.collection.objects.link(ob)
    ob.location=position
    ob.rotation_euler=(Vector(target)-Vector(position)).to_track_quat('-Z','Y').to_euler()
    return ob

def glow(name,color,power):
    m=clay(name,color)
    p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Emission Color'].default_value=(*color,1)
    p.inputs['Emission Strength'].default_value=power
    m.cycles.emission_sampling='NONE'
    return m

def interior(path):
    rng=random.Random(301)
    world=bpy.data.worlds.new('Shop reflections')
    bpy.context.scene.world=world
    if bpy.app.version < (5,0,0):world.use_nodes=True
    env=node(world,'TexEnvironment',-610,140)
    env.image=bpy.data.images.load(str(path/'comfy_cafe.hdr'))
    bg=world.node_tree.nodes['Background']
    link(world,env.outputs[0],bg.inputs[0])
    bg.inputs[1].default_value=.255
    table=box('Counter', (0,0,-.335),(24,6.6,.32),woodgrain(path),.06)
    table.data.uv_layers.new(name='Counter UV')
    for loop in table.data.loops:
        co=table.data.vertices[loop.vertex_index].co
        table.data.uv_layers.active.data[loop.index].uv=co[:2]
    hinoki=clay('Slats',(.12,.044,.013),.40)
    shadow=clay('Espresso',(.017,.009,.006),.58)
    amber=glow('Lamp',(1,.41,.13),4.3)
    paper=glow('Shoji',(1,.71,.40),2.7)
    box('Back wall',(0,9,3),(24,.2,16),shadow)
    for i in range(-19,22):
        box('Koshi',(i*.39,8.5,2),(.102,.25,12),hinoki,.016)
    for i in range(3):
        box('Shelf',(0,7,i*2.52-.82),(20,1.3,.16),hinoki,.024)
        box('Lantern light',(0,7.37,i*2.52-.94),(20,.06,.044),amber)
        for k in range(18):
            x=-8+k*.96
            z=i*2.52-.74
            r=rng.uniform(.24,.45)
            h=rng.uniform(.85,1.95)
            ob=turned('Tea caddy',[(.02,0),(r,.02),(r,.14),(r,h*.8),(r,h),(r*.72,h+.05),(.04,h+.05)],
                      [rng.choice([shadow,hinoki,clay('Urushi',(.051,.019,.012),.21)])],segments=20,hand=False)
            ob.location=(x,7,z)
    box('Window',(-7,1.5,3),(.08,10,10),paper)
    for i in range(10):
        box('Window frames',(-6.8,-3.+i,3),(.2,.077,10),shadow)
    for i in range(5):box('Transom',(-6.8,1.5,i*1.93),(.2,10,.12),shadow)
    lamp('East-facing window',(-5.4,1.5,4.4),(0,0,1.45),483,3.8,(1,.803,.597),5.24)
    lamp('Daylight',(-3.9,-4.8,6),(0,0,1),136,4.8,(1,.94,.892),3.)
    lamp('Warm kick',(4.16,2.4,4.4),(0,0,1.7),228,1.05,(1,.54,.24),3.7)
    lamp('Silk',(3.6,-4,4),(0,0,2.),92,.85,(.6,.76,1),4.4)
    lamp('Reflector',(-.4,2.35,6.6),(0,0,1),86,2,(1,.93,.87),.7)
    # Slim edge reflections along the stream.
    lamp('Side strip',(-1.7,.53,2.68),(-.08,0,2.1),18,.15,(1,.86,.61),1.85)
    lamp('Counter sparkle',(-1.22,2.83,2.9),(0,0,1.46),3.7,.34,(1,.533,.254),.85)
    # A distant pool of morning light between slats.
    lamp('Sun patch',(-5,3.3,4.65),(0,0,0),795,.4,(1,.626,.296))
    for k in range(5):
        bar=box('Window shadow',(-3.42,-.8+k*1.48,3.3),(.2,.33,1.7),hinoki,.015)
        bar.visible_camera=False
        bar.visible_glossy=False
    for i in range(13):
        ball('Cafe bokeh',(rng.choice([-1,1])*rng.uniform(2.4,5.9),rng.uniform(4.3,6.1),rng.uniform(.4,4.8)),
             (.071,)*3,rng.choice([amber,paper]))
    # Barista, folded cotton work apron. The collar and arms stay beyond focus.
    apron=clay('Ink linen',(.005,.017,.024),.69)
    linen=clay('Sand linen',(.214,.163,.114),.7)
    leather=clay('Oiled straps',(.092,.036,.012),.48)
    rivet=clay('Brass',(.50,.29,.097),.283,.77)
    for m in (apron,linen):
        p=m.node_tree.nodes['Principled BSDF']
        p.inputs['Sheen Weight'].default_value=.21
        p.inputs['Sheen Tint'].default_value=(.13,.098,.077,1)
        bump(m,noise(m,node(m,'TexCoord',-1260,0).outputs['Object'],84,10),.004,.51)
    body=bpy.data.objects.new('A slow breath',None)
    bpy.context.scene.collection.objects.link(body)
    def wear(ob):
        ob.parent=body
        return ob
    wear(ball('Shirt',(-.53,5.08,2.1),(2.99,1.42,7.),linen))
    for side in (-1,1):
        folds=[]
        for i in range(89):
            z=-1.05+i*.088
            for j in range(64):
                a=tau*j/63.
                r=.776+.11*cos(.75*z)+.045*cos(6*a-1.6*z)+.028*sin(3*a+5.68*z)+.035*sin(8*z+3*sin(a+1.4*z))+.027*sin(15*z-4.1*a+.73*cos(a*7-z))
                x=-.53+side*(2.95-.083*z)
                if side<0:x-=1.1-.18*z
                folds.append((x+r*sin(a),4.15+r*cos(a),z))
        wear(mesh('Sleeve',folds,[(i,i+64,i+65,i+1) for i in range(64*88) if i%64!=63],linen))
    def textile(x,z):
        return (x-.52,3.54+.088*x*x+.038*sin(6.7*x-.32*z)+.039*sin(4.12*x+z*.52),z)
    cloth=[textile((2*u/54-1)*(2.74-.175*v/6),v/6-1.75) for v in range(31) for u in range(55)]
    wear(mesh('Indigo apron',cloth,[(i,i+1,i+56,i+55) for i in range(1650) if i%55!=54],apron))
    for side in (-1,1):
        x=-.52+side*1.72
        strap=wear(box('Leather', (x,3.61,4.38),(.241,.063,3.36),leather,.025))
        strap.rotation_euler[1]=side*.143
        wear(ball('Brass pin',(x-.197*side,3.567,2.91),(.075,.035,.075),rivet))
    wear(tube('Top seam',[(x,y-.025,z) for x,y,z in cloth[-55:]],.029,apron))
    vase=turned('Aonagi',[(.06,0),(.33,0),(.46,.13),(.51,.68),(.44,1.14),
           (.16,1.44),(.162,1.62),(.195,1.68),(.136,1.68),(.124,1.55)],
           [clay('Deep celadon',(.019,.066,.059),.21,coat=.37)],segments=58)
    vase.location=(3.47,2.61,-.174)
    plum=clay('Ume bark',(.067,.017,.007))
    shell=clay('Ume petals',(.91,.691,.58))
    for i in range(4):
        x0=3.47; x1=x0+rng.uniform(-1.26,.78)
        pts=[(x0,2.62,1.19),(x0-.12,2.6,1.87),(x1,2.49,2.74),(x1+rng.uniform(-.54,.21),2.5,3.75+i*.29)]
        tube('Plum cutting',pts,.017,plum)
        for k in range(6):
            pos=Vector(pts[2]).lerp(Vector(pts[3]),rng.random())
            pos.x+=rng.uniform(-.118,.118)
            for q in range(5):
                petal=ball('Plum blossom',pos+Vector((.061*sin(q*tau/5),-.072,.061*cos(q*tau/5))),(.055,.027,.077),shell)
                petal.rotation_euler[1]=q*tau/5
            ball('Anther',pos+Vector((0,-.092,0)),(.043,)*3,rivet)

    # Folded persimmon linen and a narrow brass demitasse spoon.
    cloth=clay('Shu linen',(.128,.009,.003),.82)
    bump(cloth,noise(cloth,node(cloth,'TexCoord',-1260,0).outputs['Object'],91,10),.004,.51)
    for k in range(3):
        fold=box('Folded linen',(3.39,.18,-.135+k*.068),(2.18,1.79,.092),cloth,.037)
        sub=fold.modifiers.new('Soft nap','SUBSURF')
        sub.render_levels=2
        for f in fold.data.polygons:f.use_smooth=True
        fold.rotation_euler[2]=-.245+.016*k
    hem=clay('Ecru stitching',(.217,.123,.062),.6)
    for k in range(3):
        dx=2.48+.034*k
        tube('Running stitch',[(dx-.22,-.472,.047),(dx+.205,1.153,.047)],.0059,hem)
    spoon=turned('Demitasse spoon',[(.003,0),(.077,.002),(.136,.032),(.162,.069),(.163,.088),
         (.153,.09),(.139,.052),(.076,.015),(.003,.012)],[rivet],segments=68,hand=False)
    spoon.scale.y=1.64
    spoon.location=(2.92,-.198,.047)
    spoon.rotation_euler.z=-.685
    tube('Spoon stem',[(3.079,.001,.131,.74),(3.174,.135,.111,.68),
        (3.72,.785,.087,1.38),(3.75,.810,.084,.66),(3.755,.817,.084,.12)],.032,rivet)
