"""Build the two licensed HSRD-100 visitors. Run in Blender, see VISITORS.md."""
from pathlib import Path
import bpy, math, sys, gzip, struct, hashlib
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import numpy as np

source, out = (Path(v).resolve() for v in sys.argv[sys.argv.index('--')+1:])
out.mkdir(exist_ok=True, parents=True)
# Filename, scan, height below which the mesh may simplify more freely, SHA-256
scans = [
    ('message', 'HSR0028-Body-010', 1.45, '15d9120030ad0b3aa7ff31dcba6e9945a2e377c925486483383c316892de75b5'),
    ('call', 'HSR0040-Body-012', 1.54, '756fdeae533d10fbad458dfa269a564e544e39340ea40ba613f9d2ba2dc7b500'),
]

def read(name, digest):
    archive = source/(name+'-Scan-LOD1.zip')
    assert hashlib.sha256(archive.read_bytes()).hexdigest()==digest
    mesh = next((source/'detail'/name).rglob(name+'_LOD1.obj'))
    xyz, rgb, uv, tris, corners = [], [], [], [], []
    for line in mesh.read_text().splitlines():
        fields=line.split()
        if not fields: continue
        if fields[0]=='v':
            x,y,z,r,g,b=map(float, fields[1:])
            xyz.append(Vector((-x,-y,z)))  # turn the actor to the Blender front view
            rgb.append((r,g,b))
        elif fields[0]=='vt':
            uv.append(tuple(map(float,fields[1:3])))
        elif fields[0]=='f':
            assert len(fields)==4
            f=[c.split('/') for c in fields[1:]]
            tris.append([int(v[0])-1 for v in f])
            corners.append([int(v[1])-1 for v in f])
    return xyz,tris,np.asarray(uv)[corners],np.asarray(rgb)[tris]

def reduce(label, verts, faces, limit, target):
    mesh=bpy.data.meshes.new(label)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    ob=bpy.data.objects.new(label,mesh)
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active=ob
    ob.select_set(True)
    group=ob.vertex_groups.new(name='Face and phone')
    group.add(list(range(len(verts))),1.,'REPLACE')
    group.add([i for i,(x,y,z) in enumerate(verts) if z>limit or
               (limit<1.5 and z>1.05 and y<-.21)],.118 if target>1000 else .92,'REPLACE')
    dec=ob.modifiers.new('Keep expression','DECIMATE')
    dec.vertex_group=group.name
    dec.vertex_group_factor=2.3
    dec.ratio=target/len(faces)
    dec.use_collapse_triangulate=True
    bpy.ops.object.modifier_apply(modifier=dec.name)
    for p in ob.data.polygons: p.use_smooth=True
    # Decimation can place the sole below the asphalt, especially in the
    # reflected proxy. Keep the scanned contact plane shared by both passes.
    for v in ob.data.vertices:
        if v.co.z < .003: v.co.z=0.
    ob.data.update()
    return ob

def atlas(ob, limit):
    # Scale head islands before packing so the eyes resolve under the hat.
    mesh=ob.data
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(62),island_margin=.002)
    bpy.ops.object.mode_set(mode='OBJECT')
    from bpy_extras.mesh_utils import mesh_linked_uv_islands
    points=mesh.uv_layers.active.data
    for island in mesh_linked_uv_islands(mesh):
        if np.mean([mesh.polygons[i].center.z for i in island])>limit:
            for i in island:
                for j in mesh.polygons[i].loop_indices:
                    points[j].uv*=1.75
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True,shape_method='CONVEX',margin_method='FRACTION',margin=.004)
    bpy.ops.object.mode_set(mode='OBJECT')

def closest(tree, xyz, faces, coords, field):
    # Project onto the reference triangles, never through the arm to the jacket.
    tri=xyz
    hit=[tree.find_nearest(Vector(p)) for p in coords]
    idx=[v[2] for v in hit]
    p=np.asarray([v[0] for v in hit])
    a,b,c=tri[idx].transpose(1,0,2)
    x,y,r=b-a,c-a,p-a
    def dot(a,b): return np.sum(a*b,axis=1)
    xx,yy,xy,rx,ry=dot(x,x),dot(y,y),dot(x,y),dot(r,x),dot(r,y)
    den=np.maximum(xx*yy-xy*xy,1e-26)
    u,v=(rx*yy-ry*xy)/den,(ry*xx-rx*xy)/den
    w=np.stack([1.-u-v,u,v],1).clip(0,1)
    return np.einsum('ij,ijk->ik', w/w.sum(1)[:,None],field[idx])

