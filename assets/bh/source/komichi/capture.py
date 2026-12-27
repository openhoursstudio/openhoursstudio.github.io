"""Camera-facing radiance and diffuse survey of the live 36 m street, in Cycles.
The two long walls and the metering plane share one coordinate along the street.
Keep the same 2.48 m shop line as machi, door.js and the live wet road.
"""
import argparse
import sys
from pathlib import Path
import bpy
from mathutils import Vector
here=Path(__file__).resolve().parent
sys.path[:0]=[str(here),str(here.parent/'asa')]
from asa_cycles import settings
import machi

def capture(root,assets,samples):
    root.mkdir(exist_ok=True,parents=True)
    s=settings(samples,2304)
    s.render.resolution_y=384
    s.view_settings.exposure=-.25
    s.cycles.sample_clamp_indirect=4.2
    eye=machi.build(s,assets)
    eye.data.type='ORTHO'
    eye.data.dof.use_dof=False
    eye.data.ortho_scale=36.
    eye.data.clip_start=.08
    # Blender XY ground maps to Three XZ as (x,-y). Local up in both wall
    # views is world Z. A 36 x 6 m strip leaves 64 texels per metre.
    def take(name,loc,forward,up):
        from mathutils import Matrix
        f=Vector(forward)
        v=Vector(up)
        eye.matrix_world=Matrix((f.cross(v),v,-f)).transposed().to_4x4()
        eye.location=loc
        s.render.filepath=str(root/(name+'.png'))
        bpy.ops.render.render(write_still=True)
    # Invisible to light transport. This Lambertian receiver records actual
    # incident light divided by pi including bounced light, not asphalt colour.
    bpy.ops.mesh.primitive_plane_add(size=2,location=(0,12,.037))
    receiver=bpy.context.object
    receiver.scale=(3.,18.,1.)
    receiver.visible_diffuse=receiver.visible_shadow=receiver.visible_glossy=False
    receiver.visible_transmission=receiver.visible_volume_scatter=False
    for era,index in [('night',0),('morning',5)]:
        machi.aim(eye,index,0)
        receiver.hide_render=True
        for sign,side in [(-1,'left'),(1,'right')]:
            take(era+'-'+side,(0,12,3),(sign,0,0),(0,0,1))
        receiver.hide_render=False
        mat=bpy.data.materials.new('Diffuse receiver')
        nt=mat.node_tree
        shade=nt.nodes.new('ShaderNodeBsdfDiffuse')
        shade.inputs['Color'].default_value=(.24,.24,.24,1.)
        nt.links.new(shade.outputs[0],nt.nodes['Material Output'].inputs['Surface'])
        receiver.data.materials.clear()
        receiver.data.materials.append(mat)
        # Camera below the curb height so that signage never falls on the map.
        take(era+'-ground',(0,12,.134),(0,0,-1),(-1,0,0))

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('stage',type=Path)
    p.add_argument('assets',type=Path)
    p.add_argument('--samples',type=int,default=32)
    arg=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    capture(arg.stage,arg.assets,arg.samples)
