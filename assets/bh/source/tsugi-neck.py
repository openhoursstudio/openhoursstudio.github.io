"""Tsugi. Fit the neck and collar after Kasumi. Maintain SCN1 indices.
blender -b --factory-startup --python-exit-code 1 -P tsugi-neck.py -- in out
Lengths in mm, actor frame +Z towards nose. Inputs are never overwritten.
"""
import gzip
import struct
import sys
from pathlib import Path
import bpy
import numpy as np


def ramp(a,b,x):
    t = np.clip((x-a)/(b-a), 0., 1.)
    return t*t*(3.-2.*t)


def shape(q,v,i):
    # The first and last pairs of rows are buried in the clavicle and skull.
    joint=17 if i==3 else 1
    rings=np.flatnonzero((v[:,9]==joint)&(v[:,10]==1)).reshape(11,20)
    p=q[rings]
    x,y,z=p.transpose(2,0,1)
    nape=1.-ramp(22.,82.,z)
    front=ramp(74.,118.,z)
    side=ramp(11.,45.,abs(x))
    # Rebuild the rear slope from upper trapezius, up behind the ear,
    # leaving a shallow hollow at C3. Register at the true occipital
    # edge rather than carrying a constant radius under the jaw.
    mask=ramp(1339.,1371.,y)*(1.-ramp(1445.,1450.,y))
    high=ramp(1381.,1436.,y)
    width=(.97,1.,1.,.72,.69)[i]
    rear=(4.,4.,5.,4.,3.)[i]
    root=1.-ramp(1359.,1404.,y)
    mastoid=np.exp(-((y-1420.)/23.)**2-((z-58.)/23.)**2)
    belly=np.exp(-((y-1394.)/26.)**2)
    # The anterior surface runs up under the jaw instead of forward
    # into the chin. Twin sternocleidomastoids bracket the thyroid.
    tendon=np.exp(-((z-106.+.83*(y-1376.))/17.)**2)*side
    hollow=np.exp(-((z-87.+.86*(y-1376.))/13.)**2)*side
    x+=np.sign(x)*width*mask*side*(3.25*root+2.6*tendon-2.0*hollow+2.4*mastoid-2.5*front*belly)
    z-=mask*(nape*(.83+1.6*root+rear*high)+front*(3.65*belly-2.*root)*width)
    z+=mask*width*(.72*tendon+.88*np.exp(-((y-1383.)/8.)**2)*front)
    # Smooth the redistributed width where it meets the skull. The
    # vertices shared by automated shoulder and atlas checks stay put.
    p[3:9]=.72*p[3:9]+.14*(p[2:8]+p[4:10])
    q[rings]=p
    # The old straight band exposed a cap across the knit and cast the
    # same flat shadow from every direction. Raise the nape, rake the
    # sides and inset just the upper roll. Pin the chest seam.
    start,rows,n=((3224,3,12),(3056,3,14),(3108,3,12),(8333,4,14),(3160,3,12))[i]
    cloth=np.arange(start,start+rows*n).reshape(rows,n)
    assert np.all(v[cloth,9]==joint) and np.all(v[cloth,10]==(5 if i==3 else 0))
    p=q[cloth]
    x,y,z=p.transpose(2,0,1)
    t=np.linspace(0.,1.,rows)[:,None]
    nape=1.-ramp(8.,102.,z)
    side=ramp(12.,64.,abs(x))
    front=ramp(67.,126.,z)
    lift=(7.,8.,10.,8.,8.)[i]
    # Keep the rise of each shirt different. The knit hugs the neck
    # while shirt collars leave room for the tie knot and the wings.
    y+=t*((1.-front)*lift*(.76+.24*nape)+side*(1.9*np.sin(.097*z)-1.4*np.sin(.052*x)))
    z+=t*t*(1.6*side-(6.,5.,4.,5.,7.)[i]*front+(0.,-3.,-4.,2.,3.)[i]*nape)
    x*=1.+(.069,.045,.077,-.071,-.147)[i]*t*t+.039*np.sin(t*np.pi)
    # A softer occlusion gradient through the shadow cast by the cloth.
    v[cloth[-1],14]=np.rint(.55*v[cloth[-1],14]+.45*202.)
    v[rings[3:9],14]=np.rint(.31*v[rings[3:9],14]+.69*221.)
    q[cloth]=p
    return np.r_[rings[2:9].ravel(),cloth[1:].ravel()]


def bake(data,roles):
    b=bytearray(data)
    magic,end,sig,n,t=struct.unpack_from('<4sI4sHH',b)
    assert magic==b'SCN1' and sig in (b'KNP1',b'KNP2')
    v=np.frombuffer(b,'u1',16*n,16).reshape(n,16)
    p=v[:,:6].copy().view('<i2')/12.
    orig=p.copy()
    tri=np.frombuffer(b,'<u2',3*t,16+16*n).reshape(-1,3)
    for i in roles:
        seat=i in (1,3)
        if seat:
            origin=[2255.,764.,975.] if i==3 else [1353.,764.,940.]
            scale=[-1.,.93,1.] if i==3 else [1.,1.,1.]
            q=((p-origin)/scale+[0.,764.,25.])[:,::-1].copy()
        else:q=p.copy()
        ids=shape(q,v,i)
        if seat:q=(q[:,::-1]-[0.,764.,25.])*scale+origin
        p[ids]=np.rint(q[ids]*12.)/12.
        touched=tri[np.isin(tri,ids).any(1)]
        def crosses(points):
            a,c,d=points[touched].transpose(1,0,2)
            return np.cross(c-a,d-a)
        before,after=crosses(orig),crosses(p)
        ratios=np.sum(after*before,1)/np.maximum(.00001,np.sum(before**2,1))
        assert np.min(ratios)>.08,(i,np.min(ratios))
        print(('Bar','Kei','Hotaru','Nao','Kaede')[i],len(touched),'triangles checked. Min projected area ratio',np.min(ratios))
    changed=np.any(abs(p-orig)>.04,1)
    # Compute angle-weighted normals from the exact quantised skin.
    mesh=bpy.data.meshes.new("Tsugi / cervical fit")
    mesh.from_pydata((p*.001).tolist(),[],tri.tolist())
    mesh.update()
    normals=np.empty((n*3,),np.float32)
    mesh.vertices.foreach_get('normal',normals)
    bpy.data.meshes.remove(mesh)
    fitted=normals.reshape(-1,3)
    old=v[:,6:9].view('i1').astype(float)/127.
    fitted*=np.where(np.sum(old*fitted,1)<0.,-1.,1.)[:,None]
    weight=np.where(v[:,10]==1,.85,.58)[:,None]
    new=old+(fitted-old)*weight
    new/=np.maximum(1.e-8,np.linalg.norm(new,axis=-1,keepdims=True))
    v[changed,:6]=np.rint(p[changed]*12.).astype('<i2').view('u1')
    v[changed,6:9]=np.rint(new[changed]*127.).astype('i1').view('u1')
    return bytes(b)


if __name__=='__main__':
    src,out=map(Path,sys.argv[sys.argv.index('--')+1:])
    assert src.resolve()!=out.resolve()
    out.mkdir(exist_ok=True,parents=True)
    for name in ('kanpai.bin','bartender.bin','chef.bin'):
        data=gzip.decompress((src/name).read_bytes())
        if name=='chef.bin':
            mid=8+struct.unpack_from('<I',data,4)[0]
            data=data[:8]+bake(data[8:mid],[2])+bake(data[mid:],[4])
        else:data=bake(data,[1,3] if name=='kanpai.bin' else [0])
        (out/name).write_bytes(gzip.compress(data,9,mtime=0))
