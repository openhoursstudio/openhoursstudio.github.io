"""Compact HM08 color lookup. Use the vertex RGB slot only on UV-mapped
skin. The ambient occlusion byte, skeletal weights and strides stay intact.
Optional local face-only maps are packed in the editable Blender studies.
"""
from pathlib import Path
from os import environ
import bpy


def encoded(obj):
    if not obj.get("portrait_uv"):
        return None
    g = obj.data
    uv = g.uv_layers.active.data
    samples = [None] * len(g.vertices)
    for loop in g.loops:
        u, v = uv[loop.index].uv
        x = max(0, min(4095, round(((u - .6875) * 3.2) * 4095)))
        y = max(0, min(4095, round(((.65625 - v) / .34375) * 4095)))
        samples[loop.vertex_index] = bytes((x >> 4, y >> 4, (x & 15) * 16 + (y & 15)))
    assert all(samples), 'Every portrait vertex needs a UV'
    if environ.get("BH_PORTRAIT_SOURCE"):
        _surface(obj, Path(environ["BH_PORTRAIT_SOURCE"]))
    return samples


def _surface(obj, path):
    role = obj.users_collection[0].name.split(".")[0]
    name = {"Kei":"middleage_asian_male", "Nao":"young_asian_female",
            "Master":"old_asian_male", "Barista":"middleage_asian_female",
            "Bartender":"young_asian_male"}.get(role, "young_asian_female")
    plate = bpy.data.images.load(str(path / (name + "-face.png")), check_existing=True)
    plate.pack()
    mat = bpy.data.materials.new("Portrait " + role)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    bsdf = nodes.get('Principled BSDF')
    bsdf.inputs['Roughness'].default_value = .48
    bsdf.inputs['Subsurface Weight'].default_value = .105
    bsdf.inputs['Subsurface Scale'].default_value = .0017
    uv = nodes.new('ShaderNodeTexCoord')
    uv.location = (-1010,140)
    transform = nodes.new('ShaderNodeMapping')
    transform.location = (-800,140)
    transform.inputs['Scale'].default_value = (3.2,1/.34375,1)
    transform.inputs['Location'].default_value = (-.6875*3.2,-.3125/.34375,0)
    ink = nodes.new('ShaderNodeTexImage')
    ink.location = (-550,140)
    ink.image = plate
    ink.extension = 'EXTEND'
    links.new(uv.outputs['UV'], transform.inputs['Vector'])
    links.new(transform.outputs['Vector'], ink.inputs['Vector'])
    links.new(ink.outputs['Color'], bsdf.inputs['Base Color'])
    obj.data.materials[0] = mat
