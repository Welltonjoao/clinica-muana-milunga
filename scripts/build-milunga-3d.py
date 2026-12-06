"""
Clínica Muana Milunga ("Consultório de Medicina Natural & Ecografias" — Luanda, Angola)
Blender PBR 3D Asset Pipeline (60 FPS Low-Poly High-Elegance GLB Assets):
1. apothecary-dropper.glb : Artisanal amber glass phyto-dropper bottle w/ gold collar, tactile rubber pipette,
                            golden botanical elixir & curved front parchment label ("Label_Front").
2. stone-mortar.glb       : Carved dark emerald-basalt stone mortar & angled pestle w/ fresh medicinal leaves.
3. ultrasound-probe.glb   : Ergonomic medical convex ultrasound transducer ("Ex-Combatentes · 10.000 Kz")
                            with cerulean acoustic lens, pearl ergonomic housing & brushed titanium ring.
4. botanical-leaf.glb     : Sculpted curved medicinal leaf with central stem vein for orbital choreography.
"""

import bpy
import bmesh
import math
import os

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
MODELS_DIR = os.path.join(ROOT_DIR, "public", "models")
os.makedirs(MODELS_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for block in list(bpy.data.meshes):
        bpy.data.meshes.remove(block)
    for block in list(bpy.data.materials):
        bpy.data.materials.remove(block)


def make_mat(name, color, metallic=0.0, roughness=0.35, alpha=1.0, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if alpha < 1.0:
        if "Alpha" in bsdf.inputs:
            bsdf.inputs["Alpha"].default_value = alpha
        mat.blend_method = "BLEND"
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def lathe_profile(name, points, segments=48, mat=None, smooth=True):
    mesh = bpy.data.meshes.new(name + "_Mesh")
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    bm = bmesh.new()
    rings = []
    for r, z in points:
        ring = []
        for i in range(segments):
            ang = 2.0 * math.pi * i / segments
            v = bm.verts.new((r * math.cos(ang), r * math.sin(ang), z))
            ring.append(v)
        rings.append(ring)

    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segments):
            ni = (i + 1) % segments
            bm.faces.new((r0[i], r0[ni], r1[ni], r1[i]))

    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()

    if smooth:
        for p in mesh.polygons:
            p.use_smooth = True
    if mat:
        obj.data.materials.append(mat)
    return obj


def export_glb(filename):
    out_path = os.path.join(MODELS_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_apply=True,
        export_yup=True,
    )
    sz = os.path.getsize(out_path) / 1024.0
    print(f"EXPORTED: {filename} ({sz:.1f} KB)")


# ---------------------------------------------------------------------------
# 1. APOTHECARY DROPPER BOTTLE (apothecary-dropper.glb)
# ---------------------------------------------------------------------------
def build_apothecary_dropper():
    clear_scene()
    mat_amber_glass = make_mat("AmberGlass", (0.36, 0.14, 0.03), metallic=0.05, roughness=0.08, alpha=0.84)
    mat_elixir = make_mat("HerbalElixir", (0.78, 0.44, 0.08), metallic=0.0, roughness=0.18, emission=(0.45, 0.22, 0.03), emission_strength=0.25)
    mat_gold = make_mat("BrushedGold", (0.86, 0.65, 0.28), metallic=0.92, roughness=0.22)
    mat_bulb = make_mat("MatteObsidianBulb", (0.07, 0.11, 0.09), metallic=0.04, roughness=0.58)
    mat_label = make_mat("ParchmentLabel", (0.97, 0.95, 0.91), metallic=0.0, roughness=0.48)

    # Outer amber bottle body
    bottle_pts = [
        (0.0, -0.88),
        (0.46, -0.88),
        (0.52, -0.82),
        (0.52, 0.16),
        (0.49, 0.28),
        (0.28, 0.44),
        (0.22, 0.54),
        (0.22, 0.72),
        (0.20, 0.72),
    ]
    lathe_profile("Bottle_Glass", bottle_pts, segments=48, mat=mat_amber_glass)

    # Inner golden herbal elixir
    elixir_pts = [
        (0.0, -0.82),
        (0.45, -0.82),
        (0.46, 0.06),
        (0.32, 0.10),
        (0.0, 0.08),
    ]
    lathe_profile("Elixir_Core", elixir_pts, segments=36, mat=mat_elixir)

    # Gold ribbed collar
    collar_pts = [
        (0.22, 0.56),
        (0.27, 0.56),
        (0.27, 0.80),
        (0.24, 0.82),
        (0.20, 0.82),
    ]
    lathe_profile("Collar_Gold", collar_pts, segments=48, mat=mat_gold)

    # Tactile rubber dropper bulb
    bulb_pts = [
        (0.18, 0.80),
        (0.20, 0.90),
        (0.19, 1.14),
        (0.14, 1.28),
        (0.06, 1.35),
        (0.0, 1.37),
    ]
    lathe_profile("Dropper_Bulb", bulb_pts, segments=36, mat=mat_bulb)

    # Curved front parchment label patch with clean UV mapping (0..1)
    mesh = bpy.data.meshes.new("Label_Front_Mesh")
    lbl = bpy.data.objects.new("Label_Front", mesh)
    bpy.context.collection.objects.link(lbl)
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    cols, rows = 28, 12
    r_lbl = 0.526
    ang_span = math.radians(122)
    z0, z1 = -0.62, 0.10
    grid = []
    for j in range(rows + 1):
        v_frac = j / rows
        z = z0 + (z1 - z0) * v_frac
        row_verts = []
        for i in range(cols + 1):
            u_frac = i / cols
            # Face -Y forward (standard Three.js +Z after glTF export)
            ang = -math.pi / 2.0 - ang_span / 2.0 + ang_span * u_frac
            v = bm.verts.new((r_lbl * math.cos(ang), r_lbl * math.sin(ang), z))
            row_verts.append((v, u_frac, v_frac))
        grid.append(row_verts)

    for j in range(rows):
        for i in range(cols):
            v00, u00, w00 = grid[j][i]
            v10, u10, w10 = grid[j][i + 1]
            v11, u11, w11 = grid[j + 1][i + 1]
            v01, u01, w01 = grid[j + 1][i]
            face = bm.faces.new((v00, v10, v11, v01))
            uvs = [(u00, w00), (u10, w10), (u11, w11), (u01, w01)]
            for loop, uv in zip(face.loops, uvs):
                loop[uv_layer].uv = uv

    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True
    lbl.data.materials.append(mat_label)

    export_glb("apothecary-dropper.glb")


# ---------------------------------------------------------------------------
# 2. CARVED BASALT STONE MORTAR & PESTLE (stone-mortar.glb)
# ---------------------------------------------------------------------------
def build_stone_mortar():
    clear_scene()
    mat_stone = make_mat("BasaltEmeraldStone", (0.09, 0.17, 0.14), metallic=0.08, roughness=0.62)
    mat_rim = make_mat("StoneRimGold", (0.76, 0.56, 0.25), metallic=0.82, roughness=0.32)
    mat_herb = make_mat("FreshMedicinalHerb", (0.14, 0.46, 0.28), metallic=0.0, roughness=0.38)

    mortar_pts = [
        (0.0, -0.58),
        (0.46, -0.58),
        (0.50, -0.48),
        (0.68, -0.18),
        (0.76, 0.18),
        (0.78, 0.30),
        (0.66, 0.30),
        (0.56, 0.02),
        (0.34, -0.26),
        (0.0, -0.32),
    ]
    lathe_profile("Mortar_Bowl", mortar_pts, segments=48, mat=mat_stone)

    # Subtle brass inlay ring around upper lip
    bpy.ops.mesh.primitive_torus_add(major_radius=0.72, minor_radius=0.022, major_segments=48, minor_segments=12, location=(0, 0, 0.26))
    ring = bpy.context.active_object
    ring.name = "Mortar_BrassInlay"
    for p in ring.data.polygons:
        p.use_smooth = True
    ring.data.materials.append(mat_rim)

    # Tilted carved stone pestle resting inside mortar
    pestle_pts = [
        (0.0, -0.45),
        (0.14, -0.42),
        (0.16, -0.22),
        (0.11, 0.18),
        (0.12, 0.46),
        (0.08, 0.54),
        (0.0, 0.56),
    ]
    pestle = lathe_profile("Stone_Pestle", pestle_pts, segments=32, mat=mat_stone)
    pestle.location = (0.18, -0.04, 0.18)
    pestle.rotation_euler = (math.radians(14), math.radians(28), math.radians(-12))

    # Fresh crushed botanical leaves inside the bowl
    for idx in range(5):
        ang = idx * (2.0 * math.pi / 5.0) + 0.3
        bpy.ops.mesh.primitive_uv_sphere_add(segments=18, ring_count=10, radius=0.22, location=(0.24 * math.cos(ang), 0.24 * math.sin(ang), 0.12))
        lf = bpy.context.active_object
        lf.name = f"Bowl_Herb_{idx}"
        lf.scale = (1.15, 0.65, 0.26)
        lf.rotation_euler = (math.radians(22), math.radians(-18), ang)
        for p in lf.data.polygons:
            p.use_smooth = True
        lf.data.materials.append(mat_herb)

    export_glb("stone-mortar.glb")


# ---------------------------------------------------------------------------
# 3. MEDICAL ULTRASOUND TRANSDUCER PROBE (ultrasound-probe.glb)
# ---------------------------------------------------------------------------
def build_ultrasound_probe():
    clear_scene()
    mat_body = make_mat("MedicalPearlHousing", (0.95, 0.96, 0.95), metallic=0.06, roughness=0.26)
    mat_grip = make_mat("BaobabSoftGrip", (0.09, 0.23, 0.19), metallic=0.04, roughness=0.52)
    mat_lens = make_mat("CeruleanAcousticLens", (0.05, 0.54, 0.85), metallic=0.12, roughness=0.14, emission=(0.04, 0.36, 0.62), emission_strength=0.35)
    mat_titanium = make_mat("TitaniumCollar", (0.78, 0.82, 0.84), metallic=0.92, roughness=0.20)
    mat_amber_led = make_mat("VitalAmberIndicator", (0.93, 0.62, 0.14), metallic=0.1, roughness=0.2, emission=(0.93, 0.62, 0.14), emission_strength=0.8)

    # Sculpted ergonomic convex probe (non-axisymmetric medical flatten via scale!)
    probe_pts = [
        (0.0, -0.96),
        (0.46, -0.92),
        (0.52, -0.82),
        (0.48, -0.64),
        (0.32, -0.34),
        (0.26, 0.08),
        (0.30, 0.48),
        (0.24, 0.78),
        (0.14, 0.94),
        (0.08, 1.12),
        (0.0, 1.14),
    ]
    body = lathe_profile("Probe_Housing", probe_pts, segments=44, mat=mat_body)
    body.scale = (1.0, 0.54, 1.0)

    # Convex cerulean acoustic transducer head at the bottom
    lens_pts = [
        (0.0, -1.03),
        (0.36, -0.99),
        (0.48, -0.91),
        (0.49, -0.83),
        (0.0, -0.83),
    ]
    lens = lathe_profile("Acoustic_Lens", lens_pts, segments=44, mat=mat_lens)
    lens.scale = (1.02, 0.55, 1.0)

    # Ergonomic dark-baobab grip band
    grip_pts = [
        (0.268, -0.24),
        (0.285, -0.02),
        (0.305, 0.34),
        (0.275, 0.54),
    ]
    grip = lathe_profile("Probe_Grip", grip_pts, segments=44, mat=mat_grip)
    grip.scale = (1.015, 0.555, 1.0)

    # Brushed titanium collar ring
    bpy.ops.mesh.primitive_torus_add(major_radius=0.48, minor_radius=0.024, major_segments=44, minor_segments=12, location=(0, 0, -0.81))
    col = bpy.context.active_object
    col.name = "Probe_TitaniumRing"
    col.scale = (1.01, 0.55, 1.0)
    for p in col.data.polygons:
        p.use_smooth = True
    col.data.materials.append(mat_titanium)

    # Status amber calibration pip on front face
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.036, location=(0, -0.165, 0.22))
    pip = bpy.context.active_object
    pip.name = "Probe_Indicator"
    pip.scale = (1.4, 0.5, 0.55)
    pip.data.materials.append(mat_amber_led)

    export_glb("ultrasound-probe.glb")


