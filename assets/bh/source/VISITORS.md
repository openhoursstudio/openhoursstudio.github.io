# People in the Tokyo lane

> The five shop roles now use [registered HSRD counter scans](COUNTER.md). The earlier portrait surface and rebuild steps below still apply to the outdoor speaker. Use the counter guide for current Blender exports and indoor triangle counts.


## Scope and provenance

Two complete clothed scans now stand outside the shops. The woman reading her phone stands near the bar during the first approach. The caller is on the left between the ramen shop and the coffee counter. These are distinct from the six speaking roles. The original back view at the opening remains unchanged.

[HSRD-100 by Digital Reality Lab](https://www.digitalrealitylab.com/3d-human-datasets/), 2025. Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See the [dataset card](https://huggingface.co/datasets/digitalrealitylab/HSRD-100/blob/30afa4d7d40a2096bd9394c1d62a27002928a381/README.md) and [source and modifications](../CAST.txt). Keep CAST.txt, ICT-LICENSE.txt and the terms page with the published site. Both visitors are incidental figures in a fictional setting. The scans do not represent customers or endorsements.

## Rebuild the visitors

Use Blender 5.3 with its bundled NumPy and Node 24 with sharp on NODE_PATH. Keep the downloaded archives and the scratch directory outside the published tree. Download these two files into the input directory.

- [HSR0028-Body-010-Scan-LOD1.zip](https://huggingface.co/datasets/digitalrealitylab/HSRD-100/resolve/main/data/HSR0028/HSR0028-Body-010/scans/HSR0028-Body-010-Scan-LOD1.zip)
- [HSR0040-Body-012-Scan-LOD1.zip](https://huggingface.co/datasets/digitalrealitylab/HSRD-100/resolve/main/data/HSR0040/HSR0040-Body-012/scans/HSR0040-Body-012-Scan-LOD1.zip)

From the repo root, with the two ZIPs in ../hsrd and the packaged dependencies installed in assets/bh/source, run

~~~powershell
$src = (Resolve-Path '../hsrd').Path
$out = Join-Path $src 'baked'
foreach ($id in 'HSR0028-Body-010','HSR0040-Body-012') {
    Expand-Archive -LiteralPath "$src/$id-Scan-LOD1.zip" -DestinationPath "$src/detail/$id"
}
blender -b -t 5 --factory-startup --python-exit-code 1 -P assets/bh/source/street-cast.py -- $src $out
if ($LASTEXITCODE) { throw 'Scan reduction failed' }
node assets/bh/source/street-cast-bake.cjs $src $out
if ($LASTEXITCODE) { throw 'Texture bake failed' }
foreach ($file in 'message.bin','message.webp','call.bin','call.webp') {
    Copy-Item -LiteralPath "$out/$file" -Destination "assets/bh/$file"
}
node assets/bh/source/visitors-test.mjs
~~~

The Blender step verifies both archive digests, rotates the Z-up capture to face the front, reduces the body with a mask for the head and hand, repacks UV islands and projects the nearest source triangle onto each visible texel. Source triangles supply per-vertex fallback colours. The bake expands gutters before filtering the new atlas to 1024 square. The final phone shell and two lens rings use a least-squares fit to the original plane at the ear. The small metal parts share one index range with the visitor. The separate Blender studies hold the rest pose. Shader movement, lighting, reflections, sound and camera travel happen in the browser.

| Role | Input triangles | Near | Mirror or distant | Gzip geometry | WebP |
| --- | ---: | ---: | ---: | ---: | ---: |
| Reader | 100,021 | 6,139 | 839 | 102,264 | 190,292 |
| Caller | 99,988 | 6,274 including case | 840 | 109,370 | 204,576 |

All sizes are bytes. The reader begins with the first street kit. Preparation of the later street or the first doorway triggers the caller once. A footprint mask is set only for decoded geometry. Each figure has an independent fallback without a texture. Mirror views use the coarse geometry only within six metres. A padded box filters both camera passes. The main pass uses the lightweight range beyond 7.6 metres. The camera refocuses on the reader only after the texture arrives. The planted actors have subtle weight shifts, breathing and head turns. These scans do not have articulated walking rigs or phoneme controls. Neither one is an additional speaking role.

## Six interactive roles

Follow [PORTRAITS.md](PORTRAITS.md) to regenerate the original actors, including the actor-lod.cjs step. A single grip.py builds connected finger webs and thumb contact for the hand-held props. The mixing glass, spoon, two guest drinks, coffee cup, ramen bowl and umbrella are fitted to authored poses. Hand/prop transformations share a rigid endpoint, fading into the elbow deformation. This supports the rehearsed gestures. Free manipulation of arbitrary objects is outside this rig.

Run the test with the same destination used to save the five Blender studies.

~~~powershell
blender -b --factory-startup --python-exit-code 1 -P assets/bh/source/grip-test.py -- $dest
~~~

The grip test quantizes the rest geometry to the browser grid and checks proximity and intersections. It also sweeps the spoon at 720 samples and the wiping arms at 48 samples each. The scan phones are captured poses, separate from these tests. Recording a nearest point does not establish contact over the entire pad.

Hair cards use the original three dye bytes to describe strand coordinates and seed. Rebuild the Python packer and the shaders together. The eye response uses an iris, a pupil, tear line, limbal shading and a small moving glint. Skin shading approximates light transport over the cheek, nose and ear. The bar glass uses a view-dependent highlight and liquid edge. Inspect eyelids, cuffs and the neck in close-up before a cinematic export. Their silhouettes still show some stylization.

## Checks before a preview

Run the supplied npm scripts for visitors, portraits, visibility, performance, tracking, drape, materials, alley, walk, encounters and acting. Materials verifies each scan request, byte limits and fallback states. The corrupt data passes run locally without an origin argument. Use BH_TEST_ORIGIN for a preview. The desktop click target for the red lantern moved with the new focus pull. At the test mark it is near (600,280) on a 1280 by 800 viewport. Actual phone frame pacing and thermal stability need physical devices.
