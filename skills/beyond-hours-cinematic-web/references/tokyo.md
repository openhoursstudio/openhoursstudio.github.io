# Tokyo field notes

## Training references and what to take from them

- [Lusion's studio interview](https://www.commarts.com/webpicks/lusion). They describe mixing real-time Three.js, pre-rendered Redshift film, masks, overlays and sound. Carry the continuity cues across the cut. Our renderer for the plates is Blender Cycles. This is an independent implementation.
- [Wawa Sensei, Blender lighting for Three.js](https://www.youtube.com/watch?v=w2XvGYxQiOk&t=657s). At 10:57 check the unlit display of fully baked colour. At [26:12](https://www.youtube.com/watch?v=w2XvGYxQiOk&t=1572s) inspect UV margins (16 px in the 4K example), at [31:01](https://www.youtube.com/watch?v=w2XvGYxQiOk&t=1861s) the timing of atlas denoising, at [49:21](https://www.youtube.com/watch?v=w2XvGYxQiOk&t=2961s) texture export and reuse. For our street we capture elevations and a neutral receiver rather than replacing entire materials with baked colour.
- [PixelicaCG, skin](https://www.youtube.com/watch?v=CEHXcS0Bv2E&t=635s). At [12:51](https://www.youtube.com/watch?v=CEHXcS0Bv2E&t=771s) inside AO becomes a thickness proxy. Inspect the [13:46 setup](https://www.youtube.com/watch?v=CEHXcS0Bv2E&t=826s) to tune thin regions locally. Do not blanket-tint the eyes or mouth red. Our runtime approximates transport with two baked masks, not ray-traced scattering.
- [Three.js Journey, baking and exporting](https://threejs-journey.com/lessons/baking-and-exporting-the-scene). Check normals and remove hidden geometry before committing to a long bake.

## Shot map

Start at /?lang=ja. Use the normal scroll through lane → Propaganda → Hotaru → Kaede → Hanabiyori → Onkei → Asa. Inspect both shoulders of each cut. The film query opens a review mode. Check docs/KOMICHI.md and docs/UTSURI.md before editing assets/bh/source.

- komichi/machi.py and takes.py own the master set and optics. Capture both lenses from geometry. The vertical master is 648 × 1188, 60 frames at 24 fps. Use finish.py with the same portrait flag and take names from its SHOPS list. Review the phone/ outputs before replacing assets/bh/komichi. Keep H.264 with a front-loaded index and test byte ranges.
- Map Blender (x,y,z) to Three (x,z,-y). night-survey.js maps Z from +6 to −30 along U. Façades are at X = ±2.48. Heights 6 to 0 run top to bottom. capture.py outputs two eras × two elevations plus a ground receiver for each era. pack.py mirrors the right wall once and pads strip edges. field.webp is sRGB, flipY false. Check mirrored text, ripples in rain-light.js and opposite-wall reflection in yokocho.js by moving sideways. Never apply the view transform twice.
- portrait-transport.py uses the local prepared, licensed heads. Keep the sources outside the public directory. The 672 × 352 mask is non-colour data. Keep atlas order, orientation and fallback in agreement with atelier.js and dermis.js. Validate five heads at both detail levels using counter-skin-test.cjs. For hair, project the tangent with the moving guide and attenuate subpixel glints. Compare resting and bowing poses.

## Rebuild and measure

From assets/bh/source/komichi with Blender 5.3, the prepared texture directory and a new scratch directory per revision (takes.py reuses existing frames). Render the lane first, then omit --shots and finish every take once approved. In PowerShell, run

```powershell
& $blender -b -t 6 --factory-startup --python-exit-code 1 -P capture.py -- "$stage/field" "$textures" --samples 36
python pack.py "$stage/field" "$stage/field.webp"
& $blender -b -t 6 --factory-startup --python-exit-code 1 -P takes.py -- "$stage/phone-master" "$textures" --shots -1 --portrait --width 648 --samples 14 --frames 60
python finish.py "$stage" lane --portrait
```

With the normal dependencies in assets/bh/source, run npm run build, node preview/media-range-test.mjs, node counter-skin-test.cjs and node silk-test.cjs. Serve the repository root with correct MIME types and HTTP byte ranges. Run node komichi-test.cjs with the test origin and a trailing slash. Check yoin-test.cjs and walk.cjs using BH_TEST_ORIGIN. Never publish source, raw models, plates in progress or local traces.

From repository root with the project's playwright-core installed and local Chrome:

```sh
node skills/beyond-hours-cinematic-web/scripts/pulse.cjs baseline http://127.0.0.1:18901/ 1
node skills/beyond-hours-cinematic-web/scripts/pulse.cjs read /path/to/pulse-baseline-1.json
```

Set BH_PULSE_DIR to a scratch directory or use the OS temporary directory. Labels accept letters, digits, dash and underscore. Use separate labels for each revision. The word read is reserved. Set BH_PULSE_START=hero for a full scroll from the hero. The default jumps directly to the flight as a cold-entry stress test. Never compare the two as if they were the same run. Rerunning the same label overwrites that trace. Repeat 3 times on the same hardware for comparisons. The probe samples requestAnimationFrame intervals at 393 × 829, DPR 1 and counts WebGL2 draws on .paper-lights. A covered interval can include a last outgoing frame. Inspect maxima and long tasks separately. A short fraction of dropped frames can still ruin the first turn. This test does not measure video decoder cadence or audio sync. Use the phone diagnostics for real playback. Reject shader errors, stale asset hashes or missing controls regardless of timing.

## Live portraits and first use on the Tokyo route

Use `assets/bh/source/portrait-film/README.md` to rebuild from the five registered HSRD-100 head studies. Keep the subject order 0042, 0040, 0023, 0015, 0028 consistent from the SCN1 cage through Cycles to the six-cell atlas. The last cell is empty. The reflection and umbrella silhouettes must stay live. Exclude eye wetness, moving lip edges and hair guides from the diffuse mix. Inspect the skin under the jaw and sides of the fringe on the phone crop, including a settled frame after the greeting.

On a first-draw stall, first check whether a compact integer attribute feeds a floating input. On the tested Windows ANGLE path, changing the layout made a large difference even after asynchronous compilation. Keep packed colours normalized, recover exact byte tags with `floor(value * 255. + .5)`, and check for CPU code that still calls getX. For signed folds, reject -128 before applying a 127 scale. For rig and skin, preserve the unmodified byte source for fitting, then wire exact float codes once. Prime detached probes against the actual fog, lights and linear target without mutating onBeforeRender or advancing any actor. Recheck after a clean reload. A trace of RAF intervals alone cannot identify the driver compiler.

From `assets/bh/source`, use `node skin-layout-test.cjs`, `node actor-program-test.cjs` and `node crease-test.cjs` before the journey tests. With the local origin running, use `node portrait-walk.cjs` for gestures, both viewports and reverse scroll. Set `BH_BLOCK_FILM=1` for a separate offline pass against the same origin. Check that five close-ups change with filmWeight and one draw per actor mesh is preserved. During benchmarks keep Blender, browser tests and builds idle. Keep a separate record of entry delay, the first block, the slowest interval anywhere and the calls behind an opaque cut.
