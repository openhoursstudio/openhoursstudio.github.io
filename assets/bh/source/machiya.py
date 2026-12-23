"""Furniture and fittings for the two central shops. Units m, Blender +Z up.
blender -b --factory-startup --python-exit-code 1 --python assets/bh/source/machiya.py -- ../beyond-temp/machiya
"""
import sys
import struct
import random
from math import tau, cos, sin, sqrt
from pathlib import Path
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent))
import kumiko

out = Path(sys.argv[sys.argv.index("--") + 1])
out.mkdir(exist_ok=True, parents=True)
rng = random.Random(1709)
finishes = [
    ('Black walnut', 0x56301F), ('Smoked oak', 0x2B1911), ('Keyaki', 0xA26435),
    ('Brushed brass', 0xC7974D), ('Cast iron', 0x251A19), ('Nickel', 0xB4C7D2),
    ('Celadon', 0x315A58), ('Porcelain', 0xF5DFB8), ('Oxblood', 0x742616),
    ('Washi', 0xFFF3BD), ('Flax', 0xE2B97B), ('Noren', 0xAD4133), ('Woven mat', 0x214D49),
    ('Counter book', 0xF1C280), ('Sign', 0xF0E7DF), ('Wall poster', 0xEEE4AE),
    ('Menu', 0x332D28), ('Cork', 0xA85A2C), ('Plants', 0x809750), ('Bottle', 0x29433A),
    ('Paper label', 0xF3E2CC), ('Linen', 0xD6BCA3), ('Coffee beans', 0x4B231A),
    ('Bone china', 0xFFDEAA), ('Black tea', 0x763218), ('Keystone', 0xE6B75A)
]

def mesh(k, points, faces, coords=None):
    offset=len(P)
    for i,(x,y,z) in enumerate(points):
        P.append(Vector((x,-z,y)))
        F.append(k)
        UV.append(coords[i] if coords else (.5,.5))
    for f in faces:
        for i in range(1,len(f)-1):
            T.append(tuple(offset+j for j in (f[0],f[i],f[i+1])))

def quad(k,pts):
    mesh(k,pts,[(0,1,2,3)],[(0,0),(1,0),(1,1),(0,1)])

def wall(k,x,y,z,w,h,ang=0):
    a=cos(ang)*w*.5
    b=sin(ang)*w*.5
    quad(k,[(x-a,y-h*.5,z+b),(x+a,y-h*.5,z-b),(x+a,y+h*.5,z-b),(x-a,y+h*.5,z+b)])

def box(k,x,y,z,w,h,d):
    v=[(x+a*w*.5,y+b*h*.5,z+c*d*.5) for c in (-1,1) for b in (-1,1) for a in (-1,1)]
    for f in [(4,5,7,6),(1,0,2,3),(6,7,3,2),(0,1,5,4),(1,3,7,5),(0,4,6,2)]:
        quad(k,[v[i] for i in f])

def lathe(k,x,y,z,rz,n=14):
    v=[(x+r*cos(tau*i/n),y+dz,z+r*sin(tau*i/n)) for r,dz in rz for i in range(n)]
    faces=[]
    for j in range(len(rz)-1):
        for i in range(n):
            l=j*n+i
            r=j*n+(i+1)%n
            faces.append((l,l+n,r+n,r))
    mesh(k,v,faces)

