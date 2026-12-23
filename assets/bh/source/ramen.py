"""Blender 5.3 headless. Build a 228 mm shoyu bowl, contact light and web mesh.
blender -b --factory-startup --python-exit-code 1 --python assets/bh/source/ramen.py -- ../beyond-temp/ramen
"""
import bpy
import random
import struct
import sys
from pathlib import Path
from math import cos, sin, tau, pi, sqrt
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent))
import kumiko

out = Path(sys.argv[sys.argv.index("--") + 1])
out.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
rnd = random.Random(393)
native = [
    ('Arita glaze', 0xFBEDD3, .19), ('Oxblood', 0x95180D, .14),
    ('Shoyu', 0xB34E0F, .07), ('Egg white', 0xFFEBCC, .29),
    ('Marinated yolk', 0xFF8507, .14), ('Chashu', 0xBB6A44, .26),
    ('Narutomaki', 0xFFF3D7, .28), ('Nori', 0x2F401C, .46),
    ('Negi', 0x7ABD1D, .25), ('Negi heart', 0xD6E66F, .25),
    ('Togarashi', 0xC71405, .27), ('Noodle', 0xFFCA64, .29),
    ('Menma', 0xDB8A31, .33), ('Toasted sesame', 0xFFD99E, .38),
    ('Urushi', 0x241011, .14), ('Gold leaf', 0xF9BA4A, .23),
    ('Yunomi', 0x24656F, .21), ('Hojicha', 0xA0480B, .14),
    ('Soy glass', 0x411907, .13), ('Ribbed lid', 0x28272A, .25),

]
mats=[]
for name, color, rough in native:
    m=bpy.data.materials.new(name)
    m.diffuse_color=tuple((((color>>v)&255)/255)**2.2 for v in (16,8,0))+(1.,)
    m.roughness=rough
    m.use_nodes=True
    node=m.node_tree.nodes.get('Principled BSDF')
    node.inputs['Base Color'].default_value=m.diffuse_color
    node.inputs['Roughness'].default_value=rough
    mats.append(m)

# Work in millimetres, x across, y up, z towards the viewer.
pos, tex, kinds, tris=[],[],[],[]
def grid(k,w,h,fn,reverse=False,closed=True):
    stride=w if closed else w+1
    base=len(pos)
    for j in range(h+1):
        for i in range(stride):
            value=fn(i/w,j/h)
            x,y,z=value[:3]
            pos.append(Vector((x,-z,y)))
            tex.append(value[3:] if len(value)>3 else (i/w,j/h))
            kinds.append(k)
            if j==h or i==w:
                continue
            l=base+j*stride+i
            r=base+j*stride+(i+1)%stride
            for tri in [(l,r,l+stride),(l+stride,r,r+stride)]:
                tris.append(tri[::-1] if reverse else tri)

def wheel(k,profile,m):
    def point(u,v):
        r,y=profile[round(v*(len(profile)-1))]
        return r*cos(tau*u),y,r*sin(tau*u)
    grid(k,m,len(profile)-1,point,True)

# Foot, exterior lacquer and the contrasting hand-painted rim.
wheel(1,[(.05,2),(40,2),(41,.3),(45,.3),(45.7,1),(45.7,8),(52,10),(63,17),(72,26),(81,39),(94,66),(104,82),(110,88),(113,89.7),(114,91.4),(114,92.9)],104)
wheel(0,[(114,92.9),(113.8,94.1),(112.7,95.1),(111,95.3),(109.9,95),(109.3,94.4),(107.2,91.4),(103,87.5),(97,81.7),(92,74.9),(87,65.8),(79,49)],128)
# Shallow meniscus. More rings near the foam where shadows change quickly.
wheel(2,[(87.8,66.63),(87,66.16)]+[(r,66) for r in range(86,1,-2)]+[(.03,66)],112)

# Parallel sets of wavy noodles are raised out of the liquid.
def tube(k,points,r,n):
    pts=[Vector(p) for p in points]
    frame=[]
    for i,p in enumerate(pts):
        d=(pts[min(len(pts)-1,i+1)]-pts[max(i-1,0)]).normalized()
        a=d.cross(Vector((0,1,0))).normalized()
        frame.append((a,d.cross(a)))
    def point(u,v):
        i=round(v*(len(pts)-1))
        a,b=frame[i]
        p=pts[i]+r*(a*cos(tau*u)+b*sin(tau*u))
        return tuple(p)
    grid(k,n,len(pts)-1,point)

