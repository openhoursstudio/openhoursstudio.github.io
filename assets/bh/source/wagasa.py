"""Midnight crossing. Blender 5.3, authored in metres, Z up.
blender -b --factory-startup --python wagasa.py -- /path/to/masters
"""
import bpy, sys, struct, gzip
from math import sin, cos, pi, tau
from pathlib import Path
from mathutils import Vector
out=Path(sys.argv[sys.argv.index("--")+1])
out.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
mats=[]
for name,hexcode in [('Washi','c01422'),('Ebony','281420'),('Brass','d69448'),('Silk','101d29'),('Obi','880b19'),('Hair','101019'),('Scarf','bf1c28'),('Momiji','e42b10'),('Veins','f39445'),('Rain','87d7f0')]:
    mat=bpy.data.materials.new(name)
    mat.diffuse_color=tuple((v/255)**2.2 for v in bytes.fromhex(hexcode))+(1,)
    mat.metallic=.63 if name=='Brass' else .06
    mat.roughness=.21 if name in ['Washi','Brass'] else .5
    mats.append(mat)
data=bytearray()
def surface(name,kind,points,faces,smooth=True):
    geo=bpy.data.meshes.new(name)
    geo.from_pydata(points,[],faces)
    geo.materials.append(mats[kind])
    for f in geo.polygons: f.use_smooth=smooth
    geo.update()
    geo.calc_loop_triangles()
    ob=bpy.data.objects.new(name,geo)
    bpy.context.scene.collection.objects.link(ob)
    for tri in geo.loop_triangles:
        for i in tri.vertices:
            v=geo.vertices[i]
            x,y,z=v.co
            a,b,c=v.normal if smooth else tri.normal
            data.extend(struct.pack('<hhhbbbB',round(x*10000),round(z*10000),round(-y*10000),round(125*a),round(125*c),round(-125*b),kind))
    return ob
def grid(name,kind,n,m,fn,wrap=False,smooth=True):
    w=m if wrap else m+1
    pts=[fn(i,j) for i in range(n+1) for j in range(w)]
    faces=[]
    for i in range(n):
        for j in range(m):
            a=i*w+j
            b=i*w+(j+1)%w
            faces.append((a,a+w,b+w,b))
    return surface(name,kind,pts,faces,smooth)
def post(a,b,r,kind,n=7):
    axis=Vector(b)-Vector(a)
    A=axis.orthogonal().normalized()
    B=A.cross(axis).normalized()
    grid('Detail',kind,1,n,lambda i,j: Vector(a)+i*axis+r*(cos(tau*j/n)*A+sin(tau*j/n)*B),True)
def coat(name,k,rings,n=32,pleat=0):
    def row(i,j):
        z,x,y,rx,ry=rings[i]
        a=-tau*j/n
        q=1+pleat*(1-.64*i/(len(rings)-1))*sin(10*a+.7*z)
        return (x+rx*q*cos(a),y+ry*q*sin(a),z)
    grid(name,k,len(rings)-1,n,row,True)
def cap(r,a):
    return (.65*r*cos(a),.65*r*sin(a),2.02-.198*r**1.56-.008*(1-cos(a*28))*r)
# 28 individually tensioned facets with a rolled black edge.
grid('Wagasa • silk paper',0,14,168,lambda i,j:cap(.029+.971*i/14,tau*j/168),True)
grid('Piped seam',1,1,168,lambda i,j:cap(1,tau*j/168) if i else Vector(cap(1,tau*j/168))-Vector((0,0,.009)),True)
# Grip off-centre in front of the right shoulder. The original shaft
# through the body is now inclined with the same hinge at the crown.
def shaft(z):
    f=(2.02-z)/.83
    return (.228*f,.171*f,z)
for j in range(28):
    a=tau*j/28
    for i in range(6):
        post(cap(i/6,a),cap((i+1)/6,a),.0023,1,5)
    post(shaft(1.763),cap(.63,a),.003,2,4)
    post(cap(.99,a),cap(1.014,a),.0042,2)
coat('Lacquered finial',1,[(2,0,0,.064,.064),(2.024,0,0,.055,.055),(2.03,0,0,.025,.025),(2.076,0,0,.013,.013),(2.08,0,0,0,0)])
post((0,0,2.035),(0,0,2.045),.024,2,22)
post(shaft(1.051),shaft(2.02),.011,1,9)
post(shaft(1.061),shaft(1.25),.015,1,10)
post(shaft(1.05),shaft(1.067),.016,2,10)
post(shaft(1.743),shaft(1.778),.018,1,10)
post(shaft(1.772),shaft(1.778),.02,2,10)

