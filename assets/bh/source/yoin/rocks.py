"""On the rocks, after midnight. An Edo cut-glass tumbler with a floating ice sphere."""
import bpy
import random
from math import sin,cos,tau,pi,sqrt
from mathutils import Vector
import kiln as k

def glass(name,n,rough,c=(1.,1.,1.)):
    m=k.clay(name,c,rough)
    p=m.node_tree.nodes['Principled BSDF']
    p.inputs['IOR'].default_value=n
    p.inputs['Transmission Weight'].default_value=1
    # Coloured caustic proxy for the counter behind the crystal.
    light=k.node(m,'LightPath',-250,460)
    invert=k.node(m,'Math',-90,460)
    invert.operation='MULTIPLY_ADD'
    invert.inputs[1].default_value=-.8
    invert.inputs[2].default_value=1.
    k.link(m,light.outputs['Is Shadow Ray'],invert.inputs[0])
    k.link(m,invert.outputs[0],p.inputs['Alpha'])
    return m

def crystal(m):
    # Concave facets cut through the lower belt; leave the lip polished.
    profile=[(.02,.012),(.8,.012),(.902,.012),(.928,.028),(.938,.06),(.942,.11),(.943,.15)]
    for j in range(65):
        profile.append((.944+.023*j/64,.18+.94*j/64))
    profile+= [(.974,1.35),(.996,1.98),(.996,2.035),(.987,2.052),(.97,2.059),(.95,2.052),(.943,2.03),(.943,1.99),(.91,.42),(.90,.357),(.869,.324),(.84,.307),(.768,.301),(.02,.301)]
    pts=[];faces=[]
    N=416
    for j,(r,z) in enumerate(profile):
        for i in range(N):
            a=tau*i/N
            f=(z-.18)/.94
            if 0<f<1:
                b=abs((i/16-1.6*f)%1-.5)
                c=abs((i/16+1.6*f)%1-.5)
                cut=(1.-(abs(f-.5)*2)**8)*max(0.,1-3.05*min(b,c))
            else:cut=0
            rad=r-.026*cut
            pts.append((rad*sin(a),-rad*cos(a),z))
            if j:
                A=(j-1)*N+i;B=A-i+(i+1)%N
                faces.append((A,B,B+N,A+N))
    faces.extend([tuple(reversed(range(N))),tuple(range(len(pts)-N,len(pts)))])
    k.mesh('Kiriko • diamond cuts',pts,faces,m)