# ---------------------------------------------------------------------------
# 4. SCULPTED MEDICINAL BOTANICAL LEAF (botanical-leaf.glb)
# ---------------------------------------------------------------------------
def build_botanical_leaf():
    clear_scene()
    mat_leaf = make_mat("BotanicalCeruleanSage", (0.12, 0.48, 0.38), metallic=0.04, roughness=0.32)

    mesh = bpy.data.meshes.new("Leaf_Mesh")
    obj = bpy.data.objects.new("Botanical_Leaf", mesh)
    bpy.context.collection.objects.link(obj)
    bm = bmesh.new()

    rows = 14
    cols = 8
    grid = []
    for j in range(rows + 1):
        t = j / rows  # 0 (stem base) -> 1 (tip)
        width = math.sin(t * math.pi) ** 0.78 * 0.26
        z = (t - 0.5) * 0.86
        arch_y = math.sin(t * math.pi) * 0.08
        row = []
        for i in range(cols + 1):
            s = (i / cols) * 2.0 - 1.0  # -1..1 across leaf
            x = s * width
            fold = abs(s) * 0.045
            v = bm.verts.new((x, arch_y - fold, z))
            row.append(v)
        grid.append(row)

    for j in range(rows):
        for i in range(cols):
            bm.faces.new((grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]))

    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    mod = obj.modifiers.new(name="Solidify", type="SOLIDIFY")
    mod.thickness = 0.018
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)
    for p in obj.data.polygons:
        p.use_smooth = True
    obj.data.materials.append(mat_leaf)

    export_glb("botanical-leaf.glb")


if __name__ == "__main__":
    build_apothecary_dropper()
    build_stone_mortar()
    build_ultrasound_probe()
    build_botanical_leaf()
    print("ALL 4 MUANA MILUNGA 3D MODELS GENERATED SUCCESSFULLY!")
