# Modélise les treize robots (aucun visage) : blender -b --factory-startup -P robots.py -- <sortie> [nom]
# Avec un nom, exporte seulement ce robot dans robots-<nom>.glb ; « node outils/assets.mjs <travail> robot=<nom> » le met ensuite dans le jeu.
# Chaque pièce est placée par rapport à son articulation ; le jeu assemble et anime. Avant = -Z, Y vers le haut.
import bpy, bmesh, sys, os, math
from mathutils import Vector, Matrix
A = sys.argv[sys.argv.index('--') + 1:]; OUT = os.path.abspath(A[0]); SEUL = A[1] if len(A) > 1 else None; os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
P = lambda x, y, z: Vector((x, -z, y)); G = {}; CUR = ['', '']
def add(bm, m, bev=0, seg=2, rot=None, at=None, mir=False):
    if bev: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > .5], offset=bev, segments=seg, profile=.6, affect='EDGES', clamp_overlap=True)
    if rot: bm.transform(Matrix.Rotation(rot[0], 4, 'X') @ Matrix.Rotation(-rot[2], 4, 'Y') @ Matrix.Rotation(rot[1], 4, 'Z'))
    if at: bm.transform(Matrix.Translation(P(*at)))
    sides = CUR[1] if isinstance(CUR[1], tuple) else (CUR[1],)
    for i, s in enumerate(sides):
        k = (CUR[0], s, m); q = G.setdefault(k, bmesh.new()); b2 = bm.copy()
        if s.endswith('G') and len(sides) == 2: b2.transform(Matrix.Diagonal((-1, 1, 1, 1))); bmesh.ops.reverse_faces(b2, faces=b2.faces[:])
        me = bpy.data.meshes.new('t'); b2.to_mesh(me); q.from_mesh(me); bpy.data.meshes.remove(me); b2.free()
    bm.free()
def box(m, w, h, d, at=(0, 0, 0), rot=None, bev=.012, top=(1, 1), shift=0, seg=2):
    """boîte ; top = rétrécissement du haut (largeur, profondeur), shift = avance du haut"""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        u = v.co.z > 0; v.co = Vector((v.co.x * w * (top[0] if u else 1), v.co.y * d * (top[1] if u else 1) + (shift if u else 0), v.co.z * h))
    add(bm, m, bev, seg, rot, at)
def cyl(m, r, h, at=(0, 0, 0), ax='x', r2=None, seg=20, bev=.006):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
    add(bm, m, bev, 1, {'x': (0, 0, math.pi / 2), 'y': None, 'z': (math.pi / 2, 0, 0)}[ax], at)
def ring(m, R, r, at=(0, 0, 0), ax='z', seg=28, s2=6, arc=1):
    bm = bmesh.new(); V = []; n = seg if arc == 1 else seg + 1
    for i in range(n):
        a = i / seg * math.tau * arc; V.append([bm.verts.new(((R + r * math.cos(b / s2 * math.tau)) * math.cos(a), (R + r * math.cos(b / s2 * math.tau)) * math.sin(a), r * math.sin(b / s2 * math.tau))) for b in range(s2)])
    for i in range(seg):
        a, b = V[i], V[(i + 1) % n]
        for j in range(s2): bm.faces.new((a[j], b[j], b[(j + 1) % s2], a[(j + 1) % s2]))
    add(bm, m, 0, 0, {'x': (0, 0, math.pi / 2), 'y': None, 'z': (math.pi / 2, 0, 0)}[ax], at)
def gem(m, r, h, at, n=8, ax='z'):
    bm = bmesh.new(); a = [bm.verts.new((r * math.cos((i + .5) / n * math.tau), r * math.sin((i + .5) / n * math.tau), 0)) for i in range(n)]; b = [bm.verts.new((r * .6 * math.cos((i + .5) / n * math.tau), r * .6 * math.sin((i + .5) / n * math.tau), h)) for i in range(n)]
    for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(b); add(bm, m, 0, 0, (math.pi / 2, 0, 0) if ax == 'z' else None, at)
def part(r, p): CUR[0], CUR[1] = r, p
def orbite(m, R, r, at, inc):
    """anneau penché autour de l'axe avant-arrière"""
    bm = bmesh.new(); s2 = 8; V = []
    for i in range(48):
        a = i / 48 * math.tau; V.append([bm.verts.new(((R + r * math.cos(b / s2 * math.tau)) * math.cos(a), (R + r * math.cos(b / s2 * math.tau)) * math.sin(a), r * math.sin(b / s2 * math.tau))) for b in range(s2)])
    for i in range(48):
        for j in range(s2): bm.faces.new((V[i][j], V[(i + 1) % 48][j], V[(i + 1) % 48][(j + 1) % s2], V[i][(j + 1) % s2]))
    bm.transform(Matrix.Rotation(-inc, 4, 'Y')); add(bm, m, 0, 0, None, at)
def boule(m, r, at, seg=14):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2 + 1, radius=r); add(bm, m, 0, 0, None, at)
def pointe(m, r, h, at, rot):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=4, radius1=r, radius2=.002, depth=h)
    for v in bm.verts: v.co.z += h / 2
    add(bm, m, 0, 0, rot, at)
