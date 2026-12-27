"""Adapted from MakeHuman hm08 base.obj, explicitly dedicated to CC0.
Copyright (C) 2020 Data Collection AB, Joel Palmius and Jonas Hauquier.
https://github.com/makehumancommunity/makehuman/blob/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/3dobjs/base.obj

Regenerate the reduced neutral cage only when the topology changes:
blender -b --factory-startup --python-exit-code 1 -P head.py -- /path/to/base.obj
Only the external cranium is used. The original UV orientation is preserved.
"""
import hashlib
import json
from math import exp
from pathlib import Path
import sys
import bpy

DATA = Path(__file__).with_suffix('.json')


def bake(src):
    assert hashlib.sha256(src.read_bytes()).hexdigest() == '8e761e6624b8f54536409135d1636da63b32486a90d4897f84e121d144f6fb4c'
    verts, tex, polys, selected = [], [], [], {}
    body = False
    for line in src.read_text().splitlines():
        p = line.split()
        if not p:
            continue
        if p[0] == 'v':
            verts.append([100.*float(e) for e in p[1:]])
        elif p[0] == 'vt':
            tex.append(tuple(map(float, p[1:3])))
        elif p[0] == 'g':
            body = p[1] == 'body'
        elif p[0] == 'f' and body:
            f, u = zip(*[tuple(int(i)-1 for i in ref.split('/')[:2]) for ref in p[1:]])
            x,y,z = (sum(verts[i][j] for i in f)*.25 for j in range(3))
            s,t = (sum(tex[i][j] for i in u)*.25 for j in range(2))
            if y>615 and s>.56 and .125<t<.84 and not (abs(x)<19 and 50<z<62 and y<677):
                polys.append(f)
                for idx,j in zip(f,u):
                    selected.setdefault(idx,j)
    order = sorted(selected)
    ids = {i:k for k,i in enumerate(order)}
    cage = bpy.data.meshes.new("External head")
    cage.from_pydata([verts[i] for i in order],[],[tuple(ids[i] for i in f) for f in polys])
    # Preserve the projection as a point attribute during edge collapses.
    a = cage.attributes.new(name='project',type='FLOAT_VECTOR',domain='POINT')
    for i,j in enumerate(order):
        a.data[i].vector = (*tex[selected[j]],0.)
    ob = bpy.data.objects.new("External head",cage)
    bpy.context.scene.collection.objects.link(ob)
    mod=ob.modifiers.new('Curvature collapse','DECIMATE')
    mod.ratio=.465
    mod.use_collapse_triangulate=True
    mod.use_symmetry=True
    mod.symmetry_axis='X'
    out = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    faces = [list(p.vertices) for p in out.polygons]
    rows = []
    for v,r in zip(out.vertices,out.attributes['project'].data):
        rows.append([*[round(d*100) for d in v.co],*[round(d*100000) for d in r.vector[:2]]])
    print('Head model',len(rows),len(faces))
    assert 2000<len(faces)<3200 and len(rows)==len(out.vertices)
    DATA.write_text(json.dumps([rows,faces],separators=(',',':'))+'\n',encoding='utf8')


if __name__ == "__main__":
    bake(Path(sys.argv[sys.argv.index('--')+1]))


# Per-cast differences in the paired lower face, temples, malar projection,
# bridge, chin and auricle. Keep both canthi and the lip hinges on their marks.
CAST = {
    'kei':    (.99, 1.01, .8, .25, .5, 1.01),
    'nao':    (.90, .98, 1.6, -1.6, -1.,  .93),
    'hotaru': (1.04, 1., .2, 1., .3, 1.025),
    'kaede':  (.95, .99, 1.25, -1., -.5, .925),
    'bar':    (1.08, 1., .15, .35, 1.7, 1.01),
    'ame':    (.965,1.04,1.5, -.35, -.5, 1.0),
}
def ease(lo,hi,v):
    t=min(1.,max(0.,(v-lo)/(hi-lo)))
    return t*t*(3-2*t)


