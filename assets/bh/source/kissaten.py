"""Final booth of the Tokyo walk. Build offline with Blender 5.3.
blender -b --factory-startup --python-exit-code 1 --python assets/bh/source/kissaten.py -- ../beyond-temp/kissaten
Packed coordinates preserve 0.01 mm details at the Mac, 0.2 mm in the room.
"""
import bpy, bmesh, gzip, math, random, struct, sys
from pathlib import Path
from math import sin, cos, pi, tau
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

args=sys.argv[sys.argv.index("--")+1:]
out=Path(args[0])
out.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
rnd=random.Random(44)
palette={}
batch=bytearray()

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
            name={1:"Keyaki",2:"Walnut",3:"Metal",4:"Porcelain",5:"Display",6:"Keys",7:"Glazed",8:"Amber",9:"Shōji",10:"Sign",11:"Plant",12:"Sumi",13:"Notebook",14:"Perforation",15:"Roast",16:"Washi",17:"Glass",18:"Onyx",19:"Stitch",20:"Anodized aluminium",21:"Paper coaster",22:"Blue glaze",23:"Folded silk",24:"Pottery",25:"Bronze badge",26:"Paper label",27:"Silver plate",28:"Lacquer"}.get(k,"Paint")
            mat=bpy.data.materials.new(name+" "+hex(col))
            mat.diffuse_color=(*(pow((col>>s&255)/255,2.2) for s in (16,8,0)),1)
            mat.metallic=.91 if k in [3,14,20] else .0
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

def slab(y,w,d,h,r,c,k=20,z=0):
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
slab(.01075,.1315,.08055,.0027,.0051,0x8c8d8e,0,.061)
slab(.01082,.1308,.0798,.00276,.0047,0xb5b7ba,20,.061)
block(0,.0073,.11041,.046,.0063,.0013,0x686865,20,.0005)
block(0,.016,-.105,.27,.005,.009,0x151515,3,.002)
# A thin rolled chamfer picks up the paper lamp at grazing angles.
block(0,.01145,.11058,.273,.00049,.0003,0xcacccd,3,.00012)
for i in [-1,1]:
    block(.139*i,.014,-.102,.021,.0043,.0075,metal,20,.0012)
    for z in [-.088,-.061,-.044]:
        block(.15651*i,.007,z,.00028,.0015,.008,0x777d81,3)
    for z in [-.102,.097]:
        pot(.136*i,.00075,z,.0037,.00086,0x181916,7,10)
finish(True)

init("02 • Six rows of sculpted keycaps",True)
keys=[[1]*14,[1]*13+[1.6],[1.6]+[1]*13,[1.78]+[1]*11+[1.82],[2.28]+[1]*10+[2.32],[1,1,1,1.3,5.1,1.3,1,1,1,1]]
for row,widths in enumerate(keys):
    scale=.256/sum(widths)
    x=-.128
    for i,w in enumerate(widths):
        block(x+scale*w/2,.0162,-.083+.018*row,scale*w-.00136,.00138,.0159,0x232528,6,.00056)
        x+=w*scale
# Ceramic fingerprint key with machined steel collar.
pot(.1188,.01685,-.083,.0064,.00038,0xababab,3,28)
pot(.1188,.01718,-.083,.00605,.00013,0x1d1e20,18,28)
finish(True)

init("03 • Retina panel · black glass · notch",True)
theta=-.236
for x,y,z,w,h,d,c,k,b in [
    (0,.100,-.001,.3126,.215,.0044,metal,20,.0019),
    (0,.100,.0011,.3112,.2138,.00175,0x151518,18,.00069),
    (0,.103,.0021,.303,.197,.00042,0x191b21,5,0),
    (0,.1982,.00249,.033,.0069,.00032,0x101010,0,.00015),
    (0,.1985,.00275,.0022,.0022,.00034,0x28455d,17,0),
    (.005,.1985,.00275,.00083,.00083,.00034,0x2d2726,0,0)]:
    block(x,.018+y*cos(theta)-z*sin(theta),-.105+y*sin(theta)+z*cos(theta),w,h,d,c,k,b,0,theta,3)
