"""Fitted FK masters for HSRD-100 visitors, with compact skin masks for the lane.

Run Blender 5.3 -b --factory-startup --python-exit-code 1 -P phone-rig.py -- <assets/bh> <work>
Copy only phone-rig-data.mjs to source/. Retain CAST.txt with the offline study.
"""
import base64
import gzip
import json
from pathlib import Path
import struct
import sys

import bpy
import numpy as np
from mathutils import Quaternion, Vector

# Captured pivots in millimetres, X right, Y up, Z forward. The elbow, palm
# and thumb oppose the phone. The reader's free hand is tucked behind her coat.
def fit(caller):
    if caller:
        spine = [(0,900,-35), (0,1010,-45), (8,1195,-58), (8,1370,-63),
                 (5,1515,-39), (10,1620,-33), (10,1830,5)]
        legs = [
            [(-110,937,-42),(-145,502,-86),(-172,110,-145),(-213,58,4),(-232,44,74)],
            [(114,937,-36),(144,495,-37),(175,104,-69),(204,53,110),(222,38,169)]]
        arms = [
            [(-202,1495,-60),(-284,1285,65),(-172,1526,166),(-136,1603,142),(-87,1652,126)],
            [(210,1486,-81),(310,1232,-68),(310,935,28),(306,864,63),(284,811,75)]]
        thumb = [(-141,1567,129),(-113,1584,113),(-77,1605,116)]
        cuff = [(-166,1072,-17), (156,1072,-13),(-196,858,-2),(184,856,-3)]
    else:
        spine = [(2,798,37),(8,912,38),(11,1053,31),(10,1200,22),
                 (4,1321,17),(-4,1416,38),(-13,1630,79)]
        legs = [
            [(-79,826,32),(-83,465,11),(-65,98,-12),(-107,48,100),(-132,32,151)],
            [(83,826,29),(61,465,8),(21,88,-3),(22,49,126),(24,30,169)]]
        arms = [
            [(-151,1283,-4),(-191,1046,3),(-134,1099,177),(-100,1118,238),(-75,1140,296)],
            [(192,1280,2),(251,1053,1),(190,858,41),(150,811,62),(116,765,68)]]
        thumb = [(-109,1127,198),(-94,1146,210),(-73,1157,231)]
        cuff = [(-130,762,46),(126,769,48),(-172,477,55),(134,473,53)]
    b = {}
    def chain(names, joints, widths, parent):
        for name, a, end, size in zip(names,joints,joints[1:],widths):
            b[name] = (a,end,size,parent)
            parent = name
    b['root'] = ((0,0,0),(0,128,0),0,None)
    chain(['pelvis','spine','ribs','thorax','neck','head'],spine,
          [169,145,145,141,95,124],'root')
    for s,leg,arm in zip(('R','L'),legs,arms):
        chain([k+s for k in ('thigh.','shin.','foot.','toe.')],leg,[108,90,75,60],'pelvis')
        chain([k+s for k in ('clavicle.','upper.','radius.','hand.','fingers.')],
              [spine[-3]]+arm,[90,90,81,62,47],'thorax')
    chain(['thumb.R','thumbTip.R'],thumb,[32,27],'hand.R')
    for k,s in enumerate(('R','L')):
        chain(['hem.'+s],[cuff[k],cuff[k+2]],[94],'pelvis')
    return b


def load(asset,role):
    raw = gzip.decompress((asset/(role+'.bin')).read_bytes())
    tag,n,f,m = struct.unpack_from('<4s3H',raw)
    assert tag == b'HSR1'
    src = np.frombuffer(raw,dtype='3i2,3i1,3u1,2u2',offset=10,count=n)
    indices = np.frombuffer(raw,dtype='<u2',offset=10+16*n).reshape(-1,3)
    assert len(indices) == f+m
    return src['f0']/15.,src['f3']/65535.,indices[:f],indices[f:]


def ease(t,a,b):
    v = np.clip((t-a)/(b-a),0,1)
    return (3.-2.*v)*v*v


