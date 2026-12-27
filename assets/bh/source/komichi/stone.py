"""Komichi. Wet asphalt, utility steel and a curb in metre coordinates."""
from math import cos, sin, tau
from pathlib import Path
from random import Random
import bpy

_clock = None


def update(u):
    """Four impacts per cell per cycle. Phase at both endpoints is identical."""
    if _clock is not None:
        _clock.default_value = (u % 1.) * 4.


def _material(name, col, rough=.35, metal=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = (*col, 1)
    p.inputs['Roughness'].default_value = rough
    p.inputs['Metallic'].default_value = float(metal)
    p.inputs['Coat Weight'].default_value = .54
    p.inputs['Coat IOR'].default_value = 1.333
    p.inputs['Coat Roughness'].default_value = rough * .45
    return m, p


def _sandblast(m,p):
    # Sandblasted edges and granulation on the visible faces of the gutters.
    n=m.node_tree.nodes
    wire=m.node_tree.links.new
    grain=n.new('ShaderNodeTexNoise')
    grain.inputs['Scale'].default_value=123.
    grain.inputs['Detail'].default_value=1.5
    grain.location=(-710,120)
    pos=n.new('ShaderNodeNewGeometry')
    pos.location=(-950,120)
    wire(pos.outputs['Position'],grain.inputs['Vector'])
    bump=n.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.32
    bump.inputs['Distance'].default_value=.001
    bump.location=(-405,120)
    wire(grain.outputs['Fac'],bump.inputs['Height'])
    wire(bump.outputs['Normal'],p.inputs['Normal'])
    wire(bump.outputs['Normal'],p.inputs['Coat Normal'])
    return m


def _road():
    global _clock
    m, p = _material('Ame / rainwater and aggregate', (.027,.031,.034))
    tree = m.node_tree
    def node(t):
        return tree.nodes.new('ShaderNode'+t)
    def plug(a,b):
        if isinstance(a,(int,float)): b.default_value = a
        else: tree.links.new(a,b)
    def op(k,a,b=0.):
        n = node('Math')
        n.operation = k
        plug(a,n.inputs[0]); plug(b,n.inputs[1])
        return n.outputs[0]
    def ramp(x,start,end,lo,hi):
        r=node('MapRange')
        for s,t in zip((x,start,end,lo,hi),r.inputs):plug(s,t)
        r.clamp=True
        return r.outputs[0]
    pos = node('NewGeometry').outputs['Position']
    def noise(scale,detail):
        n = node('TexNoise')
        n.noise_dimensions='2D'
        plug(pos,n.inputs['Vector'])
        n.inputs['Scale'].default_value=scale
        n.inputs['Detail'].default_value=detail
        return n.outputs['Fac']
    cloud = noise(.94,4)
    gravel = noise(86,1)
    # Puddles occupy low spots. Suppress the aggregate wherever a continuous
    # film bridges pores. All normals are world space so no UV unwrap is needed.
    wet = ramp(cloud,.455,.54,1.,0.)
    dry = op('SUBTRACT',1.,wet)
    rough = op('ADD',ramp(wet,0.,1.,.32,.052),op('MULTIPLY',dry,ramp(gravel,.28,.7,-.14,.095)))
    plug(rough,p.inputs['Roughness'])
    plug(op('MULTIPLY',rough,.57),p.inputs['Coat Roughness'])
    plug(ramp(wet,0.,1.,.43,1.),p.inputs['Coat Weight'])
    tex = node('TexImage')
    tex.image=bpy.data.images.load(str(Path(__file__).resolve().parents[2]/'asphalt.webp'),check_existing=True)
    tex.image.colorspace_settings.name='Non-Color'
    scale=node('VectorMath')
    scale.operation='SCALE'
    plug(pos,scale.inputs[0]); plug(1/2.1,scale.inputs['Scale'])
    plug(scale.outputs[0],tex.inputs[0])
    rgb=node('SeparateXYZ')
    plug(tex.outputs[0],rgb.inputs[0])
    tint=node('ValToRGB')
    for el,c,f in zip(tint.color_ramp.elements,[(.008,.011,.014,1),(.066,.071,.078,1)],[.25,.78]):
        el.position=f
        el.color=c
    plug(op('ADD',op('MULTIPLY',gravel,.60),op('MULTIPLY',rgb.outputs[2],.40)),tint.inputs[0])
    plug(tint.outputs[0],p.inputs['Base Color'])
    normal=node('CombineXYZ')
    strength=ramp(wet,0.,1.,.82,.047)
    for k in (0,1):plug(op('MULTIPLY',strength,op('SUBTRACT',rgb.outputs[k],.5)),normal.inputs[k])
    normal.inputs[2].default_value=1
    # Each hit gets a random birth time. The envelope vanishes before the
    # next impact. Attenuate the short wave packet on the higher areas.
    drops=node('TexVoronoi')
    drops.voronoi_dimensions='2D'
    drops.feature='F1'
    plug(pos,drops.inputs['Vector']); plug(2.65,drops.inputs['Scale'])
    plug(.65,drops.inputs['Randomness'])
    t=node('Value')
    t.label='Rain cycles'
    _clock=t.outputs[0]
    update(0.)
    age=op('FRACT',op('ADD',_clock,op('MULTIPLY',drops.outputs['Color'],4.71)))
    front=op('SUBTRACT',drops.outputs['Distance'],op('MULTIPLY',age,.54))
    envelope=op('MULTIPLY',ramp(op('ABSOLUTE',front),.0,.084,1.,0.),ramp(age,.14,.67,1.,0.))
    envelope=op('MULTIPLY',envelope,ramp(age,0.,.09,0.,1.))
    wave=op('MULTIPLY',envelope,op('SINE',op('MULTIPLY',front,65.)))
    bump=node('Bump')
    plug(op('MULTIPLY',wave,wet),bump.inputs['Height'])
    plug(.00032,bump.inputs['Distance']);plug(.84,bump.inputs['Strength'])
    plug(normal.outputs[0],bump.inputs['Normal'])
    plug(bump.outputs[0],p.inputs['Normal'])
    plug(bump.outputs[0],p.inputs['Coat Normal'])
    return m


class Geometry:
    def __init__(self):
        self.v=[]
        self.f=[]
    def quad(self,*points):
        n=len(self.v)
        self.v.extend(points)
        self.f.append(tuple(range(n,n+len(points))))
    def slab(self,x,y,z,w,d,h):
        n=len(self.v)
        for t in (z-h,z):
            self.v.extend([(x+a*w*.5,y+b*d*.5,t) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))])
        self.f.extend([(n+3,n+2,n+1,n),(n+4,n+5,n+6,n+7)])
        for k in range(4):
            q=n+(k+1)%4
            self.f.append((n+k,q,q+4,n+k+4))
    def ring(self,x,y,r,w,h,z,n=56):
        for k in range(n):
            a=tau*k/n
            b=tau*(k+1)/n
            start=len(self.v)
            for radius,level in ((r-w,z),(r,z),(r,z-h)):
                self.v.extend((x+radius*cos(u),y+radius*sin(u),level) for u in (a,b))
            face=(start,start+2,start+3)
            self.f.append(face if w==r else (*face,start+1))
            self.f.append((start+2,start+4,start+5,start+3))
    def finish(self,m,bevel=0):
        mesh=bpy.data.meshes.new(m.name)
        mesh.from_pydata(self.v,[],self.f)
        mesh.materials.append(m)
        mesh.update()
        obj=bpy.data.objects.new(m.name,mesh)
        bpy.context.scene.collection.objects.link(obj)
        if bevel:
            mod=obj.modifiers.new('Worn arris','BEVEL')
            mod.width=bevel
            mod.segments=2
            mod.harden_normals=True
        return obj

