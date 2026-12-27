# Registered portrait light

The five Cycles plates are derivatives of [HSRD-100 by Digital Reality Lab, 2025](https://huggingface.co/datasets/digitalrealitylab/HSRD-100), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The original capture names, archive checksums and modifications are recorded in [COUNTER.md](../COUNTER.md) and [CAST.txt](../../CAST.txt). Keep those credits with the derivative. The working studies and scan data stay outside the published tree.

## Rebuild

Run from `assets/bh/source` with Blender 5.3, Python, NumPy, Pillow and SciPy. Set `BH_COUNTER` to the prepared capture directory from the `counter-bake.py --portrait` step. Its private `hitomi/detail` directory contains the PNGs, lofts and radius maps for the five actors. Use a separate working directory. Bake one actor at a time.

```powershell
$scan = Join-Path $env:BH_COUNTER 'hitomi/detail'
$out = Join-Path $env:TEMP 'bh-portrait-film'
python -B portrait-film/loft.py $scan $out
blender -b -t 3 --factory-startup --python-exit-code 1 -P portrait-film/light.py -- $scan $out 96 proof 0042 0040 0023 0015 0028
python -B portrait-film/pack.py $scan $out
```

The loft reads the current registered SCN1 heads, reverses both seat transforms and applies measured residual depth. The Blender studies use 49,601 points each. A warm area light, a cool window, a rear strip and a lower source illuminate each study with a cedar reflector below the chin. Cycles bakes direct and indirect diffuse colour at 1,152 × 768. The camera PNGs use AgX for inspection. Live shading uses the linear bake, independently of camera view. Use `draft` instead of `proof` to skip the editable studies and camera images.

The packing script filters irradiance with the corresponding albedo, preserves fine texture and rolls off high values before converting to sRGB. Only `assets/bh/portrait-film.webp` is a runtime asset. Each 640 × 432 plate has eight pixels of edge extension on all four sides. The atlas is 1,968 × 896, with three columns and two rows in the same order as the live house map.

| Top-down row | Left | Middle | Right |
|---|---|---|---|
| 0 | Bartender 0042 | Kei 0040 | Hotaru 0023 |
| 1 | Nao 0015 | Kaede 0028 | Unused |

Load with sRGB colour space and `flipY = false`. Use the live registered coordinates, including Nao's mirrored seat, without another flip.

```glsl
vec2 tile = vec2(mod(id, 3.), floor(id / 3.));
vec2 st = (tile * vec2(656., 448.) + 8. +
           clamp(uv, 0., 1.) * vec2(640., 432.)) / vec2(1968., 896.);
```

The decoded plate already contains the diffuse pigment and shading. Mix it with the live diffuse response in linear light. Keep gaze, expression, hair, lip separation and changing highlights live. The neutral bake captures soft form shadows, so it cannot reproduce a moving hard key by itself. Check all five roles and both umbrella encounters in the actual route, including the fallback with the film atlas blocked.
