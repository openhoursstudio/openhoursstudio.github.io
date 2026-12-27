"""Blender cloth to web. Two signed, normal-space pose correctives in UV.
No simulation caches or external dependencies are required for playback.
"""
import bpy
import math
from mathutils import Vector

def bake():
    scene=bpy.context.scene
    scene.render.fps=30
    scene.frame_set(1)
    jobs=[]
    # Only the outer panels are free. The lining, hems, pockets, collar and
    # hand-contact areas retain the drafted dimensions. Pins cover the edges.
    for obj in list(scene.objects):
        if not any(n in obj.name for n in ('Jacket panel','Waxed linen pinafore','Wool haori')):
            continue
        mesh=obj.data
        boundary={}
        for poly in mesh.polygons:
            for e in poly.edge_keys: boundary[e]=boundary.get(e,0)+1
        seam={i for e,n in boundary.items() if n==1 for i in e}
        assert seam
        pts=[v.co.copy() for v in mesh.vertices]
        norm=[v.normal.copy() for v in mesh.vertices]
        group=obj.vertex_groups.new(name="Stitches • stay tape")
        for i,v in enumerate(pts):
            wt=1. if i in seam else (.25 if v.z<.26 else .34)
            group.add([i],wt,"REPLACE")
        cloth=obj.modifiers.new(name="Steam • bias cut",type='CLOTH')
        cloth.settings.quality=4
        cloth.settings.mass=.22 if 'Jacket' in obj.name else .14
        cloth.settings.tension_stiffness=21.
        cloth.settings.compression_stiffness=13.
        cloth.settings.shear_stiffness=7.
        cloth.settings.bending_stiffness=.42
        cloth.settings.vertex_group_mass=group.name
        cloth.settings.pin_stiffness=9.
        cloth.settings.air_damping=3.
        cloth.collision_settings.use_collision=False
        cloth.point_cache.frame_end=54
        jobs.append((obj,cloth,pts,norm,seam,[]))
    assert len(jobs)>=4
    # Equivalent local gravity in a swaying frame. First let the cotton
    # settle, then sample opposing loads. No baking of world transforms.
    gravity=scene.gravity.copy()
    for f in range(1,55):
        a=(f-19)*math.pi/18.
        scene.gravity=(.82*math.cos(a),1.73*math.sin(a),-9.81)
        scene.frame_set(f)
        deps=bpy.context.evaluated_depsgraph_get()
        for obj,cloth,pts,norm,seam,poses in jobs:
            ev=obj.evaluated_get(deps)
            if f in (20,29,47):
                poses.append([v.co.copy() for v in ev.data.vertices])
    scene.gravity=gravity
    scene.frame_set(1)
    for obj,cloth,pts,norm,seam,poses in jobs:
        obj.modifiers.remove(cloth)
        obj.shape_key_add(name="Cut")
        layer=obj.data.uv_layers.new(name="Fold amplitudes")
        offsets=[]
        for j,pose in enumerate(poses[1:]):
            key=obj.shape_key_add(name=('Inhale','Exhale')[j])
            d=[]
            for i,p in enumerate(pose):
                v=0 if i in seam else (p-poses[0][i]).dot(norm[i])
                assert math.isfinite(v)
                # Reduce to the clearance between the lining and outer cloth.
                h=.004*math.tanh(v*2./.004)
                key.data[i].co=pts[i]+h*norm[i]
                d.append(h)
            offsets.append(d)
            for f in range(1,242,5):
                ph=(f-1)*math.tau/120+obj['person']*1.63
                key.value=(1+math.sin(ph)*(-1 if j else 1))*.5
                key.keyframe_insert(data_path="value",frame=f)
        for l in obj.data.loops:
            layer.data[l.index].uv=tuple(.5+d[l.vertex_index]/.008 for d in offsets)
        peak=max(abs(a-b) for a,b in zip(*offsets))
        print("Cloth",obj.name,"delta, mm",round(peak*1000,3),flush=True)
        assert peak>.000018
        obj['drape']=True
        obj['motion_mm']=peak*1000
    # Stream exporter reads the neutral unmodified mesh, not an already
    # animated pose. The editable file keeps its cyclic shape key actions.
    for obj,*_ in jobs:
        for key in list(obj.data.shape_keys.key_blocks)[1:]: key.mute=True
    bpy.context.view_layer.update()

def play():
    for obj in bpy.context.scene.objects:
        if obj.get('drape'):
            for key in list(obj.data.shape_keys.key_blocks)[1:]: key.mute=False
