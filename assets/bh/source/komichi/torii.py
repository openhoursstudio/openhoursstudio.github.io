"""朱門 / Tokyo, rain. Two lenses share one gate with the live wagasa."""
import sys
import argparse
from pathlib import Path
import math
from math import sin,cos,tau,pi
from random import Random
import bpy
import numpy as np
from mathutils import Vector as V
here=Path(__file__).resolve().parent
sys.path[:0]=[str(here),str(here.parent/'asa')]
from asa_cycles import settings
import kiln as k
from machi import Batch,wire,glow,grime,root
import tower

def lacquer():
    m=k.clay('Bengara / six layers of weathered lacquer',(.45,.012,.003),.32,.19,.38)
    p=m.node_tree.nodes['Principled BSDF']
    coord=k.node(m,'TexCoord',-1250,20).outputs['Object']
    n=k.noise(m,coord,17.5,200,8)
    scuff=k.noise(m,coord,62,-100,5)
    tint=k.paint(m,n,[(.19,(.031,.003,.001)),(.327,(.089,.021,.013)),(.355,(.29,.008,.003)),(.54,(.648,.019,.004)),(.74,(.444,.008,.003))],-650,190)
    chip=k.paint(m,scuff,[(.227,(.018,.02,.018)),(.338,(.052,.043,.012)),(.35,(.88,.75,.66)),(.5,(1,1,1))],-630,-100)
    mix=k.node(m,'MixRGB',-320,120)
    mix.blend_type='MULTIPLY'
    mix.inputs[0].default_value=1.
    k.link(m,tint,mix.inputs[1]);k.link(m,chip,mix.inputs[2])
    k.link(m,mix.outputs[0],p.inputs['Base Color'])
    rough=k.paint(m,n,[(.29,(.11,)*3),(.64,(.29,)*3)],-350,-240)
    k.link(m,rough,p.inputs['Coat Roughness'])
    k.bump(m,scuff,.005,.39)
    return m

def beam(z,width,thick,depth,arch,mat,name):
    n=72
    vs=[]
    fs=[]
    for j in range(n+1):
        a=2*j/n-1
        for sign,t in ((-1,-1),(1,-1),(1,1),(-1,1)):
            vs.append((a*(width+t*thick*.28)/2,depth*.5*sign,z+t*thick*.5+arch*(a**2*.42+a**6*.58)))
        if j>0:
            b=j*4
            for i in range(4):fs.append((b+i-4,b+(i+1)%4-4,b+(i+1)%4,b+i))
    fs.extend([(3,2,1,0),tuple(range(4*n,4*n+4))])
    ob=k.mesh(name,vs,fs,mat,False)
    mod=ob.modifiers.new("Hand planed","BEVEL")
    mod.width=min(.021,thick/5)
    mod.segments=3

def chrysanthemum(x,y,z,mat):
    for i in range(16):
        a=i*pi/8
        petal=k.ball("Kiku",(x+.087*sin(a),y,z+.087*cos(a)),(.023,.037,.081),mat)
        petal.rotation_euler.y=a
    k.ball("Chased centre",(x,y-.012,z),(.047,.046,.047),mat)

