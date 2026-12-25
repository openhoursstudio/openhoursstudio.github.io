# From scan to performance

## Stage and scope

The interactive lane, Yoi, Hotaru and Kaede share six faces. Amagasa has two wardrobe variants. The back-facing figure in the opening shot belongs to the separate Wagasa kit. The new performance layers run in the existing Three.js scene. No camera permission, tracking, microphone, streaming animation or external texture service is required.

The studio uses character-based animation. Four transferred expression fields and eight local controls approximate the visible effects of facial muscles. They are not a volumetric biomechanical solver. The scan contributes depth and skin relief to original faces. No original head is placed in the street or counter scene. The film is a review camera on this stage. The interactive route retains its existing wider framing.

## Rebuilding the facial planes

Use the [Infinite Scan release](https://github.com/keijiro/InfiniteScan/tree/150b6c46ebb6a011b93ed2e0fee9b612df78281b/Assets/InfiniteScan). Keep Head.fbx, Textures/bump-lowRes.png and Textures/lambertian.jpg together in the same scratch directory outside the repository, using the leaf filenames. Credit Lee Perry-Smith and the conversion work described in [CAST.txt](../CAST.txt) under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The supplied three files have the following SHA-256 values in that order.

~~~text
88fb05d9917f020e41c629a4a06b4969d145dad50846b0e5319fc0755e7dbf8b
2fecadf6aef2ed13a58528a7e175a806f11f1364d6a879e3c354a505c97d8d83
4fc7297835e2081cb914d1a8507fc837687102eed7bd3c6bed25b72960a09e08
~~~

Use Blender 5.3 and Node with sharp on the tool path. Run at the repo root. Skip these commands to reuse the checked-in projection.

~~~powershell
$scan = (Resolve-Path '../beyond-temp/life').Path
blender -b -t 4 --factory-startup --python-exit-code 1 -P assets/bh/source/scan-project.py -- $scan
if ($LASTEXITCODE) { throw "Scan projection failed" }
node assets/bh/source/scan-bake.cjs $scan
if ($LASTEXITCODE) { throw "Surface bake failed" }
node assets/bh/source/scan-bake.cjs $scan --check
~~~

Blender applies the FBX transform and emits triangles with per-corner UVs. The build rasterizes the foremost surface on a 0.25 mm grid. Eye, nose and jaw landmarks align the front of the mesh to the common head coordinates. A smoothed 40 × 40 depth grid in planes.json drives the six individual sculpts in head.py. The transfer falls off at the ears, eyelids, lip borders, hairline and jaw. It is clamped and weighted separately per character. Six internal diagonals near the nose and lips have explicit winding and source-coordinate checks. Run the topology test again if the original cage changes.

relief.webp contains two signed gradient channels and a third cavity and diffuse detail channel. Sample it as data. The shader transforms the gradient along the posed surface, with mip filtering for far shots and lower strength at the chin. Keep the detailed face out of the reduced street reflection. The indoor background range always retains the face.

## Facial motion and cloth

Start with the [ICT expression bake](MIMIC.md), then follow [the character build](PORTRAITS.md). Include the [MIT notice](../ICT-LICENSE.txt) with the two output types. The four vectors from the signed atlas are sampled in rest space in both Blender and WebGL. The coefficients in acting.py and atelier.js are 0.209 for smile, 0.26 for squint, 0.107 for jaw and 0.155 for brow. Lip closure gates the jaw and the blink gates the squint. The procedural surface handles the mouth interior, lid roll, tissue around the nostrils, crease by the cheek, chin and upper brow. A failed atlas request leaves the analytical motion in place.

The scarf has five control points with a pinned knot, gravity, drag, length constraints and one-sided chest contact. Coat hem and cuff follow the leg and arm poses through damped springs. Other springs drive fabric at the elbow and counter. Bind-space masks keep the wrist and prop contacts on their rig. The solver steps at most 1/120 s at a time and resets on large time jumps and route changes. Duplicate reflection passes share the same pose. There is no full mesh self-collision or per-frame vertex buffer upload. The cloth solver, web lighting and sound timing live in the browser. The Blender files provide geometry, packed face colour and driven facial controls.

## Acceptance

- Run test:portraits, test:performance and test:drape in assets/bh/source. Check all 6,898 cloth ticks including interrupted walks and duplicate samples. Test both directions of travel in the street and through the bar door.
- Run test:materials locally with the site running. The intact pass fetches each new map once. Two more passes corrupt model streams and map payloads independently. Check that all rooms remain accessible.
- Run test:acting on the website. It observes real Web Audio starts and WebGL uploads for all twelve lines, activation of four material and expression maps, and nonzero changes to the four fabric uniforms. Run test:alley without another GPU workload, then test:encounters and test:walk.
- Check the deployed credits and language toggle under /terms/index.html#credits. The files and the licence notice must be available on the preview.
- Measure heat, frame pacing and battery on real iOS and Android devices separately. Emulated viewport sizes and submitted triangles cannot predict these.