# All trims use the garment's rest coordinates and deformation group.
# Sleeve, belt and coat widths below are half-widths in metres.
def reed(name,kind,sections,n=7):
    centres=[Vector(v[:3]) for v in sections]
    rings=[]
    axis=None
    for i,p in enumerate(centres):
        t=(centres[min(i+1,len(centres)-1)]-centres[max(i-1,0)]).normalized()
        axis=(axis-t*t.dot(axis)).normalized() if axis is not None else t.orthogonal().normalized()
        across=axis.cross(t)
        rings.append([p+sections[i][3]*(cos(j*tau/n)*axis+sin(j*tau/n)*across) for j in range(n)])
    grid(name,kind,len(centres)-1,n,lambda i,j:rings[i][j],True)

def gem(name,k,p,r,wide=1.0,n=8):
    x,y,z=p
    coat(name,k,[(z+r*wide*sin(a),x,y,r*cos(a),r*cos(a))
                 for a in (-1.52,-.73,0,.73,1.52)],n)

def obi():
    # Folded bunko musubi with a narrow gathered waist. A return under
    # each wing makes the loop read from both the back and the side.
    for s in (-1,1):
        def loop(i,j):
            u=i/7
            t=j*tau/14
            r=.032+.038*sin(u*2.2)
            return (s*(.018+.128*u),-.173+.042*u*u+.032*cos(t)*(.45+.55*u),
                .995+.049*u-.01*s*u+r*sin(t)+.007*sin(3*t+u*3))
        grid('Bunko fold',4,7,14,loop,True)
        grid('Gilt selvedge',2,1,14,lambda i,j:loop(6.63+.21*i,j),True)
        # The tails are cut across the grain on two different diagonals.
        def tail(i,j):
            u=i/11
            v=j/6-.5
            return (s*(.021+u*.076+.09*v+.014*sin(u*5.1)),
                -.15-.029*u+.011*cos(9*v+3*u)+.016*u*sin(6*u),
                .982-(.219+.048*s)*u+.066*v*u)
        grid('Obi tail',4,11,6,tail)
        grid('Tail piping',2,1,6,lambda i,j:Vector(tail(10.35+.23*i,j))+Vector((0,-.0015,0)))
    coat('Centre knot',4,[(.921,0,-.163,.018,.018),(.936,0,-.17,.045,.035),
        (.981,0,-.174,.043,.041),(1.03,0,-.167,.038,.034),(1.046,0,-.16,.03,.02)],14)
    for z in (.972,.982):
        reed('Braided obijime',2,[(-.05,-.197,z,.0035),(-.021,-.209,z+.006,.0035),
            (0,-.216,z,.0035),(.022,-.208,z-.004,.0035),(.05,-.198,z,.0035)],5)
    gem('Knot clasp',2,(0,-.219,.976),.012,.9)
    for s in (-1,1):
        reed('Gold braid',2,[(s*.004,-.219,.976,.003),(s*.013,-.217,.948,.003),
              (s*.02,-.205,.93,.003),(s*.043,-.193,.891,.003)],5)
        coat('Tassel',2,[(.84,.045*s,-.192,.011,.008),(.88,.043*s,-.193,.006,.006),
             (.892,.043*s,-.193,.003,.003)],6)

def hair():
    # Hair comb, layered lacquer petals and a short set of mobile chains.
    for s in (-1,1):
        for i in range(3):
            reed('Hair sweep',5,[(s*(.06+i*.006),-.024,1.60,.008),
                (s*(.083+i*.004),-.039,1.552,.011),
                (s*(.073+i*.006),-.046,1.505,.008),
                (s*(.048+i*.008),-.045,1.451,.005),
                (s*(.04+i*.009),-.065,1.411,.001)],6)
    for i in range(4):
        a=i*.014
        reed('Coiled lock',5,[(-.044,-.096,1.485+a,.009),(-.021,-.128,1.492+a,.009),
            (.021,-.127,1.513+a,.007),(.051,-.107,1.52+a,.005)],6)
    centre=Vector((-.091,-.106,1.559))
    post((.067,-.109,1.482),(-.127,-.102,1.577),.004,2)
    gem('Pommel',2,(-.128,-.102,1.577),.009)
    for i in range(5):
        t=tau*i/5
        a=Vector((cos(t),-.22,sin(t)))
        reed('Ume petal',4,[(*centre,.003),(*(centre+.017*a),.011),
            (*(centre+.023*a),.009),(*(centre+.029*a),.001)],6)
    gem('Stamen',2,(-.091,-.116,1.559),.009)
    for i in range(3):
        x=-.11+i*.008
        z=1.485+.025*i
        post((x,-.113,1.554),(x-.005,-.114,z),.0014,2,4)
        gem('Coral drop',4,(x-.005,-.114,z),.005,1.54,6)

