"""Small rain gardens beside each shop. Local streetward Y is negative."""
from math import sin,cos,pi,exp
from random import Random
from mathutils import Vector as V
from goods import Model,finish


def glaze(n,tint):
    m=finish('Seto stoneware '+str(n),tint,.29)
    g=m.node_tree
    if g.nodes.get('Mineral flecks'):return m
    bs=g.nodes.get('Principled BSDF')
    bs.inputs['Coat Weight'].default_value=.31
    bs.inputs['Coat Roughness'].default_value=.21
    uv=g.nodes.new('ShaderNodeTexCoord')
    uv.location=(-1050,0)
    tex=g.nodes.new('ShaderNodeTexNoise')
    tex.name='Mineral flecks'
    tex.location=(-830,0)
    tex.inputs['Scale'].default_value=38.
    tex.inputs['Detail'].default_value=3.1
    ramp=g.nodes.new('ShaderNodeValToRGB')
    ramp.location=(-500,0)
    for k,c in enumerate((tuple(v*.41 for v in tint),tuple(v*1.35 for v in tint))):
        ramp.color_ramp.elements[k].color=(*c,1)
        ramp.color_ramp.elements[k].position=.3+.36*k
    ramp.color_ramp.elements.new(.719).color=(.42,.27,.12,1)
    g.links.new(uv.outputs['Object'],tex.inputs['Vector'])
    g.links.new(tex.outputs['Fac'],ramp.inputs[0])
    g.links.new(ramp.outputs[0],bs.inputs['Base Color'])
    return m


