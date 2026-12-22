"""Refit the bar cast's wardrobe to the existing SCN1 plates.
blender -b --factory-startup -t 4 --python-exit-code 1 --python bar-tailoring.py -- input output
The vertex, triangle, split and detail orders are invariant. Units are mm.
"""
import gzip
import struct
import sys
from pathlib import Path
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree


def unit(v):
    return v / np.maximum(1.e-8, np.linalg.norm(v, axis=-1, keepdims=True))


def ramp(a,b,x):
    f=np.clip((x-a)/(b-a),0.,1.)
    return f*f*(3.-2.*f)


def necklace(q,v,tri):
    # Work in the unscaled frame of the seated diner. The same torso
    # hinge drives the knit, the chain and the pendant through the toast.
    rings=np.arange(12184,12219).reshape(7,5)
    assert np.all(v[rings,9:11]==[17,3]) and np.all(v[rings,15]==1)
    cloth=(v[:,9]==17)&(v[:,10]==5)
    tree=BVHTree.FromPolygons(q.tolist(),tri[cloth[tri].all(1)].tolist(),all_triangles=True)
    centers=np.array([[-57.,1349.,91.],[-70.,1301.,122.],[-54.,1257.,156.],
                      [-24.,1233.,164.],[29.,1258.,156.],[68.,1300.,122.],[74.,1341.,100.]])
    for k,c in enumerate(centers):
        x,y,z=c
        if k in (0,6):
            # Disappear under the raised collar at the back.
            continue
        hit=tree.ray_cast(Vector((x,y,300.)),Vector((0,0,-1)),300.)[0]
        if hit is not None:
            centers[k,2]=hit.z+3.4
    # Long chords can otherwise tunnel into the curved chest. Fit the
    # interior of each link too, with falling clearance at the anchors.
    for _ in range(3):
        gap=np.zeros(len(centers))
        for k in range(6):
            for t in (.2,.4,.6,.8):
                x,y,z=centers[k]*(1.-t)+centers[k+1]*t
                hit=tree.ray_cast(Vector((x,y,300.)),Vector((0,0,-1)),300.)[0]
                if hit is None:
                    continue
                clearance=2.5+hit.z-z
                gap[k:k+2]=np.maximum(gap[k:k+2],clearance)
        centers[:,2]+=np.clip(gap,0,4)
    delta=centers[3]-q[rings[3]].mean(0)
    pendant=(v[:,9]==17)&(v[:,10]==3)&(v[:,15]==0)&(q[:,1]<1240)&(q[:,1]>1210)&(q[:,2]>145)
    assert pendant.sum()==40
    q[pendant]+=delta
    tangent=unit(np.gradient(centers,axis=0))
    width=unit(np.cross(tangent,[0.,0.,1.]))
    normal=unit(np.cross(width,tangent))
    theta=np.arange(5)*(2*np.pi/5)
    q[rings]=centers[:,None]+1.42*(np.cos(theta)[None,:,None]*normal[:,None]+
                                       np.sin(theta)[None,:,None]*width[:,None])
    v[rings,14]=np.maximum(v[rings,14],206)


def upper_arm(q,v,ids,guest):
    # The caps and the yoke can be shaped together but have different
    # arm drivers. Seat each cap under the yoke; taper to zero well above
    # the elbow driver so no cuff or grip changes its bind pose.
    a=q[ids]
    x,y,z=a.T
    weight=ramp(1192.,1342.,y)
    x-=np.sign(x)*weight*(27. if guest else 14.)
    y-=weight*(24. if guest else 24.-8.*ramp(137.,172.,abs(x)))
    z+=(z-49.)*weight*.065
    q[ids]=a
    v[ids,14]=np.rint(v[ids,14]*(1.-.53*weight)+228.*.53*weight)


def guests(q,v,tri):
    for start,size in [(3498,180),(3678,168),(8751,180),(8931,168)]:
        upper_arm(q,v,np.arange(start,start+size),True)
    for start in (2648,7925):
        ids=np.arange(start,start+408)
        x,y,z=q[ids].T
        # Carry the curve right across the upper back. The inside tips
        # of both sleeve sweeps now tuck beneath this ridge.
        side=ramp(76.,176.,abs(x))
        band=ramp(1250.,1328.,y)
        q[ids,1]-=band*side*10.
        q[ids,0]*=1.+.025*band*side
        v[ids,14]=np.rint(v[ids,14]*(1.-.33*band)+224.*.33*band)
    for start,n in ((3056,3),(8333,4)):
        ids=np.arange(start,start+14*n).reshape(n,14)
        assert np.all(v[ids,9]%16==1)
        low=ids[0]
        q[low,2]+=6.*ramp(56.,123.,q[low,2])
        q[low,0]*=1.045
        q[low,1]-=4.*ramp(54.,124.,q[low,2])
    necklace(q,v,tri)


