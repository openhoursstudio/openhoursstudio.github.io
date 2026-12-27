"""Register a self-contained glTF 2.0 character without baking its animation.

blender --factory-startup -b -t 3 --python-exit-code 1 -P inspect_cast.py -- person.glb OUT
"""
import argparse
import hashlib
import json
import math
import struct
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector


def inspect_container(src):
    size = src.stat().st_size
    with src.open('rb') as f:
        magic, version, total, length, kind = struct.unpack('<4sIII4s', f.read(20))
        if (magic, version, total, kind) != (b'glTF', 2, size, b'JSON') or length > size-20:
            raise ValueError('Expected a complete binary glTF 2.0 file')
        data = json.loads(f.read(length))
    for part in data.get('images', []) + data.get('buffers', []):
        if 'uri' in part and not part['uri'].startswith('data:'):
            raise ValueError('Use a self-contained GLB with embedded textures and buffers')
    return {
        'file': src.name,
        'bytes': size,
        'sha256': hashlib.sha256(src.read_bytes()).hexdigest(),
        'skin_joint_counts': [len(s['joints']) for s in data.get('skins', [])],
        'animation_channel_counts': [len(a['channels']) for a in data.get('animations', [])],
        'images': [i.get('mimeType') for i in data.get('images', [])],
        'materials': [{
            'name': m.get('name', ''),
            'textures': [k for k in ('baseColorTexture', 'normalTexture',
                                    'metallicRoughnessTexture', 'occlusionTexture', 'emissiveTexture')
                         if k in m or k in m.get('pbrMetallicRoughness', {})],
        } for m in data.get('materials', [])],
    }


def vertices(obj):
    co = np.empty((len(obj.data.vertices), 3), dtype=np.float32)
    obj.data.vertices.foreach_get('co', co.ravel())
    matrix = np.array(obj.matrix_world)
    return co @ matrix[:3, :3].T + matrix[:3, 3]


def cloud(meshes):
    bpy.context.view_layer.update()
    deps = bpy.context.evaluated_depsgraph_get()
    xyz = np.concatenate([vertices(obj.evaluated_get(deps)) for obj in meshes])
    if not xyz.size or not np.isfinite(xyz).all() or np.ptp(xyz[:, 2]) < 1e-5:
        raise ValueError('Missing or non-finite character geometry')
    return xyz


def audit(obj):
    mesh = obj.data
    xyz = vertices(obj)
    mesh.calc_loop_triangles()
    faces = np.empty((len(mesh.loop_triangles), 3), dtype=np.int32)
    mesh.loop_triangles.foreach_get('vertices', faces.ravel())
    tri = xyz[faces]
    area = np.cross(tri[:, 1]-tri[:, 0], tri[:, 2]-tri[:, 0])
    # Count geometric seams independent of glTF UV splits. Never weld actual data.
    weld = np.unique(np.rint(xyz * 1e6).astype('int64'), axis=0, return_inverse=True)[1].ravel()
    f = weld[faces]
    edges = np.stack((f, np.roll(f, 1, axis=1)), axis=2).reshape(-1, 2)
    lo, hi = np.sort(edges, axis=1).T
    _, groups, mult = np.unique(lo.astype('int64')*len(xyz)+hi, return_inverse=True, return_counts=True)
    orientation = np.bincount(groups.ravel(), weights=np.sign(edges[:, 0]-edges[:, 1]))
    report = {
        'object': obj.name, 'vertices': len(xyz), 'triangles': len(faces),
        'zero_area': int(np.count_nonzero(np.linalg.norm(area, axis=1) < 1e-12)),
        'boundary_edges': int(np.count_nonzero(mult == 1)),
        'over_two_faces': int(np.count_nonzero(mult > 2)),
        'winding_disagreements': int(np.count_nonzero((mult == 2) & (orientation != 0))),
        'uv_layers': len(mesh.uv_layers),
        'shape_keys': len(mesh.shape_keys.key_blocks) if mesh.shape_keys else 0,
        'materials': [m.name if m else None for m in mesh.materials],
    }
    if mesh.uv_layers.active:
        uv = np.empty((len(mesh.loops), 2), dtype=np.float32)
        mesh.uv_layers.active.uv.foreach_get('vector', uv.ravel())
        loops = np.empty_like(faces)
        mesh.loop_triangles.foreach_get('loops', loops.ravel())
        corners = uv[loops]
        u, v = corners[:, 1]-corners[:, 0], corners[:, 2]-corners[:, 0]
        report['zero_uv_area'] = int(np.count_nonzero(abs(u[:, 0]*v[:, 1]-u[:, 1]*v[:, 0]) < 1e-13))
    rig = obj.find_armature()
    if rig:
        deform = {vg.index for vg in obj.vertex_groups
                  if vg.name in rig.data.bones and rig.data.bones[vg.name].use_deform}
        weights = [sum(g.group in deform and g.weight > 0 for g in v.groups) for v in mesh.vertices]
        report.update(unweighted=weights.count(0), peak_influences=max(weights, default=0))
    return report


