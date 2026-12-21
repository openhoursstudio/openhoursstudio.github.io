# A red thread through Tokyo

A visitor moves from a stained-red moon above a wet street to a folded crane over Tokyo, descends through a lantern-lit alley, follows the closing order to a supplier and browses the portfolio. A clock reveals the shop opening at sunrise before the studio contact link. Japanese is primary. A business owner must be able to skip directly to work or contact.

## The suspended crane

Wagasa keeps its shape as the lens closes. The red paper crane hangs on a short cord measured from the second canopy rib. Project the brass tip using the canopy transform and the same CPU drift used by the water and fabric shaders. The body, leaf, scarf and droplets have different time scales. The woman stays on her mark. A shift of weight travels from the hips to the grip. Wind travels from the knot to the ends of the ribbons.

The crane is the same faceted object throughout. Copy the paper canvas onto the thread layer while travelling, then restore the normal services canvas at the landing. Never let both draw over each other. The tiny sway is time dependent until release. The flight after release must be identical on reverse scroll. The premiere test compares the two actual canvas projections within half a pixel.

## The people we meet

Measure the first section from the top of `.flight` in heights of `.vista`. Measure later stops from `.walk`. These are landmarks for manual review, not autoplay timings. Scroll controls camera position. People have independent clocks and continue moving when the visitor stops. The illustrated cast and dialogue are fictional.

| Section | Height | What to try |
| --- | ---: | --- |
| Flight | −1.58 | Look under the second brass rib. The paper crane is still hanging from a cord. |
| Flight | −1.04 | The cord has released and the canopy leaves the frame. Scrub from here past the services title and back. The bird must stay visible. |
| Flight | 1.42 | Wait for the red umbrella to approach or wave first by tapping it. Check the planted feet, the pause in the wet reflection and the bow before the walker resumes. |
| Flight | 2.8 | Touch the cat. The head tilts, eyelids close, an ear moves and the tail follows. |
| Flight | 3.39 | Tap two different places on the wet ground. Move forward while the second wave spreads. The centre stays on the pavement. |
| Flight | 4.18 | Touch the large lantern. The capped shade, brass and halo swing together about the hanger. |
| Flight | 6.8–7.1 | Allow 12 seconds for the full exchange, then touch either person or press the toast control. The looks change before the glasses lift. Let the arms settle before repeating. |
| Flight | 7.63 | A car crosses the lattice behind the last stool. Reverse through the beam. |
| Flight | 8.32 | Pause as the bartender meets your gaze and bows. With sound on, listen for the welcome and invitation to sit. Moving a few pixels backwards must not restart either line. |
| Flight | 9.44 | Look for the rolled egg layers, the wisps above the plate and the grain of the counter. |
| Flight | 10.06 | Tap the pint. Watch the surface tilt and the small bubbles rise underneath the foam. |
| Walk | 3.72 | The Hotaru cook pauses at the counter and bows before returning to work. |
| Walk | 6.97 | The second pedestrian uses the other hand and says good morning. The caption must clear the route selector and sound button. |
| Walk | 8.22 | The Kaede barista looks up, welcomes the visitor and returns to the cup. |

Check both languages and sound off as well as on. The action below the frame doubles as a keyboard target. The morning prompt moves to the top. Dragging through a target must not activate it. In reduced motion the static shop alternatives remain available. No shop action requires a greeting.

### Facial review

For the [scan and cloth pass](source/SCANS.md), watch the cheek and the outside edge of the eye during a smile and look for a soft rebound of the scarf as the pedestrian stops. Reverse at the same point. The scarf should not take the long route back or move a second time in the reflection pass. Observe the elbow fabric during the toast. The shoulders and cuff must follow the arm while the glass stays in the hand.

Check the [six facial rigs](source/PORTRAITS.md) under the actual lanterns. In the alley the reflected pedestrian can use the simplified silhouette. The street camera always shows the detailed performer, including a complete hand at the peak of the wave. Watch the direction of the eyes, the join between the hair and the neck, and the hand on the umbrella shaft. Check both sleeves when the regulars raise their glasses. Skin, eyebrows and lids should stay attached at the bar's focus change, on both sides of travel 1.23. At the counters look for the fingers wrapping around the stirring spoon, bowl and cup. With a failed WebP decode the same performers should still be present in the same poses.

