"""Author the two seated guests' sleeves and arms from the 79c68bf KNP2 plate.
blender -b --factory-startup -t 4 --python-exit-code 1 -P aya-raglan.py -- master.bin target.bin [study.blend]
Use each guest's unscaled Y-up frame in mm. The 3 LOD ranges, folds,
jewellery, facial registration, wrist and finger weights retain their IDs.
"""
import gzip
import struct
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils.bvhtree import BVHTree


def norm(v):
    return np.linalg.norm(v, axis=-1, keepdims=True)


def unit(v):
    return v / np.maximum(norm(v), 1e-8)


def ramp(a, b, v):
    u = np.clip((v-a)/(b-a), 0., 1.)
    return u*u*(3.-2.*u)


def loop(start, count, sides):
    return np.arange(start, start+count*sides).reshape(count, sides)


def frame(theta):
    return np.cos(theta), np.sin(theta)


def transported(path, rows, axis, ripple=0.):
    centers = np.array(path, float)[:, :3]
    tangents = unit(np.gradient(centers, axis=0))
    angle = np.arange(rows.shape[1])*2*np.pi/rows.shape[1]
    c, s = frame(angle)
    for k, T in enumerate(tangents):
        axis = unit(axis - T*np.dot(T, axis))
        cross = np.cross(axis, T)
        rx, rz = path[k][3:]
        bias = ripple*np.sin(angle+.48*k)*np.sin(k*.895)
        wrinkles = ripple*(.54*np.sin(3*angle-.7*k)+.38*np.cos(4*angle+.58*k))
        q[rows[k]] = (centers[k]+((rx+wrinkles)*c)[:, None]*axis+
                      ((rz+wrinkles)*s)[:, None]*cross+bias[:, None]*T)


def trunk(chest, guest):
    # Keep neckline, placket, jewellery, waistband and seat contact pinned.
    # Add tension at the armhole, pull the ribs in and round the scapula.
    xyz = q[chest]
    x, y, z = xyz.transpose(2,0,1)
    side = ramp(52., 143., abs(z+22.))
    upper = ramp(1020., 1196., y)*(1.-ramp(1267., 1319., y))
    waist = ramp(888., 965., y)*(1.-ramp(1050., 1174., y))
    back = 1.-ramp(-62., 18., x)
    t = np.arange(24)[None,:]*np.pi/12
    i = np.arange(17)[:,None]
    pleat = 2.9*np.sin(4*t-.49*i)+1.7*np.cos(5*t+.91*i)
    tension = side*(upper*.52+waist)
    q[chest,2] += np.sign(z+22.)*side*((7.1-guest)*upper-3.5*waist+pleat*tension)
    q[chest,0] += (upper*(-9.7*back+side*3.1)-waist*4.3*back+
                    (1.-2.*back)*pleat*tension)
    q[chest,1] += tension*(6.4*np.sin(t*2+.71*i)-4.1*np.sin(3*t-.63*i))


