"""Blender offline tailoring pass on SCN1 plates. Work in a factory-startup
background process. Dimensions in mm. Never touch the expression charts.
blender -b --factory-startup -t 4 --python-exit-code 1 --python sewn.py -- input output
"""
import gzip
import struct
import sys
from pathlib import Path
import numpy as np
import bpy
import bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree


def unit(x):
    return x / np.maximum(1.e-8, np.linalg.norm(x, axis=1, keepdims=True))


def shell(points, facets, reserve):
    # Fuse the overlapping capped sleeve sweeps and the body loft in
    # the bind pose. All three pieces already use the same chest driver.
    mesh = bpy.data.meshes.new("Yoke")
    mesh.from_pydata(points.tolist(), [], facets.tolist())
    # Close narrow air pockets between the sleeve and torso with an
    # internal gusset. Its radius tapers into the lower underarm.
    from mathutils import Matrix
    bm = bmesh.new()
    bm.from_mesh(mesh)
    for s in (-1,1):
        m = Matrix.Translation((s*164,1150,39)) @ Matrix.Diagonal((62.,152.,52.,1.))
        bmesh.ops.create_uvsphere(bm,u_segments=16,v_segments=10,radius=1.,matrix=m)
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    ob = bpy.data.objects.new("Counter shirt", mesh)
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    ob.data.remesh_voxel_size = 7.0
    ob.data.use_remesh_preserve_volume = True
    bpy.ops.object.voxel_remesh()
    # Relax only the high part of the sleeve roots. The roll at the cuff
    # carries a second piece of fabric and has to stay at the same height.
    group = ob.vertex_groups.new(name="Deltoid")
    for pt in ob.data.vertices:
        x,y,z = pt.co
        weight = min(1.,max(0.,(y-1160.)/102.))*min(1.,max(0.,(abs(x)-60.)/80.))
        group.add([pt.index], .20+.8*weight,'REPLACE')
    relax = ob.modifiers.new("Shoulder ease",'SMOOTH')
    relax.vertex_group = group.name
    relax.iterations = 12
    relax.factor = .61
    bpy.ops.object.modifier_apply(modifier=relax.name)
    n = sum(len(poly.vertices)-2 for poly in ob.data.polygons)
    dec = ob.modifiers.new("Mobile cut",'DECIMATE')
    dec.use_collapse_triangulate = True
    dec.ratio = (len(facets)-reserve+.5)/n
    bpy.ops.object.modifier_apply(modifier=dec.name)
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    assert all(edge.is_manifold for edge in bm.edges), "surface not sealed"
    assert len(bm.faces) == len(facets)-reserve, (len(bm.faces),len(facets))
    # The scan remains closed but local edge collapses can introduce
    # strained slivers. Relax them before calculating shading normals.
    bmesh.ops.smooth_vert(bm,verts=list(bm.verts),factor=.17,
                          use_axis_x=True,use_axis_y=True,use_axis_z=True)
    bm.normal_update()
    bm.verts.index_update()
    q = np.asarray([tuple(pt.co) for pt in bm.verts])
    faces = np.asarray([[pt.index for pt in f.verts] for f in bm.faces])
    normals = np.asarray([tuple(pt.normal) for pt in bm.verts])
    bm.free()
    bpy.data.objects.remove(ob, do_unlink=True)
    assert len(q)==len(faces)//2+2, ("unexpected cavities",len(q),len(faces))
    return q,faces,normals


def select_edges(q, tri, normals, budget):
    pairs = np.sort(tri[:,[0,1,1,2,2,0]].reshape(-1,2),axis=1)
    edges,loc,cnt=np.unique(pairs,axis=0,return_inverse=True,return_counts=True)
    assert np.all(cnt==2)
    i,j,k = tri.T
    longest = np.linalg.norm(q[tri]-q[np.roll(tri,1,axis=1)],axis=2).max(1)
    alt = np.linalg.norm(np.cross(q[j]-q[i],q[k]-q[i]),axis=1)/longest
    limit=np.full(len(edges),1e4)
    np.minimum.at(limit,loc.ravel(),alt.repeat(3))
    a,b=edges.T
    d=q[b]-q[a]
    na,nb=normals[a],normals[b]
    e = ((d*nb).sum(1)[:,None]*nb-(d*na).sum(1)[:,None]*na)
    error=.14*np.linalg.norm(e,axis=1)
    ok = (error<.108*limit) & (error>.06) & ((na*nb).sum(1)>.24)
    score=error*np.where(q[a,1]>1210,2.2,1.)
    pool=np.flatnonzero(ok)
    assert len(pool)>=budget,(len(pool),budget)
    return edges[pool[np.argsort(-score[pool],kind='stable')[:budget]]]