def gate():
    red=lacquer()
    black=grime("Rain-blackened copper",(.028,.044,.052),18,.76,.87)
    gold=grime("Hand-beaten gold",(.83,.423,.127),16,.78,.62)
    base=grime("Plinth / mottled granite",(.039,.042,.044),15,.32,.61)
    for sign in (-1,1):
        x=sign*2.83
        ob=k.turned("Shinboku",[(.41,.4),(.468,.42),(.47,.59),(.464,.77),(.384,5.02),(.382,5.37),(.391,5.385)],[red],segments=128,hand=False)
        ob.location.x=x
        ob.rotation_euler.y=-sign*.092
        for j,(z,r,h,m) in enumerate([(0,.727,.398,base),(.391,.594,.234,black),(.621,.551,.026,gold),(.646,.52,.034,black),(5.093,.501,.185,black),(5.12,.51,.051,gold),(5.27,.494,.115,gold)]):
            collar=k.turned("Kamebara",[(r-.012,z),(r,z+.007),(r-.018,z+h-.012),(r-.032,z+h)],[m],segments=80,hand=False)
            collar.location.x=x-sign*.092*(z+.05)
        chrysanthemum(x-sign*.092*4.29,-.439,4.29,gold)
        for t in range(15):
            a=pi*(t/14-.5)
            k.ball("Rivet",(x-sign*.046+.592*sin(a),-.59*cos(a),.512),(.024,.024,.024),gold)
        for z in [4.23,4.31,4.39]:
            for dx in (1.72,3.019):
                k.ball('Pin',(sign*dx,-.158,z),(.029,.031,.029),gold)
        k.box("Wedge",(sign*1.86,0,4.59),(.162,.44,.177),black,.014)
        k.lamp('Crimson / uplight',(sign*2.87,-.732,.58),(sign*2.5,-.4,4.33),46,.55,(1,.035,.01))
        k.lamp('Skyline',(sign*3.58,.441,3.93),(sign*2.63,0,3.77),124,.36,(.028,.77,1.),3.8)
        k.lamp('Roof wash',(sign*2.64,-.87,4.93),(sign*2.74,0,5.62),23,1.22,(1,.36,.176),.19)
    beam(4.29,7.23,.403,.296,.009,red,'Nuki')
    beam(5.486,7.86,.288,.562,.206,red,'Shimaki')
    beam(5.658,8.079,.066,.719,.281,gold,'Hakumaki')
    beam(5.802,8.25,.285,.84,.346,black,'Kasagi')
    beam(5.96,8.36,.055,.896,.382,black,'Copper rain edge')
    k.box("Gakuzuka",(0,0,4.91),(.623,.278,1.035),red,.02)
    k.box("Plaque",(0,-.17,4.905),(.432,.096,.76),black,.021)
    for j in (-1,1):
        k.box("Border",(j*.189,-.223,4.905),(.014,.02,.711),gold)
        k.box("Border",(0,-.223,4.905+j*.351),(.379,.02,.014),gold)
    chrysanthemum(0,-.234,4.897,gold)
    k.lamp("Fire",(.17,-2.36,4.41),(0,0.,4.89),88,3.71,(1,.089,.028),.53)
    k.lamp("Sky key",(-4.,-4.9,8.64),(-.21,0.,4.71),180,4.35,(.36,.68,1.),1.8)
    k.lamp('Bronze light',(3.17,-5.7,3.63),(2.12,0.,4.01),81,2.4,(1.,.51,.281),3.7)
    k.lamp('Kasagi edge',(.3,2.65,7.5),(0.,0.,5.705),1490,8.75,(.034,.58,1.),.447)

def pavers():
    m=k.clay('Rain • black slate',(.008,.015,.02),.135,.49,.79)
    p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Coat IOR'].default_value=1.332
    coord=k.node(m,'TexCoord',-1240,210).outputs['Object']
    damp=k.noise(m,coord,1.74,140,6)
    grit=k.noise(m,coord,59,-30,3)
    rough=k.paint(m,damp,[(.35,(.024,)*3),(.56,(.095,)*3),(.698,(.328,)*3)],-540,123)
    k.link(m,rough,p.inputs['Coat Roughness'])
    k.link(m,rough,p.inputs['Roughness'])
    mix=k.node(m,'MixRGB',-430,38)
    mix.blend_type='MULTIPLY'
    mix.inputs[0].default_value=.7
    k.link(m,damp,mix.inputs[1]);k.link(m,grit,mix.inputs[2])
    k.bump(m,mix.outputs[0],.00171,.98)
    batch=Batch()
    for j in range(-10,39):
        for i in range(-18,10):
            batch.box((1.101*(i+.5),j*.83,-.044),(1.095,.825,.088),m)
    batch.emit()
    mesh=bpy.context.scene.objects.get(m.name)
    mod=mesh.modifiers.new("Grout","BEVEL")
    mod.width=.004
    mod.segments=2
    k.box('Bedrock',(0,7,-.127),(62,86,.092),k.clay("Drain",(.006,.009,.01),.31))

