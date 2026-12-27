# Articulated hands

The Blender pass adjusts the ten hands on the live indoor meshes. It uses
the original quad connectivity for smoothing and the quantised browser
poses for measurements. See [CAST.txt](../../CAST.txt) for the source
credits. Do not copy the source meshes or study scenes into public assets.

## Reproduce the fit

From `assets/bh/source` with Blender 5.3, point `$plates` at the private
surface masters containing Hotaru.blend, Kaede.blend, Kanpai.blend and
Bartender.blend. Keep the output directory separate from the masters.

```powershell
$out = Join-Path $env:TEMP 'bh-hands'
node te/prepare.mjs $out
blender -b -t 2 --factory-startup --python-exit-code 1 -P te/author.py -- $out $plates --save --preview
# Inspect the four study scenes and their clay proofs before promotion.
Copy-Item -LiteralPath "$out/hands-data.mjs" -Destination te/hands-data.mjs
node te/prepare.mjs $out --check
node hand-detail-test.cjs
```

The Blender script checks the extreme finger poses against the relevant
utensils and vessels, then sweeps the exposed hands of the cook and barista
through 48 polishing phases each. Fabric is compressible. The tests do not
enumerate every finger pose at every phase or measure a continuous collision
surface. The optional previews are clay studies, not the live material.

The browser applies signed offsets at 1/16 mm resolution after the glass
grips and before splitting contours. Invalid finger signatures leave the
original mesh intact. Rebuild [the contact field](../te-light/README.md)
after changing a hand or prop.
