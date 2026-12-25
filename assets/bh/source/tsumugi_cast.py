"""Two late visitors. Local tailoring coordinates are millimetres, Y up."""
from math import sin, cos, pi, tau
from mise_tailor import Tailor, V, ring_mesh, X,Y,Z,BRASS

def centre(florist):
    return (-.693,.673,-1.092) if florist else (-.713,.769,-.80)

def visitor(florist):
    c=Tailor(florist,0)
    c.eye=V(centre(florist))*1000
    c.person=2
    c.name='Yuri • 花を待つ' if florist else 'Itsuki • 選ぶ'
    c.skin=('dca789' if florist else 'c68765',26)
    c.cloth=('9a4f57' if florist else '385858',28)
    inner=('372c38' if florist else 'e0c49d',27)
    piping=('d49a81' if florist else '1c3539',29)
    tilt=.29 if florist else .28
    c.H=X*cos(tilt)-Z*sin(tilt)
    c.N=Z*cos(tilt)+X*sin(tilt)
    H,N=c.H,c.N
    def at(x,d,z):
        return c.eye+x*H-d*Y+z*N
    c.tube('Throat',[at(0,d,z) for d,z in ((42,-12),(77,-19),(125,-17),(182,-13),(202,-10))],
           [(38,41),(46,50),(49,54),(68,66),(98,73)],c.skin,15,H)
    # A kimono jacket over a high gauge mock neck, darted at each armscye.
    W=1 if florist else 1.075
    rows=[(139,55,57),(145,60,59),(161,68,65),(181,130,80),(204,158,87),
          (239,163,90),(294,152,100),(337,143,99),(403,139,92),(447,142,91),
          (484,141,98),(531,159,108),(575,164,108),(645,168,113),(707,170,116)]
    def cut(i,u,lift):
        d,w,h=rows[i]
        x=sin(u*pi)
        z=cos(u*pi)
        q=lift+min(i,5)*(.6*sin(u*31+i*.66)+.45*cos(u*18-i*.8))
        return at((W*w+q)*x,d+9*x*x+min(i,9)*x*1.6,(h+q)*z-13)
    blouse=[[cut(i,-j/10,0) for j in range(20)] for i in range(len(rows))]
    c.add('Merino roll neck',ring_mesh(blouse,True,False),inner)
    for side in (-1,1):
        def hem(i):
            return .021+.146*max(0.,1-i/9)
        panels=[[cut(i,side*(hem(i)+(1-hem(i))*j/11),11) for j in range(12)]
                for i in range(2,len(rows))]
        faced=[row[::-1] if side==1 else row for row in panels]
        c.add('Wool haori',ring_mesh(faced,False,False),c.cloth)
        c.tube('Turnback',[row[0] for row in panels],(8,3),piping,5,H)
        c.tube('Trouser',[at(74*side,d,-8) for d in (577,707,1166,1460)],
               [(81,87),(91,89),(72,76),(63,67)],inner,9,H)
    # Keep the shoulder caps and articulation of the hero hands. The
    # secondary figures are small in the frame. Simplify only their sleeves
    # and extremities before exporting, retaining every silhouette.
    import bpy
    objects=set(bpy.context.scene.objects)
    if florist:
        # A loose, alternating grip. One hand hangs over the crook of the
        # opposite wrist, the other rests just above the handbag.
        c.hand(-1,at(-181,465,60),at(-18,502,169),
               H-.12*Y-.045*N,-N,[.49,.62,.75,.91])
        c.hand(1,at(151,458,22),at(29,462,155),
               -H-.22*Y+.13*N,-Y,[.52,.74,.94,1.12])
    else:
        # The listener brushes the left earcup of his monitor headphones.
        c.hand(-1,at(-161,445,48),at(-148,311,182),
               H*.44+Y-N*.24,-N,[.51,.52,.56,.63])
        c.hand(1,at(155,475,42),at(62,596,142),
               -H*.58-Y,-N,[.85,1.,1.4,1.47])
    graph=bpy.context.evaluated_depsgraph_get()
    for piece in set(bpy.context.scene.objects)-objects:
        if len(piece.data.vertices)<36:continue
        mod=piece.modifiers.new('Aisle silhouette','DECIMATE')
        mod.ratio=.52
        bpy.context.view_layer.update()
        copy=bpy.data.meshes.new_from_object(piece.evaluated_get(graph))
        piece.modifiers.remove(mod)
        piece.data=copy
    if florist:
        # Silk cord with an offset amber netsuke.
        c.tube('Cord',[at(65*sin(u),189+76*cos(u),65+28*cos(u)) for u in
                         [-1.4+j*.14 for j in range(21)]],1.6,BRASS,5)
        c.tube('Amber drop',[at(0,d,100) for d in (260,269,282,285)],
               [3,9,11,3],('d28535',2),8)
        c.tube('Handbag',[at(0,d,174) for d in (630,645,763,773)],[(112,26),(133,36),(133,42),(118,36)],('632d23',29),15,H)
        c.tube('Handle',[at(87*cos(a),645-125*sin(a),157) for a in [j*pi/12 for j in range(13)]],7,('6b3027',29),7,N)
    else:
        leather=('241f23',29)
        c.tube('Horseshoe',[at(109*sin(a),172-47*cos(a),-111*cos(a)) for a in
                 [-2.48+j*4.96/22 for j in range(23)]],(18,8),leather,8,Y)
        for side in (-1,1):
            def can(u):return at(side*(81+u*.88),202+u*.23,85+u*.4)
            c.tube('Cushion',[can(u) for u in (-12,0,9,13)],[44,54,55,50],('141621',29),16,Y)
            c.tube('Aluminium cup',[can(u) for u in (11,17,30,39,41)],[47,51,48,38,28],('52515b',2),16,Y)
            c.tube('Bronze trim',[can(u) for u in (29,33)],[49,47],BRASS,16,Y)
        for i in (6,8,10,12):
            c.button('Horn button',cut(i,-.05,15),N,6)
        c.tube('Slanted welt',[at(59,285,88),at(110,279,63)],(6,3),piping,6,Y)
