# Objets des territoires de Dylan, Vatsan et Lucas : blender -b --factory-startup -P decors.py -- <sortie>
# Nom d'un objet = <objet>-<matière>. Le jeu met les couleurs. Avant = -Z, Y vers le haut.
import bpy, bmesh, sys, os, math
from mathutils import Vector, Matrix
OUT = os.path.abspath(sys.argv[sys.argv.index('--') + 1]); os.makedirs(OUT, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); G = {}; CUR = ['']
P = lambda x, y, z: Vector((x, -z, y))
def add(bm, m, bev=0, seg=2, rot=None, at=None):
    if bev: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > .5], offset=bev, segments=seg, profile=.6, affect='EDGES', clamp_overlap=True)
    if rot: bm.transform(Matrix.Rotation(rot[0], 4, 'X') @ Matrix.Rotation(-rot[2], 4, 'Y') @ Matrix.Rotation(rot[1], 4, 'Z'))
    if at: bm.transform(Matrix.Translation(P(*at)))
    me = bpy.data.meshes.new('t'); bm.to_mesh(me); G.setdefault((CUR[0], m), bmesh.new()).from_mesh(me); bpy.data.meshes.remove(me); bm.free()
def box(m, w, h, d, at=(0, 0, 0), rot=None, bev=.03, top=(1, 1), shift=0, seg=2):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: u = v.co.z > 0; v.co = Vector((v.co.x * w * (top[0] if u else 1), v.co.y * d * (top[1] if u else 1) + (shift if u else 0), v.co.z * h))
    add(bm, m, bev, seg, rot, at)
AX = {'x': (0, 0, math.pi / 2), 'y': None, 'z': (math.pi / 2, 0, 0)}
def cyl(m, r, h, at=(0, 0, 0), ax='y', r2=None, seg=24, bev=.02): bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h); add(bm, m, bev, 2, AX[ax], at)
def boule(m, r, at=(0, 0, 0), seg=20, ech=None):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2 + 2, radius=r)
    if ech: bm.transform(Matrix.Diagonal((ech[0], ech[2], ech[1], 1)))
    add(bm, m, 0, 0, None, at)
def tore(m, R, r, at=(0, 0, 0), rot=None, seg=48, s2=10):
    bm = bmesh.new(); V = [[bm.verts.new(((R + r * math.cos(b / s2 * math.tau)) * math.cos(i / seg * math.tau), (R + r * math.cos(b / s2 * math.tau)) * math.sin(i / seg * math.tau), r * math.sin(b / s2 * math.tau))) for b in range(s2)] for i in range(seg)]
    for i in range(seg):
        for j in range(s2): bm.faces.new((V[i][j], V[(i + 1) % seg][j], V[(i + 1) % seg][(j + 1) % s2], V[i][(j + 1) % s2]))
    add(bm, m, 0, 0, rot, at)
def tour(m, prof, seg=32, at=(0, 0, 0)):
    """solide de révolution : liste de (rayon, hauteur)"""
    bm = bmesh.new(); V = [[bm.verts.new((r * math.cos(i / seg * math.tau), r * math.sin(i / seg * math.tau), h)) for i in range(seg)] for r, h in prof]
    for a, b in zip(V, V[1:]):
        for i in range(seg): bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]))
    bm.faces.new(V[0][::-1]); bm.faces.new(V[-1]); add(bm, m, 0, 0, None, at)
# --- signes de maths, en relief, tirés de la police libre Noto Sans Math
fo = bpy.data.fonts.load(os.path.join(bpy.utils.resource_path('LOCAL'), 'datafiles', 'fonts', 'NotoSansMath-Regular.woff2'))
for i, c in enumerate('πΣ√∞∫×÷='):
    cu = bpy.data.curves.new('s', 'FONT'); cu.body = c; cu.font = fo; cu.size = 1; cu.extrude = .09; cu.bevel_depth = .022; cu.bevel_resolution = 1; cu.resolution_u = 5; o = bpy.data.objects.new('s', cu); bpy.context.collection.objects.link(o); bpy.context.view_layer.update()
    bm = bmesh.new(); bm.from_mesh(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()); bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=.0005); x = [v.co.x for v in bm.verts]; y = [v.co.y for v in bm.verts]; k = 1 / max(max(x) - min(x), max(y) - min(y))
    for v in bm.verts: v.co = Vector(((v.co.x - (max(x) + min(x)) / 2) * k, -v.co.z * k, (v.co.y - (max(y) + min(y)) / 2) * k))
    print('SIGNE', c, len(bm.faces)); CUR[0] = f'signe{i}'; add(bm, 'signe'); bpy.data.objects.remove(o)