for side in [0,1]:
    for j in range(17):
        path=[]
        for i in range(39):
            a=(-.28 if side==0 else 2.44)+2.58*i/38+.017*j
            r=80-j*2.44+1.79*sin(7*a+j*.24)+1.8*sin(12*a+j*.73)+1.64*sin(9*a+j*2.5)+3.6*sin(j*1.1)
            h=66.2+2.4*sin(a*5+j*.23)+1.67*cos(9*a-j*.61)+1.2*sin(12*a-j*.738)+1.07*cos(13.5*a-1.6*j)
            if i<2 or i>36:
                h=62
            path.append((r*cos(a),h,r*sin(a)))
        tube(11,path,1.14,6)

# Cross sections of soy-cured soft-boiled eggs. Rounded edges, slightly
# asymmetric tops and a shallow off-centre pocket filled with jammy yolk.
for idx,(x,z,rot) in enumerate([(-53,24,-.56),(-18,50,.12)]):
    def tilt(a,b,h):
        u=cos(rot)*a-sin(rot)*b
        v=sin(rot)*a+cos(rot)*b
        return (x+u,80+.17*u-.29*v+h,z+v)
    def egg(u,v):
        r,h=[(.05,-20),(.46,-18),(.74,-14),(.93,-8),(.99,-3),(1,-1),(.98,-.28),(.93,0),(.72,.1),(.57,.05),(.39,0),(.05,0)][round(v*11)]
        a,b=cos(tau*u)*r,sin(tau*u)*r
        return (*tilt(21*a*(1+.11*b),28*b,h),.5+.5*a,.5+.5*b)
    def yolk(u,v):
        r,h=[(1,-.38),(.96,.38),(.89,1.4),(.77,2.1),(.51,2.5),(.04,2.7)][round(v*5)]
        r*=1+.018*cos(7*tau*u)+.014*sin(11*tau*u)
        a,b=cos(tau*u)*r,sin(tau*u)*r
        return (*tilt(14.55*a-.65,15.2*b+4.4,h+.19*sin(8*a+idx)*cos(6*b)),.5+.5*a,.5+.5*b)
    grid(3,52,11,egg,True)
    grid(4,48,5,yolk,True)

# Three-dimensional folded pork belly. Rim caramelisation follows each
# imperfect outline. Front slice rests on the back one.
for idx,(x,z,h,orient) in enumerate([(46,-29,75,.38),(40,14,80,2.46)]):
    def pork(u,v):
        j=round(v*14)
        r=[.002,.96,.997,1,.987,.934,.858,.75,.648,.55,.44,.33,.23,.11,.001][j]
        a=u*tau
        s=sin(a)*r
        c=cos(a)*r
        w=1+.043*sin(3*a+orient)+.035*cos(7*a+1.7*orient)+.016*sin(19*a+orient)
        dx,dz=36.4*c*w,33.6*s*w
        y=h+(-.112-.12*idx)*dz-.108*dx+1.4*sin(4*s+orient)*cos(3*c)+.75*sin(8*c+7*s)
        y+=[-5,-5,-4,-1.7,-.5,.4][j] if j<6 else .7
        return x+dx,y,z+dz,.5+.5*(c*cos(orient)-s*sin(orient)),.5+.5*(c*sin(orient)+s*cos(orient))
    grid(5,68,14,pork,True)
# Ribbed slices of bamboo shoots.
for i in range(5):
    def menma(u,v):
        a=tau*u
        d=46*v-23
        return (-35+4*i+d*.9,72+i*.91+1.9*sin(a)-6*(v-.5)**2+1.4*cos(6*v+i),-42+5*i-.35*d+3.4*cos(a)+2.3*sin(6*v+i*.3))
    grid(12,10,9,menma)

