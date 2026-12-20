# A red thread through Tokyo

A visitor moves from a stained-red moon above a wet street to a folded crane over Tokyo, descends through a lantern-lit alley, follows the closing order to a supplier and browses the portfolio. A clock reveals the shop opening at sunrise before the studio contact link. Japanese is primary. A business owner must be able to skip directly to work or contact.

## Shot ledger

| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| Heading | Lead | First paint | 760 ms | Masked two-line reveal | The second line starts 85 ms later |
| Gate and moon | Establish | First scroll | Sticky hero run | A push into the gate releases a red filament | Hero text clears before the lens moves through it |
| Crane | Lead | Skyline enters | Until the alley appears | Folded wings open in perspective, the camera banks and the paper folds back to a point | The filament terminates at the bird’s breast |
| Alley | Lead | Crane recedes | 22–100% of skyline pin | Camera banks between paper lanterns and passes the open sign | Keep the vanishing point behind the main lantern |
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

- One scroll coordinate drives street visibility, the folds, the WebGL camera, the typography and the opening iris. The street uses the fraction of travel inside the pinned vista. Its camera moves forward ten units while banking off axis, holds, then passes the right edge of the large lantern. The portrait variant raises the lantern above the copy.
- The alley is a modeled street in metres. Two static geometry batches in yokocho.js hold 22 storefronts, street signs, cables, utility poles, curb drains, bamboo, crates and the far gateway. A four-panel atlas supplies the recessed facades. Sign lettering is drawn into a local canvas atlas. The surrounding 22 shades use shared instanced meshes. The large 営業中 shade is a separate ribbed lathe with a procedural washi and ink map. Its cord pivots at the support. Rain is one line batch.
- Four bounded volumes in rain-light.js integrate scattered light from the street lamps along the viewing ray. These are local light shafts with depth rejection and distance haze, without full-scene volumetric shadows. The wet road projects a second view mirrored about y=0. Stone relief, puddles and rain ripples perturb the projected UVs. The mirror omits trim, rain and light shafts, using a low-poly proxy for the main lantern. New geometry below street level would require a clip plane.
- On narrow or coarse-pointer devices the camera buffer is capped at 530k pixels and 1.32 DPR. The reflection uses 29% of each dimension with three filtered taps, and scattering uses five samples. The larger preset caps at 1.46M pixels and 1.55 DPR, with a 43% reflection, five taps and nine samples. Sustained slow steps reduce both buffer axes to 76% and select compact shading. Scroll drives rain, pose, ripples and the return trip. There is no independent animation loop in the alley.
- Keep the renderer import near the vista. Only the camera and math modules are shared with the crane. The canvas covers the fallback after a successful frame, returns to artwork on context loss, then repaints on restoration. The skyline, bar interior and dawn storefront use still artwork.
- Without WebGL the artwork and text remain. Pausing motion or using a short viewport separates the services and alley into static blocks. The clock aperture opens on a photograph of the raised noren. No video player or remote assets are required.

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