def night():
    b=Batch()
    r=Random(81)
    obsidian=k.clay('Tower metal',(.019,.032,.053),.2,.64)
    glass=k.clay('Curtain wall',(.001,.008,.015),.15,.42,.64)
    glowRed=glow('Beacon',(1,.015,.001),10.)
    amber=glow('Lamp',(1,.126,.044),12.)
    gas=glow('Cyan LED',(.025,.691,1.),13.)
    panes=[glow("Offices "+str(i),c,t) for i,(c,t) in enumerate([((.045,.24,.41),.26),((.12,.431,.657),.32),((.36,.71,1.),.78),((1.,.79,.477),1.04),((1,.53,.27),1.52)])]
    for side in (-1,1):
        for j in range(17):
            y=14.+j*5.87
            z=(r.uniform(5.65,7.36) if j==0 else r.uniform(6.7,14.33))+j*.104
            x=side*r.uniform(9.85,11.8)
            w=4.36
            b.box((x,y,z*.5),(w,6,z),obsidian)
            for l in range(1,int(z*3.6)):
                for col in range(20):
                    mat=r.choice(panes) if r.random()<.113 else glass
                    b.box((x-w*.5*side,y-2.85+.292*col,.27*l),(.05,.23,.151),mat)
                for col in range(17):
                    mat=r.choice(panes) if r.random()<.113 else glass
                    b.box((x-.248*(8-col),y-3.024,.27*l),(.197,.03,.145),mat)
            if j%3!=1:
                b.box((x-side*w*.5,y-3.02,z*.59),(.041,.045,z*.81),gas)
                b.box((x-side*w*.5,y,z),(.049,6,.037),gas)
                k.lamp("High rise",(x-side*2.35,y-3.,3.16),(x-side*6.3,y-3.,.15),43,.134,(.021,.576,1.),6.1)
            b.box((x-side*1.66,y-2.89,z+.08),(.092,.092,.102),glowRed)
            p=4.23*side
            y-=12.6
            b.box((p,y,.761),(.068,.07,1.52),obsidian)
            b.box((p,y,1.761),(.163,.182,.58),amber)
            b.box((p,y,2.073),(.167,.157,.046),obsidian)
            b.box((p,y,.197),(.19,.19,.391),obsidian)
            for e in (-1,1):
                b.box((p+.063*e,y-.056,1.76),(.012,.024,.588),obsidian)
            if j<12:k.lamp("Sando",(p,y,1.572),(p*.812,y,0),88,.315,(1,.034,.01),.81)
            b.box((p,y,1.419),(.184,.19,.077),obsidian)
            for sh in range(5):b.box((p,y,1.5+sh*.119),(.17,.192,.019),obsidian)
            y+=12.6
            b.box((x-w*.5*side,y-3.05,z*.5),(.04,.04,z),panes[1])
            for q in range(1,int(z*1.76)):
                b.box((x,y-3.06,q*.54),(.99*w,.11,.053),obsidian)
            for t in range(5):
                b.box((x-.927*(t-2),y-3.055,z*.5),(.039,.11,z),obsidian)
        for t in range(30):
            y=1.5+3.33*t
            x=4.53*side
            b.box((x,y,.318),(.236,.187,.636),obsidian)
            b.box((x,y,.623),(.302,.236,.065),obsidian)
            b.box((x,y,.27),(.144,3.38,.096),obsidian)
            b.box((x,y,.553),(.088,3.38,.044),obsidian)
    for j in range(23):
        x=r.uniform(-43,44)
        if abs(x)<7.69:continue
        y=r.uniform(35,81)
        h=r.uniform(12.,28.)
        b.box((x,y,h*.5),(4.,6.,h),glass)
        b.box((x-1.6,y-2.43,h+.15),(.089,.089,.128),glowRed)
        for u in range(144):
            b.box((x+r.randrange(-4,5)*.406,y-3.01,h-.54*r.randrange(0,21)),(.312,.064,.26),r.choice(panes[:3]))
    for i in range(-21,22):
        x=i*.87
        h=r.uniform(1.35,3.34)
        b.box((x,98,h*.5),(.86,4.,h),obsidian)
        for j in range(24):
            b.box((x+r.uniform(-.36,.36),95.9,r.uniform(.36,h-.04)),(.103,.086,.093),r.choice(panes))
    b.emit()
    mesh=tower.build()
    mast=root('Shiba skyline',(0,113,0))
    for ob in mesh:ob.parent=mast
    mast.scale=(23.32,)*3
    mast.rotation_euler.z=.213

