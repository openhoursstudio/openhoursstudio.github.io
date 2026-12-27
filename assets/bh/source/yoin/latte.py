"""Kaede & Kettle. A Kyoto autumn rosetta under a sudare."""
from math import cos,sin,pi,tau
from random import Random
import bpy
import numpy as np
from mathutils import Vector as V
import kiln as K


def rosetta():
    # The pattern follows the diverging lateral passes of a milk pitcher.
    # Work in the foam plane. The pull-through trails away at the lower end.
    n=1024
    y,x=np.mgrid[-1:1:complex(n),-1:1:complex(n)].astype('f')
    rnd=np.random.default_rng(374)
    grain=rnd.normal(size=(n,n)).astype('f')
    r=np.hypot(x,y)
    a=np.arctan2(y,x)+.285+.031*np.cos(5*r)
    x,y=r*np.cos(a),r*np.sin(a)
    x+=.008*np.sin(21*y+4*x)+.004*np.cos(26*x-23*y)
    y+=.011*np.sin(x*11+y*3)+.004*np.sin(23*x+y*47)+.002*grain
    q=np.abs(x)
    milk=0
    echo=0
    for i in range(10):
        u=i/9
        length=.741-.518*u**1.59
        d=q/length
        t=np.clip(d,0.,1.)
        z=-.55+.917*u+(.732-.57*u)*(1-np.sqrt(1-t*t))+.20*t*(1-t)
        z+=.115*(1-u)*(1-np.exp(-19*q))+.018*np.sin(17*x+4*i)*d
        w=(.029+.008*np.sin(i*1.91)+.004*u)*(.33+.81*np.maximum(0,np.sin(t*pi))**.54)
        w+=.010*np.exp(-((t-.80)/.124)**2)
        e=np.hypot(y-z,np.maximum(0,(d-1)*length))
        milk=np.maximum(milk,(w-e)/.010+.5)
        echo=np.maximum(echo,np.exp(-(e/(w+.052))**2))
    t=np.clip((y+.82)/1.32,0,1)
    milk=np.maximum(milk,((.009+.016*t)-np.hypot(x,y-(t*1.32-.82)))/.008+.5)
    # Heart left by the last tilt.
    heart=1-np.hypot(x/.205,(y-.53-.077*np.sqrt(q/.132))/.17)
    milk=np.clip(np.maximum(milk,heart*14),0,1)
    swirl=np.cos(23*r+3*a+np.cos(8*a+26*r)*.45)
    tone=.78+.09*grain+.13*swirl-.48*np.exp(-((r-.91)/.042)**2)
    thin=np.sin(82*r+3*np.cos(a*4)+19*y)+np.sin(71*y+3*np.cos(33*x))
    shade=(tone+thin*.058+.27*echo)[:,:,None]
    espresso=shade*(.245,.063,.012)
    espresso+=np.maximum(0,echo-.38)[:,:,None]*(.175,.116,.061)
    foam=np.array((.896,.776,.653))*(.97+.026*grain+.022*thin)[:,:,None]
    rgba=np.ones((n,n,4),'f')
    rgba[:,:,:3]=espresso+(foam-espresso)*milk[:,:,None]
    image=bpy.data.images.new('Pulled milk',width=n,height=n,alpha=False,float_buffer=False)
    image.colorspace_settings.name='Non-Color'
    image.pixels.foreach_set(np.clip(rgba,0,1).ravel())
    image.update()
    image.pack()
    m=K.clay('Double ristretto',(.41,.165,.075),.32,coat=.112)
    p=m.node_tree.nodes['Principled BSDF']
    coord=K.node(m,'TexCoord',-1200,0)
    tex=K.node(m,'TexImage',-800,410)
    tex.image=image
    uv=K.node(m,'Mapping',-1060,380)
    uv.inputs['Scale'].default_value=(.442,.442,1.)
    uv.inputs['Location'].default_value=(.5,.5,0.)
    K.link(m,coord.outputs['Object'],uv.inputs[0])
    K.link(m,uv.outputs[0],tex.inputs[0])
    K.link(m,tex.outputs[0],p.inputs['Base Color'])
    K.bump(m,K.noise(m,coord.outputs['Object'],185,-310,2.),.001,.4)
    return m


def ceramic(name,rough,gloss,colors,scale=6.,flecks=True):
    m=K.clay(name,colors[0][1],rough,coat=gloss)
    p=m.node_tree.nodes['Principled BSDF']
    xyz=K.node(m,'TexCoord',-1200,0).outputs['Object']
    pattern=K.paint(m,K.noise(m,xyz,scale,460,5),colors,-620,450)
    if flecks:
        fleck=K.paint(m,K.noise(m,xyz,42,60,2),[(.204,(.073,.04,.027)),(.284,(1,1,1))],-650,80)
        mix=K.node(m,'MixRGB',-280,395)
        mix.blend_type='MULTIPLY'
        mix.inputs[0].default_value=1
        K.link(m,pattern,mix.inputs[1])
        K.link(m,fleck,mix.inputs[2])
        pattern=mix.outputs[0]
    K.link(m,pattern,p.inputs['Base Color'])
    K.bump(m,K.noise(m,xyz,121,-300,2.),.005,.42)
    return m


