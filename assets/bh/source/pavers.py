"""Tileable mineral relief, dampness and quarter-sawn timber.
Blender 5.3 procedural material. Export packed web data as non-colour channels.
"""
from pathlib import Path
import bpy, sys, numpy as np
from mathutils import noise
from math import sin,cos,tau
sys.path.insert(0, str(Path(__file__).resolve().parent))
import kumiko

out=Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
n=320
y,x=np.indices((n,n),dtype=float)/n
rng=np.random.default_rng(433)
def field(w,h,xx=x,yy=y):
    seeds=rng.uniform(-1,1,(h,w))
    a=xx*w;b=yy*h
    xi=np.floor(a).astype(int);yi=np.floor(b).astype(int)
    dx=a-xi;dy=b-yi
    u=dx*dx*(3.-2.*dx);v=dy*dy*(3.-2.*dy)
    return (1.-v)*((1.-u)*seeds[yi%h,xi%w]+u*seeds[yi%h,(xi+1)%w])+v*((1.-u)*seeds[(yi+1)%h,xi%w]+u*seeds[(yi+1)%h,(xi+1)%w])
# Worn aggregate: a piecewise-smooth crown to each stone, pores at its edge.
a=field(8,8); b=field(21,24);c=field(69,70);grain=field(233,237)
p=x+.0035*b;q=y+.004*c
pore=field(130,130,p,q)
pebble=1.-np.exp(-7.*(pore+.33*c)**2)
height=.57*a+.19*b+.082*c+.112*pebble+.057*grain
rough=.53-.29*pebble+.22*c+.17*b+.19*grain
# Wave grain, cathedrals, cambium pores and grain deflection around knots.
v=y+.013*field(4,4)+.007*field(3,10)
for x0,y0,r in ((.33,.27,.078),(.78,.68,.054),(.86,.43,.031)):
    d=((x-x0)/r)**2+((y-y0)/(.38*r))**2
    v+=(y-y0)*2.1*np.exp(-d*.41)
rings=.5+.5*np.cos(tau*(v*29+field(2,7)*.34))
wood=.61-.24*rings**4+.088*field(3,57,x,v)+.13*field(6,177,x,v)+.061*grain+.091*field(2,9)
def slope(axis):return .5+1.18*(np.roll(height,-1,axis)-np.roll(height,1,axis))
atlas=np.clip(np.stack([slope(1),slope(0),rough,wood],axis=-1),0.,1.)
# Restrict the normal/gloss plate to four bits and the long grain to five.
tex=np.rint(atlas[:,:,:3]*15).astype(np.uint16)
data=(tex[:,:,0]|(tex[:,:,1]<<4)|(tex[:,:,2]<<8)).astype('<u2').tobytes()
data+=np.rint(atlas[:,:,3]*31).astype(np.uint8).tobytes()
(out/'sumi.bin').write_bytes(kumiko.pack_sumi(data))
print('Sumi',len(data),(out/'sumi.bin').stat().st_size)
# Keep the analytic material signals and a test swatch with a grazing key.
plate=bpy.data.images.new("Wet stone XY roughness and cedar",width=n,height=n,alpha=True)
plate.colorspace_settings.name='Non-Color'
plate.alpha_mode='CHANNEL_PACKED'
plate.pixels.foreach_set(atlas.astype('float32').ravel())
plate.pack()
for side in [-1,1]:
    bpy.ops.mesh.primitive_cube_add(size=1,location=(side*.53,0,0))
    o=bpy.context.object;o.scale=(1,1,.08)
    m=bpy.data.materials.new("Cedar" if side>0 else "Basalt")
    m.use_nodes=True;o.data.materials.append(m)
    nodes=m.node_tree.nodes;wire=m.node_tree.links.new
    shader=nodes.get("Principled BSDF")
    im=nodes.new("ShaderNodeTexImage");im.image=plate
    im.location.x=-740
    im.location.y=180
    if side>0:
        wire(im.outputs['Alpha'],shader.inputs['Base Color'])
        shader.inputs['Roughness'].default_value=.31
    else:
        normal=nodes.new('ShaderNodeNormalMap')
        normal.location.x=-370
        normal.inputs['Strength'].default_value=.234
        wire(im.outputs[0],normal.inputs['Color']);wire(normal.outputs['Normal'],shader.inputs['Normal'])
        split=nodes.new('ShaderNodeSeparateColor');split.location=(-370,-210)
        wire(im.outputs[0],split.inputs[0]);wire(split.outputs[2],shader.inputs['Roughness'])
        shader.inputs['Base Color'].default_value=(.042,.059,.071,1)
bpy.ops.object.light_add(type='AREA',location=(0,1.08,.69))
o=bpy.context.object;o.data.energy=25;o.data.size=1.5
o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Sumi.blend'),compress=True)
