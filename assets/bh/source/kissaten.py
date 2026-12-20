"""Final booth of the Tokyo walk. Build offline with Blender 5.3.
blender -b --factory-startup --python-exit-code 1 --python assets/bh/source/kissaten.py -- ../beyond-temp/kissaten
Packed coordinates preserve 0.01 mm details at the Mac, 0.2 mm in the room.
"""
import bpy, bmesh, gzip, math, random, struct, sys
from pathlib import Path
from math import sin, cos, pi, tau
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

out=Path(sys.argv[sys.argv.index("--")+1])
out.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
rnd=random.Random(44)
palette={}
batch=bytearray()
bounds=[]
primitives=[]
casts=[]
scope=bpy.context.scene
scope.unit_settings.system='METRIC'

def init(name,detail=False):
    global group,hero,pts,faces,slots,smooth
    group=name
    hero=detail
    pts,faces,slots,smooth=[],[],[],[]

def add(vs,fs,col,k,blend=False):
    offset=len(pts)
    pts.extend((x,-z,y) for x,y,z in vs)
    for f in fs:
        faces.append(tuple(i+offset for i in f))
        slots.append((col,k))
        smooth.append(blend)

def finish(shadow=False):
    mesh=bpy.data.meshes.new(group)
    mesh.from_pydata(pts,[],faces)
    ids={}
    for col,k in dict.fromkeys(slots):
        style=(col,k)
        if style not in palette:
            name={1:"Keyaki",2:"Walnut",3:"Metal",4:"Porcelain",5:"Display",6:"Keys",7:"Glazed",8:"Amber",9:"Shōji",10:"Sign",11:"Plant",12:"Sumi",13:"Notebook",14:"Perforation",15:"Roast",16:"Washi",17:"Glass",18:"Onyx",19:"Stitch"}.get(k,"Paint")
            mat=bpy.data.materials.new(name+" "+hex(col))
            mat.diffuse_color=(*(pow((col>>s&255)/255,2.2) for s in (16,8,0)),1)
            mat.metallic=.91 if k==3 else .01
            mat.roughness=.28 if k in [3,4,7] else .6
            palette[style]=mat
        ids[style]=len(mesh.materials)
        mesh.materials.append(palette[style])
    for p,s,sm in zip(mesh.polygons,slots,smooth):
        p.material_index=ids[s]
        p.use_smooth=sm
    mesh.update()
    mesh.calc_loop_triangles()
    # Read triangulated corners back from Blender including split normals.
    new=bpy.data.objects.new(group,mesh)
    scope.collection.objects.link(new)
    scale=100000 if hero else 5000
    normals=mesh.corner_normals
    for tri in mesh.loop_triangles:
        col,k=slots[tri.polygon_index]
        if shadow and k!=5:
            casts.append(tuple(pts[i] for i in tri.vertices))
        for vi,li in zip(tri.vertices,tri.loops):
            x,y,z=mesh.vertices[vi].co
            nx,ny,nz=normals[li].vector
            batch.extend(struct.pack('<hhhbbbBBBB',round(x*scale),round(z*scale),-round(y*scale),
                  round(nx*126),round(nz*126),-round(ny*126),k+(128 if hero else 0),col>>16,col>>8&255,col&255))
    print(group,len(mesh.loop_triangles))

def block(x,y,z,w,h,d,c,k=0,b=0,a=0,pitch=0,steps=1):
    bm=bmesh.new()
    bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:
        v.co.x*=w
        v.co.y*=h
        v.co.z*=d
    if b:
        bmesh.ops.bevel(bm,geom=list(bm.edges),offset=min(b,.49*min(w,h,d)),segments=steps,affect='EDGES')
    bm.verts.index_update()
    axes=Matrix.Rotation(a,3,'Y')@Matrix.Rotation(pitch,3,'X')
    add([axes@v.co+Vector((x,y,z)) for v in bm.verts],[[v.index for v in f.verts] for f in bm.faces],c,k)
    bm.free()

