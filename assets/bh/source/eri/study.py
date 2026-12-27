"""Blender-only clearance study for Eri.blend. Keep WebGL as the motion authority.

Load the authored file, key separate pitch and yaw loads, measure the actual
deformed vertices, then save an editable QA copy beside the original. This
rig deliberately excludes facial expressions, breathing and glottal motion.
"""
import math
from pathlib import Path

import bpy
import numpy as np
from mathutils import Quaternion


def ease(a,b,x):
    t = min(1., max(0.,(x-a)/(b-a)))
    return t*t*(3.-2.*t)


def rig(obj, head):
    # All studies use the head frame with the seated scale undone.
    controls = bpy.data.armatures.new(obj.name + " neck study")
    arm = bpy.data.objects.new(obj.name + " study controls", controls)
    bpy.context.scene.collection.objects.link(arm)
    arm.location = obj.location
    bpy.context.view_layer.objects.active = arm
    arm.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    prev = None
    marks = [(0.,-.052,1.291), (0.,-.058,1.349), (0.,-.088,1.466), (0.,-.099,1.615)]
    names = ("chest","neck","head")
    for i, name in enumerate(names):
        bone = controls.edit_bones.new(name)
        bone.head, bone.tail = marks[i:i+2]
        if prev is not None:
            bone.parent = prev
            bone.use_connect = True
        prev = bone
    bpy.ops.object.mode_set(mode='OBJECT')
    controls.display_type = 'STICK'
    arm.hide_render = True
    arm.show_in_front = False
    arm.select_set(False)
    groups = [obj.vertex_groups.new(name=n) for n in names]
    throat = obj.vertex_groups["Load - neck"]
    pins = obj.vertex_groups["Anchors"]
    selected = []
    for v in obj.data.vertices:
        ids = [g.group for g in v.groups]
        z = v.co.z
        if throat.index in ids or pins.index in ids:
            h = ease(1.349,1.40,z)
            top = ease(1.394,1.46,z)
            weights = (1.-h,h-top,top)
            if throat.index in ids:
                selected.append(v.index)
        elif z > 1.36 and abs(v.co.x) < .15:
            # Hair and jaw follow the head. Reference tissue, utensils
            # and clothing do not require a separate animated joint.
            weights = (0.,0.,1.) if head[v.index] else (1.,0.,0.)
        else:
            weights = (1.,0.,0.)
        for group, w in zip(groups,weights):
            if w > 0.:
                group.add([v.index],w,'REPLACE')
    mod = obj.modifiers.new("Cervical load test",'ARMATURE')
    mod.object = arm
    mod.use_deform_preserve_volume = True
    for frame, (_, yaw, pitch) in poses.items():
        for name, ratio in (("neck",.38),("head",.62)):
            b = arm.pose.bones[name]
            b.rotation_mode = 'QUATERNION'
            local = b.bone.matrix_local.to_quaternion()
            rot = Quaternion((0,0,1),ratio*yaw) @ Quaternion((1,0,0),ratio*pitch)
            b.rotation_quaternion = local.inverted() @ rot @ local
            b.keyframe_insert(data_path="rotation_quaternion",frame=frame)
    return np.array(selected).reshape(7,20)


def measure(obj, rings):
    def measure_at(frame):
        bpy.context.scene.frame_set(frame)
        evaluated = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
        mesh = evaluated.to_mesh()
        array = np.empty((len(mesh.vertices),3),dtype='f')
        mesh.vertices.foreach_get("co",array.ravel())
        evaluated.to_mesh_clear()
        p = array[rings]
        # Distances across matched vertices in the free section.
        return np.linalg.norm(p[:,:10] - p[:,10:], axis=-1)
    reference = measure_at(1)
    error = max(float(np.max(np.abs(measure_at(t)/reference-1))) for t in poses)
    print(obj.name, "maximum diametral strain", round(100*error,2),"%")
    assert math.isfinite(error) and error < .1


poses = {1:("Rest",0.,0.), 21:("Bow",0.,.39), 41:("Return",0.,0.),
         61:("Left",.81,.06), 81:("Right",-.81,.06), 101:("Rest",0.,0.)}
scene = bpy.context.scene
scene.frame_start, scene.frame_end = 1,101
for frame,(name,*_) in poses.items():
    scene.timeline_markers.new(name,frame=frame)
for obj in list(scene.objects):
    head = np.zeros(len(obj.data.vertices),dtype=bool)
    for polygon in obj.data.polygons:
        if polygon.material_index in (1,3):
            head[list(polygon.vertices)] = True
    rings = rig(obj, head)
    measure(obj, rings)
scene.frame_set(1)
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == "VIEW_3D":
            view = area.spaces.active
            view.shading.color_type = "MATERIAL"
            view.overlay.show_overlays = False
            view.region_3d.view_rotation = Quaternion((1,0,0),math.pi/2.)
            view.region_3d.view_distance = 1.83
            view.region_3d.view_location = (0.,-.09,1.36)
            view.region_3d.view_perspective = 'ORTHO'
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(Path(bpy.data.filepath).with_name("Eri-study.blend")), compress=True)
