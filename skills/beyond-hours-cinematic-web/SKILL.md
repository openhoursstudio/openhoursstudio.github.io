---
name: beyond-hours-cinematic-web
description: Match Blender Cycles renders, live Three.js/WebGL characters and reflections, and scroll-driven video handoffs on a cinematic mobile website. Use for Beyond Hours Studio, the Tokyo walk, or similar projects where the interactive route looks cheaper than the render, hair and skin lose detail, or entering a shop stutters.
---

# Beyond Hours cinematic web

Start on the visitor's default route. A separate gallery is useful for comparisons but cannot prove a fix to the walk. Read the repo's AGENTS.md and current plan. For this site use [the Tokyo walkthrough](references/tokyo.md) for precise file paths, training references, coordinate conventions and tests. Respect the project's design and preview boundaries.

## Work from paired frames

1. Capture the outgoing frame, midpoint and first interactive frame at the same viewport, scroll position and locale before and after the change. Include one phone portrait and one wide frame. Inspect wet highlights, shadow floors, sign legibility, people at the counter and whether interactive targets are actually reachable.
2. Identify the largest discontinuity. Check camera height, horizon, direction of travel, perspective and silhouette first. Correct blockers or missing depth before matching light. Keep the camera stable at rest and through a direction reversal. Preserve native scroll and reduce motion on request.
3. Choose a representation per element.
   - Fixed composition or complex fluid → render an optically framed loop per aspect family plus a matching poster. Check the first and last three frames for reversals. Keep audio on the same timeline where possible.
   - Static diffuse or bounced light → capture in Cycles once, with enough gutters for mip levels. Use unlit display for final shaded colour. For a live material, transfer only the intended lighting component. Preserve linear math, explicit colour spaces, stable world coordinates and roughness.
   - Interaction, silhouettes, moving reflections, eyelids and strands → keep depth, parallax and animation live. Register high-resolution baked details to the moving mesh. Test skin in warm side light, cool fill and backlight. Smooth model seams before adding detail.
4. Match exposure with small local changes. Preserve deep blacks, the colour of the key and the brightest practical lamps. Test double lighting, blocked shadows, haloing, texture swim and clipping at both ends of a transition.

## Make the handoff work on a phone

- Resolve the appropriate poster independently. Do not fetch every reel on entry. Reuse shared maps and the existing draw batches. If a signed map fails, keep the live material working. Make shader variants compile before they become visible where practical.
- Position each dissolve by scroll distance. Start decoding ahead of the reveal, wait for a drawable frame, and stop hidden draws only during opaque coverage. Keep the next live state ready in both directions. Never pin scroll to a network response.
- Verify slow load, aborted media, orientation change, reduced motion, data saver, rapid reverse and restored tabs. Verify shop actions as well as still frames. Compare traces with the same machine, warmup and browser, without rendering in parallel.

## Deliver evidence

Run the repo's shader and journey tests, then the included probe from the repo root. Report median and tail gaps, actual draw calls under a covered scene and any remaining cold stalls. A desktop touch viewport does not constitute a hardware iPhone or LINE result. Rebuild hashed runtime files and verify preview bytes and video ranges. Keep production unchanged unless explicitly requested. Return the working normal route first, one visual comparison, limitations, and reproducible commands.