def weights(coords,bones,caller):
    # Anatomical capsules, followed by hard region limits at coat / sleeve
    # crossings. The field is continuous in space so duplicate UV vertices
    # always share the same blend, including the reflection shell.
    x,y,z = coords.T
    result = {}
    free = ease(x,202,280) if caller else ease(x,145,237)
    for name,(u,v,size,_) in bones.items():
        if not size: continue
        a = np.array(u)
        d = np.subtract(v,a)
        p = coords-a
        q = p-np.outer(np.clip((p@d)/(d@d),0,1),d)
        r2 = (q*q).sum(1)
        w = np.exp(-.5*r2/(size*.47)**2)
        if name.startswith(('thigh','shin','toe','foot')):
            w *= (ease(-x,-30,29) if name.endswith('.R') else ease(x,-30,29))
            if not caller: w *= 1-ease(y,450,535)
        if name.startswith('hem'):
            band = ease(y,809,865)*(1-ease(y,881,1094)) if caller else ease(y,432,482)*(1-ease(y,520,834))
            w = band * (1.-free) * (ease(x,-67,67) if name.endswith('.L') else 1.-ease(x,-67,67))
            w *= 3 if caller else 5
        if name.startswith(('hand.L','fingers.L','radius.L','upper.L')):
            w *= free
        if name.startswith(('hand.R','fingers.R','radius.R','thumb')):
            if caller:
                w *= ease(-x,56,113)*ease(z,-40,78)
            else:
                w *= ease(z,70,173)*ease(-x,-32,67)
        if name.startswith('upper.R'):
            w *= ease(-x,85,157)
        if name.startswith('thumb'):
            w *= 1.5
        result[name] = w

    # Clothing at knee level must not follow the shin as a rigid extension.
    # Transfer the centre panel of the coat to the two hem controls.
    if not caller:
        result['pelvis'] += .025*ease(y,503,696)*(1.-ease(y,763,944))
    # Prevent a sliver of wrist influence leaking into the head where the
    # caller's fingers touch the ear. The rigid back plate moves with the ear.
    if caller:
        result['head'] *= 1-.97*ease(-x,65,112)*ease(z,14,100)*ease(y,1450,1560)
    # Keep the palm rigid across the phone case. Articulate only the
    # exposed thumb on the near side of the reading scan.
    if not caller:
        cover = (y > 1142) & (x < -78) & (z > 234)
        for k,w in result.items():
            w[cover] = float(k == 'hand.R')
    vals = np.stack(list(result.values()),axis=1)
    order = np.argsort(vals,axis=1)[:,:-4]
    np.put_along_axis(vals,order,0,axis=1)
    vals[vals < vals.max(axis=1,keepdims=True)*.014] = 0
    vals /= vals.sum(axis=1,keepdims=True)
    assert np.isfinite(vals).all() and (vals.sum(axis=0)>.12).all(), dict(zip(result,vals.sum(axis=0)))
    return dict(zip(result,vals.T))


def world(v):
    x,y,z = v
    return (x*.001,-z*.001,y*.001)


def build_rig(role,body,skeleton,skin,offset):
    rig = bpy.data.armatures.new(role)
    obj = bpy.data.objects.new('ARM_'+role,rig)
    bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    for name,(a,b,_,parent) in skeleton.items():
        bone = rig.edit_bones.new(name)
        bone.head,bone.tail = world(a),world(b)
        if parent:
            bone.parent = rig.edit_bones[parent]
            bone.use_connect = (bone.parent.tail-bone.head).length < .00001
        else:
            bone.use_deform = False
    bpy.ops.object.mode_set(mode='OBJECT')
    rig.display_type = 'STICK'
    obj.show_in_front = True
    for name,w in skin.items():
        group = body.vertex_groups.new(name=name)
        for i in np.flatnonzero(w):
            group.add([int(i)],float(w[i]),'REPLACE')
    mod = body.modifiers.new('Fitted skin','ARMATURE')
    mod.object = obj
    mod.use_deform_preserve_volume = True
    body.parent = obj
    obj.location.x = offset
    return obj


def material(path):
    mat = bpy.data.materials.new(path.stem)
    mat.use_nodes = True
    tree = mat.node_tree
    tex = tree.nodes.new('ShaderNodeTexImage')
    tex.image = bpy.data.images.load(str(path))
    tex.image.pack()
    tex.location = (-500,320)
    tree.links.new(tex.outputs['Color'],tree.nodes.get('Principled BSDF').inputs['Base Color'])
    return mat


def body_mesh(role,coords,uv,faces,asset):
    # Weld split texture islands. Keep the 84 vertices of the extra case
    # separate from the body, even if a point shares a quantised position.
    keyed = np.column_stack((coords,uv[:,0]==0))
    _,take,rev = np.unique(keyed[faces.ravel()],axis=0,return_index=True,return_inverse=True)
    used = faces.ravel()[take]
    triangles = rev.reshape(-1,3)
    valid = np.all(np.diff(np.sort(triangles,axis=1),axis=1)!=0,axis=1)
    mesh = bpy.data.meshes.new(role)
    mesh.from_pydata([world(a) for a in coords[used]],[],triangles[valid].tolist())
    mesh.update()
    body = bpy.data.objects.new(role,mesh)
    bpy.context.collection.objects.link(body)
    mesh.materials.append(material(asset/(role+'.webp')))
    if role=='call':
        case = bpy.data.materials.new('Case')
        case.diffuse_color = (.012,.02,.031,1)
        mesh.materials.append(case)
    layer = mesh.uv_layers.new(name='HSRD')
    for i,face in enumerate(faces[valid]):
        poly = mesh.polygons[i]
        poly.use_smooth = True
        poly.material_index = int(uv[face[0],0]==0)
        for j,k in zip(poly.loop_indices,face):
            layer.data[j].uv = uv[k]
    return body,used