def build(s,assets):
    rng=random.Random(236)
    s.cycles.max_bounces=12
    s.cycles.transmission_bounces=11
    s.cycles.sample_clamp_indirect=7
    world=bpy.data.worlds.new('After hours')
    s.world=world
    env=k.node(world,'TexEnvironment',-630,140)
    env.image=bpy.data.images.load(str(assets/'comfy_cafe.hdr'))
    bg=world.node_tree.nodes['Background']
    k.link(world,env.outputs[0],bg.inputs[0])
    bg.inputs[1].default_value=.13
    bar=k.box('Walnut',(0,0,-.209),(22,9,.29),k.woodgrain(assets),.08)
    bar.data.uv_layers.new(name='Walnut')
    for loop in bar.data.loops:
        bar.data.uv_layers.active.data[loop.index].uv=bar.data.vertices[loop.vertex_index].co[:2]
    black=k.clay('Leather',(.016,.006,.003),.45)
    brass=k.clay('Beaten brass',(.59,.302,.093),.31,.86)
    k.turned('Leather mat',[(.1,-.068),(1.22,-.068),(1.27,-.052),(1.27,-.01),(1.23,.009),(.14,.009)],[black],hand=False)
    k.turned('Trim',[(1.248,-.047),(1.274,-.044),(1.274,-.028),(1.25,-.027)],[brass],hand=False)
    # Backbar bottles, out-of-focus frosted window and warm reflections.
    dark=k.clay('Stained oak',(.013,.007,.006))
    teal=k.clay('Aizome',(.012,.029,.03))
    o=k.glow('Filament',(1,.285,.054),9)
    b=k.glow('Street',(.125,.65,.89),3.7)
    white=k.glow('Candles',(1,.79,.43),5)
    k.box('Shop',(0,10,3),(30,.1,18),teal)
    for i in range(23):
        k.box('Slats',(-8+.72*i,8,2),(.17,.18,12),dark)
    for j in range(2):
        k.box('Shelf',(0,6,-.36+3.46*j),(22,1,.10),dark)
        k.box('Shelf glow',(0,6.1,-.18+3.46*j),(22,.15,.09),o)
        for i in range(16):
            x=-9+1.05*i
            bottle=k.turned('Backbar',[(.02,0),(.39,0),(.43,.13),(.43,1.33),(.4,1.43),(.13,1.67),(.125,2.32),(.11,2.39),(.02,2.4)],[rng.choice([teal,dark,black])],segments=32,hand=False)
            bottle.location=(x,5.75,-.3+3.46*j)
            bottle.scale.z=rng.uniform(.78,1.27)
            if i%2==0:
                k.box('Label',(x,5.32,bottle.location.z+.73),(.49,.01,.58),brass,.012)
    for i in range(42):
        r=rng.uniform(.025,.079)
        k.ball('Light', (rng.uniform(-7,7),rng.uniform(4.5,6.4),rng.uniform(.4,3.98)),(r,r,r*1.35),rng.choice([o,white,o,b]))
    k.box('Street reflection',(3.7,4.2,2),(.22,.15,4.4),b)
    k.lamp('Gold',(-1.85,2.8,2.94),(0,0,.92),372,1.5,(1,.50,.16),1.85)
    rim=k.lamp('Aqua',(3.8,1.1,2.6),(0,0,1.2),133,.4,(.29,.79,1),3.6)
    k.lamp('Bounce',(-3.92,-.6,2.34),(0,0,.97),115,.65,(1,.88,.72),2.65)
    k.lamp('Table',(.83,-2.35,6.0),(0,0,0),100,4,(1,.67,.34))
    k.lamp('Kicker',(1.4,2.63,1.04),(0,0,1.2),78,.65,(1,.65,.23),1.12)
    crystal(glass('Crystal',1.51,.026))
    malt=glass('Amber',1.348,.038,(.989,.652,.218))
    vol=k.node(malt,'VolumeAbsorption',-35,-510)
    vol.inputs['Color'].default_value=(.94,.415,.012,1)
    vol.inputs['Density'].default_value=.78
    k.link(malt,vol.outputs[0],malt.node_tree.nodes['Material Output'].inputs['Volume'])
    k.turned('Single malt',[(.025,.304),(.832,.304),(.895,.327),(.911,.4),(.936,1.24),(.936,1.29),(.929,1.307),(.918,1.281),(.89,1.27),(.84,1.267),(.04,1.267)],[malt],hand=False)
    ice=glass('Carved ice',1.31,.07,(.81,.939,.99))
    m=k.node(ice,'TexCoord',-1270,0)
    k.bump(ice,k.noise(ice,m.outputs['Object'],4,0),.003,.33)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5,radius=.758)
    sphere=bpy.context.object
    sphere.name='Hand-cut ice'
    sphere.data.materials.append(ice)
    for v in sphere.data.vertices:
        x,y,z=v.co
        v.co*=1+.011*sin(x*14+y*7)*cos(z*13-y)+.004*sin(z*31+x*13)
    for p in sphere.data.polygons:p.use_smooth=True
    air=glass('Air',1.01,.02)
    for j in range(49):
        x=rng.uniform(-.48,.53)
        y=rng.uniform(-.47,.24)
        z=rng.uniform(-.32,.42)
        r=rng.uniform(.003,.016)
        if x*x+y*y+z*z<.43:
            k.ball('Bubbles',(x,y,z),(r,r,1.38*r),air).parent=sphere
    for i in range(6):
        x=rng.uniform(-.36,.42)
        pts=[(x+.063*sin(j*2.9),-.36,.49-j*.11,rng.uniform(.4,1)) for j in range(5)]
        k.tube('Vein',pts,.0017,air).parent=sphere
    wet=glass('Dew',1.333,.023)
    for i in range(128):
        a=rng.uniform(-1.88,1.84)
        z=rng.uniform(1.09,1.93)
        r=.005+.035*rng.random()**3
        R=.958+.031*(z-1.09)
        drop=k.ball('Dew',(sin(a)*R,-cos(a)*R,z),(r,r,r*(1+r*18)),wet)
    k.lamp('Band',(-1.6,1.5,5.4),(0,0,1.34),92,.42,(.73,.90,1),2.3)
    cam=bpy.data.cameras.new('Window • 65mm')
    s.camera=bpy.data.objects.new('Pursuit',cam)
    s.collection.objects.link(s.camera)
    cam.lens=65
    cam.dof.use_dof=True
    cam.dof.aperture_fstop=.252
    cam.dof.aperture_blades=9
    def move(u):
        a=tau*u
        sphere.location=(.105+.022*cos(a),.02+.025*sin(a),1.23+.014*cos(a+.35))
        sphere.rotation_euler=(.04*cos(a),.053*sin(a),.18*sin(a-.8))
        rim.location.x=3.3+1.09*sin(a)
        rim.data.energy=120+65*cos(a+.6)
        c=s.camera
        c.location=(.22+.46*sin(a),-8.91-.28*cos(a),5.24+.18*sin(a+.45))
        c.rotation_euler=(Vector((-.20,0,.996))-c.location).to_track_quat('-Z','Y').to_euler()
        cam.dof.focus_distance=(Vector((0,-.47,1.39))-c.location).length
    return move
