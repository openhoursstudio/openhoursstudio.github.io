"""Tokyo sidewalk still lifes. All geometry is in metres, +Z up and -Y streetward."""
from math import pi, tau, sin, cos, sqrt
from random import Random
from pathlib import Path
import bpy
from mathutils import Vector as V


def finish(label, col, rough=.42, metal=0, glow=0, wood=False):
    key = "Ko / curb / " + label
    mat = bpy.data.materials.get(key)
    if mat:
        return mat
    mat = bpy.data.materials.new(key)
    mat.use_nodes = True
    nt = mat.node_tree
    bs = nt.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value = (*col, 1)
    bs.inputs["Roughness"].default_value = rough
    bs.inputs["Metallic"].default_value = metal
    if glow:
        bs.inputs["Emission Color"].default_value = (*col, 1)
        bs.inputs["Emission Strength"].default_value = glow
    if wood:
        tex = nt.nodes.new("ShaderNodeTexCoord")
        warp = nt.nodes.new("ShaderNodeVectorMath")
        warp.operation = 'MULTIPLY'
        warp.inputs[1].default_value = (59, 59, 4)
        knots = nt.nodes.new("ShaderNodeTexNoise")
        knots.inputs['Scale'].default_value = 1
        knots.inputs['Detail'].default_value = 2.8
        knots.inputs['Distortion'].default_value = .64
        ramp = nt.nodes.new('ShaderNodeValToRGB')
        for el, stop, k in zip(ramp.color_ramp.elements, (.29,.68), (.3,1.3)):
            el.position = stop
            el.color = (*[v*k for v in col],1)
        nt.links.new(tex.outputs['Object'],warp.inputs[0])
        nt.links.new(warp.outputs[0],knots.inputs[0])
        nt.links.new(knots.outputs['Fac'],ramp.inputs[0])
        nt.links.new(ramp.outputs[0],bs.inputs['Base Color'])
        bump=nt.nodes.new("ShaderNodeBump")
        bump.inputs['Distance'].default_value=.0007
        bump.inputs['Strength'].default_value=.32
        nt.links.new(knots.outputs['Fac'],bump.inputs['Height'])
        nt.links.new(bump.outputs[0],bs.inputs['Normal'])
    return mat


class Model:
    def __init__(self):
        self.parts = {}

    def add(self, mat, pts, faces, kind="turned"):
        vs, fs = self.parts.setdefault((mat,kind), ([],[]))
        offset = len(vs)
        vs.extend(pts)
        fs.extend(tuple(offset+i for i in f) for f in faces)

    def mill(self, index):
        for (mat,kind),(v,f) in self.parts.items():
            name="Street %d / %s / %s"%(index,kind,mat.name.split('/')[-1].strip())
            m=bpy.data.meshes.new(name)
            m.from_pydata(v,[],f)
            m.materials.append(mat)
            if kind=='turned':
                m.polygons.foreach_set('use_smooth',[True]*len(f))
            m.update()
            ob=bpy.data.objects.new(name,m)
            bpy.context.scene.collection.objects.link(ob)
            if kind=="joinery":
                b=ob.modifiers.new("Light catching edge","BEVEL")
                b.width=.002
                b.segments=2
                b.harden_normals=True

    def box(self, mat,x,y,z,w,d,h,angle=0):
        c,s=cos(angle),sin(angle)
        self.add(mat,[(x+i*w*.5,y+(j*d*c-k*h*s)*.5,z+(k*h*c+j*d*s)*.5)
            for k in (-1,1) for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))],
            [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],"joinery")

    def turn(self,mat,x,y,z,rings,n=24):
        pts=[(x+r*cos(a*tau/n),y+r*sin(a*tau/n),z+h) for h,r in rings for a in range(n)]
        faces=[(q+a,q+b,q+b+n,q+a+n) for q in range(0,len(pts)-n,n)
               for a in range(n) for b in [(a+1)%n]]
        self.add(mat,pts,faces)

    def rod(self,mat,p,q,r,n=6):
        p,q=V(p),V(q)
        d=(q-p).normalized()
        a=d.orthogonal().normalized()*r
        b=d.cross(a)
        ring=[a*cos(j*tau/n)+b*sin(j*tau/n) for j in range(n)]
        self.add(mat,[e+u for e in (p,q) for u in ring],
                 [(k,(k+1)%n,(k+1)%n+n,k+n) for k in range(n)])
        # Split the caps from the shaft so the disc normals remain planar.
        self.add(mat,[q+u for u in ring],[tuple(range(n))])
        self.add(mat,[p+u for u in ring],[tuple(reversed(range(n)))])

    def sign(self, mat,x,y,z,words,w,h):
        # Flatten the glyph outlines into the sign mesh so packed files have no
        # dependency on a local font installation.
        font=bpy.data.fonts.get("Yu Gothic Bold")
        if not font:
            path=next((str(p) for p in (Path("C:/Windows/Fonts/YuGothB.ttc"),
                Path("/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc")) if p.exists()),None)
            if path:
                font=bpy.data.fonts.load(path,check_existing=True)
        curve=bpy.data.curves.new('Typeface','FONT')
        curve.body=words
        curve.resolution_u=3
        if font:curve.font=font
        obj=bpy.data.objects.new('Lettering',curve)
        mesh=obj.to_mesh()
        if mesh and mesh.vertices:
            points=[(v.co.x,v.co.y) for v in mesh.vertices]
            xs,ys=zip(*points)
            cx,cy=(max(xs)+min(xs))*.5,(max(ys)+min(ys))*.5
            scale=min(w/(max(xs)-min(xs)),h/(max(ys)-min(ys)))
            self.add(mat,[(x+(a-cx)*scale,y,z+(b-cy)*scale) for a,b in points],
                [tuple(p.vertices) for p in mesh.polygons],"type")
        obj.to_mesh_clear()
        bpy.data.objects.remove(obj)
        bpy.data.curves.remove(curve)


