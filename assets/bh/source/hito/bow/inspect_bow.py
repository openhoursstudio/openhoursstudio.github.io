"""Reimport the final GLB into a new Blender process; verify poses and render proof frames."""
from pathlib import Path
import math,sys
import bpy
from mathutils import Vector

source,folder=[Path(p).resolve() for p in sys.argv[sys.argv.index('--')+1:][:2]]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.fps=30
bpy.ops.import_scene.gltf(filepath=str(folder/'kaede.glb'))
rig=next(o for o in sc.objects if o.type=='ARMATURE')
body=next(o for o in sc.objects if o.type=='MESH' and o.find_armature()==rig)
assert len(rig.pose.bones)==28 and len(body.data.polygons)<=55000
assert len([a for a in bpy.data.actions if a.name.startswith('Kaede_Bow')])==1
def pose(frame):
    sc.frame_set(frame)
    bones=rig.pose.bones
    return {b.name:rig.matrix_world@b.head for b in bones}
start=pose(0)
end=pose(150)
assert max((start[j]-end[j]).length for j in start)<.00001
for f in (0,26,48,64,78,95,119,150):
    p=pose(f)
    for j in ['Hips','LeftFoot','RightFoot','LeftToeBase','RightToeBase']:
        assert (start[j]-p[j]).length<.00001
    print('POSE',f,[(k,[round(v,3) for v in p[k]]) for k in ('head_end','LeftForeArm','LeftHand','LeftHand_End','RightHand_End')])
sc.render.engine='CYCLES'
sc.cycles.samples=6
sc.cycles.max_bounces=2
sc.cycles.use_denoising=True
sc.render.resolution_percentage=100
sc.view_settings.view_transform='AgX'
sc.world=bpy.data.worlds.new('Wall')
sc.world.color=(.15,.135,.12)
def aim(o,point):
    o.rotation_euler=(Vector(point)-o.location).to_track_quat('-Z','Y').to_euler()
for pos,power,tone,size in [((-1.4,-1.7,2.4),165,(1.,.87,.74),1.2),((1.1,-.8,1.9),58,(.76,.86,1.),1.8),((1.,1.,2.05),180,(1.,.67,.42),.72)]:
    bpy.ops.object.light_add(type='AREA',location=pos)
    light=bpy.context.object
    light.data.energy=power
    light.data.color=tone
    light.data.shape='DISK'
    light.data.size=size
    aim(light,(0,0,1.25))
bpy.ops.object.camera_add()
cam=sc.camera=bpy.context.object
cam.data.lens=64
for frame,label,pos,height in [(0,'start',(0,-3.28,1.34),.84),(64,'bow',(.8,-3.06,1.34),.84),(150,'end',(0,-3.28,1.34),.84),(0,'face',(0,-.96,1.46),1.375),(64,'lean',(-1.4,-1.1,1.19),1.07)]:
    if '--short' in sys.argv and label not in ('start','lean'):continue
    sc.frame_set(frame)
    sc.render.resolution_x=374
    sc.render.resolution_y=602
    cam.location=pos
    aim(cam,(0,-.04,height))
    sc.render.filepath=str(folder/(label+'.png'))
    bpy.ops.render.render(write_still=True)
print('Verified',len(body.data.polygons),'triangles')
