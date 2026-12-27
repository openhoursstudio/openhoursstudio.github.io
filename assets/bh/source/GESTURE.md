# Captured gestures for the Tokyo walk

These are measured upper-body movements retargeted to the existing characters. The staff greeting uses a generic recorded bow, timed and reduced in depth for a Japanese counter service scene. The recording has no stated Japanese provenance. The guest tracks come from the two participants in the same recorded conversation.

## Source and terms

The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.

The [CMU Graphics Lab Motion Capture Database](https://mocap.cs.cmu.edu/) permits embedding motion in commercially sold products. It prohibits direct resale of the motion data, including format conversions. Its [FAQ](https://mocap.cs.cmu.edu/faqs.php) describes the 120 Hz Vicon captures. Bruce Hahne's [2010 MotionBuilder BVH conversion notes](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/READMEFIRST.txt) impose no additional use restrictions. Keep the CMU acknowledgement with these curves. The raw files stay outside this repository.

The [trial index](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/cmu-mocap-index-text.txt) labels the selected takes. The conversion script pins the mirror revision and verifies each source file by SHA-256.

| Recording | Interpretation on this stage |
| --- | --- |
| [113_02](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/data/113/113_02.bvh) | A bow adapted for the bartender, cook and barista |
| [18_08](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/data/018/18_08.bvh) | Conversation, participant A |
| [19_08](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/data/019/19_08.bvh) | Conversation, participant B |

## Motion and contact

The conversion drops the inserted calibration pose, then uses the BVH joint offsets and ZYX rotation order to recover the spine and head through forward kinematics. It aligns the actors' headings, extracts forward trunk inclination and removes that rotation from the head in quaternion space. This keeps the deep original bow continuous as it passes 90 degrees. Four signed angles survive per pose, measured in radians.

| Component | Meaning | Staff limit | Guest limit |
| --- | --- | ---: | ---: |
| x | Forward trunk lean | 0.236 | 0.031 |
| y | Downward neck pitch relative to trunk | 0.088 | 0.147 |
| z | Head yaw | 0.035 | 0.180 |
| w | Head roll | 0.022 | 0.094 |

For the greeting, the first 3.92 seconds map to 1.48 seconds after 0.21 seconds of eye contact. Waist flexion peaks around 0.80 s. The chin reaches its deepest angle near 0.99 s. The reduced excursions work with the current short reach and counter height. The original conversation is centred and softened for the stools. Both tracks use one 14.5 s source window and 0.75 s of source overlap to close a 13.46 s dialogue loop.

This layer supplies body and head deltas. The character shaders still own the hand contacts, facial expressions, eyes, interactive toast and voice timing. The capture provides no finger, lip or camera animation. Keep a single motion clock for each interaction and fade the conversation deltas during the toast.

## Playback

- Pass an existing `THREE.Vector4` to `sampleBow(since, motion)` after updating the room's greeting clock. A negative, invalid or finished time writes zeroes. This allows interrupted entrances and re-entry.
- Call `sampleConversation(guestTime, guestA, guestB)` with two existing `THREE.Vector4` objects just before drawing the pair. Use one unshifted dialogue clock for both. The shader transforms the signs for the mirrored patron.
- The generated JSON is bundled at build time. Its 41 staff and 216 paired guest samples total 1,892 raw bytes. A monotone cubic interpolator fills display frames without overshooting angular limits. No new requests, per-frame allocations or draws are required by the sampler.

## Rebuild and verify

Run from `assets/bh/source`. Python needs NumPy and SciPy. The verified environment used Python 3.11, NumPy 2.3.5, and SciPy 1.16.3. The standalone JavaScript check uses the project's existing Node dependencies and builds the isolated module in memory.

```sh
python gesture-build.py --check
node gesture-test.cjs
```

The first command verifies the three pinned BVHs and checks the resulting tables against the committed data. For offline work put those three named BVHs together in a directory and pass its path after `--source`. Omit `--check` only to regenerate `gesture-tracks.json`.

The JavaScript check samples the greeting at 240 Hz, verifies the delayed neck peak, exercises negative and non-finite times, checks angular limits and tests the paired profiles over 6,400 intervals including the wrap. After changing a rig, inspect the cup-to-wrist contact, the shoulders over the counter and the return from an interrupted toast on both mobile and wide screens.