def build(i,assets):
    m=Model()
    box,turn,rod,sign=m.box,m.turn,m.rod,m.sign
    rng=Random(423+i)
    timber=finish('Rain on oak',(.245,.085,.023),.32,wood=True)
    pine=finish('Lighter stave',(.385,.167,.046),.39,wood=True)
    iron=finish('Black oxide',(.036,.042,.044),.32,.56)
    black=finish('Ink',(.014,.019,.016),.48)
    gold=finish('Brass',(.69,.352,.098),.26,.81)
    silver=finish('Worn zinc',(.39,.4,.39),.34,.83)
    ivory=finish('Washi',(.94,.766,.47),.59,glow=.22)
    red=finish('Lacquer',(.54,.032,.011),.26)
    tea=finish('Amber',(.082,.024,.004),.119,.28)
    green=finish('Bottle',(.009,.051,.035),.095,.24)
    leaves=[finish('Leaf '+str(k),c,.32) for k,c in enumerate(
        ((.028,.137,.037),(.102,.25,.042),(.009,.062,.032),(.061,.199,.085)))]
    warm=finish('Lamp paper',(1.,.55,.222),.4,glow=3.0)
    def bottle(x,y,z,s,l):
        turn(tea if l%3 else green,x,y,z,[(s*h,s*r) for h,r in (
            (0,.032),(.005,.037),(.013,.038),(.18,.038),(.193,.035),
            (.207,.026),(.22,.017),(.265,.014),(.271,.017),(.277,.017),(.278,.001))],18)
        for h,r,t,mat in ((.047,.0385,.104,ivory if l%3 else red),
                    (.142,.0388,.006,red if l%3 else gold),(.244,.016,.018,ivory),(.269,.018,.012,gold)):
            turn(mat,x,y,z+h*s,[(0,r*s),(t*s,r*s),(t*s,(.001 if h>.26 else .95*r*s))],18)
        if l>=0:
            box(black,x,y-.0388*s,z+.096*s,.013*s,.001,.038*s)
    def board(x,large,small,lines):
        # Folding oak sign with brass fasteners and offset foot on the back.
        for dx in (-.257,.257):
            box(timber,x+dx,-.666,.55,.049,.048,1.1)
            box(pine,x+dx,-.49,.549,.04,.035,1.127,.263)
            for z in (.19,1.036):
                rod(gold,(x+dx,-.688,z),(x+dx,-.697,z),.009,10)
        box(black,x,-.655,.61,.485,.035,.845)
        for z in (.177,1.05):
            box(pine,x,-.666,z,.49,.048,.045)
        sign(ivory,x,-.675,.9,large,.402,.116)
        sign(warm,x,-.675,.785,small,.36,.048)
        for z in (.716,.291):
            box(ivory,x,-.675,z,.38,.002,.003)
        for k,line in enumerate(lines):
            sign(ivory,x,-.675,.616-.108*k,line,.35,.052)
        box(timber,x,-.712,.198,.535,.045,.02)
        rod(ivory,(x+.137,-.716,.214),(x+.19,-.716,.214),.005)
    def garden(x,y,z,h,flowers=False):
        radius=.143 if flowers else .159
        turn(silver if flowers else timber,x,y,z,[(0,.108),(.006,.116),(.369,radius),(.375,radius+.005),
            (.382,radius+.005),(.382,radius-.003),(.374,radius-.003),(.335,radius-.009),(.332,0)])
        for k in range(21 if flowers else 44):
            a=k*2.399
            width=.033+rng.random()*.133
            stem=V((x,y,z+.321))
            end=V((x+width*cos(a),y+width*sin(a),z+h*(1-width*1.98)*rng.uniform(.79,1.03)))
            rod(leaves[2],stem,end,.0029)
            for j in range(3):
                tip=stem.lerp(end,(.48,.61,.77)[j])
                b=a+(j-1)*1.23
                along=V((cos(b),sin(b),.47))
                side=V((-sin(b),cos(b),0))
                verts=[]
                for l in range(6):
                    f=l/5
                    for r in (-1,0,1):
                        verts.append(tip+along*(.106*f)+side*(.033*sin(pi*f)*r)+V((0,0,.048*sin(pi*f)-.015*abs(r)*sin(pi*f))))
                m.add(rng.choice(leaves),verts,[(v,v+3,v+4,v+1) for v in range(15) if v%3!=2])
            if not flowers:continue
            axis=V((cos(a),sin(a),rng.uniform(.3,1.6))).normalized()
            l=axis.orthogonal().normalized()
            w=axis.cross(l)
            mat=rng.choice(flowers)
            for k2 in range(15):
                f=k2/15
                angle=k2*2.399
                t=l*cos(angle)+w*sin(angle)
                side=axis.cross(t)
                base=end-axis*.018
                out=t*(.049-.034*f)+axis*(.02+.027*f)
                m.add(mat,[base+out*d+side*(.018*r*(sin(pi*d*.75)+.04))+axis*(.019*d*d-.008*r*r*d)
                    for d in (0,.48,.86,1.) for r in (-1,0,1)],[(v,v+3,v+4,v+1) for v in range(9) if v%3!=2])
            rod(warm,end+axis*.018,end+axis*.03,.005,7)
    if i==0:
        # Twenty individually cut staves, dark hoops, bung and a lacquered lid.
        x,y=1.169,-.55
        profile=[(.0,.178),(.095,.191),(.225,.208),(.366,.217),(.51,.21),(.665,.192),(.773,.181)]
        for k in range(20):
            verts=[(x+r*cos(a),y+r*sin(a),h) for h,r in profile for a in ((k+.012)*tau/20,(k+.988)*tau/20)]
            m.add(pine if k%4==0 else timber,verts,[(j,j+1,j+3,j+2) for j in range(0,12,2)],'oak')
        turn(black,x,y,0,[(h,r-.004) for h,r in profile],32)
        for h,r in profile:
            turn(iron,x,y,h,[(0,r+.001),(.002,r+.004),(.027,r+.006),(.029,r+.004),(.029,r-.006)],40)
            for k in range(5):
                a=(k+.5)*pi/5
                d=V((cos(a),-sin(a),0))
                pt=V((x,y,h+.015))
                rod(silver,pt+d*(r+.004),pt+d*(r+.008),.004,8)
        turn(timber,x,y,0,[(.775,.20),(.777,.214),(.81,.214),(.814,.204),(.814,.001)],44)
        turn(gold,x,y,.783,[(0,.215),(.008,.215)],44)
        for k in range(6):
            a=k*tau/6
            bottle(x+.115*cos(a),y+.115*sin(a),.815,rng.uniform(.83,1.27),k)
        bottle(x,y,.815,1.38,4)
        board(1.768,"洋酒","WHISKY BAR",["ハイボール","水割り","ロック"])
    elif i==1:
        board(1.183,"お品書き","本日のおすすめ",["醤油らーめん","ねぎ味噌","半熟味玉"])
        for x in (1.6,1.967):
            box(timber,x,-.538,.049,.043,.363,.098)
        for k in range(5):
            box(pine,1.785,-.673+.068*k,.111,.522,.062,.026)
        for k in range(3):
            x=1.786+(.01 if k==1 else 0)
            z=.124+.31*k
            mat=red if k!=1 else finish('Crate yellow',(.81,.363,.018),.329)
            box(mat,x,-.538,z+.02,.508,.364,.04)
            for r in (-1,1):
                for edge in (-1,1):
                    box(mat,x+.246*r,-.538+.17*edge,z+.156,.028,.031,.31)
                box(mat,x+.247*r,-.538,z+.119,.027,.342,.195)
                y=-.538+r*.17
                for off in (.055,.105,.153,.207,.288):
                    box(mat,x,y,z+off,.516,.024,.024)
                for j in range(7):
                    box(mat,x+(j-3)*.075,y,z+.131,.007,.026,.173)
                for j in (-1,1):
                    box(mat,x+j*.148,y,z+.25,.173,.028,.097)
            box(mat,x,-.724,z+.138,.361,.009,.125)
            sign(ivory,x,-.729,z+.136,"生ビール",.269,.067)
            for j in range(5):
                for n in range(3):
                    bottle(x+(j-2)*.089,-.538+(n-1)*.095,z+.037,1.16 if k==2 else .997,-(j+n+1))
    elif i==2:
        board(1.195,"珈琲","自家焙煎",["深煎りブレンド","カフェラテ","抹茶と小豆"])
        x,y=1.776,-.556
        for a in (-1,1):
            for b in (-1,1):
                box(timber,x+.164*a,y+.139*b,.398,.044,.044,.796)
        for h in (.151,.781):
            box(pine,x,y,h,.433,.36,.052)
        # A vintage hand grinder, with a brass hopper and travel crank.
        box(timber,x,y,.907,.202,.193,.2)
        box(pine,x,y-.102,.907,.164,.015,.153)
        rod(gold,(x,y-.125,.907),(x,y-.101,.907),.015,16)
        for h in (.818,1.008):
            box(iron,x,y,h,.227,.221,.024)
        turn(gold,x,y,1.021,[(0,.066),(.013,.077),(.046,.047),(.105,.095),(.115,.101),(.121,.095),(.12,.046)])
        turn(iron,x,y,1.021,[(.117,.05),(.122,.013),(.164,.013)])
        rod(iron,(x,y,1.181),(x+.153,y,1.21),.01)
        turn(timber,x+.153,y,1.20,[(0,.012),(.021,.029),(.05,.022),(.056,.001)])
        garden(x,y,.18,.57)
    elif i==3:
        blush=finish('Rose',(.89,.183,.156),.485)
        goldpetal=finish('Marigold',(.98,.44,.038),.48)
        hydrangea=finish('Hydrangea',(.345,.231,.626),.47)
        for k in range(3):
            x=1.081+k*.4
            z=(.146,.402,.239)[k]
            for a in (-1,1):
                for b in (-1,1):
                    box(timber,x+.129*a,-.55+.118*b,z*.48,.034,.034,z*.96)
            box(pine,x,-.55,z-.017,.368,.343,.034)
            garden(x,-.55,z,(1.,1.16,.93)[k],((ivory,blush,red),(red,red,blush),(hydrangea,ivory,goldpetal))[k])
            rod(iron,(x,-.659,z+.31),(x,-.737,z+.31),.005)
            box(black,x,-.738,z+.28,.166,.007,.075)
            sign(ivory,x,-.743,z+.28,("花束","季節の花","切り花")[k],.138,.042)
    elif i==4:
        petrol=finish('Ink blue',(.017,.119,.135),.51)
        pink=finish('Pink vinyl',(.888,.231,.312),.51)
        palette=(petrol,ivory,red,iron,pink)
        x=1.48
        for a in (-1,1):
            for b in (-1,1):
                box(iron,x+.512*a,-.55+.145*b,.36,.027,.027,.72)
        for z in (.154,.702):
            box(timber,x,-.55,z,1.099,.382,.036)
            for a in range(4):
                box(pine,x+(a-1.5)*.352,-.55,z+.108,.021,.373,.201)
            for j in range(3):
                cx=x+(j-1)*.352
                for k in range(23):
                    box(rng.choice(palette),cx,-.658+.013*k,z+.185+rng.uniform(-.005,.009),.318,.011,.321,-.074)
                color=rng.choice((petrol,red,ivory))
                box(color,cx,-.69,z+.182,.318,.007,.322)
                rod(black,(cx,-.694,z+.202),(cx,-.695,z+.202),.098,36)
                rod(pink,(cx,-.695,z+.202),(cx,-.696,z+.202),.034,22)
                sign(ivory if color!=ivory else black,cx,-.695,z+.32,("TOKYO RAIN","PAPER MOON","FIRST TRAIN")[j],.257,.029)
            box(timber,x,-.73,z+.069,1.091,.028,.121)
            sign(ivory,x,-.745,z+.066,"新 入 荷    /    レ コ ー ド",.63,.068)
        for x in (1.304,1.656):
            box(gold,x,-.367,1.178,.012,.014,.654)
        box(black,1.48,-.396,1.371,.636,.089,.224)
        box(warm,1.48,-.445,1.371,.607,.011,.194)
        sign(black,1.48,-.453,1.371,"中古レコード",.527,.113)
    elif i==5:
        garden(1.181,-.546,0,1.602)
        x=1.78
        for a in (-1,1):
            for b in (-1,1):
                box(iron,x+a*.176,-.535+b*.143,.088,.035,.035,.176)
        box(iron,x,-.535,.218,.476,.39,.118)
        box(warm,x,-.535,.761,.424,.298,.99)
        for a in (-1,1):
            for b in (-1,1):
                box(iron,x+a*.208,-.535+b*.143,.036+ .73,.033,.032,1.02)
        box(iron,x,-.535,1.278,.467,.36,.053)
        for k,char in enumerate("喫茶店"):
            sign(black,x,-.689,1.084-.232*k,char,.203,.208)
        for z in (.372,.489):
            box(red,x,-.689,z,.329,.004,.009)
        sign(red,x,-.691,.431,"モーニング",.309,.065)
    m.mill(i)