def sleeve(arm, guest):
    # The inner edge at the elbow must not reverse as it wraps around
    # a tighter radius than the wool's thickness. Loft between separate
    # extensor and flexor tracks; redistribute the fabric into the sides.
    rings = loop(arm, 15, 12)
    theta = np.arange(12)*np.pi/6
    c, s = frame(theta)
    centre = np.array([
        [65,1327,91,25,23],[66,1313,111,44,46],[65,1294,135,56,56],
        [64,1269,151,63,62],[61,1240,166,67,64],[60,1208,184,66,60],
        [58,1173,203,63,57],[57,1139,218,56,52],[57,1112,225,54,52]
    ],float)
    scale = 1.-guest*.132
    centre[:,2] -= guest*np.array([17,17,15,12,10,7,4,2,1])
    for k,(x,y,z,a,d) in enumerate(centre):
        gather = ramp(3,8,k)
        # Front shoulder descends into the armpit, back cap extends
        # under the yoke. A bias cut softens each horizontal silhouette.
        taper = 1.-.085*c*np.sin(k*.46)
        ripple = (1.17+2.17*gather)*np.sin(3*theta-.76*k)
        seam = np.cos(2*theta+.48*k)
        q[rings[k],0] = x+scale*c*(a*taper+ripple)
        q[rings[k],2] = z-scale*s*(d+.67*ripple+2.4*seam)
        q[rings[k],1] = y-((4.+5.7*ramp(1,5,k))*(1.-gather))*s+(2.+5.2*gather)*seam
    for k,(ox,oy,ix,iy,z,w) in enumerate([
            (9,1084,110,1104,231,52),(18,1051,112,1096,236,48),
            (34,1023,114,1090,239,47),(56,1004,118,1086,239,46),
            (83,995,124,1084,238,45),(108,998,132,1084,235,42)]):
        exposed = 1.-ramp(.22,.93,c)
        fold = (2.11*np.sin(3*theta-k*.72)+1.67*np.cos(2*theta+.66*k))*exposed
        q[rings[k+9],0] = (ox+ix)*.5+(ix-ox)*.5*c*scale+fold
        q[rings[k+9],1] = (oy+iy)*.5+(iy-oy)*.5*c*scale-1.31*fold
        q[rings[k+9],2] = z-scale*s*(w+fold)
    far = loop(arm+180, 14, 12)
    back = [
        (39,1310,-119,26,27),(38,1294,-147,45,43),(38,1271,-177,56,54),
        (33,1246,-199,62,60),(30,1213,-224,62,59),(37,1183,-254,58,56),
        (47,1159,-277,57,54),(54,1141,-296,54,51),(63,1126,-311,56,53),
        (72,1111,-327,52,49),(82,1101,-343,54,49),(94,1093,-360,48,47),
        (108,1088,-376,45,43),(122,1087,-393,40,39)]
    transported([(x,y,z+guest*max(0,14-2*i),a*scale,d*scale)
                 for i,(x,y,z,a,d) in enumerate(back)],far,[1.,0.,0.],2.84)


def cuff_and_arm(arm, guest):
    # Outer turn, inner fold, lip and inset. The seam threads travel
    # with the actual rolled surface; they cannot detach on an upstroke.
    cuff = loop(arm+348,7,10)
    height = 1.-.126*guest
    path = [(89,1036,238,43),(96,1040,237,51),(104,1045,235,53),
            (115,1052,233,49),(127,1059,231,52),(135,1064,230,48),
            (137,1065,230,40)]
    transported([(x,y,z,r*height,r*height*.99) for x,y,z,r in path],
                cuff,[0.,1.,0.],1.35)
    if not guest:
        for seam in range(2):
            ids = loop(11132+seam*20,5,4)
            # The two parallel threads follow adjacent cuff facets.
            a = q[cuff[3, [9,8,7,6,5]]]
            b = q[cuff[4, [9,8,7,6,5]]]
            t = .11+.46*seam
            edge = a+(b-a)*t
            axis = unit(b-a)
            facing = unit(edge-edge.mean(axis=0)+[0.,0.,30.])
            points = edge+.23*facing
            q[ids] = points[:,None]+.62*np.stack([axis,-facing,-axis,facing],axis=1)
    far = loop(arm+418,7,10)
    transported([(x,y,z,r*height,r*height) for x,y,z,r in [
        (98,1090,-364,43),(102,1089,-370,52),(108,1088,-378,53),
        (114,1087,-386,50),(121,1086,-394,53),(126,1086,-401,51),
        (128,1086,-403,41)]],far,[0.,1.,0.],1.4)
    # Preserve the watch, bangle and palm contact, pronate the radius
    # smoothly towards the wrist. Traces of paired muscle bellies live
    # on opposite sides of the section rather than a spherical swelling.
    fore = loop(arm+488,9,11)
    path = [(106,1048,236,32,30),(126,1059,233,39,38),(145,1071,230,40,39),
            (169,1085,225,39,37),(202,1104,218,34,33),(234,1122,210,29,29),
            (255,1134,205,26.9,26),(275,1144,200,26.2,22.8),(296,1150,195,24,21)]
    transported([(x,y,z,a-guest*1.5,d-guest) for x,y,z,a,d in path],
                fore,[0.,1.,0.],1.86 if guest else 0.)
    theta = np.arange(11)*2*np.pi/11
    for k in range(2,7):
        palm = ramp(2,6,k)
        bulge = (2.47-1.48*palm)*np.sin(2*theta-.37*k)
        ray = unit(q[fore[k]]-q[fore[k]].mean(axis=0))
        q[fore[k]]+=ray*bulge[:,None]
    # The free arm is planted. The radius flattens against the counter.
    resting = loop(arm+587,9,11)
    transported([(x,y,z,a,d) for x,y,z,a,d in [
        (103,1088,-372,32,34),(124,1087,-401,39,40),(142,1086,-426,40,39),
        (158,1083,-445,38,36),(178,1079,-465,34,32),(200,1073,-481,30,29),
        (221,1069,-490,26,26),(236,1066,-494,25,23),(246,1064,-495,22,21)
    ]],resting,[0.,1.,0.],1.65 if guest else 0.)


