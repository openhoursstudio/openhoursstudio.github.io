"""Akari. Two lacquered shoji seen from inside a closed shop at dawn.

blender --background --factory-startup --threads 4 --python-exit-code 1 \
    --python akari-joinery.py -- --output ../akari-joinery.webp
Optional --blend /scratch/Akari.blend stores the entire editable projection set.
All distances are in metres. The split between leaves projects to exactly 50%.
"""
import argparse
import math
from pathlib import Path
import random
import sys

import bpy
from mathutils import Vector, Matrix

parser = argparse.ArgumentParser()
parser.add_argument("--size", type=int, default=1200)
parser.add_argument("--samples", type=int, default=18)
parser.add_argument("--output", required=True)
parser.add_argument("--blend")
args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
assert bpy.app.background and not bpy.data.filepath
bpy.ops.wm.read_factory_settings(use_empty=True)
rng = random.Random(7409)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = args.samples
scene.cycles.use_denoising = True
scene.cycles.denoiser = 'OPENIMAGEDENOISE'
scene.cycles.max_bounces = 1
scene.cycles.sample_clamp_indirect = 2.0
scene.render.resolution_x = scene.render.resolution_y = args.size
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.color_mode = "RGB"
scene.render.image_settings.quality = 77
scene.render.filepath = str(Path(args.output).resolve())
bpy.context.preferences.filepaths.save_version = 0
scene.render.threads_mode = "FIXED"
scene.render.threads = 4
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.world = bpy.data.worlds.new("Unlit room")
scene.world.color = (.008, .012, .023)

def group(name):
    col = bpy.data.collections.new(name)
    scene.collection.children.link(col)
    return col

studio = group("01 Early morning")
garden = group("02 Bamboo outside")
def add(name, data, pos, collection):
    ob = bpy.data.objects.new(name, data)
    ob.location = pos
    collection.objects.link(ob)
    return ob

camera = add("Frontal", bpy.data.cameras.new("Door pair"), (0, 0, 4), studio)
camera.data.type = "ORTHO"
camera.data.ortho_scale = 2
scene.camera = camera

def light(name, pos, color, watts, radius, aim=None):
    data = bpy.data.lights.new(name, "AREA" if aim else "POINT")
    data.color = color
    data.energy = watts
    ob = add(name, data, pos, studio)
    if aim:
        data.size = radius
        ob.rotation_euler = (Vector(aim) - ob.location).to_track_quat("-Z","Y").to_euler()
    else:
        data.shadow_soft_size = radius

def surface(name, base, rough=.42, metal=0):
    mat = bpy.data.materials.new(name)
    if bpy.app.version < (5, 0, 0):
        mat.use_nodes = True
    p = mat.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*base,1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    return mat

def fibre(name, scale, c1, c2, paper=False):
    mat = surface(name, c1, .34)
    tree = mat.node_tree
    def node(typ, x, y):
        n = tree.nodes.new("ShaderNode"+typ)
        n.location = (x,y)
        return n
    geo = node("NewGeometry",-1220,200)
    stretch = node("VectorMath",-1000,200)
    stretch.operation = "MULTIPLY"
    stretch.inputs[1].default_value = scale
    tree.links.new(geo.outputs["Position"],stretch.inputs[0])
    noise = node("TexNoise",-790,200)
    noise.inputs["Scale"].default_value = 1
    noise.inputs["Detail"].default_value = 3.5
    noise.inputs["Roughness"].default_value = .63
    noise.inputs["Distortion"].default_value = .04 if paper else .28
    tree.links.new(stretch.outputs[0], noise.inputs["Vector"])
    mix = node("ValToRGB",-530,230)
    a, b = mix.color_ramp.elements
    a.position, b.position = .25, .75
    a.color, b.color = (*c1,1), (*c2,1)
    tree.links.new(noise.outputs["Fac"],mix.inputs[0])
    p = tree.nodes.get("Principled BSDF")
    if paper:
        tree.nodes.remove(p)
        p = node("BsdfTranslucent",0,200)
        tree.links.new(p.outputs[0],tree.nodes.get("Material Output").inputs["Surface"])
        tree.links.new(mix.outputs[0],p.inputs["Color"])
    else:
        tree.links.new(mix.outputs[0],p.inputs["Base Color"])
        bump = node("Bump",-290,-110)
        bump.inputs["Strength"].default_value = .19
        bump.inputs["Distance"].default_value = .0008
        tree.links.new(noise.outputs["Fac"],bump.inputs["Height"])
        tree.links.new(bump.outputs[0],p.inputs["Normal"])
    return mat

cedar, oak = [fibre(label, scale, (.011,.002,.001),(.115,.046,.017))
              for label,scale in [("Sugi upright",(189,5,85)),("Sugi rail",(5,189,85))]]
paper = fibre("Unbleached washi", (220,305,330), (.23,.115,.08),(.93,.79,.60), True)
gold = surface("Old brass",(.57,.276,.063),.34,.81)
leaf = surface("Bamboo",(.004,.006,.003))
iron = surface("Patinated copper",(.018,.007,.004),.62,.35)

box_verts = [(x,y,z) for z in (-.5,.5) for y in (-.5,.5) for x in (-.5,.5)]
box_faces = [(0,2,3,1),(4,5,7,6),(0,1,5,4),(1,3,7,5),(3,2,6,7),(2,0,4,6)]

def mesh(name, pos, verts, faces, mat, coll, bevel=0):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.materials.append(mat)
    ob = add(name, data, pos, coll)
    if bevel:
        mod = ob.modifiers.new("Roundover","BEVEL")
        mod.width, mod.segments = bevel, 3
        mod.harden_normals = True
    return ob

