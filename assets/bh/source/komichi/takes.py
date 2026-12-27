"""Blender 5.3 command line Cycles render driver."""
import sys
import argparse
from pathlib import Path
import bpy
import time
here=Path(__file__).resolve().parent
sys.path[:0]=[str(here),str(here.parent/'asa')]
from asa_cycles import settings
import machi
p=argparse.ArgumentParser()
p.add_argument('stage',type=Path)
p.add_argument('assets',type=Path)
p.add_argument('--shots',type=int,nargs='+',default=list(range(-1,6)))
p.add_argument('--samples',type=int,default=10)
p.add_argument('--width',type=int,default=880)
p.add_argument('--frames',type=int,default=1)
p.add_argument('--pack',type=Path)
p.add_argument('--portrait',action='store_true')
p.add_argument('--exr',action='store_true')
a=p.parse_args(sys.argv[sys.argv.index('--')+1:])
a.stage.mkdir(exist_ok=True,parents=True)
s=settings(a.samples,a.width)
s.render.resolution_y=round(a.width*5/16)*2
if a.portrait:s.render.resolution_y=round(a.width*11/12)*2
s.render.fps=24
s.cycles.max_bounces=4
s.cycles.glossy_bounces=2
s.cycles.diffuse_bounces=1
s.cycles.transmission_bounces=3
s.cycles.sample_clamp_indirect=4.2
s.view_settings.exposure=-.25
if a.exr:
    s.view_layers[0].use_pass_z=True
    s.render.image_settings.file_format='OPEN_EXR_MULTILAYER'
    s.render.image_settings.exr_codec='ZIP'
    s.render.image_settings.color_depth='32'
cam=machi.build(s,a.assets)
def pose(n,u):
    machi.aim(cam,n,u)
    if a.portrait:
        # Keep the shop front in the middle and expose sky and stone beyond
        # the landscape gate instead of cropping the noren out of frame.
        cam.data.lens=40 if n<0 else 31
        cam.data.shift_y=.085 if n<0 else -.072
        cam.data.dof.aperture_fstop=2.4
print('built',len(s.objects),flush=True)
for n in a.shots:
    for frame in range(a.frames):
        dest=a.stage/f'{n}_{frame:03}'
        out=dest.with_suffix('.exr' if a.exr else '.png')
        if out.exists():continue
        then=time.perf_counter()
        pose(n,frame/a.frames)
        s.render.filepath=str(out)
        bpy.ops.render.render(write_still=True)
        print(n,frame,round(time.perf_counter()-then,3),flush=True)
if a.pack:
    s.frame_start,s.frame_end=1,a.frames*len(a.shots)
    for clip,n in enumerate(a.shots):
        start=clip*a.frames+1
        s.timeline_markers.new('Lane' if n<0 else machi.names[n],frame=start)
        for f in range(a.frames):
            u=f/a.frames
            pose(n,u)
            for obj in [cam,*machi.lampRig]:
                obj.keyframe_insert(data_path='rotation_euler',frame=start+f)
            cam.keyframe_insert(data_path='location',frame=start+f)
            cam.data.keyframe_insert(data_path='lens',frame=start+f)
            cam.data.dof.keyframe_insert(data_path='focus_distance',frame=start+f)
            machi.stone._clock.keyframe_insert(data_path='default_value',frame=start+f)
            if f in (0,a.frames-1):
                for l in machi.practicals:
                    for prop in ['energy','color']:l.data.keyframe_insert(data_path=prop,frame=start+f)
                machi.sky.inputs[1].keyframe_insert(data_path='default_value',frame=start+f)
    s.frame_set(1)
    s.render.filepath='//frames/komichi-'
    for area in bpy.context.screen.areas:
        if area.type=='VIEW_3D':
            area.spaces.active.region_3d.view_perspective='CAMERA'
            area.spaces.active.overlay.show_overlays=False
    for o in list(s.objects):
        if o.type=='FONT':
            depsgraph=bpy.context.evaluated_depsgraph_get()
            mesh=bpy.data.meshes.new_from_object(o.evaluated_get(depsgraph))
            copy=bpy.data.objects.new(o.name,mesh)
            s.collection.objects.link(copy)
            copy.matrix_world=o.matrix_world.copy()
            bpy.data.objects.remove(o,do_unlink=True)
    for curve in list(bpy.data.curves):
        if curve.users==0:bpy.data.curves.remove(curve)
    for font in list(bpy.data.fonts):
        if not font.users:bpy.data.fonts.remove(font)
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(a.pack),compress=True)
