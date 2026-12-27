"""Tsubame drip kettle. The actuator's origin is the centre of its outlet.

The swept tube, rolled rim, interior and lathed body are geometry, not
camera-facing cards. All dimensions use the cup's inner radius as one unit.
"""
from math import cos, sin, pi
import bpy
from mathutils import Vector, Matrix


def _finish(name, color, roughness, metal=1., hammer=False, wood=False, satin=False):
    m = bpy.data.materials.new(name)
    if bpy.app.version < (5, 0, 0):
        m.use_nodes = True
    nodes = m.node_tree.nodes
    wire = m.node_tree.links.new
    shader = nodes.get("Principled BSDF")
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Roughness"].default_value = roughness
    if not (hammer or wood or satin):
        return m
    uv = nodes.new("ShaderNodeTexCoord")
    uv.location = (-1050, 150)
    pos = uv.outputs["Object"]
    if wood:
        v = nodes.new("ShaderNodeVectorMath")
        v.operation = "MULTIPLY"
        v.location = (-930, 160)
        v.inputs[1].default_value = (4, 4, .45)
        wire(pos, v.inputs[0])
        pos = v.outputs[0]
    stain = nodes.new("ShaderNodeTexNoise")
    stain.location = (-735, 245)
    stain.inputs["Scale"].default_value = 5.4 if wood else (24. if satin else 6.8)
    stain.inputs["Detail"].default_value = 4.
    stain.inputs["Roughness"].default_value = .59
    wire(pos, stain.inputs["Vector"])
    hue = nodes.new("ShaderNodeValToRGB")
    hue.location = (-450, 340)
    hue.color_ramp.elements[0].position = .24
    hue.color_ramp.elements[0].color = (.012, .004, .002, 1) if wood else ((.70, .247, .092, 1) if satin else (.48, .135, .056, 1))
    hue.color_ramp.elements[1].position = .72
    hue.color_ramp.elements[1].color = (*color, 1)
    wire(stain.outputs[0], hue.inputs[0])
    wire(hue.outputs[0], shader.inputs["Base Color"])
    wear = nodes.new("ShaderNodeMath")
    wear.operation = "MULTIPLY_ADD"
    wear.location = (-425, 78)
    wear.inputs[1].default_value = -.24 if satin else -.17
    wear.inputs[2].default_value = roughness + (.12 if satin else .085)
    wire(stain.outputs[0], wear.inputs[0])
    wire(wear.outputs[0], shader.inputs["Roughness"])
    if hammer:
        dimples = nodes.new("ShaderNodeTexVoronoi")
        dimples.feature = "SMOOTH_F1"
        dimples.location = (-722, -165)
        dimples.inputs["Smoothness"].default_value = .42
        dimples.inputs["Scale"].default_value = 9.5
        wire(pos, dimples.inputs["Vector"])
        bump = nodes.new("ShaderNodeBump")
        bump.location = (-370, -152)
        bump.inputs["Strength"].default_value = .42
        bump.inputs["Distance"].default_value = .010
        wire(dimples.outputs["Distance"], bump.inputs["Height"])
        wire(bump.outputs["Normal"], shader.inputs["Normal"])
    return m


def _surface(name, rings, mat, root, dark=None, boundary=0):
    width = len(rings[0])
    verts = [point for ring in rings for point in ring]
    faces = []
    for row in range(len(rings)-1):
        for col in range(width):
            p = row*width+col
            q = row*width+(col+1)%width
            faces.append((p, q, q+width, p+width))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.materials.append(mat)
    if dark:
        mesh.materials.append(dark)
    for f in mesh.polygons:
        f.use_smooth = True
        if dark and f.index >= boundary*width:
            f.material_index = 1
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.parent = root
    return obj


def _arc(points, steps):
    a, b, c, d = map(Vector, points)
    for j in range(steps):
        t = j/steps
        u = 1-t
        yield a*u**3 + b*(3*t*u*u) + c*(3*t*t*u) + d*t**3


def _tube(name, path, mat, root, sides=48, bore=None):
    """Sweep (x,z,r) in the vertical plane, keeping the ring upright."""
    rings = []
    for k, (x, z, r) in enumerate(path):
        start, end = path[max(0,k-1)], path[min(len(path)-1,k+1)]
        dx, dz = end[0]-start[0], end[1]-start[1]
        l = (dx*dx+dz*dz)**.5
        dx, dz = dx/l, dz/l
        rings.append([(x-r*dz*sin(i*2*pi/sides), r*cos(i*2*pi/sides),
                       z+r*dx*sin(i*2*pi/sides)) for i in range(sides)])
    if bore:
        # Drawn barrel rolls around a thin lip and turns into the dark
        # inner sleeve. The 0.043 clear opening accepts the moving stream.
        for along, r in [(-.014,.060),(-.009,.061),(-.005,.0608),
                         (-.0015,.058),(0.,.053),(-.0008,.047),
                         (-.003,.044),(-.007,.043),(-.016,.043),
                         (-.044,.045),(-.137,.044),(-.175,.001)]:
            rings.append([(x+dx*along-r*dz*sin(i*2*pi/sides), r*cos(i*2*pi/sides),
                           z+dz*along+r*dx*sin(i*2*pi/sides)) for i in range(sides)])
        # Replace the temporary outlet centre ring with the finished edge.
        del rings[len(path)-1]
    return _surface(name, rings, mat, root, bore, len(rings)-5)