def seam_normals(chest, arm, normals):
    # Match tangent planes across independent sections at the armhole.
    # Only share with nearby outward-facing surfaces of the same linen.
    yoke = chest[8:15].ravel()
    near = np.r_[arm:arm+72,arm+180:arm+240]
    delta = q[near,None]-q[yoke][None]
    d2 = (delta**2).sum(2)
    cosine = normals[near] @ normals[yoke].T
    weights = (1./(d2+540.)**2)*ramp(-.28,.62,cosine)
    a = unit(weights @ normals[yoke])
    b = unit(weights.T @ normals[near])
    s = (.72*(1.-ramp(11.,63.,np.sqrt(d2.min(1)))))[:,None]
    t = (.42*(1.-ramp(12.,54.,np.sqrt(d2.min(0)))))[:,None]
    normals[near] = unit(normals[near]*(1.-s)+s*a)
    normals[yoke] = unit(normals[yoke]*(1.-t)+t*b)


def exposure(arm):
    # Stamp a soft contact falloff under each turn of the cuff and on
    # its inside. Leave the forearm's outward, lamp-facing plane clear.
    for offset, sides, values in [
        (0,12,[216,226,238,241,242,240,228,232,215,221,215,219,216,190,156]),
        (180,12,[214,225,232,230,229,228,213,222,214,224,218,211,193,164]),
        (348,10,[145,198,232,215,238,236,177]),
        (418,10,[141,206,231,216,235,237,182]),
        (488,11,[123,151,219,247,250,246,197,202,188]),
        (587,11,[120,181,246,250,250,249,246,229,163])]:
        rows = loop(arm+offset,len(values),sides)
        old = v[rows,14]
        amount = .81 if offset<488 else .66
        v[rows,14]=np.rint((1.-amount)*old+amount*np.asarray(values)[:,None])
    if arm==3498:
        v[11132:11172,14]=235


def roll_cap(chest,arm,normals,guest):
    # A common shoulder normal field on both islands. This is evaluated
    # just at the shoulder seam, never down on the loose hanging folds.
    for side,sleeve_ids in [(1,np.arange(arm,arm+84)),(-1,np.arange(arm+180,arm+252))]:
        panel = chest[8:15].ravel()
        ids = np.r_[panel,sleeve_ids]
        x,y,z = q[ids].T
        lateral = (z+22.)*side
        weight = ramp(1168.,1268.,y)*ramp(72.,126.,lateral)
        weight *= (1.-ramp(204.,265.,lateral))*(1.-ramp(1300.,1336.,y))
        local = np.column_stack([x-(56.+9.*side), .83*(y-1227.),
                                 .70*side*(lateral-111.+guest*7.)])
        target=unit(local/scale[ids])
        mix = (.84*weight)[:,None]
        normals[ids]=unit(normals[ids]*(1.-mix)+target*mix)
        v[ids,14]=np.rint(v[ids,14]*(1.-weight)+235.*weight)


