"""Tsugi | augment the Kasumi shop cast in Blender 5.3. See COUNTER.md.
Y-up in mm for the plate. Blender armatures use Z up in metres.
"""
import gzip
import struct
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

NAMES = ('Bar', 'Kei', 'Hotaru', 'Nao', 'Kaede')
PHOTOS = ('0042', '0040', '0023', '0015', '0028')


def ease(a, b, x):
    s = np.clip((x-a)/(b-a), 0., 1.)
    return s*s*(3.-2.*s)


def bell(x, r):
    return np.exp(-np.square(x/r))


def unit(x):
    return x/np.maximum(np.linalg.norm(x, axis=-1, keepdims=True), 1.e-10)


def zup(p):
    return np.asarray(p)[..., [0, 2, 1]]*[.001, -.001, .001]


def trouser(q, role):
    # Re-space existing loops. Carry fabric across the kneecap on an arc.
    # Increase the seat contact area, especially at the outer sit bone.
    for s, base in zip((-1, 1), [3176, 3337] if role == 1 else [8429, 8590]):
        g = q[base:base+112].reshape(14, 8, 3)
        centres = g.mean(1)
        radial = g-centres[:, None]
        g[0, :, 2] += 6
        g[1:3, :, 1] += 6*ease(790, 749, g[1:3, :, 1])
        g[1:3, :, 2] -= 8*ease(851, 785, g[1:3, :, 1])
        # Preserve the silhouette of the inside fold by interpolating
        # along each meridian separately. Recover rings from the calf.
        t = [3., 3.80, 4.35, 4.92, 5.65, 6.55, 7.72, 9.16, 10.77]
        j = np.floor(t).astype(int)
        f = (t-j)[:, None, None]
        a, b = g[j], g[j+1]
        m, n = .5*(b-g[j-1]), .5*(g[j+2]-a)
        g[3:12] = a + f*(m+f*(3*(b-a)-2*m-n+f*(2*(a-b)+m+n)))
        outer = np.maximum(0., np.cos(np.arange(8)*np.pi/4))
        g[4:8, :, 1] += np.array([1., 5., -3., 1.])[:, None]*outer
        g[4:8, :, 2] += np.array([1., 9., 3., 1.])[:, None]*outer
        g[4:9, :, 0] += s*np.array([0., 2., 4., 3., 1.])[:, None]
        g[8:12, :, 2] += np.array([-4., 2., 5., -4.])[:, None]*outer
        if role == 3:
            g[2:10, :, 1] -= .098*radial[2:10, :, 1]
            g[2:10, :, 0] -= .078*radial[2:10, :, 0]
        assert g[6, :, 1].min() > 735


def chair(q, role):
    woman = role == 3
    # Leave an uninterrupted strip from the neck band to the necklace.
    start, arm = (7925, 8751) if woman else (2648, 3498)
    panel = q[start:start+408]
    x, y, z = panel.T
    side = ease(26, 142, abs(x))
    back = ease(39, -80, z)
    free = ease(128, 40, z)*ease(843, 928, y)*ease(1342, 1270, y)
    # S bend from seated lumbar compression to the shoulder blades.
    z += free*((18 if woman else 12)*bell(y-1002, 90)
               - (13 if woman else 19)*bell(y-1210, 104))
    sweep = y+.34*x-.29*z
    crease = 6.8*bell(sweep-958, 19)-4.5*bell(sweep-992, 13)+3.6*bell(sweep-1016, 18)
    z -= back*free*crease
    x += np.sign(x)*side*((7 if woman else 10)*bell(y-1146, 79)
                          - 6.*bell(y-985, 58) + free*crease*.73)
    y += side*(6.*bell(y-1240, 53)+4.*bell(y-1308, 36))
    # Ease the neck side into the sleeve. The former high, round sleeve
    # floated above the side panel on a toast. Slightly pronate at rest.
    for near, k, size in [(True, arm, 15), (False, arm+180, 14)]:
        sleeve = q[k:k+size*12].reshape(size, 12, 3)
        center = sleeve.mean(1, keepdims=True)
        a = np.arange(size)[:, None]
        x, y, z = sleeve.transpose(2, 0, 1)
        mid = bell(a-5., 2.8)
        cap = bell(a-2.7, 1.9)
        s = 1 if near else -1
        z += (z-center[:, :, 2])*(.12*cap-.08*mid)
        z += (9 if near else 6)*cap - (11 if near else 4)*mid
        y += (7. if near else 6.)*cap-7.*bell(a-1, 1.4)
        x += s*(2.*cap - (14. if woman else 10.)*mid)
        # Extrude across the triceps, taper at the elbow.
        h = a+.013*(z-60)
        tuck = (3.8*bell(h-6.1, .71)-3.4*bell(h-7.3, .71)
                + 2.8*bell(h-8.3, .78))
        x += (x-center[:, :, 0])*tuck/58.
        z += (z-center[:, :, 2])*tuck/62.
    trouser(q, role)