def build():
    root = bpy.data.objects.new("Tsubame | spout pivot", None)
    root.empty_display_size = .08
    bpy.context.collection.objects.link(root)
    copper = _finish("Hand-raised copper", (.955,.51,.29), .255, hammer=True)
    burnish = _finish("Polished copper", (.96,.474,.246), .21, satin=True)
    brass = _finish("Brass ferrules", (.84,.492,.141), .231)
    shadow = _finish("Seasoned bore", (.038,.012,.007), .44, .6)
    wood = _finish("Smoked chestnut", (.145,.046,.013), .345, 0., wood=True)
    base = Vector((-2.84, 0., .33))
    angle = Matrix.Rotation(20*pi/180, 3, "Y")

    def turn(name, profile, mat, sides=100):
        rings = [[base+angle@Vector((r*cos(2*pi*i/sides),r*sin(2*pi*i/sides),h))
                  for i in range(sides)] for r,h in profile]
        return _surface(name,rings,mat,root)

    turn("Raised copper | shoulder & heel", [
        (.001,-1.092),(.92,-1.092),(1.052,-1.087),(1.114,-1.066),
        (1.167,-1.025),(1.20,-.965),(1.218,-.865),(1.224,-.76),
        (1.216,-.62),(1.183,-.39),(1.136,-.165),(1.026,.196),
        (.935,.428),(.871,.557),(.805,.66),(.712,.753),(.669,.816),
        (.656,.851),(.654,.913),(.656,.944),(.639,.957),(.001,.957)
    ], copper)
    for name,r,h in [("Foot seam",1.214,-.875),("Skirt seam",1.217,-.615),
                     ("Lid seat",.66,.92)]:
        turn(name,[(r+.015*cos(i*pi/8),h+.016*sin(i*pi/8)) for i in range(17)],burnish)
    turn("Spun lid",[(.001,.943),(.673,.943),(.698,.952),(.706,.969),(.703,.983),
                     (.693,.991),(.637,.994),(.585,1.01),(.534,1.055),(.437,1.105),
                     (.32,1.139),(.201,1.15),(.001,1.152)],burnish)
    turn("Knob rosette",[(.001,1.14),(.179,1.14),(.161,1.17),(.11,1.183),
                         (.097,1.221),(.01,1.235)],brass,64)
    turn("Lid knob",[(.001,1.21),(.119,1.21),(.154,1.243),(.204,1.29),
                     (.224,1.342),(.221,1.366),(.195,1.387),(.14,1.405),
                     (.07,1.409),(.001,1.408)],wood,64)

    handle = list(_arc([(-.9,.45,.089),(-1.59,.66,.125),
                        (-1.88,.85,.132),(-1.89,.44,.144)],32))
    handle += list(_arc([(-1.89,.44,.144),(-1.892,.145,.154),
                         (-1.72,-.384,.12),(-1.566,-.579,.093)],36))
    handle += list(_arc([(-1.566,-.579,.093),(-1.54,-.61,.086),
                         (-1.516,-.636,.035),(-1.505,-.65,.006)],10))
    handle.append((-1.504,-.651,.0001))
    grip = _tube("Carved handle",handle,wood,root)
    grip.location = base
    grip.rotation_euler.y = 20*pi/180

    # Tapered brazing socket and its fine brass compression bead.
    _tube("Spout union", [(-2.034,-.55,.222), (-1.904,-.561,.213),
                          (-1.847,-.564,.204), (-1.832,-.564,.2),
                          (-1.821,-.564,.188), (-1.812,-.563,.175),
                          (-1.805,-.563,.16)], burnish, root,64)
    _tube("Ferrule", [(-1.854,-.564,.203), (-1.848,-.564,.21),
                     (-1.841,-.564,.211), (-1.834,-.564,.207),
                     (-1.83,-.564,.195)],brass,root,64)
    path = list(_arc([(-1.991,-.554,.174),(-1.387,-.656,.153),
                      (-1.331,-.004,.112),(-.959,.309,.096)],58))
    path += list(_arc([(-.959,.309,.096),(-.624,.591,.081),
                       (-.289,.561,.073),(-.108,.324,.066)],52))
    path += list(_arc([(-.108,.324,.066),(-.0356,.2292,.063),
                       (-.013,.071,.058),(0.,0.,.057)],32))[:-2]
    path.append((0.,0.,.057))
    _tube("Swan neck | rolled rim",path,burnish,root,64,shadow)
    return root