def inspect(arm):
    for offset, count in [(0,180),(180,168),(348,70),(418,70),(488,99),(587,99)]:
        start=arm+offset
        faces=tri[((tri>=start)&(tri<start+count)).all(axis=1)]
        tree=BVHTree.FromPolygons(q.tolist(),faces.tolist(),all_triangles=True)
        overlaps=tree.overlap(tree)
        if overlaps:
            print('Intersection',start,len(overlaps),
                  [[list(map(int,faces[f]-start)) for f in indices] for indices in overlaps[:2]])


if __name__=='__main__':
    args = sys.argv[sys.argv.index('--')+1:]
    source,target = map(Path,args[:2])
    assert source.resolve()!=target.resolve()
    buf = bytearray(gzip.decompress(source.read_bytes()))
    assert buf[:4]==b'SCN1' and buf[8:12]==b'KNP2'
    n,count = struct.unpack_from('<HH',buf,12)
    v = np.frombuffer(buf,'u1',16*n,16).reshape(-1,16)
    tri = np.frombuffer(buf,'<u2',count*3,16+16*n).reshape(-1,3)
    orig = v.copy()
    b = (v[:,9]>=16)[:,None]
    offset = np.where(b,[2255.,764.,975.],[1353.,764.,940.])
    scale = np.where(b,[-1.,.93,1.],[1.,1.,1.])
    anchor = np.array([0.,764.,0.])
    p = v[:,:6].copy().view('<i2')/12.
    q = (p-offset)/scale+anchor
    for trunk_id,arm,guest in [(2648,3498,0),(7925,8751,1)]:
        chest = loop(trunk_id,17,24)
        trunk(chest,guest)
        sleeve(arm,guest)
        cuff_and_arm(arm,guest)
        exposure(arm)
        inspect(arm)
    pos = np.rint(((q-anchor)*scale+offset)*12.)/12.
    changed = np.any(abs(pos-p)>.01,axis=1)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mesh = bpy.data.meshes.new('Seated fittings')
    mesh.from_pydata(pos.tolist(),[],tri.tolist())
    mesh.update()
    normals=np.empty((n,3),dtype=np.float32)
    mesh.vertices.foreach_get('normal',normals.ravel())
    for trunk_id,arm in [(2648,3498),(7925,8751)]:
        seam_normals(loop(trunk_id,17,24),arm,normals)
        roll_cap(loop(trunk_id,17,24),arm,normals,int(arm>8000))
    v[changed,:6]=np.rint(pos[changed]*12.).astype('<i2').view('u1')
    v[changed,6:9]=np.rint(normals[changed]*127.).astype('i1').view('u1')
    moved = np.any(v!=orig,axis=1)
    assert np.all(np.isin(v[moved,9]%16,[1,4,5,6]))
    assert np.all(np.isin(v[moved,10],[0,1,5]))
    assert np.array_equal(v[:,9:14],orig[:,9:14]) and np.array_equal(v[:,15],orig[:,15])
    print('Seated arms',moved.sum(),'adjusted vertices;',n,count)
    target.write_bytes(gzip.compress(buf,9,mtime=0))
    if len(args)>2:
        ob=bpy.data.objects.new('Aya fittings',mesh)
        bpy.context.collection.objects.link(ob)
        ob.scale=(.001,)*3
        ob.rotation_euler.x=np.pi/2
        for label,indices in [('Shoulder pin',np.r_[3498:3522,8751:8775]),
                              ('Cuff',np.r_[3846:3916,9099:9169]),
                              ('Elbow',np.r_[3594:3678,8847:8931])]:
            ob.vertex_groups.new(name=label).add(indices.tolist(),1.0,'REPLACE')
        bpy.ops.wm.save_as_mainfile(filepath=str(Path(args[2]).resolve()))
