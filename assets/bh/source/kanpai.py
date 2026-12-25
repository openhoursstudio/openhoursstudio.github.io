"""Kanpai | two regulars, at the last two stools of Yoi.
blender -b -t 4 -P kanpai.py -- <working-directory>
The rest sculpt uses local millimetres. Named components can be adjusted
individually before export. Animation hinges live in kanpai.js.
"""
import sys, math, bpy, gzip, struct
from math import sin, cos, tau
from pathlib import Path
from mathutils import Vector as V
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.dont_write_bytecode = True
import cervical
import acting
import complexion
import grooming, counter_head

out = Path(sys.argv[sys.argv.index("--")+1])
out.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
mats = {}
# Material response groups: cloth, skin, hair, brass, highball, embroidery,
# cornea. Their base colours stay in the same space as the room.
brass, iron, ink = '3dca352','3382521','11f1116'
trousers, shoes = '0242b3a','0312022'
def mesh(label, mat, joint, points, faces, fine=False):
    if mat not in mats:
        g = bpy.data.materials.new(mat)
        g.diffuse_color=tuple((x/255)**2.2 for x in bytes.fromhex(mat[1:]))+(1,)
        g.metallic=.84 if mat[0]=='3' else .0
        g.roughness=.24 if mat[0] in '346' else .68
        mats[mat]=g
    vertices=[]
    for x,y,z in points:
        if joint in acting.STREET:
            x,y,z=x+99,y+1508,z-25
        vertices.append(((base+sign*x)*.001,-(depth+z)*.001,(764+(y-764)*height)*.001))
    g=bpy.data.meshes.new(label)
    g.from_pydata(vertices,[],faces if sign==1 else [f[::-1] for f in faces])
    g.materials.append(mats[mat])
    g.update()
    for face in g.polygons:
        face.use_smooth=True
    ob=bpy.data.objects.new(label,g)
    ob['joint']=joint+16*person
    ob['fine']=fine or label in {'Nostril','Helix','Pearl','Drop','Catchlight','Twist','Hands','Buckle','Stitch','Hair strand','Stud','Bow folds','Buttons','Chain','Dial','Pin','Glass detail','Smile line','Label trim'}
    collection.objects.link(ob)
    return ob

def strip(name,c,j,rows,cap=True):
    n=len(rows[0])
    f=[(p,p+n,q+n,q) for k in range(len(rows)-1) for i in range(n)
       for p,q in [(k*n+i,k*n+(i+1)%n)]]
    if cap:
        f.extend([tuple(range(n)),tuple(reversed(range(len(rows)*n-n,len(rows)*n)))])
    mesh(name,c,j,sum(rows,[]),f)
def loft(name,c,j,rs,n=12,angle=0,warp=None):
    rows=[]
    a,b=cos(angle),sin(angle)
    for k,(x,y,z,rx,rz) in enumerate(rs):
        row=[]
        for i in range(n):
            t=tau*i/n
            u,v=cos(t)*rx,sin(t)*rz
            X,Y,Z=x+a*u-b*v,y,z+b*u+a*v
            row.append(warp(k,t,X,Y,Z) if warp else (X,Y,Z))
        rows.append(row)
    strip(name,c,j,rows)
def ball(label,mat,j,x,y,z,rx,ry,rz,n=8,rings=5):
    loft(label,mat,j,[(x,y+ry*sin(t),z,rx*cos(t),rz*cos(t))
         for i in range(rings) for t in [-1.43+i*2.86/(rings-1)]],n)

def tube(name,c,j,rs,n=7,aspect=1):
    axis=None
    rows=[]
    for k,(*p,r) in enumerate(rs):
        d=(V(rs[min(k+1,len(rs)-1)][:3])-V(rs[max(0,k-1)][:3])).normalized()
        axis=(axis-d*axis.dot(d)).normalized() if axis is not None else d.orthogonal().normalized()
        side=axis.cross(d)
        rows.append([V(p)+r*(axis*cos(t)*aspect+side*sin(t)) for i in range(n) for t in [tau*i/n]])
    strip(name,c,j,rows)

