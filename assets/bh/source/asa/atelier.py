"""Blender blocking file for the fixed dawn lens. Not needed for playback.
Run render.py on a scratch directory first, then pass the same directory
and an output .blend after --. All camera-space surfaces use metric scale.
"""
import bpy
import sys
import numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from keeper import keeper
from noren import noren

src, dest = [Path(i).resolve() for i in sys.argv[sys.argv.index('--')+1:]]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.name = 'Asa | 07.00'
sc.frame_start,sc.frame_end,sc.render.fps = 1,360,30
sc.render.resolution_x,sc.render.resolution_y,sc.render.resolution_percentage = 1672,940,100
sc.view_settings.view_transform = 'Standard'
sc.render.engine = 'CYCLES'
sc.cycles.samples = 2
sc.cycles.max_bounces = 1
sc.cycles.use_denoising = False
cam = bpy.data.cameras.new('Locked projection')
cam.type, cam.ortho_scale = 'ORTHO',3.344
lens = bpy.data.objects.new('Asa | portrait lens',cam)
sc.collection.objects.link(lens)
lens.location = (0,0,5)
sc.camera = lens
for f,title in [(1,'Inhale'),(33,'Right hand'),(91,'First breeze'),(134,'Check the hem'),(190,'Lean left'),(240,'Return'),(320,'Settle')]:
    sc.timeline_markers.new(title,frame=f)

def mat(name,filename):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nodes = m.node_tree.nodes
    nodes.clear()
    tex = nodes.new('ShaderNodeTexImage')
    tex.image = bpy.data.images.load(str(src / filename))
    tex.image.pack()
    tex.location = (-460,0)
    surface = nodes.new('ShaderNodeEmission')
    surface.location = (-140,0)
    output = nodes.new('ShaderNodeOutputMaterial')
    m.node_tree.links.new(tex.outputs['Color'],surface.inputs['Color'])
    m.node_tree.links.new(surface.outputs[0],output.inputs['Surface'])
    return m

def point(g):
    return ((g.reshape(-1,3)-np.array([836,470,0]))*np.array([.002,-.002,.002])).astype('f')

def surface(n,g,mat):
    mesh = bpy.data.meshes.new(n)
    h,w,_ = g.shape
    faces = [(a,a+w,a+w+1,a+1) for a in range((h-1)*w) if (a+1)%w]
    mesh.from_pydata(point(g).tolist(),[],faces)
    mesh.update()
    mesh.materials.append(mat)
    layer = mesh.uv_layers.new(name='Akari')
    uv = g.reshape(-1,3)[:,:2]/[1672,-940]+[0,1]
    layer.data.foreach_set('uv',uv[faces].astype('f').ravel())
    obj = bpy.data.objects.new(n,mesh)
    sc.collection.objects.link(obj)
    return obj

wall = np.array([[[0,0,-160],[1672,0,-160]],[[0,940,-160],[1672,940,-160]]])
surface('Cedar storefront',wall,mat('Door','door.png'))
for fn,material in [(noren,mat('Dyed cotton','linen.png')),(keeper,mat('Keeper','portrait.png'))]:
    objs = {}
    for n,g,_ in fn(None):
        ob = surface(n,g,material)
        ob.shape_key_add(name='Rest')
        ob.data.shape_keys.use_relative = False
        objs[n] = ob
    for i in range(0,361,6):
        for n,g,_ in fn(i/30):
            if fn == noren: g[:,:,2] -= 24
            ob = objs[n]
            block = ob.shape_key_add(name='F%03d'%(1+i),from_mix=False)
            block.data.foreach_set('co',point(g).ravel())
            block.interpolation = 'KEY_LINEAR'
    for ob in objs.values():
        keys = ob.data.shape_keys
        for f,j in [(1,1),(361,-1)]:
            keys.eval_time = keys.key_blocks[j].frame
            keys.keyframe_insert(data_path="eval_time",frame=f)
        act = keys.animation_data.action
        for layer in act.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    for curve in bag.fcurves:
                        for k in curve.keyframe_points: k.interpolation='LINEAR'

sc.frame_set(106)
for area in bpy.context.screen.areas:
    if area.type == 'VIEW_3D':
        v = area.spaces.active
        v.region_3d.view_perspective = 'CAMERA'
        v.overlay.show_overlays = False
        v.shading.light = 'FLAT'
        v.shading.color_type = 'TEXTURE'
bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True)
sc.render.resolution_percentage = 50
sc.render.filepath = str(src/'atelier.png')
bpy.ops.render.render(write_still=True)
