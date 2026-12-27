# Asagiri café display and sunrise

The last shop is the coffee room. The phone on its walnut cradle and
the open laptop are separate Blender objects. In the editable file toggle
groups 01–03 for the laptop, 12–13 for the phone. The room is common.
Rebuild with Blender 5.3 from this directory. Use an empty working directory
outside the published tree.

```powershell
$stage = Join-Path $env:TEMP ("bh-cafe-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $stage | Out-Null
$source = "64f750b713e285c5a3f5ea7d4635418e716b1315"
git -C ../../.. archive --format=zip --output="$stage/guest.zip" $source assets/bh/kanpai.bin
Expand-Archive "$stage/guest.zip" -DestinationPath "$stage/guest"
$guest = "$stage/guest/assets/bh/kanpai.bin"
if ((Get-FileHash $guest).Hash -ne "DC2FB317534AD61F8227E1AD4400245CCDE8B911077104407FBC72A859D451D9") {
  throw "Wrong café guest source"
}
blender -b --factory-startup --python-exit-code 1 -P kissaten.py -- "$stage" "$guest"
if ($LASTEXITCODE) { throw "Café export failed" }
Copy-Item "$stage/kissaten.bin" -Destination ..
node build.cjs
node kissaten-test.mjs
node asagiri-test.cjs "$stage"
Copy-Item "$stage/kissaten.jpg","$stage/kissaten-mobile.jpg" -Destination ..
```

The test uses the local Playwright and esbuild dependencies and Chrome. It
also runs without a directory argument to avoid writing stills.

The seated guest Nao is baked into the café. For reproducible geometry use
the **pre-Omote** `assets/bh/kanpai.bin` from commit
`64f750b713e285c5a3f5ea7d4635418e716b1315` as shown above. Extract it
only to the temporary directory to keep the live bar cast intact. Omitting
the second exporter argument selects the current cast for a new study.
Her posture comes from the seated HSR0015-Body-023 capture from HSRD-100,
Digital Reality Lab (2025), CC BY 4.0. See `../CAST.txt` for attribution.
The coffee room adds a new hairstyle and brass-trimmed barrette, a
different outfit, and a slight turn while she sits at the counter.

The gzip payload begins with five little-endian uint32 values for the
far-plane start, far-plane end, laptop end, phone start and vertex count,
then the four ASCII bytes `KSA2`. One byte per vertex indicates how far
back to copy a corner. Zero takes the next 13-byte record from the
literal block following this reference array. Each byte in the literal
is a delta from the previous literal modulo 256, initially zero.
KSA2 groups literal byte fields into 13 contiguous lanes of equal length.
The decoder also reads legacy KSA1 interleaved records. Both paths write
directly to the same typed attributes. Repacking the checked-in geometry
reduced the gzip stream from 239,320 to 171,444 bytes. The codec test
checks the 2,187,720 original bytes and the GPU attribute hashes recorded
before repacking. Refresh fixtures only for reviewed geometry changes. The final RGBA 512² plate contains
laptop daylight, laptop lamp, phone daylight and phone lamp visibility.
Publish the updated decoder and geometry together.

The visible model is selected for each frame by a single draw range. A
narrow or portrait layout and a coarse primary pointer get a handset.
The final push keeps the screen above the clip plane even in landscape.
The cover photo uses fixed glass-space coordinates. Labels are drawn into
the keyboard atlas so their opacity can fall separately from the artwork.
Do not scale the glass with the viewport.

At `#work`, the doorway opens into a two-shot scroll from Osaka to Kyoto.
The displayed time marks the story, independent of shop opening hours.
`gallery.tsx` loads the handoff script with the portfolio. Keep its observer
on `.asagiri` so mounting happens before reaching the desk. A single
scroll clock drives both captions and the sunrise. Turning off motion
switches to manual controls. The original cases and archive follow intact.
