# Hito · Blender model inspection

Use a private working folder for the source GLB and output. Run from
`assets/bh/source/hito/model` with Blender 5.3. The first command accepts
one self-contained model of an upright, standing character.

```powershell
$src = Join-Path $private "kaede.glb"
$out = Join-Path $private "kaede-proof"
blender --factory-startup -b -t 3 --python-exit-code 1 -P inspect_cast.py -- $src $out --render
blender --factory-startup -b -t 3 "$out/Cast.blend" --python-exit-code 1 -P verify_cast.py
```

- `Cast.blend` contains the original local hierarchy under a registration
  transform, a separate backdrop, three area lights and four cameras.
  The default standing height is 1.62 m. Use `--height` for another subject.
  Scale is measured from the rest mesh, excluding Blender's bone controls.
- `--yaw 180` reverses a subject facing away. `--frame` chooses the proof
  pose. `--width` and `--samples` control the four optional CPU Cycles
  renders. Inspect the front, three-quarter, back and head before use.
- `report.json` includes the source checksum and material channels, imported
  textures and their colour spaces, skeletons, actions, vertex weights,
  UVs, winding and geometric boundaries. Edge tests group positions at
  micrometre resolution for measurement only. Intentional UV splits and
  open edges still need visual review.
- The second command reopens the saved file, checks measurements and image
  packing and samples the active take when present. Its `active-take.json`
  records up to nine poses. A skeleton can be present without an animation
  clip. No rig, map or take is synthesized by these inspection scripts.

This is an offline reference asset. Keep the GLB and inspection files out
of the public web bundle. Evaluate clothing, face and finger detail in the
saved model before any retopology or skin transfer. A contact sheet cannot
verify frame pacing, identity continuity through motion or mobile memory.
