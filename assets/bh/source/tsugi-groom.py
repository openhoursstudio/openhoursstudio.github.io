"""Fit five captured hair masses and rebind their guide ribbons.
Blender -b --factory-startup --python-exit-code 1 -P tsugi-groom.py -- KASUMI TSUGI_HAIR
Input is the unmodified set of SCN1 plates at 5c84318. Run once before tailoring.
"""
from pathlib import Path
import gzip
import struct
import sys

import bpy
import numpy as np


def ease(a, b, x):
    t = np.clip((x-a)/(b-a), 0., 1.)
    return t*t*(3.-2.*t)


def unit(x):
    return x / np.maximum(1e-10, np.linalg.norm(x, axis=-1, keepdims=True))


def fit(p, u, v, role):
    # Measurements in mm, actor local +Z forward. Work on the actual
    # surface also seen in the compact LOD without any accessory strips.
    x, y, z = p.transpose(2, 0, 1)
    d = abs(u-.5)
    side = np.sign(u-.5)
    top = 1.-ease(.136, (.221, .253, .233, .217, .161)[role], v)
    back = ease(.20, .43, d)
    # A short swept section over the parting, fading before the first
    # photographed baby hairs. The crest on the lower bobs used to be
    # flattened into the temple by the high-register scan.
    rise = [4.1, 4.7, 5.7, 13., 11.6][role]
    part = [-7., -49., 49., -8., 26.][role]
    crown = top + (1.-top)*back*(1.-ease(.20, .56, v))
    seam = np.exp(-((x-part-.19*z)/13.)**2)
    sweep = np.tanh((x-part)/27.) * [0., .18, -.18, -.11, -.22][role]
    roll = (.82+.18*np.sin(.043*x+.5*role-.025*z))
    pad = crown*(rise*(1.+sweep)-seam*(3.4 if role>=3 else .9))
    q = p.copy()
    q[:,:,1] += pad*(.79+.21*roll)
    q[:,:,0] += crown*x*(.068 if role >= 3 else .025)
    q[:,:,2] += crown*z*(.053 if role >= 3 else .013)
    # No temporal lift over an ear. Give the curly crop its own broken
    # silhouette, a softer silver part to the two older men.
    if role < 3:
        width = ease(.242,.316,d) * ease(.436,.258,v)
        flow = np.cos(.14*x+.072*y)*np.sin(.14*z+.08*y)
        push = (1.85+1.48*flow if role==0 else .86+.82*flow)
        q += (push*np.maximum(top,width))[:,:,None]*unit(p)
        return q

    # Bias the kaede cut to the tucked ear. Roll the volume down and
    # back underneath instead of stretching it to a rectangular corner.
    edge = (np.where(side<0, .224, .2) if role==3 else
            np.where(side<0, .238, .314+.022*ease(.35,.52,v)))
    mass = ease(edge,edge+.07,d)*ease(.065,.295,v)*(1.-ease(.838,.94,v))
    weight = mass*ease(.445,.682,v)
    # Untangle the zigzag in the turn left by the captured garment.
    # Preserve the pole and meridian so UV-equivalent samples cannot part.
    k = (weight*.15+.064*mass)[:,:,None]
    for _ in range(3):
        h = np.roll(q,1,1)+np.roll(q,-1,1)-2*q
        w = np.roll(q,1,0)+np.roll(q,-1,0)-2*q
        q += k*(.86*h+.61*w)
        q[:,0] = q[:,-1] = .5*(q[:,0]+q[:,-1])
    terminal = ease(.534,.748,v)
    bend = np.cos(44.*u+v*4.)+.36*np.cos(81.*u-5.*v)
    brim = np.exp(-((v-.687)/.104)**2)
    flank = ease(.208,.336,d)*(1.-ease(.36,.455,d))
    roll = np.exp(-((v-.398)/.211)**2)
    # Largest width above the jaw. Slim the ends and introduce a shallow
    # diagonal cut with a few clusters breaking the rim.
    q[:,:,0] += mass*side*(5.6*roll+1.76*bend-(5.+2.4*flank)*terminal)
    q[:,:,1] += weight*((5.+2.6*bend+2.*side)*flank+2.1*brim+1.6*back)
    q[:,:,2] -= mass*(.92+2.*flank-.93*bend)*terminal
    # Vary the turn at the rear without changing the UV seam.
    q[:,0] = q[:,-1] = .5*(q[:,0]+q[:,-1])
    return q