def ribbon(p, normals, rings, center, outside, halfwidth, depth):
    # Sweep a rolled edge in the plane normal to the tape. Keep the
    # winding of the source ring strips, including the handedness at the
    # collar crossing. Normals come from the ellipse, not the coarse caps.
    tangent = unit(np.gradient(center, axis=0))
    side = unit(np.cross(outside, tangent))
    outward = unit(np.cross(tangent, side))
    phase = np.arange(rings.shape[1]) * (2*np.pi/rings.shape[1])
    u = np.sin(phase)[None,:,None]*side[:,None]
    v = np.cos(phase)[None,:,None]*outward[:,None]
    p[rings] = center[:,None] + halfwidth*u + depth*v
    normals[rings] = unit((u/halfwidth + v/depth).reshape(-1,3)).reshape(u.shape)
    return side, outward


def crossed_lapels(v, p, normal):
    # Recut the two overlapping lapels from the same profile as the
    # original, placing the upper panel forward of the lower one.
    ids = np.flatnonzero((v[:,9]==1)&(v[:,10]==0)&(v[:,11:14]==[51,82,99]).all(1))
    assert ids.size==104
    for s, part in ((1,ids[:40]),(-1,ids[40:])):
        fold = part.reshape(-1,8)
        pipe = np.arange(part[-1]+1,part[-1]+1+len(fold)*5).reshape(-1,5)
        assert np.all(v[pipe,11:14]==[255,242,222])
        center = p[fold].mean(1)
        center[:3,0] = s*np.array([73.,63.,45.])
        center[:3,2] = [47.,109.,146.]
        center[0,1] = 1352.
        if s==1:
            center[3:] = [[21.,1272.,154.],[-5.,1245.,150.]]
        else:
            center[3:,2] = [162.,167.,165.,143.,111.]
        # Turn the lapel out as it rolls up towards the nape. Carry the
        # ivory welt on the rolled section instead of fitting a separate
        # cord through the centre of the stand.
        out = np.column_stack((center[:,0]/110., .30*np.ones(len(fold)),
                               np.clip((center[:,2]-50.)/72.,.21,1.)))
        width, row = ribbon(p,normal,fold,center,out,13.5,4.5)
        welts = center - s*10.*width + 4.*row
        ribbon(p,normal,pipe,welts,row,1.6,1.6)


def collar_stand(v,p,normal,cafe):
    # Roll the lower edge over the front of the shirt. Keep its
    # top ring fixed, shared with the per-actor throat shadow profile.
    ids=np.flatnonzero((v[:,9]==1)&(v[:,10]==0)&(v[:,11:14]==[255,242,222]).all(1))
    rings=ids[:36].reshape(3,12)
    bottom=rings[0]
    front=np.clip((p[bottom,2]-50.)/80.,0.,1.)
    p[bottom,2]+=front*(2. if cafe else 7.)+12.*np.minimum(front,1.-front)
    p[bottom,1]-=front*(4. if cafe else 7.)
    p[bottom,0]*=1.065
    p[rings[1],2]+=3.5*front
    if cafe:
        # A darker fold at the bottom of the knit eases into its yoke.
        v[bottom,11:14]=[222,184,142]
    # The scan has independent capped ends. Use adjacent strip normals
    # at the rib transitions, avoiding a dark crease from the bottom cap.
    mesh=p[rings]
    around=np.roll(mesh,-1,axis=1)-np.roll(mesh,1,axis=1)
    up=np.gradient(mesh,axis=0)
    outward=unit(np.cross(up,around).reshape(-1,3)).reshape(mesh.shape)
    prior=normal[rings]
    weight=np.array([.9,.65,.38])[:,None,None]
    normal[rings]=unit((weight*outward+(1.-weight)*prior).reshape(-1,3)).reshape(mesh.shape)
    ao=v[rings,14].astype(float)
    v[rings,14]=np.rint(.55*ao+.18*(np.roll(ao,1,axis=1)+np.roll(ao,-1,axis=1))+.09*203.)


def fitted_straps(v, p, normal, shell, both):
    for rings in both:
        count=len(rings)
        sign=np.sign(p[rings[0],0].mean())
        angles=np.linspace(-.71,1.57,count)
        rays=np.column_stack((np.zeros(count),np.cos(angles),np.sin(angles)))
        axis=np.column_stack((sign*np.linspace(96.,88.,count),np.full(count,1235.),np.full(count,44.)))
        hits=[]
        across=[]
        for point, ray in zip(axis,rays):
            hit,local,_,_=shell.ray_cast(Vector(point+ray*200.),-Vector(ray),230.)
            assert hit is not None
            hits.append(np.array(hit))
            across.append(np.array(local))
        outward=unit(.32*rays+.68*np.array(across))
        # Fit the tape through the shoulders. The chords between rings
        # need clearance too, particularly on the upper curve. Sample
        # both sides of the band before seating it on the brass stud.
        centers=np.array(hits)+rays*3.3
        centers[-1]=[sign*88.,1232.,168.]
        for _ in range(4):
            side,_=ribbon(p,normal,rings,centers,outward,7.3,2.05)
            lift=np.zeros(len(rings))
            for k in range(len(rings)-1):
                for t in (0.,.25,.5,.75,1.):
                    for across in (-6.,0.,6.):
                        pt=(1.-t)*(centers[k]+side[k]*across)+t*(centers[k+1]+side[k+1]*across)
                        hit,n,_,dist=shell.find_nearest(Vector(pt))
                        gap=(Vector(pt)-hit).dot(n)
                        lift[k:k+2] = np.maximum(lift[k:k+2],2.85-gap)
            lift[-1]=0.
            if max(lift)<.05:
                break
            centers+=rays*np.minimum(lift[:,None],5.)
        centers[0,1]-=8.
        ribbon(p,normal,rings,centers,outward,7.3,2.05)