def build(i,assets):
    m=Model()
    r=Random(170+i*21)
    bark=finish('Old maple',(.115,.049,.015),.55,wood=True)
    fibre=finish('Wet cane',(.225,.179,.048),.325)
    moss=finish('Forest floor',(.032,.045,.009),.624)
    clay=finish('Unfired red',(.294,.107,.041),.704)
    buds=finish('Berry',(.662,.046,.006),.26)
    pottery=[glaze(q,c) for q,c in enumerate(((.048,.078,.073),(.518,.384,.243),(.129,.247,.199)))]
    hues=[(.017,.068,.018),(.057,.161,.026),(.025,.107,.043),(.122,.251,.041),(.172,.264,.063)]
    if i in (0,2):hues+=[(.549,.048,.009),(.376,.016,.006),(.837,.179,.032)]
    leaves=[]
    for k,tint in enumerate(hues):
        leaf=finish('Koyo '+str(k),tint,.30)
        bs=leaf.node_tree.nodes.get('Principled BSDF')
        bs.inputs['Coat Weight'].default_value=.19
        bs.inputs['Coat Roughness'].default_value=.165
        leaves.append(leaf)

    def pot(x,a,h,which):
        y=-.466
        shape=[(.0,.691),(.024,.733),(.065,.727),(.087,.686),
               (.113,.77),(.17,.821),(.752,.978),(.869,.981),(.89,.926),
               (.92,1),(.98,1),(.997,.956),(.995,.885),(.818,.858)]
        m.turn(pottery[(i+which)%3],x,y,0,[(h*v,a*t) for v,t in shape],36)
        m.turn(clay,x,y,0,[(.065*h,.735*a),(.093*h,.735*a)],32)
        m.turn(moss,x,y,0,[(.845*h,.893*a),(.91*h,.364*a),(.89*h,.001)],26)
        for k in range(13):
            b=k*2.39
            w=r.uniform(.35,.76)*a
            z=(.955-.13*w/a)*h
            m.turn(r.choice((moss,clay)),x+w*sin(b),y+w*cos(b),z-.011,
                   [(.0,.012),(.011,.013),(.016,.006),(.017,.001)],6)
        return V((x,y,.879*h))

    # Each folded blade has a raised midrib, a swept tip and a two-sided
    # silhouette. Clover and palm lobes share the same branching direction.
    def blade(start,angle,length,width,pitch,mat,curl=.5):
        d=V((cos(angle),sin(angle),pitch))
        tangent=V((-d.y,d.x,r.uniform(-.45,.45)))
        lift=V((0,0,1))
        verts=[]
        for t in (0,.28,.61,.86,1):
            w=width*(.016+sin(pi*t)**.86)
            line=start+d*(length*t)+lift*(length*(.19*sin(t*pi)-curl*t*t))
            for j in (-1,0,1):
                verts.append(line+tangent*w*j-lift*abs(j)*w*.37)
        m.add(mat,verts,[(j,j+3,j+4,j+1) for j in range(12) if j%3!=2])

    def bush(base,h,kind):
        bamboo=kind=='bamboo'
        maple=kind=='maple'
        stem=fibre if bamboo else bark
        for j in range(7 if bamboo else 3):
            a=j*2.4+i
            foot=base+V((.042*sin(a),.045*cos(a),0))
            top=base+V((.091*sin(a),.062*cos(a),h*(1-.088*j)))
            m.rod(stem,foot,top,.0085 if bamboo else .013,8)
            for k in range(1,8):
                pt=foot.lerp(top,k/8)
                q=a+k*2.39+r.uniform(-.3,.3)
                if bamboo:
                    m.rod(moss,pt,pt+V((0,0,.006)),.009,8)
                    if k<=2:continue
                delta=.082 if bamboo else .125
                end=pt+V((delta*cos(q),delta*.5*sin(q),r.uniform(.035,.117)))
                m.rod(stem,pt,end,.0036)
                for l in range(4):
                    v=q+(-1 if l%2 else 1)*r.uniform(.45,1.27)
                    tip=pt.lerp(end,.53+l*.14)
                    mat=r.choice(leaves[5:] if maple else leaves[:5])
                    if maple or kind=='palm':
                        scale=r.uniform(.053,.081) if maple else r.uniform(.08,.106)
                        for b in (-2,-1,0,1,2):
                            blade(tip,v+.532*b,scale*(1-abs(b)*.13),
                                  scale*(.184 if maple else .26),.45-.122*abs(b),mat,.27)
                    else:
                        blade(tip,v,r.uniform(.066,.118),r.uniform(.007,.013),r.uniform(.21,.76),mat,.37)

    def vine(base,h):
        for d in (-1,1):
            m.rod(fibre,base+V((d*.066,0,0)),base+V((d*.141,.039,h)),.005)
        for j in range(1,9):
            pt=base+V((0,.004*j,h*j/9))
            delta=V((.08+j*.0084,0,0))
            m.rod(bark,pt-delta,pt+delta,.004)
        for k in range(4):
            prev=base
            for j in range(13):
                angle=j*1.24+k*1.55
                nextpt=base+V((.096*sin(angle),.056*cos(angle),h*(.067*j+.06)))
                m.rod(moss,prev,nextpt,.0028)
                prev=nextpt
                for d in (-1,1):
                    blade(prev,angle+d,.093,.039,.47,r.choice(leaves[:4]),.627)
                if j%4==1:
                    for b in (0,1,2):
                        pt=prev+V((.015*cos(b*2),-.034,.016*sin(b*2)))
                        m.rod(moss,prev,pt,.0017)
                        m.turn(buds,*pt,[(0,.001),(.004,.009),(.013,.009),(.018,.001)],7)

    kind=('maple','bamboo','maple','vine','palm','bamboo')[i]
    tall=-1.795 if i%2==0 else -1.265
    x2=-1.263 if i%2==0 else -1.796
    start=pot(tall,.14,.344,0)
    if kind=='vine':vine(start,1.111)
    else:bush(start,1.045 if kind!='palm' else .871,kind)
    if i in (1,4):vine(pot(x2,.122,.242,1),.681)
    else:bush(pot(x2,.122,.256,1),.516,'palm' if i!=2 else 'bamboo')
    base=pot(-1.527,.09,.171,2)
    for j in range(55):
        blade(base,j*2.4,r.uniform(.042,.122),.014,r.uniform(1.33,2.1),r.choice(leaves[:5]),.74)
    # Bend the tips back in from the street edge without a flat clipping plane.
    for (mat,_),(verts,faces) in m.parts.items():
        if mat not in leaves:continue
        for k,(x,y,z) in enumerate(verts):
            if y < -.567:
                verts[k]=(x,-.61+.043*exp((y+.567)/.043),z)
    m.mill(10+i)