def axial(x,y,z,profile,color,k=0,n=28):
    vs=[(x+r*cos(a*tau/n),y+height,z+r*sin(a*tau/n)) for height,r in profile for a in range(n)]
    fs=[]
    for r in range(len(profile)-1):
        for i in range(n):
            p=n*r+i
            q=n*r+(i+1)%n
            fs.append((p,p+n,q+n,q))
    add(vs,fs,color,k,True)

def pot(x,y,z,r,h,c,k=0,n=18):
    axial(x,y,z,[(0,.0001),(0,r),(.07*h,r),(.93*h,r),(h,r),(h,.0001)],c,k,n)

def sweep(points,r,c,k=0,n=7):
    points=list(map(Vector,points))
    vs=[]; fs=[]
    for i,p in enumerate(points):
        tangent=(points[min(i+1,len(points)-1)]-points[max(0,i-1)]).normalized()
        a=tangent.cross(Vector((0,0,1)))
        if a.length<.05:a=tangent.cross(Vector((1,0,0)))
        a.normalize()
        b=tangent.cross(a)
        for j in range(n):
            vs.append(p+r*(a*cos(tau*j/n)+b*sin(tau*j/n)))
            l=i*n+j;m=i*n+(j+1)%n
            if i:fs.append((l-n,m-n,m,l))
    add(vs,fs,c,k,True)

def slab(y,w,d,h,r,c,k=3,z=0):
    # Planar milled edge with three recessed bevel rings.
    vs=[];fs=[]
    for yy,e in [(0,.0013),(.0011,.0003),(.002,0),(h-.00045,0),(h,.00044)]:
        for i in range(4):
            for j in range(9):
                a=(i+j/8)*pi/2
                vs.append(((w*.5-r)*(1 if i in (0,3) else -1)+(r-e)*cos(a),
                           y+yy,z+(d*.5-r)*(1 if i<2 else -1)+(r-e)*sin(a)))
    for l in range(4):
        for j in range(36):
            q=l*36+j;m=l*36+(j+1)%36
            fs.append((q,q+36,m+36,m))
    fs+= [tuple(range(36)),tuple(reversed(range(144,180)))]
    add(vs,fs,c,k)

metal=0xa7a8a8;dark=0x20201f;brass=0xc2904f;oak=0x713720
init("01 • Space silver · milled enclosure",True)
slab(.001,.3126,.2212,.0123,.0136,metal)
for i in [-1,1]:
    block(i*.142,.0144,-.038,.017,.00045,.116,0x939597,14)
    for z in [-.088,.088]:pot(i*.127,0,z,.009,.0014,dark,0,16)
    for z in [-.082,-.061,-.044]:
        block(i*.1563,.007,z,.0005,.004,.012,dark,0,.00015)
slab(.0132,.262,.111,.0026,.006,0x131318,0,-.038)
block(0,.01352,.061,.132,.0003,.081,0x595753)
block(0,.0138,.061,.131,.00035,.080,0xb6b8b8,3)
block(0,.0073,.11041,.046,.0063,.0013,0x777878,3,.0005)
block(0,.016,-.105,.27,.005,.009,0x151515,3,.002)
finish(True)

init("02 • Six rows of sculpted keycaps",True)
keys=[[1]*14,[1]*13+[1.6],[1.6]+[1]*13,[1.78]+[1]*11+[1.82],[2.28]+[1]*10+[2.32],[1,1,1,1.3,5.1,1.3,1,1,1,1]]
for row,widths in enumerate(keys):
    scale=.256/sum(widths)
    x=-.128
    for i,w in enumerate(widths):
        block(x+scale*w/2,.0162,-.083+.018*row,scale*w-.00136,.00138,.0159,0x232528,6,.00054)
        x+=w*scale
finish(True)