def register(objects, meshes, rigs, height, yaw):
    scene = bpy.context.scene
    root = bpy.data.objects.new('CAST-registration', None)
    scene.collection.objects.link(root)
    root.empty_display_size = .08
    # Keep every root node in its original local space. The registration
    # transform sits outside the armatures, inverse bind matrices and actions.
    for obj in objects:
        if obj.parent is None:
            obj.parent = root
    root.rotation_euler.z = math.radians(yaw)
    for rig in rigs:
        rig.data.pose_position = 'REST'
    xyz = cloud(meshes)
    scale = height / np.ptp(xyz[:, 2])
    root.scale = (scale,)*3
    low, high = xyz.min(axis=0), xyz.max(axis=0)
    root.location = -scale * np.array([*(.5*(low+high))[:2], low[2]])
    xyz = cloud(meshes)
    dims = np.ptp(xyz, axis=0)
    if abs(dims[2]-height) > .0001 or abs(xyz[:, 2].min()) > .0001:
        raise ValueError('Cannot place the character on the floor')
    for rig in rigs:
        rig.data.pose_position = 'POSE'
    return dims.tolist()


def place(scene, data, location, aim):
    obj = bpy.data.objects.new(data.name, data)
    scene.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = (Vector(aim)-obj.location).to_track_quat('-Z', 'Y').to_euler()
    return obj


def studio(scene, xyz, h):
    scene.world = bpy.data.worlds.new('Morning')
    scene.world.color = (.18, .19, .23)
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.max_bounces = 3
    scene.cycles.use_denoising = True
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'
    # A continuous sweep avoids a hard horizon crossing shoulders as
    # the camera changes sides. The neutral ground receives real shadows.
    arc = np.linspace(0, math.pi*.5, 14)
    profile = [(6+1.6*math.sin(t), 1.6*(1-math.cos(t))) for t in arc]+[(7.6, 8.)]
    segments = 72
    points = [(r*math.cos(a), r*math.sin(a), z) for r, z in profile
              for a in np.arange(segments)*(math.tau/segments)]
    faces = [tuple(range(segments))]
    for row in range(len(profile)-1):
        for i in range(segments):
            a, b = segments*row+i, segments*row+(i+1)%segments
            faces.append((a, a+segments, b+segments, b))
    sweep = bpy.data.meshes.new('Studio ground')
    sweep.from_pydata(points, [], faces)
    for poly in sweep.polygons:
        poly.use_smooth = True
    floor = bpy.data.objects.new('Studio ground', sweep)
    scene.collection.objects.link(floor)
    floor.location.z = xyz[:, 2].min()-.0001
    material = bpy.data.materials.new('Charcoal')
    if not material.node_tree:
        material.use_nodes = True
    shader = material.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (.14, .12, .10, 1)
    shader.inputs['Emission Color'].default_value = (.021, .017, .015, 1)
    shader.inputs['Emission Strength'].default_value = .7
    shader.inputs['Roughness'].default_value = .83
    floor.data.materials.append(material)
    # Match the practical on the barista's right in frame and the cool
    # street window on the left. Keep the three-quarter side readable.
    for name, pos, size, watts, color in [
        ('key', (1.35, -1.65, 2.56), 1.65, 178, (1., .744, .546)),
        ('fill', (-1.4, -1.3, 1.55), 2.25, 50, (.47, .68, 1.)),
        ('rim', (.9, .92, 1.94), .88, 59, (1., .62, .33)),
    ]:
        light = bpy.data.lights.new('LGT-'+name, 'AREA')
        light.energy, light.color, light.size = watts, color, size
        place(scene, light, pos, (0, 0, .74*h))
    centre = (xyz.max(axis=0)+xyz.min(axis=0))*.5
    crown = xyz[xyz[:, 2] > xyz[:, 2].max()-.14*h]
    head = np.median(crown, axis=0)
    head[2] = xyz[:, 2].max()-.108*h
    for name, angle in [('front', 0), ('quarter', 39), ('back', 180), ('head', -17)]:
        lens = bpy.data.cameras.new('CAM-'+name)
        tight = name == 'head'
        target = head if tight else centre
        theta = math.radians(angle)
        depth = 1.42 if tight else 5.9
        origin = target + np.array([math.sin(theta)*depth, -math.cos(theta)*depth, .03 if tight else .12])
        lens.sensor_fit = 'VERTICAL'
        lens.sensor_height = 24
        across = xyz[:, 0]*math.cos(theta) + xyz[:, 1]*math.sin(theta)
        field = .259*h if tight else max(h, np.ptp(across)*1.5, np.ptp(xyz[:, 2]))*1.14
        lens.lens = 24*depth/field
        yield name, place(scene, lens, origin, target)