finish(True)

laptopCount=len(batch)//13
laptopCasts=len(casts)

init("04 • Arita coffee duo",True)
x=.243;z=.036
# Braided base and embroidered outer edge under the porcelain.
pot(x,.0001,z,.078,.00165,0x50371f,21,68)
for r in [.075,.077]:
    axial(x,.00165,z,[(0,r),(.00043,r+.00012),(.00045,r+.0003)],0xaa7d40,21,76)
axial(x,0,z,[(0,.023),(.002,.047),(.01,.068),(.013,.072),(.014,.071),(.014,.067),(.012,.061),(.005,.04),(.005,.0001)],0xefe6d2,22,72)
axial(x,0,z,[(.005,.023),(.008,.025),(.011,.024),(.014,.026),(.018,.031),(.027,.037),(.045,.042),(.065,.043),(.074,.042),(.075,.041),(.075,.04),(.074,.039),(.051,.038),(.027,.034),(.019,.02)],0xf7f4e8,4,88)
for h,r in [(.071,.0425),(.015,.0705),(.01,.0251)]:
    axial(x,0,z,[(h-.0007,r),(h,r+.00018),(h+.00055,r)],brass,3,68)
sweep([(x+.039+.022*sin(i*pi/20),.044+.019*cos(i*pi/20),z) for i in range(21)],.0046,0xe4ddca,22,10)
axial(x,.066,z,[(0,.0398),(-.0008,.037),(-.001,.00001)],0x4e2208,15,88)
for r in [.057,.059]:
    axial(x,.01,z,[(0,r),(.00042,r+.0005)],0x193461,7,60)
# Drawn silver spoon with thin rim, concave bowl and widening handle.
vs=[]; fs=[]
for ring,r in enumerate([.001,.25,.49,.79,.96,1.,.992,.85,.58,.34,.001]):
    for i in range(34):
        a=tau*i/34
        ux=.014*r*cos(a); uz=.0085*r*sin(a)*(1.-.16*cos(a))
        vs.append((.204+ux-.15*uz,.013+.004*r*r+(.0006 if ring>5 else 0),.071+uz+.15*ux))
        if ring:
            m=34*ring+i
            n=34*ring+(i+1)%34
            fs.append((m,n,n-34,m-34))
add(vs,fs,0xcfcecb,27,True)
vs=[];fs=[]
for i,(d,r) in enumerate([(0,.0013),(.015,.0018),(.047,.0023),(.081,.0032),(.087,.004),(.091,.0039),(.093,.0026),(.094,.00014)]):
    for j in range(9):
        a=tau*j/9
        vs.append((.217+d,.0174+.04*d+.00069*cos(a),.073+.165*d+r*sin(a)))
        if i:
            m=i*9+j;n=i*9+(j+1)%9
            fs.append((m,n,n-9,m-9))
add(vs,fs,0xe7dcbf,27,True)
finish(True)

init("05 • Bookcloth and mechanical pencil")
for i in [0,2]:
    block(-.314,.001+i*.01,-.006,.145,.002,.21,0x0d3a35,19,.0009,-.22)
block(-.314,.011,-.006,.141,.018,.207,0xe8c689,13,.0006,-.22)
block(-.383,.011,-.0215,.007,.022,.21,0x0f312b,19,.003,-.22,0,3)
block(-.304,.0225,-.05,.069,.0003,.035,0xa8863c,25,0,-.22)
# A vermilion bookmark and a brass pen clip.
block(-.333,.009,.101,.008,.0015,.044,0xb3311e,19,.0003,-.17)
sweep([(-.34,.029,-.032),(-.339,.033,-.027),(-.316,.033,-.01)],.00135,brass,3,7)
sweep([(-.23,.027,.049),(-.342,.027,-.031)],.0044,0x451511,3,8)
sweep([(-.342,.027,-.031),(-.362,.027,-.045)],.0047,brass,3,8)
sweep([(-.231,.027,.049),(-.223,.027,.054)],.0037,brass,3,8)
finish(True)

