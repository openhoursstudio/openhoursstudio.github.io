"""Bind registered HSRD rings to a KNP rig. Units here are millimetres."""
from pathlib import Path
import os, math
import numpy as np

IDS={'bar':'0042','kei':'0040','hotaru':'0023','nao':'0015','kaede':'0028'}

def install(emit,style):
    source=Path(os.environ['BH_COUNTER'])
    scan=np.load(source/(IDS[style]+'.npz'))
    points,uv=scan['xyz'],scan['uv']
    # Conform the lower occiput to a moving neck rather than rotating the
    # photographed shirt with the skull. Preserve the mandibular angle.
    x,y,z=points.transpose(2,0,1)
    nape=np.clip((-z+14)/60,0,1)*np.clip((-y-32)/84,0,1)
    y+=nape*(18 if style in ('nao','kaede') else 45)
    z+=nape*(12 if style in ('nao','kaede') else 36)
    # Smooth only off-axis spikes in the scanned ear cartilage, not the
    # nasal profile. Keep the crown, then grade the join above the collar.
    t=np.clip((abs(x)-63)/18,0,1)*np.clip((46-y)/26,0,1)
    for axis in (x,y,z):
        axis+=t*.22*(np.roll(axis,1,axis=1)+np.roll(axis,-1,axis=1)-2*axis)
    if style=='bar':
        # The inner helical fold is nearer the projection centre than the
        # helix itself. Fit the outer ear between its two captured endpoints.
        ear=np.clip(1-abs(y+15)/39,0,1)*np.clip(1-abs(z+22)/22,0,1)
        x[:]=np.sign(x)*np.maximum(abs(x),ear**.21*89)
    if style in ('bar','kei','hotaru'):
        points*=.951 if style=='bar' else .973
        y+=12 if style=='bar' else 8
    if style in ('nao','kaede'):
        # Taper the rear shape into the original bob. The side cut falls
        # below the mandible while the jaw stays free to open.
        bob=np.clip((abs(uv[:,:,0]-.5)-.178)/.138,0,1)*np.clip((22-y)/76,0,1)
        y-=bob*(25+7*np.sin(uv[:,:,0]*64))
        x*=1+.053*bob
    # Restrain triangulation noise around the crown and at the UV meridian.
    for a in (0,-1):
        points[a,:,0::2]*=.05
    h,w=points.shape[:2]
    mid=np.where(uv[:,0,1]==.70)[0][0]
    left,right=np.where(abs(uv[0,:,0]-.5)<.0801)[0][[0,-1]]
    # Pack the cropped map for an editable material preview in Blender.
    # Neither the original 8K plate nor the study travels to the browser.
    import bpy
    tex=bpy.data.images.load(str(source/(IDS[style]+'.png')))
    tex.pack()
    material=bpy.data.materials.new('1counter '+style)
    material.use_nodes=True
    bsdf=material.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Roughness'].default_value=.49
    plate=material.node_tree.nodes.new('ShaderNodeTexImage')
    plate.image=tex
    plate.location=(-550,250)
    material.node_tree.links.new(plate.outputs['Color'],bsdf.inputs['Base Color'])
    def patch(name,xyz,grid,faces,tag):
        ob=emit(name,'1331014' if tag==12 else '1bd826d',2,list(xyz),faces,tag==13)
        if tag!=12:ob.data.materials[0]=material
        ob['counter']=tag
        if tag==10:ob['lower_offset']=h*w
        ob['anchors']=np.asarray(grid).ravel().tolist()
        layer=ob.data.uv_layers.new(name='Registered')
        for loop in ob.data.loops:
            u,v=grid[loop.vertex_index]
            layer.data[loop.index].uv=(u,1-v)
    # The two sides share their commissures. A narrow cavity is stitched to
    # both dental arcs so the separation is real at oblique camera angles.
    split={mid*w+i:h*w+i-left-1 for i in range(left+1,right)}
    more=list(split.keys())
    faces=[]
    for k in range(h-1):
        for i in range(w-1):
            a=k*w+i
            face=[a,a+w,a+w+1,a+1]
            faces.append([split.get(j,j) for j in face] if k==mid else face)
    patch('Capture '+style, list(points.reshape(-1,3))+list(points.reshape(-1,3)[more]),
          list(uv.reshape(-1,2))+list(uv.reshape(-1,2)[more]), faces,10)
    arc=points[mid,left:right+1]
    width=len(arc)
    lips=[];grid=[]
    for v in (0,.27,.78,1):
        for i,(a,b,c) in enumerate(arc):
            lips.append((a,b+.08*(.5-v),c-.55*math.sin(v*math.pi)))
            grid.append([uv[mid,i+left,0],v])
    patch('Oral cavity',lips,grid,[(j,j+width,j+width+1,j+1)
        for k in range(3) for i in range(width-1) for j in [k*width+i]],12)

    # Backlit silhouette. Follow the actual crown and temples from this
    # scan, then release each tapered lock on a slightly different arc.
    rng=np.random.default_rng(int(IDS[style]))
    strands=[]; st=[]; quads=[]
    for side in (-1,1):
        long=style in ('nao','kaede')
        for g in range(23 if long else 18):
            part=(g+rng.random())/(23 if long else 18)
            u=.5+side*((.237 if long else .12)+part*(.176 if long else .243))
            first=rng.uniform(.13,.32) if long else rng.uniform(.055,.157)
            last=rng.uniform(.56,.716) if long else rng.uniform(.245,.354)
            if style=='bar':last=min(last,.197+.061*part)
            seed=rng.uniform(0,6)
            amp=rng.uniform(.45,1.35)
            for j in range(7):
                f=j/6
                a=u+.013*side*math.sin(3*f+seed)
                b=first+f*(last-first)
                i=min(w-2,max(0,np.searchsorted(uv[0,:,0],a)-1))
                k=min(h-2,max(0,np.searchsorted(uv[:,0,1],b)-1))
                t=(a-uv[0,i,0])/(uv[0,i+1,0]-uv[0,i,0])
                l=(b-uv[k,0,1])/(uv[k+1,0,1]-uv[k,0,1])
                def between(r):return points[r,i]*(1-t)+points[r,i+1]*t
                p=(1-l)*between(k)+l*between(k+1)
                p+=p/np.linalg.norm(p)*(-2+5.7*math.sin(f*2.7))
                if long:
                    p[1]-=f**4*(32+18*math.sin(seed))
                    p[2]+=f**3*8*math.cos(seed)
                across=np.array([p[2],0,-p[0]])
                across*=amp*(.09+math.sin(f*math.pi)**.6)/max(1,np.linalg.norm(across))
                start=len(strands)
                strands.extend((p+across,p-across))
                st.extend([(a,b)]*2)
                if j:quads.append((start-2,start-1,start+1,start))
    patch('Hairline '+style,strands,st,quads,13)

