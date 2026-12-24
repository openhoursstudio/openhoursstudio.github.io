"""Sumire. Four individually registered portrait meshes for the two workshops.
Dimensions of the cranial loft and eyelid patches are millimetres. The whole
surface rotates on a pivot at eye height, +Z towards the customer in Three.
"""
from math import sin, cos, pi, exp, sqrt, copysign
from random import Random
import bpy
from tsumugi_cast import centre
from mathutils import Vector

# Eye midpoint, pupil spacing in the portrait atlas, half jaw and temple,
# lower lip and chin distances from pupil line in atlas pixels.
FIT = (
    (333, 289, 140, 72,  75, 171, 270),
    (951, 281, 147, 78,  81, 169, 280),
    (340, 892, 148, 77,  81, 177, 298),
    (955, 908, 147, 70,  76, 169, 265),
    (466, 392, 254, 71,  77, 302, 475),
    (1349,387, 253, 74,  77, 306, 497),
)
NAME = ('Aoi • 花日和','Ren • visitor','Shigeru • 音景','Mio • visitor','Yuri • guest','Itsuki • guest')
def fall(x):
    return exp(-x*x)
def ease(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)))
    return t*t*(3-2*t)
def lerp(a,b,f):
    return a+(b-a)*f

def heads(florist, main, visitors):
    for person in (0,1,2):
        far=person==2
        actor=(4 if florist else 5) if far else person+(0 if florist else 2)
        atlas=visitors if far else main
        W,H=(1774,887) if far else (1254,1254)
        origin=627 if actor in (2,3) else 0
        cx,cy,spacing,jaw,brow,lip,chin=FIT[actor]
        lady=actor in (0,3,4)
        p0=Vector((.265 if person else -.235, .686 if lady else .758,
                   -.83 if florist else -.72))
        angle=(-1 if person else 1)*(.46 if person else .30)
        if far:
            angle=.453 if florist else .31
            p0=Vector(centre(florist))
        rng=Random(708+actor)
        collection=bpy.data.collections.new(NAME[actor])
        bpy.context.scene.collection.children.link(collection)
        def world(p):
            x,y,z=p
            # Initial slight inclination, in a relaxed conversation.
            tip=.055 if person==1 else .021
            y,z=y*cos(tip)-z*sin(tip),z*cos(tip)+y*sin(tip)
            v=p0+Vector((x*cos(angle)+z*sin(angle),y,-x*sin(angle)+z*cos(angle)))*.001065
            return v.x,-v.z,v.y
        def piece(label,points,faces,uvs,kind=30,rgb=(1.,1.,1.)):
            mesh=bpy.data.meshes.new(label)
            mesh.from_pydata([world(q) for q in points],[],faces)
            mesh.update()
            obj=bpy.data.objects.new(label,mesh)
            obj['person']=person
            obj['portrait']=True
            collection.objects.link(obj)
            material=bpy.data.materials.new(label)
            material.diffuse_color=(*rgb,1)
            material['kind']=kind
            material.use_nodes=True
            bs=material.node_tree.nodes.get('Principled BSDF')
            bs.inputs['Base Color'].default_value=(*rgb,1)
            bs.inputs['Roughness'].default_value=.57 if kind!=31 else .39
            if kind==34:
                bs.inputs['Roughness'].default_value=.42
                bs.inputs['Anisotropic'].default_value=.46
            if kind==30:
                bs.inputs['Subsurface Weight'].default_value=.117
                bs.inputs['Subsurface Scale'].default_value=.00135
                bs.inputs['Roughness'].default_value=.48
            if uvs:
                layer=mesh.uv_layers.new(name='Calibrated')
                for i,l in enumerate(mesh.loops):
                    u,v=uvs[l.vertex_index]
                    layer.data[i].uv=(u/W,1.-v/H)
                tex=material.node_tree.nodes.new('ShaderNodeTexImage')
                tex.image=atlas
                tex.location=(-460,140)
                material.node_tree.links.new(tex.outputs['Color'],bs.inputs['Base Color'])
            for face in mesh.polygons:face.use_smooth=True
            if kind==33:
                obj.shape_key_add(name="Open")
                key=obj.shape_key_add(name="Blink")
                for i,pt in enumerate(points):
                    r,col=divmod(i%52,13)
                    x,y,z=pt
                    delta=sqrt(max(0.,1-(col/6-1)**2))*r/3
                    mesh.vertices[i].co=world((x,y,z-12))
                    mesh.shape_keys.key_blocks[0].data[i].co=world((x,y,z-12))
                    key.data[i].co=world((x,y-16.35*delta,z+3.6+1.55*delta))
                for f in (36+27*person,155+31*person):
                    for step,value in ((-4,0),(0,1),(4,0)):
                        key.value=value
                        key.keyframe_insert(data_path="value",frame=f+step)
            mesh.materials.append(material)
            return obj

        # height, half breadth, sagittal front and back depths. The back
        # of the mandibular rings slopes up to leave the clavicles clear.
        levels=[
            (-110,1,62,60),(-109,19,75,43),(-105,32,81,15),
            (-98,40,82,-10),(-90,50,82,-31),(-80,.80*jaw,82,-50),
            (-69,.87*jaw,83,-69),(-62,.90*jaw,84,-77),(-56,.93*jaw,83,-81),
            (-49,.955*jaw,82,-87),(-43,.985*jaw,82,-88),(-37,jaw,82,-90),
            (-33,jaw+1,82,-93),(-27,jaw+2,83,-95),(-20,brow,83,-99),
            (-13,brow,82,-103),(-8,brow-.2,82,-104),(-5,brow-.6,82,-105),
            (-2,brow-.9,82,-106),(0,brow-1,82,-106),(3,brow-1,82,-107),
            (6,brow-1,82.5,-108),(10,brow-.6,83,-108),(15,brow,85,-108),
            (20,brow,85,-108),(28,brow+1,84,-108),(37,brow+2,83,-107),
            (48,brow+3,81,-104),(58,brow+3,78,-102),(69,brow+2,75,-99),
            (81,brow-1,69,-92),(92,brow-6,64,-86),(104,brow-13,55,-75),
            (115,brow-24,42,-61),(124,37,27,-44),(129,21,12,-30),(131,1,-7,-9)]
        def detail(x,y):
            ax=abs(x)
            eye=(ax-31)/17
            # Supraorbital ridge, recessed orbit, corneal bulge, malar fat,
            # two wings of the nose, nasal bridge, philtrum and vermilion.
            delta=(-5.8*fall(eye)*fall((y-2)/11)+3.6*fall(eye*1.35)*fall(y/5.7)
                +2.6*fall(eye*.8)*fall((y-15)/7)+5.0*fall((ax-39)/24)*fall((y+22)/19))
            delta+=(11 if lady else 14)*fall(x/10)*fall((y+19)/30)
            delta+=13*fall(x/12)*fall((y+36)/9)+7*fall((ax-13)/6)*fall((y+42)/6)
            delta-=3*fall(x/19)*fall((y+48)/3.7)
            delta+=3.8*fall(x/27)*fall((y+64)/14)
            delta+=fall(x/23)*(3.1*fall((y+68)/3.6)+4.4*fall((y+74)/4.3)-1.4*fall((y+82)/4.1))
            delta-=2*fall((ax-29)/7)*fall((y+63)/7)
            # The lower lid, alar rim and soft tissue around the mouth
            # catch different highlights when the head turns.
            delta+=1.55*fall((ax-31)/16)*fall((y+6.4)/2.8)
            delta-=.83*fall((ax-30)/18)*fall((y-9)/2.4)
            fold=ax-(17-.52*(y+42))
            delta-=(1.74 if actor in (2,4) else .72)*fall(fold/4.5)*fall((y+55)/15)
            delta-=1.7*fall((ax-9)/4.3)*fall((y+43)/2.7)
            delta+=1.68*fall((ax-6)/5.5)*fall((y+62)/3.3)
            return delta
        def point(i,a):
            y,width,front,back=levels[i]
            w=sin(a)
            f=cos(a)
            x=width*w
            z=(front+back)*.5+(front-back)*.5*copysign(abs(f)**.81,f)
            z+=ease(.03,.63,f)*detail(x,y)
            y+=max(0.,-y-38)*.14*ease(-105,-68,y)*(1.-max(0.,f))
            # The jaw narrows gradually from masseter to chin. A small
            # asymmetry avoids mirroring the smile or brow in profile.
            y+=.94*fall((y+63)/9)*fall((x-20)/16)
            x*=1.+(.071 if lady else .04)*ease(-112,-91,y)*ease(-51,-80,y)
            if actor==3:
                y-=ease(.60,.17,f)*ease(19,-73,y)*ease(-102,-63,y)*30
                x*=1.+.11*ease(.62,.15,f)*ease(28,-61,y)
            return x,y,z
        def mapped(x,y):
            dx=x*spacing/62
            v=cy+(-y*spacing/62 if y>0 else lerp(0,lip,-y/72) if y>=-72
                  else lerp(lip,chin,(-y-72)/40))
            return cx+dx,min(origin+(883 if far else 623),max(origin+4,v))
        def uv(x,y,a):
            u,v=mapped(x,y)
            f=cos(a)
            k=ease(.34,-.16,f)*ease(-68,-29,y)
            # At the angle of the jaw the projection must land on cheek,
            # not the studio backdrop adjacent to the jaw in the plate.
            u=lerp(u,cx+(u-cx)*.795,ease(.68,.1,f)*ease(-31,-85,y))
            # Back and crown use a patch in the same character's hair.
            base=(22,36,35,34,32,28)[actor]+origin
            return (lerp(u,cx+sin(2*a)*101,k),lerp(v,base+19*sin(3*a+y*.014),k))
        # Denser face loops, fewer vertices behind the ear.
        theta=[(j-24)*1.24/24 for j in range(49)]+[1.24+(2*pi-2.48)*j/21 for j in range(1,21)]
        if far: theta=[(j-14)*1.24/14 for j in range(29)]+[1.24+(2*pi-2.48)*j/13 for j in range(1,13)]
        count=len(theta)
        points=[];uvs=[];faces=[]
        for i in range(len(levels)):
            for j,a in enumerate(theta):
                x,y,z=point(i,a)
                points.append((x,y,z))
                uvs.append(uv(x,y,a))
                if i:
                    u=(i-1)*count+j;v=(i-1)*count+(j+1)%count
                    faces.append((u,v,v+count,u+count))
        faces.extend([tuple(reversed(range(count))),tuple(range(len(points)-count,len(points)))])
        skin=piece('Cranial loft',points,faces,uvs)
        assert skin.data.validate()==False
        # The shot includes a small nonverbal acknowledgment during the
        # conversation. Pigment stores two anatomically anchored masks.
        skin.shape_key_add(name="Rest")
        key=skin.shape_key_add(name="Smile")
        for i,(x,y,z) in enumerate(points):
            lip=fall((abs(x)-23)/14)*fall((y+64)/11)*ease(31,67,z)
            cheek=fall((abs(x)-35)/22)*fall((y+23)/17)*ease(33,62,z)
            key.data[i].co=world((x+.85*lip*(1 if x>0 else -1),y+1.64*lip+1.32*cheek,z+.74*cheek))
        for f,v in ((1,0),(55,0),(80,1),(102,.69),(131,0),(241,0)):
            key.value=v
            key.keyframe_insert(data_path="value",frame=f+(person*19 if 1<f<241 else 0))
        skin['smile']=True

        # Separate curved eyelids. UVs reference the strip of skin above
        # each eye. At run time each patch slides over the cornea in 3D.
        lidpoints=[];liduv=[];lidfaces=[]
        for side in (-1,1):
            for r in range(4):
                for i in range(13):
                    t=i/6-1
                    x=side*31.4+t*19.5
                    k=sqrt(max(.0,1-t*t))
                    y=1+k*(7.5+3*(1-r/3))+side*t*1.6
                    front=82.8
                    z=-11+(front+11)*max(0,1-(x/brow)**2)**.405+detail(x,y)+.35
                    lidpoints.append((x,y,z))
                    liduv.append(mapped(x,y))
                    j=len(lidpoints)-1
                    if i and r: lidfaces.append((j-1,j,j-13,j-14))
        piece('Upper eyelid • slider',lidpoints,lidfaces,liduv,33)
        def oval(label,center,radii,kind,mat,ear=0):
            pts=[];polys=[];patch=[]
            for j in range(10):
                th=(j/9-.5)*3.125
                for i in range(16):
                    a=i*pi/8
                    x,y,z=(center[k]+radii[k]*u for k,u in enumerate((cos(th)*sin(a),sin(th),cos(th)*cos(a))))
                    pts.append((x,y,z))
                    if ear:
                        ex=(181,194,202,183,338,339)[actor]
                        ey=(52,59,68,61,128,100)[actor]
                        # Follow the concha rather than sampling the shadow
                        # of the sideburn above it.
                        patch.append((cx+ear*(ex+8*cos(th)*sin(a)-4*ear),cy+ey-(54 if far else 31)*sin(th)))
                    if j:
                        n=j*16+i;m=j*16+(i+1)%16
                        polys.append((n-16,m-16,m,n))
            polys.extend([tuple(reversed(range(16))),tuple(range(144,160))])
            piece(label,pts,polys,patch,kind,mat)
        if actor!=3:
            for d in (-1,1):
                oval('Helix', (d*(brow-2.2),-17,1), (11.4,28,15.2),30,(1,1,1),d)
                if actor in (0,4):oval('Akoya stud',(d*80,-40,13),(3,3,3),32,(.99,.84,.71))
        hair=(.016,.009,.009) if actor!=2 else (.069,.055,.05)
        if actor==0:
            oval('Twisted chignon',(0,71,-101),(52,53,43),31,hair)
        if actor==3:
            # Tapered bob and dark underlayer behind the ear.
            for d in (-1,1):
                oval('Tucked bob',(73*d,-18,-29),(17,82,48),31,(.034,.015,.013))
        # Radial tapered sections lift off the crown. Each ridge follows the
        # part and crosses from the calibrated portrait onto the side cap.
        pts=[];polys=[];patch=[]
        tufts=42 if far else 68
        for j in range(tufts):
            a=2*pi*(j+rng.random()*.38)/tufts
            low=(rng.randrange(25,29) if cos(a)>.58 else
                 rng.randrange(19,25) if cos(a)>.12 else rng.randrange(12,21))
            if cos(a)>.28:
                low=max(low, int(25+ease(.28,.92,cos(a))*(6 if actor!=3 else 4)+rng.random()*2))
            width=rng.uniform(.012,.036)
            sweep=rng.uniform(.14,.36)
            offset=rng.uniform(1,5)
            if actor in (1,5): offset+=4
            if actor==4: offset+=3
            if actor==2: offset+=2
            start=len(pts)
            for h in range(7):
                t=h/6
                l=low+(35-low)*t
                b=a+sin(a+.23)*sweep*(1-t)*(-1 if actor==1 else 1)+.10*sin(t*pi)
                for c in (-1,1):
                    theta=b+width*c*(.08+.91*sin((.12+.83*t)*pi))
                    pt=Vector(point(int(l),theta)).lerp(Vector(point(int(l)+1,theta)),l-int(l))
                    dis=Vector((pt.x,pt.y-19,pt.z+12)).normalized()
                    pt+=dis*(-1.3*(1-t)+offset*sin(t*pi)+.21*c)
                    pts.append(pt)
                    # Sample the original hair in the same atlas quadrant.
                    y0=origin+6
                    u=cx+(.68*spacing)*sin(a)+31*sin(theta*1.7+t)+c*6
                    patch.append((u,y0+42*(1-t)))
                if h:
                    idx=start+2*h
                    polys.append((idx-2,idx-1,idx+1,idx))
        # Fine locks descend at the temple and softly break the outline.
        # Each tuft wraps around the skull down to the anterior helix.
        for side in (-1,1):
            for j in range(10):
                a0=side*(1.09+j*.043+rng.uniform(-.027,.023))
                level=rng.uniform(14,22)+(0 if actor in (1,3,5) else 2)
                start=len(pts)
                for k in range(8):
                    t=k/7
                    idx=level+(31-level)*t
                    for c in (-1,1):
                        a=a0+side*.12*sin(t*pi)+c*(.001+.016*t)+.08*sin(t*4.6+j*.43)
                        pt=Vector(point(int(idx),a)).lerp(Vector(point(int(idx)+1,a)),idx%1.)
                        lift=Vector((pt.x,pt.y-21,pt.z+12)).normalized()
                        pt+=lift*(.29+1.94*t+3.21*sin(t*pi))
                        pts.append(pt)
                        patch.append((cx+side*(54+5*j)+c*3,origin+14+28*t))
                    if k:
                        i=start+2*k
                        polys.append((i-2,i-1,i+1,i))
        piece('Flyaway ribbons',pts,polys,patch,34)
