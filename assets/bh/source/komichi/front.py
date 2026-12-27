"""Komichi. Six shop fronts, in metres. View from negative Y, local pavement Z=0."""
from math import sin, cos, tau, pi
from pathlib import Path
from random import Random
from mathutils import Matrix
import os
import bpy

TITLES = ('PROPAGANDA','麺 屋　蛍','楓','花 日 和','音 景','喫 茶 店')
SIGNS = ('WHISKY    &    COCKTAILS', '自 家 製 麺', '珈 琲 と 菓 子', 'F L O W E R S', 'ONKEI   RECORDS', '自 家 焙 煎')
DYE = [(.15,.021,.019),(.38,.022,.008),(.023,.126,.103),(.49,.294,.218),(.009,.051,.098),(.139,.063,.029)]
NEON = [(1,.13,.024),(1,.54,.27),(1,.66,.32),(1,.57,.45),(.43,.88,1),(1,.68,.39)]


def pigment(key, color, rough=.42, metal=0, light=0, grain=0):
    m=bpy.data.materials.get('Komichi • '+key)
    if m:return m
    m=bpy.data.materials.new('Komichi • '+key)
    m.use_nodes=True
    g=m.node_tree
    p=g.nodes.get('Principled BSDF')
    p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    p.inputs['Base Color'].default_value=(*color,1)
    if light:
        p.inputs['Emission Color'].default_value=(*color,1)
        p.inputs['Emission Strength'].default_value=light
    if grain:
        n=g.nodes.new('ShaderNodeTexNoise')
        n.location=(-560,-60)
        n.inputs['Scale'].default_value=grain
        b=g.nodes.new('ShaderNodeBump')
        b.inputs['Strength'].default_value=.31
        b.inputs['Distance'].default_value=.004
        b.location=(-250,-60)
        g.links.new(n.outputs['Fac'],b.inputs['Height'])
        g.links.new(b.outputs[0],p.inputs['Normal'])
    return m


def joinery(assets):
    m=pigment('Lacquered sugi',(.115,.046,.023),.31)
    g=m.node_tree
    if g.nodes.get('Grain'):return m
    p=g.nodes.get('Principled BSDF')
    p.inputs['Coat Weight'].default_value=.18
    uv=g.nodes.new('ShaderNodeTexCoord')
    uv.location=(-1050,0)
    v=g.nodes.new('ShaderNodeVectorMath')
    v.operation='MULTIPLY'
    v.inputs[1].default_value=(1,1,.42)
    v.location=(-820,0)
    g.links.new(uv.outputs['Object'],v.inputs[0])
    im=g.nodes.new('ShaderNodeTexImage')
    im.name='Grain'
    im.location=(-580,0)
    im.projection='BOX'
    im.image=bpy.data.images.load(str(Path(assets)/'wood_table_diff_1k.jpg'),check_existing=True)
    g.links.new(v.outputs[0],im.inputs[0])
    c=g.nodes.new('ShaderNodeMixRGB')
    c.blend_type='MULTIPLY'
    c.inputs[0].default_value=1
    c.inputs[2].default_value=(.69,.55,.42,1)
    c.location=(-240,0)
    g.links.new(im.outputs[0],c.inputs[1])
    g.links.new(c.outputs[0],p.inputs['Base Color'])
    return m


def glazing():
    m=pigment('Rain on glass',(.048,.072,.089),.094)
    g=m.node_tree
    if not g.nodes.get('Through'):
        mix=g.nodes.new('ShaderNodeMixShader')
        mix.name='Through'
        mix.location=(320,50)
        trans=g.nodes.new('ShaderNodeBsdfTransparent')
        trans.location=(10,350)
        trans.inputs[0].default_value=(.92,.963,1,1)
        mix.inputs[0].default_value=.79
        spec=g.nodes.get('Principled BSDF')
        spec.inputs['Metallic'].default_value=.68
        spec.inputs['Coat Weight'].default_value=.5
        g.links.new(spec.outputs[0],mix.inputs[1])
        g.links.new(trans.outputs[0],mix.inputs[2])
        g.links.new(mix.outputs[0],g.nodes.get('Material Output').inputs[0])
    return m