def bake(label,mesh,tree,verts,tris,uv):
    # Write an offline mapping between the two UV sets. Colour is resampled
    # separately so that the original texture files never ship with the web app.
    res=1280
    points=mesh.uv_layers.active.data
    world=np.zeros((res,res,3),dtype=np.float32)
    mask=np.zeros((res,res),dtype=bool)
    pos=np.asarray([v.co for v in mesh.vertices])
    for tri in mesh.polygons:
        a,b,c=np.asarray([points[i].uv for i in tri.loop_indices])*res-.5
        lo=np.maximum(np.ceil(np.minimum(np.minimum(a,b),c)).astype(int),0)
        hi=np.minimum(np.floor(np.maximum(np.maximum(a,b),c)).astype(int)+1,res)
        if np.any(lo>=hi): continue
        y,x=np.mgrid[lo[1]:hi[1],lo[0]:hi[0]]
        d,e=b-a,c-a
        det=d[0]*e[1]-e[0]*d[1]
        if abs(det)<1e-8: continue
        u=((x-a[0])*e[1]-(y-a[1])*e[0])/det
        v=((y-a[1])*d[0]-(x-a[0])*d[1])/det
        keep=(u>=0)&(v>=0)&(u+v<=1)
        y,x,u,v=y[keep],x[keep],u[keep],v[keep]
        world[y,x]=np.stack([1-u-v,u,v],1)@pos[list(tri.vertices)]
        mask[y,x]=True
    assert mask.sum()>res*res*.25
    result=np.zeros((res*res,2),dtype='<u2')
    ii=np.flatnonzero(mask)
    for start in range(0,len(ii),32768):
        ids=ii[start:start+32768]
        raw=closest(tree,verts,tris,world.reshape(-1,3)[ids],uv)
        result[ids]=np.round(np.clip(raw,.00002,.99998)*65535)
    (out/(label+'.uv')).write_bytes(result.reshape(res,res,2)[::-1].tobytes())

def pack(label, high, low, tree, verts, faces, rgb):
    data=bytearray()
    indices=[]
    for mode,mesh in enumerate((high.data,low.data)):
        coords=np.asarray([v.co for v in mesh.vertices])
        tint=np.round(closest(tree,verts,faces,coords,rgb)*255).clip(0,255).astype('uint8')
        seen={}
        for tri in mesh.polygons:
            for i,j in zip(tri.vertices,tri.loop_indices):
                uv=(0,0) if mode else tuple(round(max(0,min(1,a))*65535) for a in mesh.uv_layers.active.data[j].uv)
                key=(i,uv)
                if key not in seen:
                    seen[key]=len(data)//16
                    x,y,z=coords[i]
                    a,b,c=mesh.vertices[i].normal
                    data+=struct.pack('<3h3b3B2H',*(round(f*15000) for f in (x,z,-y)),
                                      *(round(f*127) for f in (a,c,-b)),*tint[i],*uv)
                indices.append(seen[key])
    header=struct.pack('<4s3H',b'HSR1',len(data)//16,len(high.data.polygons),len(low.data.polygons))
    packed=gzip.compress(header+data+np.asarray(indices,dtype='<u2').tobytes(),9,mtime=0)
    (out/(label+('.body' if label=='call' else '.bin'))).write_bytes(packed)
    print(label,struct.unpack('<4s3H',header),len(packed),flush=True)

for label,name,limit,digest in scans:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    xyz,tris,uv,rgb=read(name,digest)
    tree=BVHTree.FromPolygons(xyz,tris,all_triangles=True)
    field=np.asarray(xyz)[tris]
    low=reduce(label+'.mirror',xyz,tris,limit,840)
    low.select_set(False)
    low.hide_render=True
    low.hide_set(True)
    high=reduce(label,xyz,tris,limit,6140)
    assert len(high.data.polygons)<=6142 and len(low.data.polygons)<=842
    atlas(high,limit)
    pack(label,high,low,tree,field,tris,rgb)
    bake(label,high.data,tree,field,tris,uv)
    bpy.ops.wm.save_as_mainfile(filepath=str(out/(label+'.blend')),compress=True)