def drink(rng):
    tea=ceramic('Celadon',.275,.36,[(.24,(.026,.086,.055)),(.48,(.092,.22,.155)),(.75,(.166,.294,.197))])
    ash=ceramic('Iron wash',.28,.21,[(.26,(.079,.024,.008)),(.76,(.375,.195,.055))],18)
    biscuit=K.clay('Foot',(.201,.111,.058),.67)
    profile=[(.05,.066),(.42,.066),(.465,.065),(.472,.013),(.49,.002),(.56,.002),(.574,.014),
             (.576,.061),(.615,.083),(.757,.149),(.888,.26),(.994,.43),(1.098,.666),
             (1.145,.946),(1.162,1.204),(1.168,1.263),(1.156,1.278),(1.13,1.286),
             (1.094,1.266),(1.088,1.223),(1.075,.913),(.99,.623),(.733,.24),(.36,.115),(.05,.09)]
    K.turned('Tea green',profile,[tea,ash,biscuit],[(i,2) for i in range(3,8)]+[(16,1),(17,1)])
    K.tube('Hand pulled',[(1.114,0,1.03,1.45),(1.43,0,1.15,1.12),(1.692,0,1.08),
                         (1.728,0,.865),(1.615,0,.634),(1.37,0,.443),(1.055,0,.36,1.11),(.93,0,.415,1.24)],.098,tea)
    saucer=[(.05,-.13),(.83,-.135),(.87,-.172),(.94,-.173),(.98,-.134),(1.37,-.083),
            (1.666,.026),(1.773,.106),(1.783,.148),(1.748,.164),(1.697,.147),
            (1.485,.065),(.96,.016),(.71,.017),(.67,.0),(.62,-.005),(.05,-.005)]
    K.turned('Saucer',saucer,[tea,ash],[(8,1)])
    K.turned('Milk velvet',[(1.121,1.114),(1.114,1.194),(1.087,1.197),(1.08,1.186),
            (1.062,1.173),(1.,1.173),(.92,1.174),(.7,1.178),(.53,1.18),(.05,1.18)], [rosetta()],hand=False)
    film=K.clay('Bubble',(.117,.033,.006),.115,coat=.52)
    source=K.ball('Meniscus',(0,0,0),(1,1,1),film)
    source.hide_render=source.hide_viewport=True
    for i in range(360):
        a=rng.random()*tau
        r=rng.uniform(.91,1.071) if i<62 else 1.052+.02*cos(11*a)+rng.uniform(-.041,.006)
        width=.003+.015*rng.random()**3
        ob=bpy.data.objects.new('Crema',source.data)
        bpy.context.scene.collection.objects.link(ob)
        ob.scale=(width,width,width*.50)
        ob.location=(r*cos(a),r*sin(a),1.173+max(0,r-1.051)*.34)

def sweet(rng):
    red=K.clay('Lacquered tray',(.104,.012,.008),.31,coat=.56)
    redbean=ceramic('Adzuki jam',.26,.24,[(.24,(.025,.002,.003)),(.78,(.116,.015,.011))],26)
    grill=ceramic('Honey cake',.59,0,[(.19,(.158,.032,.006)),(.47,(.388,.106,.017)),(.77,(.683,.277,.058))],11)
    edge=ceramic('Cake crumb',.61,0,[(.15,(.38,.156,.037)),(.84,(.92,.574,.217))],33)
    x,y=-2.40,2.01
    plate=[(.03,-.163),(.98,-.161),(1.24,-.084),(1.29,.041),(1.23,.063),(1.17,.029),
           (.88,-.062),(.05,-.067)]
    K.turned('Lacquer',plate,[red]).location=(x,y,0.)
    pancake=[(.02,-.059),(.55,-.047),(.77,-.026),(.86,.011),(.90,.061),(.882,.11),
              (.809,.147),(.749,.157),(.36,.173),(.03,.175)]
    for flip in range(2):
        cake=K.turned('Dorayaki',pancake,[grill,edge],[(i,1) for i in [3,4,5,6,7,8]])
        cake.location=(x-.025*flip,y+.039*flip,.518*flip)
        if flip:cake.rotation_euler=(pi,.034,1.3)
    K.turned('Anko',[(.02,.12),(.75,.12),(.85,.21),(.79,.399),(.04,.40)],[redbean]).location=(x,y,0.)
    source=K.ball('Adzuki',(0,0,0),(1,1,1),redbean)
    source.hide_render=source.hide_viewport=True
    for i in range(55):
        a=i*tau/55
        r=rng.uniform(.713,.783)
        ob=bpy.data.objects.new('Paste',source.data)
        bpy.context.scene.collection.objects.link(ob)
        ob.location=(x+r*cos(a),y+r*sin(a),rng.uniform(.19,.317))
        ob.scale=(.1,.078,.069)


