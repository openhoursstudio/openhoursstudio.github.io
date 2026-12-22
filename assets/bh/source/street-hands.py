"""Umbrella hands. Blender -b --factory-startup --python street-hands.py [-- output.blend]
Coordinates in millimetres, Y up like the walking rig. Generate a patch to the
street mesh to preserve bones, section ranges and reflection indices.
"""
import base64
from math import sin, pi
from pathlib import Path
import struct
import sys
import bpy, bmesh
from mathutils import Vector as V

here = Path(__file__).resolve().parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(here))
import grip as g

def waving():
    fingers=[]
    for i in range(4):
        rows=[]
        for k in [0,1,2,3,4,6,7]:
            u=g.FOLD[k]
            x=-249+17.8*(i-1.5)+(-17,-6,4,17)[i]*u
            y=(751,746,743,745)[i]-(56,70,77,70)[i]*u
            z=-73+(4,.5,0,2)[i]+(6,3,1,0)[i]*u+2*sin(pi*u)
            size=(.845,.956,.982,.937)[i]
            rows.append(g.ring(V((x,y,z)),V((0,0,-1)),V((1,0,0)),size,k))
        fingers.append(rows)

    def palm(edge):
        for k,(y,z,w,r) in enumerate([(760,-72,38,14),(781,-70,36,18),(805,-66,28,19),(834,-62,25,18)]):
            ring=g.wrist(V((-249,y,z)),V((0,0,-1)),V((1,0,0)),w,r)
            if k==0:
                ring=g.blend(edge,ring,.66)
            if k<2:
                for i,p in enumerate(ring):
                    if 14<=i<=24:
                        # Thenar and hypothenar pads, shallow palmar hollow.
                        p.z+=(-3 if 18<=i<=21 else 3.7)
            yield ring[::2] if k==3 else ring
    thumb=g.free_rows([(-225,785,-62),(-215,777,-62),(-207,768,-61),(-199,758,-59),
                       (-193,748,-56),(-187,741,-55),(-181,731,-53),(-179,727,-51)],(0,0,-1),1.078)
    return fingers,palm,thumb


def gripping():
    capture=[]
    def keep(_,skin,rows,palm,*a,**kw):
        capture.extend((rows,palm))
    def digit(_,skin,rows,*a,**kw):
        capture.append(rows)
    g.hand=keep
    g.digit=digit
    g.umbrella(None,'DA9777')
    return capture


