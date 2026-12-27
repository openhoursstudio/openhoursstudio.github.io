"""Verify the reopened private Cast.blend and sample the active take."""
import json
from pathlib import Path

import bpy
import numpy as np


root = Path(bpy.data.filepath).parent
record = json.loads((root/'report.json').read_text(encoding='utf8'))
scene = bpy.context.scene
meshes = [scene.objects[name] for name in record['character_meshes']]
rigs = [scene.objects[name] for name in record['armatures']]
for rig in rigs:
    assert len(rig.data.bones) == record['armatures'][rig.name]
for name, span in record['actions'].items():
    assert list(bpy.data.actions[name].frame_range) == span
for src in record['images']:
    image = bpy.data.images[src['name']]
    assert image.packed_file and list(image.size) == src['size'], image.name
    assert image.colorspace_settings.name == src['colour_space']
for item in record['meshes']:
    data = scene.objects[item['object']].data
    assert len(data.vertices) == item['vertices'] and len(data.loop_triangles) == item['triangles']
    assert [m.name if m else None for m in data.materials] == item['materials']


def cloud():
    bpy.context.view_layer.update()
    deps = bpy.context.evaluated_depsgraph_get()
    positions = []
    for obj in meshes:
        mesh = obj.evaluated_get(deps)
        matrix = np.array(mesh.matrix_world)
        co = np.empty((len(mesh.data.vertices), 3), dtype=np.float32)
        mesh.data.vertices.foreach_get('co', co.ravel())
        positions.append(co @ matrix[:3, :3].T + matrix[:3, 3])
    return np.concatenate(positions)


for obj in rigs:
    obj.data.pose_position = 'REST'
rest = cloud()
assert np.allclose(np.ptp(rest, axis=0), record['rest_extent_m'], atol=1e-4)
assert abs(rest[:, 2].min()) < .0001
print('Rest bounds, materials, texture packing, skeleton and action inventory matched')
for obj in rigs:
    obj.data.pose_position = 'POSE'
if record['actions']:
    frames = np.unique(np.linspace(scene.frame_start, scene.frame_end, 9).astype('int32'))
    motion = []
    for f in frames:
        scene.frame_set(int(f))
        xyz = cloud()
        assert xyz.shape == rest.shape and np.isfinite(xyz).all()
        if not motion:
            first = xyz
        motion.append({
            'frame': int(f),
            'peak_delta_m': float(np.linalg.norm(xyz-first, axis=1).max()),
            'lowest_vertex_m': float(xyz[:, 2].min()),
        })
    (root/'active-take.json').write_text(json.dumps(motion, indent=2), encoding='utf8')
    peak = max(row['peak_delta_m'] for row in motion)
    print(f'Active take | {len(frames)} samples | peak change {peak:.5f} m')
    if peak < 1e-5:
        print('No visible motion in sampled active take, review clip assignments.')
else:
    print('No embedded animation clip.')
