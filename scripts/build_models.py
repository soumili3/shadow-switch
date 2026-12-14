import bpy
import bmesh
import math
import os
from mathutils import Vector, Matrix

OUT_DIR = "/workspace/assets/models"
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_vcol_material(name, base_color, roughness=0.55, metallic=0.1, emission_color=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic

    vcol = nodes.new("ShaderNodeVertexColor")
    vcol.layer_name = "Col"

    mix = nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = 1.0
    mix.inputs["A"].default_value = (*base_color, 1.0)

    links.new(vcol.outputs["Color"], mix.inputs["B"])
    links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])

    if emission_color is not None and emission_strength > 0.0:
        bsdf.inputs["Emission Color"].default_value = (*emission_color, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength

    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def finalize_mesh(obj, mat, z_min_grad=0.0, z_max_grad=2.0, dark_bottom=0.52, bright_top=1.08):
    """Add UV map + vertical AO vertex color layer and smooth shading."""
    mesh = obj.data
    if mat is not None:
        if len(mesh.materials) == 0:
            mesh.materials.append(mat)
        else:
            mesh.materials[0] = mat

    bm = bmesh.new()
    bm.from_mesh(mesh)
    uv_layer = bm.loops.layers.uv.verify()
    col_layer = bm.loops.layers.color.get("Col")
    if col_layer is None:
        col_layer = bm.loops.layers.color.new("Col")

    span = max(0.001, z_max_grad - z_min_grad)
    for f in bm.faces:
        f.smooth = True
        n = f.normal
        # Subtle directional + vertical AO baking into vertex colors
        for loop in f.loops:
            co = loop.vert.co
            t = max(0.0, min(1.0, (co.z - z_min_grad) / span))
            shade = dark_bottom + (bright_top - dark_bottom) * (t ** 0.75)
            # Slight upward normal boost
            shade *= 0.88 + 0.18 * max(0.0, n.z)
            shade = max(0.25, min(1.15, shade))
            loop[col_layer] = (shade, shade, shade, 1.0)
            # Simple cylindrical/box UV projection
            u = math.atan2(co.y, co.x) / (2.0 * math.pi) + 0.5
            v = t
            loop[uv_layer].uv = (u, v)

    bm.to_mesh(mesh)
    bm.free()
    mesh.update()


def add_mesh_from_bmesh(name, bm, mat, z_min=0.0, z_max=2.0, dark_bottom=0.55, bright_top=1.08):
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    finalize_mesh(obj, mat, z_min, z_max, dark_bottom, bright_top)
    return obj


def make_lathe(name, profile, segments, mat, z_min=0.0, z_max=2.0):
    """profile: list of (radius, z) tuples from bottom to top."""
    bm = bmesh.new()
    rings = []
    for r, z in profile:
        if r <= 0.0005:
            v = bm.verts.new((0.0, 0.0, z))
            rings.append([v])
        else:
            ring = []
            for i in range(segments):
                ang = (i / segments) * 2.0 * math.pi
                ring.append(bm.verts.new((math.cos(ang) * r, math.sin(ang) * r, z)))
            rings.append(ring)

    for ri in range(len(rings) - 1):
        r0 = rings[ri]
        r1 = rings[ri + 1]
        if len(r0) == 1 and len(r1) > 1:
            c = r0[0]
            for i in range(len(r1)):
                bm.faces.new((c, r1[(i + 1) % len(r1)], r1[i]))
        elif len(r1) == 1 and len(r0) > 1:
            c = r1[0]
            for i in range(len(r0)):
                bm.faces.new((r0[i], r0[(i + 1) % len(r0)], c))
        elif len(r0) > 1 and len(r1) > 1:
            n = len(r0)
            for i in range(n):
                ni = (i + 1) % n
                bm.faces.new((r0[i], r0[ni], r1[ni], r1[i]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add_mesh_from_bmesh(name, bm, mat, z_min, z_max)


def make_box(name, sx, sy, sz, mat, center=(0, 0, 0), bevel=0.03):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= sx
        v.co.y *= sy
        v.co.z *= sz
    if bevel > 0.0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=2, affect="EDGES", clamp_overlap=True)
    for v in bm.verts:
        v.co.x += center[0]
        v.co.y += center[1]
        v.co.z += center[2]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add_mesh_from_bmesh(name, bm, mat, center[2] - sz * 0.5, center[2] + sz * 0.5)


def make_sphere(name, rx, ry, rz, mat, center=(0, 0, 0), segs=16, rings=10):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
    for v in bm.verts:
        v.co.x = v.co.x * rx + center[0]
        v.co.y = v.co.y * ry + center[1]
        v.co.z = v.co.z * rz + center[2]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add_mesh_from_bmesh(name, bm, mat, center[2] - rz, center[2] + rz)


def ground_scene_to_z0():
    """Shift all root objects so the lowest vertex in the scene sits at z=0."""
    min_z = 1e9
    for obj in bpy.data.objects:
        if obj.type == "MESH":
            for v in obj.data.vertices:
                wz = (obj.matrix_world @ v.co).z
                if wz < min_z:
                    min_z = wz
    if min_z < 1e8 and abs(min_z) > 1e-5:
        for obj in bpy.data.objects:
            if obj.parent is None:
                obj.location.z -= min_z


def export_glb(filename):
    bpy.context.view_layer.update()
    ground_scene_to_z0()
    bpy.context.view_layer.update()
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        export_lights=False,
        export_image_format="AUTO",
        export_image_quality=85,
        export_yup=True,
    )
    print(f"Exported {path}")


# 1. WANDERER (Player character)
def build_wanderer():
    clear_scene()
    m_cloak = make_vcol_material("Cloak", (0.14, 0.16, 0.28), roughness=0.72, metallic=0.05)
    m_trim = make_vcol_material("Trim", (0.78, 0.64, 0.32), roughness=0.35, metallic=0.7)
    m_scarf = make_vcol_material("Scarf", (0.20, 0.48, 0.68), roughness=0.6, metallic=0.1)
    m_dark = make_vcol_material("VoidFace", (0.04, 0.04, 0.08), roughness=0.85, metallic=0.0)
    m_eye = make_vcol_material("Eyes", (0.45, 0.95, 1.0), roughness=0.2, metallic=0.0, emission_color=(0.35, 0.92, 1.0), emission_strength=3.5)
    m_boots = make_vcol_material("Boots", (0.12, 0.10, 0.13), roughness=0.65, metallic=0.1)

    # Boots
    make_box("BootL", 0.14, 0.24, 0.16, m_boots, center=(-0.12, 0.03, 0.08), bevel=0.04)
    make_box("BootR", 0.14, 0.24, 0.16, m_boots, center=(0.12, 0.03, 0.08), bevel=0.04)

    # Flowing Cloak Body (bell-shaped)
    cloak_prof = [
        (0.0, 0.16),
        (0.42, 0.18),
        (0.38, 0.45),
        (0.32, 0.78),
        (0.28, 1.05),
        (0.35, 1.24),
        (0.24, 1.36),
        (0.0, 1.38),
    ]
    make_lathe("CloakBody", cloak_prof, 18, m_cloak, 0.16, 1.38)

    # Gold hem trim ring
    trim_prof = [
        (0.415, 0.18),
        (0.435, 0.21),
        (0.415, 0.24),
        (0.395, 0.21),
    ]
    make_lathe("HemTrim", trim_prof, 18, m_trim, 0.18, 0.24)

    # Shoulder mantle + glowing rune clasp
    mantle_prof = [
        (0.36, 1.10),
        (0.44, 1.22),
        (0.36, 1.34),
        (0.22, 1.38),
    ]
    make_lathe("Mantle", mantle_prof, 18, m_scarf, 1.10, 1.38)
    make_sphere("Clasp", 0.07, 0.05, 0.07, m_trim, center=(0.0, 0.29, 1.24))

    # Head Pivot at neck (z=1.35)
    head_pivot = bpy.data.objects.new("HeadPivot", None)
    head_pivot.location = (0.0, 0.0, 1.35)
    bpy.context.collection.objects.link(head_pivot)

    hood_prof = [
        (0.23, 0.0),
        (0.27, 0.15),
        (0.25, 0.30),
        (0.17, 0.42),
        (0.06, 0.48),
        (0.0, 0.50),
    ]
    hood = make_lathe("Hood", hood_prof, 16, m_cloak, 0.0, 0.50)
    hood.parent = head_pivot

    face = make_sphere("FaceShadow", 0.16, 0.15, 0.18, m_dark, center=(0.0, 0.08, 0.18))
    face.parent = head_pivot

    eye_l = make_sphere("EyeL", 0.032, 0.02, 0.022, m_eye, center=(-0.055, 0.21, 0.20), segs=10, rings=8)
    eye_r = make_sphere("EyeR", 0.032, 0.02, 0.022, m_eye, center=(0.055, 0.21, 0.20), segs=10, rings=8)
    eye_l.parent = head_pivot
    eye_r.parent = head_pivot

    # Cape Pivot at back shoulder
    cape_pivot = bpy.data.objects.new("CapePivot", None)
    cape_pivot.location = (0.0, -0.22, 1.28)
    bpy.context.collection.objects.link(cape_pivot)

    bm = bmesh.new()
    # Tapered flowing cape ribbon hanging down from pivot
    v0 = bm.verts.new((-0.24, 0.0, 0.0))
    v1 = bm.verts.new((0.24, 0.0, 0.0))
    v2 = bm.verts.new((0.30, -0.14, -0.52))
    v3 = bm.verts.new((-0.30, -0.14, -0.52))
    v4 = bm.verts.new((0.22, -0.26, -0.96))
    v5 = bm.verts.new((-0.22, -0.26, -0.96))
    bm.faces.new((v0, v1, v2, v3))
    bm.faces.new((v3, v2, v4, v5))
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.04)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    cape = add_mesh_from_bmesh("Cape", bm, m_scarf, -0.96, 0.0)
    cape.parent = cape_pivot

    # Arms
    for side, sgn in (("Left", -1), ("Right", 1)):
        ap = bpy.data.objects.new(f"{side}ArmPivot", None)
        ap.location = (sgn * 0.33, 0.0, 1.22)
        bpy.context.collection.objects.link(ap)
        arm = make_box(f"{side}Arm", 0.14, 0.16, 0.46, m_cloak, center=(sgn * 0.04, 0.04, -0.20), bevel=0.04)
        arm.parent = ap

    export_glb("wanderer.glb")


