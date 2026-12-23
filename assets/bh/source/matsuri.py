"""Kasane close-ups for the two umbrella pedestrians. Blender 5.3.

node aruki-export.mjs <stage>/bind.json
blender -b --factory-startup --python-exit-code 1 -P matsuri.py -- <stage>
Copy matsuri-data.mjs from stage. Keep the notices in ../CAST.txt with the .blend.
"""
from pathlib import Path
import base64
import json
import sys
import struct
import math
import bpy
import numpy as np
from mathutils import Vector, Quaternion
from mathutils.bvhtree import BVHTree

out = Path(sys.argv[sys.argv.index('--')+1])
raw = json.loads((out/'bind.json').read_text())
# Work in anatomical space. +Z points toward the visitor, millimetres.
xyz = (np.array(raw['xyz']).reshape(-1, 3) - [0,1554,-124])*[1,1,-1]
skin = np.array(raw['skin']).reshape(-1, 4)
uv = (skin[:,1:3]*16 + np.c_[skin[:,3]//16,skin[:,3]%16])/4095.
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
atlas = bpy.data.images.load(str(Path(__file__).resolve().parents[1]/'counter.webp'))
atlas.pack()
data = []
report = {}

def normalize(v):
    return v / np.maximum(1e-10,np.linalg.norm(v,axis=-1,keepdims=True))

def smooth(a,b,v):
    t = np.clip((v-a)/(b-a),0,1)
    return t*t*(3-2*t)

def relief(p, tex, day):
    """Sculpt bony and soft-tissue landmarks while pinning eyelid and lip margins."""
    u,v = tex.T
    x,y,z = p.T
    dx = np.abs(u-.5)
    def hill(a,b,w,h):
        return np.exp(-((dx-a)/w)**2-((v-b)/h)**2)
    still = (smooth(.015,.05,np.abs(v-.5))+smooth(.052,.105,np.abs(dx-.123))).clip(0,1)
    still *= (smooth(.009,.029,np.abs(v-.70))+smooth(.088,.115,dx)).clip(0,1)
    # A shallow valley between the lower orbicular pad and the cheek mound.
    cheek = hill(.143,.585,.062,.047)
    sag = hill(.121,.553,.059,.022)
    ridge = hill(.128,.427,.059,.021)
    alar = hill(.043,.60,.017,.024)
    tip = hill(.002,.578,.021,.022)
    # The cheek and nasolabial line are asymmetric on both scans.
    smile = hill(.065 + .28*(v-.62),.649,.011,.035)
    philt = hill(.015,.649,.008,.022)
    chin = hill(.012,.762,.049,.023)
    jaw = hill(.127,.754,.079,.053)
    lid = hill(.115,.458,.046,.017)
    dx0 = np.sign(u-.5)*(.71*cheek + .69*alar - 1.47*jaw)
    dy0 = .59*cheek - .33*sag - .28*tip
    dz0 = (1.65+.32*day)*cheek - .91*sag + .74*ridge + 1.08*alar
    dz0 += (.8+day*.71)*tip - .67*smile + .38*philt + 1.18*chin - .59*jaw
    dz0 -= .62*lid + .51*hill(.009,.735,.046,.011)
    strength = still*(1-.073*np.sign(x)*(1-day*2))*(1-smooth(.183,.235,dx))
    return np.c_[dx0,dy0,dz0]*strength[:,None]

def placement(a):
    x,y,z = a
    return (x*.001,-z*.001,y*.001)

def mesh_object(name,pts,faces,col,chart,day):
    geo=bpy.data.meshes.new(name)
    geo.from_pydata([placement(p) for p in pts],[],faces.tolist())
    geo.update()
    assert not geo.validate()
    obj=bpy.data.objects.new(name,geo)
    col.objects.link(obj)
    obj.location.x=.141*(2*day-1)
    tex=geo.uv_layers.new(name='HSRD')
    for f in geo.polygons:
        f.use_smooth=True
        for loop in f.loop_indices:
            u,v=chart[geo.loops[loop].vertex_index]
            tex.data[loop].uv=((day+u)/3,(1-v)/2)
    return obj

def subdivide(p,tex,tri,day):
    # Split the most curved spans on the side of the nose, brow, cheek and
    # infraorbital rim. Each chosen edge is internal and gets two incident
    # triangles. Never cross an atlas seam or attach to a mouth slit.
    edges={}
    for i,t in enumerate(tri):
        for k in range(3):
            a,b,c=np.roll(t,-k)
            edges.setdefault((min(a,b),max(a,b)),[]).append((i,a,b,c))
    scored=[]
    for (a,b),twins in edges.items():
        if len(twins)!=2: continue
        uv0=(tex[a]+tex[b])*.5
        u,v=uv0
        r=abs(u-.5)
        if not (.37<v<.81 and r<.19 and abs(v-.7)>.023):continue
        if abs(v-.50)<.024 and abs(r-.12)<.075:continue
        center=(p[a]+p[b])*.5
        curve=(p[twins[0][3]]+p[twins[1][3]])*.5-center
        height=np.linalg.norm(curve)
        length=np.linalg.norm(p[b]-p[a])
        if length>19 or length<3.6:continue
        w=1.62 if r<.068 and .46<v<.66 else 1.22 if .42<v<.55 else 1
        scored.append((w*(min(length,10)+.47*height),a,b))
    used=set()
    pairs=[]
    for _,a,b in sorted(scored,reverse=True):
        twins=edges[(a,b)]
        if any(t[0] in used for t in twins): continue
        pairs.append((a,b))
        used.update(t[0] for t in twins)
        if len(pairs)==68:break
    assert len(pairs)==68
    added=[]
    for j,key in enumerate(pairs):
        for i,a,b,c in edges[key]:
            tri[i]=(a,len(p)+j,c)
            added.append((len(p)+j,b,c))
    return np.array(pairs),np.vstack((tri,added))

def sculpt(col,day,ids,tri):
    src=xyz[ids]
    chart=uv[ids]
    pairs,faces=subdivide(src,chart,tri.copy(),day)
    p=np.vstack((src,src[pairs].mean(axis=1)))
    uv2=np.vstack((chart,chart[pairs].mean(axis=1)))
    obj=mesh_object('01 • Registered portrait',p,faces,col,uv2,day)
    mat=bpy.data.materials.new('HSRD • '+col.name)
    mat.use_nodes=True
    nodes=mat.node_tree.nodes
    pic=nodes.new('ShaderNodeTexImage')
    pic.image=atlas
    pic.location=(-460,140)
    mat.node_tree.links.new(pic.outputs[0],nodes.get('Principled BSDF').inputs['Base Color'])
    obj.data.materials.append(mat)
    normals=np.array([v.normal[:] for v in obj.data.vertices])[:,[0,2,1]]*[1,1,-1]
    base=obj.shape_key_add(name='Capture')
    shape=obj.shape_key_add(name='Cheek, nose, jaw')
    delta=relief(p,uv2,day)
    for j,(a,b) in enumerate(pairs):
        # Midpoint of a cubic Hermite edge, with normals preserved at both
        # ends. Bound the depth of the correction on a steep alar crease.
        diff=src[b]-src[a]
        na,nb=normals[a],normals[b]
        h=(nb*np.dot(diff,nb)-na*np.dot(diff,na))/8.
        delta[len(src)+j]+=h*min(1,.68/max(1e-8,np.linalg.norm(h)))
    delta=np.rint(delta*10)/10
    for v,q in zip(shape.data,p+delta):v.co=placement(q)
    shape.value=1.
    bpy.context.view_layer.update()
    mesh=obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    normal2=np.array([v.normal[:] for v in mesh.vertices])[:,[0,2,1]]*[1,1,-1]
    change=normal2-normals
    # Quantise the depth and the reflected normal delta separately. Keep
    # existing custom normals on the rest of the scan, including the seam.
    changed=np.where((np.max(np.abs(delta),axis=1)>.01)|(np.linalg.norm(change,axis=1)>.037))[0]
    points=[]
    for j in changed:
        x,y,z=np.rint(delta[j]*10).astype(int)
        nx,ny,nz=np.rint(change[j]*127).astype(int)
        points.append(struct.pack('<Hbbbbbb',int(ids[j]) if j<len(ids) else 60000+j-len(ids),x,y,-z,nx,ny,-nz))
    splits=np.asarray(ids[pairs],dtype='<u2').tobytes()
    for name,u,v in [('left eye',.375,.5),('right eye',.625,.5),
        ('vermilion',.5,.7),('left lip',.44,.7),('right lip',.56,.7),
        ('forehead',.5,.35),('right cheek',.64,.58),('nasal wing',.54,.6)]:
        k=int(np.argmin(np.sum((chart-(u,v))**2,axis=1)))
        dist=float(np.linalg.norm(delta[k]))
        report[col.name+' '+name]=dict(id=int(ids[k]),shift_mm=round(dist,3))
        if 'cheek' not in name and 'wing' not in name:assert dist<.11,(name,dist)
    print(col.name,len(changed),'changes',len(pairs),'splits',round(np.linalg.norm(delta,axis=1).max(),3),'mm')
    return p+delta,faces,splits,b''.join(points)

def groom(col,day,ids,cap,faces):
    # Each old guide already has an atlas-compatible pigment track. Preserve
    # the UVs and root-to-tip channels, store an offset from the same ring.
    tree=BVHTree.FromPolygons(cap.tolist(),faces.tolist(),all_triangles=True)
    kinds=['02 • Foundation','03 • Swept clumps','04 • Part and flyaways']
    brushes=[]
    for kind in kinds:
        curve=bpy.data.curves.new(kind,'CURVE')
        curve.dimensions='3D'
        curve.resolution_u=5
        curve.bevel_depth=.001
        curve.bevel_resolution=2
        mat=bpy.data.materials.new(kind)
        mat.diffuse_color=(.021+.007*day,.012+.002*day,.011,1.)
        mat.roughness=.37
        obj=bpy.data.objects.new(kind,curve)
        obj.data.materials.append(mat)
        col.objects.link(obj)
        obj.location.x=.141*(2*day-1)
        brushes.append(curve)
    baked=[]
    roots=[]
    counts=[0]*3
    for j,strip in enumerate(ids):
        src=xyz[strip].reshape(7,2,3)
        center=src.mean(axis=1)
        radial=normalize(center+[0,0,6])
        t=np.linspace(0,1,7)
        crown=j<10 or 28<=j<38
        side=10<=j<22 or 38<=j<50
        swept=day and 38<=j<50
        seam=j>=56
        strand=j>=72
        layer=2 if strand else 1 if seam or j%3==2 else 0
        counts[layer]+=1
        phase=j*2.39996+day*.73
        length=1.+.17*math.sin(phase)
        hand=-1 if center[-1,0]<0 else 1
        # Root anchored on the scalp with a small tuck. Centre lines
        # arc over the hair bed, then turn back beside the jaw.
        loc,n,at,_=tree.find_nearest(center[0])
        assert loc is not None and n.dot(Vector(radial[0]))>.12
        arch=np.sin(t*np.pi)
        layers=(2.55,3.78,4.5)[layer]
        bias=((layers+math.cos(phase))*arch + (1.4+.68*math.sin(phase))*t*t)
        fit=center.copy()
        fit[0]=np.array(loc)-1.36*np.array(n)
        for k in range(1,7):
            loc,n,at,_=tree.find_nearest(center[k])
            if n.dot(Vector(radial[k]))<.36:continue
            along=np.dot(np.array(n),center[k]-np.array(loc))
            lift=max(-.9,bias[k]-along*.70)
            fit[k]+=normalize(.58*np.array(n)+.42*radial[k])*lift
        # Vary masses, not the placement of individual pixels. Break up
        # parallel side combs with a curved return and lighter secondary curl.
        if crown:
            fit[:,0]+=hand*(3.4+2.1*math.cos(phase))*t - hand*2.9*arch
            fit[:,1]-=(4.1+3.1*math.sin(phase))*t*t
            fit[:,2]+=2.3*t*t
        elif side and not swept:
            fit[:,0]+=hand*(-1.6*arch+2.6*t - 11.6*t**4)*length
            fit[:,1]-=(8.7+6.9*math.cos(phase))*t**2
            fit[:,2]+=3.*arch + 3.9*t
        elif swept:
            fit[:,0]+=4.*arch
            fit[:,1]-=(7.+3.2*math.sin(phase))*t
            fit[:,2]+=7.6*arch-5.7*t*t
        elif seam:
            temple=abs(center[0,0])>42 and center[-1,1]<31
            if temple:
                fit[:,0]+=hand*(-6*arch+3*t-4.*t*t)*length
                fit[:,1]-=(12.5+7.1*math.cos(phase))*(t**1.5)
                fit[:,2]+=3.5*arch+4.4*t
            else:
                # Feather the hard capture boundary across the upper forehead.
                fit[:,0]+=hand*3*t-2.8*arch
                fit[:,1]-=(7.2+8.2*math.sin(phase))*t*t
                fit[:,2]+=3.4*t
        fit[:,0]+=np.sin(5.3*t+phase)*arch*(2.25 if strand else 1.55)
        # Fit through the crest and projected root with an editable Bezier
        # curve. The game path samples these same control points as seven
        # tapered rings in the existing GPU buffer.
        spline=brushes[layer].splines.new('BEZIER')
        spline.bezier_points.add(6)
        width=[5.3,3.41,1.14][layer]*length
        if crown:width*=.78
        if seam:width*=.67
        radius=width*np.array([.29,.81,1.,.94,.72,.395,.067])*.5
        for k,bp in enumerate(spline.bezier_points):
            bp.co=placement(fit[k])
            bp.radius=radius[k]
            bp.handle_left_type=bp.handle_right_type='AUTO'
            x,y,z=(Vector(bp.co)*1000)
            shift=np.rint(4*(np.array([x,z,-y])-center[k])).astype(int)
            assert max(abs(shift))<128, (day,j,k,shift)
            baked.append(struct.pack('bbbb',*shift,max(1,round(bp.radius*24))))
            if k==0:
                q=center[k]+shift*.25
                roots.append(tree.find_nearest(q)[3])
    assert max(roots)<1.6
    report[col.name+' layers']=dict(counts=counts,root_mm_max=round(max(roots),3))
    print(col.name,counts,'max root',max(roots))
    return b''.join(baked)

for day,name in enumerate(['Yoru','Asa']):
    col=bpy.data.collections.new(name)
    scene.collection.children.link(col)
    full=np.array(raw['faces'][day]).reshape(-1,3)
    def region(part):return full[skin[full[:,0],0]==part]
    ids,remap=np.unique(region(30),return_inverse=True)
    hairs=np.unique(region(33)).reshape(-1,14)
    assert len(hairs)==88
    pts,faces,splits,sculpted=sculpt(col,day,ids,remap.reshape(-1,3))
    locks=groom(col,day,hairs,pts,faces)
    data.append([int(hairs[0,0])]+[base64.b64encode(x).decode() for x in (splits,sculpted,locks)])
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        space=area.spaces.active
        space.shading.color_type='TEXTURE'
        space.overlay.show_overlays=False
        space.region_3d.view_rotation=Quaternion((1,0,0),math.pi*.5)
        space.region_3d.view_distance=.77
        space.region_3d.view_perspective='ORTHO'
scene['Attribution']='HSRD-100, Digital Reality Lab (2025), CC BY 4.0. See CAST.txt.'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Kasane.blend'),compress=True)
bpy.ops.wm.open_mainfile(filepath=str(out/'Kasane.blend'))
assert sum(len(c.splines) for c in bpy.data.curves)==176
assert sum(o.type=='MESH' and bool(o.data.shape_keys) for o in bpy.context.scene.objects)==2
(out/'matsuri-data.mjs').write_text('// Generated by matsuri.py. HSRD-100 credits in ../CAST.txt\nexport default '+json.dumps(data,separators=(',',':'))+';\n',encoding='utf-8')
(out/'landmarks.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
