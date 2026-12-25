# Tokyo portraits

> The five shop roles now use [registered HSRD counter scans](COUNTER.md). The earlier portrait surface and rebuild steps below still apply to the outdoor speaker. Use the counter guide for current Blender exports and indoor triangle counts.


The cast in the street, bar, ramen shop and coffee counter has six editable faces in five Blender studies. The two street encounters share one mesh and have separate skin, outfit and movement settings. The opening back view under the paper umbrella is a different kit, Wagasa. The site renders live. The review film uses a closer lens on these same actors and a fixed 24 Hz clock.

## Credits and source assets

- [MakeHuman HM08](https://github.com/makehumancommunity/makehuman/blob/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/3dobjs/base.obj), CC0 in the file header. Copyright 2020 Data Collection AB, Joel Palmius and Jonas Hauquier. Only the external head with the original UV orientation survives in head.json. Each fitted head has 1,505 mapped vertices and 2,924 triangles. The optional regeneration command and pinned input checksum are in head.py.
- [MakeHuman system assets](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html), six Asian skin plates from the CC0 pack, credited to makehuman_system. Only the facial crops are packed. Leave the full source archive and source PNGs outside the site.
- [Rough Linen](https://polyhaven.com/a/rough_linen) by colormass and Rico Cilliers, [CC0](https://polyhaven.com/license). Three 1K JPGs supply slopes, brightness and roughness for the woven fabric. No CDN calls at runtime.
- The build uses MeshoptSimplifier from the pinned Three.js distribution. No simplifier ships to the browser. See CAPTURE.md and GESTURE.md for the existing performance sources.

## Editing

Open a study in Blender 5.3. Select the object named Expression in the Outliner and expand Object Properties → Custom Properties. Each controller exposes jawOpen, mouthWide, mouthFunnel, lipSeal, blink, squint, brow and smile. Reset properties to zero before judging a neutral pose. Use Material Preview for the packed face. The web shaders supply the final lantern exposure, cloth microstructure, wet reflections and speech. The studies hold the controls and rest poses. Scrubbing the Blender timeline will not play the Japanese dialogue.

See [Scan transfer and cloth](SCANS.md) for the current relief layers and motion. The neutral surface in head.py is fitted separately to the mouth, eyelids, jaw, brow and ears. grooming.py builds the hair and brow geometry. tailoring.py and amagasa.py fit the garments and hands around the actual props. On the mapped facial region the vertex dye bytes carry two 12-bit coordinates. Decode them before interpolation. The facial, tissue and atelier shaders use rest-space landmarks. Eye whites, iris, lips, hair and the moving jaw are separate. Keep zone 22 on the walker and material 9 indoors reserved for skin UVs.

## Rebuild

Reuse the committed WebPs and head.json for a geometry-only build. To recreate the maps and pack face images into the studies, prepare a private folder with the six 2048-square PNGs named young_asian_male.png, middleage_asian_male.png, old_asian_male.png and their three female equivalents. Include rough_linen_diff_1k.jpg, rough_linen_nor_gl_1k.jpg and rough_linen_rough_1k.jpg. Make sharp available to Node in a tooling directory. From the repository root run the following with the site's pinned dependencies installed and Blender on PATH.

~~~powershell
$env:BH_PORTRAIT_SOURCE = (Resolve-Path '../beyond-temp/natural').Path
$env:BH_BLENDER_PLATES = '1'
node assets/bh/source/portrait-bake.cjs $env:BH_PORTRAIT_SOURCE
if ($LASTEXITCODE) { throw "Portrait bake failed" }
$dest = Join-Path $env:BH_PORTRAIT_SOURCE 'portraits'
New-Item -ItemType Directory -Force -Path $dest | Out-Null
foreach ($name in 'chef','kanpai','amagasa') {
    blender -t 5 -b --factory-startup --python-exit-code 1 -P "assets/bh/source/$name.py" -- $dest
    if ($LASTEXITCODE) { throw "Blender failed for $name" }
}
node assets/bh/source/actor-lod.cjs $dest
if ($LASTEXITCODE) { throw "Background pass failed" }
foreach ($name in 'chef','bartender','kanpai','amagasa') {
    Copy-Item -LiteralPath "$dest/$name.bin" -Destination "assets/bh/$name.bin"
}
node assets/bh/source/build.cjs
npm.cmd --prefix assets/bh/source run test:portraits
npm.cmd --prefix assets/bh/source run test:performance
~~~

## Rendering and checks

| Performance | Main triangles | Compact | Background or mirror |
| --- | ---: | ---: | ---: |
| Amagasa | 11,078 | 11,078 | 1,260 in the wet street only |
| Kei and Nao | 23,246 | 21,524 | 12,499 |
| Bartender | 12,142 | 10,290 | 6,268 |
| Hotaru | 10,552 | 9,932 | — |
| Kaede | 11,574 | 10,402 | — |

KSA2 and KNP2 retain the original vertex buffer and main index list. A little-endian uint16 count and that many indexed triangles follow. For KNP2 the decoder reuses the complete facial islands from the main stream to finish the second range. Both passes use the same joints, pose and materials. The original KNP1 kitchen records remain valid. A framing change can make a distant figure fill the screen, so the street model uses its simplified indices only on the reflected camera.

The four speaking actor binaries occupy 790,733 bytes. The four shared WebPs use 188,270 bytes. The new hair and grip meshes use the existing batches. For full-body visitors and their separate footprint, see [VISITORS.md](VISITORS.md).

Run test:portraits for range bounds, truncated input, UV coverage, compact detail and identical facial triangles across bar focus changes. Run test:materials on the local site to check requests, missing maps and damaged models. Use test:alley for rendered workload and context restoration, test:acting for voice and GPU pose alignment, and test:encounters for input. See ../MOTION.md for camera marks. Check frame pacing and heat on actual phones before publishing device-specific performance claims.
