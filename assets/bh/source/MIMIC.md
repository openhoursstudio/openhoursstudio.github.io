# Expression field atlas

[ICT FaceKit](https://github.com/USC-ICT/ICT-FaceKit/tree/da5f95a607f5e6b37755b38d3385d7f2853732e5/FaceXModel) by USC Institute for Creative Technologies supplies the generic neutral and expression meshes. Keep [the original MIT notice](../ICT-LICENSE.txt) with the derived atlas. The inspiration and research behind the basis are described on the [ICT Face Model project page](https://vgl.ict.usc.edu/Data/ICTFaceModel/).

The bake transfers changes in shape to the fictional cast. Each actor retains their own sculpt. The texture contains spatial displacements only. Speech timing, gaze and performance curves are authored separately.

## Rebuild offline

Use Python 3.11 with NumPy 2.3.5, SciPy 1.16.3 and Pillow 12.3.0 with WebP support. From the repository root, run the following with the upstream checkout outside the project. Preserve LF in OBJ and JSON files so the byte hashes match upstream.

```sh
git -c core.autocrlf=false clone https://github.com/USC-ICT/ICT-FaceKit.git ../ICT-FaceKit
git -C ../ICT-FaceKit -c core.autocrlf=false checkout da5f95a607f5e6b37755b38d3385d7f2853732e5
python assets/bh/source/mimic-bake.py ../ICT-FaceKit/FaceXModel
python assets/bh/source/mimic-bake.py ../ICT-FaceKit/FaceXModel --check
```

The script reads only the eleven hash-pinned inputs listed in `HASHES`. It subtracts neutral geometry in millimetres before combining bilateral targets, then uses a thin-plate spline on facial landmarks to map the displacement sites to `head.py`. A depth test keeps the front-most skin at each sample. A small Gaussian filter softens the projected geometry, and reflection removes bilateral drift. Each field fades to neutral at the tile perimeter, eyelid openings and lip seam. Speech geometry controls the lip aperture. The jaw field fades above the lower face.

## Runtime contract

Lossless RGB WebP, 128 × 128, linear data, top row first. Use linear filtering without mipmaps, vertical flip or color conversion. All axes retain the head-local convention, with +Y up and +Z forward.

| Tile (column, row) | Shape | Baked amplitude | Peak absolute XYZ in mm before quantization |
| --- | --- | --- | --- |
| 0, 0 | mouthSmile L + R | 1 | 6.97 / 9.76 / 7.58 |
| 1, 0 | cheekSquint L + R | 1 | 1.43 / 5.74 / 2.43 |
| 0, 1 | jawOpen | 0.42 | 1.64 / 13.78 / 12.34 |
| 1, 1 | browInnerUp L + R and browOuterUp L + R | 1 | 2.64 / 11.13 / 3.10 |

The jaw scale keeps full input deflection within the 8-bit signed range. The 64 × 64 samples in each tile span x = −80 to +80 mm and y = +50 to −110 mm in the neutral head. Only sample the front facial surface. Clamp to the texel centers before selecting a tile.

```glsl
vec2 local = vec2(q.x + 80., 50. - q.y) / 160.;
vec2 uv = (tile + clamp(local, .5 / 64., 63.5 / 64.)) * .5;
vec3 deltaMM = (texture2D(mimic, uv).rgb * 255. - 128.) / 8.;
```

The check mode recomputes the fields without writing and compares decoded pixels exactly. The bake also checks range, bilateral symmetry, neutral borders, direction at four anatomical points and a 36,000-byte ceiling. The reference output is 5,816 bytes. Decoded RGB SHA-256 is `b0f0473c57213b717174e8ff6cbd7759128e2622ee8284efd68e7b46dc2528b8`.