# Finely turned lacquer tea caddy. Lathe cuts are kept in the silhouette.
init("05b • Natsume and service tray")
x=.299; z=-.174
axial(x,.0001,z,[(0,.0001),(0,.049),(.004,.069),(.011,.074),(.013,.072),(.009,.058),(.006,.0001)],0x361510,7,48)
axial(x,.0114,z,[(0,.0735),(.0011,.0734),(.0013,.071)],brass,3,48)
axial(x,.006,z,[(0,.024),(.006,.038),(.011,.042),(.019,.046),(.044,.045),(.053,.042),(.056,.041),(.058,.041)],0x671612,28,44)
axial(x,.062,z,[(0,.042),(.0015,.044),(.007,.044),(.011,.041),(.014,.032),(.015,.021),(.016,.0001)],0x4e160d,28,44)
for h,r in [(.063,.0445),(.065,.0445),(.013,.0398)]:
    axial(x,h,z,[(0,r),(.0007,r+.00012),(.001,r-.0002)],brass,3,52)
axial(x,.077,z,[(0,.005),(.002,.006),(.005,.007),(.009,.006),(.009,.0001)],brass,3,28)
finish(True)

init("06 • Keyaki slab and banker table")
block(0,-.034,0,1.42,.068,.77,0x824227,1,.009,steps=3)
for i in [-1,1]:
    block(i*.51,-.387,0,.11,.68,.054,0x2c1810,2,.005)
    block(i*.51,-.681,0,.16,.053,.54,0x37291b,2,.01)
    block(i*.51,-.072,0,.128,.018,.548,brass,3,.004)
finish()

backgroundStart=len(batch)//13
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
for i,x in enumerate([-1.61,-.85,.13,1.04,1.74]):
    for j in range(3):
        at=x-.107+j*.082
        pot(at,.207,-1.23,.0356,.031,0xf5dfb1,26,12)
        pot(at,.298,-1.23,.0178,.012,brass,3,12)
for i in range(3):
    x=1.338+i*.227
    pot(x,.167,-1,.087,.022,0x353332,3)
    pot(x-.066,.181,-1,.008,.328,brass,3)
    pot(x,.209,-1,.043,.049,brass,3)
    axial(x,.243,-1,[(.02,.024),(.04,.052),(.092,.06),(.123,.023),(.141,.023),(.16,.06),(.268,.06)],0xa16b47,17)
    pot(x,.503,-1,.063,.012,0x151311)
    pot(x,.516,-1,.015,.022,0x321f18,3)
    axial(x,.268,-1,[(0,.022),(.028,.052),(.047,.054),(.047,.0001)],0x632110,17,16)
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
finish()