# --- laboratoire
CUR[0] = 'fiole'; tour('verre', [(1.25, 0), (1.45, .12), (1.45, .3), (.42, 2.3), (.42, 3.1), (.55, 3.2), (.55, 3.3), (.36, 3.3)]); tour('liquide', [(1.28, .14), (1.34, .3), (.86, 1.3), (.80, 1.3)]); tore('blanc', .45, .06, (0, 3.0, 0)); [box('blanc', .5 if i % 2 else .3, .04, .05, (0, .55 + i * .28, -1.34 + i * .145), None, .01) for i in range(5)]
CUR[0] = 'atome'
for a in range(3): tore('fil', 2.6, .055, (0, 0, 0), (1.15, a * math.tau / 3, 0), 72, 8)
for i, (x, y, z) in enumerate(((.3, .2, .1), (-.32, .12, .2), (.02, -.3, .25), (.1, .1, -.36), (-.15, .38, -.1), (.35, -.22, -.12), (-.3, -.25, -.18))): boule('noyau' if i % 2 else 'blanc', .36, (x, y, z), 18)
CUR[0] = 'helice'
for i in range(66):
    a = i * .32; y = i * .16; c, s = math.cos(a), math.sin(a); boule('fil', .20, (c * 1.1, y, s * 1.1), 10); boule('noyau', .20, (-c * 1.1, y, -s * 1.1), 10)
