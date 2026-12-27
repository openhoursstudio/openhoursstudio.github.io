"""Blender 5.3. Give both pairs of street coats an editable corrective.
After aruki.py and phone-rig.py, put bind.json, Aruki.blend and StreetPhones.blend
in the same work folder. Run blender -b --factory-startup --python-exit-code 1
-P crease.py -- <work>. Copy crease-data.mjs to source and run crease-test.cjs.
Coordinates are in metres in Blender, millimetres on the pattern table.
"""
import base64
import gzip
import json
from pathlib import Path
import struct
import sys

import bpy
import numpy as np

stage = Path(sys.argv[sys.argv.index('--') + 1])
assets = Path(__file__).resolve().parents[1]
table = {}


def ramp(x, low, high):
    t = np.clip((x-low)/(high-low), 0, 1)
    return t*t*(3-2*t)


def ridge(x, width):
    # A roll of wool has a narrow raised edge and a longer return into
    # a shadow. Subtract the broad lobe to conserve cloth volume.
    x = x/width
    return 1.43*np.exp(-x*x) - .73*np.exp(-.32*(x+.97)**2)


def near(q, extent):
    return 1-ramp(np.abs(q), extent*.44, extent)


def positions(obj):
    co = np.empty((len(obj.data.vertices),3), dtype=np.float32)
    obj.data.vertices.foreach_get("co", co.ravel())
    return co


def strain(obj, base, frame):
    # Measure edge shortening on the skinned mesh around each joint.
    # Average co-incident edges once. Ignore tiny bevels at seam tips.
    scene = bpy.context.scene
    edges = np.empty((len(obj.data.edges),2), dtype=np.int32)
    obj.data.edges.foreach_get("vertices",edges.ravel())
    a,b = edges.T
    mag = lambda p: np.linalg.norm(p[b]-p[a],axis=1)
    scene.frame_set(frame)
    deformed = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    length = mag(base)
    slack = (1 - mag(positions(deformed))/np.maximum(length, .0005))
    scene.frame_set(1)
    coat = np.clip(slack,0,.42) * (length > .007)
    count = lambda x: np.bincount(edges.ravel(),weights=x.repeat(2),minlength=len(base))
    return np.clip(9*count(coat)/np.maximum(1,count(np.ones_like(slack))),0,1)


def apply(obj, role, rise, frame, keys, sx=1, sy=1):
    base = positions(obj)
    slack = strain(obj, base, frame)
    # Shoulder tension and elbow compression store extra cloth where
    # the armature drawing the sleeve would otherwise crush it.
    lift = rise * (.81+.19*slack)
    normal = np.empty_like(base)
    obj.data.vertices.foreach_get('normal',normal.ravel())
    delta = normal*lift[:,None]
    web = delta[:,[0,2,1]] * np.array([1/sx,1/sy,-1])
    # A seam should survive the strongest possible weight even where
    # the mesh has a tiny joining triangle. Check at full activation.
    tri = np.array([list(poly.vertices)[:3] for poly in obj.data.polygons])
    def crosses(x):
        a,b,c = x[tri].transpose((1,0,2))
        return np.cross(b-a,c-a)
    old = crosses(base)
    for it in range(10):
        new = crosses(base+.001*delta)
        bad = np.einsum('ij,ij->i',old,new) < .44*np.einsum('ij,ij->i',old,old)
        if not np.any(bad):
            break
        ids = np.unique(tri[bad])
        delta[ids]*=.5
        lift[ids]*=.5
        web[ids]*=.5
    assert not np.any(bad)
    obj.shape_key_add(name="Bind")
    key = obj.shape_key_add(name="Compression")
    key.data.foreach_set("co",(base+delta*.001).astype(np.float32).ravel())
    for i,w in keys:
        key.value=w
        key.keyframe_insert(data_path="value",frame=i)
    print(role,'fold vertices',np.count_nonzero(np.abs(lift)>.06),'max mm',np.abs(lift).max())
    return np.rint(np.column_stack([web,lift])*24).clip(-127,127).astype(np.int8)


def pack(role, values):
    ids, = np.nonzero(np.any(values,axis=1))
    assert len(ids)>20
    stream = bytearray()
    last = -1
    for i in ids:
        gap = int(i-last-1)
        if gap>=255:
            stream += struct.pack('<BH',255,gap)
        else:
            stream.append(gap)
        stream += values[i].tobytes()
        last=i
    table[role] = base64.b64encode(stream).decode('ascii')


def save(name):
    bpy.context.scene.frame_set(1)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(stage/name),compress=True)