# A bounded projection onto the scanned surface preserves the tailored
# silhouette, moving apertures, ear line and the individual asymmetry.
DEPTH = json.loads(Path(__file__).with_name("planes.json").read_text())
assert len(DEPTH)==40*40

def relief(x,y,z,style):
    if abs(x)>=62 or not -92<y<46 or z<=38:
        return z
    u,v=(x+80)/4,(50-y)/4
    i=int(v)*40+int(u)
    a,b=u%1,v%1
    depth=.1*((DEPTH[i]*(1-a)+DEPTH[i+1]*a)*(1-b)
              +(DEPTH[i+40]*(1-a)+DEPTH[i+41]*a)*b)
    # Preserve the eyelid roll and the mobile upper lip and keep the
    # source brow shelf away from the spectacle bridge.
    side=abs(x)
    mask=ease(38,67,z)*(1-ease(49,62,side))*ease(-92,-79,y)*(1-ease(28,46,y))
    mask*=ease(.91,1.96,((side-31)/18)**2+((y+10)/11)**2)
    mask*=ease(.86,1.63,(side/28)**2+((y+65)/15)**2)
    mask*=ease(.4,1.3,((side-32)/29)**2+((y-6)/9)**2)
    mix={'bar':.54,'kei':.49,'hotaru':.62,'kaede':.33,'ame':.41,'nao':.36}[style]
    return z+max(-6.5,min(6.5,depth-z))*mix*mask


def stabilize_folds(rows, faces):
    """Flip six internal diagonals to keep the alae and lip corners
    from turning inside out under smile, squint and speech shapes."""
    # Two face slots, their shared directed edge a->b, then opposite
    # vertices c and d. Pin the affected rest coordinates and UVs only.
    pairs = (
        (421, 1859, 86, 551, 550, 87),
        (2576, 1135, 1277, 862, 1276, 863),
        (301, 1739, 201, 197, 202, 203),
        (2456, 1020, 964, 967, 968, 969),
        (310, 1749, 202, 199, 201, 200),
        (1029, 2466, 966, 968, 967, 959),
    )
    rest = [rows[v] for pair in pairs for v in pair[2:]]
    digest = hashlib.sha256(json.dumps(rest, separators=(',', ':')).encode()).hexdigest()
    if digest != '2e16d3c201a45b4bdaa98c682c35d20372afdb8b6d990de56f9c23849ebc6de6':
        raise ValueError('Head points or UVs changed. Revalidate the six fold diagonals.')
    def oriented(face, a, b, c):
        return tuple(face) in ((a,b,c), (b,c,a), (c,a,b))
    for i,j,a,b,c,d in pairs:
        if not oriented(faces[i],a,b,c) or not oriented(faces[j],b,a,d):
            raise ValueError(f'Unexpected head topology at triangles {i}, {j}')
        faces[i], faces[j] = (b,c,d), (c,a,d)