def stand(q, v, role):
    # Fit the undershirt, vest, cuffs and sleeves together. Leave the hands
    # and props on their grip targets. Apply the same warp to the buttons.
    J, K = v[:, 9:11].T
    ids = np.flatnonzero(((J == 1) & (K != 1)) |
                         (np.isin(J, [4, 5]) & (K < 5) & (abs(q[:, 0]) > 104)))
    x, y, z = q[ids].T
    # Three occupations, distinct builds. Avoid the central bib and collar.
    outside = ease(86, 169, abs(x))
    k = (9., 0, 8., 0, 24.)[role]
    reach = outside*ease(232, 131, z)
    # Taper exaggerated elbows on the barista while preserving their
    # alignment with the forearm. Keep the cuff circle round.
    pivot = reach*(1.-.86*ease(1100, 1300, y))*ease(852, 1002, y)
    x -= np.sign(x)*pivot*k
    x += np.sign(x)*outside*((4 if role == 0 else -6)*bell(y-1151, 72)
                            - (7 if role == 4 else 3)*bell(y-981, 55))
    y += outside*bell(y-1295, 56)*((10 if role == 0 else 6)-.115*(abs(x)-165))
    z += (outside*bell(y-1287, 48)*(7. if role == 0 else -5.)
          + reach*bell(y-1190, 72)*(z-42.)*.08)
    # Shape the shoulder plane, with a bias from the working arm. Tension
    # lines change tangent at the insertion. Keep apron straps embedded.
    arm = ease(137, 196, abs(x))*ease(1104, 1158, y)*ease(1302, 1268, y)
    t = y+np.sign(x)*.28*(z-75.)+.49*(abs(x)-172.)
    rip = 6.9*bell(t-1196, 19)-6.3*bell(t-1220, 13)+4.*bell(t-1239, 20)
    x += np.sign(x)*arm*(rip+4.)
    z += arm*rip*.46
    q[ids] = np.column_stack((x, y, z))
    for k in (2428, 2532):
        rings = q[k:k+72].reshape(9, 8, 3)
        rings[3:7, :, 2] += np.array([-3., 3., 7., -4.])[:, None]
        rings[:, :, 0] += np.sign(rings[:, :, 0])*ease(487, 770, rings[:, :, 1])*8.

def layout(role):
    # Anatomical left is positive X in the shared, forward-facing chart.
    seated = role % 2
    table = {}
    def bone(name, a, b, parent=None):
        table[name] = (a, b, parent)
    hip = (0, 842, -12) if seated else (0, 780, 14)
    bone('root', (0, 0, 0), (0, 146, 0))
    bone('pelvis', hip, (0, 907, 4), 'root')
    bone('lumbar', (0, 907, 4), (0, 1058, 2), 'pelvis')
    bone('spine', (0, 1058, 2), (0, 1207, 23), 'lumbar')
    bone('thorax', (0, 1207, 23), (0, 1326, 48), 'spine')
    bone('neck', (0, 1326, 48), (0, 1405, 65), 'thorax')
    bone('nape', (0, 1405, 65), (0, 1461, 86), 'neck')
    bone('head', (0, 1461, 86), (0, 1614, 89), 'nape')
    bone('jaw', (0, 1473, 118), (0, 1414, 174), 'head')
    for s, suffix in [(-1, '.R'), (1, '.L')]:
        if seated:
            k = 314+42*s
            x = 93*s-91
            thigh = (84*s+25, 842, -12)
            knee, ankle, instep, toe = (x, 808, k-18), (x+29, 359, k-116), (x+18, 295, k-48), (x+15, 295, k+28)
            shoulder = (s*(150 if role == 3 else 166), 1267, 59)
            if s > 0:
                elbow, wrist, palm = (262, 1045, 79), (222, 1150, 288), (235, 1167, 348)
            else:
                elbow, wrist, palm = (-352, 1087, 111), (-432, 1073, 251), (-452, 1068, 312)
        else:
            thigh = (s*73, 780, 13)
            knee, ankle, instep, toe = (s*110, 455, 8), (s*125, 108, -35), (s*133, 38, 65), (s*133, 30, 132)
            shoulder = (s*(157 if role == 4 else 173), 1264, 54)
            elbow = (s*(181 if role == 4 else 196), (1074-8*s if role==0 else 1068-30*s), 97)
            if s > 0:
                wrist, palm = (85 if role != 4 else 63, 1155 if role == 0 else 1114, 241), (79, 1146, 294)
            elif role == 0:
                wrist, palm = (-74, 1241, 257), (-53, 1272, 300)
            else:
                wrist, palm = (-81, 1180, 256), (-35, 1196, 306)
        bone('thigh'+suffix, thigh, knee, 'pelvis')
        bone('shin'+suffix, knee, ankle, 'thigh'+suffix)
        bone('foot'+suffix, ankle, instep, 'shin'+suffix)
        bone('toe'+suffix, instep, toe, 'foot'+suffix)
        bone('clavicle'+suffix, (s*34, 1305, 69), shoulder, 'thorax')
        bone('upper'+suffix, shoulder, elbow, 'clavicle'+suffix)
        bone('radius'+suffix, elbow, wrist, 'upper'+suffix)
        bone('hand'+suffix, wrist, palm, 'radius'+suffix)
    return table