def main(args):
    out = args.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    record = {'source': inspect_container(args.src)}
    bpy.ops.wm.read_factory_settings(use_empty=True)
    result = bpy.ops.import_scene.gltf(filepath=str(args.src.resolve()))
    if 'FINISHED' not in result:
        raise ValueError('GLB import failed')
    scene = bpy.context.scene
    objects = list(scene.objects)
    rigs = [o for o in objects if o.type == 'ARMATURE']
    # Blender's glTF importer creates an invisible 2 m icosphere to draw
    # joint controls. It must not influence the scale, bounds or mesh QA.
    helpers = {bone.custom_shape for rig in rigs for bone in rig.pose.bones}
    objects = [o for o in objects if o not in helpers]
    meshes = [o for o in objects if o.type == 'MESH' and not o.hide_render]
    if not meshes:
        raise ValueError('No character mesh found')
    for o in objects:
        if o.type in ('LIGHT', 'CAMERA'):
            o.hide_render = True
    actions = list(bpy.data.actions)
    for act in actions:
        act.use_fake_user = True
    if actions:
        scene.frame_start = math.floor(min(act.frame_range[0] for act in actions))
        scene.frame_end = math.ceil(max(act.frame_range[1] for act in actions))
    frame = args.frame if args.frame is not None else scene.frame_start
    scene.frame_set(frame)
    record['rest_extent_m'] = register(objects, meshes, rigs, args.height, args.yaw)
    record['armatures'] = {o.name: len(o.data.bones) for o in rigs}
    record['actions'] = {a.name: list(a.frame_range) for a in actions}
    record['meshes'] = [audit(o) for o in meshes]
    record['shader_inputs'] = {
        m.name: [socket.name for node in m.node_tree.nodes if node.type == 'BSDF_PRINCIPLED'
                 for socket in node.inputs if socket.is_linked]
        for m in bpy.data.materials if m.node_tree
    }
    record['images'] = [{
        'name': i.name, 'size': list(i.size), 'colour_space': i.colorspace_settings.name,
        'packed': bool(i.packed_file),
    } for i in bpy.data.images if i.type == 'IMAGE']
    if any(not min(i['size']) for i in record['images']):
        raise ValueError('Missing material image')
    if record['source']['skin_joint_counts'] and not rigs:
        raise ValueError('Lost skeleton at glTF import')
    if record['source']['animation_channel_counts'] and not actions:
        raise ValueError('Lost animation at glTF import')
    xyz = cloud(meshes)
    scene.render.resolution_x = args.width
    scene.render.resolution_y = round(args.width*1.5)
    views = dict(studio(scene, xyz, args.height))
    scene.cycles.samples = args.samples
    scene.camera = views['quarter']
    record['proof_frame'] = frame
    record['yaw_degrees'] = args.yaw
    record['version'] = bpy.app.version_string
    record['character_meshes'] = [o.name for o in meshes]
    (out/'report.json').write_text(json.dumps(record, indent=2, allow_nan=False), encoding='utf8')
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'Cast.blend'), compress=True)
    if args.render:
        for name, camera in views.items():
            scene.camera = camera
            scene.render.filepath = str(out/(name+'.png'))
            bpy.ops.render.render(write_still=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('src', type=Path)
    parser.add_argument('out', type=Path)
    parser.add_argument('--height', type=float, default=1.62)
    parser.add_argument('--yaw', type=float, default=0)
    parser.add_argument('--frame', type=int)
    parser.add_argument('--width', type=int, default=384)
    parser.add_argument('--samples', type=int, default=8)
    parser.add_argument('--render', action='store_true')
    main(parser.parse_args(sys.argv[sys.argv.index('--')+1:]))
