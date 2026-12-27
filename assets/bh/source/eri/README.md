# Eri · neck and collar fit

The same fit runs on both levels of detail, upstream of contour splitting. Five editable shape keys adjust the skin around the sternum, below the ear and under the jaw. The work shirt and the barista’s sweater rise toward the neck. Two skin rings at each end and the garment base stay on the original bind surface. No new material, texture, pass or per-frame CPU operation is needed.

## Rebuild

From `assets/bh/source` with Blender 5.3, use a private scratch directory outside the site. The first command rewrites the small source payload `eri/profiles.mjs` as well as a private `Eri.blend`. The second creates an independent `Eri-study.blend` for motion review.

```powershell
$review = Join-Path $env:TEMP "bh-eri"
blender -b --factory-startup -t 2 --python-exit-code 1 -P eri/sculpt.py -- $review
blender -b --factory-startup -t 2 "$review/Eri.blend" --python-exit-code 1 -P eri/study.py
node eri/fit-test.mjs
node counter-motion-test.cjs
node collar-contact-test.cjs
```

The two Blender files are inspection assets. Keep them out of the web directory. The private Blender geometry uses flat ID colours and the licensed source meshes described in [CAST.txt](../../CAST.txt). For the actual appearance, compare the ordinary route at 393 and 1366 pixels with `portrait-walk.cjs`.

## Notes for further fitting

- The decoder uses metres with Y up. The sculpt works in millimetres and undoes the two seat transforms before fitting. Return to the original mesh space before quantizing.
- `sculpt.py` measures the evaluated Blender shape. An exported record carries three signed displacements at 0.1 mm resolution and three signed packed components for the new normal. Each record group checks the anchor and rig labels before applying. Run the exporter again when SCN1 indices change.
- The 842 corrected vertices span seven free skin rings plus the upper garment rows. The raised edge reaches 11.1 mm above the old one at Hotaru and 5.9 mm at Kaede. Keep the corresponding shadow profile in `collar-contact.js` aligned with each change.
- The export checks touched triangle orientation and area after quantization. The Node test checks fixed contacts, normals, rig labels, two-seat coverage, frontal clearance, repeated calls and stale input.
- The separate study keys a 0.39 radian nod and turns to either side by 0.81 radians. Across seven sections, the largest change of opposing-point distance was 0.32% at the six keyed poses. This measures the Blender study rig only. The site uses the existing live bend, breathing and speech in the WebGL shaders. Validate those separately with the last two tests.