def encode(ob):
    raw=list(ob['anchors'])
    result=[]
    lower=ob.get('lower_offset',len(raw))
    for i,(u,v) in enumerate(zip(raw[::2],raw[1::2])):
        # A one-quantum offset identifies the lower side in the shared shader.
        if ob['counter']==10 and i>=lower:v=.7004
        a,b=round(4095*u),round(4095*v)
        result.append(bytes([a>>4,b>>4,(a&15)*16+(b&15)]))
    return result

def morph(p,grid,tag,state):
    if tag==13:return p
    x,y,z=p
    u,v=grid
    jaw,wide,rounding,seal,blink,squint,brow,smile=state
    def fade(a,b,t):
        t=min(1,max(0,(t-a)/(b-a)))
        return t*t*(3-2*t)
    d=abs(u-.5)
    layer=v if tag==12 else float(v>.7002)
    if tag==12:v=.7
    delta=abs(v-.7)
    shape=(1-fade(.08,.18,d))*(1-fade(.02,.126,delta))
    mid=(1-fade(.018,.08,d))
    open=jaw*(1-seal)
    x+=shape*(u-.5)*12*(4.5*wide-5*rounding+3*smile)
    y+=shape*(8*smile*fade(.02,.09,d)+open*mid*(3-14*layer))
    y-=open*fade(.70,.78,v)*(1-fade(.08,.26,d))*7
    z-=4*smile*fade(.02,.09,d)*shape
    z+=5*shape*rounding-1.8*open*fade(.70,.78,v)*(1-fade(.08,.26,d))
    if tag!=12:
        side=(1-fade(.04,.095,abs(d-.125)))
        y+=side*(1-fade(.014,.07,abs(v-.414)))*6*brow
        y+=side*(1-fade(.012,.058,abs(v-.5)))*(blink+.49*squint)*244*(v-.505)
        apple=side*(1-fade(.018,.107,abs(v-.585)))
        y+=4*apple*smile
        z+=1.4*apple*smile
    else:
        z-=2.8*mid*open*math.sin(math.pi*layer)
    return x,y,z