def host(q,v):
    for start in (3596,3887):
        upper_arm(q,v,np.arange(start,start+195),False)
    # The vest is a continuous loft apart from its deep V opening. Widen
    # only the yoke. Round the boxy top ring into the sleeve at the sides.
    ids=np.arange(2936,3224)
    x,y,z=q[ids].T
    top=ramp(1220.,1342.,y)
    side=ramp(58.,121.,abs(x))
    q[ids,0]*=1.+.22*side*top
    q[ids,1]-=top*(3.+12.*side)
    q[ids,2]+=13.*side*top*ramp(22.,90.,z)
    # Slip the edges of the white bib under both lapels without moving
    # the buttons, collar leaves, knot, or glass.
    ids=np.arange(3260,3302)
    x,y,z=q[ids].T
    out=ramp(32.,81.,abs(x))
    q[ids,0]*=1.-.26*out
    q[ids,2]-=out*7.
    for start,cord in ((3386,6045),(3462,6103)):
        ids=np.arange(start,start+24).reshape(8,3)
        # Shape a continuous notched lapel with a separate rolled edge.
        tip=np.sign(q[ids[-1,0],0])
        q[ids[4:,-1],:]=[[tip*126.,1287.,138.],[tip*109.,1299.,144.],
                           [tip*116.,1320.,119.],[tip*102.,1334.,72.]]
        q[ids[4:,1],:]=[[tip*102.,1287.,158.],[tip*90.,1299.,159.],
                        [tip*90.,1327.,127.],[tip*74.,1342.,74.]]
        q[ids[4:,0],:]=[[tip*66.,1287.,183.],[tip*63.,1299.,179.],
                        [tip*55.,1330.,156.],[tip*48.,1346.,105.]]
        trim=np.arange(cord,cord+28).reshape(7,4)
        q[trim]+=(q[ids[1:,0]]-q[trim].mean(1))[:,None,:]
        v[ids,14]=np.rint(.66*v[ids,14]+.34*229.)


def refit(raw,pair):
    buf=bytearray(raw)
    assert buf[:4]==b'SCN1' and buf[8:12]==b'KNP2'
    n,count=struct.unpack_from('<HH',raw,12)
    v=np.frombuffer(buf,'u1',16*n,16).reshape(-1,16)
    tri=np.frombuffer(raw,'<u2',count*3,16+16*n).reshape(-1,3)
    original=v.copy()
    p=v[:,:6].copy().view('<i2')/12.
    q=p.copy()
    sewn=[]
    if pair:
        b=v[:,9]>=16
        offset=np.where(b[:,None],[2255.,764.,975.],[1353.,764.,940.])
        scale=np.where(b[:,None],[-1.,.93,1.],[1.,1.,1.])
        anchor=np.array([0.,764.,25.])
        q=((q-offset)/scale+anchor)[:,::-1].copy()
        guests(q,v,tri)
        # At the raglan sleeve root borrow the yoke's light response.
        # Their motions are independent, so never weld the two hinges.
        for start,lo,hi in [(2648,3498,3846),(7925,8751,9099)]:
            arm=np.arange(lo,hi)
            yoke=np.arange(start,start+408)
            delta=q[arm,None]-q[yoke][None]
            dist=(delta**2).sum(2)
            support=(1./(dist+340.)**2)@unit(v[yoke,6:9].view('i1').astype(float))
            strength=ramp(1242.,1306.,q[arm,1])*(1.-ramp(160.,211.,abs(q[arm,0])))
            sewn.append((arm,unit(support),strength[:,None]))
        q=(q[:,::-1]-anchor)*scale+offset
    else:
        host(q,v)
    moved=np.any(abs(p-q)>.02,axis=1)
    # All untouched records, especially face UVs and hand normals, remain
    # byte-identical. Reconstruct only moved strip normals with vertex
    # angle weights to avoid a bias towards the longest triangles.
    a,b,c=tri.T
    normal=np.zeros_like(q)
    for i,j,k in ((a,b,c),(b,c,a),(c,a,b)):
        u,w=unit(q[j]-q[i]),unit(q[k]-q[i])
        angle=np.arccos(np.clip((u*w).sum(1),-1.,1.))
        np.add.at(normal,i,unit(np.cross(u,w))*angle[:,None])
    normal=unit(normal)
    prior=unit(v[:,6:9].view('i1').astype(float))
    normal*=np.where((normal*prior).sum(1)<0.,-1.,1.)[:,None]
    result=unit(.71*normal+.29*prior)
    for arm,guide,strength in sewn:
        result[arm]=unit(result[arm]*(1.-strength)+guide*strength)
    v[moved,6:9]=np.rint(result[moved]*127.).astype('i1').view('u1')
    v[moved,:6]=np.rint(q[moved]*12.).astype('<i2').view('u1')
    change=np.any(v!=original,axis=1)
    assert np.all(np.isin(v[change,10],[0,3,5]))
    assert np.all(np.isin(v[change,9]%16,[1,4,6]))
    assert np.array_equal(v[:,9:14],original[:,9:14])
    assert np.array_equal(v[:,15],original[:,15])
    print('Changed garment records',change.sum(),'of',n)
    return bytes(buf)


if __name__=='__main__':
    source,target=map(Path,sys.argv[sys.argv.index('--')+1:])
    assert source.resolve()!=target.resolve()
    for name in ('bartender','kanpai'):
        raw=gzip.decompress((source/(name+'.bin')).read_bytes())
        packed=refit(raw,name=='kanpai')
        (target/(name+'.bin')).write_bytes(gzip.compress(packed,9,mtime=0))
