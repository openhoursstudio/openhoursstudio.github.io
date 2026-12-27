# Kaede · greeting at the counter

The source is the rigged Higgsfield character for the fictional Kaede & Kettle shop. Keep the 90,000-triangle private source and Blender files outside the site. The two Blender scripts operate in a fresh background process and write only to the supplied working directory.

## Rebuild

From `assets/bh/source/hito/bow` in PowerShell, set `$inputRig` to the original `kaede0.glb` and `$study` to a separate private folder. Use Blender 5.3 and Node.

```powershell
blender -b -t 3 --factory-startup --python-exit-code 1 -P bow.py -- $inputRig $study
blender -b -t 3 --factory-startup --python-exit-code 1 -P inspect_bow.py -- $inputRig $study
node check.mjs "$study/kaede.glb"
# Inspect the five proof renders before replacing the web file.
Copy-Item -LiteralPath "$study/kaede.glb" -Destination ../../../hito/kaede.glb
node check.mjs
```

- The working scene is `Kaede-Bow.blend`. The Cycles proof frames are start, bow, end, face and lean. These are inspection views of the reimported mobile GLB. The exported character has no lights or cameras.
- The model is 1.62 m tall, faces +Z, has Y up and feet near Y=0. Start the `Kaede_Bow` action and evaluate the mixer at 0 before the first visible frame. Pose zero lowers the upper arms and distributes palm rotation down the forearm and wrist. The bind pose alone leaves both arms spread.
- A five-second loop contains 151 samples at 30 fps. A short head lead, slower shoulder response and breath accompany a shallow bow. The hands lag slightly. Lower body joints stay fixed. For an explicit greeting, play once and hold the final pose. For a static pose, sample the start only.
- The original armature has 28 joints, with 13 rotation channels in the clip. There are no separate eyelid, mouth or finger controls. Use the companion film for the close-up performance.
- After welding duplicated shading vertices, 12,046 UV seam vertices remain protected during simplification. The web mesh has 52,200 triangles, one material and up to four skin influences per vertex. Base colour, normal and metallic/roughness textures are embedded JPEGs at 2048, 1408 and 768 pixels respectively. The normal and roughness channels use linear sampling in the glTF material.
- The Node check covers the mesh budget, texture references, joint bounds, normalized weights, animation duration, loop seam and large rotation jumps. Blender checks the planted foot positions at eight samples. Inspect the apron pockets and bib edge after any geometry change because an unprotected collapse can pull an adjacent UV island across the garment.