init("03 • Retina panel · black glass · notch",True)
theta=-.236
for x,y,z,w,h,d,c,k,b in [
    (0,.100,-.001,.3126,.215,.0044,metal,3,.0019),
    (0,.100,.0011,.3112,.2138,.00175,0x151518,18,.00069),
    (0,.103,.0021,.303,.197,.00042,0x191b21,5,0),
    (0,.1982,.00249,.033,.0069,.00032,0x101010,0,.00015),
    (0,.1985,.00275,.0022,.0022,.00034,0x28455d,17,0),
    (.005,.1985,.00275,.00083,.00083,.00034,0x2d2726,0,0)]:
    block(x,.018+y*cos(theta)-z*sin(theta),-.105+y*sin(theta)+z*cos(theta),w,h,d,c,k,b,0,theta,3)
finish(True)

init("04 • Arita coffee duo",True)
x=.243;z=.036
axial(x,0,z,[(0,.023),(.002,.047),(.01,.068),(.013,.072),(.014,.071),(.014,.067),(.012,.061),(.005,.04),(.005,.0001)],0xefe2bd,4,60)
axial(x,0,z,[(.005,.023),(.008,.025),(.011,.024),(.014,.026),(.018,.031),(.027,.037),(.045,.042),(.065,.043),(.074,.042),(.075,.041),(.075,.04),(.074,.039),(.051,.038),(.027,.034),(.019,.02)],0xeceadf,4,72)
for h,r in [(.071,.0425),(.015,.0705),(.01,.0251)]:
    axial(x,0,z,[(h-.0007,r),(h,r+.00018),(h+.00055,r)],brass,3,68)
sweep([(x+.039+.022*sin(i*pi/20),.044+.019*cos(i*pi/20),z) for i in range(21)],.0046,0xede6cb,4,10)
axial(x,.066,z,[(0,.0398),(-.0008,.037),(-.001,.00001)],0x4e2208,15,64)
for r in [.057,.059]:
    axial(x,.01,z,[(0,r),(.00042,r+.0005)],0x193461,7,60)
sweep([(.212,.013,.087),(.244,.014,.093),(.28,.016,.097),(.31,.018,.099)],.00169,0xbcb8ad,3,8)
block(.209,.013,.087,.021,.0043,.011,metal,3,.002,-.13,0,3)
finish(True)

init("05 • Bookcloth and mechanical pencil")
for i in range(3):
    block(-.314,.001+i*.01,-.006,.145,.002,.21,0x084442,19,.0009,-.22)
block(-.314,.011,-.006,.141,.018,.207,0xefe2cc,13,.0006,-.22)
for j in range(2):
    block(-.302+.006*j,.023,-.067,.079,.0004,.0015,brass,3,0,-.22)
sweep([(-.23,.027,.049),(-.342,.027,-.031)],.0044,0x451511,3,8)
sweep([(-.342,.027,-.031),(-.362,.027,-.045)],.0047,brass,3,8)
sweep([(-.231,.027,.049),(-.223,.027,.054)],.0037,brass,3,8)
finish(True)

init("06 • Keyaki slab and banker table")
block(0,-.034,0,1.42,.068,.77,0x94512b,1,.009,steps=3)
for i in [-1,1]:
    block(i*.51,-.387,0,.11,.68,.054,0x2c1810,2,.005)
    block(i*.51,-.681,0,.16,.053,.54,0x37291b,2,.01)
    block(i*.51,-.072,0,.128,.018,.548,brass,3,.004)
finish()

init("07 • Morning room")
block(0,-.751,0,5.3,.04,8,0x824321,1)
block(0,2.11,0,5.3,.08,8,0x352519,2)
for i in range(15):block(0,2,-3.6+i*.46,5.32,.19,.107,0x301f16,2)
for s in [-1,1]:
    block(s*2.52,.68,0,.08,2.86,8,0x634737,2)
    for i in range(10):block(s*2.428,.62,-3.2+i*.68,.13,2.72,.083,0x3f261c,2)
block(0,.7,-2.62,5.28,2.9,.13,0x9e7851,2)
for i in range(14):block(i*.39-2.54,.72,-2.5,.072,2.75,.081,0x422014,2)
block(.28,.71,-2.445,2.64,1,.021,0xb69773,9)
for i in range(23):
    block(-1.04+i*.12,.71,-2.42,.016,1.09,.035,0x3d2119,2)