def bind(q, v, role, mask, table):
    # Blend by sections in the joint's frame rather than nearest bone:
    # in a seated pose the far geodesic thigh passes the opposite knee.
    W = {k: np.zeros(len(q)) for k in table}
    J, K = v[:, 9] % 16, v[:, 10]
    x, y, z = q.T
    i = np.arange(len(q))
    seated = role % 2
    seated_left = 3337 if role == 1 else 8590
    left = i >= seated_left if seated else i < 2532
    neck = mask & (J == 1) & (K == 1)
    body = mask & (J == 1) & ~neck
    a, b, c = ease(842, 973, y), ease(962, 1141, y), ease(1103, 1275, y)
    W['pelvis'] = (1.-a)*body
    W['lumbar'] = a*(1.-b)*body
    W['spine'] = b*(1.-c)*body
    W['thorax'] = c*body
    # Fabric slips over the clavicle. Do not bind a collar stand to the jaw.
    u, r, h = ease(1338, 1382, y), ease(1380, 1432, y), ease(1413, 1462, y)
    W['thorax'] += (1.-u)*neck
    W['neck'] = u*(1.-r)*neck
    W['nape'] = r*(1.-h)*neck
    W['head'] = h*neck
    skull = mask & ((J == 2) | (J == 3) | (J >= 7))
    W['jaw'] = skull*(K==10)*ease(1462, 1421, y)*ease(117, 168, z)
    W['head'] += skull-W['jaw']
    for side, s in [(1,'.L'), (-1,'.R')]:
        leg = mask & (J == 0) & (left == (side > 0))
        ankle = table['foot'+s][0]
        if seated:
            # Descending shin and the back of the knee overlap in Y.
            start = seated_left if side == 1 else seated_left-161
            t = np.floor((i-start)/8)
            shin = ease(4.2, 8.2, t)
            foot = ease(424, 334, y)
            root = .65*ease(2.8, .08, t)
        else:
            shin = ease(575, 351, y)
            foot = ease(170, 87, y)
            root = .65*ease(655, 812, y)
        toe = ease(61, 138, z-ankle[2])
        W['pelvis'] += root*leg
        W['thigh'+s] = leg*(1.-root)*(1.-shin)
        W['shin'+s] = leg*shin*(1.-foot)
        W['foot'+s] = leg*foot*(1.-toe)
        W['toe'+s] = leg*foot*toe
        if seated:
            arm = mask & ((J == 4) | (J == 5) if side > 0 else (J == 6))
            upper = arm & ((J==4) if side>0 else (x > -368) & (z < 149) & (y > 1084))
        else:
            arm = mask & (J == (5 if side == 1 else 4))
            upper = body & (x*side>94) & (z<143) & (y>980)
        # Shared yoke. Body weights are partitioned before the sleeve is
        # added, which also handles remeshed samue and sweater shoulders.
        reach = ease(77, 161, x*side)*ease(1113, 1278, y)
        shoulder = reach*(1.-ease(128, 175, z))*.88
        if seated:
            influence = shoulder*.78*body
        else:
            influence = np.maximum(shoulder, ease(127, 185, x*side)*ease(942, 1063, y)
                                   *ease(1360, 1294, y)*ease(151, 110, z))*body
        cap = ease(1156, 1314, y)*.83
        for key in ('pelvis','lumbar','spine','thorax'):
            W[key][body] *= (1.-influence[body])
        W['clavicle'+s] = influence*cap
        W['upper'+s] = influence*(1.-cap)
        if seated:
            bend = ease(1099, 1031, y)*(.48 if side>0 else .7)
            factor = ease(224, 302, z) if side>0 else ease(199, 282, z)
        else:
            bend = .55*ease(147, 63, z)
            factor = ease(188, 261, z)
        prop = arm & ((K == 4) | (K == 6) | (K >= 32) | (z>290))
        wrist = np.where(prop, 1., factor)
        if seated:
            elbow = np.where(upper, 1.-bend, .44*ease(173, 86, z))
        else:
            elbow = bend
        W['hand'+s] = arm*wrist
        W['radius'+s] = arm*(1.-wrist)*(1.-elbow)
        W['clavicle'+s] += arm*upper*cap
        W['upper'+s] += arm*(1.-wrist)*elbow*(1.-upper*cap)
    # Normalise the strongest four on the final evaluated plate.
    array = np.stack(list(W.values()), axis=1)
    top = np.sort(array, axis=1)[:, -4]
    array[array<np.maximum(1.e-4, top[:,None])] = 0.
    total = np.sum(array, axis=1)
    assert np.min(total[mask]) > .8
    array[mask] /= total[mask,None]
    assert np.max(np.count_nonzero(array, axis=1)) <= 4
    for key, w in zip(W, array.T):
        W[key] = w
    # The arm and leg chains already have measured FK in WebGL. Bake the
    # missing blend weight per vertex in the upper 7 bits of the LOD flag.
    # Detail vertices retain byte 1 for legacy mobile decoders.
    w = W['clavicle.L']+W['clavicle.R']
    for s in ('.L','.R'):
        w += W['shin'+s]
    ids = mask & (v[:,15] == 0)
    v[ids,15] = np.rint(w[ids]*127.).astype('u1')*2
    return W