At 7.04 stay still through both sides of the conversation. Look for a separate jaw rhythm on each side of the toast. At 8.32 the bartender looks up before the bow and speaks twice. Wait three seconds. Check the mouth closure on the last syllables of いらっしゃいませ and the pause before お好きな席へどうぞ. Jump directly to 3.72 of the next walk, then visit 6.97 and 8.22. A cold first frame at the next counter must not consume the welcome. Scrub through the threshold both ways. Enable sound only after checking the silent version.

The source is the edited Japanese soundtrack. The 12 sets of 50 Hz controls in `articulation.json` contain 964 samples in total. Channels are jaw, spread, rounding and lip closure. The mouth anticipates the vowel nucleus by 22 ms. Pose handles begin 60 ms before the edit. The audio handle is 50 ms. Keep the difference when comparing the two clocks. The English interface retains the same spoken Japanese.

Run `npm.cmd --prefix assets/bh/source run test:performance` for delayed frames, muted timing, interruption, latency and the measured upper-body tracks. Pass the preview URL with a trailing slash to `node assets/bh/source/acting.cjs` to exercise the full exchange. That test observes actual audio starts and submitted WebGL mouth controls in a touch viewport. It cannot certify hardware audio latency or sustained performance on a particular phone.

## Life on the street

The entrance tilts high enough to see occupied rooms above the lanterns. A red umbrella echoes the opening frame. The pedestrian walks towards the visitor at 1.1 metres per second between greetings, with a planted foot during the support phase. The 1.11 and 1.17 second strides reuse a captured cycle, with a two-link knee solve and heel or toe contact on the ground. Use the street clock for sway and gait and native scroll for the camera. Do not retrace the gait when the user scrolls backward. The umbrella and its reflection fade together before the camera can overtake the figure. Re-entering the top wipe resets this encounter.

After the vending glass the operator briefly looks down and left towards the cat, then drops to pavement level. Stay near 2.8 flight heights to see the ears turn, the gaze follow and the tail move. Curtain shadows pass at different intervals. Warm steam rises from the food stands. In the later walk, check the flower pails and the record sleeves at 11.62 and 16 walk heights. At 20.26, a seven-car local service passes on the viaduct between the buildings. Its clock resets inside the record shop. The track uses forced perspective and shares the skyline draw.

The existing visible-scene clock also drives the new details. The alley test checks the time reaching the GPU during a pause and after a reversal. There is no extra animation loop. Depth bands skip distant fine geometry. The large lantern uses its finer profile after the pull to the drain cover. Keep the original draw and triangle limits when changing these assets.

## Focus and camera motion

The opening, five walks and counter move use stabilized tracks in dolly.js. A symmetric three-pass filter smooths position and unwrapped gaze separately. The horizon stays level. Walking displacement, bob and artificial roll have been removed from the lens, including the other five rooms. The path is sampled from scroll position so a reversal has no catch-up animation. The ticket reader keeps its pause and the screen takeover retains its original timing.

Direct scrubbing still follows native scroll. A tap on a stop starts a bounded, interruptible trip to that shop. Recalculate the target against the current frame dimensions during the trip, so a late load or font refresh cannot strand it halfway. A new gesture, key, page transition or motion preference change aborts the trip. The walk test holds back the logo until navigation starts with WebGL disabled. It also checks keyboard interruption on desktop.

The taking lens in focus.js renders the street and product shots into the same depth and color textures that the bar reuses. It works in diopters, measures along the camera axis and rejects depth samples that would bleed the foreground into distant lights. The focus passes from the vending glass to the iron cover, then to the lantern. Leave enough depth at the doors. At the bar the focus moves from the plate to the near surface of the glass. Labels and controls stay outside the lens. The morning booth retains its separate background cache.

On compact screens the new filter takes up to five aperture samples instead of twelve and limits the blur radius. The eco path skips the new post effect and keeps the existing simplified bar lens. At the first door the two reflections and two uses of the same optical target register as four offscreen draws in the test probe, or three in eco mode. No new fullscreen framebuffer is allocated for each room.

Run `npm.cmd --prefix assets/bh/source run test:tracking` for the mathematical path checks. It evaluates 1,001 equally spaced poses in both directions for each of nine tracks. Compare within each set because the rooms use local coordinates. Peak displacement, angle and field-of-view changes are per scroll sample. For real-time performance use the browser tests and physical phone checks below.

## Light continuity through the street

