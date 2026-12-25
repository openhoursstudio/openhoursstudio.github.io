"""Counter cast. Elliptical cervical loft in the tailoring frame (+X forward).
All sections are in millimetres. The base is hidden under the collar, the
last two sections are buried inside the scan behind the jaw. The two exposed
SCM ridges spread from the clavicles to just below the ears.
"""
from math import sin, cos, exp

def band(loft,role,skin):
    width,depth,ridge,larynx={
        'bar':(1.04,1.015,2.7,2.7), 'hotaru':(1.025,1.01,2.1,2.3),
        'kaede':(.847,.88,1.9,1.05), 'nao':(.90,.92,1.8,1.3),
        'kei':(1.,1.,2.54,2.44),
    }[role]
    # Height, sagittal centre, anterior and lateral radii. The forward
    # arc under the chin is carried down to the base by the thyroid ridge.
    profile=[(1304,49,59,64),(1335,53,57,58),(1351,58,54,53),
             (1365,63,51,49),(1379,68,49,47),(1393,73,48,46),
             (1405,77,47,47),(1418,80,46,49),(1433,84,46,50),
             (1457,88,44,47),(1480,91,38,40)]
    sections=[(z,h,-25,rz*depth,rx*width) for h,z,rz,rx in profile]
    def sculpt(k,t,z,y,x):
        h=(y-1350.)/92.
        amount=max(0,min(1,(y-1322)/43,(1475-y)/38))
        a=cos(t)
        lateral=abs(sin(t))
        s=exp(-((a-(.91-.99*h))/.245)**2)
        notch=exp(-((y-1378)/13.)**2)*max(a,0)**16
        fold=.69*cos((y-1360)*.2+.5*sin(t))*max(a,0)
        offset=amount*(ridge*s+larynx*notch+fold)
        return (z+a*offset,y+amount*(-4.4*lateral+2.2*a),
                x+sin(t)*offset+amount*.47*sin(t*3.))
    loft('Neck' if role in ('bar','nao','kei') else 'Throat',skin,1,sections,20,warp=sculpt)