for y in [.16,.34,.72,.93,1.24,1.65]:
    block(0,y,-2.39,5.27,.054,.072,0x522d17,2)
for i in range(4):
    block(1.3+i*.3,.9,-2.365,.29,.88,.025,0x17444c,16)
block(1.75,1.37,-2.36,1.46,.06,.053,brass,3)
block(1.75,1,-2.345,.65,.31,.02,0xc09871,10)
for x in [-2.30,-1.24,-.91,.57]:
    block(x,.616,-2.358,.034,1.31,.032,0x361b11,2)
for y in [.23,.52,.85,1.18]:
    block(-1.78,y,-2.24,1.27,.041,.38,0x502714,2)
    for i in range(10):
        x=-2.31+i*.113
        h=rnd.uniform(.07,.17)
        if i%2:
            pot(x,y+.021,-2.21,.04,h,0x7d4323,17)
            pot(x,y+h+.021,-2.21,.041,.022,brass,3)
            pot(x,y+h*.38,-2.21,.041,h*.43,0xecc78d,0)
        else:
            axial(x,y+.021,-2.21,[(0,.032),(.055,.041),(.084,.04),(.087,.035),(.064,.034)],rnd.choice([0xe5e4d1,0x23403e]),7,16)
block(0,-.305,-1.12,4,.78,.445,0x583620,2,.011)
block(0,.125,-1.12,4.14,.085,.588,0x884527,1,.018)
for i in range(36):
    block(-1.931+i*.11,-.312,-.884,.098,.75,.026,0x774329,2)
for x in [-1.6,-1.06,1.06,1.6]:
    pot(x,-.725,-.5,.042,.41,brass,3)
    pot(x,-.73,-.5,.18,.036,0x352316,3)
    pot(x,-.32,-.5,.183,.074,0x124941,19)
for z in [1.73,2.89]:
    for s in [-1,1]:
        block(s*1.73,-.05,z,1.07,.068,.61,0x90472b,1,.012)
        block(s*1.73,-.39,z,.14,.67,.29,0x452a17,2)
        for sign in [-1,1]:
            block(s*1.73,-.46,z+sign*.51,1.03,.53,.42,0x173f32,19,.059)
            block(s*1.73,-.18,z+sign*.66,1.035,.74,.15,0x164431,19,.055)
finish()

init("08 • Siphon bar and pendants")
for i,x in enumerate([-1.61,-.85,.13,1.04,1.74]):
    y=.89+.106*sin(i*2)
    z=-1.24
    pot(x,y+.15,z,.006,2-y,0x26201c)
    pot(x,y+.12,z,.051,.056,brass,3)
    axial(x,y,z,[(0,.016),(.025,.079),(.105,.078),(.126,.047)],0xffc478,8)
    axial(x,y,z,[(.043,.164),(.054,.166),(.09,.097),(.142,.046),(.151,.046),(.152,.028)],0x1b4035,7,40)
    axial(x,y,z,[(.039,.165),(.043,.165),(.047,.166)],brass,3,40)
    for j in range(3):
        pot(x-.107+j*.082,.169,-1.23,.035,.086,0x482d22,17,10)
        pot(x-.107+j*.082,.25,-1.23,.017,.056,0x80462c,17,10)
for i in range(3):
    x=.75+i*.227
    pot(x,.167,-1,.087,.022,0x353332,3)
    pot(x-.066,.181,-1,.008,.328,brass,3)
    pot(x,.209,-1,.043,.049,brass,3)
    axial(x,.243,-1,[(.02,.024),(.04,.052),(.092,.06),(.123,.023),(.141,.023),(.16,.06),(.268,.06)],0xa16b47,17)
    pot(x,.503,-1,.063,.012,0x151311)
    pot(x,.37,-1,.032,.016,0x9f7346,3)
for i in range(4):
    for j in range(6):
        x=-.82+i*.139
        axial(x,.169+j*.021,-1,[(0,.031),(.032,.049),(.034,.046),(.016,.038)],0xe3dbc9,7,20)
