"""First light, at the coffee counter. Offline Cycles driver, Blender 5.3."""
from pathlib import Path
import sys
import argparse
import time
from math import sin,cos,tau,pi
import bpy
import numpy as np
from mathutils import Vector
sys.path.insert(0,str(Path(__file__).parent.resolve()))
import kiln as K
import tsubame
from copper import ramp
from coffee import START,STOP,EASE_OFF,LAND

def settings(samples,width):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.name='Asa | 07.03'
    r=s.render
    r.engine='CYCLES'
    p=bpy.context.preferences.addons['cycles'].preferences
    if p.get_devices_for_type('OPTIX'):
        p.compute_device_type='OPTIX'
        for d in p.devices:d.use=d.type=='OPTIX'
        s.cycles.device='GPU'
        s.cycles.denoiser='OPTIX'
    r.resolution_x=width
    r.resolution_y=round(width/3.5)*2
    r.resolution_percentage=100
    r.fps=30
    r.image_settings.file_format='PNG'
    r.image_settings.color_mode='RGB'
    r.image_settings.compression=16
    r.use_persistent_data=True
    s.frame_start,s.frame_end=1,270
    c=s.cycles
    c.samples=samples
    c.use_denoising=True
    c.denoising_input_passes='RGB_ALBEDO_NORMAL'
    c.max_bounces=6
    c.diffuse_bounces=2
    c.glossy_bounces=3
    c.transmission_bounces=4
    c.sample_clamp_indirect=3.5
    c.use_animated_seed=False
    c.caustics_reflective=False
    c.caustics_refractive=False
    c.use_adaptive_sampling=True
    c.adaptive_threshold=.032
    s.view_settings.view_transform='AgX'
    s.view_settings.look='AgX - Medium High Contrast'
    return s

def camera(s,t):
    if not s.camera:
        c=bpy.data.cameras.new('Close focus • 52mm')
        ob=bpy.data.objects.new('One continuous push',c)
        s.collection.objects.link(ob)
        s.camera=ob
        c.dof.use_dof=True
        c.dof.aperture_fstop=.204
        c.dof.aperture_blades=9
        c.lens=52
    cam=s.camera
    u=ramp(t,.1,8.94)
    cam.location=(-.46+.82*u,-11.65+1.65*u,5.25+.68*u)
    target=Vector((-.20+.26*u,0,1.54-.465*u))
    cam.rotation_euler=(target-Vector(cam.location)).to_track_quat('-Z','Y').to_euler()
    aim=Vector((0,-.16-.38*u,2.77-1.42*ramp(t,.38,4.36)))
    cam.data.dof.focus_distance=(aim-Vector(cam.location)).length

def pose(t):
    lean=ramp(t,.12,1.39)
    lift=ramp(t,4.13,5.14)
    withdraw=ramp(t,4.77,7.33)
    x=-.177-.62*(1-lean)+.038*sin(t*3.1)+.043*lift-5.22*withdraw
    y=.008+.03*sin(t*2.7)+.75*withdraw
    z=2.83+.47*(1-lean)+.023*sin(3.35*t)+.996*lift-.73*withdraw
    rot=(.018*cos(t*2.),-.32*(1-lean)+.046*lean-.52*lift,-.041+.01*sin(4*t)+.19*withdraw)
    return (x,y,z),rot

def brewed():
    espresso=K.clay('Single origin • dark roast',(.023,.0037,.0015),.114,coat=.19)
    amber=K.clay('Brew • light through stream',(.40,.092,.008),.081,coat=.4)
    for m,amount in [(espresso,.125),(amber,.46)]:
        p=m.node_tree.nodes['Principled BSDF']
        p.inputs['IOR'].default_value=1.337
        p.inputs['Transmission Weight'].default_value=amount
    return espresso,amber

def sheet(h,t):
    # Reproject the free surface into rings clipped inside the actual thrown cup.
    radius=np.interp(np.median(h),[.16,.19,.28,.4,.59,.9,1.395,1.65],
                     [.47,.599,.733,.813,.887,.944,.983,.998])
    p=np.linspace(.001,1,55)[:,None]
    a=np.linspace(0,tau,161)[None,:]
    x=p*radius*np.cos(a)
    y=p*radius*np.sin(a)
    u=48+48*x; v=48+48*y
    i=u.astype(int);j=v.astype(int)
    rx=u-i;ry=v-j
    pool=(h[j,i]*(1-rx)+h[j,i+1]*rx)*(1-ry)+(h[j+1,i]*(1-rx)+h[j+1,i+1]*rx)*ry
    contact=np.hypot(x+.08,y)
    # Capillary-scale detail below the sim voxel size.
    flow=ramp(t,START,1.65)*(1-ramp(t,EASE_OFF,STOP+.25))
    pool+=.016*p**40+flow*(-.034*np.exp(-(contact/.084)**2)+
        .0043*np.sin(contact*49-t*34+np.sin(x*11+t*4))*np.exp(-1.7*contact))
    return np.stack((x,y,pool),axis=-1)

