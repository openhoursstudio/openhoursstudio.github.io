"""Blender, metres. Web stream uses Y-up, +Z toward the entrance.
The bicycle, umbrella bucket, copper pipes, ceramics and leaves share a batch.
"""
from pathlib import Path
import math, struct, random, bpy, sys
from math import cos,sin,pi,tau
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0, str(Path(__file__).resolve().parent))
import kumiko

out=Path(sys.argv[sys.argv.index("--")+1])
out.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
rng=random.Random(286)
materials={}
def mat(hex,metal=0.,rough=.34):
    m=bpy.data.materials.new(hex)
    m.diffuse_color=tuple((int(hex[i:i+2],16)/255)**2.2 for i in [0,2,4])+(1,)
    m.use_nodes=True
    shader=m.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=m.diffuse_color
    shader.inputs['Metallic'].default_value=metal
    shader.inputs['Roughness'].default_value=rough
    m['web']=(*bytes.fromhex(hex),round((1-rough)*140+metal*110))
    return m
rim=mat("acc4c4",.9,.25)
rubber=mat("232328",0,.66)
wire=mat("515c66",.84)
lacquer=mat("83b9b1",.46,.21)
grip=mat("ad502a",0,.52)
red=mat("c72c23",.24,.17)
copper=mat("b07650",.87,.36)
brass=mat("deb077",.86,.28)
stone=mat("656665",0,.67)
glaze=mat("194661",.04,.18)
ivory=mat("dfdac1",0,.27)
plant=[mat(h,0,.42) for h in ["6c953b","245a40","70aa64","4e873d"]]
momiji=[mat(h,0,.42) for h in ["d94417","fb9825","92231c","c55c1a"]]
def mesh(name,verts,faces,m,smooth=True):
    geo=bpy.data.meshes.new(name)
    geo.from_pydata([(x,-z,y) for x,y,z in verts],[],faces)
    geo.materials.append(m)
    for p in geo.polygons:p.use_smooth=smooth
    geo.update()
    o=bpy.data.objects.new(name,geo)
    bpy.context.collection.objects.link(o)
def tube(points,r,m,n=6,name='Tube',loop=False):
    a=[Vector(q) for q in points]
    verts=[];f=[]
    for i,p in enumerate(a):
        if loop:t=(a[(i+1)%len(a)]-a[i-1]).normalized()
        else:t=(a[min(len(a)-1,i+1)]-a[max(0,i-1)]).normalized()
        if not i:u=t.orthogonal().normalized()
        else:u=(u-u.dot(t)*t).normalized()
        v=t.cross(u)
        for j in range(n):
            angle=tau*j/n
            verts.append(p+(cos(angle)*u+sin(angle)*v)*(r if type(r)!=list else r[i]))
            if loop or i+1<len(a):
                s=i*n+j;k=i*n+(j+1)%n
                f.append((s,k,(k+n)%(len(a)*n),(s+n)%(len(a)*n)))
    mesh(name,verts,f,m)
def lathe(x,y,z,profile,m,n=16,name='Planter'):
    pts=[];f=[]
    for i,(r,h) in enumerate(profile):
        for j in range(n):
            a=tau*j/n
            pts.append((x+r*cos(a),y+h,z+r*sin(a)))
            if i:
                k=i*n+j;l=i*n+(j+1)%n
                f.append((k-n,k,l,l-n))
    mesh(name,pts,f,m)
