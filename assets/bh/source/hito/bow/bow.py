"""Bake the 5 s Kaede greeting from the private rigged GLB, using Blender 5.3."""
from pathlib import Path
import math
import sys
import bpy
import bmesh
from mathutils import Vector, Matrix

source,folder = [Path(p).resolve() for p in sys.argv[sys.argv.index('--')+1:][:2]]
folder.mkdir(parents=True,exist_ok=True)
target=folder/'kaede.glb'
assert source!=target
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(source),merge_vertices=True)
scene=bpy.context.scene
rig=next(o for o in scene.objects if o.type=='ARMATURE')
body=next(o for o in scene.objects if o.type=='MESH' and o.find_armature()==rig)
bones=rig.pose.bones
assert len(bones)==28 and len(body.data.polygons)==90000
scene.render.fps=30
scene.frame_start=1
scene.frame_end=151

# The shoulder and wrist pivots are in different local bases. Express the
# rotations in upright, person-centred axes before converting to bone space.
def tilt(name,x=0,y=0,z=0,twist=0):
    b=bones[name]
    basis=b.bone.matrix_local.to_3x3()
    R=Matrix.Identity(3)
    for axis,amount in zip('XYZ',(x,y,z)):
        R=Matrix.Rotation(math.radians(amount),3,axis)@R
    if twist:
        # Spread pronation between the forearm and wrist along the actual
        # bone axes. Twisting around world vertical would move the fingers.
        axis=b.bone.children[0].head_local-b.bone.head_local
        R=R@Matrix.Rotation(math.radians(twist),3,axis.normalized())
    b.rotation_mode='QUATERNION'
    b.rotation_quaternion=(basis.transposed()@R@basis).to_quaternion()
    b.keyframe_insert('rotation_quaternion',frame=frame,group=name)

def ramp(s):
    v=max(0,min(s,1))
    return v*v*v*(10+v*(-15+6*v))

# Short approach, respectful hold, slightly longer release. A separate
# head lead and delayed upper arms keep the movement quiet and grounded.
def bow(t):
    return ramp((t-.97)/.92)-ramp((t-2.27)/1.31)

for frame in range(1,152):
    t=(frame-1)/30
    p=math.tau*t/5
    air=math.sin(p+.32)
    rock=math.sin(p-.27)
    sweep=bow(t)
    upper=bow(t-.033)
    lead=bow(t+.095)
    tilt("Spine02",8.6*sweep+.18*air,.31*rock)
    tilt("Spine01",3.9*sweep-.4*air,-.08*rock,-.19*rock)
    tilt("Spine",1.85*upper-.29*air,.14*rock,.31*rock)
    tilt("neck",1.65*lead+.32*air,.65*rock,1.33*math.sin(p-.73)*(1.-sweep))
    tilt("Head",1.1+3.1*lead+.49*math.sin(p*2),1.25*math.cos(p)*(1.-upper),1.8*math.sin(p+.76)*(1.-upper))
    for side,sign in (("Left",1),("Right",-1)):
        delay=.036*sign
        arm=bow(t-.105-delay)
        shift=math.sin(p+delay*4)
        tilt(side+"Shoulder",.13*air,-sign*(1.9-.83*air),-sign*(4.4+.9*arm))
        tilt(side+"Arm",-5.2-5.8*arm+.28*shift,sign*(1.9+.20*air-1.6*arm),-sign*(2.5+.3*air),sign*7)
        tilt(side+"ForeArm",-3.-2.7*arm+.32*shift,sign*(8.4+.51*shift),-sign*5.7,sign*(42+arm))
        tilt(side+"Hand",4.2-1.6*bow(t-.16-delay),sign*(12.4-.52*shift),sign*2.35,sign*23)
rig.animation_data.action.name='Kaede_Bow'
scene.frame_set(1)

# Remove split shading vertices before decimation. Preserve the authored
# UV corners. The heavier weighting keeps details on the face and hands.
bpy.ops.object.select_all(action='DESELECT')
body.select_set(True)
bpy.context.view_layer.objects.active=body
if body.data.has_custom_normals:
    bpy.ops.mesh.customdata_custom_splitnormals_clear()
bm=bmesh.new()
bm.from_mesh(body.data)
bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.000002)
# A geometrically welded vertex may still sit on several disconnected
# islands. Pin both ends of those cuts so the collapse cannot expose a
# patch of face pigment on the apron or another part of the garment.
bm.verts.index_update()
uv=bm.loops.layers.uv.active
pinned=set()
for v in bm.verts:
    points=[loop[uv].uv for loop in v.link_loops]
    if points and any((p-points[0]).length>.00001 for p in points):
        pinned.add(v.index)
print('Pinned',len(pinned),'UV seam vertices')
bm.to_mesh(body.data)
bm.free()
body.data.update()
mesh=body.data
weights=body.vertex_groups.new(name="Detail")
for v in mesh.vertices:
    x,y,z=v.co
    digit=abs(x)>.237 and z<.94 and z>.58
    protect=1 if z>1.3 or digit else .33 if abs(x)>.182 and z>.71 else .02
    if v.index in pinned:
        protect=1.
    elif protect==1:
        protect=.72
    weights.add([v.index],protect,'REPLACE')
cut=body.modifiers.new(name='Surface budget',type='DECIMATE')
cut.ratio=.58
cut.vertex_group=weights.name
cut.invert_vertex_group=True
cut.vertex_group_factor=3.
cut.use_collapse_triangulate=True
body.modifiers.move(len(body.modifiers)-1,0)
bpy.ops.object.modifier_apply(modifier=cut.name)
if body.vertex_groups.get("Detail"):
    body.vertex_groups.remove(body.vertex_groups["Detail"])
mesh=body.data
for poly in mesh.polygons:poly.use_smooth=True
print("surface",len(mesh.vertices),len(mesh.polygons),flush=True)
assert len(mesh.uv_layers)==1 and 50000<len(mesh.polygons)<54000
bpy.ops.object.vertex_group_limit_total(group_select_mode='ALL',limit=4)
bpy.ops.object.vertex_group_normalize_all(lock_active=False)

for im in bpy.data.images:
    if im.name=='normal':im.scale(1408,1408)
    elif im.name=='Image_1':im.scale(768,768)
    elif im.name=='Image_0':im.scale(2048,2048)
    im.pack()
rig.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(target),export_format='GLB',use_selection=True,
    export_image_format='JPEG',export_image_quality=92,
    export_animations=True,export_animation_mode='ACTIONS',
    export_frame_range=True,export_force_sampling=True,export_anim_slide_to_zero=True,
    export_optimize_animation_size=True,export_optimize_animation_keep_anim_armature=False,
    export_skins=True,export_def_bones=False,export_all_influences=False,
    export_tangents=False,export_yup=True)
print('OUTPUT',target,target.stat().st_size)
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Kaede-Bow.blend'),compress=True)