def guard_shape(q, source, tri):
    # Bound normal rotation and keep a margin on skinny remeshed triangles.
    # A naive clamp of a single point can invert its neighbours. Instead
    # project the displacement onto the mean of each unsafe triangle.
    def area(p):
        a,b,c = p[tri].transpose(1,0,2)
        return np.cross(b-a,c-a)
    n0 = area(source)
    d = (n0*n0).sum(1)
    for _ in range(18):
        n1 = area(np.rint(q*12.)/12.)
        quality = (n1*n0).sum(1)/np.maximum(.00001, d)
        bad = (quality < .32) & (d > .001)
        if not np.any(bad):
            return
        for ids in tri[bad]:
            delta = q[ids]-source[ids]
            q[ids] = source[ids]+.31*delta+.69*delta.mean(axis=0)
    raise ValueError('Unstable garment faces')


def shoulder_chart(q, v, role, N):
    # Parameterise the shoulder by one continuous super-ellipsoid across
    # the two overlaid meshes. Normals and exposure must agree on both
    # sides of the stitched boundary, even under the grazing key.
    a,b = (2648,3498) if role==1 else (7925,8751)
    ids = np.r_[a:a+408, b:b+348]
    x,y,z = q[ids].T
    dist = np.abs(x)
    w = ease(1143,1252,y)*ease(44,118,dist)
    w = np.maximum(w, ease(1185,1264,y)*(ids>=b))
    base = np.column_stack((x*.74, (y-1201)*1.12, (z-44)*1.75))
    direction = unit(base)
    # Main side seam turns towards the inside of the sleeve.
    # Blend back into the authored triceps below the armpit.
    blend = np.minimum(.995,1.22*w)[:,None]
    N[ids] = unit(N[ids]*(1-blend)+direction*blend)
    light = 217.+15.*direction[:,1]+7.*direction[:,2]
    v[ids,14] = np.rint(v[ids,14]*(1-blend[:,0])+light*blend[:,0])