def bike(x,z,sign,angle,paint):
    def p(a,h,b=0):return (x+a*sin(angle)+b*cos(angle)-.055*h,h,z+sign*(a*cos(angle)-b*sin(angle)))
    def bar(a,b,r,m,n=6):tube([p(*a),p(*b)],r,m,n,"Bicycle")
    def ring(a,y,r,w,m,start=0,end=tau,b=0,n=28):
        full=end==tau and not start
        tube([p(a+r*cos(start+(end-start)*i/n),y+r*sin(start+(end-start)*i/n),b) for i in range(n+int(not full))],w,m,5,"Rim",full)
    for axis in [-.536,.552]:
        ring(axis,.343,.32,.022,rubber,n=38)
        ring(axis,.343,.294,.009,rim)
        ring(axis,.343,.356,.013,paint,-.26,3.54,n=18)
        bar((axis,.343,-.07),(axis,.343,.07),.022,wire,8)
        for i in range(20):
            a=tau*i/20
            bar((axis,.343,.023*(-1)**i),(axis+.294*cos(a),.343+.294*sin(a)),.00195,rim,3)
        bar((axis,.343,-.05),(axis-.347,.41,-.022),.004,wire)
    bar((-.04,.32),(-.21,.87),.017,paint,9)
    bar((-.13,.59),(.363,.697),.013,paint)
    bar((-.04,.32),(.366,.62),.019,paint,9)
    bar((.374,.604),(.29,.991),.018,rim)
    bar((.373,.607),(.34,.785),.024,paint)
    bar((-.17,.79),(-.212,.937),.012,rim)
    ring(-.04,.33,.103,.015,rim,n=21)
    bar((-.056,.421,-.048),(-.55,.379,-.048),.011,wire)
    bar((-.05,.238,-.048),(-.55,.313,-.048),.007,wire)
    for s in [-1,1]:
        bar((.552,.343,s*.053),(.37,.663,s*.036),.011,paint)
        bar((-.536,.343,s*.053),(-.19,.751),.009,paint)
        bar((-.536,.343,s*.053),(-.04,.32,s*.046),.011,paint)
        bar((-.04,.324,s*.08),(-.04+s*.146,.324,s*.096),.01,rim)
        bar((-.04+s*.146,.324,s*.096),(-.04+s*.146,.324,s*.182),.021,rubber)
        bar((-.729,.735,s*.066),(-.326,.735,s*.066),.008,rim)
        bar((-.729,.735,s*.066),(-.536,.343,s*.061),.006,wire)
        tube([p(.30,.974),p(.388,1,s*.13),p(.268,1.075,s*.239),p(.103,1.069,s*.257)],.011,rim)
        bar((.214,1.072,s*.25),(.092,1.07,s*.26),.017,grip)
        tube([p(.211,1.064,s*.24),p(.403,.931,s*.162),p(.382,.858,s*.15),p(.318,.843,s*.029),p(.373,.63)],.003,rubber,4)
        bar((.55,.342,s*.05),(.615,.767,s*.105),.005,wire)
        bar((-.706,.734,s*.041),(-.709,.676,s*.041),.026,red)
    tube([p(-.34,.922),p(-.31,.934),p(-.236,.936),p(-.076,.923),p(-.067,.926)],[.016,.055,.061,.027,.014],grip,10,'Saddle')
    bar((-.28,.42,0),(-.312,.006,.178),.009,wire)
    for h in [.777,.84,.906,1.02]:
        w=.16+.18*(h-.78)
        tube([p(.61-w,h,-w),p(.61-w,h,w),p(.61+w,h,w),p(.61+w,h,-w)],.006 if h>1 else .0045,wire,5,"Basket",True)
    for s in [-1,1]:
        for i in range(9):
            b=i*.25-1
            bar((.61+s*.16,.774,b*.16),(.61+s*.203,1.02,b*.203),.0025,rim,3)
            bar((.61+b*.16,.774,s*.16),(.61+b*.203,1.02,s*.203),.0025,wire,3)
    bar((.705,.734),(.801,.734),.042,rim,10)
    bar((.801,.734),(.81,.734),.035,ivory,10)
bike(-1.782,-1.34,1,.129,lacquer)
bike(1.805,-10.51,-1,-.16,red)
# Rain stands beside the sliding doors, folded umbrellas with hooked handles.
for x,z in [(2.195,-2.28),(-2.29,-8.67),(-2.23,-25.44)]:
    lathe(x,.03,z,[(.127,0),(.149,.022),(.185,.39),(.186,.403),(.165,.413),(.155,.389),(.127,.12),(.001,.12)],glaze,18,'Arita')
    for h in (.28,.309,.398):
        r=.148+h*.09
        lathe(x,.03,z,[(r,h),(r,h+.01)],ivory)
    for k,m in enumerate([red,wire,ivory]):
        a=tau*k/3+.36
        def u(h,b=0):return (x+.2*h*cos(a),h,z+.2*h*sin(a)+b)
        tube([u(.27),u(.54),u(.62),u(.784)],[.032,.04,.031,.067],m,10,'Umbrella')
        tube([u(.77),u(.92)]+[u(.915+.055*sin(pi*i/8),.055-.055*cos(pi*i/8)) for i in range(1,9)],.012,grip,6,'Hook')
# Ceramic pots and individual curled leaves.
for k,(x,z) in enumerate([(2.16,3.31),(-2.23,1.42),(-2.32,-3.04),(2.21,-4.95),(-2.26,-6.14),(2.26,-15.88),(-2.33,-17.8),(2.27,-23.48)]):
    h=.031
    lathe(x,h,z,[(.122,0),(.13,.027),(.178,.237),(.195,.242),(.19,.286),(.155,.282),(.139,.26),(.001,.26)],grip if k%2 else stone)
    for j in range(18):
        a=j*2.3999
        length=rng.uniform(.105,.32)
        lift=rng.uniform(.14,.55)
        points=[];faces=[]
        for i in range(5):
            f=i*.25
            radius=length*(f**1.5)
            for s in (-1,0,1):
                w=(.001+.052*sin(pi*f))*s
                points.append((x+radius*cos(a)-w*sin(a),h+.248+lift*(1.71*f-.84*f*f)+abs(w)*.36,z+radius*sin(a)+w*cos(a)))
            if i:
                for m in (-3,-2):
                    t=i*3+m
                    faces.append((t,t+3,t+4,t+1))
        mesh('Giboshi',points,faces,rng.choice(plant))