for i in range(0, 66, 3): bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=8, radius1=.06, radius2=.06, depth=2.1); bm.transform(Matrix.Rotation(math.pi / 2, 4, 'Y')); bm.transform(Matrix.Rotation(-i * .32, 4, 'Z')); add(bm, 'blanc', 0, 0, None, (0, i * .16, 0))
CUR[0] = 'equerre'; bm = bmesh.new(); ou = [(0, 0), (6, 0), (0, 4.2)]; tr = [(.9, .7), (3.9, .7), (.9, 2.8)]; A = [[bm.verts.new((x, y, z)) for x, z in L] for L in (ou, tr) for y in (-.09, .09)]
for i in range(3): j = (i + 1) % 3; bm.faces.new((A[0][i], A[0][j], A[2][j], A[2][i])); bm.faces.new((A[1][i], A[1][j], A[3][j], A[3][i])); bm.faces.new((A[0][i], A[0][j], A[1][j], A[1][i])); bm.faces.new((A[2][i], A[2][j], A[3][j], A[3][i]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); add(bm, 'verre'); [box('blanc', .03, .32 if i % 5 == 0 else .18, .22, (.3 + i * .2, .18, 0), None, 0) for i in range(26)]
CUR[0] = 'compas'; cyl('metal', .42, .5, (0, 7.6, 0), 'z'); cyl('metal', .12, .9, (0, 8.3, 0)); [box('metal', .34, 7.6, .26, (q * 1.35, 3.85, 0), (0, 0, q * .345), .06, top=(1.3, 1)) for q in (-1, 1)]; cyl('blanc', .10, .8, (2.75, .3, 0), r2=.02); cyl('fil', .16, 1.2, (-2.65, .5, 0), r2=.03); tore('fil', 1.0, .07, (0, 4.6, 0), (math.pi / 2, 0, 0), 32, 6)
# --- jeux vidéo : voiture-fusée, ballon, manette, coffre, but, bloc, coupe
CUR[0] = 'voiture'; box('peinture', 1.25, .34, 2.3, (0, .42, .05), None, .10, top=(.86, .90), shift=.05, seg=3); box('peinture', 1.02, .26, .95, (0, .56, -.78), (.16, 0, 0), .07, top=(.86, .7), shift=.10, seg=3); box('sombre', .92, .30, 1.05, (0, .74, .18), None, .10, top=(.70, .56), shift=.06, seg=3); box('accent', .22, .02, 2.1, (0, .600, .02), None, .005); box('accent', 1.45, .06, .36, (0, .98, 1.02), (-.12, 0, 0), .02)
for q in (-1, 1):
    box('sombre', .07, .32, .2, (q * .5, .80, 1.02), None, .02); box('lueur', .26, .07, .05, (q * .36, .50, -1.22), (0, q * -.25, 0), .015); box('accent', .10, .13, 1.2, (q * .66, .30, .05), None, .03); cyl('metal', .15, .34, (q * .27, .46, 1.22), 'z', r2=.11); cyl('lueur', .11, .04, (q * .27, .46, 1.38), 'z')
    for z, R in ((-.72, .31), (.78, .36)):
        cyl('sombre', R, .28, (q * .68, R, z), 'x', seg=28, bev=.05); cyl('metal', R * .62, .30, (q * .68, R, z), 'x', seg=20); cyl('lueur', R * .2, .33, (q * .68, R, z), 'x', seg=12)
CUR[0] = 'ballon'; bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1); V12 = [v.co.normalized() for v in bm.verts]; bm.free(); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=5, radius=1); bm2 = bm.copy()
centres = []; t = bmesh.new(); bmesh.ops.create_icosphere(t, subdivisions=2, radius=1); centres = [v.co.normalized() for v in t.verts]; t.free()
def bord(p): d = sorted((p - c).length for c in centres); return d[1] - d[0]
for v in bm.verts: p = v.co.normalized(); b = bord(p); v.co = p * (.97 + .045 * min(1, max(0, (b - .035) / .09)))
add(bm, 'metal')
for v in bm2.verts: p = v.co.normalized(); v.co = p * .985
add(bm2, 'lueur')
CUR[0] = 'manette'; box('coque', 3.0, 1.35, .55, (0, .2, 0), None, .24, seg=4, top=(.94, 1))
for q in (-1, 1): box('coque', .95, 1.9, .55, (q * 1.35, -.45, 0), (0, 0, q * -.32), .24, seg=4, top=(1.25, 1)); cyl('sombre', .30, .24, (q * .52, -.18, -.36), 'z'); cyl('sombre', .20, .30, (q * .52, -.18, -.48), 'z', r2=.26); box('sombre', .75, .16, .4, (q * 1.05, .95, .02), None, .06)
box('sombre', .62, .20, .16, (-1.12, .38, -.32), None, .03); box('sombre', .20, .62, .16, (-1.12, .38, -.32), None, .03); box('lueur', .7, .16, .1, (0, .52, -.30), None, .04)
for (x, y), m in zip(((1.12, .66), (1.12, .10), (.84, .38), (1.40, .38)), ('lueur', 'rouge', 'jaune', 'vert')): cyl(m, .135, .16, (x, y, -.33), 'z', bev=.04)
CUR[0] = 'coffre'; box('bois', 2.4, 1.1, 1.5, (0, .55, 0), None, .06); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=24, radius1=.75, radius2=.75, depth=2.4); add(bm, 'bois', .03, 1, AX['x'], (0, 1.25, 0)); box('lueur', 2.2, .12, 1.4, (0, 1.16, 0), None, .02)
for q in (-1.05, 0, 1.05): box('jaune', .22, 1.12, 1.6, (q, .56, 0), None, .03); tore('jaune', .76, .07, (q, 1.25, 0), (0, 0, math.pi / 2), 32, 8)
box('metal', .5, .55, .2, (0, 1.08, -.78), None, .05); cyl('lueur', .10, .1, (0, 1.08, -.90), 'z')
CUR[0] = 'but'; [cyl('lueur', .30, 7, (q * 6, 3.5, 0), seg=16) for q in (-1, 1)]; cyl('lueur', .30, 12.6, (0, 7, 0), 'x', seg=16); [cyl('metal', .06, 7, (-6 + i * 1.2, 3.5, 3.2), seg=6, bev=0) for i in range(11)]; [cyl('metal', .06, 12, (0, .6 + i * 1.2, 3.2), 'x', seg=6, bev=0) for i in range(6)]; [cyl('metal', .10, 3.2, (q * 6, y, 1.6), 'z', seg=8, bev=0) for q in (-1, 1) for y in (.2, 7)]
CUR[0] = 'bloc'; box('coque', .96, .96, .96, (0, 0, 0), None, .07); [box('metal', .60, .60, 1.0, (0, 0, 0), (0, a, 0), .05) for a in (0, math.pi / 2)]; box('metal', .60, 1.0, .60, (0, 0, 0), None, .05); [boule('lueur', .055, (x * .39, y * .39, z * .49), 8) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]
CUR[0] = 'coupe'; tour('or', [(1.0, 0), (1.0, .35), (.7, .5), (.22, .75), (.18, 1.5), (.45, 1.75), (1.15, 2.5), (1.35, 3.7), (1.42, 3.75), (1.42, 3.85), (1.2, 3.85), (1.0, 2.7), (.2, 2.0)]); [tore('or', .55, .09, (q * 1.35, 3.0, 0), (math.pi / 2, 0, 0), 28, 8) for q in (-1, 1)]; box('sombre', 2.3, .5, 2.3, (0, -.2, 0), None, .06)
# --- cœurs et couronne
def contour(n=72): return [(16 * math.sin(a) ** 3 / 16.5, (13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a) + 2.5) / 16.5) for a in (i / n * math.tau for i in range(n))]
def bombe(m, L, ep=.62):
    """surface fermée et bombée à partir d'un contour (x, y) dans le sens des aiguilles"""
    n = len(L); bm = bmesh.new(); cx = sum(x for x, _ in L) / n; cy = sum(y for _, y in L) / n; K = [(math.cos(t), math.sin(t)) for t in (i / 7 * math.pi / 2 for i in range(7))]; F = [[bm.verts.new((cx + (x - cx) * k ** .72, s * h * ep, cy + (y - cy) * k ** .72)) for x, y in L] for s in (1, -1) for k, h in K]
    for d in (0, 7):
        for a, b in zip(F[d:d + 7], F[d + 1:d + 7]):
            for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
        bm.faces.new(F[d + 6])
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); add(bm, m)
CUR[0] = 'coeur'; bombe('coeur', contour()); L = contour(); zig = [(0, .72), (.20, .45), (-.16, .18), (.18, -.12), (-.10, -.42), (.06, -.66), (0, -.90)]; haut = min((p for p in L if abs(p[0]) < .02 and p[1] > 0), key=lambda p: abs(p[0])); zig[0] = (0, haut[1]); zig[-1] = (0, min(p[1] for p in L))
for nom, s in (('moitieD', 1), ('moitieG', -1)):
    CUR[0] = nom; Q = [p for p in L if p[0] * s > .015]; Q.sort(key=lambda p: math.atan2(p[0] * s, p[1] - .1)); bombe('coeur', [zig[0]] + Q + zig[::-1][:-1], .55)
