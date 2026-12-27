# Tenohira · close contact

The five actors share four registered meshes. This pass transfers occlusion
at the collar, wrist, knuckle and grip from a Blender study to moving skin.
It uses the live mesh after fitting [hands](../te/README.md),
[neck and collar](../eri/README.md) and [hair](../groom/README.md).
[Capture credits](../../CAST.txt) apply to the derived meshes as well.

## Build from assets/bh/source

Use the locked project dependencies, Node 24 and Blender 5.3. Keep the raw
geometry and the four Material-*.blend studies in a private working folder.

```powershell
$out = Join-Path $env:TEMP 'bh-tenohira'
node te-light/capture.cjs $out
blender -b -t 3 --factory-startup --python-exit-code 1 -P te-light/bake.py -- $out "$pwd/te-light/table.mjs" 64
node te-light/check.cjs
node focus-test.mjs
node collar-contact-test.cjs
node groom/check.cjs
npm.cmd run build
```

The Blender script samples 64 cosine-weighted rays per point against the
fitted counter geometry. Search distance is 10.5 mm at the digits, 18 mm
at the palms and wrists, 34 mm at the neck. The editable Principled materials
are for inspection. The live surface uses the actual scene lights, grazing
reflections, articulation and shader colour in the web renderer.

Each point uses one packed byte with five bits of contact and three of
roughness. The loader unpacks them once into the unused guide channels
on skin vertices, preserving the hair channels on other islands. The
full-size plate and joint signature guard against a stale asset. On a
mismatch the model retains its existing surfaces and draw ranges.

The old phone cut left many combed locks outside the drawn range. At load
time, within each near and focus index list, move hair and nail triangles
ahead of optional props. No new buffers, vertices or material passes.
The test compares triangle multisets, packed channel values, the untouched
distant index range and an incompatible rig. The compact cut draws more
triangles only when a person is close to the camera.

The contact field is a bind-pose approximation. A coarse crease can follow
a finger, but it does not ray-trace a moving utensil. Inspect the bartender
and the two polishing motions in both the compiled live scene and the
phone viewport after changing props, pose ranges or the packed layout.