def sleeve():
    # The right hand encloses the inclined handle. Long sleeve material
    # continues below the raised elbow rather than following the wrist.
    reed('Bent sleeve',3,[(.181,.021,1.32,.057),(.205,.04,1.249,.076),
        (.24,.074,1.13,.085),(.247,.079,1.083,.076),
        (.245,.128,1.123,.072),(.226,.158,1.187,.052)],12)
    reed('Inner sleeve lining',4,[(.237,.142,1.161,.06),(.227,.159,1.192,.055)],12)
    reed('Wrist',5,[(.228,.146,1.15,.036),(.227,.158,1.194,.032),
         (.228,.167,1.218,.025)],9)
    # The gloved fingers curl around the pole with a diagonal overlap.
    for i in range(4):
        z=1.175+.015*i
        x,y,_=shaft(z)
        reed('Grip',5,[(x+.024,y-.015,z-.009,.009),(x+.023,y+.007,z-.003,.009),
             (x+.009,y+.019,z,.008),(x-.01,y+.018,z+.003,.008),
             (x-.02,y+.003,z+.005,.005)],6)
    reed('Thumb',5,[(.247,.15,1.21,.014),(.231,.143,1.226,.012),
         (.209,.149,1.227,.01),(.202,.164,1.211,.007)],7)
    reed('Resting glove',5,[(-.26,.007,.756,.031),(-.264,.008,.723,.032),
         (-.267,.019,.694,.025),(-.268,.023,.682,.016)],8)
    for i in range(4):
        x=-.285+i*.011
        y=.011+i*.006
        z=.646+(i-1.61)**2*.006
        reed('Relaxed fingers',5,[(x,y,.706,.008),(x,y,.683,.007),
              (x+.005,y+.002,z+.015,.006),(x+.011,y+.006,z,.004)],5)
    reed('Resting thumb',5,[(-.242,.02,.724,.015),(-.233,.04,.705,.013),
         (-.232,.051,.692,.007)],6)

coat('Indigo haori',3,[(.29,0,0,.21,.162),(.4,0,0,.216,.148),(.68,0,0,.193,.139),(.96,0,0,.139,.108),(1.2,0,0,.176,.111),(1.34,0,0,.199,.084),(1.398,0,0,.08,.066),(1.422,0,0,.058,.049)],56,.091)
# Garment edges are cut from the same pleated surface as the coat.
# Keep the vertical opening covered by a second indigo layer underneath.
coat('Under robe',3,[(.139,0,.023,.147,.115),(.228,0,.017,.166,.126),
     (.308,0,.013,.174,.13),(.385,0,0,.171,.126)],38,.037)
coat('Inner hem',4,[(.135,0,.023,.15,.117),(.153,0,.022,.153,.119)],38,.036)
def band(i,j):
    u=(i/5)*.49
    a=-tau*j/56
    z=.29+.11*u
    r=1+.091*(1-.64*u/7)*sin(10*a+.7*z)
    return ((.213+.006*u)*r*cos(a),(.165-.014*u)*r*sin(a),z)
grid('Lined hem',4,2,56,lambda i,j:band(i,j),True)
for z in (2.04,3.91):
    grid('Kinran trim',2,1,56,lambda i,j:band(z+.48*i,j),True)
coat('Crimson sash',4,[(.902,0,0,.165,.13),(.98,0,0,.16,.12),(1.06,0,0,.16,.123)])
coat('Obi cord',2,[(.974,0,0,.164,.124),(.982,0,0,.164,.124)])
coat('Coiffure',5,[(1.36,0,0,.064,.064),(1.413,0,.003,.074,.078),
     (1.46,0,.01,.095,.086),(1.521,0,.017,.102,.102),
     (1.565,0,.023,.101,.099),(1.602,0,.027,.091,.088),
     (1.631,0,.033,.074,.075),(1.650,0,.036,.045,.048),(1.66,0,.039,.001,.001)],24)
