# Raincoat walk cycle

Both umbrella travellers use the unnamed performer's walking trial [CMU 02_01](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/data/002/02_01.bvh). The [trial index](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/cmu-mocap-index-text.txt) identifies the take. Bruce Hahne's [2010 conversion](https://sites.google.com/a/cgspeed.com/cgspeed/motion-capture/the-motionbuilder-friendly-bvh-conversion-release-of-cmus-motion-capture-database) retains 120 Hz motion and adds a setup pose. The [release notice](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/READMEFIRST.txt) permits worldwide commercial use and places no additional restrictions on the BVH conversion. Embed the animation in the product. Keep the recording outside the repo and never resell motion data as a standalone asset.

The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.

## Rebuild

In `assets/bh/source` with Python 3.11, NumPy and SciPy installed, run these PowerShell commands.

```powershell
$clip = Join-Path $env:TEMP 'bh-02_01.bvh'
curl.exe -fLsS "https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/09a07f54f3bbb58797325f009282d0b2048a2871/data/002/02_01.bvh" -o $clip
python capture-walk.py $clip
```

The converter verifies SHA-256 before reading the clip. It evaluates the original ZYX joint hierarchy in world space, discards the initial T-pose, aligns the travel direction, and uses two full cycles per leg. A periodic fit removes drift and averages the two passes. The result is 32 samples in `gait-capture.js`. Each row contains lateral displacement, vertical displacement, pelvic and thoracic rotations, upper arm swing, elbow flexion, then separate right and left ankle travel, elevation and pitch. Units are millimetres, milliradians and thousandths of a stride.

## Runtime

- `gait.js` interpolates the cycle on the same pausable clock as the wet-road reflection. The night and dawn cycles last 1.11 and 1.17 seconds at 1.1 m/s. The mirrored dawn traveller starts half a cycle later.
- During stance the supporting heel or toe rolls around a fixed point on the pavement. In flight the measured ankle trajectory takes over. A two-link knee solve uses the raincoat model's own leg lengths. Split stances retain some heel lift as the free leg settles for a greeting.
- The shader in `amagasa.js` bends each trouser leg, carries the coat hem over the knees and layers the authored bow, wave and fixed umbrella hand over the capture. The wave and bow of these two pedestrians are hand-authored. The separate indoor performance tracks are documented in [GESTURE.md](GESTURE.md).
- The rig reuses six vec4 uniforms and one cached pose for both camera passes. There is no extra mesh, draw pass, clip request or BVH parser in the browser.
