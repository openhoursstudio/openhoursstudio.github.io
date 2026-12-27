"""Recombine denoised Cycles irradiance and registered scan colours in linear light."""
from io import BytesIO
from pathlib import Path
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

DEST = Path(__file__).resolve().parents[2] / 'portrait-film.webp'
ROLES = ('0042', '0040', '0023', '0015', '0028')
W, H, M = 640, 432, 8


def decode(x):
    return np.where(x < .04045, x/12.92, ((x+.055)/1.055)**2.4)


def encode(x):
    x = x.clip(0, 1)
    return np.where(x < .0031308, x*12.92, 1.055*x**(1/2.4)-.055)


def blur(x, sigma):
    return gaussian_filter(x, (sigma, sigma, 0), mode='nearest')


def plate(role, source, study):
    reflectance = decode(np.asarray(Image.open(source/(role+'.png')).convert('RGB'), np.float32)/255.)
    light = np.load(study/(role+'-light.npy'))
    if light.shape != (768, 1152, 3) or light.shape != reflectance.shape:
        raise ValueError(f'Unexpected dimensions for {role}')
    # Filter irradiance rather than the photographed iris, lip or beard.
    # Normalized convolution keeps noisy dark pixels from bleeding across
    # the alar rim. Widen only low-frequency red for a hint of diffusion.
    field = (blur(light, 1.9)+.0001)/(blur(reflectance, 1.9)+.0001)
    field += (blur(field, 3.65)-field)*np.array([.22, .08, .045], np.float32)
    # Close seam at the poles of the cropped UV charts. This attenuates
    # scan falloff behind the ears, outside the live skin response.
    field[:6] = field[6]
    field[-6:] = field[-7]
    rgb = reflectance*field
    # Roll the brightest highlights gently before conversion to display
    # sRGB. Avoid clipping the warm side of the lightest skin.
    high = np.maximum(0., rgb.max(axis=2, keepdims=True)-.70)
    rgb *= 1.-high*high/((.30+high)*(.70+high))
    # Lanczos in linear colour. The inner canthus and lip line get a
    # small, limited contrast recovery after reducing the tile.
    size = (W, H)
    rgb = np.stack([np.asarray(Image.fromarray(c).resize(size, Image.Resampling.LANCZOS))
                    for c in rgb.transpose(2, 0, 1)], axis=2)
    rgb = rgb + .19*np.clip(rgb-blur(rgb, .72), -.037, .037)
    finished = np.uint8(np.rint(encode(rgb)*255.))
    print(role, 'cheek', finished[241:269,207:245].mean(axis=(0, 1)).round(1),
          'peak', finished.max(), 'clipped', (finished == 255).sum())
    return np.pad(finished, ((M, M), (M, M), (0, 0)), mode='edge')


if __name__ == '__main__':
    source, study = map(Path, sys.argv[1:3])
    w, h = W+2*M, H+2*M
    atlas = np.zeros((h*2, w*3, 3), dtype=np.uint8)
    for i, role in enumerate(ROLES):
        x, y = i%3*w, i//3*h
        atlas[y:y+h, x:x+w] = plate(role, source, study)
    image = Image.fromarray(atlas)
    image.save(study / 'atlas.png')
    stream = BytesIO()
    image.save(stream, 'WEBP', method=6, quality=91)
    if not 60000 < stream.tell() < 500000:
        raise ValueError('Check the portrait colour plates')
    data = stream.getvalue()
    check = np.asarray(Image.open(BytesIO(data)))
    assert check.shape == atlas.shape
    print(len(data), 'bytes', 'MAE', np.mean(abs(check.astype(float)-atlas)))
    DEST.write_bytes(data)