def project(role,coords,w):
    # Four influences for the real-time FK contractions. Store crest and
    # roll separately so the phone and forearm can move at different rates.
    right = w['hand.R']+w['fingers.R']+w['thumb.R']+w['thumbTip.R']
    lift = w['radius.R']+right
    free = w['hand.L']+w['fingers.L']+w['radius.L']+.47*w['upper.L']
    skirt = w['hem.L']+w['hem.R']
    x,y,z = coords.T
    if role=='message':
        # The screen and the fingers under it use the same local transform.
        contact = ease(z,161,205)*ease(y,1070,1100)
        right = np.maximum(right,contact)
        lift = np.maximum(lift,right)
    else:
        # Distal region rotates together around the neck. The real-time
        # hand correction blends out down the sleeve toward the elbow.
        right = np.maximum(right,ease(y,1430,1520)*ease(-x,39,66)*ease(z,-30,10))
        lift = np.maximum(right,lift)
    # Pack each component as run length and new value, 4-bit precision.
    # This includes the coarsened mirror vertices in their original order.
    result = bytearray()
    for channel in (lift,right,free,skirt):
        values = np.rint(channel.clip(0,1)*15).astype('uint8')
        i = 0
        while i<len(values):
            end = i+1
            while end<len(values) and values[end]==values[i] and end-i<271:
                end+=1
            result.append((min(15,end-i-1)<<4)|int(values[i]))
            if end-i>=16: result.append(end-i-16)
            i = end
    return base64.b64encode(result).decode('ascii')


def handset():
    # Orthogonal fit to the grey screen samples of HSR0028. The original
    # silhouette is embedded in the fingers. Rebuild only the missing shell.
    u = np.array([.917439,.022444,.397244])
    v = np.array([-.369946,.415604,.830911])
    w = np.cross(v,u)
    ring = []
    for side in range(4):
        for t in range(4):
            angle = (side+t/3)*np.pi/2
            x = (31 if side in (0,3) else -31)+8*np.cos(angle)
            y = (67 if side<2 else -67)+8*np.sin(angle)
            ring.append(np.array([-102.,1151.,264.])+x*u+y*v)
    case = np.vstack([np.asarray(ring)+d*w for d in (-8.,7.8)]).round(2)
    faces = []
    for j in range(16):
        k = (j+1)%16
        faces.extend([(j,k+16,k),(j,j+16,k+16)])
        if 0 < j < 15:
            faces.extend([(0,j,k),(16,k+16,j+16)])
    return case,np.asarray(faces)


def phone_object(rig):
    # Rigidly parent the phone to the reader's palm in the FK master.
    coords,tris = handset()
    mesh = bpy.data.meshes.new('Handset')
    mesh.from_pydata([world(a) for a in coords],[],tris.tolist())
    mesh.update()
    body = bpy.data.objects.new('Handset',mesh)
    bpy.context.collection.objects.link(body)
    for name,color in (('Frame',(.025,.038,.061,1)),('Screen',(.185,.37,.45,1))):
        mat = bpy.data.materials.new(name)
        mat.diffuse_color = color
        mesh.materials.append(mat)
    for i,face in enumerate(tris):
        mesh.polygons[i].material_index = int(face.min()>=16)
    group = body.vertex_groups.new(name='hand.R')
    group.add(list(range(len(coords))),1.,'REPLACE')
    mod = body.modifiers.new('Grip','ARMATURE')
    mod.object = rig
    body.parent = rig


def animate(rig,caller):
    # A short editable idle, paced independently per role. At the ear the
    # actor supports a stationary phone. The spare hand rocks from the elbow.
    controls = {
        'spine': ((0,1,0), .017),
        'thorax': ((1,0,0), .012),
        'neck': ((1,0,0), -.005 if caller else -.045),
        'head': ((0,0,1), -.007 if caller else -.105),
        'radius.L': ((1,0,0), .042 if caller else -.009),
        'hand.L': ((1,0,0), .052 if caller else .003),
        'fingers.L': ((0,1,0), .052 if caller else .006),
        'hem.L': ((1,0,0), .019),
        'hem.R': ((1,0,0), -.012),
    }
    if not caller:
        controls.update({'radius.R': ((1,0,0),-.082),'hand.R': ((1,0,0),-.073),
                         'thumb.R': ((0,0,1),-.084),'thumbTip.R': ((1,0,0),.062)})
    for name,(axis,angle) in controls.items():
        bone = rig.pose.bones[name]
        local = bone.bone.matrix_local.to_3x3().inverted() @ Vector(axis)
        delay = 4 if name.startswith('hem') else 2 if name.startswith('hand') else 0
        for frame,strength in ((1,0),(24+delay,1),(47+delay,-.34),(73,0)):
            bone.rotation_mode = 'QUATERNION'
            bone.rotation_quaternion = Quaternion(local,angle*strength)
            bone.keyframe_insert(data_path='rotation_quaternion',frame=frame,group=name)


