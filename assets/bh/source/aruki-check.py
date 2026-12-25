"""Reopen the saved project with -b Aruki.blend -P aruki-check.py."""
import bpy
import numpy as np
from mathutils import Quaternion

scene = bpy.context.scene
rigs = [o for o in scene.objects if o.type == 'ARMATURE']
assert len(rigs)==2 and rigs[0].data!=rigs[1].data
assert rigs[0].animation_data.action != rigs[1].animation_data.action
assert len({r['carrying_hand'] for r in rigs})==2
for rig in rigs:
    bones=rig.data.bones
    assert len(bones)==58 and [b.name for b in bones if not b.parent]==['root']
    assert all(b.length>.001 for b in bones)
    obj,=rig.children
    assert obj.modifiers[0].object==rig
    used=set()
    for v in obj.data.vertices:
        assert 0<len(v.groups)<=4
        assert abs(sum(slot.weight for slot in v.groups)-1)<1e-5
        used.update(obj.vertex_groups[g.group].name for g in v.groups)
    deform={b.name for b in bones if b.use_deform}
    assert used==deform, (used-deform,deform-used)

    def mesh_at(frame=None):
        if frame is not None:scene.frame_set(frame)
        graph=bpy.context.evaluated_depsgraph_get()
        mesh=obj.evaluated_get(graph).data
        points=np.empty((len(mesh.vertices),3),dtype='f')
        mesh.vertices.foreach_get('co',points.ravel())
        assert np.isfinite(points).all()
        return points
    base=mesh_at(1)
    assert np.abs(mesh_at(121)-base).max()<2e-6
    assert np.abs(mesh_at(41)-mesh_at(9)).max()<2e-6
    for frame in range(10,110,3):
        pts=mesh_at(frame)
        assert np.abs(pts).max()<2.3
        if frame in (13,28,67):
            assert np.linalg.norm(pts-base,axis=1).max()>.09
    # A boned fingertip must move independently of the adjacent fingertip.
    live=mesh_at(1)
    for name in sorted(deform):
        b=rig.pose.bones[name]
        old=b.matrix_basis.copy()
        b.rotation_mode='QUATERNION'
        b.rotation_quaternion=Quaternion((1,0,0),.15)
        bpy.context.view_layer.update()
        dist=np.linalg.norm(mesh_at()-live,axis=1)
        assert .00004<dist.max()<.33,(name,dist.max())
        assert np.count_nonzero(dist>.00002)>1,name
        b.matrix_basis=old
        bpy.context.view_layer.update()
    assert np.abs(mesh_at()-live).max()<1.e-5
    print(rig.name, len(used),'deform bones',len(base),'vertices')
print('Aruki: 114 isolated FK checks, two walk loops and neutral restores passed')
