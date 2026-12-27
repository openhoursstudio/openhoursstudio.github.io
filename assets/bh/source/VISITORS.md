# People in the Tokyo lane

> The five shop roles now use [registered HSRD counter scans](COUNTER.md). The earlier portrait surface and rebuild steps below still apply to the outdoor speaker. Use the counter guide for current Blender exports and indoor triangle counts.


## Matsuri close-ups

Run the Aruki recipe below first. Keep its temporary directory, including
`bind.json`, `Aruki.blend` and `StreetPhones.blend`. Run the following in
the same shell from `assets/bh/source`. The lantern bake is independent of
the rigs. The Blender files stay outside the published tree.

```powershell
blender -b --factory-startup --python-exit-code 1 -P matsuri.py -- "$out"
blender -b --factory-startup --python-exit-code 1 -P crease.py -- "$out"
blender -b --factory-startup --python-exit-code 1 -P chouchin.py -- "$out"
Copy-Item "$out/matsuri-data.mjs","$out/crease-data.mjs" -Destination .
Copy-Item "$out/chouchin.webp","$out/chouchin-small.webp" -Destination ..
node build.cjs
npm.cmd run test:visitors
npm.cmd run test:andon
```

Serve the site for the last test as described below. Keep the two WebP
files together. The smaller bake can be seen before the main CSS arrives.
Use the [entrance notes](../../../docs/MATSURI.md) for milestones and checks.

In `Kasane.blend`, compare both shape keys and the three layers of locks on
each head. Check the lip and eyelid anchors in `landmarks.json`. The web
loader applies the extra facial edges and hair geometry to near shots only.
Compare bent and straight arms in `RaincoatFolds.blend` and
`HandsetFolds.blend`. The runtime mixes compact corrective data according
to joint motion. Keep the existing cast notices with the files.
If the street layout changes, update the shared light coordinates in
`alley-lamps.mjs`, then check the key along both paths and their reflections.

## Aruki street rigs

There are four separately editable Blender armatures. The night and morning
walkers each have 58 bones, including three phalanges per digit. The reader
and caller each have 29 bones fitted to their own scan. The phone grips
group the fingers, with separate thumb controls. Their handset follows the
hand. Keep the two original HSRD UV atlases and the existing cast notices.

The web build consumes sampled parent rotations, support weights and
tailoring geometry. The leg contact solver and touch greetings still run in
the browser. The phone scans use compressed masks expanded at load. The
Blender actions are editing and validation tools. A change to an arbitrary
key in a saved .blend will not update the web automatically.

To regenerate, install the source dependencies and use an empty work
directory outside the site. From `assets/bh/source` in PowerShell with Blender
5.3 on PATH, run the following in a clean checkout. The first step updates
`street-hands-data.mjs` in place.

```powershell
$out = Join-Path $env:TEMP ("bh-aruki-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $out
blender -b --factory-startup --python-exit-code 1 -P street-hands.py -- "$out/Hands.blend"
node aruki-export.mjs "$out/bind.json"
blender -b --factory-startup --python-exit-code 1 -P aruki.py -- "$out"
blender -b "$out/Aruki.blend" --python-exit-code 1 -P aruki-check.py
blender -b --factory-startup --python-exit-code 1 -P phone-rig.py -- .. "$out"
Copy-Item "$out/aruki-data.mjs","$out/phone-rig-data.mjs" -Destination .
node build.cjs
npm.cmd run test:visitors
```

Check the bind pose on frame 1, the walk between 9 and 41, the greeting
between 49 and 110 and the return on 121. Check the phone actions from 1
through 73. The Blender scripts reopen the files to check deformation.
The browser tests measure contact at the shaft, wrist motion, stance,
handset drift, garment movement and surface detail at two viewport sizes.
The new seam geometry is restricted to the near crossing. Skin relief reuses
the existing normal detail atlas and fades with pixel coverage.

Serve the repository root at 127.0.0.1:8117 or set `BH_TEST_ORIGIN`.
Run `npm.cmd run test:alley` and `npm.cmd run test:materials` in the same
source directory. On cold drivers, `BH_LOAD_TIMEOUT_MS=60000` allows time
for the initial local alley shader build. In eco mode, keep the same film
target used during warm-up. Skipping it changes the program key and can
force synchronous shader compilation during scroll. Skip the expensive
lens samples in the final pass instead.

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
