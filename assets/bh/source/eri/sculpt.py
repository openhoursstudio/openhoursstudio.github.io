"""Blender 5.3, background, from the source directory.
blender -b --factory-startup -t 2 --python-exit-code 1 -P eri/sculpt.py -- <private-directory>
Build five editable in-place cloth and neck shape keys, export signed deltas
from evaluated shapes. No edits to KNP, SCN1, rig, UV, eyelids or LOD data.
"""
import base64
import gzip
import struct
import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np


SOURCE = Path(__file__).resolve().parent
OUT = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
assert SOURCE not in OUT.parents and OUT != SOURCE
OUT.mkdir(exist_ok=True, parents=True)
NAMES = ("Bartender", "Kei", "Hotaru", "Nao", "Kaede")
STANDS = ((3224,3,12), (3056,3,14), (3108,3,12), (8333,4,14), (3160,3,12))


def unpack(role):
    name = ("bartender", "kanpai", "chef", "kanpai", "chef")[role]
    b = gzip.decompress((SOURCE.parents[1] / (name + ".bin")).read_bytes())
    if b[:4] == b"KIT1":
        k = 8 + struct.unpack_from("<I", b, 4)[0]
        b = b[8:k] if role == 2 else b[k:]
    assert b[:4] == b"SCN1"
    n, m = struct.unpack_from("<HH", b, 12)
    d = np.frombuffer(b, dtype=[("p","<i2",(3,)), ("n","i1",(3,)), ("j","u1"),
                      ("t","u1"), ("c","u1",(4,)), ("lod","u1")], count=n, offset=16)
    faces = np.frombuffer(b, "<u2", count=m*3, offset=16+16*n).reshape(-1,3)
    neck = np.flatnonzero((d["j"] == (17 if role == 3 else 1)) & (d["t"] == 1)).reshape(11,20)
    start, rows, width = STANDS[role]
    band = np.arange(start, start+rows*width).reshape(rows,width)
    assert np.all(d["j"][band] == (17 if role == 3 else 1))
    assert np.all(d["t"][band] == (5 if role == 3 else 0))
    return d, faces, neck, band


# Seated guests share one mesh and the second seat has a mirrored skeleton.
# Work in millimetres, Y up, Z forward, undoing the shorter seated spine.
def head_axes(p, role, inverse=False):
    if role not in (1,3):
        return p.copy()
    origin = np.array((2255.,764.,975.) if role == 3 else (1353.,764.,940.))
    scale = np.array((-1.,.93,1.) if role == 3 else (1.,1.,1.))
    bias = np.array((0.,764.,25.))
    if inverse:
        return (p[:, ::-1] - bias)*scale + origin
    return ((p - origin) / scale + bias)[:, ::-1].copy()


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-10)


def to_blender(p):
    return p[:, (0,2,1)] * (.001,-.001,.001)


def from_blender(p):
    return p[:, (0,2,1)] * (1000.,1000.,-1000.)


