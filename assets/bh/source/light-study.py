"""Bounce and contact occlusion for Yoi's exact exported WebGL topology.
Run in Blender 5.3 with -- ../beyond-temp/roji after regenerating yoi.bin.
"""
import bpy, sys, struct, gzip, hashlib, math
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent))
import kumiko

out=Path(sys.argv[sys.argv.index("--")+1])
out.mkdir(exist_ok=True,parents=True)
raw=kumiko.unpack((Path(__file__).resolve().parents[1]/'yoi.bin').read_bytes())
assert raw[:4]==b'YOI1'
cursor=4
sets=[]
for j in range(4):
    n,m=struct.unpack_from('<II',raw,cursor)
    cursor+=8
    verts=[]
    for i in range(n):
        x,y,z,a,b,c,kind=struct.unpack_from('<3h3b2xB',raw,cursor)
        verts.append((Vector((x,y,z))/4000,Vector((a,b,c)).normalized(),kind))
        cursor+=16
    tris=list(struct.iter_unpack('<3I',raw[cursor:cursor+m*4]))
    cursor+=m*4
    sets.append([verts,tris])
assert cursor==len(raw)
hemi=[]
for i in range(22):
    angle=i*2.39996323
    r=math.sqrt((i+.5)/22)
    hemi.append((r*math.cos(angle),r*math.sin(angle),math.sqrt(1.-r*r)))
result=bytearray(struct.pack('<I',len(raw)))
for ids in [[0],[1,2,3]]:
    verts,faces=[],[]
    for idx in ids:
        n=len(verts)
        add,tris=sets[idx]
        faces.extend((a+n,b+n,c+n) for a,b,c in tris if add[a][2] not in (6,13))
        verts.extend(add)
    tree=BVHTree.FromPolygons([p for p,_,_ in verts],faces,all_triangles=True)
    memo={}
    # Warm bounce in a separate channel. Gather incoming radiance from the
    # diffuse side of the nearest actual surface. Sample the nearest pendant
    # and a local strip, checking visibility against the room BVH.
    surfels={}
    def reflected(q,n,j):
        k=verts[faces[j][0]][2]
        if k in (9,14): return .97
        if k==11 and q.z<-1.8: return .47
        if k==10: return .73 if q.x> -3.48 else .0
        key=(j,round(q.x*20),round(q.y*20),round(q.z*20))
        if key in surfels: return surfels[key]
        source=round(q.x/1.32)
        pendant=Vector((min(2,max(-2,source))*1.32,2.104+.095*(source%2),-.43))
        flux=0.
        for light,watts,margin in ((pendant,1.52,.244),(Vector((q.x,1.16,-1.81)),.32,.08)):
            delta=light-q
            dist=delta.length
            if dist<.003: continue
            delta.normalize()
            facing=n.dot(delta)
            if facing>.003 and tree.ray_cast(q+.001*n,delta,max(.001,dist-margin))[0] is None:
                flux+=watts*facing/(.35+dist**2)
        albedo={1:.245,3:.14,4:.074,7:.115,12:.31,15:.46,17:.22}.get(k,.198)
        surfels[key]=min(1.,albedo*flux)
        return surfels[key]
    for p,w,k in verts:
        key=(*p,*w)
        if key not in memo:
            u=w.orthogonal().normalized()
            v=w.cross(u)
            origin=p+w*.0013
            depth=0.
            diffuse=0.
            for x,y,z in hemi:
                ray=u*x+v*y+w*z
                point,norm,face,hit=tree.ray_cast(origin,ray,3.8 if ids[0] else .49)
                if hit is not None:
                    if hit<.49:depth+=.039/(.039+hit)
                    if ids[0] and norm.dot(ray)<0:diffuse+=reflected(point,norm,face)
            # Ignore distant occluders through paper, glass and open shelves.
            cool=0
            if ids[0]:
                centre=Vector((3.62,1.58,.08))
                delta=centre-p
                inc=w.dot(delta.normalized())
                if inc>0.:
                    for dz,dy in ((0,.0),(-.83,.56),(.83,-.35),(.31,.52),(-.44,-.58)):
                        d=delta+Vector((0,dy,dz))
                        if tree.ray_cast(origin,d.normalized(),max(.001,d.length-.13))[0] is None:cool+=inc
            ao=max(.13,1.-1.9*depth/len(hemi))
            memo[key]=(round(ao*255),round(cool*50),4*round(63*min(1.,diffuse*3/len(hemi))))
        result.extend(memo[key])
    print("Baked",len(memo),"surfels for",ids)
result.extend(hashlib.sha256(raw).digest()[:12])
(out/'bounce.bin').write_bytes(gzip.compress(result,9,mtime=0))
print("Bytes",len(result),(out/'bounce.bin').stat().st_size)