# The regular from the bar, stopping by for a cold brew on the way home.
# Reuse the registered HSRD-100 seated capture in kanpai.bin. The model
# sits with its back to the camera. Preserve the hairline and garment
# silhouette at this distance, dropping hidden facial and digit detail.
def reader():
    # Optional second argument pins the seated guest source for reproduction.
    master=Path(args[1]) if len(args)>1 else Path(__file__).resolve().parents[1]/"kanpai.bin"
    raw=gzip.decompress(master.read_bytes())
    assert raw[:4]==b'SCN1' and raw[8:12]==b'KNP2'
    n,m=struct.unpack_from('<HH',raw,12)
    parts=[]
    x0,z0=.383,-.59
    for i in range(n):
        x,y,z,_,_,_,j,k,r,g,b,ao,fine=struct.unpack_from('<hhhbbb7B',raw,16+i*16)
        j-=16
        x,y,z=x/12000-2.255,y/12000-.886,z/12000-.975
        # The café bar is higher than the izakaya side table.
        if j==6:y+=.044*max(0.,min(1.,(-z-.29)/.14))
        if j==5:y-=.017*max(0.,min(1.,(-x-.15)/.167))
        # A cropped jacket over the mock neck, and a smoked glass.
        c,id=0x1e2630,31
        if k==5:c=0x652627 if r>139 else 0x4c1a1e
        if k in (1,10,12) or k>=32:c=0xd6a082
        if k==13 or (j==2 and k==10 and x>-.134):c=0x241815
        if k==4:c,id=(0x583119 if y>.22 else 0x453526),34
        if k==3:c=brass
        if j==2:id=32 if k==13 else 33
        if j in (4,5):id=34
        parts.append((j,(x0-z,y,z0+x),c,id))
    triangles=[]
    for i in range(m):
        tri=struct.unpack_from('<3H',raw,16+n*16+i*6)
        if parts[tri[0]][0]>=0:triangles.append(tri)
    init("09b • First light · returning regular")
    index={}
    for tri in triangles:
        mapped=[]
        for i in tri:
            if i not in index:
                index[i]=len(pts)
                x,y,z=parts[i][1]
                pts.append((x,-z,y))
            mapped.append(index[i])
        faces.append(mapped)
        slots.append(parts[tri[0]][2:])
        smooth.append(True)
    # Collapse in Blender, keeping the capture out of the web payload.
    material=list(dict.fromkeys(slots))
    geo=bpy.data.meshes.new("Regular · café silhouette")
    geo.from_pydata(pts,[],faces)
    for pair in material:
        geo.materials.append(bpy.data.materials.new("Patron "+str(pair)))
    for f,slot in zip(geo.polygons,slots):
        f.material_index=material.index(slot)
    ob=bpy.data.objects.new("Registration",geo)
    scope.collection.objects.link(ob)
    ob.modifiers.new("Far","DECIMATE").ratio=.31
    bpy.context.view_layer.update()
    compact=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    pts[:]=[tuple(v.co) for v in compact.vertices]
    faces[:]=[tuple(p.vertices) for p in compact.polygons]
    slots[:]=[material[p.material_index] for p in compact.polygons]
    smooth[:]=[True]*len(faces)
    bpy.data.objects.remove(ob,do_unlink=True)
    bpy.data.meshes.remove(geo)
    finish()
    scope.objects[group]["Attribution"]="HSRD-100, Digital Reality Lab (2025), HSR0015-Body-023, CC BY 4.0. See CAST.txt"
    init("09d • Walnut bob · nape and overlapping locks")
    # Crown and layered locks fitted over the scan. Angular offset across
    # each ring follows the parting, then rolls below the nape.
    rings=[(.704,.001,.001,-.025),(.700,.041,.044,-.016),(.686,.075,.081,-.012),
           (.654,.100,.106,-.006),(.613,.113,.119,-.002),(.557,.120,.131,0),
           (.496,.123,.131,.003),(.431,.124,.135,.006),(.386,.117,.137,.011),
           (.357,.112,.127,.016),(.353,.094,.103,.015)]
    def lock(i,a,r):
        y,rx,rz,x=rings[i]
        t=i/10
        delta=(.095*sin(t*4.4+a*1.35)-.035)*t
        neck=max(.0,min(1.,(i-5)/4))
        y+=neck*(.009*sin(a*5)+.003*sin(a*11))
        return (x0+.025+x+(rx+r)*sin(a+delta),y,z0-.088+(rz+r)*cos(a+delta)+.014*neck)
    for j in range(50):
        a=-1.98+3.96*j/50
        b=a+3.96/50
        add([lock(i,m,.0) for i in range(len(rings)) for m in (a,b)],
            [(2*i,2*i+1,2*i+3,2*i+2) for i in range(10)],0x241611,32,True)
    for j in range(38):
        a=-1.93+3.86*j/38
        w=.144+.026*sin(j*4.5)
        vs=[]
        for i in range(1,11):
            for side in (-1,0,1):
                p=lock(i,a+w*.5*side,.0005 if side else .0035+.001*sin(j*2.7))
                vs.append((p[0],p[1]-.011*max(0.,(i-7)/3)*(.5+.5*sin(j*3.65)),p[2]))
        add(vs,[(3*i+s,3*i+s+1,3*i+s+4,3*i+s+3) for i in range(9) for s in (0,1)],
            [0x281814,0x211916,0x291e15,0x2d1f15,0x231914][j%5],32,True)
    # A small folded enamel barrette held by a brass clasp.
    block(x0+.036,.540,z0+.044,.071,.016,.011,0x9e3430,33,.0022,0,.0,2)
    for i in [-1,1]:
        block(x0+.036,.540+i*.006,z0+.05,.067,.001,.001,0xecc675,33)
    for i in range(5):
        block(x0+.012+i*.012,.540,z0+.051,.004,.004,.001,0xecc675,33)
    # Wide ribbed lower band covers the waist all the way around the seat.
    axial(x0+.004,-.061,z0,[(0,.173),(.016,.175),(.05,.166),(.099,.139),(.117,.126)],0x501d22,31,34)
    finish()
    init("09c • Walnut stool, porcelain saucer and the morning paper")
    pot(x0,-.725,z0,.042,.55,brass,3)
    pot(x0,-.73,z0,.18,.036,0x352316,3)
    pot(x0,-.218,z0,.159,.079,0x114237,19)
    pot(x0,-.449,z0,.136,.021,brass,3)
    pot(.206,.167,-.968,.074,.003,0xe1cfb1,7)
    block(.824,.171,-.974,.354,.005,.264,0xd4bf9e,0,.001)
    for i in range(15):
        block(.675+i*.021,.1737,-.99,.008,.0003,.167,0x907461,0)
    block(.821,.174,-.889,.319,.0003,.014,0x612613,0)
    finish()
