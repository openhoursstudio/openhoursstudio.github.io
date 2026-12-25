# Beyond Hours Studio · Tokyo after dark

The web implementation is the current design reference. The earlier Figma artboards predate the change of direction. Japanese is the default. Use the header or append `?lang=en` to preview English. The Open Hours product is at `/products/orders/`. Its interactive example never submits an order or talks to LINE.

## Tokyo light and cast profiles

The first door now passes camera position, aim and zoom into the bar at matched velocity. For the next five doorways, camera offset, focus and aperture follow the opening in both directions. Once the last jamb has left the view, the portal skips drawing the exterior, reflection and copy. The test in `threshold-test.cjs` checks 22 paths including exact endpoints.

* For the current close-ups, use the scan, wardrobe and crossing instructions in [COUNTER.md](source/COUNTER.md#close-portrait-pass) after producing the SCN1 masters. The close range adds measured relief to the foreground. The film decides when to use it from the projected size of the head. Run `npm run test:portraits`, `npm run test:visitors`, `npm run test:drape` and `npm run test:performance` in `assets/bh/source` before building the public runtime with `node build.cjs`.
* `contours.py <masters> <output>` takes **pre-contour** Blender exports after the KNP1/2 index and contact bakes. The directory contains `kanpai.bin`, `bartender.bin` and `chef.bin`. It fairs the registered scan in mm, pins seams, fits shoulders and neck, and ranks edges by curvature with a minimum-altitude guard. Each SCN1 envelope consists of four ASCII bytes, a little-endian 32-bit base length, one complete registered KNP record, and pairs of uint16 vertex indices. KIT1 wraps two envelopes. The five portraits share 6,128 new points between adjacent faces, generated once on decode. `contours.mjs` interpolates the actual 12-bit facial chart and preserves the old compact and background ranges. The near range stays one draw per mesh. The decoder accepts older plates. `street-curves.mjs` adds 2,620 near points across the three street rigs. Distant geometry and mirrors retain their original index budgets.
* `capture-radiance.py <hdr-dir>` needs NumPy and OpenCV. Place the [street](https://polyhaven.com/a/cobblestone_street_night), [restaurant](https://polyhaven.com/a/warm_restaurant_night) and [café](https://polyhaven.com/a/comfy_cafe) 1K Radiance originals in the directory under their asset slugs with a `.hdr` extension. The tool checks hashes, integrates RGB with spherical solid angles, projects diffuse irradiance into nine coefficients per channel, and extracts two directional highlights per room. `radiance.js` ships the coefficients. The alley pavement, skin and cloth use these captured sources alongside local lights. No HDR panorama downloads at run time. The shared film can use half-float up to 2.6 MP with renderable floats on desktop. Compact devices keep 8-bit sRGB and the same baked environment. Output is SDR.
* `pack-timber.py` builds the 512 px coated-pine material from the same CC0 Wood Table scan as the counter. It is a separate map for the street beams, doors and upper floors. See the header for the inputs. All four captures are credited in `assets/photos/CREDITS.json`.
* From this source directory run `npm run test:portraits`, `test:visitors`, `test:tracking`, `test:drape` and `test:performance` to check the curved surfaces, pose anchors, actual WebGL materials, speech aperture and threshold curves. The additional tests in `alley.cjs` cover context loss, fallback and the original street and bar triangle caps.

## A conversation at the counter

The six original character masters are Wagasa, Amagasa, Kanpai, Bartender, Hotaru and Kaede. Use the kit commands below to regenerate them. The browser adds the poses, procedural cloth, lighting and glass. `amagasa.js` has two wardrobe and gesture variants sharing one mesh. `kanpai.js` draws both adults together in one opaque batch. `chef.js` uploads the matching half of a shared file to each counter. The four optional street and shop character files total 713,093 bytes. Four shared maps add 188,270 bytes. Two additional full-body scans add 606,502 bytes including their textures. See [Street visitors and grip checks](source/VISITORS.md) for the HSRD-100 attribution, offline bake and pose tests. See [Scan transfer and cloth](source/SCANS.md) for the current pipeline, performance controls, credits and validation. See [Portraits](source/PORTRAITS.md) for the editable studies, CC0 sources, updated binary layout and checks. A separate 127,578-byte Wagasa kit supplies the woman, canopy, leaf and droplet. A failed optional plate leaves the base scene available.

`encounters.js` projects the object targets through the current Three.js camera. A ray through the ground plane locates water impacts. Press distance and scroll distance guard against drags. No input listener takes control of scrolling. `lanterns.js` advances the live clock, filters the hanging fixtures against both lenses and lowers the render budget under pressure. The regulars are excluded from the bar mirror and the tight glass shot. The original room stays under 85,000 triangles per render. The seated pair adds 12,499, 21,524 or 23,246 triangles and the bartender adds 6,268, 10,290 or 12,142. The background ranges keep the animated face triangles intact. The bar's index buffer keeps a prefix of faces pointing away across the full range of camera positions. Staying within these bounds skips 9,937 triangles on the main pass. Stepping outside restores the full range. Reflections retain their own range. See [review positions](MOTION.md).

Run `npm.cmd --prefix assets/bh/source run test:encounters` against the local site. For the isolated preview, pass its root URL including the trailing slash to `node assets/bh/source/encounters.cjs`. The test monitors submitted pose uniforms and audio buffer starts in Chrome, verifies the first greeting is not repeated, tests touch, pointer drag rejection and keyboard activation, and checks that muting stops new lines. No audio upload, speech service or phone microphone is involved. Use a real iPhone and Android phone to assess sustained frame pacing and heat.

### Reproducing the performances

- [Walk](source/CAPTURE.md) and [upper body](source/GESTURE.md) describe the four Carnegie Mellon trials, credit, checksums and rebuild procedure. Motion is embedded as a short loop for the legs, a staff bow and two paired conversation tracks. The hands stay on their authored targets. There is no BVH download at runtime.
- Five of the Blender masters use [acting.py](source/acting.py). In the Outliner select the object prefixed with `Expression`. Adjust jawOpen, mouthWide, mouthFunnel, lipSeal, blink, squint, brow and smile under Custom Properties. The eyes and mouth have separate surfaces. Drivers preserve the seal when opening the jaw and reduce squint during a blink. Kanpai has two rigs. The two street characters share one. The opening Wagasa is a different, non-speaking model.
- [facial.js](source/facial.js) evaluates the deformations in head space for both mesh levels. [portrait.js](source/portrait.js) handles gaze, blinks, warm diffuse wrap, occlusion and specular response. This is art-directed skin shading. Facial animation uses hand-set timing, amplitude and procedural eye movements. Only parts of the body motion use optical recordings.
- [performance.js](source/performance.js) advances the four speech controls from scene time when muted and from the scheduled Web Audio start when playing. A valid output timestamp is preferred, with bounded latency compensation as fallback. The two lines at the counter share an actor. Each guest at the toast has an independent cue. The existing render loop increases its update rate briefly during a line. A late frame samples the current pose directly.

### Reproducing the Japanese voices

The first sound opt-in loads one 166,893-byte synthetic Japanese reel. The page needs no account, remote synthesizer or microphone. Four independent 24 kHz mono PCM WAV takes were made in [Google AI Studio](https://aistudio.google.com/) using the speech tool. Fola voices the two street greetings and the café welcome. Knox voices the bartender and ramen cook. Ludo and Hali voice the two regulars. Scripts, names, cut points, level adjustment and fades live in `voices.py`. Regenerate in a scratch directory outside the published tree. For a retake, request conversational Tokyo Japanese with long silent gaps between lines and listen for clipping or extra words. Recut to the actual pauses.

```powershell
python assets/bh/source/voices.py $studioDirectory $ffmpegExecutable
# Re-align the vowel and closure marks in articulation.py on every retake.
# Requires NumPy and soundfile with MP3 support.
python assets/bh/source/articulation.py
node assets/bh/source/build.cjs
```

The script expects Fola.wav, Knox.wav, Ludo.wav and Hali.wav. It writes Tokyo.wav in the source directory of the takes and replaces the packed MP3 and `speech-cues.json` in this repo. The current file is 20.78 seconds. Update the duration assertion in `encounters.cjs` and subtitle/mouth timing if the edit changes. The bartender's two lines share one cue with the bow. The guard resets only on leaving the interaction zone. The score, weather and object sounds remain Web Audio cues.

### PBR sources for the counter and lane

Both maps use the [Poly Haven CC0 license](https://polyhaven.com/license). The source credits are in [CREDITS.json](../photos/CREDITS.json). Place the 1K JPGs from [Wood Table](https://polyhaven.com/a/wood_table) (diff, nor_gl, rough) and [Asphalt 01](https://polyhaven.com/a/asphalt_01) (nor_gl, rough) in a scratch directory. Preserve the upstream filenames such as `wood_table_nor_gl_1k.jpg`. Run `node assets/bh/source/lacquer.cjs <directory>` with sharp available to Node. The resulting 496,902 bytes are optional, with shader fallbacks and no additional render passes. Keep the originals outside the published site.

## Upper floors and shopfronts

The street runs in metres along negative Z with Y up in Three.js. `yokocho.js` owns the floor plan, shop signs and shared lantern anchors. The upper kit dresses twenty bays in five architectural styles. The lower kit includes canvas awnings, bamboo screens, paper signs, tiled food counters and flower buckets. The two specialty shop windows use the local artwork in `showcases.js`, sampled behind the frames with a small view-dependent offset. The shop-window artwork adds no image requests.

Run these Blender 5.3 generators from the repo root before the light bake below. Keep their scratch directory outside the public tree. Hanamise must run before Nokiba in the same directory. The latter incorporates the flowers before baking contact shade and sorting the triangles. The editable flower scene stays separate. Python writes coordinates and deformation tags. Animation itself runs on the GPU in the browser.

```powershell
$dest = '../beyond-temp/studies'
foreach ($name in 'hanamise', 'nokiba', 'uwakai', 'neko', 'amagasa', 'kanpai', 'chef') {
    blender -t 4 -b --factory-startup --python-exit-code 1 --python "assets/bh/source/$name.py" -- $dest
    if ($LASTEXITCODE) { throw "Blender failed for $name" }
}
node assets/bh/source/actor-lod.cjs $dest
if ($LASTEXITCODE) { throw "Actor range packing failed" }
# Ordinary Python in the build environment, outside Blender
python -m pip install zopfli==0.4.3
if ($LASTEXITCODE) { throw "Facade compressor unavailable" }
python assets/bh/source/pack-facades.py $dest
if ($LASTEXITCODE) { throw "Facade mesh validation or packing failed" }
foreach ($name in 'nokiba','uwakai','neko','amagasa','kanpai','chef','bartender') {
    Copy-Item -LiteralPath "$dest/$name.bin" -Destination "assets/bh/$name.bin"
}
```

Four optional gzip streams load after the base street plates. Each can fail independently. Inspect the four matching data attributes on `.paper-lights` for `ready` or `base`. A late static kit invalidates the shared shadow atlas. The pedestrian participates in the wet reflection. The upper floors, awnings and cat stay out of the mirror. Geometry cutoffs apply to perspective views only. Keep all occluders for the orthographic bake.

## Wet street and six interiors

Use Blender 5.3 from the repository root. Keep the editable studies outside the public directory. They contain model geometry and material studies. The web shaders, signs, animation, lighting and cameras complete the look in the browser.

```powershell
$dest = '../beyond-temp/studies'
foreach ($name in 'roji', 'pavers', 'light-study', 'counter-study', 'machiya', 'kissaten') {
    blender -t 4 -b --factory-startup --python-exit-code 1 --python "assets/bh/source/$name.py" -- $dest
    if ($LASTEXITCODE) { throw "Blender failed for $name" }
}
foreach ($asset in 'roji','bounce','sumi','counter-study','hotaru-set','kaede-set','kissaten') {
    Copy-Item -LiteralPath "$dest/$asset.bin" -Destination "assets/bh/$asset.bin"
}
npm.cmd --prefix assets/bh/source run build
```

The two facade streams include six timber entrances and twenty upper storeys. Retain their sorted depth bands for the visibility ranges. The lossless pack step verifies indices, ordering and size including the cat. New joinery in koshi.py moves with the two leaves. The master uses glass IOR 1.52. In the browser, glazing.js calculates the thickness and air gap in metres, projects the reflected facade and offsets the existing room capture through reeded glass. Drops live on the leaf, highlights live in the street. There is no additional scene render for the second image.

Street shadows reuse the leaf faces to make one 256 × 128 mask. Keep the planter locations and shop type masks in street-shadow.js aligned with yokocho.js. A passing umbrella attenuates direct streetlight. The interior fields in shop-shadow.js follow the existing curtain, traffic and room clocks. The cafe canopy is shared. For skin lighting, portrait-key.js expresses the source direction in the local moving head frame and uses measured landmarks. These are approximations, so recheck the occlusion when changing the cast, gestures or key light locations. The WebGL checks for glazing, foliage, lit rooms and skin are part of `npm run test:performance`.

The street light volume uses the current exported Roji, Uwakai and Nokiba geometry. Run the following **after** the previous copy. Repeat after changing lamp positions, the street builder or its static meshes.

```powershell
node assets/bh/source/street-study.cjs $dest
if ($LASTEXITCODE) { throw 'Street geometry extraction failed' }
blender -t 4 -b --factory-startup --python-exit-code 1 --python assets/bh/source/street-study.py -- $dest
if ($LASTEXITCODE) { throw 'Street bake failed' }
Copy-Item -LiteralPath "$dest/spill.bin" -Destination "assets/bh/spill.bin"
```

The node script extracts the two production mesh batches without launching a browser. Blender adds the Roji objects, road, upper floors and shopfronts. At each of 11,349 grid points it traces 192 rays and samples a second diffuse return at eligible opaque hits. Update the window and sign emission palette in street-study.py when changing the atlas.

The gzip stream contains two consecutive 13 × 9 × 97 RGBA8 volumes. The first stores square-root RGB and sky access. The second stores the first directional moment of the incident field and nearby visibility. Both share a single linear-filtered texture. Keep the origin, spacing and half-texel bounds in street-irradiance.js aligned with the bake. The loader in roji.js still accepts a legacy single slab or missing bake. Direct lights, weather and reflections stay dynamic. The rooms combine the previous visibility bake with local analytic return light in shop-light.js. The wet road reuses the existing overscanned mirror pass and changes the sampling directions with asphalt roughness and rain impacts.

Run `npm run test:performance` from assets/bh/source with Chrome installed to exercise the street volume, wet surface and shop shaders as well as the cast. Run `npm run test:tracking` to check framing and the reversible camera rails at fixed scroll increments. Those movement checks are independent of frame delivery time.

Regenerate `bounce.bin` with `light-study.py` whenever the Blender export of `yoi.bin` changes. It samples the checked-in geometry in vertex order. Keep the compressed streams as plain binary files. The browser decodes the inner gzip layer. Rebuild the runtime together with the streams when changing a binary layout. See [lossless shop mesh packing](source/KUMIKO.md) for codec tags, validation and transfer budgets.

With Chrome available and the local site running on port 8117, run `npm.cmd --prefix assets/bh/source run test:materials`. It traverses two street positions and six interiors at 390 × 844 and DPR 3, then corrupts optional detail streams locally and checks the base route. Another local pass keeps the models intact and supplies unreadable skin and cloth images. Pass a preview root with a trailing slash as the argument to `node assets/bh/source/materials.cjs` for the intact-stream test only. The original group of eight assets totals 1,263,889 bytes. The two facade files and the cat together are 102,644 bytes. Their cap is 104,000. The pedestrian, seated pair, bartender and two other staff share an 830,000-byte ceiling. The face colour and textile maps share a limit of 160,000 bytes. The captured relief and expression atlas share a separate 38,000-byte limit. This is a subset of the site's transfer size. For another local port set `$env:BH_TEST_ORIGIN` to the full local URL with a trailing slash. Local fault injection still runs with this variable set.

## Art direction

- The logo in torii.svg and favicon.svg combines a torii silhouette and the red point from the wordmark. The reference was the studio's Tokyo business card.
- Near-black #030C11, ivory #FFF8EC, signal red #FF344E, cyan #62F5F2. The display, body and technical fonts are self-hosted Unbounded, Space Grotesk and IBM Plex Mono. Japanese uses the platform's Gothic family.
- gate.webp and gate-mobile.webp are independent landscape and portrait compositions. bar.webp supplies the product fallback. The moving shot uses the custom Yoi model. sky3.webp, ramen.webp and coffee.webp extend the same palette to the skyline and concept cards. The alley and dawn shopfront complete the night shift. The eight original illustrations and two new material maps (shop-atlas.webp and stone.webp) are local WebPs. The portfolio screenshots are existing concept work.
- The animated hero loads the clean, AI-edited plaza.webp or plaza-mobile.webp and places a Blender model, instanced droplets and maple leaves over it. The original gate plates remain available when motion, decoding or WebGL2 is unavailable. A paper crane hangs from the second rib. The camera closes on the brass fitting. Its projection drives a swinging charm on the red thread canvas. On release the same bird opens its wings and glides into the services section. Its final pose aligns to the normal services canvas in either scroll direction. Native scrolling drives the camera, GSAP handles supporting animation and Three.js projects the crane geometry into a canvas. See the [shot ledger and direction references](MOTION.md). The footer mounts a shader only near the viewport. The motion control persists locally and reduced motion overrides it.

## Open Hours continuity

The studio keeps the Beyond Hours name. Open Hours is the ordering product and the original idea survives in the shop that stays open online. The 14 website concepts and nine LINE / QR experiences from the previous work index link to their original case studies and working demos. No original demo was overwritten. For new work, update the work index, the static shelf in index.html, its filter totals, and the smoke counts together.

The six clocks in the archive show local time, linking to concept work. They make no staffing claims. The services, ten-day website schedule, ownership terms, revision and conditional opening offer follow the existing Japanese service, about and FAQ pages. The shared studio.js prepares an email draft locally. The visitor chooses whether to send it. There is no new form backend.

## Component map

| Origin | Role |
| --- | --- |
| [affectUI](https://www.affectui.com/r/separator.json) | Separator in the order sample and [Card](https://www.affectui.com/r/card.json) for the portfolio |
| [HorizonX Drops](https://horizonx.so/r/ember-eclipse.json) | Ember Eclipse in the contact section |
| [Libraries.dev](https://libraries.dev/llms/border-beam.md) | border-beam around the receipt action |
| [Bencho](https://github.com/cabralorenzo/bencho/tree/main/blocks/image-accordion) | Accordion spring adapted for quantity feedback |
| [BoardUI](https://www.boardui.com/r/status-dot.json) | Tokyo clock dot with studio colors |
| [beUI](https://beui.dev/r/expanding-arrow-button.json) | Expanding arrow action and [TiltCard](https://beui.dev/r/tilt-card.json) with touch and reduced-motion guards |
| [Transitions.dev](https://github.com/Jakubantalik/transitions.dev/blob/main/cli/free/texts-reveal.md) | Texts Reveal timing and blur adapted to CSS keyframes |
| [Arc UI](https://uiarc.dev/r/animated-counter.json) | Localized rolling yen amount |
| [Kobra](https://kobra.systems/r/morphing-icons.json) | Menu icon extracted from the free morphing icons |
| [EvilCharts](https://evilcharts.com/r/recharts-bar-chart.json) | Recharts breakdown of case and single bottle counts |

See [source notices](source/lib/NOTICES.txt), [package notices](source/lib/PACKAGES.txt) and the font licenses in fonts/. Keep bundled headers. Registry components under source/lib are local copies adapted for a static site, with local imports and scoped CSS.

## From PROPAGANDA to the record shop

The live controls in handset.tsx use B350 sample data from the Open Hours buyer-site fixture. Tokyo starts at 24 × 1 case plus two singles for ¥6,100. Minato starts at 12 × 1 case plus two singles for ¥3,010. Edits take precedence over automatic scroll playback. The bottle image comes from the sample catalogue. No production service, customer account or LINE credential is used. handset-body.js loads a custom 83-part Blender model based on [published 15 Pro dimensions](https://support.apple.com/en-us/111829) and aligns an accessible HTML screen to its pose. The same renderer moves to the booking example.

The sound control starts a local Web Audio arrangement on user input and suspends in the background. Scroll speed adjusts tempo and each shop changes orchestration. Three arrangements share the same control and turntable state. [Kobra Sound](https://kobra.systems/components/sound) and [Motion spring follow](https://motion.dev/examples/js-spring-follow-cursor) informed the cues and reticle. The music is original. [Arc UI text reveal](https://uiarc.dev/components/text-reveal) informed the reversible character timing below Ember Eclipse. The closing type uses locally hosted Shippori Mincho 700 (Japanese line subset) and Cormorant Garamond 600 italic (Latin). See fonts/ for licenses. Extend the Japanese subset when changing the copy.

The last walk leads into a Japanese coffee shop, 純喫茶 朝霧. The screen switches to the actual portfolio, so links, filters and keyboard navigation work as usual. The two kissaten JPEGs are stills from the custom scene. The handset and notebook are independent studies. Their screens use the studio’s own content.

### Rebuild the scene assets

Run Blender 5.3 in background mode from the repository root. Keep the editable masters outside the public directory. The web shaders, procedural textures, movement and interaction are in source/, so a bare Blender viewport will look different from the site.

```powershell
foreach ($part in 'koshi', 'wagasa', 'ramen', 'handset', 'kissaten') {
  blender -b --factory-startup --python-exit-code 1 --python "assets/bh/source/$part.py" -- "../beyond-temp/$part"
  if ($LASTEXITCODE) { throw "Blender failed for $part" }
  Copy-Item -LiteralPath "../beyond-temp/$part/$part.bin" -Destination "assets/bh/$part.bin"
}
```

## Development

Serve the repository root with `python -m http.server 8117 --bind 127.0.0.1`. No build is needed for Pages. After changing files in source/, run the following from the root with Node and Chrome installed.

```powershell
npm.cmd --prefix assets/bh/source ci --ignore-scripts
npm.cmd --prefix assets/bh/source run build
npm.cmd --prefix assets/bh/source test
npm.cmd --prefix assets/bh/source run test:alley
npm.cmd --prefix assets/bh/source run test:walk
npm.cmd --prefix assets/bh/source run test:premiere
npm.cmd --prefix assets/bh/source run test:materials
npm.cmd --prefix assets/bh/source run test:tracking
npm.cmd --prefix assets/bh/source run test:performance
npm.cmd --prefix assets/bh/source run test:portraits
npm.cmd --prefix assets/bh/source run test:drape
npm.cmd --prefix assets/bh/source run test:visibility
npm.cmd --prefix assets/bh/source run test:visitors
npm.cmd --prefix assets/bh/source run test:encounters
npm.cmd --prefix assets/bh/source run test:acting
```

Commit runtime/ including scene.js and its hashed ES modules together. The alley renderer loads separately on first scroll or when the skyline approaches. The first draw prewarms the scene before the descent when possible. Without WebGL2 the alley retains its background and story. The gallery chunk loads near #work and preserves the static links until React mounts. The chart module is only loaded on the demo page. night.js is a plain script so that navigation, the language toggle and motion controls can operate independently of React. Use HTTP for ES modules. A disk-only preview cannot show all interactions.

Walk opens at #walk. Run `node assets/bh/source/walk.cjs https://YOUR-PREVIEW-HOST/` from the repository root to test an isolated preview. The check covers branding with a local test logo, slot selection, a simulated booking, tickets, stamps, reverse travel, language switches, short screens, reduced motion and blocked WebGL2. See [the motion guide](MOTION.md#five-stops-after-midnight) for the frame coordinates. All five shop demonstrations reset on reload. The check also exercises pickup, playback, both supplier carts and the contact reveal.

The premiere test accepts the same optional preview URL. It checks opt-in sound, umbrella impacts, idle motion, sliding doors, a car pass, the portfolio handoff, audio suspension and the decelerating home link. It measures the Web Audio graph and events. Listen on physical speakers separately.

The smoke test drives Chrome at 320, 390, 768, 1024 and 1440 pixels. It checks language retention, motion preference, menu, crane poses, forward and reverse jumps, trail, 3D lantern arrival and reversal, clocks, archive filters, contact validation and email draft, keyboard gallery preview, shader, receipt, totals, quantity controls, page errors and unexpected requests. Physical device review remains separate.

The alley test instruments the alley canvas in Chrome at 390×844 (touch, DPR 2) and 1280×800. It checks deferred textures, prewarming, the mirror pass, draw and triangle budgets, idle work, reverse travel, the overlapping door passes, indoor depth and mirror passes, missing model decoder, and context recovery when WEBGL_lose_context is supported. Run from a fresh page. The rAF figures describe the test machine, not sustained GPU throughput on a handset. Before release, scrub slowly and rapidly through #next on iOS Safari and Android Chrome, rotate, return from background, check motion off and inspect the frame timeline after several passes.

## Rebuild the Yoi scene

Serving the checked-in site needs no Blender installation. To edit the generated geometry, change source/izakaya.py. Run these optional commands from the repository root with the dependencies above, Chrome with Japanese fonts and Blender 5.3 on PATH. Use a fresh output directory for the masters. Rebuilding replaces yoi.bin, counter-light.webp, counter-shadow.webp and any same-named outputs.

```powershell
node assets/bh/source/print.cjs ../Yoi-review
blender -b --factory-startup --python-exit-code 1 --python assets/bh/source/izakaya.py -- ../Yoi-review
blender -b --factory-startup --python-exit-code 1 --python assets/bh/source/probe.py -- ../Yoi-review
```

printing.js draws the label atlas for the browser and the export. Yoi.blend packs the atlas, lights and camera. Yoi.glb carries the geometry and base materials. The generator opens that GLB in a fresh scene and checks object count, triangle count and bounds. Web lighting, focus, camera movement and reflections are implemented in JS. The seven wind-driven curtains, light sweep and steam are generated at runtime by source/night-air.js. They are absent from static exports. Standalone file edits are not automatically fed back to the web asset.

probe.py renders an orthographic shadow and bounce map of the 6 × 1.1 m counter and an equirectangular panorama at the glass. It works in memory and leaves the master untouched. Rebuild both maps when the layout or lighting changes. The two maps and yoi.bin are deferred until the alley renderer starts. The 750,000-byte test covers those three files together. It excludes shared JS, earlier assets and GPU texture memory.

The browser fetches assets/bh/yoi.bin for the geometry. The master has 1,364 meshes and 69,600 triangles. Web export omits hidden caps and excludes fine details from the mirrored batch. Serve its gzip bytes as an opaque binary without adding a Content-Encoding header for the inner compression. The decoded YOI1 payload has four batches in order (machine, counter, main pass only, reflected props). Each has two little-endian uint32 counts, 16 bytes per vertex and uint32 indices. Positions are signed 16-bit in 0.25 mm increments, then three signed byte normals, two UV bytes, a surface slot, RGB and a pad byte. Keep the decoder and exporter aligned. The web build is needed for JS changes only.