def mark(text,m,x,y,z,width,height,spacing=1.02):
    # Convert the evaluated front to triangles. No font files travel in the .blend.
    f=bpy.data.curves.new('Shop face','FONT')
    f.align_x='CENTER'
    f.align_y='CENTER'
    f.resolution_u=4
    f.space_character=spacing
    f.body=text
    path=os.getenv('KOMICHI_FONT','C:/Windows/Fonts/YuGothB.ttc')
    if not text.isascii():
        font=bpy.data.fonts.get('Komichi local type')
        if not font:
            font=bpy.data.fonts.load(path)
            font.name='Komichi local type'
        f.font=font
    ob=bpy.data.objects.new('Lettering',f)
    bpy.context.collection.objects.link(ob)
    dg=bpy.context.evaluated_depsgraph_get()
    mesh=bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    bpy.data.objects.remove(ob,do_unlink=True)
    bpy.data.curves.remove(f)
    ob=bpy.data.objects.new(text,mesh)
    bpy.context.collection.objects.link(ob)
    mesh.materials.append(m)
    xx=[v.co.x for v in mesh.vertices]
    yy=[v.co.y for v in mesh.vertices]
    s=min(width/(max(xx)-min(xx)),height/(max(yy)-min(yy)))
    mesh.transform(Matrix.Translation((-(max(xx)+min(xx))/2,-(max(yy)+min(yy))/2,0)))
    ob.scale=(s,s,s)
    ob.rotation_euler.x=pi*.5
    ob.location=(x,y,z)