def shape(points, neck, band, role):
    # Re-cut the intermediate rings. The lowest two rows belong to the
    # shirt, the upper two move with the jaw. Do not bend either joint.
    r = points[neck].copy()
    x, y, z = r.transpose(2,0,1)
    side = x / np.abs(x).max(axis=1, keepdims=True)
    front = (z - z.mean(axis=1, keepdims=True))/np.ptp(z,axis=1,keepdims=True)*2
    # Slope over the clavicle. Avoid a constant-width column running
    # straight into the cheek. Clear the jaw during the nod.
    profile = np.array([0,0,.6,.4,-1.7,-2.7,-2.6,-1.7,-.5,0,0])[:,None]
    scale = (1.14, .74, 1.53, .58, .92)[role]
    width = np.clip(1.-(front+.1)**2*.67,.12,1.)
    x += scale*profile*side*width
    # A shallow front hollow under the chin, rear attachment to the skull
    # and two curved muscle heads. The live shader still owns tension.
    gate = np.array([0,0,.12,.43,.85,1.,1.,.71,.29,0,0])[:,None]
    tendon = np.exp(-((front-.71+.008*(y-1376.))/.256)**2)
    throat = np.exp(-(x/13.)**2 - ((y-1383.)/13.)**2)
    rear = np.maximum(0.,-front)
    origin = np.exp(-((y-1378.)/19.)**2)
    x += gate*side*(tendon*1.35 + origin*1.56 - rear*.6)
    z += gate*(1.22*tendon + 1.53*throat - 2.71*np.maximum(0.,front)
               - 3.84*rear*origin - 2.2*rear*rear)
    # The smoothed work shirt climbs higher at the sides. Keep the lower
    # row planted under the shoulders. The neck and cloth remain separate.
    points[neck] = r
    r = points[band].copy()
    x,y,z = r.transpose(2,0,1)
    t = np.linspace(0.,1.,len(band))[:,None]
    front = np.clip((z-59.)/62.,-1.,1.)
    side = x / np.abs(x).max(axis=1,keepdims=True)
    rise = (2.,2.,8.,1.5,4.)[role]
    dip = (.57,.57,3.,.45,2.)[role]
    y += t*(rise + dip*front - .61*side)
    # A small roll outward into a softer, inset top edge, particularly
    # the cook's contrasting under-collar. Leave clearance for breathing.
    turn = np.sin(np.pi*t)
    bevel = (1.35,1.3,2.4,.84,.83)[role]
    x += side*(1.5*turn - bevel*t**2)
    z += front*(turn*2.15 - t*t*bevel)
    points[band] = r

def fixture(role, d, faces, neck, band):
    p = d["p"].astype(float)/12.
    q = head_axes(p, role)
    sculpt = q.copy()
    shape(sculpt, neck, band, role)
    # Work on the actual indexed surface. Smooth selected cross sections
    # only along X and Z. An unchanged Y is also an unchanged skin weight.
    objname = NAMES[role]
    data = bpy.data.meshes.new(objname)
    valid = (d["j"] > 15) if role == 3 else (d["j"] < 16)
    faces = faces[np.all(valid[faces], axis=1)]
    if role == 1:
        faces = faces[:,::-1]
    data.from_pydata(to_blender(q).tolist(), [], faces.tolist())
    data.update()
    obj = bpy.data.objects.new(objname, data)
    bpy.context.scene.collection.objects.link(obj)
    obj.location.x = .635*(role-2.)
    obj["Actor"] = role
    obj["Units"] = "One metre per Blender unit. +Z up, -Y towards nose."
    for title, ids in (("Cut - linen",band),("Load - neck",neck[2:9]),
                       ("Anchors",np.r_[neck[:2].ravel(),neck[-2:].ravel(),band[:1].ravel()])):
        obj.vertex_groups.new(name=title).add(ids.ravel().tolist(),1.,'REPLACE')
    # Reference flat colours make the contact patch visible in the study.
    for title, color in (("Cotton",(.082,.109,.137,1.)),("Skin",(.62,.356,.243,1.)),
                         ("Collar",(.64,.462,.312,1.)),("Hair",(.039,.025,.023,1.))):
        mat = bpy.data.materials.get(title) or bpy.data.materials.new(name=title)
        mat.diffuse_color = color
        data.materials.append(mat)
    tags = np.zeros(len(d),dtype=np.int32)
    tags[np.isin(d["t"], [1,10,11,12])] = 1
    tags[d["t"]==13] = 3
    tags[band.ravel()] = 2
    data.polygons.foreach_set('material_index',np.ascontiguousarray(tags[faces[:,0]]))
    data.polygons.foreach_set('use_smooth',np.ones(len(faces), dtype=bool))
    bm = bmesh.new()
    bm.from_mesh(data)
    bm.verts.ensure_lookup_table()
    for i, point in enumerate(to_blender(sculpt)):
        bm.verts[i].co = point
    throat = [bm.verts[i] for i in neck[2:9].ravel()]
    bmesh.ops.smooth_vert(bm, verts=throat, factor=.21,
                          use_axis_x=True, use_axis_y=True, use_axis_z=False)
    bm.normal_update()
    points = np.array([v.co[:] for v in bm.verts])
    bm.free()
    obj.shape_key_add(name="Bind")
    key = obj.shape_key_add(name="Eri - throat and rolled collar")
    key.data.foreach_set("co",np.ascontiguousarray(points, dtype=np.float32).ravel())
    key.value = 1.
    bpy.context.view_layer.update()
    evaluated = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    result = evaluated.to_mesh()
    points = np.empty((len(p),3),dtype=np.float32)
    normals = np.empty_like(points)
    result.vertices.foreach_get("co",points.ravel())
    result.vertices.foreach_get("normal",normals.ravel())
    evaluated.to_mesh_clear()
    new_p = head_axes(from_blender(points),role,True)
    N = from_blender(normals)
    if role in (1,3):
        N = N[:,::-1]*((-1.,1./.93,1.) if role == 3 else (1.,1.,1.))
    old_n = unit(d["n"].astype(float))
    N = unit(N)*np.where(np.sum(old_n*N,axis=1)>0.,1.,-1.)[:,None]
    # Keep baked shading at the cloth lip and smooth the skin between
    # cross sections, accounting for the difference between angle-weighted
    # and source normals rather than replacing all authored details.
    ratio = np.full((len(p),1),.79)
    ratio[band] = .42
    new_n = np.rint(127.*unit(N*ratio + old_n*(1.-ratio))).astype("i1")
    return p, new_p, new_n, obj