- Start low on the wet pavement. The sakura cover, baskets, pipes and umbrella stand give scale to the reflected lanterns. Use the Sumi texture for relief, surface variation and cedar. Use the cheaper reflection mesh and limit the street's indexed geometry to depth bands around the eye.
- Meet the lantern at the doorway. The bar's baked visibility holds the shelving in shadow while the shoji catches the moving cool light. Preserve the threshold in both directions.
- Hotaru and Kaede share the Machiya shader. Their Blender sets frame the bowl and coffee. Keep the counter props clear of the vertical mobile copy. Hanabiyori and Onkei share a small library of curved geometry for floral and mechanical details.
- Return to a warmer sky. At the final booth two separately sampled light directions keep the window and the lamp distinct. Save the optical background buffer for desktop. Mobile renders the room and steam directly.

Test on phones before claiming a frame rate. Check fast reversals at each door, sustained scrolling after warm-up, resuming from the lock screen and reduced motion. The compact test counts draw calls and triangles averaged per sampled animation tick on the street canvas. It does not measure phone thermals or GPU time.

## Shot ledger

Numeric positions from descent to interior are viewport heights from #next at a stable viewport size.

| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| Heading | Lead | First paint | 760 ms | Masked two-line reveal | The second line starts 85 ms later |
| Gate and moon | Establish | First scroll | Sticky hero run | Track the woman and follow a brass rib down to its suspended crane. Let the knot slip before the first wingbeat | Hero text clears before the lens moves through it |
| Crane | Lead | Skyline enters | Until the alley appears | Folded wings open in perspective, the camera banks and the paper folds back to a point | The filament terminates at the bird’s breast |
| Descent | Lead | 0.58 heights | To 1.33 | Bank past the wires as the crane folds | Ember and skyline clear the frame |
| Vending machine | Detail | 1.33 | To 2.78 | Move left to the drinks and the cold light on the cans | The camera rotates back to the paving |
| Rain and lantern | Lead | 2.78 | To 5.36 | Follow the reflections inches above the wet stone, then rise beside 営業中 | Keep the words below the shade on mobile |
| Kōshi | Transition | 5.55 | To 5.98 | Watch the timber and ribbed glass separate | Reach the shoji through the open leaves |
| Regulars and shoji | Lead | 5.98 | To 7.7 | The last two stools come into focus before the headlight crosses the lattice | Red tail light recedes as the camera turns |
| Counter | Establish | 7.7 | To 8.75 | Follow the lanterns past the maple to the bar | Drift eases before the push in |
| Dashimaki | Detail | 8.75 | To 9.65 | Approach the warm plate and follow the steam | Widen briefly in portrait to cross to the drink |
| Glass | Lead | 9.65 | To 10.37 | Settle on the etched glass | The phone enters as the camera draws away |
| Order | Lead | Bar enters | Product pin | Phone tilts into position, the signal leaves the shop and arrives at the receipt | Receipt acknowledgement follows delivery |
| Work | Lead | Gallery enters | Card traversal | Travel along the frame, reveal the concept artwork | Preview control switches to the actual desktop and phone layouts |
| Archive | Browse | Work exit | Native scrolling | Filterable 23-project shelf and six live clocks | Use arrow keys, controls or touch |
| Daybreak | Reveal | Clocks exit | 06:00 to 07:00 story time | An aperture opens on the shop | Separate the story clock from local time |
| Eclipse | Resolve | Footer enters | 1.09 viewport heights | Ease out from the corona, write the line, hold for contact | Direct enquiry link also available while zoomed |

## Materials and camera

- Indigo wet streets, scarlet lacquer, restrained cyan highlights. The skyline sits below the folds. No additional light source competes with the crane.
- The crane uses a procedural triangulated paper shell, a folded beak, two independent wing hinges and a perspective camera. Sharp folds have warm thin edges, while low faces fall into oxblood. The ground plate stays separately lit. Transparent canvas ignores pointers.
- Native scrolling owns the clock. Recalculate anchors after font, language and viewport changes. No wheel interception. The first shot retains its portrait composition. Keep desktop artwork to the right of the copy, and place the figure above the service links on phones.

## Midnight to morning