finish()

init("09 • Paper lamp, side windows and maple")
for x in [2.4,-2.4]:
    block(x,.76,.98,.014,1.81,5.75,0xfee8c9,9)
    for i in range(24):
        block(x*.99,.76,-1.7+.23*i,.04,1.94,.027,0x431f15,2)
    for i in range(7):
        block(x*.98,-.14+.3*i,.052+1,.04,.031,5.73,0x431f15,2)
x=-.507;z=-.206
pot(x,0,z,.083,.012,0x392012,3)
pot(x,.012,z,.055,.013,brass,3)
pot(x,.025,z,.009,.309,brass,3)
axial(x,.166,z,[(0,.131),(.015,.133),(.199,.083),(.205,.083)],0xffbd66,8,48)
for h,r in [(0,.133),(.201,.084)]:pot(x,.166+h,z,r,.004,0x734723,3,44)
pot(x,.368,z,.016,.026,brass,3)
x=.517;z=-.206
axial(x,0,z,[(0,.043),(.022,.056),(.068,.074),(.108,.065),(.126,.026),(.167,.024),(.169,.021),(.126,.021)],0x164945,7,48)
for i in range(16):
    a=tau*i/16
    h=rnd.uniform(.254,.632)
    path=[(.52+.174*cos(a)*t*t,.131+t*h,z+.144*sin(a)*t*t) for t in (0,.4,.7,1)]
    sweep(path,.002,0x543717,2,5)
    for v in path[1:]:
        for j in range(3):
            u=a+j*2
            vec=Vector((cos(u)*.096,.036+.019*sin(u),sin(u)*.066))
            b=Vector((sin(u)*.023,.01,-cos(u)*.023))
            p=Vector(v)
            add([p,p+.53*vec+b,p+vec,p+.53*vec-b,p+.54*vec+Vector((0,.019,0))],
                [(0,1,4),(1,2,4),(2,3,4),(3,0,4)],rnd.choice([0x60872e,0x183f23,0x4e641b,0x8e9b33]),11)
finish()

# Dominant daylight from the right, baked once at the worktop in Blender.
vertices=[pt for tri in casts for pt in tri]
bvh=BVHTree.FromPolygons(vertices,[(i,i+1,i+2) for i in range(0,len(vertices),3)],all_triangles=True)
size=512
key=Vector((.847,.424,1)).normalized()
shadow=bytearray()
for j in range(size):
    for i in range(size):
        p=((i+.5)/size*1.04-.52,.4-(j+.5)/size*.8,.00003)
        co=bvh.ray_cast(p,key,.88)[0]
        shadow.append(max(1,255-int(co.z*485)) if co else 0)
for name,where,colour,power,diameter in [
    ('Window',(1.44,.55,2.1),(1,.71,.44),145,2),
    ('Pendant',(-.5,.206,.253),(1,.51,.19),6,.22),
    ('Skylight',(-1,-1.1,1.26),(.51,.69,1),87,1.2)]:
    lamp=bpy.data.lights.new(name,'AREA')
    lamp.shape='DISK'
    lamp.size=diameter
    lamp.energy=power
    lamp.color=colour
    light=bpy.data.objects.new(name,lamp)
    light.location=where
    light.rotation_euler=(-light.location).to_track_quat('-Z','Y').to_euler()
    scope.collection.objects.link(light)
camera=bpy.data.cameras.new("Morning focus")
camera.lens=51
scope.camera=bpy.data.objects.new("Camera",camera)
scope.collection.objects.link(scope.camera)
scope.camera.location=(-.36,-.7,.382)
scope.camera.rotation_euler=(Vector((.017,0,.1))-scope.camera.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.wm.save_as_mainfile(filepath=str(out/"Kissaten.blend"))
assert len(batch)%39==0
result=gzip.compress(batch+shadow,compresslevel=7,mtime=0)
(out/'kissaten.bin').write_bytes(result)
print('triangles',len(batch)//39,'gzipped bytes',len(result))