def coeur(m, t, ep, at, ax=0, bord=.25):
    """cœur bombé, face vers l'avant ; t = demi-largeur"""
    bm = bmesh.new(); n = 40; L = []
    for i in range(n): a = i / n * math.tau; L.append((16 * math.sin(a) ** 3 / 16.5 * t, (13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a) + 2.5) / 16.5 * t))
    R_ = [[bm.verts.new((x * k, -y_, z * k)) for x, z in L] for k, y_ in ((1, -ep / 2), (1, 0), (.94, ep * .45), (.80, ep * .78), (.55, ep * .95))]
    for a, b in zip(R_, R_[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(R_[-1]); bm.faces.new(R_[0][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); add(bm, m, 0, 0, None, at)
S = {}
def robot(r, k):
    """k : carrure, bras, poing, jambe"""
    W, A, F, L = k['W'], k['A'], k['F'], k['L']; S[r] = dict(epaule=.30 * W, carrure=W, hanche=.125 * (W * .5 + .5))
    part(r, 'bassin'); box('sombre', .25 * W, .15, .19, (0, .0, 0), bev=.025); box('base', .13, .17, .07, (0, -.03, -.10), bev=.015, top=(1.5, 1)); box('base', .12, .13, .06, (0, -.0, .10), bev=.015)
    for s in (-1, 1): box('base', .05, .15, .17, (s * .135 * W, .01, 0), (0, 0, s * .18), .014)
    cyl('metal', .075, .10, (0, .10, 0), 'y')
    part(r, 'torse')
    for i in range(3): cyl('sombre' if i % 2 else 'metal', .098 - i * .004, .045, (0, .03 + i * .045, 0), 'y', bev=.01)
    box('base', .40 * W, .30, .25, (0, .31, 0), bev=.035, top=(1.18, .92), seg=3); box('sombre', .30 * W, .13, .20, (0, .155, 0), bev=.03, top=(1.2, 1.1))
    for s in (-1, 1): box('accent', .15 * W, .15, .05, (s * .105 * W, .355, -.125), (.12, s * -.10, 0), .014, top=(1.1, 1)); box('sombre', .012, .20, .02, (s * .195 * W, .30, -.120), None, .003); cyl('metal', .072, .10, (s * .245 * W, .42, 0), 'x')
    box('sombre', .26 * W, .26, .12, (0, .32, .15), bev=.025)
    for s in (-1, 1): cyl('metal', .045, .22, (s * .085, .29, .225), 'y', bev=.01); cyl('sombre', .040, .06, (s * .085, .155, .225), 'y', r2=.030); cyl('lumiere', .028, .012, (s * .085, .123, .225), 'y')
    for i in range(4): box('sombre', .12, .010, .02, (0, .20 + i * .024, -.116 + i * .001), bev=.002)
    cyl('sombre', .05, .09, (0, .50, 0), 'y')
    part(r, ('brasD', 'brasG')); cyl('metal', .062, .12, (0, 0, 0), 'x'); cyl('sombre', .043 * A, .20, (0, -.13, 0), 'y'); box('base', .105 * A, .17, .115 * A, (.012, -.14, 0), bev=.02, top=(1.12, 1.1)); cyl('metal', .048 * A, .10 * A, (0, -.28, 0), 'x')
    part(r, ('avantD', 'avantG')); cyl('sombre', .038 * A, .10, (0, -.05, 0), 'y'); box('base', .10 * A, .19, .11 * A, (0, -.14, 0), bev=.022, top=(1.12, 1.16)); box('accent', .02, .15, .07 * A, (.054 * A, -.14, 0), bev=.006); cyl('metal', .04 * A, .03, (0, -.245, 0), 'y')
    f = F; box('sombre', .080 * f, .085 * f, .05 * f, (0, -.30 - .012 * f, 0), bev=.012)
    box('base', .076 * f, .06 * f, .018 * f, (0, -.30 - .012 * f, .028 * f), bev=.006)
    for i in range(4): x = (-.030 + i * .020) * f; box('metal', .016 * f, .042 * f, .020 * f, (x, -.30 - .070 * f, .006 * f), (.25, 0, 0), .004); box('sombre', .015 * f, .036 * f, .018 * f, (x, -.30 - .092 * f, -.014 * f), (1.25, 0, 0), .004); box('metal', .015 * f, .026 * f, .017 * f, (x, -.30 - .074 * f, -.036 * f), (2.5, 0, 0), .004)
    box('metal', .018 * f, .045 * f, .02 * f, (-.046 * f, -.30 - .02 * f, -.022 * f), (.6, 0, .5), .005); box('sombre', .017 * f, .036 * f, .018 * f, (-.040 * f, -.30 - .05 * f, -.040 * f), (.9, 0, -.2), .004)
    part(r, ('cuisseD', 'cuisseG')); cyl('metal', .06, .10, (0, 0, 0), 'x'); cyl('sombre', .05, .30, (0, -.18, 0), 'y'); box('base', .125 * L, .24, .15 * L, (.006, -.17, -.005), bev=.026, top=(1.12, 1.1)); box('accent', .06, .10, .02, (.0, -.15, -.083 * L), bev=.006); cyl('metal', .052, .11, (0, -.40, 0), 'x')
    part(r, ('jambeD', 'jambeG')); box('accent', .085, .09, .05, (0, .0, -.055), bev=.016); cyl('sombre', .042, .30, (0, -.18, .01), 'y'); box('base', .115 * L, .26, .135 * L, (0, -.19, .012), bev=.026, top=(1.1, 1.1), shift=0); box('sombre', .05, .16, .02, (0, -.19, .083 * L), bev=.005); cyl('metal', .035, .10, (0, -.36, 0), 'x')
    part(r, ('piedD', 'piedG')); box('base', .115 * L, .075, .21, (0, -.035, -.03), bev=.02, top=(.78, .62), shift=-.02); box('sombre', .12 * L, .025, .23, (0, -.068, -.03), bev=.006)
def tete(r, kind):
    part(r, 'tete'); cyl('sombre', .052, .06, (0, .02, 0), 'y')
    if kind == 'karim':   # cadran : lunette ronde dorée, bande lumineuse, aucune figure
        box('base', .20, .20, .22, (0, .14, .01), bev=.05, seg=3, top=(.86, .9)); ring('accent', .088, .013, (0, .14, -.105)); cyl('sombre', .084, .02, (0, .14, -.104), 'z', seg=28); box('lumiere', .128, .016, .012, (0, .145, -.117), bev=.004)
        for s in (-1, 1): cyl('accent', .035, .03, (s * .108, .14, .01), 'x')
        box('accent', .02, .035, .15, (0, .25, .02), bev=.006)
    if kind == 'sied':    # heaume de cuirasse, fente droite
        box('base', .19, .22, .23, (0, .145, .005), bev=.045, seg=3, top=(.75, .8)); box('metal', .15, .10, .05, (0, .085, -.105), (-.25, 0, 0), .02, top=(1.15, 1)); box('sombre', .165, .035, .03, (0, .155, -.105), bev=.008); box('lumiere', .145, .012, .012, (0, .155, -.118), bev=.003); box('accent', .022, .06, .26, (0, .262, .02), bev=.008, top=(1, .8), shift=.03)
        for s in (-1, 1): box('metal', .018, .13, .11, (s * .098, .12, -.02), (0, 0, s * .06), .008)
    if kind == 'lame':    # masque en coin, deux lames vers l'arrière
        box('base', .165, .20, .23, (0, .14, 0), bev=.03, top=(.7, .7), shift=-.03); box('sombre', .15, .06, .05, (0, .135, -.10), (.2, 0, 0), .012)
        for s in (-1, 1): box('lumiere', .070, .010, .012, (s * .036, .142, -.127), (0, s * .15, s * -.28), .003); box('accent', .012, .06, .22, (s * .080, .21, .10), (.35, s * .12, 0), .004, top=(1, .35), shift=.05)
    if kind == 'pole':    # sphère entre deux pôles
        cyl('base', .095, .12, (0, .14, 0), 'y', r2=.08, bev=.03, seg=28); cyl('sombre', .1, .035, (0, .145, 0), 'y', seg=28); ring('lumiere', .099, .006, (0, .145, 0), 'y')
        box('bleu', .03, .13, .10, (-.115, .17, .0), (0, 0, .15), .012); box('rouge', .03, .13, .10, (.115, .17, .0), (0, 0, -.15), .012)
    if kind == 'piston':  # bloc trapu avec arceau
        box('base', .20, .15, .22, (0, .10, .0), bev=.035, seg=3, top=(.9, .85)); box('sombre', .17, .055, .03, (0, .105, -.10), bev=.01); box('lumiere', .05, .026, .012, (-.04, .105, -.115), bev=.004); box('lumiere', .05, .026, .012, (.04, .105, -.115), bev=.004)
        ring('metal', .115, .012, (0, .08, -.02), 'z', arc=.5); cyl('accent', .03, .04, (0, .19, .04), 'y')
    if kind == 'givre':   # bloc de glace taillé, fente fine, couronne de cristaux
        cyl('base', .100, .20, (0, .135, .0), 'y', r2=.078, seg=6, bev=.012); box('sombre', .15, .030, .03, (0, .150, -.082), bev=.006); box('lumiere', .125, .008, .010, (0, .150, -.098), bev=.002)
        for i in range(5): a = (i - 2) * .62; h = .105 - abs(i - 2) * .022; gem('glace', .022, h, (.066 * math.sin(a), .215, .012 + .055 * math.cos(a)), 5, 'y')
        for q in (-1, 1): cyl('metal', .030, .025, (q * .096, .125, .0), 'x', seg=6)
    if kind == 'bobine':  # tête de bobine Tesla : tore en haut, isolateurs
        cyl('sombre', .060, .06, (0, .045, 0), 'y', bev=.01); cyl('base', .075, .085, (0, .110, 0), 'y', r2=.066, bev=.012, seg=28); box('lumiere', .085, .014, .012, (0, .115, -.073), bev=.004)
        for i in range(3): cyl('metal', .052 + (i % 2) * .008, .012, (0, .162 + i * .014, 0), 'y', bev=.003, seg=28)
        ring('accent', .082, .026, (0, .222, 0), 'y', seg=36, s2=14); cyl('lumiere', .020, .035, (0, .232, 0), 'y', r2=.008, seg=16)
    if kind == 'ressort': # casque rond posé sur un ressort
        for i in range(3): ring('metal', .046, .008, (0, .012 + i * .018, 0), 'y', seg=24, s2=8)
        cyl('base', .098, .115, (0, .125, 0), 'y', r2=.070, bev=.035, seg=28); box('sombre', .135, .050, .04, (0, .118, -.082), bev=.018); box('lumiere', .030, .022, .012, (-.032, .118, -.103), bev=.006); box('lumiere', .030, .022, .012, (.032, .118, -.103), bev=.006)
        for i in range(4): ring('accent', .026 - i * .003, .006, (0, .190 + i * .014, .01), 'y', seg=16, s2=6)
        cyl('lumiere', .015, .018, (0, .252, .01), 'y', seg=12)
    if kind == 'dylan':   # visière ronde entourée de deux orbites, comme un atome
        cyl('base', .092, .17, (0, .135, 0), 'y', r2=.070, bev=.035, seg=32); box('sombre', .150, .070, .05, (0, .135, -.074), bev=.022, seg=3); box('lumiere', .115, .010, .012, (0, .150, -.101), bev=.003); box('lumiere', .070, .008, .012, (-.022, .126, -.101), bev=.002)
        for q in (-1, 1): orbite('accent', .134, .0055, (0, .145, 0), q * .55); cyl('metal', .026, .03, (q * .092, .135, .0), 'x')
        for a, q in ((.9, 1), (3.6, -1)): x, z = .134 * math.cos(a), .134 * math.sin(a); boule('lumiere', .015, (x * math.cos(.55), .145 + q * x * math.sin(.55), z))
        cyl('metal', .008, .07, (.05, .250, .03), 'y', seg=10, bev=0); boule('lumiere', .012, (.05, .290, .03))
    if kind == 'vatsan':  # casque profilé comme une voiture de course, aileron, écouteurs
        box('base', .19, .19, .25, (0, .135, 0), bev=.05, seg=4, top=(.72, .74), shift=.02); box('sombre', .170, .062, .06, (0, .150, -.092), (.18, 0, 0), .020, seg=3); box('lumiere', .055, .013, .012, (-.040, .155, -.124), (0, 0, .28), .003); box('lumiere', .055, .013, .012, (.040, .155, -.124), (0, 0, -.28), .003)
        box('accent', .035, .012, .24, (0, .232, .015), bev=.004); box('accent', .20, .014, .06, (0, .270, .115), (-.15, 0, 0), .005)
        for q in (-1, 1): box('sombre', .012, .055, .035, (q * .055, .240, .110), bev=.003); cyl('accent', .046, .035, (q * .100, .125, .01), 'x', bev=.012, seg=28); cyl('lumiere', .026, .012, (q * .121, .125, .01), 'x', seg=24)
        box('sombre', .010, .010, .10, (-.105, .075, -.055), (0, .25, 0), .003); boule('accent', .013, (-.092, .072, -.110))
    if kind == 'lucas':   # heaume royal et couronne d'or
        cyl('base', .094, .17, (0, .120, 0), 'y', r2=.078, bev=.030, seg=32); box('sombre', .150, .045, .05, (0, .135, -.070), bev=.014, seg=3); box('lumiere', .120, .011, .012, (0, .138, -.097), bev=.003); box('accent', .016, .10, .02, (0, .075, -.092), bev=.004)
        cyl('accent', .090, .035, (0, .222, 0), 'y', r2=.094, bev=.006, seg=32)
        for i in range(8): a = (i + .5) / 8 * math.tau; h = .075 if i % 2 else .052; pointe('accent', .021, h, (.086 * math.sin(a), .238, .086 * math.cos(a)), (math.cos(a) * .16, 0, -math.sin(a) * .16)); boule('lumiere' if i % 2 else 'metal', .0095, (.097 * math.sin(a), .243 + h, .097 * math.cos(a)))
        for q in (-1, 1): cyl('accent', .032, .03, (q * .094, .120, 0), 'x', seg=24)
    if kind == 'kenan':   # casque lisse du geek : bandeau, visière d'écran, écouteurs, micro et antenne wifi
        box('base', .188, .19, .22, (0, .135, .005), bev=.055, seg=4, top=(.84, .84)); box('sombre', .164, .074, .05, (0, .142, -.092), bev=.022, seg=3); box('lumiere', .132, .009, .012, (0, .158, -.118), bev=.002)
        for i in range(5): box('lumiere', .012, .012, .010, (-.048 + i * .024, .132, -.118), bev=.002)
        ring('accent', .112, .012, (0, .140, .012), 'z', arc=.5, s2=8)
        for q in (-1, 1): cyl('sombre', .050, .034, (q * .108, .130, .012), 'x', bev=.012, seg=28); cyl('accent', .036, .012, (q * .127, .130, .012), 'x', seg=24); cyl('lumiere', .014, .010, (q * .134, .130, .012), 'x', seg=16)
        box('sombre', .009, .009, .115, (-.112, .078, -.052), (0, .22, 0), .003); boule('sombre', .014, (-.098, .074, -.112)); cyl('metal', .006, .085, (.112, .215, .030), 'y', seg=10, bev=0); boule('lumiere', .011, (.112, .262, .030))
    if kind == 'houssam': # tête en bloc d'herbe, écran avec une invite de commande, casque de jeu
        box('base', .200, .150, .200, (0, .115, 0), bev=.004, seg=1); box('accent', .206, .050, .206, (0, .214, 0), bev=.004, seg=1)
        for i, h in enumerate((.034, .018, .042, .012, .030, .020)):
            x = -.0858 + i * .0343
            for q in (-1, 1): box('accent', .034, h, .010, (x, .190 - h / 2, q * .100), bev=.001, seg=1); box('accent', .010, h, .034, (q * .100, .190 - h / 2, x), bev=.001, seg=1)
        box('sombre', .164, .092, .030, (0, .118, -.098), bev=.006); box('metal', .172, .006, .032, (0, .070, -.098), bev=.001)
        for i in range(3): box('lumiere', .013, .013, .008, (.052 - i * .013, .144 - i * .013, -.114), bev=.001); box('lumiere', .013, .013, .008, (.052 - i * .013, .092 + i * .013, -.114), bev=.001)
        box('lumiere', .042, .012, .008, (-.018, .092, -.114), bev=.001)
        ring('sombre', .128, .013, (0, .140, .010), 'z', arc=.5, s2=8)
        for q in (-1, 1): cyl('sombre', .054, .036, (q * .120, .122, .010), 'x', bev=.012, seg=28); ring('rouge' if q > 0 else 'bleu', .040, .006, (q * .139, .122, .010), 'x', seg=28); cyl('lumiere', .012, .010, (q * .139, .122, .010), 'x', seg=16)
        box('sombre', .009, .009, .125, (-.122, .066, -.060), (0, .18, 0), .003); boule('sombre', .015, (-.110, .064, -.124))
for r, k in dict(karim=dict(W=1, A=1, F=1, L=1), sied=dict(W=1.1, A=1.05, F=1.05, L=1.06), lame=dict(W=.88, A=.88, F=.95, L=.9), pole=dict(W=.95, A=.95, F=1.05, L=.95), piston=dict(W=1.26, A=1.3, F=1.75, L=1.2), givre=dict(W=1.12, A=1.08, F=1.1, L=1.12), bobine=dict(W=.90, A=.90, F=1.0, L=.90), ressort=dict(W=.94, A=.92, F=1.12, L=.96), dylan=dict(W=.96, A=.95, F=1.02, L=.95), vatsan=dict(W=1.04, A=1.02, F=1.12, L=1.04), lucas=dict(W=1.08, A=1.04, F=1.06, L=1.05), kenan=dict(W=1.03, A=1.02, F=1.08, L=1.02), houssam=dict(W=1.0, A=1.0, F=1.08, L=1.02)).items(): robot(r, k); tete(r, r)
# --- signes propres à chacun
part('karim', 'torse'); ring('accent', .082, .013, (0, .33, -.150)); cyl('sombre', .078, .02, (0, .33, -.142), 'z', seg=28); gem('lumiere', .05, .028, (0, .33, -.152))
for i in range(12): a = i / 12 * math.tau; box('accent', .006, .014, .008, (.067 * math.sin(a), .33 + .067 * math.cos(a), -.153), (0, 0, a), .001)
part('karim', ('brasD', 'brasG')); box('accent', .13, .10, .16, (.035, .035, 0), (0, 0, -.35), .03, top=(.7, .75)); part('karim', ('avantD', 'avantG')); ring('accent', .062, .010, (0, -.215, 0), 'y'); gem('lumiere', .024, .018, (0, -.15, -.060), 6)
part('sied', ('brasD', 'brasG')); box('accent', .17, .05, .22, (.05, .055, 0), (0, 0, -.45), .016); box('base', .16, .05, .20, (.075, .005, 0), (0, 0, -.6), .016); box('metal', .15, .04, .18, (.092, -.045, 0), (0, 0, -.75), .012)
part('sied', 'avantG'); box('base', .035, .34, .26, (-.09, -.13, 0), None, .02, top=(1, .8)); box('accent', .02, .24, .16, (-.110, -.13, 0), None, .012); cyl('metal', .04, .03, (-.122, -.13, 0), 'x')
part('sied', 'avantD'); box('sombre', .06, .15, .05, (0, -.14, -.085), None, .010)
for i in range(3): cyl('metal', .010, .13, (-.018 + i * .018, -.17, -.108), 'y', seg=10, bev=0)
part('sied', 'torse'); box('metal', .10, .12, .03, (0, .33, -.150), None, .012, top=(1.2, 1)); gem('lumiere', .026, .012, (0, .335, -.166), 6); box('metal', .12, .20, .10, (.12, .42, .20), (.3, 0, -.25), .015)
for i in range(4): cyl('accent', .008, .26, (.08 + i * .024, .53, .23), 'y', seg=8, bev=0)
part('lame', ('avantD', 'avantG')); box('metal', .012, .36, .06, (.062, -.10, .03), (-.10, 0, 0), .004, top=(1, .15), shift=-.03); box('lumiere', .006, .30, .008, (.070, -.10, -.004), (-.10, 0, 0), .001); part('lame', ('brasD', 'brasG')); box('accent', .10, .06, .15, (.03, .045, 0), (0, 0, -.5), .012, top=(.4, .6), shift=.03)
part('lame', 'torse'); box('lumiere', .012, .15, .012, (0, .33, -.140), None, .003); box('accent', .16, .03, .03, (0, .43, -.12), None, .008); part('lame', ('jambeD', 'jambeG')); box('metal', .010, .22, .05, (0, -.16, .10), (.12, 0, 0), .003, top=(1, .2))
part('pole', 'torse'); ring('metal', .085, .014, (0, .33, -.140)); gem('bleu', .035, .03, (-.030, .33, -.145), 8); gem('rouge', .035, .03, (.030, .33, -.145), 8)
for nm, c in (('avantG', 'bleu'), ('avantD', 'rouge')):
    part('pole', nm)
    for i in range(4): ring(c if i % 2 else 'metal', .070, .011, (0, -.08 - i * .038, 0), 'y')
    cyl('lumiere', .018, .02, (0, -.15, -.060), 'z')
part('pole', ('brasD', 'brasG')); cyl('accent', .075, .09, (.02, .02, 0), 'x', bev=.02)
part('piston', ('avantD', 'avantG')); cyl('metal', .030, .20, (.075, -.13, 0), 'y'); cyl('accent', .044, .09, (.075, -.06, 0), 'y'); cyl('metal', .030, .20, (-.075, -.13, 0), 'y'); cyl('accent', .044, .09, (-.075, -.06, 0), 'y'); box('accent', .145, .055, .03, (0, -.41, -.055), None, .01); box('lumiere', .11, .012, .012, (0, -.41, -.073), None, .003)
part('piston', ('brasD', 'brasG')); box('accent', .17, .12, .21, (.05, .045, 0), (0, 0, -.3), .035, top=(.75, .8)); part('piston', 'torse'); cyl('sombre', .06, .03, (0, .33, -.14), 'z'); cyl('lumiere', .035, .02, (0, .33, -.152), 'z')
for s in (-1, 1): cyl('metal', .030, .20, (s * .17, .55, .15), 'y'); cyl('sombre', .024, .02, (s * .17, .655, .15), 'y')
part('givre', 'torse'); gem('lumiere', .040, .030, (0, .335, -.142), 6); ring('metal', .055, .010, (0, .335, -.142), 'z', seg=6)
for q, h, a in ((-.13, .22, -.45), (-.05, .30, -.15), (.05, .27, .15), (.13, .20, .45)): cr = bmesh.new(); bmesh.ops.create_cone(cr, cap_ends=True, segments=5, radius1=.034, radius2=.004, depth=h); add(cr, 'glace', 0, 0, (.55, 0, a), (q, .40, .24))
part('givre', ('brasD', 'brasG')); box('glace', .15, .11, .19, (.05, .050, 0), (0, 0, -.35), .02, top=(.45, .6)); gem('glace', .034, .11, (.075, .075, 0), 5, 'y')
part('givre', ('avantD', 'avantG')); box('glace', .03, .20, .10, (.075, -.13, 0), (0, 0, .06), .008, top=(.4, 1.2)); gem('lumiere', .020, .014, (0, -.15, -.062), 6); part('givre', ('jambeD', 'jambeG')); box('glace', .11, .17, .04, (0, -.16, -.075), (.06, 0, 0), .012, top=(1.15, .5))
part('bobine', 'torse'); cyl('sombre', .062, .03, (0, .33, -.135), 'z', seg=24); ring('accent', .058, .010, (0, .33, -.150)); cyl('lumiere', .030, .02, (0, .33, -.150), 'z', seg=20)
for q in (-1, 1):
    for i in range(5): ring('accent', .036, .007, (q * .105, .24 + i * .036, .235), 'y', seg=20, s2=6)
    cyl('metal', .026, .24, (q * .105, .31, .235), 'y'); cyl('lumiere', .016, .05, (q * .105, .455, .235), 'y', r2=.005, seg=12)
part('bobine', ('avantD', 'avantG'))
for i in range(6): ring('accent' if i % 2 else 'metal', .052, .008, (0, -.07 - i * .026, 0), 'y', seg=20, s2=6)
for q in (-1, 1): cyl('metal', .007, .11, (q * .020, -.40, -.045), 'y', r2=.003, seg=8, bev=0)
cyl('lumiere', .012, .012, (0, -.345, -.045), 'z', seg=12); part('bobine', ('brasD', 'brasG')); cyl('accent', .070, .035, (.02, .055, 0), 'y', r2=.045, seg=24); cyl('metal', .018, .07, (.02, .095, 0), 'y'); ring('accent', .024, .010, (.02, .125, 0), 'y', seg=16, s2=8)
part('ressort', 'torse'); cyl('sombre', .070, .03, (0, .33, -.135), 'z', seg=24)
for i in range(4): ring('lumiere' if i == 3 else 'metal', .060 - i * .014, .007, (0, .33, -.150 - i * .006), seg=24, s2=6)
for q in (-1, 1):
    for i in range(7): ring('metal', .030, .006, (q * .11, .20 + i * .030, .225), 'y', seg=16, s2=6)
part('ressort', ('cuisseD', 'cuisseG'))
for i in range(6): ring('accent', .078, .009, (0, -.06 - i * .040, 0), 'y', seg=20, s2=6)
part('ressort', ('jambeD', 'jambeG'))
for i in range(6): ring('metal', .080, .009, (0, -.09 - i * .040, .010), 'y', seg=20, s2=6)
part('ressort', ('piedD', 'piedG')); box('accent', .13, .022, .25, (0, -.082, -.03), None, .008); part('ressort', ('brasD', 'brasG')); cyl('accent', .085, .06, (.03, .04, 0), 'x', bev=.025, seg=24)
part('ressort', ('avantD', 'avantG'))
for i in range(4): ring('metal', .064, .008, (0, -.07 - i * .042, 0), 'y', seg=20, s2=6)
# Dylan : tableau à courbe sur la poitrine, équerres aux épaules, éprouvettes dans le dos, règle graduée sur l'avant-bras
part('dylan', 'torse'); box('sombre', .20, .155, .025, (0, .335, -.140), None, .008); box('accent', .215, .012, .035, (0, .252, -.142), None, .003); box('accent', .215, .012, .035, (0, .418, -.142), None, .003)
for i in range(15): x = -.084 + i * .012; box('lumiere', .0125, .008, .008, (x, .335 + .042 * math.sin(i * .62), -.155), (0, 0, math.atan(.042 * .62 / .012 * math.cos(i * .62))), .001)
box('metal', .180, .003, .006, (0, .335, -.153), None, 0); box('metal', .003, .130, .006, (0, .335, -.153), None, 0)
for i, q in enumerate((-.10, 0, .10)): cyl('glace', .030, .22, (q, .40, .235), 'y', seg=20, bev=.008); cyl('lumiere' if i != 1 else 'accent', .023, .10, (q, .345, .235), 'y', seg=18); ring('metal', .034, .006, (q, .47, .235), 'y', seg=20)
box('metal', .26, .018, .05, (0, .30, .235), None, .005)
part('dylan', ('brasD', 'brasG')); bm_ = bmesh.new(); V_ = [bm_.verts.new(c) for c in ((-.03, -.11, 0), (.13, -.11, 0), (-.03, -.11, .13), (-.03, .11, 0), (.13, .11, 0), (-.03, .11, .13))]
for f_ in ((0, 1, 2), (3, 5, 4), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)): bm_.faces.new([V_[i] for i in f_])
bmesh.ops.recalc_face_normals(bm_, faces=bm_.faces[:]); add(bm_, 'accent', .010, 2, None, (0, .02, 0)); cyl('sombre', .024, .23, (.020, .058, 0), 'z', seg=20)
part('dylan', ('avantD', 'avantG')); box('accent', .016, .21, .075, (.066, -.14, 0), None, .003)
for i in range(9): box('sombre', .005, .004, .040 if i % 4 == 0 else .024, (.0755, -.055 - i * .021, -.016 if i % 4 == 0 else -.024), None, 0)
ring('lumiere', .058, .006, (0, -.225, 0), 'y'); part('dylan', ('cuisseD', 'cuisseG')); box('lumiere', .038, .007, .008, (0, -.13, -.094), None, .001); box('lumiere', .007, .038, .008, (0, -.13, -.094), None, .001)
# Vatsan : croix directionnelle et quatre boutons, roues aux épaules, réacteurs et aileron, roues aux chevilles
part('vatsan', 'torse'); box('sombre', .25, .130, .03, (0, .335, -.142), None, .030, seg=4); box('metal', .062, .020, .016, (-.066, .338, -.160), None, .004); box('metal', .020, .062, .016, (-.066, .338, -.160), None, .004)
for x, y, m in ((.066, .364, 'bleu'), (.066, .312, 'rouge'), (.040, .338, 'accent'), (.092, .338, 'lumiere')): cyl(m, .0125, .018, (x, y, -.160), 'z', seg=18, bev=.004)
box('lumiere', .026, .008, .010, (0, .352, -.158), None, .002)
for q in (-1, 1): cyl('metal', .060, .20, (q * .095, .33, .24), 'y', r2=.045, seg=28, bev=.010); cyl('sombre', .066, .06, (q * .095, .215, .24), 'y', r2=.050, seg=28); cyl('lumiere', .046, .012, (q * .095, .183, .24), 'y', seg=24); box('sombre', .014, .11, .04, (q * .10, .50, .22), None, .004)
box('accent', .40, .018, .10, (0, .560, .23), (-.20, 0, 0), .006)
for q in (-1, 1): box('accent', .012, .06, .11, (q * .20, .560, .23), None, .004)
def roue(R, l, at):
    cyl('sombre', R, l, at, 'x', seg=32, bev=.014); cyl('metal', R * .62, l + .010, at, 'x', seg=28); cyl('accent', R * .24, l + .022, at, 'x', seg=16)
    for i in range(5): a = i / 5 * math.tau; box('metal', l + .018, R * .50, R * .16, (at[0], at[1] + R * .36 * math.cos(a), at[2] + R * .36 * math.sin(a)), (a, 0, 0), .002)
part('vatsan', ('brasD', 'brasG')); roue(.088, .070, (.055, .035, 0)); part('vatsan', ('piedD', 'piedG')); roue(.056, .034, (.082, -.030, .035)); box('accent', .10, .018, .07, (0, -.012, -.115), (.35, 0, 0), .005)
part('vatsan', ('avantD', 'avantG')); box('sombre', .085, .10, .025, (0, -.14, -.066), None, .008); box('lumiere', .062, .068, .010, (0, -.14, -.078), None, .003)
for i in range(3): box('accent', .050, .012, .016, (.060, -.085 - i * .045, 0), (0, 0, -.5), .003)
part('vatsan', ('jambeD', 'jambeG')); box('accent', .020, .18, .03, (.058, -.19, .0), None, .006)
# Lucas : grand cœur sur la poitrine, épaulettes d'or, cape en plaques, cœurs aux poignets et aux genoux
part('lucas', 'torse'); coeur('accent', .098, .020, (0, .330, -.140)); coeur('lumiere', .078, .046, (0, .332, -.146)); box('accent', .30, .022, .24, (0, .470, 0), None, .008); box('accent', .27, .018, .02, (0, .218, -.128), None, .005)
for i in range(5):
    q = (i - 2) * .082
    for j in range(4): box('base' if j < 3 else 'accent', .080, .165 if j < 3 else .030, .012, (q * (1 + j * .12), .40 - j * .150 + (.065 if j == 3 else 0), .285 + j * .030 - abs(i - 2) * .010), (.18, 0, q * .5), .004)
box('accent', .42, .030, .05, (0, .480, .270), None, .010)
part('lucas', ('brasD', 'brasG')); box('accent', .16, .045, .21, (.045, .070, 0), (0, 0, -.28), .020, top=(.8, .85), seg=3); box('base', .15, .05, .19, (.050, .030, 0), (0, 0, -.35), .018)
for i in range(6): cyl('accent', .010, .045, (.118, .012, -.080 + i * .032), 'y', seg=10, bev=.003)
part('lucas', ('avantD', 'avantG')); ring('accent', .064, .010, (0, -.215, 0), 'y'); coeur('lumiere', .030, .020, (0, -.140, -.064)); part('lucas', ('jambeD', 'jambeG')); coeur('lumiere', .026, .016, (0, .002, -.082)); box('accent', .10, .016, .13, (0, -.315, .012), None, .004)
# Kenan : broche de kebab sur la poitrine, brassard de délégué, ordinateur à l'avant-bras gauche, broche et grils dans le dos
part('kenan', 'torse'); cyl('sombre', .092, .026, (0, .335, -.136), 'z', seg=32); ring('accent', .090, .010, (0, .335, -.148), seg=36); cyl('metal', .006, .150, (0, .337, -.166), 'y', seg=10, bev=0)
for i in range(6): cyl('rouge', .030 + i * .0055, .015, (0, .290 + i * .017, -.158), 'y', seg=20, bev=.004)
box('accent', .070, .036, .012, (.120, .420, -.158), (.12, 0, 0), .004); box('base', .046, .007, .008, (.120, .426, -.166), (.12, 0, 0), .001); box('base', .030, .006, .008, (.112, .413, -.167), (.12, 0, 0), .001)
cyl('metal', .010, .46, (0, .42, .245), 'y', seg=12, bev=0); cyl('sombre', .090, .022, (0, .205, .245), 'y', seg=28); boule('accent', .020, (0, .650, .245))
for i in range(11): cyl('rouge', .046 + i * .0036 + (.004 if i % 2 else 0), .029, (0, .235 + i * .030, .245), 'y', seg=24, bev=.008)
for q in (-1, 1):
    box('sombre', .026, .32, .110, (q * .130, .385, .245), (0, 0, q * -.06), .008)
    for i in range(4): box('lumiere', .010, .044, .072, (q * .114, .275 + i * .072, .245), (0, 0, q * -.06), .003)
part('kenan', 'brasG'); box('accent', .150, .070, .155, (.0, -.135, 0), None, .012, top=(1.05, 1.05)); box('base', .006, .030, .060, (-.080, -.135, 0), None, .002)
part('kenan', ('brasD', 'brasG')); box('base', .150, .075, .185, (.040, .045, 0), (0, 0, -.32), .028, top=(.78, .82), seg=3); box('accent', .156, .014, .192, (.044, .012, 0), (0, 0, -.32), .004)
part('kenan', 'avantG'); box('sombre', .020, .200, .150, (-.074, -.135, 0), None, .006); box('lumiere', .006, .160, .118, (-.086, -.135, 0), None, .002)
for i in range(5): box('sombre', .005, .008, .080 - (i * 37 % 5) * .010, (-.090, -.080 - i * .027, -.010), None, .001)
part('kenan', 'avantD'); cyl('metal', .007, .34, (.074, -.150, -.010), 'y', seg=10, bev=0)
for i in range(4): cyl('rouge' if i % 2 == 0 else 'accent', .023, .036, (.074, -.080 - i * .042, -.010), 'y', seg=16, bev=.007)
part('kenan', ('jambeD', 'jambeG')); box('accent', .016, .19, .034, (.060, -.19, 0), None, .005); part('kenan', ('cuisseD', 'cuisseG')); box('sombre', .030, .105, .100, (.080, -.17, 0), None, .010)
# Houssam : pioche en pixels sur la poitrine, clavier et souris aux avant-bras, tour de PC et ses ventilateurs dans le dos
part('houssam', 'torse'); box('sombre', .190, .176, .040, (0, .345, -.146), None, .006); PX = .0165
for j, l in enumerate(('..aaaaa..', '.aaaaaaa.', '.....maaa', '....mm.aa', '...mm..aa', '..mm...aa', '.mm.....a', 'mm.......', 'm........')):
    for i, q in enumerate(l):
        if q != '.': box('lumiere' if q == 'a' else 'metal', PX, PX, .012, ((4 - i) * PX, .345 + (4 - j) * PX, -.168), None, .001, seg=1)
box('sombre', .250, .400, .130, (0, .390, .285), None, .010); box('metal', .262, .012, .138, (0, .592, .285), None, .003); box('metal', .262, .012, .138, (0, .188, .285), None, .003)
for i, c in enumerate(('rouge', 'lumiere', 'bleu')):
    y = .510 - i * .122; ring(c, .050, .007, (0, y, .353), 'z', seg=32, s2=8); cyl('metal', .012, .014, (0, y, .353), 'z', seg=16)
    for k in range(6): a = k / 6 * math.tau; box('metal', .013, .034, .004, (.027 * math.sin(a), y + .027 * math.cos(a), .352), (0, 0, a), .001, seg=1)
for q in (-1, 1): box('lumiere', .006, .340, .010, (q * .127, .390, .300), None, .002)
part('houssam', ('brasD', 'brasG')); box('base', .150, .090, .170, (.045, .030, 0), None, .004, seg=1); box('accent', .156, .034, .176, (.045, .090, 0), None, .004, seg=1)
for i, h in enumerate((.030, .014, .036, .022, .012)): box('accent', .008, h, .035, (.121, .074 - h / 2, -.070 + i * .035), None, .001, seg=1)
part('houssam', 'avantG'); box('sombre', .018, .200, .130, (-.072, -.135, 0), None, .005)
for i in range(6):
    for j in range(4): box(('rouge', 'lumiere', 'bleu', 'accent')[(i + j) % 4] if (i * 3 + j) % 5 < 2 else 'metal', .012, .024, .024, (-.084, -.056 - i * .0315, -.045 + j * .030), None, .003, seg=1)
part('houssam', 'avantD'); box('sombre', .030, .130, .080, (.072, -.140, 0), None, .013, top=(.8, .85), seg=3); box('metal', .008, .060, .004, (.088, -.105, 0), None, .001); cyl('lumiere', .010, .012, (.090, -.105, 0), 'z', seg=14); box('rouge', .034, .008, .084, (.072, -.185, 0), None, .002)
part('houssam', ('jambeD', 'jambeG')); box('accent', .150, .028, .165, (0, -.060, .012), None, .003, seg=1)
for i, h in enumerate((.022, .036, .014, .028)): box('accent', .034, h, .008, (-.051 + i * .034, -.074 - h / 2, -.070), None, .001, seg=1)
if SEUL and SEUL not in S: sys.exit(f"Robot inconnu : {SEUL}. Robots : {', '.join(S)}")
FIC = os.path.join(OUT, f'robots-{SEUL}.glb' if SEUL else 'robots.glb')
tot = 0
for (r, p, m), bm in G.items():
    if SEUL and r != SEUL: continue
    bmesh.ops.triangulate(bm, faces=bm.faces[:]); me = bpy.data.meshes.new(f'{r}.{p}.{m}'); bm.to_mesh(me); tot += len(me.polygons); o = bpy.data.objects.new(f'{r}-{p}-{m}', me); bpy.context.collection.objects.link(o)
    for q in me.polygons: q.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(38))
print('TRIS', tot)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=FIC, export_format='GLB', export_materials='NONE', export_texcoords=False, export_apply=True, export_animations=False)
print('OK', os.path.getsize(FIC), S)