def sculpt(emit,skin,style):
    rows, faces = json.loads(DATA.read_text(encoding='utf8'))
    stabilize_folds(rows, faces)
    jaw, temple, cheek, tip, chin, ear = CAST[style]
    # Width of alae, length of the bridge, height of cheekbone and
    # frontal fullness. Preserve the common neutral eye and mouth centres.
    ala, length, zygoma, weight = {
        'kei':   (.93,  1.2, -1.4, -.8),
        'nao':   (.86, -1.6,  1.6, 1.9),
        'hotaru':(1.12, 1.8, -1.6, 2.5),
        'kaede': (.93, -2.4,  .25,  .2),
        'bar':   (1.01, 1.2,   .9,  .2),
        'ame':   (.89, -1.7,  1.1, 1.55),
    }[style]
    points=[]
    for X,Y,Z,_,_ in rows:
        x=X*.01
        side=1 if x>0 else -1
        a=abs(x)
        h=Y*.01
        y=-10.1+.825*(h-728.4)
        y+=.068*max(0,h-742.)+.00095*max(0,h-755.)**2
        y-=.119*max(0,665.-h)
        # Match the exterior cranium to the existing nape and neck.
        z=Z*.01-70.65
        concha=ease(59,73,a)*(1-ease(-10,13,z))
        z+=concha*11.5
        z+=max(0.,-z)*.069
        y+=concha*(-1.45)
        x*=1+concha*(ear-1)
        # Tuck the occipital cut into the neck. Leave the ear and
        # mandibular edge free to turn with the look and nod controls.
        tuck=(1-ease(-94.,-37.,y))*(1-ease(-43.,21.,z))
        x*=1-.20*tuck
        z+=27.*tuck
        y+=7.*tuck
        # No uniform scaling of the head; adjust silhouettes away from
        # active lip and eyelid anchors only.
        soft=ease(17.,55.,a)
        x*=1+soft*((jaw-1.)*(1-ease(-83,-23,y))+(temple-1.)*ease(-42,8,y))
        if z>22:
            front=ease(22,64,z)
            def pad(mx,my,rx,ry):
                return exp(-((a-mx)/rx)**2-((y-my)/ry)**2)*front
            x*=1+(ala-1)*pad(6,-38,14,17)
            y-=length*pad(6,-37,16,14)
            x+=side*(pad(49,-38,17,29)*zygoma+pad(39,-72,22,21)*weight)
            z+=pad(42,-30+2*zygoma,18,16)*cheek+pad(0,-37,13,10)*tip
            z+=pad(46,-57,22,17)*weight
            z-=pad(0,-19,12,22)*(1.72 if style in ('nao','kaede','ame') else .43)
            z-=pad(12,-37,7,9)*.68
            z+=pad(0,-92,26,15)*chin
            z+=pad(34,-41,26,35)*1.52
            z+=pad(31,14,21,16)*2.
            z-=pad(16,1,10,16)*1.4
            y-=pad(0,-102,54,24)*chin*1.5
            z+=pad(12,-54,12,6)*1.12
            z-=pad(17,-46,6,9)*.71
            # Blend the orbicularis into the animated eye and lip patches.
            t=(a-31)/16
            d=y+10.6-1.4*t
            socket=1.-ease(.63,1.5,t*t+(d/10.5)**2)
            surface=75.9-6.4*t-4*t*t
            z+=(surface-1.04-.34*d*d*.041-z)*socket
            z+=pad(33,-19.5,16,5.75)*1.85
            u=a/26
            v=y+65-3.3*u*u
            muzzle=(1-ease(.80,1.72,u*u+(v/14.)**2))*front
            # Recess the neutral lip shelf and funnel the native opening
            # behind the much wider range of the speech surfaces.
            z+=(81.7-8.4*u*u+.038*v-.006*v*v-z)*muzzle
            x*=1-.27*muzzle*(1-ease(.6,8.,abs(v)))
            z-=1.1*pad(0,-65,13,4)
            z-=pad(0,-76,14,4)*.72
            # Asymmetry sits behind the expression weights.
            z+=side*(pad(32,-26,17,15)*.69-pad(31,-59,13,15)*.58)
        points.append((x,y,relief(x,y,z,style)))
    # Close the old aperture underneath the mobile lips. A single
    # recessed fan prevents light leaking through from a grazing view.
    from collections import Counter
    edges=Counter((a,b) for f in faces for a,b in zip(f,f[1:]+f[:1]))
    mouth=[(b,a) for a,b in edges if (b,a) not in edges
           and 65500<rows[a][1]<66800 and rows[a][2]>13000]
    assert len(mouth)>=12
    faces.extend((a,b,len(points)) for a,b in mouth)
    points.append((0,-65,78.4))
    rows.append((0,0,0,90900,48320))
    ob=emit('Portrait','8'+skin[1:],2,points,[tuple(f) for f in faces],False)
    ob['portrait_uv']=True
    # The web encoder only stores one UV per vertex. Keep this mapping
    # identical on every incident polygon, even at the hidden hair seam.
    mesh=ob.data
    layer=mesh.uv_layers.new(name='UVMap')
    uv=[(r[3]*1e-5,r[4]*1e-5) for r in rows]
    for loop in mesh.loops:
        layer.data[loop.index].uv=uv[loop.vertex_index]