def correct_normals(q, triangles, old, affected):
    mesh = bpy.data.meshes.new("Tailoring | weighted normals")
    mesh.from_pydata((q*.001).tolist(), [], triangles.tolist())
    mesh.update()
    current = np.empty((len(q), 3), 'f')
    mesh.vertices.foreach_get('normal', current.ravel())
    bpy.data.meshes.remove(mesh)
    current *= np.where(np.sum(current*old, axis=1) < 0, -1., 1.)[:,None]
    n = unit(.84*current+.16*old)
    n[~affected] = old[~affected]
    return n


def contact(q, faces, normal, mask, v):
    # Short horizon visibility only. Moving glasses do not cast a static
    # shadow on the shirt. All lighting remains in the existing tint alpha.
    from math import cos, sin, sqrt
    tree = BVHTree.FromPolygons(q.tolist(), faces.tolist(), all_triangles=True)
    rays = []
    for i in range(32):
        u, angle = (i+.5)/32., 2.39996323*i
        rays.append((cos(angle)*sqrt(u), sin(angle)*sqrt(u), sqrt(1-u)))
    for k in np.flatnonzero(mask):
        n = Vector(normal[k]).normalized()
        a = n.orthogonal().normalized()
        b = n.cross(a)
        o = Vector(q[k])+n*1.6
        shadow = 0.
        for x,y,z in rays:
            d = tree.ray_cast(o, x*a+y*b+z*n, 92.)[3]
            if d is not None:
                shadow += (1.-d/92.)**1.5
        v[k,14] = round(.27*v[k,14]+.73*(249.-160.*shadow/len(rays)))


def material(name, tint, texture=None):
    if (m := bpy.data.materials.get(name)):
        return m
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*np.power(np.array(tint)/255., 2.2), 1.)
    m.roughness = .62
    if texture:
        if m.node_tree is None:
            m.use_nodes = True
        node = m.node_tree.nodes.new('ShaderNodeTexImage')
        node.location = (-500, 300)
        node.image = bpy.data.images.load(str(texture))
        node.image.pack()
        shader = m.node_tree.nodes.get('Principled BSDF')
        m.node_tree.links.new(node.outputs['Color'], shader.inputs['Base Color'])
    return m