def portrait(staff=False,bar=False):
    def face_patch(label,material,joint,pts,polys,fine):
        # The staff are rotated -90° before packing. Keep their anatomical
        # X axis parallel to the seated rig's for spread and rounding.
        if staff:
            return mesh(label,material,joint,[(z,y,-x) for x,y,z in pts],polys,fine)
        return mesh(label,material,joint,[(z,y,x) for x,y,z in pts],[f[::-1] for f in polys],fine)
    style = 'bar' if bar else ('kaede' if person else 'hotaru') if staff else ('nao' if person else 'kei')
    counter_head.install(face_patch,style)


def tailor():
    import counter_fit
    K = sys.modules[__name__]
    role = 'nao' if person else 'kei'
    cervical.band(loft,role,skin)
    size=.83 if person else 1
    counter_fit.shirt(K,role,'Silk' if person else 'Oxford',coat,[(x,y,z,u*size,v*size) for x,y,z,u,v in [
        (1,840,0,116,139),(-6,874,-5,131,150),(3,918,-3,119,153),
        (6,940,-2,129,141),(8,978,-7,114,137),(9,1004,-9,122,141),
        (13,1053,-9,119,151),(20,1085,-9,123,155),(31,1126,-10,131,162),
        (41,1163,-16,134,172),
        (48,1202,-21,135,179),(48,1240,-20,128,192),
        (47,1268,-23,118,202),(46,1289,-26,110,206),(47,1318,-24,91,179),
        (52,1344,-20,73,110),(57,1355,-20,57,66)]],24,-.26)
    if not person:
        loft('Turn down collar','0efe7d3',1,[(62,1321,-22,87,85),(63,1346,-22,75,75),
            (68,1382,-22,67,65)],14,-.26)
        for s in (-1,1):
            mesh('Collar points','0fff9e6',1,
                 [(139,1361,-38+s*6),(88,1374,-19+s*64),(127+s*22,1280,-55+s*65),(150,1329,-53)],
                 [(0,1,2),(0,2,3)] if s>0 else [(0,2,1),(0,3,2)])
        tube('Tie','0522330',1,[(144,1345,-56,17),(149,1327,-56,12),(169,1271,-52,12),
            (182,1200,-57,19),(164,1135,-52,23),(144,1053,-36,20),(137,1008,-31,7)],6,.45)
        loft('Belt',shoes,1,[(-3,866,0,129,157),(-3,894,0,128,155)],14,-.26)
    else:
        loft('Mock neck','5872233',1,[(50,1312,-18,80,87),(62,1353,-22,66,69),(63,1380,-22,65,66),
            (66,1388,-24,61,64)],14,-.26)
        tube('Chain',brass,1,[(80,1330,-90,1.6),(126,1302,-108,1.6),(158,1250,-61,1.6),
            (161,1234,-50,2),(157,1258,8,1.5),(128,1304,40,1.5),(76,1329,60,1.5)],5)
        ball('Charm',brass,1,161,1227,-49,6,8,3)
    for s in (-1,1):
        # Bent thighs, shins and instep aligned to the foot rail.
        kx=314+42*s
        kz=93*s-116
        counter_fit.seated(K,role,s,[(-113,833,s*72,47),(-45,842,s*84,90),
            (40,842,s*87,96),(163,846,s*95-57,89),(kx-48,845,kz,72),
            (kx,817,kz,73),(kx+3,751,kz,64),(kx-26,675,kz+8,66),
            (kx-56,562,kz+11,59),(kx-92,469,kz+24,50),(kx-92,444,kz+25,57),
            (kx-111,411,kz+28,51),(kx-114,383,kz+29,56),(kx-116,359,kz+30,53)])
        for y,r,mat in [(273,13,ink),(294,19,shoes)]:
            loft('Oxfords',mat,0,[(kx-72,y-r,kz+10,113,45),(kx-69,y+r,kz+10,119,46)],7,-.3)
        loft('Heel',shoes,0,[(kx-67,301,kz+10,118,47),(kx-98,330,kz+20,82,45),
            (kx-119,372,kz+31,51,44)],7,-.3)

def arms():
    import tailoring
    tailoring.patrons(sys.modules[__name__])
    if person:
        tube('Bangle',brass,5,[(290,1150,196,31),(296,1153,196,31)],12)
    else:
        tailoring.timepiece(sys.modules[__name__])
    x,z=377,177
    loft('Cut crystal','4ef9c30',5,[(x,y,z,r,r) for y,r in [
         (1095,32),(1098,36),(1106,36),(1112,34),(1236,38),(1239,38)]],16)
    loft('Cap','4fff2bd',5,[(x,1216,z,38.7,38.7),(x,1237,z,39,39),(x,1241,z,33,33)],14)
    loft('Foot','4b88b50',5,[(x,1094,z,36,36),(x,1106,z,36.9,36.9)],14)