# Brass detailing on enamel gas meters.
for x,z in [(-2.51,-3.86),(2.51,-.358),(-2.53,-9.27),(2.49,-18.54)]:
    s=1 if x>0 else -1
    for b in (-.122,.122):
        tube([(x,.14,z+b),(x,.66,z+b),(x,.77,z+b*.63),(x,.91,z+b*.63)],.026,copper,8)
        for h in (.28,.63,.77):
            tube([(x,h,z+b),(x,h+.046,z+b)],.035,brass,7)
    tube([(x+s*.21,.98,z),(x,.98,z),(x-s*.048,.98,z)],[.131,.144,.123],wire,18)
    tube([(x-s*.042,.98,z),(x-s*.053,.98,z),(x-s*.054,.98,z)],[.114,.105,0],ivory,16)
    tube([(x-s*.056,.98,z),(x-s*.056,1.043,z-.025)],.008,rubber)
# Windrows of maple leaves along the curbs, with some caught in the middle.
for i in range(113):
    x=rng.choice([-1,1])*rng.uniform(1.38,1.94)
    z=rng.uniform(-25,5) if i>49 else rng.uniform(-3.3,3.8)
    if i<11:x=rng.uniform(-.98,.91)
    size=rng.uniform(.036,.076)
    begin=rng.random()*tau
    pts=[(x,.006,z)]
    for j in range(12):
        a=begin+j*.524
        r=size*(.35 if j%2 else .61+.39*sin(j*.27))
        pts.append((x+r*cos(a),.003+rng.random()**3*.013,z+r*sin(a)))
    mesh('Momiji',pts,[(0,i+2,i+1) for i in range(11)],rng.choice(momiji),False)
# Hilltop overlook beyond the last gate. A railing keeps the ground plane
# continuous at the change in depth between the near buildings and the skyline.
barrier=mat('263338',.23,.57)
vermilion=mat('a53d26',.44,.36)
for i in range(-4,5):
    x=i*.775
    tube([(x,.0,-30.75),(x,1.05,-30.75)],.039,barrier,7,'Post')
    tube([(x,.005,-30.75),(x,.15,-30.75)],.074,stone,6,'Boot')
    for s in [-.27,-.134,.134,.27]:
        tube([(x+s,.176,-30.75),(x+s,.965,-30.75)],.009,barrier,4,'Rail')
for h in [.18,.961,1.014]:
    tube([(-3.23,h,-30.75),(3.23,h,-30.75)],.034 if h>1 else .018,barrier,7,'Fence')
for side in [-1,1]:
    x=side*2.365
    tube([(x,0,-31.25),(x,5.91,-31.25)],[.126,.083],wire,7,'Pole')
    for y in [3.38,4.23,4.51,5.38]:
        tube([(x-.51,y,-31.25),(x+.51,y,-31.25)],.042,barrier,5,'Crossarm')
        for d in [-.4,.4]:
            tube([(x+d,y,-31.25),(x+d,y+.106,-31.25)],.061,stone,6,'Porcelain')
    # Nonuniform tiers and warm thin trunks seen against the sunrise.
    for a in range(5):
        h=.92+rng.random()*.56
        offset=side*rng.uniform(-.75,.71)
        stem=(x+offset,h,-30.49+rng.uniform(-.43,.34))
        tube([(x,.013,-30.48),(x+offset*.38,.59,-30.49),stem],[.039,.021,.006],rubber,5,'Stem')
        # Fine twigs with diverging sprays of small lanceolate leaves.
        for j in range(8):
            angle=j*2.3999
            r=rng.uniform(.19,.42)
            tip=(stem[0]+r*cos(angle),stem[1]+rng.uniform(-.14,.33),stem[2]+r*sin(angle))
            p=Vector(stem)
            v=Vector(tip)-p
            tube([stem,tip],[.007,.002],rubber,3,'Twig')
            pts=[];faces=[]
            for m in range(9):
                base=p+v*(.14+.103*m)
                az=angle+(1 if m%2 else -1)*rng.uniform(.78,1.31)
                sz=rng.uniform(.084,.156)
                end=base+Vector((cos(az),rng.uniform(-.86,.47),sin(az)))*sz
                mid=base.lerp(end,.53)+Vector((0,.027,0))
                w=Vector((sin(az),.13,-cos(az)))*sz*.222
                k=len(pts)
                pts.extend([base,mid+w,end,mid-w])
                faces.extend([(k,k+1,k+2),(k+2,k+3,k)])
            mesh('Nandina',pts,faces,rng.choice(momiji[:3]+plant+plant))
