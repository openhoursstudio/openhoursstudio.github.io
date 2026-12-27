"""Residual slopes and occlusion from the five registered facial surfaces."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

def relief_field(source,actor):
    h=np.load(source/(actor+'-radius.npy')).astype(np.float64)
    # Suppress acquisition noise and the large forms already on the mesh.
    # Affect only a bounded band of curvatures around the eyelids, lips
    # and alar crease. U increases to screen right, V points down.
    fine=gaussian_filter(h,1.25)
    middle=gaussian_filter(h,4.8)
    residual=np.clip(fine-middle,-3.5,3.5)
    dy,dx=np.gradient(residual)
    shadow=np.clip(fine-gaussian_filter(h,7.),-5,4)
    field=np.stack([-dx*47,-dy*47,shadow*10],axis=-1)
    pad=np.minimum(np.arange(256),np.arange(256)[::-1])
    fade=np.minimum(pad[:,None],pad[None,:]).clip(0,16)/16
    pixels=(128+np.rint(field*fade[...,None])).clip(28,228).astype('uint8')
    return Image.fromarray(pixels)


def contact_field(source):
    # Last square of the numeric chart. Leave a neutral edge between cells.
    # The side seam repeats round the circumference. The top and bottom
    # reach zero weight before the next row in the atlas.
    field=np.load(source/'contact.npy')
    assert field.shape==(5,74,116)
    out=np.full((256,256),128,np.uint8)
    y=np.minimum(np.arange(74),np.arange(74)[::-1])
    fade=np.minimum(y/5.,1.)[:,None]
    for i,layer in enumerate(field):
        m=gaussian_filter(layer,(.53,.68),mode=('nearest','wrap'))
        block=np.pad(m*fade,((0,0),(6,6)),mode='wrap')
        start=5+84*(i//2)
        x=128*(i%2)
        out[start:start+74,x:x+128]+=np.rint(76*block).astype('uint8')
    return Image.fromarray(out).convert('RGB')
