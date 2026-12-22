"""Run in a fresh Blender against the saved Tsugi.blend. No edits are saved."""
import bpy
import numpy as np

scene = bpy.context.scene
rigs = [o for o in scene.objects if o.type == 'ARMATURE']
assert len(rigs) == 5
scene.frame_set(1)
for rig in rigs:
    bones = rig.data.bones
    assert len(bones) == 25
    assert [b.name for b in bones if not b.parent] == ['root']
    assert all(b.length > .008 for b in bones)
    objects = list(rig.children)
    used = set()
    count = 0
    for ob in objects:
        assert ob.type == 'MESH' and ob.modifiers[0].object == rig
        for v in ob.data.vertices:
            assert 0 < len(v.groups) <= 4
            assert abs(sum(slot.weight for slot in v.groups)-1.) < .00001
            used.update(ob.vertex_groups[g.group].name for g in v.groups)
            count += 1
    assert used == {b.name for b in bones if b.use_deform}, set(bones.keys())-used

    def snapshot():
        graph = bpy.context.evaluated_depsgraph_get()
        points = []
        for obj in objects:
            mesh = obj.evaluated_get(graph).data
            p = np.empty((len(mesh.vertices),3), dtype='f')
            mesh.vertices.foreach_get("co", p.ravel())
            points.append(p)
        return np.concatenate(points)

    neutral = snapshot()
    assert np.isfinite(neutral).all()
    for frame in (15,28,44,61):
        scene.frame_set(frame)
        peak = np.linalg.norm(snapshot()-neutral, axis=1).max()
        if frame == 61:
            assert peak < 1.e-5
        else:
            assert .005 < peak < .18
    scene.frame_set(1)
    # Light, isolated stress on each limb. Ensure feet and wrists
    # actually deform, and the inactive side does not take the entire load.
    for region in ('shin','thigh','foot','clavicle','upper','radius'):
        for side in ('.L','.R'):
            bone = rig.pose.bones[region+side]
            rotation = bone.matrix_basis.copy()
            bone.rotation_mode = 'XYZ'
            bone.rotation_euler[2] += .22
            bpy.context.view_layer.update()
            delta = np.linalg.norm(snapshot()-neutral, axis=1)
            assert np.isfinite(delta).all() and .009 < delta.max() < .24
            assert np.count_nonzero(delta>.001)>18
            assert (delta>.001).mean()<.45
            bone.matrix_basis = rotation
            bpy.context.view_layer.update()
    assert np.abs(snapshot()-neutral).max()<1.e-5
    print(rig.name, len(used), 'deform bones,', count, 'weighted vertices')
print('Tsugi: 5 armatures, 60 isolated FK checks, return poses passed')
