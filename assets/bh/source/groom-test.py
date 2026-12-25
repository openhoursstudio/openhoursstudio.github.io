"""Check the exported indoor hair against the actor's own scalp.

blender -b --factory-startup --python-exit-code 1 -P groom-test.py -- studies
"""
from pathlib import Path
import sys
import bpy
from mathutils.bvhtree import BVHTree

root = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
total = 0
for file, roles in (("Bartender", ["bar"]), ("Kanpai", ["kei", "nao"]),
                    ("Hotaru", ["hotaru"]), ("Kaede", ["kaede"])):
    bpy.ops.wm.open_mainfile(filepath=str(root / (file + ".blend")))
    for role in roles:
        scalp = bpy.data.objects["Capture " + role]
        hair = bpy.data.objects["Hairline " + role]
        assert hair["counter"] == 13 and hair["fine"]
        assert hair["joint"] == scalp["joint"]
        surface = BVHTree.FromPolygons(
            [v.co for v in scalp.data.vertices],
            [list(p.vertices) for p in scalp.data.polygons],
        )
        cards = 56 if role in ("nao", "kaede") else 48
        total += cards
        verts = hair.data.vertices
        assert len(verts) == cards * 14 and len(hair.data.polygons) == cards * 6
        chart = [round(4095 * t) for t in hair["anchors"]]
        assert min(chart) > 0 and max(chart) < 4095
        roots, tips = [], []
        for k in range(cards):
            # Both sides must survive the 12-bit chart and KNP position
            # quantization, including the narrow tip and buried root.
            size = []
            for i in range(k * 14, (k + 1) * 14, 2):
                a, b = verts[i].co, verts[i+1].co
                assert chart[2*i] > chart[2*i + 2]
                assert any(round(x*12000) != round(y*12000) for x, y in zip(a, b))
                size.append((a - b).length)
                if i % 14 in (0, 12):
                    centre = (a+b)*.5
                    nearest, normal, _, distance = surface.find_nearest(centre)
                    if i % 14 == 0:
                        # At least two packing units below the fitted scalp.
                        assert (centre-nearest).dot(normal) < -2/12000
                    gap = distance * 1000
                    (roots if i % 14 == 0 else tips).append(gap)
            assert max(size) < .0053 and size[-1] < max(size)*.16
        print(role, cards, "locks. Maximum root and tip distance (mm)",
              round(max(roots), 3), round(max(tips), 3))
        assert max(roots) < 5 and max(tips) < 40
assert total == 256