def export(role):
    d, faces, neck, band = unpack(role)
    p, new_p, new_n, obj = fixture(role,d,faces,neck,band)
    keep = np.r_[neck[2:9].ravel(),band[1:].ravel()]
    landmarks = np.ones(len(d),bool)
    landmarks[keep] = False
    assert np.abs((new_p - p)[landmarks]).max() < .001
    out = []
    actual = p.copy()
    for rows in [neck[2:9],band[1:]]:
        ids = rows.ravel()
        assert np.all(np.diff(ids)==1)
        # One signed byte per 1/10 mm, one signed byte per normal axis.
        delta = np.rint((new_p[ids]-p[ids])*10.)
        assert np.abs(delta).max() < 128
        actual[ids] += delta*.1
        patch = np.c_[delta,new_n[ids]].astype("i1")
        payload = base64.b64encode(patch.tobytes()).decode("ascii")
        out.append([int(ids[0]),len(ids),d["p"][ids[0]].astype(int).tolist(),
                    int(d["t"][ids[0]]),payload])
    touched = faces[np.isin(faces,keep).any(axis=1)]
    def area(v):
        a,b,c = v[touched].transpose(1,0,2)
        return np.cross(b-a,c-a)
    before, after = area(p),area(actual)
    assert np.sum(unit(before)*unit(after),axis=1).min() > .83
    ratio = np.linalg.norm(after,axis=1)/np.linalg.norm(before,axis=1)
    assert ratio.min() > .43 and ratio.max() < 2.1
    assert np.all(np.linalg.norm(new_n[keep],axis=1) > 125)
    print(NAMES[role],len(keep),"vertices,",len(touched),"triangles, relative area",
          round(float(ratio.min()),3),round(float(ratio.max()),3),"max shift mm",
          round(float(np.linalg.norm(actual-p,axis=1).max()),2))
    obj["Modified vertices"] = len(keep)
    return out


if __name__ == "__main__":
    import json
    bpy.ops.wm.read_factory_settings(use_empty=True)
    records = [export(i) for i in range(5)]
    bpy.context.scene.unit_settings.system = 'METRIC'
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"Eri.blend"), compress=True)
    rows = [json.dumps(role, separators=(",",":")) for role in records]
    text = "// Generated by eri/sculpt.py. Signed corrections for current SCN1 bind plates.\n"
    text += "export const profiles = [\n  "+",\n  ".join(rows)+"\n];\n"
    (SOURCE/"profiles.mjs").write_text(text,encoding="utf-8",newline="\n")