reader()
backgroundEnd=len(batch)//13
init("10 • Washi, brass and garden leaves")
x=-.507;z=-.206
pot(x,0,z,.083,.012,0x392012,3)
pot(x,.012,z,.055,.013,brass,3)
pot(x,.025,z,.009,.309,brass,3)
# Pleated washi shade with a brass harp and two rings.
vs=[];fs=[]
for ring,(h,r) in enumerate([(0,.131),(.009,.133),(.194,.084),(.203,.083)]):
    for i in range(148):
        a=tau*i/148
        rad=r+.0025*(i%2)
        vs.append((x+rad*cos(a),.166+h,z+rad*sin(a)))
        if ring:
            m=ring*148+i;n=ring*148+(i+1)%148
            fs.append((m,m-148,n-148,n))
add(vs,fs,0xffcb82,23)
for i in range(4):
    a=tau*i/4
    sweep([(x,.35,z),(x+.082*cos(a),.362,z+.082*sin(a))],.0018,brass,3,6)
for i in range(3):pot(x,.017+.009*i,z,.062-.019*i,.0087,brass,3,36)
for i in range(8):
    a=tau*i/8
    pot(x+.072*cos(a),.012,z+.072*sin(a),.0025,.0018,0x433622,3,8)
for h,r in [(0,.133),(.201,.084)]:pot(x,.166+h,z,r,.004,0x734723,3,44)
pot(x,.368,z,.016,.026,brass,3)
x=.517;z=-.206
axial(x,0,z,[(0,.043),(.022,.056),(.068,.074),(.087,.073),(.103,.066),(.122,.047),(.132,.031),(.144,.024),(.164,.024),(.166,.026),(.169,.026),(.169,.021),(.126,.021)],0x205851,24,64)
for i in range(20):
    a=tau*i/20
    h=rnd.uniform(.254,.632)
    path=[(.52+.174*cos(a)*t*t,.131+t*h,z+.144*sin(a)*t*t) for t in (0,.4,.7,1)]
    sweep(path,.002,0x543717,2,5)
    for v in path[1:]:
        for j in range(3):
            u=a+j*2
            vec=Vector((cos(u)*.096,.036+.019*sin(u),sin(u)*.066))
            b=Vector((sin(u)*.023,.01,-cos(u)*.023))
            p=Vector(v)
            vs=[];fs=[]
            for row in range(6):
                d=row*.2
                center=p+d*vec+Vector((0,.043*sin(pi*d)-.031*d*d,0))
                for side in (-1,0,1):
                    vs.append(center+b*side*(.015+sin(pi*d)) + Vector((0,-.007*abs(side)*sin(pi*d),0)))
                if row:
                    t=row*3
                    fs.extend([(t-3,t,t+1,t-2),(t-2,t+1,t+2,t-1)])
            add(vs,fs,rnd.choice([0x60872e,0x183f23,0x4e641b,0x8e9b33]),11,True)