for j,y in enumerate([3.47,3.54,4.34,4.62,5.51]):
    tube([(-2.39+4.78*i/16,y-(.14+j*.034)*sin(pi*i/16),-31.25+.084*sin(pi*i/16)) for i in range(17)],.007 if j!=0 else .015,barrier,4,'Line')
# Red and white steel TV relay. Keep a clear channel over the central sun.
def corner(i,j):
    return (1.176+(-1 if i%2 else 1)*(.037+.29*(1-j/8)**2.1),j*.55,-31.71+(-1 if i<2 else 1)*(.037+.29*(1-j/8)**2.1))
for j in range(8):
    m=vermilion if (j//2)%2==0 else ivory
    for i,k in [(0,1),(1,3),(3,2),(2,0)]:
        tube([corner(i,j),corner(i,j+1)],.014,m,4,'Truss')
        tube([corner(i,j),corner(k,j)],.008,m,4,'Truss')
        tube([corner(i,j),corner(k,j+1)],.007,m,4,'Tie')
        tube([corner(k,j),corner(i,j+1)],.007,m,4,'Tie')
for h in [2.19,3.29]:
    lathe(1.176,h,-31.71,[(.154,-.06),(.17,.0),(.17,.093),(.04,.137)],vermilion,8,'Deck')
for i in range(6):
    tube([(1.176,4.35+i*.113,-31.71),(1.176,4.47+i*.113,-31.71)],.027-i*.003,ivory if i%2 else red,6,'Aerial')
# Sample real contact visibility from the modeled objects, including the ground.
bpy.context.view_layer.update()
points=[];faces=[];normals=[];cols=[]
for o in bpy.context.scene.objects:
    g=o.data
    n=len(points)
    g.calc_loop_triangles()
    faces.extend(tuple(n+i for i in tri.vertices) for tri in g.loop_triangles)
    for v in g.vertices:
        x,y,z=v.co
        points.append(Vector((x,z,-y)))
        a,b,c=v.normal
        normals.append(Vector((a,c,-b)).normalized())
        cols.append(g.materials[0]['web'])
assert len(points)<65536
bvh=BVHTree.FromPolygons(points,faces,all_triangles=True)
hemi=[]
for i in range(16):
    f=(i+.5)/16
    hemi.append((f**.5*cos(2.4*i),f**.5*sin(2.4*i),(1.-f)**.5))
data=bytearray(struct.pack('<II',len(points),len(faces)))
for p,w,tint in zip(points,normals,cols):
    u=w.orthogonal().normalized()
    v=w.cross(u)
    visibility=1.
    for a,b,c in hemi:
        d=a*u+b*v+c*w
        hit=bvh.ray_cast(p+w*.0013,d,.359)[3]
        if hit is not None:visibility-=.054*.067/(hit+.067)
        elif d.y<-.01 and p.y<.34:visibility-=.048*.055/(p.y/-d.y+.055)
    color=[round(c*(max(.12,visibility)**.75)) for c in tint[:3]]
    data+=struct.pack('<hhhbbb4B',round(p.x*8000),round(p.y*5000),round(p.z*960),*(round(x*127) for x in w),*color,tint[3])
# Sort by depth for a contiguous visibility range, and for a cheaper mirror.
faces.sort(key=lambda t: -points[t[0]].z)
for tri in faces:data.extend(struct.pack('<3H',*tri))
packed=kumiko.pack(data)
(out/'roji.bin').write_bytes(packed)
print("Roji",len(points),len(faces),len(data),len(packed))
# Light rig for the master. Browser lighting in roji.js uses the same sources.
for x,z,c in [(1.24,2.3,(.21,.67,1)),(-1.28,-7.3,(.21,.67,1)),(2.4,-3.75,(1,.24,.05)),(-2.2,-1.25,(1,.35,.08)),(2.3,-10.8,(1,.33,.13))]:
    l=bpy.data.lights.new('Spill','AREA')
    l.energy=63;l.color=c;l.shape='RECTANGLE';l.size=1.6;l.size_y=.55
    obj=bpy.data.objects.new('Spill',l)
    bpy.context.collection.objects.link(obj)
    obj.location=(x,-z,2.72)
    obj.rotation_euler=Vector((-x*.5,0,-1)).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(.02,-1.27,.79))
camera=bpy.context.object
camera.rotation_euler=(Vector((-1.73,1.36,.52))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.lens=48
bpy.context.scene.camera=camera
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Roji.blend'),compress=True)
