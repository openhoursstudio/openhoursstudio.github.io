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
for j in range(28):
    a=tau*j/28
    for i in range(6):
        post(cap(i/6,a),cap((i+1)/6,a),.0023,1,5)
    post((0,0,1.763),cap(.63,a),.003,2,4)
    post(cap(.99,a),cap(1.014,a),.0042,2)
coat('Lacquered finial',1,[(2,0,0,.064,.064),(2.024,0,0,.055,.055),(2.03,0,0,.025,.025),(2.076,0,0,.013,.013),(2.08,0,0,0,0)])
post((0,0,2.035),(0,0,2.045),.024,2,22)
post((0,0,1.051),(0,0,2.04),.011,1)
coat('Indigo haori',3,[(.29,0,0,.21,.162),(.4,0,0,.216,.148),(.68,0,0,.193,.139),(.96,0,0,.139,.108),(1.2,0,0,.176,.111),(1.34,0,0,.199,.084),(1.398,0,0,.08,.066),(1.422,0,0,.058,.049)],56,.091)
coat('Crimson sash',4,[(.902,0,0,.165,.13),(.98,0,0,.16,.12),(1.06,0,0,.16,.123)])
coat('Obi cord',2,[(.974,0,0,.164,.124),(.982,0,0,.164,.124)])
coat('Pin',5,[(1.36,0,0,.064,.064),(1.46,0,.01,.095,.086),(1.56,0,.023,.101,.099),(1.629,0,.038,.073,.064),(1.66,0,.039,0,0)])
coat('Chignon',5,[(1.47,0,-.077,.042,.032),(1.52,0,-.077,.067,.053),(1.55,0,-.076,.054,.04),(1.573,0,-.076,0,0)])
post((-.108,-.079,1.561),(.048,-.086,1.51),.004,2)
for s in (-1,1):
    coat('Sleeve',3,[(.739,s*.263,.007,.084,.085),(.983,s*.211,.008,.087,.09),(1.18,s*.187,0,.063,.071),(1.31,s*.168,.001,.056,.076),(1.353,s*.155,.008,.012,.029)],24,.05)
    coat('Ankle',5,[(.04,s*.059,s*.043,.043,.049),(.3,s*.062,0,.061,.071),(.5,s*.06,0,.054,.062)],18)
    coat('Boot',1,[(0,s*.059,.082+s*.045,.048,.118),(.051,s*.059,.077+s*.045,.053,.12),(.108,s*.059,.041+s*.042,.046,.06)],18)
    coat('Cuff',4,[(.733,s*.263,.007,.086,.088),(.755,s*.262,0,.087,.087)],22)
for k in range(2):
    def silk(i,j):
        f=i/28
        return (-.07-f*(.68-.14*k),-.104-.22*f+.052*sin(10*f+j*.17),1.35-.57*f+.061*sin(7*f)+.102*j/6-.113*k*f)
    grid('Windblown ribbon',6,28,6,silk)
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