def thread(t,h):
    # Moving outlet. Solve position at the emission time of each parcel,
    # including the travel after the wrist has begun to lift.
    age=np.linspace(0.,.175,91)
    x,y,z=np.asarray([pose(t-a)[0] for a in age]).T
    v=9.7
    z=z-v*age-122.625*age**2
    length=np.linspace(z[0]+.012,h[48,44]-.064,91)
    a=np.interp(-length,-z,age)
    b=t-a
    rr=np.clip((b-1.136)/.142,0,1)*np.clip((4.484-b)/.243,0,1)
    w=np.sin(b*44+2.3*t)+.57*np.sin(71*b)
    r=.041*np.sqrt(v/(v+245.25*a))*rr*(1+.068*w*np.minimum(1,a*55))
    if t>=STOP:r*=0
    x=np.interp(a,age,x)+a*(.951+.184*np.sin(b*3.17)+.025*w)
    y=np.interp(a,age,y)+a*.016*w
    phi=np.linspace(0,tau,18)[None,:]
    return np.stack((x[:,None]+r[:,None]*np.cos(phi),y[:,None]+r[:,None]*np.sin(phi),
                     length[:,None]+phi*0),axis=-1)[:,::-1]

def drop(t):
    origin=np.array(pose(4.567)[0])
    f=ramp(t,4.50,4.567)*(1-ramp(t,4.67,LAND))
    u=np.clip((t-4.567)/(LAND-4.567),0,1)
    p=origin+(np.array([-.08,0,1.41])-origin)*[u,u,u*u]
    if t<4.567:p=np.array(pose(t)[0])
    p[2]-=.025*f
    return p,np.array([.032,.032,.048])*f

def grid(name,coords,mat):
    height,width,_=coords.shape
    quads=[(i,i+1,i+1+width,i+width) for i in range(width*(height-1)) if i%width!=width-1]
    return K.mesh(name,coords.reshape(-1,3).tolist(),quads,mat)

def update(ob,coords):
    ob.data.vertices.foreach_set('co',np.ascontiguousarray(coords,dtype='f').ravel())
    ob.data.update()

def bubbles():
    """Surface tension traps small bubbles near the rim, others burst quickly."""
    rng=np.random.default_rng(411)
    n=276
    r=rng.uniform(.005,.022,n)**1.055
    r[::19]*=1.95
    rim=np.arange(n)<140
    angle=rng.normal(1.42,.84,n)
    angle[:70]=rng.normal(3.21,.49,70)
    angle[~rim]=rng.uniform(0,tau,n)[~rim]
    radial=rng.uniform(.87,.968,n)
    birth=rng.uniform(1.74,4.52,n)
    death=birth+rng.uniform(.68,2.1,n)
    death[rim]=rng.uniform(5.3,12.6,n)[rim]
    def points(h,t):
        age=np.clip((t-birth)/(death-birth),0,1)
        radius=np.interp(h.mean(),[.16,.5,1.395],[.58,.85,.972])
        d=np.where(rim,radial*radius,.11+.56*age)
        a=angle+np.where(rim,.074,1.23)*age
        x=d*np.cos(a)-np.where(rim,0,.079*(1-age))
        y=d*np.sin(a)
        u=48+48*x;v=48+48*y
        i=u.astype(int);j=v.astype(int)
        rx=u-i;ry=v-j
        z=(h[j,i]*(1-rx)+h[j,i+1]*rx)*(1-ry)+(h[j+1,i]*(1-rx)+h[j+1,i+1]*rx)*ry
        size=np.minimum(np.clip((t-birth)*6,0,1),np.clip((death-t)*4,0,1))*r
        return np.stack((x,y,z-.18*size),axis=-1),size
    a=np.linspace(0,tau,10)[None,:]
    b=np.linspace(-.9,pi/2,6)[:,None]
    cap=np.stack((np.cos(a)*np.cos(b),np.sin(a)*np.cos(b),.88*np.sin(b)+0*a),axis=-1)
    def verts(h,t):
        centers,size=points(h,t)
        return centers[:,None,None,:]+cap[None,:,:,:]*size[:,None,None,None]
    faces=[(i,i+1,i+11,i+10) for i in range(60*n) if i%60<50 and i%10!=9]
    m=K.clay('Light in crema',(.299,.118,.021),.145,coat=.62)
    ob=K.mesh('Bloom',np.zeros((n*60,3)).tolist(),faces,m)
    return ob,verts