def rig(q, v, tri, mask, role, table, W, tex):
    label = NAMES[role]
    collection = bpy.data.collections.new(label)
    bpy.context.scene.collection.children.link(collection)
    armature = bpy.data.armatures.new(label+' | joint frames')
    actor = bpy.data.objects.new('ARM_'+label, armature)
    actor.location = ((role-2)*.96, 0, 0)
    collection.objects.link(actor)
    actor.select_set(True)
    bpy.context.view_layer.objects.active = actor
    armature.display_type = 'STICK'
    bpy.ops.object.mode_set(mode='EDIT')
    for key, (a, b, parent) in table.items():
        bone = armature.edit_bones.new(key)
        bone.head, bone.tail = zup(a), zup(b)
        if parent:
            bone.parent = armature.edit_bones[parent]
            bone.use_connect = a == table[parent][1]
        else:
            bone.use_deform = False
    bpy.ops.object.mode_set(mode='OBJECT')
    actor.select_set(False)
    # Keep the original web tessellation, but restore quad meridians on
    # the shirt and trouser lofts where topology and winding allow.
    J, K = v[:, 9] % 16, v[:, 10]
    labels = np.select([(K==10), (K==13)|(K==2), (J==0), (K==1)|(K>=32),
                         (J==2)|(J==3)|(J>=7), (K==0)|(K==5)],
                        ['Scan','Locks','Trousers','Skin','Expression','Cloth'], 'Accents')
    xyz = zup(q)
    rgb = v[:, 11:14].astype(int)
    uv = np.column_stack((rgb[:,0]*16+(rgb[:,2]>>4),rgb[:,1]*16+(rgb[:,2]&15)))/4095.
    for part in np.unique(labels[mask]):
        faces = tri[labels[tri[:,0]]==part]
        if not len(faces):
            continue
        indices, inverse = np.unique(faces.ravel(), return_inverse=True)
        mesh = bpy.data.meshes.new(label+' | '+part)
        mesh.from_pydata(xyz[indices].tolist(), [], inverse.reshape(-1,3).tolist())
        mesh.update()
        obj = bpy.data.objects.new(mesh.name, mesh)
        collection.objects.link(obj)
        obj.parent = actor
        mesh.polygons.foreach_set('use_smooth', np.ones(len(faces), dtype=bool))
        if part == 'Scan':
            m = material(label+' | HSRD-100', [172,113,89], tex/(PHOTOS[role]+'.png') if tex else None)
            mesh.materials.append(m)
            layer = mesh.uv_layers.new(name='HSRD')
            coords = uv[indices].copy()
            coords[:, 1] = 1.-coords[:,1]
            layer.data.foreach_set('uv', coords[inverse].astype('f').ravel())
        else:
            swatches = rgb[faces[:,0]].copy()
            if part == 'Locks':
                swatches[:] = [[35,27,24],[69,57,51],[102,88,77],[41,27,28],[46,30,22]][role]
            elif part == 'Skin':
                swatches[:] = [[119,71,55],[198,135,105],[182,132,103],[216,148,121],[205,150,117]][role]
            elif part == 'Expression':
                swatches[:] = [84,46,41]
            colors, ids = np.unique(swatches, axis=0, return_inverse=True)
            for color in colors:
                mesh.materials.append(material('Dye '+bytes(color.astype('u1')).hex(), color))
            mesh.polygons.foreach_set('material_index', ids.astype('i').ravel())
        for key in W:
            weights = W[key][indices]
            if weights.max() <= 0:
                continue
            group = obj.vertex_groups.new(name=key)
            for i in np.flatnonzero(weights):
                group.add([int(i)], float(weights[i]), 'REPLACE')
        skin = obj.modifiers.new('Tsugi | weighted bind', 'ARMATURE')
        skin.object = actor
        skin.use_deform_preserve_volume = True
        if part in ('Cloth','Trousers'):
            # Remove triangulation diagonals only at soft coplanar panel
            # edges. Group data is stored on vertices, not loop indices.
            import bmesh
            bm = bmesh.new()
            bm.from_mesh(mesh)
            bmesh.ops.join_triangles(bm, faces=list(bm.faces), cmp_materials=True,
                                     angle_face_threshold=.59, angle_shape_threshold=.98)
            bm.to_mesh(mesh)
            bm.free()
            mesh.update()
    # Optional FK demonstration. This scene's frame 1 is the neutral
    # capture. WebGL evaluates the live speech and grip tracks separately.
    for name, angle in [('thorax',.036), ('spine',.04), ('neck',-.055),
                        ('nape',-.03), ('head',.048), ('clavicle.L',.041),
                        ('upper.L',-.048), ('radius.L',.094)]:
        bone = actor.pose.bones[name]
        bone.rotation_mode = 'XYZ'
        for frame, val in [(1,0.), (28,angle), (61,0.)]:
            bone.rotation_euler[0] = val
            bone.keyframe_insert(data_path='rotation_euler', frame=frame, index=0)