finish(True)

phoneStart=len(batch)//13
phoneCast=len(casts)
init("12 • Walnut MagSafe cradle",True)
slab(.0001,.111,.095,.008,.024,0x542713,2,-.024)
slab(.0076,.108,.092,.0025,.0225,0xbf8841,3,-.024)
slab(.0095,.106,.091,.0046,.022,0x5d321d,2,-.024)
block(0,.058,-.043,.038,.098,.005,0xa37032,3,.0012,0,-.116,3)
block(0,.06,-.044,.034,.101,.006,0x542910,2,.002,0,-.116,3)
# Brass type inset into the front face.
block(0,.006,.0235,.026,.0044,.00032,0xc59865,3,.00015)
for i in [-1,0,1]:
    block(i*.005,.006,.02385,.003,.00065,.00042,0x351e13,0,.0001)
# Padded brass toes meet the ceramic lip, keeping the support visible
# in the almost head-on framing as the lens passes the tabletop.
for x in [-.023,.023]:
    block(x,.0218,-.003,.009,.017,.024,0xad6e36,3,.0014,0,0,3)
    block(x,.03,-.0006,.0096,.0015,.019,0x23160e,0,.00063,0,0,3)
    block(x,.0297,.0088,.009,.0068,.0023,0xba8645,3,.00086,0,0,3)
def display(z,w,h,r,c,k,dx=0,dy=0):
    # The origin is at the centre of the emitting OLED panel.
    p=.256
    v=[]
    for i in range(4):
        for j in range(13):
            a=(i+j/12)*pi/2
            x=dx+(w*.5-r)*(1 if i in (0,3) else -1)+r*cos(a)
            y=dy+(h*.5-r)*(1 if i<2 else -1)+r*sin(a)
            v.append((x,.104+y*cos(p)+z*sin(p),-.019-y*sin(p)+z*cos(p)))
    add(v,[tuple(range(52))],c,k)
def casing(loops,w,h,r,c,k,dx=0,dy=0):
    # Polished milled rim with a small bevel at each end.
    p=.256
    v=[]
    for z,b in loops:
        for i in range(4):
            for j in range(13):
                a=(i+j/12)*pi/2
                x=dx+(w*.5-r)*(1 if i in (0,3) else -1)+(r-b)*cos(a)
                y=dy+(h*.5-r)*(1 if i<2 else -1)+(r-b)*sin(a)
                v.append((x,.104+y*cos(p)+z*sin(p),-.019-y*sin(p)+z*cos(p)))
    fs=[]
    for l in range(len(loops)-1):
        for j in range(52):
            a=52*l+j;b=52*l+(j+1)%52
            fs.append((a,b,b+52,a+52))
    add(v,fs,c,k)
casing([(-.033,.001),(-.032,0),(-.010,0),(-.009,.0005)],.052,.052,.025,brass,3)
display(-.033,.050,.050,.024,0x714124,2)
finish(True)
init("13 • Pocket · titanium, ceramic and glass",True)
casing([(-.009,.001),(-.00884,.00044),(-.0085,.00014),(-.0082,0),
        (-.00164,0),(-.00126,.00012),(-.001,.00039),(-.00087,.0007)],.075,.154,.012,0xbfb1a2,3)