def hand(pole,fingers,palm,thumb):
    verts,faces,roots,nails=[],[],[],[]
    def ring(row):
        start=len(verts)
        verts.extend(row)
        return list(range(start,len(verts)))
    def bridge(a,b):
        faces.extend((a[i-1],a[i],b[i],b[i-1]) for i in range(len(a)))
    def collect(name,ink,p,f,detail):
        nails.append((p,f))
    def tip(rows,root):
        prev=root
        for row in rows[1:]:
            curr=ring(row)
            bridge(prev,curr)
            prev=curr
        g.fingertip(rows,verts,faces,prev)
        if pole:
            g.fingernail(collect,'DA9777',rows if len(rows)==8 else [rows[0]]+rows)

    # Share a point at the bottom of each web. The four roots form the
    # distal boundary of the palm rather than intersecting a mitten.
    for i,rows in enumerate(fingers):
        if pole: rows=g.sculpt(rows)
        root=ring(rows[0][:6]+rows[0][7:]) if i else ring(rows[0])
        if i:
            shared=roots[-1][2]
            verts[shared]=verts[shared].lerp(rows[0][6],.5)
            root.insert(6,shared)
        roots.append(root)
        tip(rows,root)
    for a,b in zip(roots,roots[1:]):
        faces.extend([(a[1],a[2],b[7]),(b[5],a[2],a[3])])
    prev=[roots[0][6],*(r[k] for r in roots for k in (7,0,1)),roots[3][2],
          *(r[k] for r in reversed(roots) for k in (3,4,5))]
    for layer,row in enumerate(palm([verts[i] for i in prev])):
        if layer<2:
            for k in range(1,13):
                row[k]+=(row[k]-row[-k]).normalized()*(1.5 if k%3==2 else -.4)*(1 if not layer else .55)
        curr=ring(row)
        # Leave an eight-edge window in the thenar eminence. Bridge
        # directly to the thumb, preserving its opposing plane.
        start=14 if pole else 12
        if layer==1: saddle=prev[start:start+4]+curr[start:start+4][::-1]
        for i in range(len(row)):
            if layer==1 and start<i<=start+3: continue
            if layer==3:
                faces.extend([(curr[i-1],prev[2*i-2],prev[2*i-1]),
                              (curr[i-1],prev[2*i-1],prev[2*i],curr[i])])
            else:
                q=(curr[i-1],prev[i-1],prev[i],curr[i])
                if not pole and layer==1 and i in [2,5,8]:
                    center=ring([sum((verts[v] for v in q),V())*.25+V((0,0,-.68))])[0]
                    faces.extend((q[j-1],q[j],center) for j in range(4))
                else: faces.append(q)
        prev=curr
    if pole:
        center=ring([sum((verts[j] for j in prev),V())/len(prev)])[0]
        faces.extend((prev[j-1],prev[j],center) for j in range(len(prev)))
    else: faces.append(tuple(prev))
    rows=g.sculpt(thumb,True)[1 if pole else 2:]
    options=[s[i:]+s[:i] for s in (saddle,saddle[::-1]) for i in range(8)]
    best=min(options,key=lambda ids:sum((verts[i]-p).length_squared for i,p in zip(ids,rows[0])))
    root=ring(rows[0])
    bridge(best,root)
    tip(rows,root)
    # Thin shell over the real distal section. Give the edges clearance
    # too, to avoid bright chevrons from co-planar nail and skin facets.
    skin=len(verts)
    for points,quads in nails:
        offset=len(verts)
        for i in range(0,12,3):
            p=points[i+1]
            foot=V((188-25*(p.y-1111)/144,p.y,-268+32*(p.y-1111)/144))
            axis=(p-foot).normalized()
            if offset==skin+48: axis=V((0,1,0))
            verts.extend([q.lerp(p,.204)+axis*.59 for q in points[i:i+3]])
        faces.extend(tuple(i+offset for i in quad) for quad in quads)
    if pole:
        for p in verts:
            u=(p.y-1111)/144
            foot=V((188-25*u,p.y,-268+32*u))
            ray=p-foot
            p[:]=foot+ray.normalized()*max(ray.length,16.4+2*u)

    mesh=bpy.data.meshes.new('Wrap' if pole else 'Greeting')
    mesh.from_pydata(verts,[],faces)
    bm=bmesh.new()
    bm.from_mesh(mesh)
    assert all(e.is_manifold for e in bm.edges if e.verts[0].index<skin)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    mesh.calc_loop_triangles()
    bpy.context.collection.objects.link(bpy.data.objects.new(mesh.name,mesh))
    print(mesh.name, len(mesh.vertices), len(mesh.loop_triangles))
    assert len(mesh.loop_triangles)==(868 if pole else 732)
    data=bytearray()
    for v in mesh.vertices:
        data+=struct.pack('<3h3b',*(round(x*12) for x in v.co),*(round(x*127) for x in v.normal))
    for f in mesh.loop_triangles:
        data+=struct.pack('<3H',*f.vertices)
    return base64.b64encode(data).decode()

bpy.ops.wm.read_factory_settings(use_empty=True)
wave=hand(False,*waving())
grip=hand(True,*gripping())
(here/'street-hands-data.mjs').write_text('// Generated with Blender by street-hands.py\nexport const wave="'+wave+'", wrap="'+grip+'";\n')
if '--' in sys.argv:
    bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[sys.argv.index('--')+1]).resolve()))