def beam(name, x, y, z, w, h, d, mat=None, bevel=.0011):
    return mesh(name, (x,y,z), [(a*w, b*h, c*d) for a,b,c in box_verts],
                box_faces, mat or (cedar if h>w else oak), door, bevel)

def pull(x,y):
    # Lathed brass bezel and its dark recessed centre. Rivets at twelve and six.
    rings = [(.034,0),(.034,.003),(.032,.005),(.029,.006),(.027,.005),
             (.025,.005),(.024,.006),(.021,.005),(.019,.001),(.0001,.001)]
    verts,faces=[],[]
    for k,(r,z) in enumerate(rings):
        for i in range(64):
            t = math.tau*i/64
            verts.append((r*math.cos(t),r*math.sin(t),z))
            if k:
                a,b=(k-1)*64+i,(k-1)*64+(i+1)%64
                faces.append((a,b,b+64,a+64))
    cup = mesh("Hikite", (x,y,.042),verts,faces,gold,door)
    cup.data.materials.append(iron)
    for f in cup.data.polygons:
        f.material_index = int(f.index>=7*64)
        f.use_smooth = True
    for s in (-1,1):
        beam("Stud",x,y+s*.028,.048,.0038,.0038,.002,iron,.00095)

for side in [-1,1]:
    door = group("03 West" if side<0 else "04 East")
    x = .5*side
    mesh("Kozo", (x,0,0), [(-.496,-1,0),(.496,-1,0),(.496,1,0),(-.496,1,0)],
         [(0,1,2,3)],paper,door)
    beam("Overlap",.001*side,0,-.013,.018,2.1,.022,iron)
    beam("Rebate",side,0,-.013,.022,2.1,.022,cedar)
    for s in [-1,1]:
        beam("Stile",x+s*.456,0,.020,.082,2.03,.044,bevel=.003)
        beam("Fillet",x+s*.416,0,.020,.009,1.94,.035)
        beam("Rail",x,s*.964,.020,.84,.075,.042,bevel=.002)
        beam("Shoulder",x,s*.918,.012,.84,.016,.028)
        beam("Border",x,s*.822,.012,.84,.014,.026)
        for k in range(-9,10):
            beam("Kumiko",x+k*.0412,s*.869,.007,.004,.088,.012,bevel=.0005)
    for i in range(-2,3):
        beam("Vertical",x+i*.13734,0,.008,.010,1.64,.017)
    for i in range(-4,5):
        beam("Horizontal",x,i*.164,.007,.84,.009,.014)
    pull(side*.045,-.53)

# Displace branch silhouettes to different planes for soft and crisp shadows.
def spray(start, end, thickness, depth, turns):
    points, faces = [], []
    def taper(a, b, w, blade=False):
        delta = b-a
        across = Vector((-delta.y,delta.x)).normalized()
        bow = rng.uniform(-.135,.135)*delta.length
        for i in range(13):
            t = i/12
            j = len(points)
            m = a+delta*t + across*bow*math.sin(math.pi*t)
            size = w*(math.sin(math.pi*t**.75)**.75 if blade else 1-.64*t)
            for s in (-1,1):
                q = m+s*size*across
                points.append((*q,0))
            if i:
                faces.append((j-2,j,j+1,j-1))
    a,b = Vector(start), Vector(end)
    tangent = (b-a).normalized()
    for i in range(turns):
        d = (b-a).length/(turns-i)
        foot = a+tangent*d
        taper(a,foot,thickness)
        for side in (-1,1):
            t = tangent.copy()
            t.rotate(Matrix.Rotation(side*rng.uniform(.36,1.3),2))
            tip = foot + t*rng.uniform(.125,.26)
            taper(foot,tip,thickness*.42)
            for k in range(6):
                root = tip.lerp(foot,rng.uniform(0,.64))
                v = t.copy()
                v.rotate(Matrix.Rotation(rng.uniform(-1.25,1.25),2))
                v.y -= .44
                taper(root,root+v.normalized()*rng.uniform(.09,.24),
                      rng.uniform(.008,.020),True)
        a = foot
        tangent = (b-a).normalized()
        thickness *= .78
    mesh("Bamboo sprays", (0,0,-depth),points,faces,leaf,garden)

spray((-1.21,.86),(-.39,.52),.019,.098,4)
spray((-.99,.62),(-.65,.33),.010,.061,2)
spray((-.91,1.05),(-.36,.91),.015,.15,3)
spray((1.11,-.66),(.45,.02),.013,.071,4)
spray((1.02,-.48),(.82,.43),.014,.104,3)
spray((.92,-.94),(.31,-.47),.017,.122,4)
spray((-.18,-1.17),(-.83,-.63),.025,.057,4)
spray((-.74,-1.23),(-.91,.12),.026,.255,5)
spray((.13,1.23),(.88,.52),.024,.143,4)
light("Garden left",(-.73,.41,-.49),(1,.32,.07),20,.055)
light("Garden right",(.85,-.20,-.47),(1,.275,.055),18,.035)
light("Wall bounce",(.18,.58,-1.98),(1,.38,.16),7,.8)
light("Reflected sun",(-.14,.28,2.1),(1,.68,.39),7,1.49,(0,0,0))
light("Amber",(-1.38,.75,.30),(1,.54,.24),29,1.2,(0,0,0))
light("Sky",(1.52,1.15,.85),(.59,.72,1),19,1.05,(0,0,0))
light("Counter",(.52,-1.26,.72),(1,.42,.18),21,1.2,(0,0,0))
if args.blend:
    bpy.ops.wm.save_as_mainfile(filepath=str(Path(args.blend).resolve()))
bpy.ops.render.render(write_still=True)
print("Wrote",scene.render.filepath)
