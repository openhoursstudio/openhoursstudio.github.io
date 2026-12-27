"""Store the Komichi orthographic strips with increasing Blender Y in every row.
Image (0,0) is top left. The Three texture is flipY=false and colour-managed.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image,ImageFilter

src,dest=map(Path,sys.argv[1:3])
def read(time,side):
    im=Image.open(src/f'{time}-{side}.png').convert('RGB')
    if side=='right':im=im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    assert im.size==(2304,384)
    return im

def transfer(im):
    x=np.asarray(im,dtype='f')/255.
    return np.where(x<=.04045,x/12.92,((x+.055)/1.055)**2.4)

def encode(x):
    v=np.where(x<.0031308,12.92*x,1.055*x**(1/2.4)-.055)
    return Image.fromarray(np.uint8(np.clip(v*255+.5,0,255)))

# Two 256-high elevation strips with 16 pixels of padding, then the
# irradiance receiver at both exposures. Preserve the measured falloff.
atlas=Image.new("RGB",(1536,768))
def put(im,y,h):
    data=im.resize((1536,h),Image.Resampling.LANCZOS)
    atlas.paste(data,(0,y))
    for j in range(8):
        atlas.paste(data.crop((0,0,1536,1)),(0,y-j-1))
        atlas.paste(data.crop((0,h-1,1536,h)),(0,y+h+j))
for row,side in enumerate(('left','right')):
    a=transfer(read('night',side))
    b=transfer(read('morning',side))
    t=np.clip((np.linspace(-6.,30.,2304,dtype='f')-14.4)/12.25,0.,1.)
    put(encode(a+(b-a)*t[None,:,None]**2),8+row*272,256)
for i,era in enumerate(('night','morning')):
    im=read(era,'ground').filter(ImageFilter.GaussianBlur(2.4))
    put(im,552+112*i,96)
atlas.save(dest,quality=91,method=6)
print(dest,dest.stat().st_size)
