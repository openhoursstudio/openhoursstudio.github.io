# Fitted hair guides

The five registered heads continue to share the original actor streams. The tabletop and umbrella rigs use the same head coordinates before animation. The paired seat has its own mirror and height correction. Keep that correction when editing the Blender study.

The fitted surface comes from the same five HSRD-100 captures by Digital Reality Lab, 2025, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [CAST.txt](../../CAST.txt) for capture identifiers. Keep the working geometry and the Blender master outside the site.

## Rebuild

Use the pinned Node dependencies in `assets/bh/source` and Blender 5.3. Run these commands from that directory with a private working directory.

```powershell
$out = Join-Path $env:TEMP 'bh-groom'
node groom/capture.cjs $out
blender -b --factory-startup -t 2 --python-exit-code 1 -P groom/comb.py -- $out
blender -b --factory-startup -t 2 "$out/Groom.blend" --python-exit-code 1 -P groom/verify.py
node groom/check.cjs
node guide-charts-test.mjs
```

1. The capture uses the production mesh loader in memory. It omits the final groom application to avoid accumulating edits. Each JSON study contains the scalp mesh, seven-ring locks, their original UVs, shading normals and phases.
2. Blender converts each subject to an upright local frame, measures clearance against the scalp using its BVH, and dresses the clumps. The comb accounts for the live settling bend and keeps the first ring fixed. Coils, the two silver sweeps, the centre part and the tucked bob have separate shaping controls in `comb.py`.
3. The private Blender master contains the scalp mesh, editable centre lines and quantized ribbon meshes. The verifier reopens that file, reapplies the seated transforms and checks every guide and both edges against the exported field. Rebuilding regenerates the master from the script.
4. The geometry probe compares the live loader with its undressed result. The material probe checks directional highlights on a synthetic card with identical scalp UVs at both edges. The motion test checks the actual roots, camera ranges and response to a moving head.

## Live data

`field.js` stores the Blender fit in the actor frame. Each of the 368 cards uses a phase byte followed by six rows of signed offsets in 1/16 mm units biased by 128, and a width byte per row in 1/128 units. Neither root corner is encoded. The 9,200-byte field is base64 in the JavaScript bundle. It introduces no fetch, texture, index range or extra draw.

`applyGroom(geo, cards)` runs once after `fitRoots`, before bounding volumes and GPU upload. Incompatible layouts keep their original geometry. Changing the hair cut, registration or card order requires a fresh capture. For the material, use the comb chart across each lock and the scan UVs on the scalp. A shared pair of scan coordinates on a ribbon cannot describe the tangent across its width. The live light pass uses two offset sheen lobes and fades the fine fibre contrast with projected size.

Recheck the five roles at both detail levels, including the two umbrella crossings, when changing the rig. The geometry tests cover neither device frame pacing nor the final camera composition.
