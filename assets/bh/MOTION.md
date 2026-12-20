# A red thread through Tokyo

A visitor moves from a stained-red moon above a wet street to a folded crane over Tokyo, descends through a lantern-lit alley, follows the closing order to a supplier and browses the portfolio. A clock reveals the shop opening at sunrise before the studio contact link. Japanese is primary. A business owner must be able to skip directly to work or contact.

## Shot ledger

Numeric positions from descent to interior are viewport heights from #next at a stable viewport size.

| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| Heading | Lead | First paint | 760 ms | Masked two-line reveal | The second line starts 85 ms later |
| Gate and moon | Establish | First scroll | Sticky hero run | A push into the gate releases a red filament | Hero text clears before the lens moves through it |
| Crane | Lead | Skyline enters | Until the alley appears | Folded wings open in perspective, the camera banks and the paper folds back to a point | The filament terminates at the bird’s breast |
| Descent | Lead | 0.58 heights | To 1.33 | Bank past the wires as the crane folds | Ember and skyline clear the frame |
| Vending machine | Detail | 1.33 | To 2.78 | Move left to the drinks and the cold light on the cans | The camera rotates back to the paving |
| Rain and lantern | Lead | 2.78 | To 5.36 | Follow the reflections inches above the wet stone, then rise beside 営業中 | Keep the words below the shade on mobile |
| Noren | Transition | 5.36 | To 7.19 | Pass through the indigo cloth | The crest hides the switch at 5.98 heights |
| Shoji | Lead | 5.98 | To 7.7 | A gust reaches seven indigo panels as headlights sweep behind the lattice | Red tail light recedes as the camera turns |
| Counter | Establish | 7.7 | To 8.75 | Follow the lanterns past the maple to the bar | Drift eases before the push in |
| Dashimaki | Detail | 8.75 | To 9.65 | Approach the warm plate and follow the steam | Widen briefly in portrait to cross to the drink |
| Glass | Lead | 9.65 | To 10.37 | Settle on the etched glass | The phone enters as the camera draws away |
| Order | Lead | Bar enters | Product pin | Phone tilts into position, the signal leaves the shop and arrives at the receipt | Receipt acknowledgement follows delivery |
| Work | Lead | Gallery enters | Card traversal | Travel along the frame, reveal the concept artwork | Preview control switches to the actual desktop and phone layouts |
| Archive | Browse | Work exit | Native scrolling | Filterable 23-project shelf and six live clocks | Use arrow keys, controls or touch |
| Daybreak | Reveal | Clocks exit | 06:00 to 07:00 story time | An aperture opens on the shop | Separate the story clock from local time |
| Eclipse | Resolve | Footer enters | End of document | The red signal returns to the rim of a solar disc | Contact remains actionable throughout |

## Materials and camera

- Indigo wet streets, scarlet lacquer, restrained cyan highlights. The skyline sits below the folds. No additional light source competes with the crane.
- The crane uses a procedural triangulated paper shell, a folded beak, two independent wing hinges and a perspective camera. Sharp folds have warm thin edges, while low faces fall into oxblood. The ground plate stays separately lit. Transparent canvas ignores pointers.
- Native scrolling owns the clock. Recalculate anchors after font, language and viewport changes. No wheel interception. The first shot retains its portrait composition. Keep desktop artwork to the right of the copy, and place the figure above the service links on phones.

## Midnight to morning

- One scroll coordinate drives street visibility, the folds, the WebGL camera, the typography and the opening iris. The street uses the fraction of travel inside the pinned vista. The eye advances about thirteen metres along the street axis, with a detour to the vending machine. The portrait variant raises the lantern above the copy.
- The alley is a modeled street in metres. Two static geometry batches in yokocho.js hold 22 storefronts, street signs, cables, utility poles, curb drains, bamboo, crates and the far gateway. A four-panel atlas supplies the recessed facades. Sign lettering is drawn into a local canvas atlas. The surrounding 22 shades use shared instanced meshes. The large 営業中 shade is a separate ribbed lathe with a procedural washi and ink map. Its cord pivots at the support. Rain is one line batch.
- Four bounded volumes in rain-light.js integrate scattered light from the street lamps along the viewing ray. These are local light shafts with depth rejection and distance haze, without full-scene volumetric shadows. The wet road projects a second view mirrored about y=0. Stone relief, puddles and rain ripples perturb the projected UVs. The mirror omits trim, rain and light shafts, using a low-poly proxy for the main lantern. New geometry below street level would require a clip plane.
- On narrow or coarse-pointer devices the camera buffer is capped at 530k pixels and 1.32 DPR. The reflection uses 29% of each dimension with three filtered taps, and scattering uses five samples. The larger preset caps at 1.46M pixels and 1.55 DPR, with a 43% reflection, five taps and nine samples. Sustained slow steps reduce both buffer axes to 76% and select compact shading. Scroll drives rain, pose, ripples and the return trip. There is no independent animation loop in the alley.
- Load the renderer when scrolling starts or the vista is nearby. Only the camera and math modules are shared with the crane. The canvas covers the fallback after a successful frame, returns to artwork on context loss, then repaints on restoration. The skyline and dawn storefront use still artwork. The bar photograph remains available for motion-off, missing model support and context loss.
- Without WebGL the artwork and text remain. Pausing motion or using a short viewport separates the services and alley into static blocks. The clock aperture opens on a photograph of the raised noren. No video player or remote assets are required.