# Crinkled seaweed with irregular torn edge.
for i in range(2):
    def sheet(u,v):
        h=v*(80+i*11)+sin(u*38+i)+rnd.uniform(-.86,.86)
        dx=(u-.5)*48
        return (-47+38*i+dx+(.46*i-.354)*h,59+h+(.16-.26*i)*dx,-44-i*20-h*.24+(.13-.32*i)*dx+2.77*sin(u*8+v*1.6)+rnd.uniform(-.53,.53))
    grid(7,23,20,sheet,False,False)

def cake(u,v):
    a=tau*u
    r,h=[(.02,-4),(.97,-4),(1,-3.6),(1,-1),(.97,0),(.87,.41),(.68,.42),(.35,.38),(.01,.38)][round(v*8)]
    x,z=cos(a)*r,sin(a)*r
    ru=18.3*(1+.053*sin(a*18))
    return (-37+x*ru,84+h-2.6*z+1.2*x,-4+z*ru,.5+.5*x,.5+.5*z)
grid(6,108,8,cake,True)

# Fresh scallion curls (thin, flat cut, with different wall thickness).
for i in range(76):
    a=2.39996*i
    r=3.48*sqrt(i)
    x,z=cos(a)*r,sin(a)*r-11
    y=98-.67*r+rnd.uniform(-2,1.8)
    width=rnd.uniform(2.4,5.6)
    cut=rnd.uniform(.78,2.12)
    lean=rnd.uniform(-1.3,1.3)
    def negi(u,v):
        k=round(v*4)
        scale=[1,1,.79,.79,1][k]
        h=cut*[-1,1,1,-1,-1][k]
        b=tau*u
        du,dv=width*cos(b)*scale,width*.83*sin(b)*scale
        return x+du*cos(a)-dv*sin(a),y+h+lean*du*.8,z+dv*cos(a)+du*sin(a)
    grid(8 if i%4 else 9,13,4,negi,True)

for i in range(16):
    path=[]
    a=rnd.uniform(-.96,.68)
    d=rnd.uniform(12,25)
    for j in range(14):
        w=j/13*2-1
        path.append((2+d*w*cos(a),98+sin(7*w+i)*1.3+2.6*cos(i)-8*w*w,-10+d*w*sin(a)+1.3*cos(6*w+i)))
    tube(10,path,.32,4)

for i in range(38):
    a=rnd.uniform(0,tau)
    r=rnd.uniform(50,81)
    x,z=cos(a)*r,sin(a)*r
    if (x<10 and z>0) or (x>15 and z<37):
        continue
    def seed(u,v):
        return x+1.4*cos(u*tau)*sin(v*pi),66.2+.67*cos(v*pi),z+.75*sin(u*tau)*sin(v*pi)
    grid(13,7,5,seed)

# Handmade indigo tumbler and dark roasted hojicha.
def spin(k,profile,m,x,z):
    def point(u,v):
        r,y=profile[round(v*(len(profile)-1))]
        return x+r*cos(tau*u),y,z+r*sin(tau*u)
    grid(k,m,len(profile)-1,point,True)
spin(16,[(24,0),(26,.6),(27,2),(27.5,7),(27.5,13),(29,27),(34,59),(34.5,67),(34.5,69),(34,70),(33,70.6),(32,70.6),(31,70),(30,62),(27,47),(27,43)],60,-192,55)
spin(17,[(28,49.34),(27,49),(.08,49)],48,-192,55)

# Renge. The bowl curves inwards from an ebony outside to a scarlet lip.
def spoon(k,profile):
    def pt(u,v):
        a=u*tau
        r,h=profile[round(v*(len(profile)-1))]
        return (168+r*21*cos(a)*(1+.19*sin(a)),h-r*2.6*sin(a),42+r*32*sin(a))
    grid(k,52,len(profile)-1,pt,True)
spoon(14,[(.03,.96),(.2,1.1),(.36,1.97),(.5,3.8),(.65,6.7),(.78,10.7),(.92,16),(.97,18.3),(1,20),(.98,20.44)])
spoon(1,[(.98,20.44),(.94,20.1),(.85,16),(.68,10),(.52,6.6),(.29,4.2),(.07,3.4),(.02,3.4)])
def neck(u,v):
    a=tau*u
    r=6.9+2.4*cos(tau*v)
    taper=min(1.,.28+sqrt(1.-v)*2.6)
    return 168+r*cos(a)*taper,21+17*v+3.*sin(v*4)+sin(a)*2.6,14-125*v