def maple():
    blade=ceramic('Momiji',.378,.04,[(.16,(.12,.004,.002)),(.51,(.436,.012,.002)),(.78,(.748,.068,.001))],9,False)
    rib=K.clay('Midvein',(.986,.314,.021),.46)
    center=V((-2.44,-1.03,-.125))
    def point(a,t):
        reach=.97*(1-.38*(a/2.26)**2)
        return center+V((sin(a)*t*reach,cos(a)*t*reach,.12*t*t*(.67+.4*cos(a*7))-.04*sin(t*pi)))
    for k in range(-3,4):
        verts,faces=[],[]
        a=k*.624+.088
        for i in range(65):
            t=i/64
            for j in range(17):
                v=j/8-1
                w=(.306-.211*t)*(.72+.287*sin(pi*t))*(1-t**4)
                p=point(a+w*v,t)
                p+=V((cos(a),-sin(a),0))*(.014*(i%3)*abs(v)**6*v*(1-t))
                p.z+=.048*sin(pi*t)*v*v+.022*t*sin(12*t+a)*v
                if i*j:
                    n=len(verts)
                    faces.append((n-18,n-1,n,n-17))
                verts.append(p)
        K.mesh('Kaede',verts,faces,blade)
        K.tube('Vein',[(*(point(a,i/8)+V((0,0,.004))),1-i*.116) for i in range(9)],.008,rib)
    K.tube('Tail',[center,center+V((-.13,-.31,-.034)),center+V((-.27,-.55,.085))],.012,rib)


def build(scene,assets):
    rng=Random(967)
    world=bpy.data.worlds.new('Kyoto shop')
    scene.world=world
    env=K.node(world,'TexEnvironment',-610,140)
    env.image=bpy.data.images.load(str(assets/'comfy_cafe.hdr'))
    bg=world.node_tree.nodes['Background']
    K.link(world,env.outputs[0],bg.inputs[0])
    bg.inputs[1].default_value=.21
    table=K.box('Walnut',(0,-.96,-.335),(18,7.36,.32),K.woodgrain(assets),.035)
    uv=table.data.uv_layers.new(name='Counter UV')
    for loop in table.data.loops:
        uv.data[loop.index].uv=table.data.vertices[loop.vertex_index].co[:2]
    black=K.clay('Shade',(.011,.013,.012),.49)
    K.box('Interior',(0,7.,0),(27,.22,14),black)
    warm=K.glow('Filament',(1,.41,.162),5.2)
    for i in range(17):
        r=rng.uniform(.051,.138)
        K.ball('Light',(rng.uniform(-5,5),rng.uniform(4.4,6.7),rng.uniform(-2.2,1.)),(r,r,r),warm)
    cedar=K.clay('Koshi',(.084,.047,.015),.58)
    honey=K.glow('Washi',(1,.436,.118),1.1)
    K.box('Lamp',(-3.33,6.42,-.33),(1.2,.27,5.),honey)
    for i in range(-19,20):
        K.box('Cedar',(i*.417,6.,0),(.095,.12,12),cedar)
    drink(rng)
    sweet(rng)
    maple()
    sun=K.lamp('Through garden',(-4.,2.,6.5),(0,0,.85),827,.685,(1,.755,.45))
    K.lamp('Through wash',(-2.,-3.1,4.),(0,0,.5),142,3.8,(1,.832,.65),2.7)
    K.lamp('Porcelain edge',(3.,1.,3.55),(0,0,.85),183,1.12,(.689,.84,1),2.7)
    shades=[]
    for i in [-6,-5,-4,-3,3,4,5,6]:
        slat=K.box('Sudare',(-2.,1.+.42*i,3.66),(6.1,.19,.09),black)
        slat.rotation_euler.z=.418
        slat.visible_camera=False
        shades.append((slat,slat.location.y))
    camera=bpy.data.cameras.new('Rosetta')
    cam=bpy.data.objects.new('Kaede',camera)
    scene.collection.objects.link(cam)
    scene.camera=cam
    camera.lens=72
    camera.dof.use_dof=True
    camera.dof.aperture_fstop=.195
    camera.dof.aperture_blades=9
    def animate(u):
        a=tau*u
        cam.location=(.76*sin(a),-9.14+.38*cos(a),8.43+.21*sin(a))
        cam.rotation_euler=(V((-.21,0,.889))-cam.location).to_track_quat('-Z','Y').to_euler()
        camera.dof.focus_distance=(V((0,-.24,1.17))-cam.location).length+.044*sin(a)
        for o,y in shades:
            o.location.y=y+.098*cos(a+.12*y)+.037*sin(2*a+y*.24)
    animate(0)
    return animate