def build(i,assets):
    rng=Random(139+i)
    parts={}
    def add(m,v,f):
        verts,faces=parts.setdefault(m,([],[]))
        offset=len(verts)
        verts.extend(v)
        faces.extend(tuple(offset+n for n in face) for face in f)
    def box(m,x,y,z,w,d,h):
        add(m,[(x+dx*w,y+dy*d,z+dz*h) for dz in (-.5,.5) for dy in (-.5,.5) for dx in (-.5,.5)],
            [(0,2,3,1),(4,5,7,6),(0,1,5,4),(1,3,7,5),(3,2,6,7),(2,0,4,6)])
    def ring(m,x,y,z,r,h,n=12,top=None):
        add(m,[(x+rad*cos(tau*j/n),y+rad*sin(tau*j/n),zz) for rad,zz in ((r,z),(r if top is None else top,z+h)) for j in range(n)],
            [(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)]+[tuple(reversed(range(n))),tuple(range(n,n*2))])
    def flat(m,x,y,z,w,h):
        add(m,[(x-w/2,y,z-h/2),(x+w/2,y,z-h/2),(x+w/2,y,z+h/2),(x-w/2,y,z+h/2)],[(0,1,2,3)])
    def disc(m,x,y,z,r,inside=0):
        n=40
        add(m,[(x+a*cos(tau*j/n),y,z+a*sin(tau*j/n)) for a in (r,inside) for j in range(n)],
            [(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)])
    def milkglass(x,z):
        for j in range(10):
            a,b=(j-5)*pi/10,(j-4)*pi/10
            ring(glow,x,-.312,z+.129*sin(a),.128*cos(a),.129*(sin(b)-sin(a)),20,.128*cos(b))
        ring(gold,x,-.312,z+.113,.066,.032,20)
        ring(dark,x,-.312,z+.142,.012,.104,16)
        box(dark,x,-.192,z+.233,.026,.29,.032)

    wood=joinery(assets)
    cloth=pigment('Dyed linen '+str(i),DYE[i],.8,grain=380.)
    dark=pigment('Burnished iron',(.028,.026,.027),.34,.4)
    gold=pigment('Old brass',(.49,.246,.074),.24,.7)
    wall=pigment('Clay '+str(i),[(.112,.092,.08),(.248,.174,.095),(.21,.164,.125),(.4,.266,.179),(.074,.092,.112),(.216,.182,.148)][i],.73,grain=143.)
    tile=pigment('Slate',(.053,.068,.071),.33,.16,grain=184.)
    cream=pigment('Washi',(.84,.683,.422),.66)
    glow=pigment('Rice light',(1,.425,.135),light=3.65)
    sign=pigment('Fascia '+str(i),NEON[i],light=4.7)
    window=pigment('Window '+str(i),NEON[i],light=.42)
    glass=glazing()
    paint=pigment('Verdigris',(.102,.258,.162),.39,.14,grain=80)
    if i==3:wood=paint
    if i==4:wood=dark
    trim=dark if i in (0,4) else wood
    flame=pigment('Amber strip',(1,.319,.055),light=3.76)
    neon=pigment('Electric blue',(.094,.733,1),light=5.8)
    carmine=pigment('Vermilion vinyl',(.922,.052,.028),light=.46)
    lacquer=pigment('Piano black',(.007,.009,.014),.125,.36)
    if i==0:wood=lacquer
    # Interior, entry well, stained timber threshold.
    box(tile,0,1.1,.04,4.62,2.88,.08)
    box(wood,0,1.25,2.36,4.62,2.7,.1)
    box(wall,0,2.55,1.21,4.62,.12,2.4)
    box(window,0,2.45,1.55,3.8,.05,1.39)
    for k in range(20):box(wood,-1.9+.2*k,2.412,1.56,.027,.035,1.42)
    if i==0:
        for z in (1.13,1.51,1.89):
            box(gold,0,2.195,z,3.8,.26,.044)
            box(flame,0,2.04,z+.018,3.73,.014,.017)
            for k in range(19):
                a=(k-9)*.181
                ring(lacquer,a,2.161,z+.025,.053,.18)
                ring(gold,a,2.161,z+.07,.054,.08)
                ring(lacquer,a,2.161,z+.201,.053,.09,top=.013)
    box(wood,0,1.91,.54,3.81,.61,.92)
    box(gold,0,1.61,.91,3.8,.025,.02)
    box(wood,0,1.9,1.04,3.93,.74,.075)
    for x in (-1.45,0,1.45):
        ring(dark,x,1.3,1.96,.008,.38)
        ring(dark,x,1.3,1.9,.184,.12,20,.054)
        ring(glow,x,1.3,1.858,.09,.04,20)
    # Recessed sliding door with a narrow edge of open air.
    for x in (-.52,.46):
        flat(glass,x,.177,1.27,.68,1.68)
        box(wood,x,.17,.29,.69,.067,.41)
        for k in ([0,4] if i in (0,3,4) else range(5)):box(wood,x,.135,.52+.405*k,.71,.041,.036)
        for n in ([0,2] if i in (0,3,4) else range(3)):box(wood,x+(n-1)*.321,.14,1.15,.048,.066,2.19)
        if i in (2,5):
            disc(gold,x,.087,1.355,.252,.225)
            disc(window,x,.084,1.355,.225)
            disc(cream,x,.081,1.355,.175,.171)
            mark(('珈','琲')[int(x>0)],wood,x,.075,1.355,.169,.169)
        if i==0:
            for k in range(3):
                disc(gold,x,.084,1.31,.245-.028*k,.237-.028*k)
            mark(('B','H')[int(x>0)],sign,x,.079,1.31,.123,.123)
        box(gold,x+(.24 if x<0 else -.24),.076,1.085,.024,.035,.31)
    for x in (-2.23,-.83,.83,2.23):
        box(wood,x,.02,1.2,.154,.187,2.4)
        box(tile,x,.012,.162,.179,.213,.313)
    for side in (-1,1):
        box(wall,2.27*side,1.32,1.19,.102,2.61,2.4)
        x=side*1.53
        flat(glass,x,.032,1.39,1.26,1.545)
        flat(glass,x,.064,1.39,1.26,1.545)
        box(wood,x,.08,.36,1.33,.15,.61)
        for j in range(12):box(wood,x-.61+.11*j,-.015,.37,.056,.055,.56)
        for z in (.67,2.17):
            box(wood,x,-.016,z,1.37,.194,.073)
        if i in (0,1,5):
            for j in range(3):box(wood,x+(j-1)*.41,-.016,1.43,.032,.06,1.49)
            box(wood,x,-.027,1.91,1.32,.067,.04)
            for j in range(9):box(dark,x+(j-4)*.139,-.043,2.035,.013,.028,.213)
        if i==2:
            for j in range(13):
                box(wood,x+(j-6)*.097,-.039,1.191,.019,.051,1.041)
            box(gold,x,-.057,1.732,1.247,.037,.036)
            for j in range(7):
                disc(cloth,x+(j-3)*.17,-.041,1.917,.077)
                disc(gold,x+(j-3)*.17,-.046,1.917,.066,.059)
        if i in (0,4):
            for z in (.721,2.125):
                box(flame if i==0 else neon,x,-.021,z,1.212,.017,.013)
        if i==5:
            box(glow,x,-.04,2.032,1.181,.037,.12)
            for j in range(9):box(wood,x+(j-4)*.134,-.069,2.033,.026,.031,.173)
        for row in range(3):
            z=.72+row*.413
            box(trim,x,.392,z,1.28,.435,.032)
            box(glow,x,.227,z-.019,1.19,.019,.009)
            if i==0:
                box(flame,x,.21,z+.048,1.21,.028,.024)
                box(window,x,.536,z+.204,1.207,.075,.335)
            if i in (2,3,5):box(glow,x,.537,z+.362,1.18,.043,.039)
            for k in range(9):
                a=x+(k-4)*.129
                y=.31+rng.random()*.113
                h=rng.uniform(.098,.19)
                mat=rng.choice([dark,gold,cloth,cream])
                if i==1 and (row<2 or side>0):
                    if k%2:continue
                    for j in range(2+(k+row)%3):
                        top=z+.016+j*.055
                        ring(cream,a,y,top,.048,.021)
                        ring(dark if side<0 else cream,a,y,top+.021,.055,.086,top=.105)
                        ring(cloth,a,y,top+.102,.105,.006)
                        ring(cream,a,y,top+.11,.108,.008)
                elif i in (0,1):
                    ring(mat,a,y,z+.016,.041,h)
                    ring(mat,a,y,z+.016+h,.041,.038,top=.015)
                    ring(mat,a,y,z+.054+h,.015,.069)
                    ring(cream,a,y,z+.05,.0412,.074)
                    ring(gold,a,y,z+.115+h,.016,.018)
                elif i==4:
                    if k%3==0:
                        color=(carmine,cream,paint,gold,cloth,window)[(k+row*2+side)%6]
                        box(color,a+.118,y,z+.181,.319,.048,.324)
                        disc(lacquer,a+.118,y-.026,z+.149,.117)
                        disc(gold,a+.118,y-.029,z+.149,.083,.081)
                        disc(carmine if k==3 else cream,a+.118,y-.032,z+.149,.044)
                        box(lacquer,a+.118,y-.025,z+.304,.25,.006,.024)
                elif i==3:
                    ring(mat,a,y,z+.018,.035,.11,top=.052)
                    for q in range(3):
                        ring(wood,a+.024*(q-1),y,z+.123,.003,h)
                        ring(rng.choice((cloth,cream)),a+.024*(q-1),y,z+.122+h,.016,.044,top=.037)
                elif i==5 and side<0 and row!=1:
                    ring(wood,a,y,z+.016,.052,.203)
                    ring(cream,a,y,z+.066,.053,.076)
                    ring(gold,a,y,z+.220,.056,.017)
                else:
                    for q in range(2+(k%2)):
                        ring(mat,a,y,z+.018+q*.067,.032,.081,top=.052)
                        ring(gold,a,y,z+.091+q*.067,.053,.006)
        if i in (1,5) and side>0:
            for k,word in enumerate(('醤油','塩','味噌') if i==1 else ('珈琲','紅茶','軽食')):
                xx=1.114+k*.415
                flat(cream,xx,-.059,1.634,.152,.429)
                for j,letter in enumerate(word):mark(letter,dark,xx,-.063,1.768-.106*j,.083,.086)
                flat(cloth,xx+.024,-.065,1.464,.038,.038)
    # Draped woven noren. A small crown seam and weighted double hem.
    box(wood,0,-.059,2.24,4.52,.23,.166)
    box(gold,0,-.245,2.188,1.987,.027,.027)
    panels=4 if i in (0,1,5) else 3
    for j in range(0 if i in (0,3,4) else panels):
        centre=((j+.5)/panels-.5)*1.79
        width=1.79/panels-.015
        length=[.398,.592,.438,.364,.396,.47][i]+rng.uniform(-.021,.021)
        def clothpoint(u,v):
            x=centre+(u-.5)*width+.027*v*v*sin(j*2.7+.6)
            y=-.25-.044*v*v-.035*sin(u*12+j+.32*v)*(.64+.46*v)-.015*sin(u*24+j)*v
            z=2.173-v*length+.015*sin(j+u*5)*v*v+.007*sin(j+13*u)*v
            return (x,y,z)
        # Sewn roundels follow the drape, including the shadow between folds.
        def dye(angle,radius):
            x,y,z=clothpoint(.5+radius*cos(angle)/width,.55+radius*sin(angle)/length)
            return x,y-.004,z
        if panels==3 and j==1 or panels==4 and j in (1,2):
            for radius,edge in ((.09,.009),(.066,.003)):
                for k in range(64):
                    a,b=tau*k/64,tau*(k+1)/64
                    add(cream,[dye(a,radius),dye(b,radius),dye(b,radius+edge),dye(a,radius+edge)],[(0,1,2,3)])
            for k in range(8):
                a=k*tau/8
                add(cream,[dye(a,.007),dye(a-.28,.028),dye(a,.056),dye(a+.28,.028)],[(0,1,2,3)])
        rows=[0,.03,.096,.2,.39,.61,.8,.938,.953,.972,1]
        for k in range(len(rows)-1):
            a,b=rows[k:k+2]
            for n in range(24):
                u=n/24
                v=(n+1)/24
                m=cream if k==7 else cloth
                add(m,[clothpoint(u,b),clothpoint(v,b),clothpoint(v,a),clothpoint(u,a)],[(0,1,2,3)])
        for k in range(3):box(cloth,centre+(.33*k-.33)*width,-.248,2.194,.047,.049,.097)
    # Roof and canopy. Distinct stacked courses of glazed kawara or a striped valance.
    box(dark,0,-.235,2.56,4.595,.487,.511)
    box(wood,0,-.49,2.56,4.48,.06,.47)
    box(dark if i!=3 else cloth,0,-.524,2.554,3.98,.026,.41)
    for z in (2.365,2.747):
        box(gold,0,-.541,z,3.925,.009,.009)
    for x in (-1.953,1.953):
        box(gold,x,-.541,2.556,.009,.009,.39)
        for z in (2.413,2.703):
            box(gold,x*.968,-.543,z,.019,.012,.019)
    mark(TITLES[i],sign,0,-.55,2.609,3.24,.191 if i==0 else .22,1.2)
    mark(SIGNS[i],glow,0,-.55,2.427,2.02,.051,1.23)
    for side in (-1,1):
        if i==4:
            disc(lacquer,side*1.399,-.562,2.563,.175)
            disc(neon,side*1.399,-.565,2.563,.143,.134)
            disc(carmine,side*1.399,-.566,2.563,.049)
            box(neon,side*.901,-.553,2.56,.44,.012,.017)
            box(neon,side*.901,-.553,2.514,.44,.011,.006)
        if i in (2,5):
            milkglass(side*.91,1.962)
        if i==3:
            milkglass(side*.896,1.843)
    if i==3:
        for k in range(17):
            x=(k-8)*.262
            mat=cream if k%2==0 else paint
            # Canvas projects below the fascia, finishing in individual scallops.
            for j in range(16):
                a,b=j/16,(j+1)/16
                p,q=x+.262*(a-.5),x+.262*(b-.5)
                add(mat,[(p,-.108,2.316),(p,-.828,2.124),(q,-.828,2.124),(q,-.108,2.316),
                    (p,-.828,2.045-.068*sin(pi*a)),(q,-.828,2.045-.068*sin(pi*b))],
                    [(0,1,2,3),(1,4,5,2)])
    if i==0:
        for j in range(20):
            box(gold,-.951+.1*j,-.179,2.131,.013,.081,.166)
        box(flame,0,-.149,2.14,1.98,.031,.138)
        box(gold,0,-.192,2.036,2.093,.079,.031)
    if i==4:
        for side in (-1,1):
            box(neon,side*.836,-.102,1.218,.014,.03,1.98)
        box(neon,0,-.127,2.199,1.696,.023,.012)
        disc(carmine,0,-.163,1.832,.214,.194)
        mark('OPEN',neon,0,-.169,1.832,.292,.106)
    for x in (-1.78,-.609,.609,1.78):
        ring(dark,x,-.36,2.259,.069,.061,16)
        ring(glow,x,-.36,2.252,.059,.009,16)
    box(wood,0,-.349,2.84,4.61,.841,.12)
    if i in (1,5,0):
        for j in range(24):
            x=(j-11.5)*.191
            for k in range(4):
                y=-.796+k*.212
                z=2.914+k*.072
                box(tile,x,y,z,.19,.228,.042)
                box(tile,x-.092,y,z+.022,.044,.232,.053)
        box(dark,0,-.882,2.855,4.623,.077,.079)
    else:
        for j in range(23):
            x=(j-11)*.199
            fabric=cream if (j%2==0 and i==3) else cloth
            verts=[(x+dx,y,z) for y,z in ((-.27,3.22),(-.83,2.9),(-.83,2.789)) for dx in (-.0995,.0995)]
            add(fabric,verts,[(0,2,3,1),(2,4,5,3)])
            box(gold,x,-.831,2.811,.2,.005,.009)
    # Upper facade: projecting sill, curtain and slatted balcony.
    box(wall,0,1.29,4.888,4.64,2.56,3.826)
    for z in (3.17,5.08,6.64):box(wood,0,-.066,z,4.645,.193,.139)
    for x in (-2.21,0,2.21):box(wood,x,-.028,4.952,.131,.121,3.61)
    for j in range(2):
        z=4.09+j*1.76
        for signside in (-1,1):
            x=1.061*signside
            box(wood,x,-.02,z,1.785,.086,1.399)
            box(rng.choice((window,dark,wall)),x,-.069,z,1.657,.043,1.265)
            for k in range(15):
                a=x+(k-7)*.115
                box(wood,a,-.11,z,.027 if i!=1 else .043,.052,1.344)
            for h in range(3):box(wood,x,-.133,z+(h-1)*.52,1.71,.045,.047)
            flat(glass,x,-.151,z,1.734,1.364)
            box(tile,x,-.243,z-.716,1.918,.557,.092)
            for k in range(15):
                box(dark,x+(k-7)*.127,-.483,z-.398,.018,.02,.564)
            box(dark,x,-.483,z-.108,1.838,.05,.046)
    for x in (-2.073,2.055):
        ring(tile,x,-.214,2.921,.045,3.772)
        for j in range(5):ring(dark,x,-.214,3.1+j*.82,.053,.041)
    box(dark,0,-.161,6.728,4.646,.79,.089)
    box(gold,0,-.538,6.703,4.641,.041,.018)

    for mat,(vs,fs) in parts.items():
        name=f'{TITLES[i]} / {mat.name}'
        mesh=bpy.data.meshes.new(name)
        mesh.from_pydata(vs,[],fs)
        mesh.update()
        mesh.materials.append(mat)
        ob=bpy.data.objects.new(name,mesh)
        bpy.context.collection.objects.link(ob)
        if mat in (wood,tile,gold,dark):
            bv=ob.modifiers.new('Worn edges','BEVEL')
            bv.width=.003 if mat==wood else .0012
            bv.segments=2
            bv.harden_normals=True
            bv.use_clamp_overlap=False