## Lighting and the shop threshold

- The 1124.5svh flight includes 1024.5svh of sticky travel. thread.js maps this to travel = (run - 0.583) / 5.65, then carries the vista under the product. dolly.js samples nonuniform cubic Hermite curves for the eye, subject, lens angle and bank. The portrait curve keeps both the lettering and the glass in frame. Keep the ratio in alley.cjs in sync when changing the pin.
- weather.js bakes the fixed geometry on layer 2 to a 16-bit depth texture once, then again after context restoration. The map is 384×1536 in compact mode or 704×2816 on the larger preset. Four filtered comparisons shade the road and shop surfaces. The main lantern has a separate analytical soft shadow. The timber, glass and wet paving share a seeded noise field. Five instanced steam plumes rise along the street.
- The 22 smaller lanterns swing from their fittings with a different phase per cord. Main lantern shading uses an ink texture, paper grain, edge light and a cap falloff. Rain, leaves, steam and ripples follow the scroll pose. Stopping holds the shot and the WebGL renderer sleeps.
- noren.js uses two subdivided panels with a shared vertex deformation and a canvas crest derived from torii.svg. At travel 0.956 the cloth covers the viewport and the outdoor render and mirror stop. The same canvas starts drawing the room behind the cloth. The lamps, shelf, counter and drink have separate depths. No second WebGL context or frame sequence. Without WebGL, the still alley dissolves directly into the bar.
- izakaya.js shades the bar in display space. A reflected camera draws the near props into a small texture. The distant row uses silhouettes in that pass. The main render includes all bottles and writes depth. A final lens pass uses the distance to the subject and a mip chain for focus, plus screen-space spill from five pendants. Compact uses at most six extra lens taps and 29% mirror dimensions, desktop ten taps and 42%. Sharp pixels skip the blur loop. The final pass samples a coarse mip for local glow. The two opaque batches share a geometry. Restrict its draw range during the mirror pass, then reset it for the colour pass.
- night-air.js shares a single instanced pass between seven pinned panels, three steam plumes and five optional desktop light shafts. Panel indices come first and write opaque colour. Later instances add light with zero alpha. They depth-test against the room without overwriting the focus depth. Compact uses the first ten instances. Keep the plate centres, top rail and window grid in sync with izakaya.py.
- The car is represented by two light fields behind the window and their projected spill. The screen-space timings come from the same travel coordinate as the camera. The gentle rig sway goes to zero at each track endpoint. The noren covers the change of camera coordinates. Motion freezes with scroll, including steam and wind, so reversing or jumping to an anchor requires no catch-up.
- The glass shader in optics.js reads a static Cycles panorama from the counter. It models the pint with a circular cross-section and two refractions. The indices are 1.34 for the beer and 1.51 for clear glass. Absorption changes with the optical path. This approximation cannot show newly moving objects in the panorama. The separate mirror camera still updates the lacquer reflection. Keep the centre (0.62, 0.226 in XZ), heights and radius in sync with drink() in izakaya.py.
- The stamp and condensation move with the glass. Bubbles follow travel. A second fine layer is disabled on compact devices. The vending pane projects the view ray into the cabinet's local frame. Both use a deterministic droplet pattern. Use the orthographic counter map for contact shadows and the analytic spots around the footrests.
- In the 390×844 simulated touch run the room after curtain release drew 83,934 triangles in five calls per rendered frame. The desktop run drew 84,704 in five. The shoji test compares bright blue pixel counts before, during and after the crossing and repeats the peak on reverse scroll. alley.cjs checks the bytes, actual rendered frames, reversals and compact mode after a deliberately slower sequence of events. Irregular input can also trigger adaptation. This check does not measure phone GPU time.
- The 924-frame, 24 fps review captures start at #next plus 0.25 heights. Inspect the machine at 4–6 s, street at 7–14 s, crest at 15–17 s, headlights at 20–22 s, steam at 27–30 s, lager at 32–33 s and receipt at 37–38 s. Test reversal separately. Capture pacing is scripted. On cold entry a poster may appear until the renderer initializes.

## Static elements

Navigation labels, form actions and prices stay readable. The portfolio links work with or without the preview control. With reduced motion or pause enabled there is no pinned travel, ambient loop or hover tilt.

## Feel check

Scrub both ways at the point where the red thread reaches the folds and when the order reaches the supplier. Check direct anchor jumps and a rapid reversal. A screenshot cannot establish frame pacing on a physical phone.

## Direction references

- [Unseen engineering notes](https://unread.unseen.co/the-symphony-of-vines-dev-insights-c284cc4e8aa0) informed the camera path, geometry detail and independent timing of the layers.

- [Zero Tech by Lusion](https://lusion.co/projects/zero_tech/) for linking spatial movement to an explanation of software.
- [mount’s PERFECT DAYS project](https://mount.jp/en/projects/perfect-days/) for transitions grounded in the place and pacing of the story.
- [The Symphony of Vines](https://symphonyofvines.unseen.co/) for a continuous journey through changing environments.
- [Codrops on cinematic GSAP scenes](https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/) for the separation between a scroll clock and a camera path.
