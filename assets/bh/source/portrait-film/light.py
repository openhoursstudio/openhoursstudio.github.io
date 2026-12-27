"""Batch Cycles diffuse and bounce plates. See README.md for CLI arguments."""
import sys
import time
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector


def aim(obj, point):
    obj.rotation_euler = (Vector(point) - obj.location).to_track_quat('-Z', 'Y').to_euler()


def lamp(name, pos, size, power, colour, aim_at=(0., -.033, -.003)):
    data = bpy.data.lights.new(name, 'AREA')
    data.color = colour
    data.shape = 'RECTANGLE'
    data.size, data.size_y = size
    data.energy = power
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = pos
    aim(obj, aim_at)


def rig(role):
    # Keep shading broad so the field stays useful over a moving head.
    # The window and practical spots remain directional in the live pass.
    flip, gain = {'0042': (-1, 1.32), '0040': (1, .83), '0023': (-1, .87),
                  '0015': (-1, .85), '0028': (1, .81)}[role]
    lamp('Silk above the bar', (flip*.45, -.49, .35), (.44, .68), 7.7*gain, (1., .822, .706))
    lamp('Window through rain', (-flip*.61, -.19, .12), (.42, .97), 2.55*gain, (.42, .69, 1.))
    lamp('Rear lantern', (-flip*.27, .27, .36), (.18, .61), 5.2*gain, (1., .54, .25))
    lamp('Eyes and lower bounce', (.02, -.57, -.06), (.68, .47), .78*gain, (.95, .89, .81))
    # Bounce from a warm wood counter, below the cropped collar and
    # outside the camera gate. This is a reflector, not a second key.
    bpy.ops.mesh.primitive_plane_add(size=.91, location=(0., -.25, -.215))
    table = bpy.context.object
    table.name = 'Counter return'
    mat = bpy.data.materials.new('Honey cedar')
    mat.diffuse_color = (.354, .187, .094, 1.)
    table.data.materials.append(mat)
    bpy.ops.object.camera_add(location=(-.123*flip, -.89, .016))
    cam = bpy.context.object
    aim(cam, (0., -.015, -.01))
    cam.data.lens = 137
    cam.data.clip_start = .025
    bpy.context.scene.camera = cam


def registered(role, source, study):
    with np.load(study / (role + '.npz')) as grid:
        xyz, uv = grid['xyz'], grid['uv']
    h, w = uv.shape[:2]
    i = np.arange(h*w).reshape(h, w)[:-1, :-1].ravel()
    faces = np.stack((i, i+w, i+w+1, i+1), 1)
    mesh = bpy.data.meshes.new('Registered HSRD ' + role)
    mesh.from_pydata(xyz.reshape(-1, 3).tolist(), [], faces.tolist())
    mesh.update()
    mesh.polygons.foreach_set('use_smooth', np.ones(len(faces), dtype=bool))
    layer = mesh.uv_layers.new(name='House map')
    layer.data.foreach_set('uv', uv.reshape(-1, 2)[faces.ravel()].ravel())
    head = bpy.data.objects.new('HSRD ' + role, mesh)
    bpy.context.collection.objects.link(head)
    head['attribution'] = 'Digital Reality Lab, HSRD-100, CC BY 4.0, 2025. Beyond Hours registered study.'
    mat = bpy.data.materials.new('Portrait ' + role)
    mat.use_nodes = True
    mesh.materials.append(mat)
    tree = mat.node_tree
    tree.nodes.clear()
    colour = tree.nodes.new('ShaderNodeTexImage')
    colour.label = 'Registered scan / sRGB'
    colour.image = bpy.data.images.load(str(source / (role+'.png')))
    colour.image.pack()
    colour.location = (-500, 60)
    surface = tree.nodes.new('ShaderNodeBsdfDiffuse')
    surface.inputs['Roughness'].default_value = .29
    surface.location = (-100, 100)
    result = tree.nodes.new('ShaderNodeOutputMaterial')
    result.location = (170, 100)
    tree.links.new(colour.outputs['Color'], surface.inputs['Color'])
    tree.links.new(surface.outputs[0], result.inputs['Surface'])
    return head


def bake(role, source, study, samples, proof):
    begin = time.monotonic()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    prefs = bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type = 'OPTIX'
    prefs.refresh_devices()
    for d in prefs.devices:
        d.use = d.type == 'OPTIX'
    sc.cycles.device = 'GPU' if any(d.use for d in prefs.devices) else 'CPU'
    sc.cycles.samples = samples
    sc.cycles.use_adaptive_sampling = False
    sc.cycles.max_bounces = 4
    sc.cycles.diffuse_bounces = 3
    sc.cycles.seed = 741
    sc.world = bpy.data.worlds.new('Evening wall')
    sc.world.use_nodes = True
    bg = sc.world.node_tree.nodes.get('Background')
    bg.inputs['Color'].default_value = (.59, .71, .91, 1.)
    bg.inputs['Strength'].default_value = .093
    rig(role)
    head = registered(role, source, study)
    bpy.ops.object.select_all(action='DESELECT')
    head.select_set(True)
    bpy.context.view_layer.objects.active = head
    tree = head.active_material.node_tree
    target = tree.nodes.new('ShaderNodeTexImage')
    target.location = (-495, -280)
    target.label = 'Cycles diffuse and bounce / linear'
    dest = bpy.data.images.new(role + ' diffuse', width=1152, height=768, float_buffer=True)
    dest.colorspace_settings.name = 'Non-Color'
    target.image = dest
    tree.nodes.active = target
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT', 'COLOR'},
                        use_clear=True, margin=8, margin_type='EXTEND')
    rgba = np.empty(1152*768*4, np.float32)
    dest.pixels.foreach_get(rgba)
    rgb = rgba.reshape(768, 1152, 4)[::-1, :, :3]
    print(role, 'seconds', round(time.monotonic()-begin, 2), 'mean', rgb.mean(axis=(0, 1)),
          'quantiles', np.quantile(rgb, [.01, .5, .99]), flush=True)
    if not np.isfinite(rgb).all() or rgb.max() < .045:
        raise ValueError('Blank or invalid Cycles plate')
    np.save(study / (role+'-light.npy'), rgb)
    if proof:
        dest.pack()
        sc.render.resolution_x = sc.render.resolution_y = 840
        sc.render.resolution_percentage = 100
        sc.view_settings.view_transform = 'AgX'
        sc.render.filepath = str(study / (role+'-camera.png'))
        sc.render.image_settings.file_format = 'PNG'
        bpy.context.preferences.filepaths.save_version = 0
        bpy.ops.wm.save_as_mainfile(filepath=str(study / (role+'.blend')), compress=True)
        bpy.ops.render.render(write_still=True)


if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--')+1:]
    source, out = map(Path, argv[:2])
    for role in argv[4:]:
        bake(role, source, out, int(argv[2]), argv[3] == 'proof')
