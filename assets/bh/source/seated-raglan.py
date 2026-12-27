"""Offline Blender sleeve refit. Input after bar-tailoring.py.
blender -b -t 4 --python-exit-code 1 --python seated-raglan.py -- master.bin target.bin
Unchanged topology, draw ranges, wrists, rolled cuffs and facial scans.
"""
from pathlib import Path
import gzip,struct,sys
import bpy
import numpy as np


def unit(v):
    return v/np.maximum(1.e-8,np.linalg.norm(v,axis=-1,keepdims=True))


def ramp(a,b,t):
    x=np.clip((t-a)/(b-a),0,1)
    return x*x*(3.-2.*x)


def new_cut(start,arm,b):
    # In each local coordinate frame the drink is at +Z. Shift width
    # from torso to upper sleeve. The shirt front, collar and necklace
    # stay put; draw the armhole in over the ribcage.
    chest=np.arange(start,start+408).reshape(-1,24)
    x,y,z=q[chest].transpose(2,0,1)
    lateral=ramp(64.,165.,abs(z+25.))
    side=lateral*ramp(1040,1250,y)*(1-ramp(1287,1344,y))
    q[chest,2]-=side*np.sign(z+25.)*(32 if not b else 19)
    q[chest,1]-=side*(11 if not b else 7)
    # The old AO was baked where the cap crossed the chest. Ease that
    # hard dark stripe out at the new seam, retain armpit occlusion.
    roll=lateral*ramp(1160,1272,y)
    v[chest,14]=np.rint(v[chest,14]*(1.-roll)+222.*roll)
    # Cap the deltoid with six horizontal bands. Keep the crown buried
    # in the yoke and the outermost fibres clear of the chest on a reach.
    rows=np.arange(arm,arm+180).reshape(-1,12)
    near=np.array([
        [72,1328,89,27,22],[73,1313,111,48,45],[74,1291,137,64,62],
        [75,1258,160,70,65],[71,1214,184,66,61],[66,1171,205,61,57],
        [62,1140,219,61,56],[61,1123,224,57,52],[60,1105,228,60,55],
        [59,1087,231,56,52],[59,1068,235,59,55],[63,1045,240,55,51],
    ],float)
    if b:
        near[:,2]-=[15,17,14,10,7,3,1,0,0,0,0,0]
        near[:,3:]*=.87
    angle=np.arange(12)*np.pi/6.
    c=np.cos(angle)
    s=np.sin(angle)
    for k,(cx,cy,cz,rx,rz) in enumerate(near):
        # A raised outer edge rounds off the cap. Below the biceps the
        # diagonal gather turns into the original wrist-facing elbow.
        tuck=ramp(3,10,k)
        fold=np.sin(3*angle+k*.92)*(1.32+tuck*1.77)
        q[rows[k],0]=cx+(rx+fold)*c
        q[rows[k],2]=cz-(rz+fold)*s
        q[rows[k],1]=cy-[3.,4.,2.,5.,11.,12.,10.,10.,9.,8.,7.,5.][k]*s + (2.+4.*tuck)*np.sin(2*angle+k*.88)
        v[rows[k],14]=np.rint((1.-tuck)*227+tuck*v[rows[k],14])
    # Far upper arm travels down to a fixed elbow at the bar. Retain
    # its transported sections while blending them up under the yoke.
    far=np.arange(arm+180,arm+348).reshape(-1,12)
    q[far[:6],2]-=(1.-1.38*b)*np.array([0,7,13,13,11,5])[:,None]
    q[far[:6],1]+=np.array([19,17,11,6,2,0])[:,None]
    # Never change the wrist, elbow cuff, or forearm loops.
    assert np.all(v[rows,9]==4+b*16) and np.all(v[far,9]==6+b*16)
    assert np.all(v[chest,9]==1+b*16)


source,target=map(Path,sys.argv[sys.argv.index('--')+1:])
assert source.resolve()!=target.resolve()
buf=bytearray(gzip.decompress(source.read_bytes()))
assert buf[:4]==b'SCN1' and buf[8:12]==b'KNP2'
n,count=struct.unpack_from('<HH',buf,12)
v=np.frombuffer(buf,'u1',16*n,16).reshape(-1,16)
tri=np.frombuffer(buf,'<u2',count*3,16+16*n).reshape(-1,3)
orig=v.copy()
b=(v[:,9]>=16)[:,None]
offset=np.where(b,[2255.,764.,975.],[1353.,764.,940.])
scale=np.where(b,[-1.,.93,1.],[1.,1.,1.])
anchor=np.array([0.,764.,0.])
p=v[:,:6].copy().view('<i2')/12.
q=(p-offset)/scale+anchor
new_cut(2648,3498,0)
new_cut(7925,8751,1)
pos=(q-anchor)*scale+offset
changed=np.any(abs(pos-p)>.01,axis=1)
mesh=bpy.data.meshes.new('Seated sleeve seams')
mesh.from_pydata(pos.tolist(),[],tri.tolist())
mesh.update()
norm=np.empty((n,3),dtype=np.float32)
mesh.vertices.foreach_get('normal',norm.ravel())
old=v[:,6:9].copy().view('i1')/127.
norm*=np.where((old*norm).sum(1,keepdims=True)<0.,-1.,1.)
norm=unit(.91*norm+.09*old)
# Blend the seam normals with the adjacent fabric. Preserve the round
# silhouette on the outer side of each sleeve.
for a,c in [(3498,2648),(8751,7925)]:
    rings=np.arange(a,a+72)
    yoke=np.arange(c+24*8,c+408)
    delta=q[rings,None]-q[yoke][None]
    d2=(delta**2).sum(2)
    guide=unit((1./(d2+420.)**2)@norm[yoke])
    blend=.89*(1.-ramp(12.,74.,np.sqrt(d2.min(1))))[:,None]
    norm[rings]=unit(norm[rings]*(1.-blend)+blend*guide)
v[changed,:6]=np.rint(pos[changed]*12.).astype('<i2').view('u1')
v[changed,6:9]=np.rint(norm[changed]*127.).astype('i1').view('u1')
moved=np.any(v!=orig,axis=1)
assert np.all(np.isin(v[moved,9]%16,[1,4,6]))
assert np.all(np.isin(v[moved,10],[0,5]))
assert np.array_equal(v[:,9:14],orig[:,9:14])
print('Seated raglan',moved.sum(),'vertices adjusted,',n,count)
target.write_bytes(gzip.compress(buf,9,mtime=0))
