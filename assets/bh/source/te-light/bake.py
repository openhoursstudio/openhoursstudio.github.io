"""Short range visibility for the registered hand and neck vertices.
Blender -b --factory-startup --python-exit-code 1 -P bake.py -- WORKSPACE OUTPUT.mjs 64
The tables hold diffuse occlusion and local roughness only. A light direction
is never baked into the moving wrist. Geometry uses metres, Y up, Z forward.
"""
from pathlib import Path
import base64
import math
import sys
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

BASE = ((.467,.289,.214),(.76,.492,.358),(.666,.436,.347),
        (.847,.611,.509),(.826,.565,.449))
out = Path(sys.argv[sys.argv.index('--')+1])
destination = Path(sys.argv[sys.argv.index('--')+2])
samples = int(sys.argv[sys.argv.index('--')+3])
assert samples >= 16
golden = math.pi*(3-math.sqrt(5))
hemi = []
for k in range(samples):
    r = math.sqrt((k+.5)/samples)
    hemi.append(Vector((math.cos(golden*k)*r, math.sin(golden*k)*r, math.sqrt(1-r*r))))

def bake(points, triangles, normals, rig, skin):
    # BVH in the exact metric of the posed counter, including shirt,
    # ceramic, the shaft of the spoon, glasses and the underside of the jaw.
    surface = BVHTree.FromPolygons(points.tolist(), triangles.tolist(), all_triangles=True)
    mask = np.zeros((len(points),2), dtype=np.float32)
    for i in skin:
        bone, code = rig[i]
        neck = bone%16 == 1
        radius = .034 if neck else .018 if code == 1 else .0105
        n = Vector(normals[i]).normalized()
        if n.length < .1:
            mask[i] = (0,.5)
            continue
        p = Vector(points[i]) + n*.00034
        axis = n.to_track_quat('Z','Y')
        blocked = 0.
        for w in hemi:
            loc, _, _, depth = surface.ray_cast(p,axis @ w,radius)
            if loc is not None:
                blocked += (1.-depth/radius)**1.4
        contact = min(1., 1.41*blocked/samples)
        # 0.30-0.64 roughness. Reduce the lobe at nail folds and the
        # damp pad, keep the wrist matte, expose a satin nail plate.
        region = (int(code)-32)//8
        rough = .574 if neck else .554 if code == 1 else (
            .515,.546,.458,.525,.335,.441,.315,.396)[region]
        mask[i] = (contact, min(.64,rough+contact*.067))
    # Smooth within skin islands, keeping the wrist, fingernails and
    # collars separate. Use the same values on duplicate seam vertices.
    valid = np.zeros(len(points),bool)
    valid[skin] = True
    pairs = np.stack((triangles, np.roll(triangles,-1,axis=1)),axis=2).reshape(-1,2)
    a,b = pairs[valid[pairs].all(axis=1)].T
    accum = np.zeros(len(points))
    np.add.at(accum,a,mask[b,0])
    count = np.bincount(a,minlength=len(points))
    mask[:,0] += .315*(accum/np.maximum(count,1)-mask[:,0])*(count>0)
    return mask

def studio(id, points, faces, rig, field):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = 32
    sc.unit_settings.system = 'METRIC'
    coords = points[:,[0,2,1]].copy()
    coords[:,1] *= -1
    mesh = bpy.data.meshes.new("Registered surface")
    mesh.from_pydata(coords.tolist(), [], faces.tolist())
    mesh.update()
    obj = bpy.data.objects.new("Counter | "+str(id),mesh)
    sc.collection.objects.link(obj)
    for name in ('Clearance','Surface roughness'):
        attr = mesh.attributes.new(name,'FLOAT','POINT')
        values = 1.-field[:,0] if name=='Clearance' else field[:,1]
        attr.data.foreach_set("value",np.ascontiguousarray(values,dtype=np.float32))
    mats = [('Context',(.071,.061,.054),.66),('Pigment',BASE[id],.52),
            ('Nail',(.815,.522,.448),.36),('Hair',(.026,.015,.013),.395)]
    if id==1:
        mats.extend([('Second seat',BASE[3],.53),('Second nail',(.844,.56,.47),.36)])
    for name,color,rough in mats:
        m = bpy.data.materials.new(name)
        if m.node_tree is None:
            m.use_nodes = True
        tree = m.node_tree
        bs = tree.nodes.get("Principled BSDF")
        bs.inputs['Base Color'].default_value = (*[v**2.2 for v in color],1.)
        bs.inputs['Roughness'].default_value = rough
        m.diffuse_color = bs.inputs['Base Color'].default_value
        if name not in ('Hair','Context'):
            node = tree.nodes.new("ShaderNodeAttribute")
            node.attribute_name = 'Surface roughness'
            node.location = (-500,40)
            tree.links.new(node.outputs['Fac'],bs.inputs['Roughness'])
            bs.inputs["Subsurface Weight"].default_value = .105
            bs.inputs["Subsurface Scale"].default_value = .0024
        if name == 'Hair':
            bs.inputs["Anisotropic"].default_value = .58
        mesh.materials.append(m)
    for face in mesh.polygons:
        bone, kind = rig[face.vertices[0]]
        face.use_smooth = True
        if kind in (1,10) or kind>=32:
            # Faces are only context for the collar. Leave them matte.
            if kind!=10:
                face.material_index = (2 if kind>=64 else 1)+(3 if bone>=16 else 0)
        elif kind==13:
            face.material_index = 3
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.wm.save_as_mainfile(filepath=str(out/('Material-'+str(id)+'.blend')),compress=True)

def build(role):
    stream = out / (str(role)+'.raw')
    with stream.open('rb') as f:
        n, elements = map(int,np.fromfile(f,'<u4',2))
        points = np.fromfile(f,'<f4',n*3).reshape(n,3)
        normal = np.fromfile(f,'i1',n*3).reshape(n,3)/127
        rig = np.fromfile(f,'u1',n*2).reshape(n,2)
        tint = np.fromfile(f,'u1',n*4).reshape(n,4)
        triangles = np.fromfile(f,'<u2',elements).reshape(-1,3)
        assert not f.read(1)
    skin = np.where((rig[:,1]==1)|(rig[:,1]>=32))[0]
    field = bake(points,triangles,normal,rig,skin)
    assert np.isfinite(field).all()
    studio(role,points,triangles,rig,field)
    values = field[skin]
    print('Contact',role,n,len(skin),np.round(np.percentile(values[:,0], [25,50,90,99]),3))
    assert 0 < values[:,0].mean() < .72
    signature = 0
    for i in skin:
        signature = (31*signature+int(i)*257+int(rig[i,0])*1024+int(rig[i,1])) & 0xffffffff
    # One byte per skin vertex. Split between five bits of contact
    # and three of roughness, no changes to the archive or draw ranges.
    packed = (np.rint(values[:,0]*31)*8+np.clip(np.rint((values[:,1]-.3)*20),0,7)).astype('u1')
    encoded = base64.b64encode(packed).decode()
    return f'  {role}: [{n},{signature},"{encoded}"],\n'

data = ''.join(build(i) for i in (0,1,2,4))
destination.write_text('// Generated by te-light/bake.py in Blender.\nexport const relief = {\n'+data+'};\n',
                       encoding='ascii',newline='\n')