display(-.009,.073,.152,.011,0x27221d,18)
casing([(-.00088,0),(-.0005,.00012),(-.00011,.00047)],.0736,.1526,.0113,0x141519,18)
display(-.00011,.07266,.15166,.01083,0x07080b,0)
display(0,.069,.147,.0094,0x242428,29)
# Opaque island and rings are modelled over the display.
display(.000075,.020,.0056,.0028,0x060607,30,dy=.0684)
display(.000097,.0042,.0042,.00207,0x232836,30,.00693,.0684)
display(.000128,.00315,.00315,.00155,0x0b111c,30,.00693,.0684)
display(.000150,.0011,.0011,.00052,0x526387,30,.00737,.06886)
display(.00006,.023,.0007,.00033,0xeedcd1,30,dy=-.0711)
display(.00001,.010,.00058,.00028,0x252326,30,dy=.075)
for x,y,h in [(-.0376,.044,.0063),(-.0376,.023,.012),(-.0376,.005,.012),(.0376,.016,.018)]:
    block(x,.104+y*cos(.256)-.0047*sin(.256),-.019-y*sin(.256)-.0047*cos(.256),
          .00094,h,.003,0x888280,3,.00044,0,-.256,2)
finish(True)
# Dominant daylight from the right, baked once at the worktop in Blender.
def shadowPlate(shape):
    vertices=[pt for tri in shape for pt in tri]
    bvh=BVHTree.FromPolygons(vertices,[(i,i+1,i+2) for i in range(0,len(vertices),3)],all_triangles=True)
    size=512
    key=Vector((.847,.424,1)).normalized()
    # Seven distributed taps per texel and source, sampled offline. The
    # coordinates baked into the two channels are in [0, +Z] web convention.
    shadow=bytearray()
    source=Vector((-.507,.206,.117))
    sun=[key+Vector((.058*cos(i*2.39),.063*sin(i*2.39),0)) for i in range(7)]
    lamp=[source+Vector((.068*cos(i*2.39),.071*sin(i*2.39),.027*cos(i*4.11))) for i in range(7)]
    for j in range(size):
        for i in range(size):
            p=Vector((((i+.5)/size-.5)*1.44,.407-(j+.5)/size*.814,.00002))
            a=sum(bvh.ray_cast(p,u,.76)[0] is None for u in sun)
            b=sum(bvh.ray_cast(p,u-p,.82*(u-p).length)[0] is None for u in lamp)
            shadow.extend((round(255*a/7),round(255*b/7)))
    return shadow
desktop=shadowPlate(casts[:phoneCast])
phone=shadowPlate(casts[laptopCasts:])
shadow=bytearray(len(desktop)*2)
shadow[0::4],shadow[1::4],shadow[2::4],shadow[3::4]=desktop[0::2],desktop[1::2],phone[0::2],phone[1::2]
for ob in scope.objects:
    if ob.name.startswith(("01 ","02 ","03 ")):
        ob.hide_viewport=ob.hide_render=True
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
# Most adjacent triangles repeat corners. Encode a byte for each vertex
# with the distance to the last occurrence in a 255-corner window. Only
# misses carry a 13-byte delta against the previous literal.
seen={}
refs=bytearray()
literal=bytearray()
last=bytes(13)
for i in range(len(batch)//13):
    p=bytes(batch[i*13:i*13+13])
    d=i-seen.get(p,-256)
    seen[p]=i
    refs.append(d if d<256 else 0)
    if d>=256:
        literal.extend((x-y)&255 for x,y in zip(p,last))
        last=p
header=struct.pack('<IIIII4s',backgroundStart,backgroundEnd,laptopCount,phoneStart,len(refs),b'KSA2')
# Preserve every original delta while grouping similar byte fields for gzip.
assert len(literal)==refs.count(0)*13
lanes=b''.join(literal[k::13] for k in range(13))
result=gzip.compress(header+refs+lanes+shadow,compresslevel=9,mtime=0)
(out/'kissaten.bin').write_bytes(result)
print('triangles',len(batch)//39,'gzipped bytes',len(result))
