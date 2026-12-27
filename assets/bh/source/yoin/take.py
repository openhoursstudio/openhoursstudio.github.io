"""Beyond Hours | five small hours. Background Cycles driver, Blender 5.3."""
from pathlib import Path
import argparse
import importlib
import sys
import time
import bpy
import numpy as np
ROOT = Path(__file__).resolve().parent
sys.path[:0] = [str(ROOT), str(ROOT.parent/'asa')]
from asa_cycles import settings

def pack(s, update, frames, dest):
    # A portable, scrubbable transform rig independent of the authoring script.
    anim = {}
    def tracks():
        for o in s.objects:
            for prop in ['location','rotation_euler','scale']:
                yield o,prop,tuple(getattr(o,prop))
            if o.type=='CURVE' and o.name.startswith('Lift'):
                for pt in o.data.splines[0].bezier_points:
                    yield pt,'co',tuple(pt.co)
            if o.type=='CAMERA':
                yield o.data,'lens',(o.data.lens,)
                yield o.data.dof,'focus_distance',(o.data.dof.focus_distance,)
            if o.type=='LIGHT':
                yield o.data,'energy',(o.data.energy,)
    update(0.)
    baseline={(o.as_pointer(),p):v for o,p,v in tracks()}
    for phase in (.11,.37,.57,.84):
        update(phase)
        for o,p,v in tracks():
            if baseline.get((o.as_pointer(),p))!=v:
                anim[o.as_pointer(),p]=(o,p)
    for i in range(frames+1):
        update(i/frames)
        for o,p in anim.values():
            o.keyframe_insert(data_path=p,frame=i+1)
    s.frame_set(1)
    for area in bpy.context.screen.areas:
        if area.type=='VIEW_3D':
            area.spaces.active.region_3d.view_perspective='CAMERA'
            area.spaces.active.overlay.show_overlays=False
    s.render.filepath='//frames/'+dest.stem+'-'
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True)

def main(a):
    s=settings(a.samples,a.width)
    s.name='Yoin / '+a.scene
    s.render.resolution_y=round(a.width*5/16)*2
    s.render.fps=a.fps
    s.render.fps_base=1.
    s.frame_end=a.count
    update=importlib.import_module(a.scene).build(s,a.assets)
    folder=a.dest/a.scene
    folder.mkdir(exist_ok=True,parents=True)
    if a.pack and a.only_pack:
        a.pack.mkdir(exist_ok=True,parents=True)
        pack(s,update,a.count,a.pack/(a.scene+'.blend'))
        if a.only_pack:return
    for i in (a.proof if a.proof else range(a.count)):
        out=folder/f'{i:03}.png'
        if not a.proof and out.exists() and out.read_bytes()[-8:]==b'IEND\xaeB\x60\x82':
            continue
        start=time.perf_counter()
        s.frame_set(i+1)
        update(i/a.count)
        s.render.filepath=str(out)
        bpy.ops.render.render(write_still=True)
        print('Done',i,round(time.perf_counter()-start,3),flush=True)

    if a.pack:
        a.pack.mkdir(exist_ok=True,parents=True)
        pack(s,update,a.count,a.pack/(a.scene+'.blend'))

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('scene')
    p.add_argument('assets',type=Path)
    p.add_argument('dest',type=Path)
    p.add_argument('--fps',type=int,default=24)
    p.add_argument('--width',type=int,default=1440)
    p.add_argument('--count',type=int,default=120)
    p.add_argument('--samples',type=int,default=18)
    p.add_argument('--proof',type=int,nargs='+')
    p.add_argument('--only-pack',action='store_true')
    p.add_argument('--pack',type=Path)
    main(p.parse_args(sys.argv[sys.argv.index('--')+1:]))