def validate(rig):
    body = next(child for child in rig.children if child.name!='Handset')
    scene = bpy.context.scene
    scene.frame_set(1)
    assert body.modifiers[0].object==rig
    assert len(rig.data.bones)==29 and len(body.vertex_groups)==28
    assert body.data.materials[0].node_tree.nodes.get('Image Texture').image.packed_file
    used = set()
    for vertex in body.data.vertices:
        assert 1 <= len(vertex.groups) <= 4
        assert abs(sum(g.weight for g in vertex.groups)-1) < 1.e-5
        used.update(g.group for g in vertex.groups)
    assert len(used)==28
    def snapshot():
        deps = bpy.context.evaluated_depsgraph_get()
        return np.array([v.co[:] for v in body.evaluated_get(deps).data.vertices])
    neutral = snapshot()
    for frame in (10,24,49,73):
        scene.frame_set(frame)
        delta = np.linalg.norm(snapshot()-neutral, axis=1)
        assert np.isfinite(delta).all()
        assert delta[neutral[:,2]<.045].max() < .00001
        if frame==73:
            assert max(delta) < .00001
        else:
            assert .002 < max(delta) < .093
    scene.frame_set(1)
    for side in ('R','L'):
        for name in ('thigh','shin','foot','clavicle','upper','radius','hand','hem'):
            bone = rig.pose.bones[name+'.'+side]
            original = bone.rotation_quaternion.copy()
            bone.rotation_quaternion = Quaternion((1,0,0),.16)
            bpy.context.view_layer.update()
            delta = np.linalg.norm(snapshot()-neutral,axis=1)
            assert np.isfinite(delta).all() and .001 < max(delta) < .17, (bone.name,max(delta))
            assert np.count_nonzero(delta>.0007)>3, bone.name
            bone.rotation_quaternion = original
            bpy.context.view_layer.update()
    assert np.abs(snapshot()-neutral).max()<.00001
    print(rig.name, len(neutral), 'weighted vertices, 28 deform bones, 16 stress checks, planted and returned')


if __name__ == '__main__':
    asset, out = [Path(a).resolve() for a in sys.argv[sys.argv.index('--')+1:]]
    out.mkdir(exist_ok=True,parents=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.fps = 24
    scene.frame_end = 73
    data = {}
    for idx,role in enumerate(('message','call')):
        coords,uv,faces,far = load(asset,role)
        bones = fit(idx)
        skin = weights(coords,bones,idx)
        body,used = body_mesh(role,coords,uv,faces,asset)
        # Camera lens and case are a single rigid attachment on the ear.
        if idx:
            shell = np.unique(faces)
            shell = shell[uv[shell,0]==0]
            assert len(shell)==84
            for key,vals in skin.items():
                vals[shell] = float(key=='head')
        rig = build_rig(role,body,bones,{key:v[used] for key,v in skin.items()},.44 if idx else -.44)
        if not idx: phone_object(rig)
        animate(rig,idx)
        rig.select_set(False)
        data[role] = [len(coords),project(role,coords,skin)]
    scene.frame_set(1)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                space = area.spaces.active
                space.shading.color_type = 'TEXTURE'
                space.overlay.show_floor = False
                space.overlay.show_axis_x = space.overlay.show_axis_y = False
                region = space.region_3d
                region.view_location = (0,0,.94)
                region.view_distance = 3.38
                region.view_rotation = Quaternion((1,0,0),np.pi/2)
                region.view_perspective = 'ORTHO'
    dst = str(out/'StreetPhones.blend')
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=dst,compress=True)
    bpy.ops.wm.open_mainfile(filepath=dst)
    for obj in bpy.context.scene.objects:
        if obj.type=='ARMATURE':
            validate(obj)
    data['frame'] = handset()[0].ravel().tolist()
    (out/'phone-rig-data.mjs').write_text('// Generated by phone-rig.py from the two HSRD-100 captures. See ../CAST.txt.\n'
        'export const phoneSkin = '+json.dumps(data,indent=2)+';\n', encoding='utf8')