def cards(p, q, uv, u, v, role):
    # Reconstruct the sampling position (the dyed patch differs from the
    # root on the last row). Transfer the centre of each ribbon as one
    # point to avoid fattening sub-mm tips at the underside of the cut.
    k = np.arange(len(uv))//14
    r = ((np.arange(len(uv))//2)%7)/6.
    bob = role >= 3
    long = bob & ((k%28)>=10)
    a, b = np.repeat(uv.reshape(-1,2,2).mean(axis=1),2,axis=0).T
    b = b + r**3*np.where(long,.066,.021)
    i = np.clip(np.searchsorted(u,a)-1,0,53)
    j = np.clip(np.searchsorted(v,b)-1,0,41)
    s = np.clip((a-u[i])/(u[i+1]-u[i]),0.,1.)[:,None]
    t = np.clip((b-v[j])/(v[j+1]-v[j]),0.,1.)[:,None]
    d = q-p
    return ((1.-np.maximum(s,t))*d[j,i] + np.minimum(s,t)*d[j+1,i+1]
          + np.maximum(0.,t-s)*d[j+1,i] + np.maximum(0.,s-t)*d[j,i+1])


def chart(data, indices):
    t = data[indices,11:14].astype(int)
    return np.column_stack((16*t[:,0]+(t[:,2]>>4),16*t[:,1]+(t[:,2]&15)))/4095.


def shell(name, p, q, uv, quads, role):
    # Save the original bind and the editable target. Read back the
    # evaluated target and use Blender's angle-weighted vertex normals.
    def zup(a):
        return a[:,[0,2,1]]*np.array([.001,-.001,.001])
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(zup(p).tolist(),[],quads)
    mesh.update()
    ob = bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(ob)
    ob.location.x = .314*(role-2)
    layer = mesh.uv_layers.new(name='Capture')
    for loop in mesh.loops:
        u,v = uv[loop.vertex_index]
        layer.data[loop.index].uv = (u,1.-v)
    mesh.polygons.foreach_set('use_smooth',np.ones(len(quads),dtype=bool))
    ob.shape_key_add(name='Original')
    key = ob.shape_key_add(name='Comb',from_mix=False)
    key.data.foreach_set('co',zup(q).astype('f').ravel())
    key.value = 1.
    ob.data.update()
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()
    m = ob.evaluated_get(dg).data
    xyz = np.empty(len(q)*3,np.float32)
    n = np.empty_like(xyz)
    m.vertices.foreach_get('co',xyz)
    m.vertices.foreach_get('normal',n)
    xyz = xyz.reshape(-1,3)[:,[0,2,1]]*np.array([1000.,1000.,-1000.])
    assert np.max(abs(xyz-q)) < .0001
    return xyz,n.reshape(-1,3)[:,[0,2,1]]*np.array([1.,1.,-1.])

def bake(b, roles):
    raw = bytearray(b)
    sig, size, kind, n = struct.unpack_from('<4sI4sH',raw,0)
    assert sig==b'SCN1' and kind in [b'KNP1',b'KNP2'] and size>n*16
    data = np.frombuffer(raw,'u1',n*16,16).reshape(n,16)
    for role in roles:
        name = ['Bar','Kei','Hotaru','Nao','Kaede'][role]
        actor = data[:,9]//16 == int(role==3)
        face = np.flatnonzero(actor & (data[:,10]==10))[:43*55]
        hair = np.flatnonzero(actor & (data[:,10]==13))
        assert len(hair)==14*(56 if role>=3 else 48)
        uv = chart(data,face)
        grid = uv.reshape(43,55,2)
        u,v = grid[0,:,0],grid[:,0,1]
        assert min(np.diff(v))>0 and min(np.diff(u))>0
        seated = role in (1,3)
        origin = [2255.,764.,975.] if role==3 else [1353.,764.,940.]
        scale = np.array([-1.,.93,1.] if role==3 else [1.,1.,1.])
        def points(ids):
            p = data[ids,:6].copy().view('<i2')/12.
            if seated:
                p = ((p-origin)/scale+[0.,764.,25.])[:,::-1].copy()
            return p-[0.,1508.,99.]

        def apply(ids, p, q, quads, label, factor):
            xyz,normal = shell(name+' '+label,p,q,chart(data,ids),quads,role)
            moved = np.linalg.norm(xyz-p,axis=-1)
            use = moved>.042
            xyz += [0.,1508.,99.]
            if seated:
                xyz = (xyz[:,::-1]-[0.,764.,25.])*scale+origin
                normal = normal[:,::-1]/scale
            old = data[ids,6:9].view('i1').astype(float)/127.
            normal = unit(normal)
            normal *= np.where(np.sum(normal*old,axis=1)<0.,-1.,1.)[:,None]
            f = ease(.02,3.8,moved)[:,None]*factor
            normal = unit(old*(1.-f)+normal*f)
            data[ids[use],:6] = np.rint(xyz[use]*12.).astype('<i2').view('u1')
            data[ids[use],6:9] = np.rint(normal[use]*127.).astype('i1').view('u1')
            print(name, label, 'moved', use.sum(), 'max mm', round(moved.max(),3))

        p = points(face).reshape(43,55,3)
        q = fit(p,*grid.transpose(2,0,1),role)
        keep = (abs(uv[:,0]-.5)<.19)&(uv[:,1]>.285)
        assert np.allclose(p.reshape(-1,3)[keep],q.reshape(-1,3)[keep])
        assert np.linalg.norm(q-p,axis=2).max()<26.
        quads = [(a,a+55,a+56,a+1) for row in range(42)
                 for a in range(55*row,55*row+54)]
        apply(face,p.reshape(-1,3),q.reshape(-1,3),quads,'Crown',.82)
        # Check both halves of every quad after final KNP rounding.
        # Degenerate triangles at the original pole carry no area.
        def winding(surface):
            a,b,c,d = surface[np.asarray(quads)].transpose(1,0,2)
            return np.stack((np.cross(b-a,c-a),np.cross(c-a,d-a)))
        packed = points(face)
        assert np.all(np.sum(winding(p.reshape(-1,3))*winding(packed),axis=-1)>=0.)
        assert np.array_equal(packed[keep],p.reshape(-1,3)[keep])
        print(name, 'packed scalp vertices moved',
              np.any(packed!=p.reshape(-1,3),axis=-1).sum())
        locks = points(hair)
        delta = cards(p,q,chart(data,hair),u,v,role)
        quads = [(a,a+1,a+3,a+2) for a in range(0,len(hair),2) if a%14<12]
        apply(hair,locks,locks+delta,quads,'Ribbons',.41)
    return bytes(raw)


if __name__ == '__main__':
    src,out = [Path(s).resolve() for s in sys.argv[sys.argv.index('--')+1:]]
    assert src != out
    out.mkdir(exist_ok=True,parents=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for key,roles in [('kanpai',[1,3]),('bartender',[0]),('chef',[2,4])]:
        path = key+'.bin'
        data = gzip.decompress((src/path).read_bytes())
        if key=='chef':
            mid = 8+struct.unpack_from('<I',data,4)[0]
            result = data[:8]+bake(data[8:mid],[2])+bake(data[mid:],[4])
        else:
            result = bake(data,roles)
        assert len(data)==len(result)
        (out/path).write_bytes(gzip.compress(result,9,mtime=0))
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'TsugiGroom.blend'),compress=True)
