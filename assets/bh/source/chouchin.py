"""Bake the studio lantern. Blender 5.3 -b --factory-startup -P chouchin.py -- <folder> [width]
All dimensions in meters. Only the baked still ships to the visitor.
"""
import bpy
import sys
import math
import random
from pathlib import Path
from math import sin,cos,pi,tau,sqrt
from mathutils import Vector
from mathutils.geometry import tessellate_polygon
args = sys.argv[sys.argv.index('--')+1:]
out=Path(args[0]).resolve()
out.mkdir(parents=True,exist_ok=True)
width=int(args[1]) if len(args)>1 else 640
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine="CYCLES"
sc.cycles.samples=6 if width<600 else 30
sc.cycles.use_denoising=False
sc.cycles.max_bounces=2
sc.cycles.use_adaptive_sampling=True
sc.cycles.sample_clamp_indirect=1.5
sc.render.resolution_x=width
sc.render.resolution_y=width*3//2
sc.render.resolution_percentage=100
sc.render.film_transparent=True
sc.view_settings.view_transform="Khronos PBR Neutral"
sc.world=bpy.data.worlds.new("Aizome")
sc.world.color=(.019,.026,.047)
random.seed(233)
def obj(name,data):
 o=bpy.data.objects.new(name,data)
 sc.collection.objects.link(o)
 return o
def mat(name,c,rough=.38,metal=0,emit=None):
 m=bpy.data.materials.new(name)
 if bpy.app.version<(5,0,0):m.use_nodes=True
 p=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED')
 p.inputs['Base Color'].default_value=(*c,1)
 p.inputs['Metallic'].default_value=metal
 p.inputs['Roughness'].default_value=rough
 if emit:
  attr=m.node_tree.nodes.new('ShaderNodeVertexColor')
  attr.layer_name='Light'
  attr.location=(-360,100)
  m.node_tree.links.new(attr.outputs['Color'],p.inputs['Emission Color'])
  p.inputs['Emission Strength'].default_value=emit
  noise=m.node_tree.nodes.new('ShaderNodeTexNoise')
  noise.location=(-700,-400)
  noise.inputs['Scale'].default_value=173
  noise.inputs['Detail'].default_value=4
  b=m.node_tree.nodes.new('ShaderNodeBump')
  b.location=(-385,-300)
  b.inputs['Strength'].default_value=.21
  b.inputs['Distance'].default_value=.00014
  m.node_tree.links.new(noise.outputs['Fac'],b.inputs['Height'])
  m.node_tree.links.new(b.outputs['Normal'],p.inputs['Normal'])
 return m
bronze=mat('Antique brass',(.43,.201,.052),.28,.86)
ink=mat('Black urushi',(.014,.008,.01),.255,.53)
braid=mat('Waxed cord',(.049,.016,.009),.6)
red=mat('Silk',(.45,.014,.006),.44)
paper=mat('Hand dyed paper',(.27,.009,.006),.69,0,1.87)
black=mat("Sumi",(.007,.002,.0016),.61)
def mesh(name,v,f,m,smooth=True):
 data=bpy.data.meshes.new(name)
 data.from_pydata(v,[],f)
 data.update()
 data.materials.append(m)
 if smooth: data.polygons.foreach_set('use_smooth',[True]*len(f))
 return obj(name,data)
def tube(name,paths,m,rad,cyclic=False):
 data=bpy.data.curves.new(name,'CURVE')
 data.dimensions='3D'
 data.bevel_depth=rad
 data.bevel_resolution=3
 for path in paths:
  spl=data.splines.new('POLY')
  spl.points.add(len(path)-1)
  for p,co in zip(spl.points,path):p.co=(*co,1)
  spl.use_cyclic_u=cyclic
 data.materials.append(m)
 return obj(name,data)
def turned(name,sections,m):
 n=144
 return mesh(name,[(r*sin(tau*i/n),-r*cos(tau*i/n),z) for z,r in sections for i in range(n)],
   [(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(sections)-1) for i in range(n)],m)
def band(z,r,w,m=bronze):
 return turned('Ferrule',[(z-w,r-.001),(z-w*.52,r),(z+.46*w,r),(z+w,r-.001)],m)
height=.206
def swell(z):
 return .144*(1-.513*(abs(z)/height)**3.65)**.48
def contour(z,x):
 return swell(z)+.00092*cos(tau*z*110+.32*sin(15*x+z*13)+.18*sin(48*x-z*9))
v=[];colors=[];faces=[]
n=224
levels=46*9
for j in range(levels+1):
 z=height*(2*j/levels-1)
 for i in range(n):
  a=tau*i/n
  x=sin(a)*swell(z)
  r=contour(z,x)
  v.append((sin(a)*r,-cos(a)*r,z))
  flank=cos(a)**2
  hot=(.04+.96*flank)*max(0,1-(z/height)**2)**1.85
  rib=.775+.225*sin(110*tau*z+.56+.32*sin(15*x+z*13))
  t=(.15+.81*hot+.15*flank)*rib*(.955+random.uniform(-.087,.092)+.058*sin(a*22))
  if .812<abs(z)/height<.823 or .852<abs(z)/height<.879:t*=.09
  colors+= [t,min(.98,t*(.007+.215*hot**2)),t*(.003+.041*hot**3),1.]
  if j<levels:
   p=j*n+i;q=j*n+(i+1)%n
   faces.append((p,q,q+n,p+n))