def seat_edges(buf, v, tri):
    # Reallocate a small fixed number of near-view edge splits from the
    # almost planar back panels to the folded knee and seat contours.
    # This never touches a head/hand edge or adds triangles to either LOD.
    offset = 8+struct.unpack_from('<I',buf,4)[0]
    edges = np.frombuffer(buf,'<u2',offset=offset).reshape(-1,2)
    a,b = edges.astype(int).T
    pos = v[:,:6].copy().view('<i2')/12.
    normal = v[:,6:9].view('i1').astype(float)/127.
    def score(a,b):
        d = np.linalg.norm(pos[a]-pos[b],axis=1)
        return d*(1.-np.clip((normal[a]*normal[b]).sum(1),-1.,1.))
    panel = np.zeros(len(v), bool)
    for start in (2648,7925):
        panel[start:start+408] = True
    spare = np.flatnonzero(panel[a] & panel[b])
    spare = spare[np.argsort(score(a[spare],b[spare]),kind='stable')]
    all_edges = np.sort(tri[:,[0,1,1,2,2,0]].reshape(-1,2),axis=1)
    pairs, cnt = np.unique(all_edges,axis=0,return_counts=True)
    used = set(map(tuple,edges.tolist()))
    candidates = []
    for start in (3176,3337,8429,8590):
        ids = np.flatnonzero((cnt==2) & (pairs[:,0]>=start+8) & (pairs[:,1]<start+80))
        ia,ib = pairs[ids].T
        cost = score(ia,ib)
        for k in np.argsort(-cost,kind='stable')[:min(62,len(spare)//4)]:
            edge = pairs[ids[k]]
            if tuple(edge.tolist()) not in used:
                candidates.append(edge)
    assert len(candidates) >= 120
    edges[spare[:len(candidates)]] = candidates
    print(len(candidates), 'near edge splits reassigned')


def plate(data, roles, tex):
    b = bytearray(data)
    magic, end, sig, n, t = struct.unpack_from('<4sI4sHH', b, 0)
    assert magic == b'SCN1' and sig in (b'KNP1', b'KNP2')
    v = np.frombuffer(b,'u1',16*n,16).reshape(n,16)
    assert v[:,15].max() <= 1, 'Expected input before binding'
    pts = v[:,:6].copy().view('<i2')/12.
    tri = np.frombuffer(b,'<u2',3*t,16+16*n).reshape(-1,3)
    orig = v.copy()
    for role in roles:
        mask = (v[:,9]//16 == int(role==3))
        chair_pose = role%2
        q = pts.copy()
        scale = np.array([-1.,.93,1.] if role==3 else [1.,1.,1.])
        off = np.array([2255.,764.,975.] if role==3 else [1353.,764.,940.])
        if chair_pose:
            q = ((q-off)/scale+[0.,764.,25.])[:,::-1].copy()
        faces = tri[mask[tri[:,0]]]
        assert mask[faces].all()
        if role == 1:
            faces = faces[:,::-1]
        before = q.copy()
        if chair_pose:
            chair(q, role)
        else:
            stand(q, v, role)
        guard_shape(q,before,faces)
        moved = np.any(abs(q-before)>.04, axis=1)
        assert not np.any(~mask & moved)
        assert np.all(np.isin(v[moved,9]%16, [0,1,4,5,6]))
        assert not np.any(((v[moved,10]==1) & (v[moved,9]%16==1)) | (v[moved,10]>=10))
        table = layout(role)
        W = bind(q,v,role,mask,table)
        normals = v[:,6:9].view('i1').astype(float)/127.
        if chair_pose:
            normals = (normals*scale)[:,::-1]
        shading = correct_normals(q,faces,normals,moved)
        occluders = np.isin(v[:,10],[0,5,1])
        contact(q, faces[occluders[faces[:,0]]], shading, moved, v)
        if chair_pose:
            shoulder_chart(q,v,role,shading)
        rig(q,v,faces,mask,role,table,W,tex)
        if chair_pose:
            q = (q[:,::-1]-[0.,764.,25.])*scale+off
            shading = unit(shading[:,::-1]/scale)
        v[moved,:6] = np.rint(q[moved]*12.).astype('<i2').view('u1')
        v[moved,6:9] = np.rint(shading[moved]*127.).astype('i1').view('u1')
        print(NAMES[role],int(moved.sum()),'reshaped',int(np.count_nonzero(v[mask,15]>1)),'influences',len(table),'bones')
    if roles == [1,3]:
        seat_edges(b, v, tri)
    assert np.array_equal(v[:,9:14],orig[:,9:14])
    assert np.array_equal(v[:,15]&1,orig[:,15])
    return bytes(b)


def main():
    args = sys.argv[sys.argv.index('--')+1:]
    src, out = [Path(p).resolve() for p in args[:2]]
    tex = Path(args[2]).resolve() if len(args)>2 else None
    assert src != out
    out.mkdir(exist_ok=True, parents=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for name in ('kanpai.bin','bartender.bin','chef.bin'):
        data = gzip.decompress((src/name).read_bytes())
        if name == 'chef.bin':
            split = 8+struct.unpack_from('<I',data,4)[0]
            data = data[:8]+plate(data[8:split],[2],tex)+plate(data[split:],[4],tex)
        else:
            data = plate(data,[0] if name=='bartender.bin' else [1,3],tex)
        (out/name).write_bytes(gzip.compress(data,9,mtime=0))
    scene = bpy.context.scene
    scene.unit_settings.system = 'METRIC'
    scene.frame_start, scene.frame_end = 1, 61
    scene.frame_set(1)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == 'VIEW_3D':
                space = area.spaces.active
                space.overlay.show_overlays = False
                space.region_3d.view_distance = 4.1
                space.region_3d.view_location = (0,0,.96)
                space.region_3d.view_rotation = (.766044, .642788, 0, 0)
                space.shading.color_type = 'TEXTURE'
                space.shading.show_cavity = True
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'Tsugi.blend'),compress=True)


if __name__ == '__main__':
    main()
