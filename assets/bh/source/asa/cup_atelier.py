"""Blender scene for editing the nine-second kettle shot, without live site dependencies.
The production bake uses the same copper mesh and timing in first_cup.py.
"""
from pathlib import Path
import math
import sys
import bpy
import numpy as np
root=Path(__file__).parent.resolve()
sys.path.insert(0,str(root))
from copper import pose, surfaces, ramp
from coffee import START, EASE_OFF, STOP, LAND, jet, drip, level

output=Path(sys.argv[sys.argv.index('--')+1]).resolve()
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.name='07.03 | The first cup'
sc.frame_start,sc.frame_end,sc.render.fps=1,270,30
sc.render.resolution_x,sc.render.resolution_y,sc.render.resolution_percentage=1658,948,100
sc.view_settings.view_transform='Standard'
sc.render.engine='CYCLES'
sc.cycles.samples=6
sc.cycles.max_bounces=1
sc.cycles.use_denoising=False
cam=bpy.data.cameras.new('Counter')
cam.type='ORTHO'
lens=bpy.data.objects.new('Macro dolly',cam)
sc.collection.objects.link(lens)
sc.camera=lens
for f in [1,64,100,150,180,210,240,270]:
    k=1+.095*ramp((f-1)/30,2.1,8.94)
    cam.ortho_scale=3.316/k
    lens.location=(-.014*(1-1/k),-.12*(1-1/k),5)
    cam.keyframe_insert(data_path="ortho_scale",frame=f)
    lens.keyframe_insert(data_path="location",frame=f)
for t,tag in [(0,'Lift'),(START,'Pour'),(EASE_OFF,'Tilt back'),(STOP,'Stream ends'),
              (LAND,'Last drop'),(7.6,'Rest')]:
    sc.timeline_markers.new(tag,frame=1+round(t*30))

def material(name,color=None):
    m=bpy.data.materials.new(name)
    if bpy.app.version < (5,0,0):m.use_nodes=True
    nodes=m.node_tree.nodes
    nodes.clear()
    sh=nodes.new('ShaderNodeEmission')
    out=nodes.new('ShaderNodeOutputMaterial')
    out.location.x=270
    if color is not None:
        sh.inputs['Color'].default_value=(*color,1)
    else:
        tex=nodes.new('ShaderNodeTexImage')
        tex.image=bpy.data.images.load(str(root/name))
        tex.image.pack()
        tex.extension='EXTEND'
        tex.location.x=-320
        m.node_tree.links.new(tex.outputs['Color'],sh.inputs['Color'])
    m.node_tree.links.new(sh.outputs[0],out.inputs['Surface'])
    return m

def xyz(grid):
    return ((grid.reshape(-1,3)-np.array([829,474,0]))*[.002,-.002,.002]).astype('f')

def surface(n,grid,mat):
    mesh=bpy.data.meshes.new(n)
    h,w,_=grid.shape
    quads=[(i,i+w,i+w+1,i+1) for i in range(w*(h-1)) if (i+1)%w]
    mesh.from_pydata(xyz(grid).tolist(),[],quads)
    mesh.update()
    mesh.materials.append(mat)
    layer=mesh.uv_layers.new(name='Counter UV')
    uv=grid.reshape(-1,3)[:,:2]/[1659,-948]+[0,1]
    layer.data.foreach_set('uv',uv[quads].astype('f').ravel())
    obj=bpy.data.objects.new(n,mesh)
    sc.collection.objects.link(obj)
    return obj

surface('Ceramic and walnut',np.array([[[0,0,-169],[1659,0,-169]],
    [[0,948,-169],[1659,948,-169]]]),material('empty.webp'))
paint=material('pour.webp')
brew=material('Coffee',(.1,.022,.005))

def flow(t):
    x,y,r,_,_=jet(t,84)
    u=np.linspace(-math.pi/2,math.pi/2,15)[None,:]
    return np.stack((x[:,None]+r[:,None]*np.sin(u), y[:,None]+0*u,
                     5+r[:,None]*np.cos(u)),axis=-1)

def bead(t):
    x,y,r=drip(t)
    v=np.linspace(-math.pi/2,math.pi/2,14)[:,None]
    u=np.linspace(-math.pi,math.pi,19)[None,:]
    return np.stack((x+r*np.cos(v)*np.sin(u),y+1.69*r*np.sin(v)+0*u,
                     5+r*np.cos(v)*np.cos(u)),axis=-1)

def surface_level(t):
    # Project the pool behind the near edge of the ceramic.
    a=np.linspace(-math.pi/2,math.pi/2,96)[:,None]
    front=531+29*np.cos(a)
    back=np.minimum(front,level(t)-29*np.cos(a))
    y=back+(front-back)*np.linspace(0,1,6)[None,:]
    return np.stack((822+187*np.sin(a)+0*y,y,0*y),axis=-1)

fluids={'Coffee jet':flow,'Last bead':bead,'Pool':surface_level}
for name,g in [*surfaces(),*((key,fn(3.75)) for key,fn in fluids.items())]:
    sample=fluids.get(name)
    ob=surface(name,g,brew if sample else paint)
    ob.shape_key_add(name='Basis')
    keys=ob.data.shape_keys
    keys.use_relative=False
    for i in range(0,271,1 if sample else 3):
        block=ob.shape_key_add(name='Frame %03d'%(1+i),from_mix=False)
        field=sample(i/30) if sample else pose(g,i/30,name=='Linen')
        block.data.foreach_set('co',xyz(field).ravel())
        block.interpolation='KEY_LINEAR'
    for f,j in [(1,1),(271,-1)]:
        keys.eval_time=keys.key_blocks[j].frame
        keys.keyframe_insert(data_path='eval_time',frame=f)
    for layer in keys.animation_data.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for curve in bag.fcurves:
                    for k in curve.keyframe_points:k.interpolation='LINEAR'

sc.frame_set(124)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_perspective='CAMERA'
        v.overlay.show_overlays=False
        v.shading.light='FLAT'
        v.shading.color_type='TEXTURE'
bpy.ops.wm.save_as_mainfile(filepath=str(output),compress=True)
sc.render.resolution_percentage=50
sc.render.filepath=str(output.with_suffix('.png'))
bpy.ops.render.render(write_still=True)