# 2. SHADOW FORM (Detached shadow self)
def build_shadow_form():
    clear_scene()
    m_void = make_vcol_material("ShadowBody", (0.06, 0.04, 0.14), roughness=0.45, metallic=0.15, emission_color=(0.18, 0.08, 0.42), emission_strength=0.65)
    m_glow = make_vcol_material("ShadowGlow", (0.55, 0.35, 1.0), roughness=0.2, metallic=0.0, emission_color=(0.55, 0.35, 1.0), emission_strength=3.8)
    m_cyan = make_vcol_material("ShadowCyan", (0.30, 0.95, 1.0), roughness=0.2, metallic=0.0, emission_color=(0.30, 0.95, 1.0), emission_strength=4.2)

    # Hovering tapered spirit body
    prof = [
        (0.0, 0.0),
        (0.08, 0.18),
        (0.24, 0.48),
        (0.32, 0.85),
        (0.36, 1.15),
        (0.26, 1.36),
        (0.24, 1.56),
        (0.14, 1.72),
        (0.0, 1.80),
    ]
    make_lathe("ShadowSilhouette", prof, 18, m_void, 0.0, 1.80)

    # Glowing eyes
    make_sphere("ShadowEyeL", 0.036, 0.022, 0.026, m_cyan, center=(-0.06, 0.23, 1.48), segs=10, rings=8)
    make_sphere("ShadowEyeR", 0.036, 0.022, 0.026, m_cyan, center=(0.06, 0.23, 1.48), segs=10, rings=8)

    # Floating arcane ring around waist
    bm = bmesh.new()
    segs = 24
    R, r = 0.44, 0.028
    rings = []
    for i in range(segs):
        a = (i / segs) * 2.0 * math.pi
        ca, sa = math.cos(a), math.sin(a)
        ring = []
        for j in range(8):
            b = (j / 8) * 2.0 * math.pi
            cb, sb = math.cos(b), math.sin(b)
            ring.append(bm.verts.new(((R + r * cb) * ca, (R + r * cb) * sa, 0.86 + r * sb)))
        rings.append(ring)
    for i in range(segs):
        ni = (i + 1) % segs
        for j in range(8):
            nj = (j + 1) % 8
            bm.faces.new((rings[i][j], rings[ni][j], rings[ni][nj], rings[i][nj]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add_mesh_from_bmesh("ShadowHalo", bm, m_glow, 0.80, 0.92)

    export_glb("shadow_form.glb")


# 3. SPECTER (Patrolling glowing enemy)
def build_specter():
    clear_scene()
    m_shroud = make_vcol_material("SpecterShroud", (0.16, 0.08, 0.22), roughness=0.6, metallic=0.1, emission_color=(0.25, 0.06, 0.18), emission_strength=0.4)
    m_core = make_vcol_material("SpecterCore", (1.0, 0.32, 0.22), roughness=0.2, metallic=0.0, emission_color=(1.0, 0.28, 0.18), emission_strength=4.0)
    m_horn = make_vcol_material("SpecterHorn", (0.28, 0.22, 0.34), roughness=0.4, metallic=0.4)

    prof = [
        (0.0, 0.0),
        (0.14, 0.22),
        (0.36, 0.55),
        (0.42, 0.96),
        (0.48, 1.32),
        (0.34, 1.56),
        (0.24, 1.76),
        (0.0, 1.88),
    ]
    make_lathe("SpecterBody", prof, 16, m_shroud, 0.0, 1.88)

    # Glowing chest core + eyes
    make_sphere("CoreOrb", 0.16, 0.16, 0.20, m_core, center=(0.0, 0.28, 1.12))
    make_sphere("SpecEyeL", 0.04, 0.03, 0.03, m_core, center=(-0.08, 0.26, 1.56), segs=10, rings=8)
    make_sphere("SpecEyeR", 0.04, 0.03, 0.03, m_core, center=(0.08, 0.26, 1.56), segs=10, rings=8)

    # Curved horns
    for sgn in (-1, 1):
        horn = make_box(f"Horn_{sgn}", 0.08, 0.10, 0.36, m_horn, center=(sgn * 0.20, 0.0, 1.84), bevel=0.025)
        horn.rotation_euler = (0.2, sgn * -0.45, 0.0)
        bpy.context.view_layer.objects.active = horn
        horn.select_set(True)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        horn.select_set(False)

    export_glb("specter.glb")


# 4. BOSS SOVEREIGN (Castle Warden & Eclipse Sovereign)
def build_boss():
    clear_scene()
    m_armor = make_vcol_material("BossArmor", (0.16, 0.14, 0.22), roughness=0.35, metallic=0.78)
    m_gold = make_vcol_material("BossGold", (0.85, 0.68, 0.28), roughness=0.28, metallic=0.85)
    m_core = make_vcol_material("BossCore", (1.0, 0.42, 0.16), roughness=0.2, metallic=0.0, emission_color=(1.0, 0.38, 0.12), emission_strength=4.5)

    # Legs / armored skirt
    skirt_prof = [
        (0.0, 0.0),
        (0.68, 0.05),
        (0.58, 0.65),
        (0.52, 1.15),
        (0.68, 1.65),
        (0.56, 2.05),
        (0.0, 2.15),
    ]
    make_lathe("BossTorso", skirt_prof, 18, m_armor, 0.0, 2.15)

    # Chestplate emblem
    make_box("ChestPlate", 0.72, 0.56, 0.68, m_gold, center=(0.0, 0.16, 1.62), bevel=0.06)
    make_sphere("BossHeart", 0.18, 0.14, 0.22, m_core, center=(0.0, 0.44, 1.64))

    # Pauldrons
    for sgn in (-1, 1):
        make_sphere(f"Pauldron_{sgn}", 0.32, 0.30, 0.28, m_gold, center=(sgn * 0.78, 0.0, 1.92))

    # Crowned Helm
    make_sphere("BossHelm", 0.32, 0.34, 0.38, m_armor, center=(0.0, 0.0, 2.38))
    make_box("VisorGlow", 0.36, 0.14, 0.09, m_core, center=(0.0, 0.28, 2.40), bevel=0.02)

    # Crown spikes
    for i in range(5):
        ang = -0.9 + i * 0.45
        sp = make_box(f"CrownSpike_{i}", 0.07, 0.07, 0.30, m_gold, center=(math.sin(ang) * 0.24, math.cos(ang) * 0.24, 2.74), bevel=0.015)

    # Eclipse Halo behind head
    bm = bmesh.new()
    segs = 28
    R, r = 0.78, 0.045
    rings = []
    for i in range(segs):
        a = (i / segs) * 2.0 * math.pi
        ca, sa = math.cos(a), math.sin(a)
        ring = []
        for j in range(8):
            b = (j / 8) * 2.0 * math.pi
            cb, sb = math.cos(b), math.sin(b)
            ring.append(bm.verts.new(((R + r * cb) * ca, -0.35 + r * sb, 2.45 + (R + r * cb) * sa)))
        rings.append(ring)
    for i in range(segs):
        ni = (i + 1) % segs
        for j in range(8):
            nj = (j + 1) % 8
            bm.faces.new((rings[i][j], rings[ni][j], rings[ni][nj], rings[i][nj]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add_mesh_from_bmesh("EclipseHalo", bm, m_core, 1.65, 3.25)

    # Right Weapon Arm Pivot
    wp = bpy.data.objects.new("WeaponPivot", None)
    wp.location = (0.85, 0.12, 1.72)
    bpy.context.collection.objects.link(wp)
    arm = make_box("BossArmR", 0.24, 0.24, 0.72, m_armor, center=(0.0, 0.15, -0.25), bevel=0.04)
    arm.parent = wp
    hilt = make_box("SwordHilt", 0.46, 0.10, 0.12, m_gold, center=(0.0, 0.38, -0.58), bevel=0.02)
    hilt.parent = wp
    blade = make_box("SwordBlade", 0.16, 0.07, 1.65, m_core, center=(0.0, 0.38, 0.30), bevel=0.02)
    blade.parent = wp

    export_glb("boss_sovereign.glb")


# 5. RUNESTONE (Collectible tether expander)
def build_runestone():
    clear_scene()
    m_stone = make_vcol_material("RuneStone", (0.24, 0.28, 0.36), roughness=0.65, metallic=0.15)
    m_rune = make_vcol_material("RuneGlow", (0.35, 0.92, 1.0), roughness=0.2, metallic=0.0, emission_color=(0.35, 0.92, 1.0), emission_strength=4.0)

    # Stepped plinth
    make_lathe("Plinth", [(0.0, 0.0), (0.48, 0.0), (0.45, 0.16), (0.34, 0.20), (0.32, 0.32), (0.0, 0.32)], 8, m_stone, 0.0, 0.32)
    # Floating faceted obelisk
    make_lathe("Obelisk", [(0.0, 0.42), (0.24, 0.68), (0.20, 1.38), (0.0, 1.68)], 6, m_stone, 0.42, 1.68)
    # Glowing rune band
    make_lathe("RuneBand", [(0.25, 0.92), (0.26, 1.06), (0.24, 1.12), (0.23, 0.90)], 6, m_rune, 0.90, 1.12)

    export_glb("runestone.glb")


# 6. CHECKPOINT PEDESTAL
def build_checkpoint():
    clear_scene()
    m_stone = make_vcol_material("CheckStone", (0.30, 0.32, 0.38), roughness=0.6, metallic=0.2)
    m_flame = make_vcol_material("CheckFlame", (0.38, 1.0, 0.72), roughness=0.15, metallic=0.0, emission_color=(0.35, 1.0, 0.70), emission_strength=4.2)

    make_lathe("BaseColumn", [(0.0, 0.0), (0.58, 0.0), (0.52, 0.20), (0.32, 0.30), (0.28, 1.05), (0.44, 1.25), (0.0, 1.25)], 10, m_stone, 0.0, 1.25)
    # Crystal core
    make_lathe("FlameCrystal", [(0.0, 1.32), (0.20, 1.56), (0.0, 1.92)], 6, m_flame, 1.32, 1.92)
    export_glb("checkpoint.glb")


# 7. ANCIENT TREE
def build_tree():
    clear_scene()
    m_bark = make_vcol_material("Bark", (0.24, 0.17, 0.13), roughness=0.85, metallic=0.0)
    m_leaf = make_vcol_material("Foliage", (0.14, 0.36, 0.24), roughness=0.72, metallic=0.0)
    m_glow = make_vcol_material("MossGlow", (0.35, 0.95, 0.65), roughness=0.3, metallic=0.0, emission_color=(0.30, 0.92, 0.62), emission_strength=2.2)

    trunk_prof = [
        (0.0, 0.0),
        (0.75, 0.0),
        (0.48, 0.65),
        (0.36, 1.80),
        (0.30, 2.85),
        (0.45, 3.20),
        (0.0, 3.30),
    ]
    make_lathe("Trunk", trunk_prof, 10, m_bark, 0.0, 3.30)

    # Layered canopy puffs
    make_sphere("CanopyMain", 1.85, 1.80, 1.25, m_leaf, center=(0.0, 0.0, 3.85), segs=12, rings=8)
    make_sphere("CanopySub1", 1.25, 1.20, 0.90, m_leaf, center=(1.05, 0.45, 3.45), segs=10, rings=7)
    make_sphere("CanopySub2", 1.20, 1.15, 0.85, m_leaf, center=(-0.95, -0.55, 3.50), segs=10, rings=7)
    make_sphere("CanopyTop", 1.15, 1.15, 0.85, m_leaf, center=(0.0, 0.10, 4.75), segs=10, rings=7)

    # Glowing spirit pods hanging under canopy
    for ang in (0.4, 2.5, 4.6):
        make_sphere(f"Pod_{ang:.1f}", 0.14, 0.14, 0.18, m_glow, center=(math.cos(ang) * 1.15, math.sin(ang) * 1.15, 2.85), segs=8, rings=6)

    export_glb("tree_ancient.glb")


# 8. OBSIDIAN WARDEN (Dark Castle Boss with Glowing Vulnerable Core)
def build_obsidian_warden():
    clear_scene()
    m_obsidian = make_vcol_material("WardenObsidian", (0.10, 0.09, 0.16), roughness=0.32, metallic=0.82)
    m_iron = make_vcol_material("WardenIron", (0.28, 0.26, 0.36), roughness=0.40, metallic=0.88)
    m_violet = make_vcol_material("WardenTrim", (0.58, 0.32, 0.95), roughness=0.25, metallic=0.5, emission_color=(0.55, 0.25, 1.0), emission_strength=2.2)
    m_core = make_vcol_material("WardenCore", (1.0, 0.78, 0.25), roughness=0.15, metallic=0.0, emission_color=(1.0, 0.65, 0.15), emission_strength=5.2)

    # Heavy armored greaves / bastion base
    base_prof = [
        (0.0, 0.0),
        (0.76, 0.06),
        (0.68, 0.45),
        (0.56, 0.95),
        (0.62, 1.22),
        (0.0, 1.26),
    ]
    make_lathe("WardenBase", base_prof, 12, m_obsidian, 0.0, 1.26)

    # Armored ribcage pillars framing the central vulnerable core
    for sgn in (-1, 1):
        make_box(f"TorsoFlank_{sgn}", 0.36, 0.62, 0.96, m_obsidian, center=(sgn * 0.50, -0.02, 1.68), bevel=0.05)
        make_box(f"RibTrim_{sgn}", 0.14, 0.68, 0.86, m_iron, center=(sgn * 0.32, 0.04, 1.68), bevel=0.03)
    # Backplate + collar arch behind core
    make_box("BackPlate", 1.10, 0.32, 1.02, m_obsidian, center=(0.0, -0.28, 1.68), bevel=0.05)
    make_box("CollarBridge", 1.24, 0.56, 0.24, m_iron, center=(0.0, 0.0, 2.20), bevel=0.04)

    # Glowing Vulnerable Core nestled at center of chest (named BossCore for runtime pulsing)
    core_pivot = bpy.data.objects.new("BossCorePivot", None)
    core_pivot.location = (0.0, 0.12, 1.68)
    bpy.context.collection.objects.link(core_pivot)
    core_gem = make_sphere("BossCore", 0.28, 0.26, 0.34, m_core, center=(0.0, 0.0, 0.0), segs=12, rings=8)
    core_gem.parent = core_pivot

    # Floating violet rune ring framing the chest core
    bm = bmesh.new()
    segs = 20
    R, r = 0.42, 0.035
    rings = []
    for i in range(segs):
        a = (i / segs) * 2.0 * math.pi
        ca, sa = math.cos(a), math.sin(a)
        ring = []
        for j in range(8):
            b = (j / 8) * 2.0 * math.pi
            cb, sb = math.cos(b), math.sin(b)
            ring.append(bm.verts.new(((R + r * cb) * ca, 0.24 + r * sb, 1.68 + (R + r * cb) * sa)))
        rings.append(ring)
    for i in range(segs):
        ni = (i + 1) % segs
        for j in range(8):
            nj = (j + 1) % 8
            bm.faces.new((rings[i][j], rings[ni][j], rings[ni][nj], rings[i][nj]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add_mesh_from_bmesh("CoreRing", bm, m_violet, 1.26, 2.10)

    # Towering spiked pauldrons
    for sgn in (-1, 1):
        make_box(f"Pauldron_{sgn}", 0.56, 0.64, 0.42, m_iron, center=(sgn * 0.92, 0.0, 2.14), bevel=0.06)
        make_box(f"PauldronSpike_{sgn}", 0.14, 0.16, 0.46, m_violet, center=(sgn * 1.05, 0.0, 2.50), bevel=0.025)

    # Horned Bastion Helm
    make_box("WardenHelm", 0.52, 0.56, 0.58, m_obsidian, center=(0.0, 0.02, 2.58), bevel=0.07)
    make_box("HelmVisor", 0.42, 0.12, 0.10, m_violet, center=(0.0, 0.28, 2.60), bevel=0.02)
    for sgn in (-1, 1):
        horn = make_box(f"HelmHorn_{sgn}", 0.10, 0.12, 0.54, m_iron, center=(0.0, 0.0, 0.0), bevel=0.02)
        horn.rotation_euler = (0.12, sgn * -0.35, 0.0)
        horn.location = (sgn * 0.24, 0.02, 2.98)
        bpy.context.view_layer.objects.active = horn
        horn.select_set(True)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        horn.select_set(False)

    # Left Shield Arm
    left_arm = make_box("WardenArmL", 0.28, 0.30, 0.88, m_obsidian, center=(-0.92, 0.14, 1.56), bevel=0.04)
    make_box("TowerShield", 0.16, 0.72, 1.18, m_iron, center=(-1.12, 0.24, 1.46), bevel=0.04)
    make_box("ShieldRune", 0.06, 0.22, 0.68, m_violet, center=(-1.20, 0.24, 1.46), bevel=0.015)

    # Right Weapon Arm Pivot (Obsidian Halberd)
    wp = bpy.data.objects.new("WeaponPivot", None)
    wp.location = (0.94, 0.10, 1.96)
    bpy.context.collection.objects.link(wp)
    arm_r = make_box("WardenArmR", 0.28, 0.28, 0.82, m_obsidian, center=(0.0, 0.16, -0.32), bevel=0.04)
    arm_r.parent = wp
    shaft = make_box("HalberdShaft", 0.10, 0.10, 2.45, m_iron, center=(0.0, 0.40, 0.20), bevel=0.02)
    shaft.parent = wp
    axe_head = make_box("HalberdBlade", 0.08, 0.58, 0.76, m_violet, center=(0.0, 0.68, 1.18), bevel=0.02)
    axe_head.parent = wp
    spear_tip = make_box("HalberdTip", 0.10, 0.14, 0.42, m_core, center=(0.0, 0.40, 1.56), bevel=0.02)
    spear_tip.parent = wp

    export_glb("boss_obsidian_warden.glb")


if __name__ == "__main__":
    build_wanderer()
    build_shadow_form()
    build_specter()
    build_boss()
    build_runestone()
    build_checkpoint()
    build_tree()
    build_obsidian_warden()
    print("All 8 GLB models built successfully!")