def rod(k,a,b,r,n=7):
    a,b=Vector(a),Vector(b)
    d=(b-a).normalized()
    u=d.orthogonal().normalized()
    v=d.cross(u)
    rings=[tuple(p+r*(u*cos(tau*i/n)+v*sin(tau*i/n))) for p in (a,b) for i in range(n)]
    faces=[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    faces.append(tuple(range(n,2*n)))
    mesh(k,rings,faces)

def banner(cx,top,z,width,drop,panels,amplitude):
    n,m=22,7
    rod(2,(cx-width/2-.06,top+.018,z),(cx+width/2+.06,top+.018,z),.015)
    for patch in range(panels):
        v=[]
        uv=[]
        faces=[]
        for j in range(m+1):
            h=j/m
            for i in range(n+1):
                u=i/n
                x=(u+patch)/panels
                ripple=.67*sin(tau*(1.79*u+.11*h+patch*.47))+.3*sin(tau*(5*u+.19*h+.17))
                v.append((cx+(x-.5)*width+.012*(.5-u)*(.5+h),
                    top-drop*h+.015*h*h*(sin(4.5*patch)+.36*ripple),
                    z+amplitude*(.3+.7*h)*ripple+.017*h*h))
                uv.append((x,1-h))
                if i<n and j<m:
                    l=j*(n+1)+i
                    faces.append((l,l+n+1,l+n+2,l+1))
        mesh(11,v,faces,uv)
        for t in (patch+.1,patch+.88):
            box(8 if night else 6,cx+width*(t/panels-.5),top+.015,z,.042,.062,.025)

def plant(x,y,z,scale):
    s=scale
    lathe(6,x,y,z,[(.067*s,0),(.096*s,.134*s),(.099*s,.166*s),(.001*s,.162*s)])
    for i in range(24):
        a=i*2.39
        length=rng.uniform(.15,.37)*s
        v=[]
        faces=[]
        for j in range(6):
            t=j/5
            w=.034*s*sin(t*3.1)
            r=(.013+t*t*.19)*s
            for u in (-1,0,1):
                v.append((x+cos(a)*r-sin(a)*w*u,y+.157*s+length*sin(t*1.98)+(.01 if u==0 else .0)*s,z+sin(a)*r+cos(a)*w*u))
                if j<5 and u<1:
                    n=len(v)-1
                    faces.append((n,n+3,n+4,n+1))
        mesh(18,v,faces)

def cup(x,y,z,kind=7,s=1.):
    lathe(kind,x,y,z,[(r*s,h*s) for r,h in [(.028,0),(.031,.01),(.043,.027),(.046,.068),(.042,.069),(.039,.031),(.001,.018)]],14)
    for i in range(6):
        def p(j):
            a=tau*(j/12-.25)
            return x+s*(.039+.022*cos(a)),y+s*(.039+.021*sin(a)),z
        rod(kind,p(i),p(i+1),.004*s,5)

def bottle(x,y,z,h,k):
    lathe(k,x,y,z,[(.034,0),(.043,.013),(.043,h*.65),(.039,h*.73),(.02,h*.82),(.018,h),(.002,h)],12)
    rod(3,(x,y+h-.024,z),(x,y+h+.004,z),.019,10)
    wall(20,x,y+h*.415,z+.0435,.055,.092)

def cafe():
    # Open counter with a vintage two-group lever espresso machine.
    box(1,0,-.489,-1.47,4.78,.895,.832)
    box(0,0,-.019,-1.457,4.83,.062,.876)
    box(3,0,-.02,-1.011,4.72,.009,.006)
    box(4,-.115,.027,-1.345,.857,.04,.586)
    box(5,-.115,.063,-1.308,.885,.046,.592)
    box(6,-.115,.245,-1.524,.86,.357,.212)
    for i in range(39):
        box(4,-.51+.021*i,.089,-1.201,.008,.006,.292)
    for x in (-.513,.287):
        box(8,x,.26,-1.347,.092,.399,.427)
        box(3,x,.26,-1.127,.074,.369,.013)
        box(6,x,.26,-1.117,.063,.355,.009)
        for y in (.11,.406):
            rod(5,(x,y,-1.12),(x,y,-1.107),.007)
    box(6,-.114,.401,-1.298,.908,.141,.405)
    box(3,-.114,.471,-1.298,.912,.012,.408)
    box(3,-.114,.333,-1.298,.912,.014,.408)
    wall(14,-.111,.406,-1.092,.271,.071)
    for x in (-.322,.097):
        lathe(5,x,.239,-1.199,[(.062,0),(.071,.018),(.064,.037),(.064,.091),(.035,.117)],17)
        lathe(3,x,.214,-1.197,[(.039,.004),(.049,.016),(.049,.03),(.056,.035)],15)
        rod(5,(x,.23,-1.194),(x+.061,.221,-1.081),.013)
        rod(0,(x+.061,.221,-1.081),(x+.099,.211,-1.014),.018)
        rod(3,(x,.401,-1.109),(x,.401,-1.081),.049,18)
        rod(7,(x,.401,-1.085),(x,.401,-1.079),.042,18)
        rod(4,(x,.401,-1.077),(x+.026,.414,-1.077),.0029)
        rod(3,(x-.061,.311,-1.12),(x-.061,.503,-1.06),.007)
        rod(0,(x-.061,.503,-1.06),(x-.061,.575,-1.039),.014)
        cup(x,.091,-1.194)
    for i in range(7):
        cup(-.475+.117*i,.48,-1.365,7 if i%2 else 6,.87)
    for x,k in ((-.741,8),(-1.014,6)):
        box(4,x,.034,-1.301,.21,.046,.298)
        box(k,x,.166,-1.369,.176,.262,.181)
        lathe(5,x,.274,-1.361,[(.084,0),(.094,.088),(.088,.103),(.065,.13)])
        lathe(22,x,.395,-1.361,[(.052,0),(.101,.105),(.109,.192),(.079,.198)],18)
        rod(4,(x,.584,-1.36),(x,.608,-1.36),.111,18)
        box(3,x,.195,-1.235,.081,.099,.098)
        rod(4,(x,.327,-1.292),(x,.327,-1.225),.036)
    # Syrup bottles, ceramics and brewing drippers.
    for i in range(6):
        bottle(.995+.112*i,.013,-1.439,rng.uniform(.24,.354),[8,19,24][i%3])
    for x in (.52,.758):
        lathe(7,x,.013,-1.296,[(.064,0),(.083,.017),(.054,.112),(.04,.119)])
        lathe(3,x,.133,-1.296,[(.083,0),(.085,.01),(.028,.014),(.091,.133),(.09,.137),(.001,.015)],20)
    # Credenza, two framed chalkboards and small brass rail.
    for x in (-1.71,1.71):
        box(2,x,.785,-1.546,.774,.818,.04)
        wall(16 if x<0 else 15,x,.785,-1.518,.728,.771)
        box(3,x,.366,-1.523,.754,.01,.034)
    for x in (-1.149,1.149):
        for j in range(5):
            cup(x,.607+.037*j,-1.68,7 if j%2 else 6)
    banner(0,1.324,-1.577,1.744,.552,3,.038)
    plant(1.989,.016,-1.327,1.58)
    plant(-1.448,.014,-1.237,.81)
    # Textiles, tray and coffee books at the ends of the counter.
    for x in (-1.395,1.37):
        box(12,x,.001,-.125,.684,.003,.623)
        box(0,x,.011,-.156,.39,.021,.372)
        for i in range(3):
            cup(x-.112+.11*i,.023,-.15,7 if i!=1 else 6)
        for i in (-1,1):
            box(3,x+i*.302,.003,-.128,.004,.002,.595)
        for z in (-.24,-.13,-.02):
            box(2,x,.017,z,.386,.011,.003)
    for i,k in enumerate((8,6,4)):
        x=.787+.012*sin(i*3)
        box(k,x,.011+.022*i,-.107,.239,.022,.28)
        box(7,x+.004,.011+.022*i,-.107,.232,.017,.282)
        box(3,x-.102,.023+.022*i,-.107,.002,.001,.278)
    quad(13,[(.681,.067,.028),(.897,.067,.028),(.897,.067,-.239),(.681,.067,-.239)])
    # Cane chair stretchers and burnished steel foot rail.
    for i in range(-3,4):
        x=.045+.65*i
        for sign in (-1,1):
            rod(1,(x+sign*.118,-.705,.674),(x+sign*.118,-.705,.906),.011)
            rod(3,(x-.12,-.721,.79+.114*sign),(x+.12,-.721,.79+.114*sign),.009)
        rod(0,(x,-.415,.79),(x,-.395,.79),.142,19)
    rod(3,(-2.39,-.722,.504),(2.39,-.722,.504),.02)
    for i in range(8):
        rod(4,(-2.17+i*.621,-.724,.327),(-2.17+i*.621,-.724,.509),.015)
    # Little linen runner and a brass teaspoon beside the latte.
    box(10,.176,.001,.008,.079,.002,.19)
    for x in (.146,.151,.201,.206):
        box(8,x,.0023,.008,.001,.0005,.189)
    lathe(5,.176,.004,-.043,[(.001,0),(.011,.003),(.016,.009),(.014,.009),(.001,.001)],20)
    box(5,.176,.01,.029,.006,.002,.128)
    box(5,.176,.01,.082,.009,.003,.026)

def noodle_bar():
    # A lit timber pass carries the hanging fabric logo into the kitchen.
    banner(.23,1.741,-1.237,1.604,.43,4,.041)
    for x in (-.795,1.249):
        box(0,x,1.523,-1.242,.32,.443,.052)
        wall(15 if x<0 else 13,x,1.523,-1.209,.285,.412)
    box(1,0,2.095,-.378,3.126,.57,.122)
    for y in (1.849,2.333):
        box(2,0,y,-.273,3.009,.034,.056)
        box(3,0,y+.004,-.243,2.999,.004,.004)
    for k in range(17):
        box(0,-1.509+k*.177,2.09,-.271,.012,.456,.053)
    # Ceiling trusses, copper pipework, half-height wainscot.
    for j in range(6):
        box(1,0,2.577,-1.12+j*.639,4.7,.241,.15)
    for side in (-1,1):
        for j in range(8):
            box(0,2.265*side,1.307,-1.2+j*.571,.091,2.6,.068)
        for y in (.142,1.202,2.253):
            box(2,2.252*side,y,.673,.136,.081,3.865)
        for j in range(3):
            wall((13,15,16)[j],2.183*side,1.724,-.243+.583*j,.412,.642,-side*tau*.25)
        rod(3,(side*1.85,2.432,-1.13),(side*1.85,2.432,2.57),.028,9)
        # Three small chalk frames.
        x=side*1.868
        box(0,x,2.062,-.424,.484,.527,.034)
        wall(16,x,2.062,-.402,.444,.487)
        for i in range(4):
            bottle(x-.153+.103*i,1.059,-.079,.25+.05*sin(i),19 if i%2 else 8)
    for i in range(59):
        box(1,-2.262+i*.078,.449,.459,.048,.689,.048)
    rod(3,(-2.29,.257,.665),(2.29,.257,.665),.023)
    for i in range(8):
        x=-2.168+i*.624
        rod(4,(x,.257,.436),(x,.257,.668),.015)
    box(9,0,.79,.51,4.64,.009,.021)
    for i in range(-3,4):
        x=i*.624+.32
        rod(3,(x,.586,.959),(x,.592,.959),.144,26)
        rod(4,(x,.559,.959),(x,.586,.959),.11,21)
        lathe(3,x,.628,.959,[(.155,0),(.155,.006)],31)
        # Rolled oshibori towels.
        if i!=0:
            rod(21,(x-.071,.922,.418),(x+.071,.922,.418),.022,14)
            rod(17,(x+.071,.922,.418),(x-.071,.922,.418),.017,14)
            rod(21,(x+.072,.922,.418),(x-.072,.922,.418),.013,14)
            for s in (-1,1):
                rod(3,(x+.041*s,.922,.418),(x+.047*s,.922,.418),.0225,11)
    # Copper water pipes, splashback taps, lid handles.
    for j in range(7):
        x=j*.624-1.552
        rod(5,(x,1.205,-1.27),(x,1.205,-1.103),.012)
        rod(5,(x,1.218,-1.103),(x,1.159,-1.103),.013)
        for side in (-1,1):
            t=x+side*.083
            rod(5,(t,1.202,-1.279),(t,1.202,-1.229),.01)
            rod(8 if side>0 else 6,(t,1.202,-1.231),(t,1.202,-1.207),.018)
        for side in (-1,1):
            t=x+side*.126
            rod(5,(t,1.101,-.849),(t,1.101,-.891),.008)
        rod(5,(x-.126,1.101,-.89),(x+.126,1.101,-.89),.008)
    for x in (-1.087,1.492):
        rod(3,(x,.837,-1.245),(x,1.754,-1.245),.016)
        for i in range(5):
            y=.95+.182*i
            rod(4,(x,y,-1.245),(x,y+.016,-1.245),.021)
    rod(3,(-2.328,1.204,-1.256),(2.339,1.204,-1.256),.011)
    # Trimmings and lamps on the ticket machine.
    for y in (.292,.795,1.87):
        box(1,-1.06,y,1.418,.759,.044,.482)
    for side in (-1,1):
        box(2,-1.06+.362*side,1.329,1.687,.041,1.031,.057)
        box(3,-1.06+.36*side,1.321,1.718,.009,1.015,.009)
    for i in range(10):
        x=-1.213+(i%2)*.306
        y=1.518-(i//2)*.113
        box(9,x+.096,y,1.698,.049,.004,.008)
    # Ribbed service hatch on the inside of the ticket kiosk.
    box(1,-.687,1.33,1.398,.008,.763,.336)
    for i in range(25):
        box(0,-.681,1.013+i*.026,1.399,.011,.016,.312)
    for y in (.976,1.674):
        for z in (1.255,1.546):
            rod(3,(-.69,y,z),(-.676,y,z),.008)
    wall(14,-1.06,.451,1.641,.488,.192)
    plant(1.624,.902,.27,.745)
    plant(-1.418,.901,.218,.648)

def export(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mesh_data=bpy.data.meshes.new(name)
    mesh_data.from_pydata(P,[],T)
    mesh_data.update()
    for title,rgb in finishes:
        mat=bpy.data.materials.new(title)
        mat.diffuse_color=tuple((((rgb>>v)&255)/255)**2.2 for v in (16,8,0))+(1.,)
        mat.roughness=.21 if title in ('Celadon','Brushed brass','Nickel','Porcelain') else .67
        mesh_data.materials.append(mat)
    for face in mesh_data.polygons:
        face.use_smooth=True
        face.material_index=F[face.vertices[0]]
    uv=mesh_data.uv_layers.new(name='Cloth and print')
    for loop in mesh_data.loops:
        uv.data[loop.index].uv=UV[loop.vertex_index]
    bpy.context.scene.collection.objects.link(bpy.data.objects.new(name,mesh_data))
    bvh=BVHTree.FromPolygons(P,T,all_triangles=True)
    rays=[]
    for i in range(13):
        y=(i+.5)/13
        r=sqrt(1-y*y)
        rays.append(Vector((r*cos(2.4*i),r*sin(2.4*i),y)))
    light=mesh_data.attributes.new('irradiance',type='FLOAT',domain='POINT')
    data=bytearray(struct.pack('<II',len(P),len(T)))
    assert len(P)<65535
    for i,p in enumerate(P):
        n=mesh_data.vertices[i].normal
        ao=1.
        for ray in rays:
            d=bvh.ray_cast(p+ray*.0005,ray,.22)[3]
            if d!=None:ao-=(1.-d/.22)*.051
        light.data[i].value=ao
        data.extend(struct.pack('<hhhbbbBBBB',*(round(x*9200) for x in (p.x,p.z,-p.y)),
            *(round(x*126) for x in (n.x,n.z,-n.y)),F[i],round(ao*255),*(round(x*255) for x in UV[i])))
    for tri in T:data.extend(struct.pack('<HHH',*tri))
    bpy.ops.wm.save_as_mainfile(filepath=str(out/(name+'.blend')))
    payload=kumiko.pack(data)
    (out/(name+'.bin')).write_bytes(payload)
    print(name,len(P),len(T),len(payload))

for night in (True,False):
    P,UV,F,T=[],[],[],[]
    if night:noodle_bar()
    else:cafe()
    export('hotaru-set' if night else 'kaede-set')