- One scroll coordinate drives street visibility, the folds, the WebGL camera, the typography and the opening iris. The street uses the fraction of travel inside the pinned vista. The eye advances about thirteen metres along the street axis, with a detour to the vending machine. The portrait variant raises the lantern above the copy.
- The alley is a modeled street in metres. Two static geometry batches in yokocho.js hold 22 storefronts, street signs, cables, utility poles, curb drains, bamboo, crates and the far gateway. A four-panel atlas supplies the recessed facades. Sign lettering is drawn into a local canvas atlas. The surrounding 22 shades use shared instanced meshes. The large 営業中 shade is a separate ribbed lathe with a procedural washi and ink map. Its cord pivots at the support. Rain is one line batch.
- Four bounded volumes in rain-light.js integrate scattered light from the street lamps along the viewing ray. These are local light shafts with depth rejection and distance haze, without full-scene volumetric shadows. The wet road projects a second view mirrored about y=0. Stone relief, puddles and rain ripples perturb the projected UVs. The mirror omits trim, rain and light shafts, using a low-poly proxy for the main lantern. New geometry below street level would require a clip plane.
- Compact targets use up to 810k pixels and 1.58 DPR. The ordinary desktop preset uses 1.46M and 1.55 DPR. Wide displays (at least 1920 physical pixels across, fine pointer) can reach 3840 × 2160 at up to 2 DPR. Slow frames lower the budget and select compact shading. Screen dimensions below 3.4M physical pixels request multisampling. The reflected street uses a separate smaller target.
- Load the renderer when scrolling starts or the vista is nearby. Only the camera and math modules are shared with the crane. The canvas covers the fallback after a successful frame, returns to artwork on context loss, then repaints on restoration. The skyline and dawn storefront use still artwork. The bar photograph remains available for motion-off, missing model support and context loss.
- Without WebGL the artwork and text remain. Pausing motion or using a short viewport separates the services and alley into static blocks. The clock aperture opens on a photograph of the raised noren. No video player or remote assets are required.

## Lighting and the shop threshold

- The 1124.5svh flight includes 1024.5svh of sticky travel. thread.js maps this to travel = (run - 0.583) / 5.65, then carries the vista under the product. dolly.js samples nonuniform cubic Hermite curves for the eye, subject, lens angle and bank. The portrait curve keeps both the lettering and the glass in frame. Keep the ratio in alley.cjs in sync when changing the pin.
- weather.js bakes the fixed geometry on layer 2 to a 16-bit depth texture once, then again after context restoration. The map is 384×1536 in compact mode or 704×2816 on the larger preset. Four filtered comparisons shade the road and shop surfaces. The main lantern has a separate analytical soft shadow. The timber, glass and wet paving share a seeded noise field. Five instanced steam plumes rise along the street.
- The 22 smaller lanterns swing from their fittings with a different phase per cord. Main lantern shading uses an ink texture, paper grain, edge light and a cap falloff. Rain, leaves, steam and ripples follow the scroll pose. Stopping holds the shot and the WebGL renderer sleeps.
- door.js captures the room into a GPU texture at the sill, draws the exterior, clears depth and projects the capture between two sliding leaves. Wood, glass ribs, rain and brass share one Blender mesh. The jamb fills the frustum before the exterior pass stops at 0.956. noren.js remains the decoder fallback. A second lens, sharing the same renderer, keeps the street camera available for picking.
- izakaya.js shades the bar in display space. A reflected camera draws the near props into a small texture. The distant row uses silhouettes in that pass. The main render includes all bottles and writes depth. A final lens pass uses the distance to the subject and a mip chain for focus, plus screen-space spill from five pendants. Compact uses at most six extra lens taps and 29% mirror dimensions, desktop ten taps and 42%. Sharp pixels skip the blur loop. The final pass samples a coarse mip for local glow. The two opaque batches share a geometry. Restrict its draw range during the mirror pass, then reset it for the colour pass.
- night-air.js shares a single instanced pass between seven pinned panels, three steam plumes and five optional desktop light shafts. Panel indices come first and write opaque colour. Later instances add light with zero alpha. They depth-test against the room without overwriting the focus depth. Compact uses the first ten instances. Keep the plate centres, top rail and window grid in sync with izakaya.py.
- The car is represented by two light fields behind the window and their projected spill. The screen-space timings come from the same travel coordinate as the camera. The gentle rig sway goes to zero at each track endpoint. The noren covers the change of camera coordinates. Motion freezes with scroll, including steam and wind, so reversing or jumping to an anchor requires no catch-up.
- The glass shader in optics.js reads a static Cycles panorama from the counter. It models the pint with a circular cross-section and two refractions. The indices are 1.34 for the beer and 1.51 for clear glass. Absorption changes with the optical path. This approximation cannot show newly moving objects in the panorama. The separate mirror camera still updates the lacquer reflection. Keep the centre (0.62, 0.226 in XZ), heights and radius in sync with drink() in izakaya.py.
- The stamp and condensation move with the glass. Bubbles follow travel. A second fine layer is disabled on compact devices. The vending pane projects the view ray into the cabinet's local frame. Both use a deterministic droplet pattern. Use the orthographic counter map for contact shadows and the analytic spots around the footrests.
- `street-window.mjs` trims invisible leading and trailing blocks of 96 triangles on the perspective street pass. The bounds include 10 cm of padding for panel motion. The reflection path keeps its original range. `test:visibility` checks the bounds of rejected triangles at 320 camera positions. The test preview averaged 83,554 street triangles at 390×844 and 92,477 at 1280×800 including the visitors. The idle test measures elapsed browser time to the first ambient draw after release. A fixed count of six frames could outlast the 205 ms hold on slower systems.
- The preview pan across the bar averaged 86,729 triangles per rendered frame at 390×844 and 96,725 at 1280×800. The base room uses five passes including compositing. The two regulars share one more draw and the bartender adds at most one. Counts vary slightly with time spent on each pose. The shoji test compares bright blue pixel counts before, during and after the crossing and repeats the peak on reverse scroll. alley.cjs checks the bytes, actual rendered frames, reversals and compact mode after a deliberately slower sequence of events. Irregular input can also trigger adaptation. This check does not measure phone GPU time.
- The 924-frame, 24 fps review captures start at #next plus 0.25 heights. Inspect the machine at 4–6 s, street at 7–14 s, crest at 15–17 s, headlights at 20–22 s, steam at 27–30 s, lager at 32–33 s and receipt at 37–38 s. Test reversal separately. Capture pacing is scripted. On cold entry a poster may appear until the renderer initializes.

