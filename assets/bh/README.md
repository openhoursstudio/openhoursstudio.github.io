# Beyond Hours Studio

Japanese is the default. The existing language switch and saved preference also apply to the two new layouts. Append `?lang=ja` or `?lang=en` to preview a specific language.

Brand and editable BH seal · node 4:2

| Figma frames | Desktop | Mobile |
| --- | --- | --- |
| Studio JA | 1440 · node 5:8 | 390 · node 5:112 |
| Product JA | 1440 · node 5:63 | 390 · node 5:163 |
| Studio EN | 1440 · node 5:208 | 390 · node 5:312 |
| Product EN | 1440 · node 5:263 | 390 · node 5:363 |

## Motion and assets

The seal turns toward the reader, travels to the work section and leaves the flat mark. The crate rotates as the visitor reaches the Open Hours product. The example order illustrates a handoff and never sends customer data. Figma uses rendered poses and scrolling frames. The browser implements the 3D motion and mobile menu. Dedicated menu overlays in Figma remain pending due to the Starter tool limit.

- Paper #F5EFE2, ink #1B2024, indigo #203650, seal #AB392B.
- Original vector in seal.svg. The extrusion in scene.js uses the same path. Keep favicon.svg aligned.
- mist.png is an original generated background. stamp.png and crate.png are transparent model renders. The two share JPGs are browser captures. Existing project screenshots show concept sites.
- Reduced motion skips WebGL setup. Static posters remain available without a canvas. Use the scroll shortcut to skip the animation.
- Three.js includes the [MIT notice](THREE-LICENSE.txt). GSAP and ScrollTrigger retain their [standard license](https://gsap.com/standard-license/) headers in the bundle.

## Rebuild only when changing the models

The static site serves the checked-in bundle. From the repository root in PowerShell, use a temporary dependency directory outside the site.

```powershell
$deps = Join-Path $env:TEMP 'bh-scene-deps'
npm.cmd install --prefix $deps three@0.187.0 gsap@3.15.1 esbuild@0.28.2
$env:NODE_PATH = Join-Path $deps 'node_modules'
& "$env:NODE_PATH/.bin/esbuild.cmd" assets/bh/scene.js --bundle --minify --outfile=assets/bh/scene.min.js
python -m http.server 8117 --bind 127.0.0.1
```

Check the first scene, the transition to work and the product at phone and desktop sizes. Also test language changes, Escape in the mobile menu and reduced motion.