grid(14,12,24,neck)

for idx in range(2):
    def hashi(u,v):
        d=v*221
        r=1.73+1.64*v
        a=tau*u
        return d-110,6.6+.01*d+cos(a)*r,135+idx*10+sin(a)*r
    grid(14,12,6,hashi)
    for t in (177,180,185):
        def trim(u,v):
            x=t+v*(1.9 if t==185 else .8)
            r=1.81+1.64*x/221
            return x-110,6.6+.01*x+cos(tau*u)*r,135+idx*10+sin(tau*u)*r
        grid(15,12,1,trim)
    def end(u,v):
        return 111,8.81+cos(tau*u)*3.37*v,135+idx*10+sin(tau*u)*3.37*v
    grid(14,12,1,end)
def rest(u,v):
    a=tau*u
    return -57+10*cos(a),3.1+3.1*sin(a)+1.12*cos(v*tau),122+36*v
grid(1,20,10,rest)
# Two condiment jars closest to the camera. Ribbed metal pour caps.
for j in range(2):
    x=45+j*88
    spin(18,[(30,.1),(33,1.1),(34,3),(34,12),(34.2,17),(34.2,80),(34,87),(33.5,93),(32,96),(20,101)],44,x,-221)
    spin(19 if j==0 else 1,[(33,96),(35,97),(35.5,98),(35.5,108),(35,109),(33,110),(16,111),(14,112),(13,119),(12,121),(11,122),(.12,122)],44,x,-221)
    spin(15,[(35.7,99),(35.7,100)],44,x,-221)

mesh=bpy.data.meshes.new("Shoyu / ceramic and toppings")
mesh.from_pydata([v*.001 for v in pos],[],tris)
mesh.update()
for m in mats: mesh.materials.append(m)
for face in mesh.polygons:
    face.material_index=kinds[face.vertices[0]]
    face.use_smooth=True
uv=mesh.uv_layers.new(name="Ingredient")
for loop in mesh.loops:
    uv.data[loop.index].uv=tex[loop.vertex_index]
bpy.context.scene.collection.objects.link(bpy.data.objects.new("麺屋ほたる | 醤油らーめん",mesh))
assert len(pos)<65536
# Visibility within 18 mm plus a pendant source. Store indirect and
# directional visibility as one byte. No real-time shadow maps needed.
bvh=BVHTree.FromPolygons(pos,tris,all_triangles=True)
dirs=[]
for i in range(22):
    z=(i+.5)/22
    r=sqrt(1-z*z)
    dirs.append(Vector((r*cos(2.4*i),r*sin(2.4*i),z)))
for i in range(7):
    dirs.append(Vector((-.3+.36*cos(2.4*i),.32+.36*sin(2.4*i),1)).normalized())
light=mesh.attributes.new("contact",type="FLOAT",domain="POINT")
data=bytearray(struct.pack("<II",len(pos),len(tris)))
for i,p in enumerate(pos):
    n=mesh.vertices[i].normal
    a=0
    for j,d in enumerate(dirs):
        distance=bvh.ray_cast(p+d*.09,d,23 if j<22 else 115)[3]
        if distance is not None:
            a+=(1-distance/23) if j<22 else .59
    value=max(.18,1-a*.035)
    if kinds[i] in [3,4,5]:value=.53+.47*value
    light.data[i].value=value
    data.extend(struct.pack('<hhhbbbBBBB',*(round(x*127) for x in (p.x,p.z,-p.y)),
      *(round(x*126) for x in (n.x,n.z,-n.y)),kinds[i],round(255*value),*(min(255,max(0,round(x*255))) for x in tex[i])))
for tri in tris:
    data.extend(struct.pack('<HHH',*tri))
bpy.ops.wm.save_as_mainfile(filepath=str(out/"Ramen.blend"))
(out/"ramen.bin").write_bytes(kumiko.pack(data))
print("Ramen:",len(pos),"verts,",len(tris),"triangles,", (out/"ramen.bin").stat().st_size,"bytes")
