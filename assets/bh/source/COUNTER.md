# Inside the shops

Five speaking roles use the [Digital Reality Lab HSRD-100](https://huggingface.co/datasets/digitalrealitylab/HSRD-100) LOD1 scans, 2025, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [the public credits](../CAST.txt), [motion sources](GESTURE.md), and [street visitors](VISITORS.md). All performances are fictional. Two of the people seen outside also appear in indoor roles in different captures.

| Role | Scan | Source archive SHA-256 |
| --- | --- | --- |
| Bartender | HSR0042-Body-018 | e6465892644894ddd43ca0205327c33d8f0aee3994a66bfd53f70198e4c4f78f |
| Kei | HSR0040-Body-037 | 7bc87b6938691a0bf537b867429b8279cc5c2090a2cb3632ef587d203b26aa8c |
| Nao | HSR0015-Body-023 | bf11d248945efb31e523ad1bee07c0bdf4fa9d0fc81217a288a7ee96ddfdd8bb |
| Hotaru | HSR0023-Body-017 | ff08db840cff8e57cb99a66b559f4f3b4fe7bef2636bc9926db0f0144ade5c38 |
| Kaede | HSR0028-Body-058 | c8819682a3bc34b35250e0b336d0f6fd5aa1fd022ecb565b281b71868a77a7d3 |

## Close portrait pass

Run the standard capture steps below before this pass. Keep the original SCN1 set and original registered NPZ/radius data outside the public site. From this directory, with Blender 5.3 and the scan tools installed, use the following sequence. `BH_COUNTER` contains the five source directories and the standard projection and contact studies. `SCN_MASTERS` must be a separate, immutable input directory produced by contours.py. The three SCN1 masters at commit `9a1bbd8` can also be used.

```sh
python -B counter-bake.py "$BH_COUNTER" --portrait
python -B portrait-depth.py "$BH_COUNTER"
blender -b --factory-startup -t 4 --python-exit-code 1 --python sewn.py -- "$SCN_MASTERS" ..
blender -b --factory-startup -t 4 --python-exit-code 1 --python bar-tailoring.py -- "$SCN_MASTERS" ..
npm run test:portraits
npm run test:visitors
npm run test:drape
npm run test:performance
node build.cjs
```

* The second pass casts fresh rays into each LOD1 source. It writes 1152 × 768 tiles to the hitomi/detail study directory. The full atlas is 3456 × 1536. The mobile atlas is 1728 × 768. Keep the last numeric panel independently filtered to avoid wrapping pressure masks across the hand.
* The five 81 × 89 range corrections in portrait-depth.mjs are generated from the high-resolution range and 55 × 43 loft. Each value uses a signed, square-law nibble. The relief is reconstructed once per mesh and only applied to newly inserted face points. Keep the seam open at the lips. No frame performs remeshing. The dense head has 13,864 triangles for the host, 14,142 for the cook, 14,414 for the barista and 28,540 for both guests together. This is an approximation of the scan.
* The dual index buffers use the same material and one draw. Display the focused range above 134 projected pixels on wide screens or 226 on narrow ones, leaving at 113 and 194 respectively. A head outside the frame no longer qualifies on the basis of a visible sleeve alone.
* The umbrella rig shares kanpai.bin and chef.bin requests with the bar and cafe. crossing.mjs reverses the seated transform for Nao at night and projects Kaede's standing scan onto the return crossing. Their geometry, UVs, eye calibration and hair guides all follow the same casting. The pose uses the walking, gaze and speech clocks under the original canopies. Mirror, missing plate and missing atlas paths retain the original silhouette. The phone carriers still use their own body scans. None of the people represent the business owners.
* Check a complete turn, a closing blink, a vowel, a bow and a hand on the glass. Inspect the kit on a physical iPhone and midrange Android before release. A desktop WebGL run with touch emulation only measures that desktop GPU.

## Tsugi full-body fit

The five indoor actors use the completed Kasumi plates at `5c84318`. The two
seated actors are mirrored in the KNP layout. Work in a shared Y-up frame in
millimetres, then transform the bind back to the original seat before packing.
The separate Blender master uses metres, positive Z up and the original
seated or service pose for each actor. Do not feed fitted plates through a
second time. Start from the three original gzip files for every iteration.

Run this example in `assets/bh/source` with Blender 5.3. Keep the staging
directory outside the site. Substitute your Blender executable as needed.

```powershell
$work = Join-Path $env:TEMP ('tsugi-' + [guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path $work
git -C ../../.. archive --format=tar --output="$work/input.tar" 5c84318 assets/bh/kanpai.bin assets/bh/bartender.bin assets/bh/chef.bin
tar -xf "$work/input.tar" -C $work
blender -b --factory-startup -t 3 --python-exit-code 1 -P tsugi-groom.py -- "$work/assets/bh" "$work/hair"
blender -b --factory-startup -t 3 --python-exit-code 1 -P tsugi-neck.py -- "$work/hair" "$work/join"
blender -b --factory-startup -t 3 --python-exit-code 1 -P tsugi.py -- "$work/join" "$work/out"
blender -b --factory-startup "$work/out/Tsugi.blend" -t 3 --python-exit-code 1 -P tsugi-check.py
```

Append a folder of registered PNGs to the `tsugi.py` command for a packed
face study. The five file stems are listed under `PHOTOS`. Textures for
this study have no effect on the exported plates. Keep the attribution in
`../CAST.txt` with the study. After validation, install only the three
`.bin` files in `assets/bh`, run `node build.cjs` and check the six suites
listed under Kasumi plus `test:alley`. Keep the old source plates and
Blender outputs out of the web directory.

- The groom pass shapes the crown and hair ribbons. Keep the guide roots
  under the surface. The loader seats the cheek strands on the actual
  scanned chart before adding the compact and full draw ranges.
- The second pass fits the neck and collar separately. Keep the skin
  transition below the chin and check a profile during a turn. In the
  body pass, a continuous normal field spans the two upper sleeve caps
  and their shirt panels. Short-range Blender BVH rays bake only local
  garment occlusion. The moving props retain their own live shadows.
- Each armature has one root and 24 deform bones, up to four influences
  per vertex. Select the corresponding ARM_ object in Pose Mode. Frame 1
  is the bind, 28 is an FK demonstration, and 61 is the return. The
  browser has its own recorded motion, fingertip contacts and facial rig.
  The FK demonstration is for inspecting the weights, not a web clip.
- The web renderer retains the analytic joint chains and bakes the
  clavicle or shin influence from the Blender weights into bits 1–7 of
  byte 15 in the 16-byte vertex. Bit 0 and the value 1 for detail-only
  vertices are preserved. Cached Kasumi data defaults to zero. The
  loader reconstructs the weights at curved midpoints. 248 near splits
  moved from flat back panels to the legs. No additional draw range,
  material, map or vertex is needed.
- `counter-motion-test.cjs` compares the output of the real vertex shader
  with and without the projected weights, checks both seats on the toast
  and samples plants, grip, neck extension and mouth closure. Check the
  two mobile quality levels. Walking only through the first part of the
  alley will not load the later rooms until progress exceeds 1.3. Go to
  `#walk` before waiting for all of the shop readiness flags.

## Kasumi close-up pass

Start with the three finished Aya plates `kanpai.bin`, `bartender.bin` and `chef.bin` in commit `dc48350`. Keep them in a separate input directory. The corrective pass is a single sculpt on the original bind pose. Applying it twice distorts the silhouette.

```powershell
blender -b --factory-startup -t 4 --python-exit-code 1 -P kasumi.py -- AYA_INPUT KASUMI_OUT
blender -b --factory-startup KASUMI_OUT/Kasumi.blend -t 2 --python-exit-code 1 -P kasumi-check.py
```

For a textured Blender study append the registered PNG folder (`$env:BH_COUNTER`) to the first command. Keep that study outside the public build. Check each head in material preview. Its four controls are the neutral capture, fitted jaw and cheek, mandible swing, and malar lift. Keep the fit at one when trying the last two shapes. These controls demonstrate the silhouette on the unsplit 55 × 43 grid. The site's shader also handles gaze, the split lips, teeth, hair and speech. No additional blendshape buffers are fetched at runtime.

- Install only the three packed outputs under `assets/bh`. The sculpt leaves the original indices, registered eye rows and lip edges intact. It also updates the shading normals. In `close-focus.mjs`, fade out the residual of the pre-fit scan at the lower jaw.
- Verify `npm run test:performance` on both atlases and check the upper, middle and lower lid rows. A valid eye should remain ordered throughout closure. Check a frozen half blink from both seats as well as the frontal gaze in the cafe. A texture test alone cannot rule out a screen-space crease.
- Run the additional `drape`, `visitors`, `portraits`, `tracking` and `visibility` tests. Rebuild with `node build.cjs`. Use the integration tests in the final section on both a local server and the preview as appropriate. Check the turned guest's underside of the chin, contact at the raised cuff and collar, and the standing hosts' shoulders.
- Play back several entry and return passes on the target hardware. Shoulder and sleeve responses approximate soft cloth with separate time constants and pinned boundaries. Real phone heat, dropped frames and touch latency need device testing.

## Aya fitting and pose checks

Start from the four compressed character plates in commit `79c68bf`. Keep an untouched copy in `ORIGINAL`. The second sleeve pass expects the exact original seam indices. Avoid applying the passes over their own output. `INNER` must be a separate folder containing copies of the original chef.bin and bartender.bin. `OUT` should be an empty scratch folder. Run the commands from this directory with Blender 5.3.

```powershell
blender -b --factory-startup -t 4 --python-exit-code 1 -P ame-coat.py -- ORIGINAL OUT
blender -b --factory-startup -t 4 --python-exit-code 1 -P aya-raglan.py -- ORIGINAL/kanpai.bin INNER/kanpai.bin INNER/Seated.blend
blender -b --factory-startup -t 4 --python-exit-code 1 -P atelier.py -- INNER OUT
```

Inspect the five local neck and collar studies in OUT/Cervical.blend. The fixtures are in metres. Rotate the neck and head bones in pose mode to inspect the two attachment bands. These fixtures reproduce the bind geometry and approximate the bone weights. The deployed pose uses the curved transport in cervical.js, including jaw, gaze, swallowing and torso motion. Seated.blend shows the guest garment fit before the final collar pass. Keep both .blend files outside the public site.

- Compare each new SCN1 or KSA2 plate with its input. Posture and garment vertices change while source indices and seam IDs remain stable. Install only the four revised .bin files into the parent directory.
- The street forearm uses a transported basis through the elbow. The proximal section is pinned to the rotating coat. The wrist retains the greeting and umbrella anchors. Run `npm run test:visitors` to sweep the actual sleeve shader and check winding, continuity and hand contacts.
- For the seated pair, carryDrink in raglan.js joins the elbow and wrist with a tangent-continuous centreline. `npm run test:performance` also samples diameters across 62 real rings on both actors, including interruptions during a toast. Check cuff and forearm diameter against the unscaled model. Their tolerances are tighter than the folding sleeve's.
- At load time hair-roots.mjs projects tapered strips onto the actual skin triangles. The 112 new guides and 48 adjusted guides reuse the existing attributes and materials. Verify the compact and distant ranges with `npm run test:portraits`. A slight grain can remain on edge-on strands. The low tier prioritises the two bob silhouettes.
- Run `npm run test:drape`, `npm run test:tracking`, `npm run test:visibility` and `node build.cjs`. Check the production programs and dialogue poses using the browser integration suite below. Compare the same camera and beat for both builds, including full sleeve extension and the bartender's bow. The sleeves and wool are fitted to the existing prop paths and gestures. A new movement or uniform needs new contact checks.

## Street and counter fitting

Keep untouched copies of the previous KSA2 and SCN1 plates. The two garment refits below consume the outputs of the existing fitting pipeline once, before packaging. Do not feed the refitted plates back into their own scripts. From this directory, with a separate input and output folder, run the following commands.

```
blender -b --factory-startup -t 4 --python-exit-code 1 -P rain-tailor.py -- ORIGINAL OUT
blender -b --factory-startup -t 4 --python-exit-code 1 -P seated-raglan.py -- ORIGINAL/kanpai.bin OUT/kanpai.bin
blender -b --factory-startup -t 4 --python-exit-code 1 -P street-hands.py -- OUT/StreetHands.blend
```

* Replace the two packaged plates with the outputs. The hand authoring script also writes street-hands-data.mjs. Its loader reuses existing slots and leaves the inexpensive reflected silhouette in place. Test contact on both exposed hands and check the seam at the cuff.
* The outer coat blends the shoulder and wrist frames along the sleeve. The counter shoulder geometry follows the upper back. Both wrists and the glasses retain the original timing. The adjustments operate on a limited rig. They do not simulate cloth collisions or resolve arbitrary new poses.
* salon.mjs fits the existing ribbons and rounds the underlying cut where the compact index range drops the fine tips. Verify the lower bob in profile as well as head-on. A strip can still read as a hard edge in a macro shot.
* Keep one initialized colour path for headLight and underCanopy. Draw oral surfaces in the outer material branch. Chrome on D3D previously issued X4000 on both paths. The materials suite treats that diagnostic as a failure.
* passing.mjs steers the two walkers toward opposite pavement edges on their own foot clocks. The analytical tangent turns the rig. Eight-point integration preserves forward stride speed. Picking, the two cameras, pavement occlusion and the greeting focus pull share the resulting world position.
* Warm the linear render-target programs before the walk and after the streamed plates have joined the scene. A deep link that skipped the skyline receives a single 1×1 offscreen street draw to settle ANGLE's deferred compilation. Never send that draw to the display or keep the target alive.
* sampleTravel uses bounded elapsed-time damping for small native scroll increments. Fast direct swipes have zero trailing displacement. The viewer with motion disabled and jumps between sections bypass smoothing. Test either side of a threshold on a reversal, including with touch emulation.

## Original scan workflow


## What moves

* Each head is rebuilt from its own surface, including the side profile, crown and original projected colour. A front orthographic fit using MediaPipe Face Landmarker on the clothed scans produced the anchor points saved in counter-fit.json. Coordinates are in metres, (-x,z,y) from the OBJ. They are enough to repeat the fit offline. Changing the cast requires new anchors. No detector is included in the browser.
* counter-bake.py creates a common angular chart, with extra resolution around eye and lip landmarks. counter_head.py fits the neck, splits the lip seam, adds recessed mouth geometry and follows the crown with tapered strands. For the face, kind 10 stores two 12-bit coordinates in place of dye, kind 12 interpolates the depth of the oral cavity, kind 13 is the close groom. Each head has 2,376 face vertices plus 52 for the mouth. The 11 opposing pairs share corners and use distinct V codes. Keep these triangles through every distance switch. The main hair mass follows the head. Tapered locks extend the full detail silhouette. Eyes use animated lid geometry and a moving iris sample from the same scan.
* Chest and leg sections measured from the five bodies are fitted to each character's tailored role costume. Arms, grips, collars, shoes and props are authored. Seated guests have rail and seat anchors. Staff have both legs behind the counter. Three pinned CMU performances drive additional hip, shoulder and knee channels. The bartender steps and toasts are procedural. Contact compensation keeps the mixing spoon, glass, cup and bowl attached to the hands.
* The Japanese recordings feed the existing four articulation curves and the corrective texture. The ten indoor clips also drive the cadence of gestures. A paused audio context releases speech. The audience receives one face atlas through the wardrobe loader, 1440 × 640 at widths up to 800 CSS px or 2304 × 1024 otherwise. The coarse fallback has simplified features. No runtime inference, new animation loop, renderer pass or per-face texture request is needed.

## Movement at the counter

* cervical.py fits eleven rings per neck in Blender. The first rings sit below the shirt collar and the last ring enters the skull. cervical.js supplies a lower arc and an upper rotation shared by the skull, hair, eyelids and mouth. Interpolating angles along the neck keeps the width on turns. The look, nod, throat lift and listening tilt are scripted on the same scene clock as the counter performance. The eyes start turning before the head.
* counter-eyes.js registers each eyelid to its own face. Upper and lower margins travel different distances and roll forward during closure. The existing albedo atlas supplies the iris colour. A local tangent frame drives the catchlight and tear line as the lamp and viewer move. Full closure suppresses both. There is no separate eyeball mesh or simulation of eye muscles.
* grip.py stores the change from a firm grip toward release in RGB at 1/16 mm per step. Kinds starting at 32 address the finger and surface. Keep the fourth byte for ambient occlusion. digits.js reconstructs the material and uses the gesture, stirring or wiping phase to articulate each digit. Contact samples on the supporting hand stay pinned. This is a fitted performance for the existing props. Changing the vessel diameter requires a new fit.
* drape.js integrates paired garment panels with moving attachments, damping and capped separation. The yoke, belt and cuff seams remain attached. The elbow crease responds to compression and changes the highlight as the fabric turns. The simulation uses local constraints and authored folds. It does not solve general cloth self-collision. Each actor advances once per scene tick. Both detail levels share the result.
* To inspect the WebGL regression probes see cervical-check.cjs, digits-check.cjs and counter-eyes-test.cjs under test:performance. Check the frame rate sweep and seam anchors with test:drape. The probes use the exported buffers and production shaders. The three compressed indoor mesh files total 633,686 bytes. No new texture requests or draw passes are required.

## Skin, hair, hands and dialogue

* counter-bake.py samples each source scan before mesh reduction. dermis.py subtracts a wider low-pass surface, then packs two signed slopes and a curvature signal in the unused sixth panel of counter.webp and counter-small.webp. Each actor gets a square inside that panel. R and G follow the registered U and V axes. B darkens creases. The padded border is neutral. These maps use display-graded colour and numeric data together. Keep flipY off and do not enable automatic sRGB decoding on this atlas.
* counter-skin.js transports the surface normals with the posed face. Wide and narrow reflections approximate diffuse skin oil and the wet lip line. A cooler doorway fills shadows opposite the paper lanterns. A separate warm response approximates transmission at the ears. The projected footprint fades out subpixel detail. Tests compare opposite lamp angles and check that the surface at a distance converges to its low detail version.
* counter_groom.py adds 48 tapered locks on each short cut and 56 on each bob. The compact draw range skips them. groom.js keeps a filtered directional highlight on the underlying hair on both settings. The hair uses the head transform. There is no per-strand solver.
* counter-mouth.js shapes the existing 52-vertex cavity with articulation. Tooth spacing, enamel, occlusion and tongue are procedural surface details. They share the jaw timing. The cuticle and raised nail bed in grip.py follow the finger during flex. On compact geometry an underlying marker retains nail colour. The fingertip dome costs two more triangles per digit.
* The packed actor files are 146,706 bytes for the bartender, 271,216 for the seated pair and 215,764 for the two hosts. The compact atlas is 114,096 bytes and the full atlas is 351,512 bytes. The two atlas sizes are alternatives. Deploy the rebuilt atlas, geometry and runtime together. Use test:performance for hand-detail-test.cjs, counter-mouth-test.cjs and counter-skin-test.cjs.

## Contact, local light and expression

* contact-bake.py reads the packed meshes in Blender, measures the grip at both pressure extremes and writes contact.npy. dermis.py packs the five angular masks in the final free 256 by 256 area of the existing atlas. Rebuild the masks when the grip, vessel or packing changes. Start with the checked-in binaries and repeat after exporting the new ones. The second atlas pass reuses the PNG and radius plates in the scratch folder.
* cast-contact.js follows the grip, moving utensils, cloth and chin in local space. contact-set.js softens the shadows under the forearms and cups as they lift and grounds the seated pair and dish stacks. Keep these landmarks in sync with changes to the set. room-reflection.js approximates each room's bright sources in the reflected direction, including passing traffic. The skin, eye, fabric and glass responses differ. This costs shader operations and a grip lookup on the vessel, with no new maps, mesh passes or live reflection captures.
* counter-expression.js layers asymmetric cheek, brow, lid, nose, chin and lip actions over the existing voice and gaze rig. Check shut lids and the lip seal before approving changes. The expression shapes and light sources are artist-directed approximations.
* Run test:performance for cast-contact-test, contact-set-test, room-reflection-test and counter-expression-test. Test the speech cues in the integrated site with test:acting. Inspect the face at rest, on an open vowel and after the line ends. Scrub in both directions through the toast and check finger pressure, cup highlights, wrist lift and seat contact.

## Breathing, balance and listening

* The four lines in encounters.js play once per arrival. performance.js exposes the active line and its age on the same clock as the mouth. With audio enabled this uses the output timestamp when available. When muted it uses elapsed scene time. Clear on leaving the conversation, interrupting for the toast or suspending the tab. Do not loop reactions with the 13.46 second motion footage.
* aizuchi.js follows the pauses of the existing Japanese recording. Nao acknowledges Kei's greeting and his comment about the room. Kei nods on her reply. When Nao recommends the rolled egg she looks down first, followed by Kei. The toast interrupts the exchange. If the lines change, retime the response envelopes and the lip curves together.
* eyelines.js maps the partner's eyes, lips, glass, dish or camera into the posed head frame. The dish target is the plate at (1.454, 1.074, .21) from izakaya.py. Refit the target if the set changes. Pupil movement is limited by the eye region of the scan. Contact naturally ends beyond the turn limit. The reconstructed target is an approximation, especially during turns.
* respiration.js gives each of the five actors a different breathing cycle. The abdominal wall leads the rib cage and the clavicles follow. Speech releases the breath and a short pause bridges consonants. The yoke solver reads the same channels. seat-balance.js changes pressure under the seated pair before their shoulders follow. The same uniforms move the shadows on the cushions. Secondary motion is evaluated on existing meshes with no extra passes or media.
* Run test:performance and test:drape before reviewing a change. counter-motion-test.cjs includes interrupts at four points in the final line plus the regular toast. The checks cover the rim and base centres, feet, elbow and grip. eyelines-test.cjs measures fixation from reconstructed optical axes. The values describe the rig, not perceptual accuracy. test:acting checks both the speaker and the listener using Web Audio starts and actual GPU uniform uploads. For a manual pass, hold on the pair for 12 seconds with sound enabled, then revisit, interrupt on 卵焼き, and check that the pair turn together without snapping back to the dish.

## Rebuild

Use Python with NumPy, SciPy, Numba and Pillow, Blender 5.3 and the existing npm lockfile. Unzip each verified Scan-LOD1 archive under a scratch path in its own pose folder, with the OBJ and diffuse PNG named as in the archive. Do not publish the downloads or the Blender studies. Work in this source folder. Set the same BH_PORTRAIT_SOURCE and BH_BLENDER_PLATES used in PORTRAITS.md for the outdoor performer.

```powershell
$env:BH_COUNTER = 'D:/scratch/indoor'
$out = 'D:/scratch/counter-export'
python scan-sections.py $env:BH_COUNTER
blender -b --factory-startup --python-exit-code 1 -P contact-bake.py -- $env:BH_COUNTER
python counter-bake.py $env:BH_COUNTER
python counter-motion-bake.py --check --source D:/scratch/verified-cmu
foreach ($model in 'chef','kanpai','amagasa') {
  blender -b --factory-startup --python-exit-code 1 -P "$model.py" -- $out
  if ($LASTEXITCODE) { throw $model }
}
node actor-lod.cjs $out
blender -b --factory-startup --python-exit-code 1 -P counter-fit-test.py -- $out
blender -b --factory-startup --python-exit-code 1 -P grip-test.py -- $out
blender -b --factory-startup --python-exit-code 1 -P digits-test.py -- $out
blender -b --factory-startup --python-exit-code 1 -P groom-test.py -- $out
foreach ($model in 'chef','bartender','kanpai') {
  Copy-Item "$out/$model.bin" ../
}
blender -b --factory-startup --python-exit-code 1 -P contact-bake.py -- $env:BH_COUNTER
python counter-bake.py $env:BH_COUNTER --reuse-plates
npm run build
npm run test:performance
npm run test:drape
npm run test:portraits
```

In Material Preview the cropped albedo is packed in the studies. Select the Expression control to inspect the sliders. The final lighting, speech and time-dependent cloth are in WebGL. counter-motion-test.cjs samples the actual loaded facial vertices by WebGL2 transform feedback across the five actors and checks planted feet, seats, elbows and grip frames using rig landmarks. For browser integration set BH_TEST_ORIGIN to an isolated origin including the trailing slash and run test:acting, test:materials, test:alley, test:encounters and test:walk. Monitor the per-render count in the alley test. During the glass insert, both groups should be culled. Mobile Chrome emulation verifies rendering, interaction and workload only. Test sustained FPS, thermals and audio latency on a real iPhone and Android before rollout.