def scene(path):
    K.interior(path/'assets')
    K.porcelain()
    pot=tsubame.build()
    fields=np.load(path/'sim'/'coffee.npz')['z']
    assert fields.shape==(270,97,97)
    coffee,liquid=brewed()
    pool=grid('Mantaflow • extraction',sheet(fields[86],86/30),coffee)
    stream=grid('Laminar thread',thread(86/30,fields[86]),liquid)
    # primitive_uv_sphere_add bakes its scale into vertex coordinates.
    # A unit sphere lets the drop radius be keyed exactly once.
    bead=K.ball('Release',(0,0,0),(1.,)*3,liquid)
    foam,foam_verts=bubbles()
    body=bpy.data.objects['A slow breath']
    def frame(s,n):
        t=n/30
        camera(s,t)
        pot.location,pot.rotation_euler=pose(t)
        body.location=(-.033*sin(t*1.37)-.32*ramp(t,4.27,7.44),0,.049*sin(t*1.81))
        body.rotation_euler[2]=.108*ramp(t,4.3,7.63)
        h=fields[n]
        update(foam,foam_verts(h,t))
        update(pool,sheet(h,t))
        update(stream,thread(t,h))
        bead.location,bead.scale=drop(t)
    return frame

def editable(s,animate,dest):
    """Portable .blend: no Python callbacks, live cache dependencies or auto-run."""
    names=('Mantaflow • extraction','Laminar thread','Bloom')
    shapes=[bpy.data.objects[n] for n in names]
    for ob in shapes:
        ob.shape_key_add(name='Basis',from_mix=False)
        ob.data.shape_keys.use_relative=False
    for n in range(270):
        animate(s,n)
        for ob in shapes:
            co=np.empty(len(ob.data.vertices)*3,'f')
            ob.data.vertices.foreach_get('co',co)
            block=ob.shape_key_add(name=f'Frame {n+1:03}',from_mix=False)
            block.data.foreach_set('co',co)
            block.interpolation='KEY_LINEAR'
        for ob in (bpy.data.objects['Tsubame | spout pivot'],bpy.data.objects['A slow breath'],
                   bpy.data.objects['Release'],s.camera):
            for prop in ('location','rotation_euler','scale'):
                ob.keyframe_insert(data_path=prop,frame=n+1)
        s.camera.data.keyframe_insert(data_path='dof.focus_distance',frame=n+1)
    for ob in shapes:
        keys=ob.data.shape_keys
        for f in [1,270]:
            keys.eval_time=keys.key_blocks[f].frame
            keys.keyframe_insert(data_path='eval_time',frame=f)
        for layer in keys.animation_data.action.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    for curve in bag.fcurves:
                        for k in curve.keyframe_points:k.interpolation='LINEAR'
    for k,t in [('Raise',0.),('Pour',START),('Wrist',4.13),('Taper',EASE_OFF),('Release',STOP),
                ('Impact',LAND),('Set down',7.6)]:
        s.timeline_markers.new(k,frame=1+round(t*30))
    s.frame_set(128)
    for area in bpy.context.screen.areas:
        if area.type=='VIEW_3D':
            area.spaces.active.region_3d.view_perspective='CAMERA'
            area.spaces.active.overlay.show_overlays=False
    s.render.filepath='//render/asa'
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True)

def run(args):
    s=settings(args.samples,args.width)
    path=args.root
    animate=scene(path)
    if args.blend:
        editable(s,animate,args.blend)
        return
    if args.film:
        (args.root/args.prefix).parent.mkdir(exist_ok=True,parents=True)
        first=[0,130,141,245,88,139,269]
        args.frames=first+[i for i in range(270) if i not in first]
    for n in args.frames:
        dest=path/(args.prefix+f'{n:03}.png')
        if args.film and dest.exists():continue
        animate(s,n)
        start=time.perf_counter()
        s.render.filepath=str(dest)
        bpy.ops.render.render(write_still=True)
        print('DONE',n,time.perf_counter()-start,flush=True)

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('root',type=Path)
    p.add_argument('--width',type=int,default=1120)
    p.add_argument('--samples',type=int,default=10)
    p.add_argument('--frames',type=int,nargs='+',default=[86])
    p.add_argument('--blend',type=Path)
    p.add_argument('--film',action='store_true')
    p.add_argument('--prefix',default='test')
    run(p.parse_args(sys.argv[sys.argv.index('--')+1:]))