def moon():
    # Crust, maria and a bright sliver of haze on the limb.
    m=glow('Akatsuki',(1.,.003,.005),1.4)
    p=m.node_tree.nodes['Principled BSDF']
    coord=k.node(m,'TexCoord',-1250,250).outputs['Generated']
    maria=k.noise(m,coord,5.63,190,8.)
    grit=k.noise(m,coord,78,10,5.)
    scars=k.node(m,'MixRGB',-652,-55)
    scars.blend_type='OVERLAY'
    scars.inputs[0].default_value=.44
    k.link(m,maria,scars.inputs[1]);k.link(m,grit,scars.inputs[2])
    tone=k.paint(m,scars.outputs[0],[(.21,(.068,.0004,.0008)),(.36,(.228,.001,.004)),(.48,(.85,.004,.014)),(.57,(1.4,.011,.022)),(.726,(2.21,.084,.093))],-303,50)
    k.link(m,tone,p.inputs["Emission Color"])
    bpy.ops.mesh.primitive_uv_sphere_add(segments=144,ring_count=80,radius=16.29,location=(0,106.,49.75))
    moon=bpy.context.object
    moon.name='Blood moon'
    moon.data.materials.append(m)
    moon.visible_shadow=False

def build(s):
    s.world=bpy.data.worlds.new("Aizome")
    s.world.use_nodes=True
    sky=s.world.node_tree.nodes.get('Background')
    sky.inputs[0].default_value=(.016,.076,.109,1)
    sky.inputs[1].default_value=.228
    gate();night();moon();pavers()
    # Scattering is confined behind the gate, maintaining foreground contrast.
    vapor=bpy.data.materials.new("Suspended water")
    v=vapor.node_tree
    v.nodes.remove(v.nodes.get("Principled BSDF"))
    fog=v.nodes.new("ShaderNodeVolumeScatter")
    fog.inputs["Density"].default_value=.0092
    fog.inputs["Color"].default_value=(.235,.46,.6,1)
    fog.inputs["Anisotropy"].default_value=.24
    v.links.new(fog.outputs[0],v.nodes.get("Material Output").inputs["Volume"])
    k.box("Rain shadow",(0,34.,8.7),(120.,62.,21.),vapor)
    k.lamp("Distant crossing",(.01,38.,5.),(0,27,1.3),510,7.1,(.095,.61,1),2.16)
    k.lamp("Scarlet mist",(0,18.,13.41),(0,0,9),630,5.6,(1,.025,.014),2.3)
    s.cycles.volume_bounces=1
    s.cycles.volume_step_rate=2
    data=bpy.data.cameras.new("Torii shift lens")
    c=bpy.data.objects.new("Gimbal",data)
    s.collection.objects.link(c)
    s.camera=c
    c.location=(0,-11.66,.714)
    c.rotation_euler=(pi*.5+.149,0,0)
    data.sensor_fit='HORIZONTAL'
    data.clip_end=400
    return c

def shot(s,c,phone):
    s.render.resolution_x,s.render.resolution_y=(1122,1402) if phone else (1672,941)
    c.data.lens=48 if phone else 27.1
    c.data.shift_x=0. if phone else -.23624
    c.data.shift_y=.102 if phone else .013

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument('stage',type=Path)
    p.add_argument('assets',type=Path)
    p.add_argument('--percent',type=int,default=62)
    p.add_argument('--samples',type=int,default=12)
    p.add_argument('--pack',type=Path)
    a=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    a.stage.mkdir(exist_ok=True,parents=True)
    s=settings(a.samples,1672)
    s.render.resolution_percentage=a.percent
    s.view_settings.exposure=-.56
    c=build(s)
    for i,phone in enumerate((True,False)):
        shot(s,c,phone)
        s.render.filepath=str(a.stage/('portrait.png' if phone else 'wide.png'))
        bpy.ops.render.render(write_still=True)
        if phone:
            alternate=c.copy()
            alternate.data=c.data.copy()
            alternate.name='Phone 1122x1402'
            s.collection.objects.link(alternate)
    if a.pack:
        s.render.filepath='//torii.png'
        bpy.ops.wm.save_as_mainfile(filepath=str(a.pack),compress=True)