## Static elements

Navigation labels, form actions and prices stay readable. The portfolio links work with or without the preview control. With reduced motion or pause enabled there is no pinned travel, ambient loop or hover tilt.

## Feel check

Scrub both ways at the point where the red thread reaches the folds and when the order reaches the supplier. Check direct anchor jumps and a rapid reversal. A screenshot cannot establish frame pacing on a physical phone.

## Five stops after midnight

PROPAGANDA demonstrates two uses for LINE. The first shot lets visitors edit an Open Hours order and see the distributor receipt. In the next shot a shopkeeper can try a guest reservation with a local logo and name. The route and transactions are illustrative. No order, logo, message or reservation leaves the page.

One native scroll position drives ten reversible crossings after the bar. Keep both sets in memory. Load the ramen bar and café on approach to the first bar, then the florist, listening booth and last coffee shop after position 4. Hotaru has a separate dish batch. The three hot drinks or dishes use independent steam draws. Two quiet rooms share the same approach to baked shadows. Each room has an independent still. Discrete mouse-wheel pulses ease over a short interval. Direct seeks and touch drags keep native positioning.

### Cue sheet

Positions are measured in sticky frame heights after #walk. Durations are scroll distances unless marked in ms. Source landmarks are the named functions in source/ so edits do not invalidate line numbers.

| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| Street machine, taps.js shopTaps | Lead | Earlier alley travel 0.205 | 0.182 travel | Camera inspects the prices, tap any of 27 slots | Shelf and hit plane share the printed transform |
| Selected can, walk.css serve | Support | Drink chosen | 300ms | Drops above the selector | Appears with price |
| Brand preview, examples.tsx Mini | Lead | −0.26 | 1.88 | Handset settles beside the name and palette | The booking example stays in the bar |
| First exit, second-shift.js | Support | 1.6 | To 2.43 | Track away through cedar doors | The bar stays in view behind the leaves |
| Alley camera, second-shift.js lanes | Lead | 1.94 | 1.59 | Turn to the left storefront at Z −7.40 | Vermilion door at 3.53 |
| Ticket machine, hotaru.js pose | Lead | 3.93 | 0.21 hold | Face the ten choices | A selection carries into the queue stub |
| Bowl and stub, route.js positionInWalk | Lead | 4.05 | 1.88 | Push past steam to the counter and pull back | The ticket number changes only on input |
| Return to the lane | Lead | 6.26 | 1.65 | Back out, turn right toward Z −14.42 | Walnut door at 7.91 |
| Latte, kaede.js pose | Lead | 7.91 | 2.79 | Arc towards a green cup in morning light | Stamp card settles under or beside the saucer |
| Maple stamp, walk.css stamp | Support | Stamp earned | 230ms | Stamp lands once | Count changes immediately |
| Flower shop | Lead | 12.26 | To 15.06 | Move left through a green frame at Z −18.95 | Tap the bouquet to step through pickup slots |
| Record shop | Lead | 16.65 | To 19.45 | Face the deck at Z −22.12 | Press play to spin the label at 33⅓ rpm |
| Asagiri lane | Lead | 19.45 | To 21.28 | Leave the deck and approach the left door at Z −26.65 | Inside appears between the rails |
| Morning booth | Lead | 21.28 | To 24.9 | Arc over the table to the notebook, square up with the display, push in | The virtual display loses focus before the live #work controls take over |
| Return | Action | Footer home link | Up to 2550 ms | Start fast and coast to a stop | Wheel, touch, pointer or keyboard cancels the flight. Reduced motion returns directly |

### Motion at rest

- The hero uses a separate visibility-gated clock. The scarf, coat, maple leaves, atmospheric streaks and individual droplets keep moving without changing the scroll pose. Impact events drive stereo rain on paper. At close range the red surface shows fibre, moving water and drops leaving the ends of its 28 ribs.
- At street level the view advances in scroll units. Weather, steam and passing light have their own time in seconds. A visible scene schedules a slower draw at rest. The stage releases its timer when it leaves the frame or the document is hidden. In the bar, one event controls the speed and direction of both the car lights and the stereo pass.
- The model streams add 15,640 source triangles for Wagasa, 25,088 for the handset, 62,610 for the bowl and 48,440 for Asagiri. Counts describe the exports before instancing, reflection or steam. Invisible shops stay out of the active render except for a paired render at a doorway. Mobile pixel budgets and runtime quality reduction still apply.
- foley.js uses filtered noise, tuned transients and moving stereo sources for the rain, steps, sliding doors, latch, bell, traffic and local interactions. It starts only when sound is enabled. No audio download or microphone is involved.

The route control stays still so repeat taps land. Lettering and prices move with their surfaces, without separate entrance animations. The modal editor opens without moving the reading position. Reduced motion removes the pin and leaves all five primary demos in document order. The bar editor works locally, uses only a small bitmap in React state and never transmits an image, reservation, queue request or loyalty record.

For the feel check scrub at both sides of 1.94, 3.53, 6.26, 7.91, 10.70, 12.26, 15.06, 16.65 and 19.45. Look for an uncovered frame, a mismatched door side, a frozen reflection, or a button appearing over the moving door. Repeat after changing language, after editing a logo, and at mobile browser chrome expansion. Code cannot establish frame pacing on a physical handset.

## Direction references

- [GO TOKYO, Omoide Yokocho](https://www.gotokyo.org/en/spot/63/index.html), [Tokyo’s decorated covers](https://www.tokyoupdates.metro.tokyo.lg.jp/en/post-498/) and [vending in Japan](https://www.japan-experience.com/plan-your-trip/to-know/traveling-japan/vending-machines) informed the props, drainage covers, cool and warm price bands, and narrow framing.
- [Codrops camera paths](https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/) and [Merouane Bali’s 3D portfolio](https://tympanus.net/codrops/2025/01/21/the-journey-of-creating-a-3d-portfolio/) informed the camera stops and integration of readable HTML over the scene.
- [Lost in Parallel Universe](https://exp-lost-in-parallel-universe.lusion.co/) informed the use of procedural detail. The set geometry, shaders, signs and actions here are local.

- [Unseen engineering notes](https://unread.unseen.co/the-symphony-of-vines-dev-insights-c284cc4e8aa0) informed the camera path, geometry detail and independent timing of the layers.

- [Zero Tech by Lusion](https://lusion.co/projects/zero_tech/) for linking spatial movement to an explanation of software.
- [mount’s PERFECT DAYS project](https://mount.jp/en/projects/perfect-days/) for transitions grounded in the place and pacing of the story.
- [The Symphony of Vines](https://symphonyofvines.unseen.co/) for a continuous journey through changing environments.
- [Codrops on cinematic GSAP scenes](https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/) for the separation between a scroll clock and a camera path.