def light(name,p,energy,color,size):
    g=bpy.data.lights.new(name,'AREA')
    g.energy,g.color,g.size=energy,color,size
    ob=bpy.data.objects.new(name,g)
    scene.collection.objects.link(ob)
    ob.location=p
    ob.rotation_euler=(V((1.807,-.94,1.31))-V(p)).to_track_quat('-Z','Y').to_euler()


def pack_mesh():
    import grip
    bpy.context.view_layer.update()
    pressure=grip.articulations(scene.objects)
    vertices,normals,attrs,faces=[],[],[],[]
    for ob in sorted(scene.objects,key=lambda ob:ob.get('fine',False)):
        if ob.type!='MESH':
            continue
        g=ob.data
        g.calc_loop_triangles()
        m=g.materials[0].name
        mapped=complexion.encoded(ob)
        coords=counter_head.encode(ob) if 'counter' in ob else mapped or grooming.encoded(ob)
        flex=pressure.get(ob.name,{})
        start=len(vertices)
        faces.extend(tuple(i+start for i in tri.vertices) for tri in g.loop_triangles)
        for vert in g.vertices:
            x,y,z=vert.co
            a,b,c=vert.normal
            vertices.append(V((x,z,-y)))
            normals.append(V((a,c,-b)).normalized())
            kind,col=flex.get(vert.index,(ob.get('counter',9 if mapped else int(m[0])),
                            coords[vert.index] if coords else bytes.fromhex(m[1:])))
            attrs.append((ob['joint'],kind,col,ob.get('fine',False)))
    tree=BVHTree.FromPolygons(vertices,faces,all_triangles=True)
    payload=bytearray(struct.pack('<4sHH',b'KNP1',len(vertices),len(faces)))
    for p,n,(joint,kind,col,fine) in zip(vertices,normals,attrs):
        ax=n.orthogonal().normalized()
        az=ax.cross(n)
        ao=1.
        for j in range(24):
            r=(j+.5)/24
            d=(sin(j*2.4)*ax+cos(j*2.4)*az)*r**.5+n*(1-r)**.5
            hit=tree.ray_cast(p+n*.0005,d,.135)[3]
            if hit is not None:
                ao-=.032/(1+28*hit)
        payload+=struct.pack('<3h3b7B',*(round(v*12000) for v in p),*(round(v*127) for v in n),
                             joint,kind,*col,round(255*max(.38,ao)),int(fine))
    for f in faces:
        payload+=struct.pack('<3H',*f)
    return payload


if __name__=='__main__':
    for person in (0,1):
        sign=1-2*person
        base,depth,height=(2255,975,.93) if person else (1353,940,1.)
        collection=bpy.data.collections.new('Nao' if person else 'Kei')
        scene.collection.children.link(collection)
        skin='1f4c3ad' if person else '1d9a68f'
        coat='5b9313d' if person else '0b6cde2'
        hair='23f201d' if person else '21a1517'
        strand='24b271f' if person else '2251e20'
        lip='1c14136' if person else '1a94f37'
        portrait()
        tailor()
        arms()
        acting.keys(collection,"pair",(base,depth,height,sign))

    light('Lantern',(1.915,.43,2.08),87,(1.,.44,.16),.49)
    light('Window',(3.26,-1.66,1.47),23,(.24,.73,1.),.95)
    light('Apron',(1.79,-2.42,1.94),33,(1.,.58,.42),1.3)
    cam=bpy.data.objects.new("Friends",bpy.data.cameras.new("Portrait"))
    scene.collection.objects.link(cam)
    cam.location=(1.65,-3.1,1.51)
    cam.rotation_euler=(V((1.806,-.95,1.33))-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=48
    scene.camera=cam
    payload=pack_mesh()
    _,vertices,faces=struct.unpack_from('<4sHH',payload)
    packed=gzip.compress(payload,9,mtime=0)
    (out/'kanpai.bin').write_bytes(packed)
    print('Kanpai',vertices,faces,len(packed))
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'Kanpai.blend'),compress=True)
