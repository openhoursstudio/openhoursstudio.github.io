"""One static panoramic light probe for the web glass shader, rendered in Cycles.
Run in a separate Blender process with the generated Yoi master on disk.
"""

import bpy
import sys
from pathlib import Path
from math import pi

assert bpy.app.background and not bpy.data.filepath
src = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
bpy.ops.wm.open_mainfile(filepath=str(src / "Yoi.blend"))
scene = bpy.context.scene
# Orthographic diffuse receiver at the actual lacquer surface. Hide the
# props from the primary ray only, retaining contact shadows and bounce.
scene.render.engine = "CYCLES"
scene.cycles.use_denoising = True
scene.cycles.samples = 24
scene.cycles.max_bounces = 3
scene.view_settings.view_transform = "AgX"
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 95
scene.render.resolution_x = 1920
scene.render.resolution_y = 352
scene.render.resolution_percentage = 100
scene.camera.location = (0, 0.05, 2.4)
scene.camera.rotation_euler = (0, 0, 0)
scene.camera.data.type = "ORTHO"
scene.camera.data.ortho_scale = 6
slab = bpy.data.objects["Lacquered counter"]
finish = slab.data.materials[0]
receiver = finish.copy()
bsdf = next(n for n in receiver.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
bsdf.inputs["Base Color"].default_value = (0.51, 0.51, 0.51, 1)
bsdf.inputs["Roughness"].default_value = 1
slab.data.materials[0] = receiver
for obj in scene.objects:
    if obj.type == "MESH":
        obj.visible_camera = obj == slab
scene.render.filepath = str(Path(__file__).resolve().parents[1] / "counter-shadow.webp")
bpy.ops.render.render(write_still=True)
slab.data.materials[0] = finish
for obj in scene.objects:
    if obj.type == "MESH":
        obj.visible_camera = True

scene.camera.location = (0.62, -0.226, 1.16)
scene.camera.rotation_euler = (pi / 2, 0, 0)
scene.camera.data.type = "PANO"
scene.camera.data.panorama_type = "EQUIRECTANGULAR"
scene.camera.data.clip_start = 0.008
scene.camera.data.dof.use_dof = False
for o in bpy.data.collections["06 Yokocho vending machine"].objects:
    o.hide_render = True
for o in bpy.data.collections["05 Last order"].objects:
    if o.name.split(".")[0] in (
        "Heavy base",
        "Draft",
        "Foam",
        "Rim",
        "Bottle",
        "Label",
        "Moulding",
        "Foil",
        "Cork mat",
        "Brass edge",
    ):
        o.hide_render = True


# Softboxes seen only in the glass. The door throws cool light back into
# the lens. Narrower warm strips articulate the shoulders and glass foot.
def bank(x, z, y, w, h, color, power):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, -z, y))
    panel = bpy.context.object
    panel.dimensions = (w, 0.03, h)
    m = bpy.data.materials.new("Practical")
    m.use_nodes = True
    shader = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    shader.inputs["Emission Color"].default_value = (*color, 1)
    shader.inputs["Emission Strength"].default_value = power
    panel.data.materials.append(m)


for i in range(5):
    bank(-1.9 + i * 0.33, 3.54, 1.56, 0.23, 1.76, (0.15, 0.66, 1), 2.7)
for x, w in [(1.52, 0.083), (1.72, 0.24), (2.02, 0.04), (-0.52, 0.07)]:
    bank(x, 1.73, 1.7, w, 1.91, (1, 0.68, 0.39), 12)
bank(2.99, 1.07, 1.2, 0.063, 1.81, (1, 0.075, 0.009), 7)
scene.render.resolution_x = 1536
scene.render.resolution_y = 768
scene.render.resolution_percentage = 100
scene.render.engine = "CYCLES"
scene.cycles.samples = 10
scene.cycles.max_bounces = 4
scene.cycles.use_denoising = True
scene.view_settings.view_transform = "AgX"
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 93
scene.render.filepath = str(Path(__file__).resolve().parents[1] / "counter-light.webp")
bpy.ops.render.render(write_still=True)