def build(assets):
    rng=Random(1701)
    tar=Geometry()
    tar.quad((-2.54,-12.,0.),(2.54,-12.,0.),(2.54,45.,0.),(-2.54,45.,0.))
    road=tar.finish(_road())
    gutter,iron,recess,white,rims,ridges=[Geometry() for i in range(6)]
    slabs=[Geometry() for i in range(4)]
    for side in (-1,1):
        for j in range(95):
            y=-11.7+.6*j
            gutter.slab(2.32*side,y,.018,.38,.594,.04)
            if (j+side*2)%9==0:
                recess.slab(2.26*side,y,.023,.255,.545,.006)
                for k in range(22):
                    iron.slab(2.26*side,y-.251+k*.024,.029,.26,.011,.006)
                for edge in (-1,1):
                    iron.slab(2.26*side+edge*.124,y,.03,.013,.56,.007)
            else:
                rng.choice(slabs).slab(2.26*side,y,rng.uniform(.028,.031),.249,.591,.015)
            rng.choice(slabs).slab(2.46*side,y,.064,.137,.593,.058)
        # Thinned paint, abraded by passing tyres, discontinuous at entrances.
        for j in range(19):
            if (j+side)%3: continue
            y0=-12+j*3.
            x=side*1.956
            for k in range(80):
                if rng.random()<.055:continue
                y=y0+.027*k
                a,b=(rng.uniform(-.003,.009) for _ in range(2))
                white.quad((x-.04+a,y,.001),(x+.04-b,y,.001),
                           (x+.04-b,y+.027,.001),(x-.04+b,y+.027,.001))
    for j in range(9):
        x=rng.choice((-1,1))*rng.uniform(.43,1.34)
        y=j*6.28-8.2
        recess.ring(x,y,.351,.351,.003,.002)
        rims.ring(x,y,.347,.014,.006,.007)
        rims.ring(x,y,.322,.322,.003,.005)
        for radius in (.089,.103,.293,.311):rims.ring(x,y,radius,.004,.003,.008)
        for radius,n in ((.126,17),(.17,23),(.213,28),(.256,34)):
            for k in range(n):
                a=tau*(k+.5*(n%2))/n
                xx=x+radius*cos(a)
                yy=y+radius*sin(a)
                ridges.slab(xx,yy,.009,.023,.012,.004)
        for sign in (-1,1):
            recess.slab(x+sign*.243,y,.011,.034,.064,.003)
            iron.slab(x+sign*.243,y,.014,.018,.068,.004)
        for k in range(5):
            a=tau*k/5
            rims.ring(x+.043*cos(a),y+.043*sin(a),.024,.006,.003,.008,16)
    gutter.finish(_material('Gutter / joints',(.025,.027,.03),.49)[0],.003)
    for i,geo in enumerate(slabs):
        f=.073+i*.014
        geo.finish(_sandblast(*_material('Curb / basalt '+str(i),(f,f*.97,f*.89),.39)),.005)
    iron.finish(_material('Grating / manganese',(.19,.178,.166),.28,True)[0],.0012)
    recess.finish(_material('Inlet / shadow',(.004,.003,.002),.7)[0])
    rims.finish(_material('Manhole / lid',(.114,.1,.087),.31,True)[0])
    ridges.finish(_material('Manhole / tread',(.17,.154,.14),.30,True)[0],.0013)
    white.finish(_material('Faded white marking',(.34,.32,.26),.37)[0])
    return road