def tape_mesh(v,old):
    ids=np.flatnonzero((v[:,9]==1)&(v[:,11:14]==[105,60,37]).all(1))
    assert len(ids)==60 and old.size==60
    tape=np.stack((ids.reshape(2,5,6),old.reshape(2,5,6)),axis=2).reshape(2,10,6)
    v[old]=v[ids]
    faces=[]
    for rings in tape:
        for a,b in zip(rings[:-1],rings[1:]):
            for i in range(6):
                j=(i+1)%6
                faces.extend(((a[i],b[i],b[j]),(a[i],b[j],a[j])))
        a,b=rings[0],rings[-1]
        for i in range(1,5):
            faces.extend(((a[0],a[i],a[i+1]),(b[0],b[i+1],b[i])))
    return tape,np.asarray(faces)


def sew(plate, cafe):
    assert plate[:4]==b'SCN1' and plate[8:12]==b'KNP1'
    end=8+struct.unpack_from('<I',plate,4)[0]
    n,t=struct.unpack_from('<HH',plate,12)
    v=np.frombuffer(plate,'u1',n*16,16).reshape(-1,16).copy()
    p=v[:,:6].copy().view('<i2')/12.
    normal=unit(v[:,6:9].view('i1').astype(float))
    tri=np.frombuffer(plate,'<u2',3*t,16+n*16).reshape(-1,3).copy()
    splits=np.frombuffer(plate,'<u2',offset=end).reshape(-1,2)
    color=[226,187,138] if cafe else [34,52,70]
    body=(v[:,9]==1)&(v[:,10]==0)&(v[:,11:14]==color).all(1)
    old=np.flatnonzero(body)
    saved_ao=v[old,14].copy()
    faces=body[tri].all(1)
    assert np.array_equal(faces,body[tri].any(1)) and len(old)==642
    q,idx,N=shell(p[old],np.searchsorted(old,tri[faces]),120 if cafe else 0)
    new=old[:len(q)]
    reserved=old[len(q):len(q)+60] if cafe else old[:0]
    if cafe:
        # Trade 120 triangles from the broad shirt panels for five extra
        # rings on each strap. No extra vertices or faces on mobile.
        straps=(v[:,9]==1)&(v[:,11:14]==[105,60,37]).all(1)
        tape,loops=tape_mesh(v,reserved)
        tri[faces | straps[tri].all(1)]=np.concatenate((new[idx],loops))
    else:
        tri[faces]=new[idx]
    change=body[splits[:,0]]
    extra=select_edges(q,idx,N,change.sum())
    splits=np.concatenate([splits[~change],new[extra]])
    # Transfer baked occlusion to the single surface without preserving
    # the dark interpenetration line of the old sleeve caps.
    distances=np.sum((q[:,None,:]-p[old][None,:,:])**2,axis=2)
    weights=1./(distances+90.)**2
    ao=(weights@saved_ao)/weights.sum(1)
    lift=np.clip((abs(q[:,0])-108)/60,0,1)*np.clip((q[:,1]-1130)/110,0,1)
    v[new,14]=np.rint(ao+lift*(245.-ao)*.42)
    p[new]=q
    normal[new]=N
    collar_stand(v,p,normal,cafe)
    if cafe:
        tree=BVHTree.FromPolygons(q.tolist(),idx.tolist(),all_triangles=True)
        fitted_straps(v,p,normal,tree,tape)
    else:
        crossed_lapels(v,p,normal)
    keep=np.ones(n,bool)
    keep[old[len(q):]]=False
    keep[reserved]=True
    assert np.all(keep[tri]) and np.all(keep[splits])
    remap=np.cumsum(keep)-1
    v[:,:6]=np.rint(p*12).astype('<i2').view('u1')
    cloth=(v[:,9]==1)&(v[:,10]==0)
    v[cloth,6:9]=np.rint(normal[cloth]*127).astype('i1').view('u1')
    data=struct.pack('<4sHH',b'KNP1',keep.sum(),t)+v[keep].tobytes()+remap[tri].astype('<u2').tobytes()
    print('Connected garment',len(new),len(idx),'curved edges',len(extra))
    return struct.pack('<4sI',b'SCN1',len(data))+data+remap[splits].astype('<u2').tobytes()


if __name__ == '__main__':
    source,output=map(Path,sys.argv[sys.argv.index('--')+1:])
    assert source.resolve()!=output.resolve()
    data=gzip.decompress((source/'chef.bin').read_bytes())
    split=8+struct.unpack_from('<I',data,4)[0]
    first=sew(data[8:split],False)
    second=sew(data[split:],True)
    data=struct.pack('<4sI',b'KIT1',len(first))+first+second
    (output/'chef.bin').write_bytes(gzip.compress(data,9,mtime=0))