coat('Chignon',5,[(1.47,0,-.077,.042,.032),(1.52,0,-.077,.067,.053),(1.55,0,-.076,.054,.04),(1.573,0,-.076,0,0)])
hair()
obi()
sleeve()
# Layered collar points and a central back seam.
coat('Over collar',4,[(1.365,0,0,.118,.081),(1.388,0,0,.112,.078),
     (1.416,0,.003,.091,.069)],24)
reed('Sleeve seam',3,[(0,-.094,1.34,.003),(0,-.116,1.20,.004),
     (0,-.109,1.054,.004)],5)
for s in (-1,1):
    reed('Folded collar',3,[(s*.079,.037,1.397,.017),
        (s*.101,-.036,1.389,.015),(s*.079,-.081,1.351,.014),
        (s*.04,-.099,1.322,.011),(0,-.109,1.30,.007)],7)
    reed('Collar piping',2,[(s*.101,-.046,1.391,.002),
        (s*.079,-.095,1.353,.002),(s*.042,-.111,1.32,.002),
        (0,-.115,1.30,.002)],5)
for s in (-1,1):
    coat('Sleeve',3,[(.739,s*.263,.007,.084,.085),(.983,s*.211,.008,.087,.09),(1.18,s*.187,0,.063,.071),(1.31,s*.168,.001,.056,.076),(1.353,s*.155,.008,.012,.029)],24,.05)
    coat('Ankle',5,[(.04,s*.059,s*.043,.042,.047),(.177,s*.058,.016+s*.022,.041,.046),
         (.3,s*.062,0,.061,.067),(.5,s*.06,0,.054,.062)],18)
    coat('Boot',1,[(0,s*.059,.082+s*.045,.048,.118),(.051,s*.059,.077+s*.045,.053,.12),(.108,s*.059,.041+s*.042,.046,.06)],18)
    coat('Cuff',4,[(.733,s*.263,.007,.086,.088),(.755,s*.262,0,.087,.087)],22)
    coat('Sleeve border',2,[(.756,s*.263,.006,.089,.091),(.761,s*.262,.006,.089,.091)],22)
    coat('Sole',1,[(.001,s*.059,.082+s*.045,.049,.119),(.014,s*.059,.081+s*.045,.052,.122)],17)
    reed('Heel band',4,[(s*.098,.04+s*.043,.077,.005),
        (s*.09,-.012+s*.043,.068,.005),(s*.063,-.022+s*.043,.063,.005),
        (s*.028,-.008+s*.043,.067,.005)],6)
for k in range(2):
    def silk(i,j):
        f=i/28
        return (-.07-f*(.68-.14*k),-.104-.22*f+.052*sin(10*f+j*.17),1.35-.57*f+.061*sin(7*f)+.102*j/6-.113*k*f)
    grid('Windblown ribbon',6,28,6,silk)
    for i in range(9):
        p=Vector(silk(28,i*.75))
        tangent=(p-Vector(silk(27.6,i*.75))).normalized()
        post(p,p+tangent*(.021+.006*(i%2))+Vector((0,0,-.008)),.0014,6,4)
# Seven serrated lobes. Vein and edge vertices curve out of plane.
for l in range(-3,4):
    a=l*.71
    length=1-.062*l*l
    def vein(f,x=0):
        return ((sin(a)*f+cos(a)*x)*length,(cos(a)*f-sin(a)*x)*length,.142*f*f+abs(x)*.48+.034*sin(9*f+a)*f)
    def edge(i,j):
        f=i/16
        return vein(f,(j-1)*(.136+.054*(i%2))*max(0,sin(pi*f))**.81*(1.52-f))
    grid('Japanese maple',7,16,2,edge,False,False)
    for i in range(5): post(vein(i/5),vein((i+1)/5),.008,8,4)
post((0,0,0),(.03,-.52,-.082),.014,8,5)
# Closed teardrop for near-field impacts. Distant rain uses batched streaks.
coat('Drop',9,[(-.95,0,0,.001,.001),(-.49,0,0,.54,.54),(-.058,0,0,.62,.62),(.31,0,0,.45,.45),(1.35,0,0,.001,.001)],9)
(out/'wagasa.bin').write_bytes(gzip.compress(data,9,mtime=0))
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Wagasa.blend'))
print('Wagasa triangles',len(data)//30)