def crossing():
    data = json.loads((stage/'bind.json').read_text())
    pos = np.reshape(data['xyz'],(-1,3))
    ink = np.reshape(data['skin'],(-1,4))
    bpy.ops.wm.open_mainfile(filepath=str(stage/'Aruki.blend'))
    for i,role in enumerate(('Yoru','Asa')):
        obj = bpy.data.objects['Raincoat_'+role]
        f = np.reshape(data['faces'][i],(-1,3))
        tags = ink[f[:,0]]
        use = (tags[:,0]!=2) & ~((tags[:,0]==4) & np.isin(tags[:,1],[99,133]))
        ids = np.unique(np.concatenate([f[use],np.reshape(data['shell'],(-1,3))]))
        assert len(obj.data.vertices)==len(ids)+36
        x,y,z = pos[ids].T
        part, dye = ink[ids,:2].T
        elbow = y-1075
        band = near(elbow,159)*(part==3)
        # Diagonal banks meet at the inside stitch. The outside stretches.
        arm = x+253
        line = elbow+.45*arm-.19*z+.0024*arm*arm
        side = 1-.71*ramp(z,-12,56)
        hump = 2.8*ridge(line-34,18)+2.4*ridge(line+28-.67*arm,16)
        tuck = 1.48*ridge(elbow+89+.47*z-.31*arm,14)
        # Tension runs from the raised shoulder to the central closure.
        # Avoid strap, metal buttons and lapel layers.
        body = ((part==1)&(dye==101))*near(x+111,105)*near(y-1194,167)
        yoke = y-1116+.72*x+.0022*(x+97)**2+.13*z
        tug = 3.9*ridge(yoke,25)+2.2*ridge(yoke+47+.31*x,19)
        other = ((part==1)&(dye==101))*near(x-228,79)*near(y-1127,130)
        crook = y-1092-.77*(x-211)-.38*(z+89)
        fixed = 3.8*ridge(crook+36,23)+2.2*ridge(crook-35,17)
        pressure = band*(side*hump+tuck)+body*tug+other*fixed
        sx,sy = (.972,149/142) if i else (-1.014,1.)
        delta = apply(obj,role,np.pad(pressure,(0,36)),69,
                      [(1,.0),(9,.27),(18,.51),(32,.16),(41,.27),
                       (49,.2),(69,1.),(82,.86),(102,.22),(121,0.)],sx,sy)
        if i==0:
            packable = np.zeros((len(pos),4),dtype=np.int8)
            packable[ids] = delta[:-36]
            pack('rain',packable)
    save('RaincoatFolds.blend')


def handsets():
    bpy.ops.wm.open_mainfile(filepath=str(stage/'StreetPhones.blend'))
    for role in ('message','call'):
        obj = bpy.data.objects[role]
        raw = gzip.decompress((assets/(role+'.bin')).read_bytes())
        _,count,faces,_ = struct.unpack_from('<4s3H',raw)
        rec = np.frombuffer(raw,dtype='3i2,3i1,3u1,2u2',offset=10,count=count)
        indices = np.frombuffer(raw,dtype='<u2',offset=10+16*count,count=3*faces)
        coords=rec['f0']/15.
        uv = rec['f3'][:,0]
        keyed = np.column_stack((coords,uv==0))
        _,take,rev=np.unique(keyed[indices],axis=0,return_index=True,return_inverse=True)
        used = indices[take]
        x,y,z=coords[used].T
        p = positions(obj)
        assert np.max(np.abs(p*1000-np.column_stack([x,-z,y])))<.002
        # The reader holds her screen low while the caller gestures
        # with the other sleeve. Keep the remote lens and hand rigid.
        if role=='message':
            arm=x+191
            y0=y-1051
            hem=y-723
            w=near(arm,112)*near(y0,124)*near(z-36,115)
            shoulder=near(x+121,106)*near(y-1214,112)
            line = y0-.33*z+.32*arm
            slope=y-1111+.71*x
        else:
            arm=x-310
            y0=y-1232
            hem=y-989
            w=near(arm,119)*near(y0,169)*near(z+60,122)
            shoulder=near(x-167,125)*near(y-1371,111)
            line=y0+.28*z-.28*arm
            slope=y-1284-.67*x
        folds=3.0*ridge(line,24)+2.6*ridge(line-64+.59*arm,18)+2.9*ridge(line+72-.26*z,20)
        press=3.2*ridge(slope,31)+1.2*ridge(slope+67+.15*z,23)
        edge=near(hem,114)*near(x,225)*ramp(abs(x),41,110)
        lap=2.3*ridge(hem+.14*x+.59*z,34)
        pressure = (w*folds+shoulder*press+edge*lap)*(uv[used]>0)
        delta = apply(obj,role,pressure,37,[(1,.16),(15,.63),(32,.33),(53,.87),(73,.16)])
        buf=np.zeros((len(coords),4),dtype=np.int8)
        buf[indices]=delta[rev.ravel()]
        pack(role,buf)
    save('HandsetFolds.blend')


crossing()
handsets()
(stage/'crease-data.mjs').write_text('// Generated by crease.py from Blender garment correctives.\nexport const pressure = '+json.dumps(table,indent=2)+';\n',encoding='utf-8')