CUR[0] = 'couronne'; tour('or', [(1.0, 0), (1.04, .02), (1.06, .12), (1.02, .16), (1.05, .42), (1.09, .46), (1.09, .54), (1.05, .58), (.97, .58), (.95, .02)], 64); tour('velours', [(.94, .1), (.95, .5), (.80, .86), (.5, 1.04), (.1, 1.08)], 40)
for i in range(10):
    a = (i + .5) / 10 * math.tau; g = i % 2 == 0; h = 1.05 if g else .72; bm = bmesh.new(); n = 9; V = []
    for u in range(n): b = a + (u / (n - 1) - .5) * .58; w = 1 - abs(u / (n - 1) - .5) * 2; V.append([bm.verts.new((r * math.sin(b), r * math.cos(b), z)) for r, z in ((1.05, .5), (.97, .5), (.97 + w * .10, .5 + h * w ** 1.5), (1.05 + w * .10, .5 + h * w ** 1.5))])
    for p, q in zip(V, V[1:]):
        for j in range(4): bm.faces.new((p[j], q[j], q[(j + 1) % 4], p[(j + 1) % 4]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); add(bm, 'or'); boule('coeur' if g else 'blanc', .10 if g else .075, (1.12 * math.sin(a), .56 + h, -1.12 * math.cos(a)), 16); boule('coeur' if not g else 'verte', .085, (1.06 * math.sin(a), .29, -1.06 * math.cos(a)), 14, (1, 1.2, 1))
tot = 0
for (r, m), bm in G.items():
    bmesh.ops.triangulate(bm, faces=bm.faces[:]); me = bpy.data.meshes.new(f'{r}.{m}'); bm.to_mesh(me); tot += len(me.polygons); o = bpy.data.objects.new(f'{r}-{m}', me); bpy.context.collection.objects.link(o)
    for q in me.polygons: q.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(40))
print('TRIS', tot); bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'decors.glb'), export_format='GLB', export_materials='NONE', export_texcoords=False, export_apply=True, export_animations=False); print('OK', os.path.getsize(os.path.join(OUT, 'decors.glb')))