lantern=mesh('Akachochin / 46 split bamboo hoops',v,faces,paper)
attr=lantern.data.color_attributes.new(name='Light',type='FLOAT_COLOR',domain='POINT')
attr.data.foreach_set("color",colors)
# Register the two sumi contours and the sun directly to torii.svg.
svg=(Path(__file__).resolve().parents[1]/'torii.svg').read_text(encoding="utf-8")
assert 'M0 5 32 9 64 5 58 15 32 18 6 15Z' in svg and 'cx="32" cy="41" r="5"' in svg
parts=[[(0,5),(32,9),(64,5),(58,15),(32,18),(6,15)],
       [(7,23),(18,23),(19,17),(28,18),(27,23),(37,23),(36,18),(45,17),(46,23),(57,23),(54,31),(47,31),(51,54),(41,54),(37,31),(27,31),(23,54),(13,54),(17,31),(10,31)],
       [(32+5*cos(tau*i/40),41+5*sin(tau*i/40)) for i in range(40)]]
def printpoint(x,z,lift):
 return x,-sqrt((contour(z,x)+lift)**2-x*x),z
for num,part in enumerate(parts):
 # Split each triangle in the flat design, then project its ink onto the ribbing.
 poly=[Vector(((x-32)*.00232,(29.5-y)*.00232,0)) for x,y in part]
 faces=[];v=[]
 for tri in tessellate_polygon([poly]):
  A,B,C=[poly[h] for h in tri]
  if (B-A).cross(C-A).z<0:B,C=C,B
  n=48 if num<2 else 9
  for j in range(n+1):
   for i in range(n+1-j):
    p=A+(B-A)*(i/n)+(C-A)*(j/n)
    k=len(v)
    v.append(printpoint(p.x,p.y,.00079+.00008*num))
    if i+j<n:
     faces.append((k,k+1,k+n-j+1))
     if i+j<n-1:faces.append((k+1,k+n-j+2,k+n-j+1))
 mesh(['Kasagi','Torii','Sun'][num],v,faces,black)
for radius,w in [(.096,.0027),(.103,.0007)]:
 tube("Mon",[[printpoint(radius*cos(tau*i/480),radius*sin(tau*i/480),.00077) for i in range(480)]],black,w,True)
for sign in [1,-1]:
 profile=[(-.003,.097),(-.003,.106),(-.002,.109),(.001,.11),(.003,.109),(.005,.102),(.009,.10),(.024,.0995),(.026,.102),(.029,.102),(.031,.099),(.031,.086),(.033,.077),(.033,.04),(.035,.038),(.035,0)]
 sections=[(sign*(height+z),r) for z,r in profile]
 turned('Lacquered bamboo',sections[::sign],ink)
 for z,r,w in [(.004,.107,.0014),(.021,.1005,.0006),(.025,.1015,.0011),(.029,.102,.0006),(.033,.058,.0014)]:
  band(sign*(height+z),r,w)
 for i in range(12):
  a=tau*i/12
  bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=.00257,location=(.0997*sin(a),-.0997*cos(a),sign*.219))
  o=bpy.context.object;o.name="Brass pin";o.data.materials.append(bronze)
tube('Carrying hoop',[[(.079*cos(pi*i/80),0,.237+.058*sin(pi*i/80)) for i in range(81)]],bronze,.0031)
tube('Twisted himo',[[ (.00393*sin(a+i*.16),.00393*cos(a+i*.16),.29+i*.00055) for i in range(221)] for a in (0,2.095,4.189)],braid,.00387)
for i in range(5):band(.294+.0034*i,.012,.002,bronze if i in (0,4) else red)
turned('Foot',[(-.263,.007),(-.259,.012),(-.25,.012),(-.248,.021),(-.24,.025)],bronze)
for z in [-.256,-.249,-.246,-.241]:band(z,.022 if z>-.255 else .014,.001,ink)
tube('Silk fringe',[[ (sin(a)*(.005+t*.012),cos(a)*(.005+t*.012),-.26-t*h) for t in (0,.5,1)] for a,h in [(random.random()*tau,random.uniform(.045,.054)) for i in range(52)]],red,.00091)
for z in [-.269,-.272]:band(z,.01,.0012)
def area(name,pos,c,power,size):
 d=bpy.data.lights.new(name,'AREA')
 d.energy=power;d.color=c;d.shape='DISK';d.size=size
 o=obj(name,d);o.location=pos;o.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
area('LGT-rim',(-.4,.15,.44),(.265,.71,1),12,.39)
area('LGT-key',(.32,-.4,.5),(1,.54,.27),8,.23)
area('LGT-fill',(-.4,-.23,-.33),(.3,.55,.69),4,.17)
area('LGT-spill',(.17,.3,-.25),(1,.056,.011),16,.22)
cam=obj('Street / lantern',bpy.data.cameras.new('105mm'))
cam.location=(.115,-1.882,-.17)
cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=98
sc.camera=cam
sc.render.image_settings.file_format='WEBP'
sc.render.image_settings.quality=88
sc.render.image_settings.color_mode='RGBA'
sc.render.filepath=str(out/'chouchin.webp')
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Chouchin.blend'),compress=True)
bpy.ops.render.render(write_still=True)

# Low-resolution first paint for slow connections, same camera and light.
sc.render.resolution_x=144
sc.render.resolution_y=216
sc.render.image_settings.quality=64
sc.cycles.samples=6
sc.render.filepath=str(out/'chouchin-small.webp')
bpy.ops.render.render(write_still=True)
