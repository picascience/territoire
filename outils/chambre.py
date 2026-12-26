# Construit la chambre de Karim dans Blender, calcule la lumière (lightmap) et exporte.
# blender -b --factory-startup -P chambre.py -- <dossier textures> <dossier sortie> [échantillons] [taille] [--force]
# Si ni ce fichier ni les textures n'ont changé depuis la chambre du jeu, s'arrête tout de suite (--force pour recalculer quand même).
# Repère du jeu en mètres, Y vers le haut : +X mur du bureau, -X mur de la table grise, -Z fenêtre, +Z porte.
import bpy, bmesh, sys, os, json, math, random, hashlib
from mathutils import Vector, Matrix, noise
A = [a for a in sys.argv[sys.argv.index('--') + 1:] if a != '--force']; TEX, OUT = os.path.abspath(A[0]), os.path.abspath(A[1]); SPP = int(A[2]) if len(A) > 2 else 64; SIZE = int(A[3]) if len(A) > 3 else 2048
# même calcul que outils/empreinte.mjs
ICI = os.path.dirname(os.path.abspath(__file__)); sha = lambda b: hashlib.sha256(b).hexdigest(); lis = lambda f: open(f, 'rb').read()
EMP = sha('\n'.join([sha(lis(os.path.abspath(__file__)).replace(b'\r', b''))] + [f + ' ' + sha(lis(os.path.join(TEX, f))) for f in sorted(os.listdir(TEX)) if f.endswith('.jpg')]).encode())
DEJA = os.path.join(ICI, 'chambre.empreinte')
if '--force' not in sys.argv and os.path.exists(DEJA) and lis(DEJA).decode().strip() == EMP: print("Chambre inchangée : rien à recalculer (--force pour recalculer quand même)"); sys.exit(0)
LUE = float(os.environ.get('LUE', 1)); random.seed(7); os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
X, Z, H = 1.475, 1.8, 2.5
P = lambda x, y, z: Vector((x, -z, y))
MATS = {}; SOL = []
def mat(n, col=(.8, .8, .8), tex=None, emit=0, rough=.6):
    if n in MATS: return MATS[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; b = next(q for q in nt.nodes if q.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough
    if tex:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(TEX, tex + '.jpg'), check_existing=True); t.name = 'tex'
        uv = nt.nodes.new('ShaderNodeUVMap'); uv.uv_map = 'UVMap'; nt.links.new(uv.outputs[0], t.inputs[0]); nt.links.new(t.outputs[0], b.inputs['Base Color'])
    if emit: b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = emit
    m['col'] = list(col); MATS[n] = m; return m
# peintures et matières (couleurs linéaires)
mat('mur', (.78, .77, .74)); mat('plafond', (.74, .73, .71)); mat('papier', tex='papier'); mat('sol', tex='sol'); mat('tapis', tex='tapis'); mat('petit', tex='petit')
mat('blanc', (.80, .79, .76)); mat('pvc', (.84, .85, .85)); mat('volet', (.42, .45, .44)); mat('noir', (.012, .012, .014)); mat('cuir', tex='cuir'); mat('maille', tex='maille'); mat('couture', (.50, .49, .46)); mat('dechire', (.60, .59, .56)); mat('metal', (.35, .36, .37)); mat('alu', (.62, .62, .62))
mat('couette', tex='couette'); mat('uni', tex='uni'); mat('oreiller', tex='oreiller'); mat('rideau', tex='rideau'); mat('sombre', (.05, .05, .06)); mat('ardoise', tex='ardoise'); mat('drap', (.72, .72, .70))
mat('doudoune', (.008, .012, .045)); mat('ecran', (.02, .05, .12), emit=2.5); mat('touches', (.85, .85, .85), emit=.6); mat('tapisouris', (.50, .50, .51)); mat('bleu', (.0, .19, .72)); mat('vert', (.36, .50, .02)); mat('jaune', (.82, .66, .01)); mat('rouge', (.62, .03, .03)); mat('carton', (.40, .22, .09))
mat('thevert', (.13, .47, .03)); mat('eau', (.55, .63, .66)); mat('bois', (.58, .36, .17)); mat('rgb', (.5, .1, .9), emit=9); mat('ampoule', (1, .97, .9), emit=1); mat('jean', (.12, .22, .38)); mat('tissu1', (.03, .05, .16)); mat('tissu2', (.62, .57, .46)); mat('tissu3', (.10, .14, .42)); mat('tissu4', (.33, .34, .36)); mat('sac', (.012, .012, .013)); mat('brique', (.33, .045, .02)); mat('coupe', (.01, .13, .08))
mat('or', (.62, .40, .10)); mat('creme', (.60, .54, .45)); mat('cadranvert', (.004, .13, .075)); mat('nuit', (.006, .010, .035)); mat('scotch', (.62, .44, .17)); mat('lueur', (.10, 1, .62), emit=3); mat('gemme', (.01, .34, .19)); mat('lettre', (.7, .7, .7))

def fin(bm, n, m, uv=1.0, smooth=False, parent=None):
    me = bpy.data.meshes.new(n); bm.normal_update(); 
    L = bm.loops.layers.uv.get('UVMap') or bm.loops.layers.uv.new('UVMap')
    if uv:
        for f in bm.faces:
            a = [abs(q) for q in f.normal]; k = a.index(max(a))
            for l in f.loops: c = l.vert.co; l[L].uv = ((c.y, c.z) if k == 0 else (c.x, c.z) if k == 1 else (c.x, c.y)); l[L].uv = l[L].uv * uv
    bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(n, me); bpy.context.collection.objects.link(o); me.materials.append(MATS[m])
    for p in me.polygons: p.use_smooth = smooth
    return o
def turn(o, piv, yaw=0, pitch=0, roll=0):
    p = P(*piv); o.data.transform(Matrix.Translation(p) @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(pitch, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y') @ Matrix.Translation(-p)); return o
def box(n, x0, x1, y0, y1, z0, z1, m, bev=.004, seg=2, uv=1.0, smooth=True):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = P(x0 + (v.co.x + .5) * (x1 - x0), y0 + (v.co.z + .5) * (y1 - y0), z0 + (.5 - v.co.y) * (z1 - z0))
    if bev: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bev, .49 * min(x1 - x0, y1 - y0, z1 - z0)), segments=seg, profile=.5, affect='EDGES')
    o = fin(bm, n, m, uv, False)
    if bev and smooth:
        for p in o.data.polygons: p.use_smooth = True
        sharp(o)
    return o
def sharp(o, a=40):
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_auto_smooth(angle=math.radians(a)) if False else None; o.select_set(False)
    md = o.modifiers.new('wn', 'WEIGHTED_NORMAL'); md.keep_sharp = True
def tube(n, pts, r, m, res=6, bres=2, cyc=False):
    c = bpy.data.curves.new(n, 'CURVE'); c.dimensions = '3D'; s = c.splines.new('NURBS' if len(pts) > 3 else 'POLY'); s.points.add(len(pts) - 1)
    for i, p in enumerate(pts): s.points[i].co = (*P(*p), 1)
    if len(pts) > 3: s.order_u = 3; s.use_endpoint_u = True
    s.use_cyclic_u = cyc; c.bevel_depth = r; c.bevel_resolution = bres; c.resolution_u = res; c.use_fill_caps = True; o = bpy.data.objects.new(n, c); bpy.context.collection.objects.link(o)
    me = bpy.data.meshes.new_from_object(o); bpy.data.objects.remove(o); o = bpy.data.objects.new(n, me); bpy.context.collection.objects.link(o); me.materials.clear(); me.materials.append(MATS[m])
    if not me.uv_layers: me.uv_layers.new(name='UVMap')
    me.uv_layers[0].name = 'UVMap'
    for p in me.polygons: p.use_smooth = True
    return o
def lathe(n, x, y, z, prof, m, seg=24, uv=1.0):
    bm = bmesh.new(); R = []
    for r, h in prof: R.append([bm.verts.new(P(x + r * math.cos(i / seg * math.tau), y + h, z + r * math.sin(i / seg * math.tau))) for i in range(seg)] if r > 1e-5 else [bm.verts.new(P(x, y + h, z))])
    for a, b in zip(R, R[1:]):
        for i in range(seg):
            j = (i + 1) % seg; q = [a[i % len(a)], a[j % len(a)], b[j % len(b)], b[i % len(b)]]; q = list(dict.fromkeys(q))
            if len(q) > 2: bm.faces.new(q)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return fin(bm, n, m, uv, True)
def grid(n, nx, ny, f, m, uvs=(1, 1), smooth=True):
    bm = bmesh.new(); L = bm.loops.layers.uv.new('UVMap'); V = [[bm.verts.new(P(*f(i / nx, j / ny))) for i in range(nx + 1)] for j in range(ny + 1)]
    for j in range(ny):
        for i in range(nx):
            q = bm.faces.new((V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]))
            for l, (a, b) in zip(q.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[L].uv = (a / nx * uvs[0], b / ny * uvs[1])
    return fin(bm, n, m, 0, smooth)
def pile(x0, x1, y, z0, z1, layers):
    for i, (m, h) in enumerate(layers):
        o = box('pile', x0 + random.uniform(0, .02), x1 - random.uniform(0, .05), y, y + h, z0 + random.uniform(0, .02), z1 - random.uniform(0, .03), m, .018, 3)
        bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .1], cuts=4, use_grid_fill=True)
        for v in bm.verts: v.co += noise.noise_vector(v.co * 14 + Vector((i * 3.1, 0, y * 9))) * .009
        bm.to_mesh(o.data); bm.free(); y += h * .93
def solid(x0, x1, y0, y1, z0, z1, yaw=0, k=''): SOL.append(dict(x0=x0, x1=x1, y0=y0, y1=y1, z0=z0, z1=z1, yaw=yaw, k=k))

# ---------- murs, sol, plafond, fenêtre, porte ----------
def quad(n, a, b, c, d, m, uv=(1, 1), nx=1, ny=1):
    a, b, c, d = map(Vector, (a, b, c, d)); return grid(n, nx, ny, lambda u, v: tuple(a.lerp(b, u).lerp(d.lerp(c, u), v)), m, uv, False)
T = .328
quad('sol', (-X, 0, Z), (X, 0, Z), (X, 0, -Z), (-X, 0, -Z), 'sol', (2 * X / T, 2 * Z / T))
quad('plafond', (-X, H, -Z), (X, H, -Z), (X, H, Z), (-X, H, Z), 'plafond')
quad('murB', (X, 0, -Z), (X, 0, Z), (X, H, Z), (X, H, -Z), 'mur')
quad('murD', (-X, 0, Z), (-X, 0, -Z), (-X, H, -Z), (-X, H, Z), 'mur')
quad('murC', (X, 0, Z), (-X, 0, Z), (-X, H, Z), (X, H, Z), 'mur')
wx0, wx1, wy0, wy1, px = -1.02, .22, .86, 2.12, .26
quad('murA1', (-X, 0, -Z), (px, 0, -Z), (px, wy0, -Z), (-X, wy0, -Z), 'mur'); quad('murA2', (-X, wy1, -Z), (px, wy1, -Z), (px, H, -Z), (-X, H, -Z), 'mur')
quad('murA3', (-X, wy0, -Z), (wx0, wy0, -Z), (wx0, wy1, -Z), (-X, wy1, -Z), 'mur'); quad('murA4', (wx1, wy0, -Z), (px, wy0, -Z), (px, wy1, -Z), (wx1, wy1, -Z), 'mur')
quad('papier', (px, .0, -Z), (X, .0, -Z), (X, H, -Z), (px, H, -Z), 'papier', ((X - px) / 1.21, H / 1.83))
# coffrage derrière l'étagère
box('coffre', X - .30, X, 0, H, 1.42, Z, 'mur', 0)
# plinthes
for a in ((-X, -X + .012, -Z, Z), (-X, .42, Z - .012, Z), (X - .012, X, .82, 1.42)): box('plinthe', a[0], a[1], 0, .075, a[2], a[3], 'tissu4', .003, 1)
# fenêtre : cadre, deux battants, volet
w = -Z
box('volet', wx0, wx1, wy0, wy1, w - .09, w - .07, 'volet', 0)
for i in range(26): box('lame', wx0 + .06, wx1 - .06, wy0 + .05 + i * .046, wy0 + .093 + i * .046, w - .078, w - .060, 'volet', .006, 1)
for a in ((wx0 - .02, wx1 + .02, wy0 - .03, wy0 + .03), (wx0 - .02, wx1 + .02, wy1 - .03, wy1 + .03), (wx0 - .02, wx0 + .03, wy0, wy1), (wx1 - .03, wx1 + .02, wy0, wy1)): box('cadre', *a, w - .07, w + .025, 'pvc', .006)
mid = (wx0 + wx1) / 2
for s0, s1 in ((wx0 + .03, mid - .002), (mid + .002, wx1 - .03)):
    for a in ((s0, s1, wy0 + .03, wy0 + .11), (s0, s1, wy1 - .11, wy1 - .03), (s0, s0 + .07, wy0 + .11, wy1 - .11), (s1 - .07, s1, wy0 + .11, wy1 - .11)): box('battant', *a, w - .02, w + .045, 'pvc', .007)
box('poignee', mid + .025, mid + .05, 1.35, 1.42, w + .045, w + .06, 'pvc', .006); box('poignee2', mid + .028, mid + .046, 1.30, 1.42, w + .07, w + .085, 'pvc', .007)
# tringle et rideaux
tube('tringle', [(-X + .02, 2.27, w + .10), (.62, 2.27, w + .10)], .012, 'metal', bres=3); lathe('bout', .64, 2.258, w + .10, [(0, 0), (.02, .004), (.02, .02), (0, .024)], 'metal', 12)
def rideau(cx, w0, w1, y0, flare):
    def f(u, v):
        wd = w0 + (w1 - w0) * v ** 1.6; a = u * math.pi * 11; d = .032 + .02 * v
        return (cx + flare * v ** 1.7 + (u - .5) * wd + math.sin(a * 2.1 + v * 2) * .006, 2.29 - v * (2.29 - y0), w + .10 + math.sin(a) * d + math.sin(a * .37 + v * 5) * .012 * v)
    return grid('rideau', 88, 22, f, 'rideau', (1.2, 1))
rideau(.33, .20, .40, .80, .10); rideau(-1.33, .22, .26, .06, 0)
# porte
dx0, dx1 = -1.30, -.50
for a in ((dx0 - .06, dx0, 0, 2.08), (dx1, dx1 + .06, 0, 2.08), (dx0 - .06, dx1 + .06, 2.04, 2.10)): box('huis', *a, Z - (.034 if a[3] > 2.09 else .03), Z + .01, 'blanc', .005)
box('porte', dx0, dx1, .01, 2.04, Z - .014, Z, 'blanc', .003)
def moulure(x0, x1, y0, y1, arc):
    p = [(x0, y0), (x1, y0), (x1, y1)] + ([(x1 - .07, y1), (x1 - .16, y1 + .03), ((x0 + x1) / 2 + .08, y1 + .085), ((x0 + x1) / 2 - .08, y1 + .085), (x0 + .16, y1 + .03), (x0 + .07, y1)] if arc else []) + [(x0, y1), (x0, y0)]
    for a, b in zip(p, p[1:]): tube('moul', [(*a, Z - .015), (*b, Z - .015)], .011, 'blanc', bres=2)
moulure(dx0 + .12, dx1 - .12, .98, 1.72, True); moulure(dx0 + .12, dx1 - .12, .2, .82, False)
box('plaque', dx1 - .065, dx1 - .03, .90, 1.12, Z - .024, Z - .012, 'alu', .004); tube('bec', [(dx1 - .047, 1.05, Z - .02), (dx1 - .047, 1.05, Z - .065), (dx1 - .06, 1.05, Z - .07), (dx1 - .17, 1.048, Z - .07)], .009, 'alu')
def prise(x, y, z, face):
    if face == 'C': box('prise', x - .04, x + .04, y - .04, y + .04, z - .012, z, 'pvc', .005); o = lathe('trou', 0, 0, 0, [(0, .0), (.02, 0), (.022, .003)], 'tissu4', 16); turn(o, (0, 0, 0), 0, math.pi / 2); o.data.transform(Matrix.Translation(P(x, y, z - .013)))
    else: box('prise', -X, -X + .012, y - .04, y + .04, z - .04, z + .04, 'pvc', .005); box('trou', -X + .012, -X + .014, y - .018, y + .018, z - .018, z + .018, 'tissu4', .001)
prise(-.20, 1.12, Z, 'C'); prise(-.24, .28, Z, 'C'); prise(0, .28, .95, 'D'); prise(0, 1.55, .15, 'D'); prise(0, 1.55, .05, 'D')
# ampoule
bxx, bz = .12, .02
lathe('rosace', bxx, H - .02, bz, [(.055, .02), (.05, .004), (.02, 0)], 'blanc'); lathe('douille', bxx, H - .16, bz, [(.018, .15), (.016, .10), (.022, .09), (.021, .0)], 'tissu2', 16); lathe('ampoule', bxx, H - .26, bz, [(0, 0), (.018, .004), (.030, .02), (.033, .04), (.028, .062), (.019, .085), (.018, .11)], 'ampoule', 20)

# ---------- tapis ----------
o = box('tapis', -.62, .98, 0, .012, -.92, 1.34, 'tapis', .003, 1, smooth=False)
L = o.data.uv_layers['UVMap'].data
for lp in o.data.loops: c = o.data.vertices[lp.vertex_index].co; L[lp.index].uv = ((c.x + .62) / 1.6, (c.y + 1.34) / 2.26)
o = turn(box('petit', .70, 1.30, .010, .022, -.42, .40, 'petit', .003, 1, 1.4), (1, 0, 0), .05)

# ---------- lit ----------
bx0, bx1, bz0, bz1 = -.62, X - .01, -Z + .13, -.80
box('dossier', bx0, bx1, .10, .80, -Z + .10, -Z + .13, 'blanc', .008); box('tete', bx1 - .03, bx1, .06, .80, bz0, bz1, 'blanc', .008); box('pied', bx0 - .03, bx0, .0, .80, -Z + .10, bz1, 'blanc', .03, 4)
for a in (.20, .42): lathe('vis', 0, 0, 0, [(0, .002), (.012, .002), (.013, 0)], 'metal', 12).data.transform(Matrix.Translation(P(bx0 - .032, a, bz1 - .06)) @ Matrix.Rotation(-math.pi / 2, 4, 'Y'))
box('cadrelit', bx0, bx1, .16, .30, bz0, bz1, 'blanc', .006); mt = box('matelas', bx0 + .01, bx1 - .03, .28, .47, bz0, bz1 - .02, 'drap', .05, 5); box('matbord', bx1 - .55, bx1 - .03, .30, .475, bz0 + .01, bz1 - .012, 'brique', .045, 4)
def coussin(x0, x1, y0, y1, z0, z1, m, rx=0):
    def f(s):
        def g(u, v):
            a, b = u * 2 - 1, v * 2 - 1; t = max(0, (1 - abs(a) ** 3.5) * (1 - abs(b) ** 3.5)) ** .5; q = noise.noise(Vector((a * 3, b * 3, s * 2 + x0))) * .018 * t
            return ((x0 + x1) / 2 + a * (x1 - x0) / 2 * (1 - .06 * (1 - b * b)), (y0 + y1) / 2 + s * t * (y1 - y0) / 2 + q, (z0 + z1) / 2 + b * (z1 - z0) / 2 * (1 - .06 * (1 - a * a)))
        return g
    a = grid('coussin', 20, 20, f(1), m, (1, 1)); b = grid('coussinb', 20, 20, lambda u, v: f(-1)(1 - u, v), m)
    for q in (a, b): turn(q, (x1, y0, z0), 0, 0, rx)
coussin(1.02, 1.42, .46, .62, -1.63, -.98, 'oreiller', .22)
# rangements sous le lit
turn(box('caisse', .60, .92, 0, .115, -1.62, -1.34, 'carton', .003), (.76, 0, -1.48), .12); turn(box('caisse2', -.42, -.18, 0, .10, -1.30, -1.08, 'bleu', .006), (-.3, 0, -1.19), -.2)
for i in range(9): box('latte', bx0 + .05 + i * .22, bx0 + .12 + i * .22, .155, .165, bz0 + .02, bz1 - .02, 'bois', .002, 1)
# couette : vraie simulation de tissu posée sur le lit
def drape(n, m, cx, cz, sx, sz, yaw, y, frames, nx, nz, uv, cols, pin=-9):
    bm = bmesh.new(); L = bm.loops.layers.uv.new('UVMap'); V = []
    for j in range(nz + 1): V.append([bm.verts.new(P(0, 0, 0) + Vector(((i / nx - .5) * sx, (j / nz - .5) * sz, noise.noise(Vector((i * .13, j * .13, 3))) * .035))) for i in range(nx + 1)])
    for j in range(nz):
        for i in range(nx):
            f = bm.faces.new((V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]))
            for l, (a, b) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[L].uv = (a / nx * uv[0], b / nz * uv[1])
    o = fin(bm, n, m, 0, True); o.data.transform(Matrix.Translation(P(cx, y, cz)) @ Matrix.Rotation(yaw, 4, 'Z'))
    made = []
    for c in cols:
        if not any(q.type == 'COLLISION' for q in c.modifiers): md = c.modifiers.new('col', 'COLLISION'); c.collision.thickness_outer = .012; c.collision.cloth_friction = 60
    vg = o.vertex_groups.new(name='pin'); vg.add([v.index for v in o.data.vertices if -v.co.y < pin], 1, 'REPLACE'); cl = o.modifiers.new('cloth', 'CLOTH'); s = cl.settings; s.vertex_group_mass = 'pin' if pin > -9 else ''; s.quality = 8; s.mass = .5; s.tension_stiffness = 25; s.compression_stiffness = 12; s.bending_stiffness = 1.2; s.air_damping = 2; cl.collision_settings.distance_min = .008; cl.collision_settings.use_self_collision = True; cl.collision_settings.self_distance_min = .008; cl.point_cache.frame_end = frames + 1
    sc = bpy.context.scene; sc.frame_start = 1; sc.frame_end = frames + 1
    for f in range(1, frames + 1): sc.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me; sc.frame_set(1)
    sm = o.modifiers.new('s', 'SMOOTH'); sm.factor = .4; sm.iterations = 2
    for p in me.polygons: p.use_smooth = True
    return o
solb = box('_sol', -X, X, -.1, .012, -Z, Z, 'noir', 0); cols = [mt, solb] + [q for q in bpy.data.objects if q.name.startswith(('pied', 'cadrelit', 'dossier', 'matbord'))]
q1 = drape('couette', 'couette', .0, -1.02, 1.38, 1.22, .10, .535, 60, 72, 66, (.92, .82), cols, -1.22)
q2 = drape('uni', 'uni', .62, -1.12, .55, .98, -.12, .60, 45, 30, 48, (1.6, 2.7), cols + [q1], -1.42)
bpy.data.objects.remove(solb)
pile(.72, 1.02, .50, -1.62, -1.30, [('noir', .05), ('noir', .04), ('drap', .025)])

# ---------- bureau ----------
kx0, kx1, kz0, kz1, ky = .875, X - .005, -.785, .80, .74
box('plateau', kx0, kx1, ky - .034, ky, kz0, kz1, 'blanc', .003)
# caisson à trois tiroirs : façades noires à encoche, intérieurs creux où l'on peut entrer
TX, TC, TW, TH = kx0 + .003, kz0 + .21, .080, .108
TIR = [(.045, .300, .052), (.349, .176, .357), (.529, .176, .537)]   # bas, hauteur, fond
for a in ((kz0 + .003, kz0 + .018), (kz0 + .405, kz0 + .42)): box('joue', kx0 + .021, kx1, .0, ky - .034, a[0], a[1], 'blanc', .002)
box('dosc', kx1 - .012, kx1, .0, ky - .034, kz0 + .018, kz0 + .405, 'blanc', 0); box('soclec', kx0 + .03, kx1, 0, .044, kz0 + .018, kz0 + .405, 'blanc', .002)
def facade(y0, h):
    zz0, zz1, y1, r = kz0 + .010, kz0 + .412, y0 + h, .018; R = .007
    def arc(cx, cy, rr, a0, a1, n=7): return [(cx + rr * math.cos(a0 + (a1 - a0) * i / n), cy + rr * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]
    pi = math.pi; pts = arc(zz0 + R, y0 + R, R, pi, 1.5 * pi) + arc(zz1 - R, y0 + R, R, 1.5 * pi, 2 * pi) + arc(zz1 - R, y1 - R, R, 0, .5 * pi)
    pts += arc(TC + TW + R, y1 - R, R, .5 * pi, pi) + arc(TC + TW - r, y1 - TH + r, r, 0, -.5 * pi) + arc(TC - TW + r, y1 - TH + r, r, 1.5 * pi, pi) + arc(TC - TW - R, y1 - R, R, 0, .5 * pi) + arc(zz0 + R, y1 - R, R, .5 * pi, pi)
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new(P(TX, y, z)) for z, y in pts]); e = bmesh.ops.extrude_face_region(bm, geom=[f]); vs = [v for v in e['geom'] if isinstance(v, bmesh.types.BMVert)]; bmesh.ops.translate(bm, verts=vs, vec=P(.018, 0, 0)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    ed = [q for q in bm.edges if len(q.link_faces) == 2 and q.calc_face_angle(0) > 1.2]; bmesh.ops.bevel(bm, geom=ed, offset=.0016, segments=2, profile=.5, affect='EDGES'); bmesh.ops.triangulate(bm, faces=[q for q in bm.faces if len(q.verts) > 4]); return fin(bm, 'facade', 'noir', 1.0, False)
for i, (y0, h, fd) in enumerate(TIR):
    facade(y0, h); top = y0 + h; box('fondt', kx0 + .020, kx1 - .014, fd - .007, fd, kz0 + .022, kz0 + .401, 'creme', 0)
    for a in ((kz0 + .022, kz0 + .032), (kz0 + .391, kz0 + .401)): box('cote', kx0 + .021, kx1 - .02, fd, top - .022, a[0], a[1], 'blanc', .002)
    box('arr', kx1 - .032, kx1 - .022, fd, top - .022, kz0 + .032, kz0 + .391, 'blanc', .002)
    # peinture usée : arêtes de l'encoche et petits éclats
    for k in range(6): z = TC + random.uniform(-.03, .065); q = random.uniform(.0004, .0022); box('usure', TX - .0003, TX + random.uniform(.003, .010), top - TH - q, top - TH + .0004, z, z + random.uniform(.002, .014), 'creme', 0)
    for k in range(8): z, y = kz0 + random.uniform(.03, .39), y0 + random.uniform(.01, h - TH - .01); box('eclat', TX - .0004, TX + .001, y, y + random.uniform(.0008, .003), z, z + random.uniform(.0007, .0022), 'creme', 0)
box('usure2', TX - .0003, TX + .012, .3446, .3455, TC + TW + .012, kz0 + .405, 'bois', 0)
# ---------- dans les tiroirs : ce qu'on fabrique ensemble ----------
def pose(obs, x, y, z, yaw=0, pitch=0, roll=0):
    for o in obs: o.data.transform(Matrix.Translation(P(x, y, z)) @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(pitch, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y'))
def montre(x, y, z, yaw, cadran, boitier, bracelet, r=.021, etoiles=False):
    # boîtier debout, cadran vers -X, bracelet refermé derrière
    L = [lathe('boitier', 0, 0, 0, [(0, -.004), (r, -.004), (r + .002, .000), (r + .002, .005), (r - .002, .008), (r - .003, .0066)], boitier, 32), lathe('cadran', 0, .0062, 0, [(r - .003, 0), (0, .0002)], cadran, 32), lathe('couronne', 0, 0, 0, [(0, .006), (.003, .006), (.003, 0)], boitier, 10)]
    L[2].data.transform(Matrix.Translation(P(0, .002, r)) @ Matrix.Rotation(math.pi / 2, 4, 'X') @ Matrix.Translation(P(0, 0, 0)))
    for i in range(12):
        a = i / 12 * math.tau; q = box('index', -.0006, .0006, .0064, .0070, r - .0085, r - .0045, 'or' if cadran == 'cadranvert' else 'couture', 0); q.data.transform(Matrix.Rotation(a, 4, 'Z')); L.append(q)
    for a, l, w in ((2.2, r * .5, .0011), (.55, r * .72, .0008)): q = box('aiguille', -w, w, .0072, .0077, -.002, l, 'couture', 0); q.data.transform(Matrix.Rotation(a, 4, 'Z')); L.append(q)
    if etoiles:
        for i in range(26): a, d = random.uniform(0, 6.28), r * .82 * random.random() ** .5; w = random.uniform(.0003, .0007); L.append(box('astre', d * math.cos(a) - w, d * math.cos(a) + w, .0064, .0068, d * math.sin(a) - w, d * math.sin(a) + w, 'couture', 0))
    n, bw = 40, .0095; H2, D2 = .026, .030
    def b(ep):
        def g(u, v):
            a = .62 + u * (math.tau - 1.24); return ((H2 + ep) * math.cos(a), -.028 + (D2 + ep) * math.cos(a) * .0 + (D2 + ep) * math.cos(a), bw * (2 * v - 1) * (1 - .15 * math.sin(a / 2)))
        return lambda u, v: ((H2 + ep) * math.sin(.62 + u * (math.tau - 1.24)), -.029 + (D2 + ep) * math.cos(.62 + u * (math.tau - 1.24)), bw * (2 * v - 1))
    L += [grid('bracelet', n, 3, b(.0012), bracelet), grid('bracelet2', n, 3, b(-.0012), bracelet)]
    if boitier in ('alu', 'metal'):
        for i in range(17): a = .72 + i / 16 * (math.tau - 1.44); q = box('maillon', -.0025, .0025, -.0012, .0032, -bw * .55, bw * .55, boitier, .0008, 1); q.data.transform(Matrix.Translation(P(H2 * math.sin(a), -.029 + D2 * math.cos(a), 0)) @ Matrix.Rotation(a, 4, 'Y')); L.append(q)
    # couché vers l'avant : l'axe du cadran (Y) devient -X
    for o in L: o.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'Y'))
    pose(L, x, y + H2 + .002, z, yaw)
def scotch(x, y, z, yaw=0, r=.030, h=.018):
    pose([lathe('scotch', 0, 0, 0, [(r * .62, 0), (r, 0), (r, h), (r * .62, h)], 'scotch', 36), lathe('mandrin', 0, 0, 0, [(r * .62, h), (r * .56, h), (r * .56, 0), (r * .62, 0)], 'carton', 36)], x, y, z, yaw)
def sonique(x, y, z, yaw):
    r = .0085; L = [lathe('manche', 0, 0, 0, [(0, -.075), (.006, -.075), (r, -.071), (r, -.058), (.0072, -.056), (.0072, -.020), (r, -.018), (r, -.006), (.0060, .0), (.0060, .022), (.0095, .026), (.0095, .034), (.006, .038), (.0045, .050)], 'alu', 24), lathe('emetteur', 0, .050, 0, [(.0045, 0), (.0062, .004), (.0062, .011), (.003, .018), (0, .019)], 'lueur', 16), lathe('bague', 0, -.040, 0, [(.0072, 0), (.0088, .001), (.0088, .005), (.0072, .006)], 'or', 24), lathe('bague2', 0, -.028, 0, [(.0072, 0), (.0088, .001), (.0088, .005), (.0072, .006)], 'or', 24)]
    for i in range(4): a = i / 4 * math.tau + .4; L.append(tube('griffe', [(.0095 * math.cos(a), .030, .0095 * math.sin(a)), (.0120 * math.cos(a), .046, .0120 * math.sin(a)), (.0105 * math.cos(a), .060, .0105 * math.sin(a)), (.0062 * math.cos(a), .068, .0062 * math.sin(a))], .0011, 'alu', 3, 1))
    L.append(box('bouton', .0062, .0098, -.014, -.006, -.0025, .0025, 'lueur', .001, 1))
    pose(L, x, y + .0125, z, yaw, math.pi / 2)
def engrenage(x, y, z, r, h, m, yaw=0, n=14, pitch=0):
    pr = [(r * .28, 0), (r * .86, 0), (r * .86, h), (r * .28, h), (r * .28, 0)]; L = [lathe('roue', 0, 0, 0, pr, m, 28)]
    for i in range(n): q = box('dent', -r * .085, r * .085, 0, h, r * .82, r, m, .0008, 1); q.data.transform(Matrix.Rotation(i / n * math.tau, 4, 'Z')); L.append(q)
    pose(L, x, y, z, yaw, pitch)
y2, y1_, y0_ = TIR[2][2], TIR[1][2], TIR[0][2]
montre(1.12, y2, TC + .115, .35, 'cadranvert', 'alu', 'alu'); montre(1.25, y2, TC + .02, -.10, 'nuit', 'noir', 'noir', .022, True); montre(1.34, y2, TC - .10, -.35, 'couture', 'sombre', 'sombre', .018)
scotch(1.03, y2, TC - .125); turn(box('enveloppe', 1.10, 1.21, y2, y2 + .002, TC - .16, TC - .02, 'pvc', 0), (1.15, 0, TC - .1), .3); turn(box('carnet', 1.30, 1.42, y2, y2 + .012, TC + .06, TC + .16, 'bleu', .002), (1.36, 0, TC + .11), -.12)
sonique(1.10, y1_, TC - .09, .5); scotch(1.33, y1_, TC + .11, 0, .034, .024); scotch(1.332, y1_ + .024, TC + .108, 0, .027, .014)
turn(box('boitepetite', 1.28, 1.40, y1_, y1_ + .055, TC - .165, TC - .075, 'pvc', .002), (1.34, 0, TC - .12), .12)
for k in range(9): a, b = 1.02 + random.random() * .16, TC + .08 + random.random() * .08; q = lathe('vis', 0, 0, 0, [(0, .013), (.0014, .012), (.0014, .002), (.0034, .002), (.0034, 0), (0, 0)], 'alu', 10); pose([q], a, y1_ + .0034, b, random.uniform(0, 6), math.pi / 2)
box('cleusb', 1.205, 1.215 + .03, y1_, y1_ + .007, TC + .12, TC + .136, 'vert', .0015); box('cleusb2', 1.245, 1.257, y1_ + .001, y1_ + .006, TC + .122, TC + .134, 'alu', 0)
engrenage(1.06, y0_, TC + .09, .034, .008, 'or'); engrenage(1.12, y0_ + .001, TC + .125, .021, .007, 'metal', .2, 10); engrenage(1.385, y0_ + .045, TC + .02, .045, .009, 'or', 0, 16, math.pi / 2 - .2)
turn(box('carton3', 1.27, 1.40, y0_, y0_ + .125, TC - .17, TC - .05, 'carton', .003), (1.33, 0, TC - .1), .1); turn(box('cahiers', 1.24, 1.42, y0_, y0_ + .010, TC + .05, TC + .17, 'rouge', .002), (1.3, 0, TC + .1), .1); turn(box('cahiers2', 1.245, 1.42, y0_ + .010, y0_ + .022, TC + .05, TC + .17, 'nuit', .002), (1.3, 0, TC + .1), .02)
o = lathe('gemme', 0, 0, 0, [(0, 0), (.020, .016), (.026, .030), (.018, .040), (0, .040)], 'gemme', 8); o.data.transform(Matrix.Translation(P(1.055, y0_, TC - .11)) @ Matrix.Rotation(.35, 4, 'X'))
for p in o.data.polygons: p.use_smooth = False
turn(box('marche', .925, .985, y0_, y0_ + .075, TC - .055, TC + .055, 'bois', .004), (.95, 0, TC), .06)
for xx in (kx0 + .05, kx1 - .05): lathe('patte', xx, 0, kz1 - .05, [(0, 0), (.022, 0), (.02, .02), (.02, ky - .034)], 'blanc', 18)
box('sousmain', kx0 + .02, kx0 + .40, ky, ky + .004, -.12, .74, 'tapisouris', .0018, 1)
# écran
sx, sz0, sz1 = 1.30, -.05, .49
box('dalle', sx, sx + .03, ky + .115, ky + .435, sz0, sz1, 'noir', .005); quad('ecran', (sx - .0008, ky + .127, sz0 + .008), (sx - .0008, ky + .127, sz1 - .008), (sx - .0008, ky + .428, sz1 - .008), (sx - .0008, ky + .428, sz0 + .008), 'ecran')
box('mat', sx + .035, sx + .065, ky + .01, ky + .30, .20, .24, 'noir', .008); tube('pied1', [(sx + .05, ky + .02, .22), (sx - .13, ky + .008, .06)], .012, 'noir'); tube('pied2', [(sx + .05, ky + .02, .22), (sx - .13, ky + .008, .38)], .012, 'noir')
tube('cable', [(sx + .04, ky + .14, .28), (sx + .0, ky + .03, .33), (sx - .04, ky + .005, .40), (sx + .02, ky + .005, .52), (sx - .06, ky + .005, .56), (sx - .11, ky + .005, .50)], .003, 'noir')
# clavier et souris
box('clavier', 1.0, 1.125, ky + .004, ky + .022, -.03, .34, 'pvc', .005)
for r in range(5):
    c = 0; z = -.022
    while z < .325: wd = .0225 if not (r == 0 and c == 4) else .10; box('touche', 1.007 + r * .0228, 1.007 + r * .0228 + .0195, ky + .02, ky + .032, z, z + wd - .003, 'touches', .003, 1); z += wd; c += 1
turn(lathe('souris', 0, 0, 0, [(.030, 0), (.032, .008), (.030, .02), (.022, .032), (.010, .037), (0, .038)], 'pvc', 24), (0, 0, 0)).data.transform(Matrix.Translation(P(1.06, ky + .004, .50)) @ Matrix.Diagonal((1.85, 1, 1, 1)))
tube('fil', [(1.12, ky + .012, .10), (1.18, ky + .01, .10), (1.25, ky + .005, .14), (1.38, ky + .005, .20)], .003, 'pvc')
# trousse
o = lathe('trousse', 0, 0, 0, [(0, -.115), (.028, -.114), (.034, -.10), (.034, .10), (.028, .114), (0, .115)], 'vert', 20); o.data.transform(Matrix.Translation(P(1.155, ky + .036, -.42)) @ Matrix.Rotation(-.35, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'Y'))
# affaires posées sur le bureau : tapis de découpe, casque, batterie, papier, feuilles, stylo
box('mtapis', 1.20, 1.45, ky, ky + .004, -.76, -.45, 'coupe', .001, 1)
for i in range(1, 6): box('ligne', 1.205, 1.445, ky + .0040, ky + .0043, -.76 + i * .052 - .0005, -.76 + i * .052 + .0005, 'thevert', 0)
for i in range(1, 5): box('ligne', 1.20 + i * .05 - .0005, 1.20 + i * .05 + .0005, ky + .0040, ky + .0043, -.755, -.455, 'thevert', 0)
bt = [box('batterie', 1.25, 1.32, ky + .004, ky + .030, -.72, -.58, 'noir', .010, 4)]; turn(bt[0], (1.28, 0, -.65), .25); tube('cabb', [(1.29, ky + .018, -.57), (1.30, ky + .012, -.52), (1.38, ky + .008, -.50), (1.42, ky + .007, -.58), (1.38, ky + .007, -.66)], .0022, 'noir')
lathe('rouleau', .965, ky, -.715, [(.020, 0), (.052, 0), (.054, .004), (.054, .096), (.052, .10), (.020, .10), (.020, 0)], 'drap', 32); lathe('tuber', .965, ky + .0005, -.715, [(.0195, 0), (.0195, .099)], 'carton', 24)
for i in range(6): turn(box('feuilles', .885, 1.095, ky + i * .0021, ky + .002 + i * .0021, -.625, -.33, 'pvc', 0), (.99, 0, -.48), -.10 + random.uniform(-.012, .012))
pose([lathe('stylo', 0, 0, 0, [(0, -.07), (.0012, -.068), (.0036, -.058), (.0036, .065), (0, .066)], 'creme', 8), lathe('capuchon', 0, 0, 0, [(.0042, .02), (.0046, .024), (.0046, .066), (0, .072)], 'gemme', 10)], .97, ky + .0172, -.47, .4, math.pi / 2)
def casque(x, y, z, yaw):
    n = 22; L = [tube('arceau', [(0, .085 + .085 * math.sin(a), .082 * math.cos(a)) for a in [math.pi * i / 12 for i in range(13)]], .0075, 'creme', 4, 3), tube('coussinet', [(0, .078 + .083 * math.sin(a), .078 * math.cos(a)) for a in [math.pi * (.28 + .44 * i / 8) for i in range(9)]], .0105, 'creme', 4, 3)]
    for s in (-1, 1):
        a = lathe('coque', 0, 0, 0, [(0, .026), (.030, .025), (.040, .017), (.042, .004), (.040, 0)], 'creme', 28); b = lathe('mousse', 0, 0, 0, [(.040, .0), (.042, -.008), (.036, -.018), (.026, -.018), (.022, -.006), (0, -.005)], 'tissu2', 28)
        for q in (a, b): q.data.transform(Matrix.Translation(P(0, .068, s * .082)) @ Matrix.Rotation(-s * math.pi / 2, 4, 'X') @ Matrix.Scale(1.18, 4, Vector((0, 1, 0)))); L.append(q)
    L.append(tube('micro', [(.0, .045, .105), (-.05, .030, .112), (-.10, .026, .105)], .0022, 'creme', 4, 1)); pose(L, x, y, z, yaw, 0, 1.25)
casque(1.12, ky + .042, -.20, .5)
# tour du PC et câbles
box('tour', 1.0, 1.44, .03, .50, .50, .72, 'noir', .008); box('vitre', .985, 1.0, .05, .48, .51, .71, 'sombre', .004)
for i in range(3):
    pts = [(.982, .125 + i * .14 + .052 * math.sin(a / 12 * math.tau), .61 + .052 * math.cos(a / 12 * math.tau)) for a in range(12)]; tube('rgb', pts, .0045, 'rgb', 3, 1, True)
for i in range(9): r = .07 + i * .004; tube('boucle', [(1.22 + r * math.cos(a) + .01 * math.sin(i), .035 + i * .006, .30 + r * .8 * math.sin(a)) for a in [q / 9 * math.tau for q in range(9)]], .0035, 'pvc', 3, 1, True)
box('multi', 1.36, 1.42, .06, .11, .05, .36, 'pvc', .006); tube('cab2', [(1.40, .72, .3), (1.42, .5, .25), (1.40, .3, .34), (1.39, .11, .2)], .004, 'noir'); tube('cab3', [(1.40, .72, .1), (1.38, .4, .16), (1.42, .25, .05), (1.39, .11, .12)], .004, 'noir')

# ---------- chaise et doudoune ----------
# fauteuil « gamer » d'après photos : dossier baquet à deux ouvertures, filet au centre, surpiqûres, accoudoirs en boucle, usure
hx, hz = .36, .02
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a))))
def courbe(T, v):
    for (a, p), (b, q) in zip(T, T[1:]):
        if v <= b: return p + (q - p) * sst(a, b, v)
    return T[-1][1]
DW = [(0, .205), (.25, .222), (.52, .243), (.72, .246), (.88, .175), (1, .135)]
dl = lambda v: courbe(DW, v)
def dosbase(v): return hx - .225 - .115 * v + .022 * math.exp(-((v - .24) / .16) ** 2)
def dosf(s, v, e=0):
    """surface avant du dossier ; s de -1 à 1, v du bas vers le haut, e = décollement"""
    a = abs(s); T = .040 * max(0, 1 - a ** 7) ** .5 * max(0, 1 - max(0, (v - .5) * 2) ** 12) ** .5 * max(0, 1 - max(0, 1 - v * 2) ** 16) ** .5
    b = .036 * sst(.42, .80, a) * (1 - sst(.93, 1, a)) * (1 - .65 * sst(.70, .92, v)); ap = .020 * sst(.80, .84, v) * (1 - sst(.95, .985, v)) * (1 - sst(.46, .56, a * dl(v) / .175))
    creux = -.0035 * math.exp(-((v - .335) / .008) ** 2) - .003 * math.exp(-((a - .50) / .012) ** 2) * (v < .70)
    return (dosbase(v) + T + b + ap + creux + e, .475 + .72 * v, hz + s * dl(v))
def dosa(s, v):
    a = abs(s); T = .040 * max(0, 1 - a ** 7) ** .5 * max(0, 1 - max(0, (v - .5) * 2) ** 12) ** .5 * max(0, 1 - max(0, 1 - v * 2) ** 16) ** .5
    return (dosbase(v) - T, .475 + .72 * v, hz + s * dl(v))
def ferme(n, nu, nv, f, g, choix):
    bm = bmesh.new()
    for k, F in ((1, f), (-1, g)):
        V = [[bm.verts.new(P(*F(i / nu * 2 - 1, j / nv))) for i in range(nu + 1)] for j in range(nv + 1)]
        for j in range(nv):
            for i in range(nu): q = [V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]]; bm.faces.new(q).material_index = choix((i + .5) / nu * 2 - 1, (j + .5) / nv) if k > 0 else 0
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=2e-5); bmesh.ops.dissolve_degenerate(bm, dist=1e-6, edges=bm.edges[:]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    o = fin(bm, n, 'cuir', 1.0, True); o.data.materials.append(MATS['maille']); o.data.materials.append(MATS['dechire']); return o
def dome(s, v): return abs(s) < .50 and .02 < v < .335 + .235 * max(0, 1 - (s / .50) ** 2) ** .5
dos = ferme('dossier', 64, 84, dosf, dosa, lambda s, v: 1 if dome(s, v) else 0)
OV, OZ, OY = .705, .150, (.026, .050)
for s in (-1, 1):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=36, radius1=1, radius2=1, depth=.5); bm.transform(Matrix.Translation(P(hx - .30, .475 + .72 * OV, hz + s * OZ)) @ Matrix.Rotation(s * .16, 4, 'X') @ Matrix.Diagonal((1, OY[0], OY[1], 1)) @ Matrix.Rotation(math.pi / 2, 4, 'Y')); c = fin(bm, 'trou', 'maille', 1, False)
    md = dos.modifiers.new('b', 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.solver = 'EXACT'; md.object = c; bpy.context.view_layer.objects.active = dos; bpy.ops.object.modifier_apply(modifier='b'); bpy.data.objects.remove(c)
    # bourrelet en filet autour de l'ouverture
    pts = []
    for i in range(20):
        a = i / 20 * math.tau; dy, dz = OY[1] * 1.10 * math.sin(a), OY[0] * 1.18 * math.cos(a); ca, sa = math.cos(s * .16), math.sin(s * .16); z, y = dz * ca + dy * sa * 1, dy * ca - dz * sa; v = OV + y / .72; ss = (s * OZ + z) / dl(v); q = dosf(ss, v, -.004); pts.append(q)
    tube('bourrelet', pts, .0085, 'maille', 3, 3, True)
# coutures : trait sombre et points clairs posés sur la surface
def suit(F, pts, n=60): return [F(*[pts[min(int(t), len(pts) - 2)][k] + (pts[min(int(t), len(pts) - 2) + 1][k] - pts[min(int(t), len(pts) - 2)][k]) * (t - min(int(t), len(pts) - 2)) for k in (0, 1)]) for t in [i / n * (len(pts) - 1) for i in range(n + 1)]]
def points(L, pas=.0085, plein=.0055, r=.00085):
    bm = bmesh.new(); d = 0; A = [P(*p) for p in L]
    for a, b in zip(A, A[1:]):
        l = (b - a).length
        if l < 1e-6: continue
        u = (b - a) / l; w = u.cross(Vector((.3, .5, .8))).normalized() * r; x = u.cross(w); t = -d
        while t < l:
            p, q = a + u * max(0, t), a + u * min(l, t + plein)
            if t + plein > 0 and (q - p).length > .0008:
                V = [bm.verts.new(c + e) for c in (p, q) for e in (w, x, -w, -x)]
                for i in range(4): bm.faces.new((V[i], V[(i + 1) % 4], V[4 + (i + 1) % 4], V[4 + i]))
            t += pas
        d = l - (t - pas)
    fin(bm, 'points', 'couture', 0, False)
def surpiqure(F, pts, n=60, dbl=.012):
    e = lambda k: (lambda s, v: F(s + k, v, .0006)); points(suit(e(-dbl), pts, n)); points(suit(e(dbl), pts, n)); tube('fente', suit(lambda s, v: F(s, v, -.0008), pts, min(n, 40)), .0016, 'noir', 2, 1)
for s in (-1, 1):
    surpiqure(dosf, [(s * .87, .03), (s * .87, .30), (s * .87, .62), (s * .86, .80), (s * .80, .93)], 70, .022)
    tube('fente', suit(lambda a, v: dosf(a, v, -.0006), [(s * .50, .02), (s * .50, .33)], 20), .0014, 'noir', 2, 1); surpiqure(dosf, [(s * .62, .97), (s * .56, .88), (s * .44, .775)], 20, .02)
tube('fente', suit(lambda a, v: dosf(a, v, -.0006), [(-.5, .335), (.5, .335)], 24), .0014, 'noir', 2, 1); tube('fente', [dosf(.50 * math.cos(a), .335 + .235 * math.sin(a), -.0002) for a in [math.pi * i / 30 for i in range(31)]], .0016, 'noir', 2, 1); tube('fente', suit(lambda a, v: dosf(a, v, 0), [(0, .575), (0, .775)], 12), .0012, 'noir', 2, 1); tube('fente', suit(lambda a, v: dosf(a, v, -.001), [(-.44, .775), (0, .762), (.44, .775)], 24), .0018, 'noir', 2, 1)
# assise : bourrelets latéraux, filet au centre, cuir de l'avant déchiré comme en vrai
def assf(s, u, e=0):
    a = abs(s); w = .245 + .012 * math.sin(u * math.pi); T = max(0, 1 - a ** 9) ** .5 * max(0, 1 - max(0, u * 2 - 1) ** 9) ** .5 * max(0, 1 - max(0, 1 - 2 * u) ** 14) ** .5
    b = .030 * sst(.50, .80, a) * (1 - .55 * sst(.62, .95, u)); creux = -.003 * math.exp(-((a - .52 - .10 * max(0, u - .6)) / .012) ** 2) - .003 * math.exp(-((u - .60) / .008) ** 2) * (a < .5); pli = .0022 * noise.noise(Vector((s * 5, u * 7, 2))) * sst(.55, .8, u)
    return (hx - .225 + .505 * u, .445 + T * .055 + b * T + creux + pli - .030 * sst(.80, 1, u) + e, hz + s * w)
def assb(s, u):
    a = abs(s); w = .245 + .012 * math.sin(u * math.pi); T = max(0, 1 - a ** 9) ** .5 * max(0, 1 - max(0, u * 2 - 1) ** 9) ** .5 * max(0, 1 - max(0, 1 - 2 * u) ** 14) ** .5; return (hx - .225 + .505 * u, .445 - T * .045 - .030 * sst(.80, 1, u) * (1 - T), hz + s * w)
ferme('assise', 64, 72, assf, assb, lambda s, u: 1 if abs(s) < .52 and .03 < u < .60 else 0)
def dechirure(F, n, m, S0, S1, U0, long, e):
    # rideau de fibres claires à bord irrégulier, collé à la surface
    bm = bmesh.new(); V = []
    for i in range(n + 1):
        a = S0 + (S1 - S0) * i / n; l = long(a); V.append([bm.verts.new(P(*F(a + noise.noise(Vector((a * 60, k * .9, 3))) * .006 * k, U0 + l * k / m, e * (1 - (k == m))))) for k in range(m + 1)])
    for a, b in zip(V, V[1:]):
        for k in range(m): bm.faces.new((a[k], b[k], b[k + 1], a[k + 1]))
    return fin(bm, 'dechirure', 'dechire', 1, True)
def lg(s):
    q = noise.noise(Vector((s * 26, 1, 1))) + .8 * noise.noise(Vector((s * 75, 3, 4))) + .5 * noise.noise(Vector((s * 190, 5, 2)))
    return max(.0015, .012 + .012 * q + max(0, .17 * math.exp(-((s - .31) / .12) ** 2) * (.45 + 1.1 * q)) + max(0, .075 * math.exp(-((s + .34) / .09) ** 2) * (.35 + 1.2 * q)))
dechirure(assf, 260, 6, -.48, .49, .603, lg, .0009)
def tache(F, t, a, rt, ra, g, e=.0007, n=26):
    bm = bmesh.new(); c = bm.verts.new(P(*F(t, a, e))); V = []
    for i in range(n): b = i / n * math.tau; k = .55 + .9 * abs(noise.noise(Vector((math.cos(b) * 2.3, math.sin(b) * 2.3, g)))) + .5 * noise.noise(Vector((math.cos(b) * 6, math.sin(b) * 6, g + 9))); V.append(bm.verts.new(P(*F(t + rt * k * math.cos(b), a + ra * k * math.sin(b), e))))
    for i in range(n): bm.faces.new((c, V[i], V[(i + 1) % n]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); fin(bm, 'tache', 'dechire', 1, False)
for k, (a, u, x, y) in enumerate(((.10, .70, .012, .010), (.20, .80, .008, .016), (.40, .83, .010, .02), (.05, .665, .02, .006), (-.22, .665, .012, .008))): tache(assf, a, u, x, y, k * 3.7)
for s in (-1, 1): surpiqure(assf, [(s * .53, .05), (s * .53, .60), (s * .56, .80), (s * .575, .97)], 60, .016); surpiqure(assf, [(s * .90, .06), (s * .90, .5), (s * .89, .95)], 60, .014)
tube('fente', suit(lambda a, v: assf(a, v, -.0004), [(-.52, .60), (.52, .60)], 30), .0016, 'noir', 2, 1)
random.seed(21)
for k in range(9): # lambeaux de simili qui se soulèvent
    a, u = random.choice([random.uniform(.14, .47), random.uniform(-.46, -.20)]), random.uniform(.615, .70); x, y, z = assf(a, u, .0008); turn(box('lambeau', x - .006, x + random.uniform(.006, .016), y, y + .0009, z - .003, z + .004, 'cuir', 0), (x, y, z), random.uniform(-.6, .6), random.uniform(-.3, .3), random.uniform(-.35, .05))
# accoudoirs en boucle : dessus rembourré, dessous en plastique, simili usé
def balaye(n, pts, rx, ry, m, ns=60, seg=14):
    c = lambda t: [sum(w * q[k] for w, q in zip(poids(t), pts)) for k in (0, 1)]
    def poids(t):
        i = min(int(t), len(pts) - 2); f = t - i; W = [0] * len(pts); h = [(-f + 2 * f * f - f ** 3) / 2, (2 - 5 * f * f + 3 * f ** 3) / 2, (f + 4 * f * f - 3 * f ** 3) / 2, (-f * f + f ** 3) / 2]
        for k, a in zip((i - 1, i, i + 1, i + 2), h): W[min(len(pts) - 1, max(0, k))] += a
        return W
    bm = bmesh.new(); R = []
    for j in range(ns + 1):
        t = j / ns * (len(pts) - 1); p, q, r = c(t), c(max(0, t - .01)), c(min(len(pts) - 1, t + .01)); dx, dy = r[0] - q[0], r[1] - q[1]; l = math.hypot(dx, dy) or 1; nx, ny = -dy / l, dx / l; k = max(.05, min(1, j / 2.5, (ns - j) / 2.5)) ** .5
        R.append([bm.verts.new(P(p[0] + nx * ry * k * (lambda c_: math.copysign(abs(c_) ** .75, c_))(math.sin(a)), p[1] + ny * ry * k * (lambda c_: math.copysign(abs(c_) ** .75, c_))(math.sin(a)), z0 + rx * k * (lambda c_: math.copysign(abs(c_) ** .75, c_))(math.cos(a)))) for a in [i / seg * math.tau for i in range(seg)]])
    for j in range(ns):
        for i in range(seg): bm.faces.new((R[j][i], R[j][(i + 1) % seg], R[j + 1][(i + 1) % seg], R[j + 1][i]))
    bm.faces.new(R[0]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); fin(bm, n, m, 1, True); zz = z0; cs = lambda q: math.copysign(abs(q) ** .75, q)
    def F(t, a, e=0):
        t = t * (len(pts) - 1); p, q, r = c(t), c(max(0, t - .01)), c(min(len(pts) - 1, t + .01)); dx, dy = r[0] - q[0], r[1] - q[1]; l = math.hypot(dx, dy) or 1; a *= math.tau; return (p[0] - dy / l * (ry + e) * cs(math.sin(a)), p[1] + dx / l * (ry + e) * cs(math.sin(a)), zz + (rx + e) * cs(math.cos(a)))
    return F
for s in (-1, 1):
    z0 = hz + s * .297; L = [(-.235, .665), (-.20, .725), (-.12, .757), (0, .763), (.12, .748), (.205, .695), (.236, .610), (.215, .525), (.14, .462), (.03, .430), (-.09, .418)]; L = [(hx + a, b) for a, b in L]
    balaye('accoud', L, .017, .013, 'noir', 90, 12); F = balaye('coussinbras', [(a, b + .009) for a, b in L[1:5]] + [(L[5][0] + .007, L[5][1] + .006), (L[6][0] + .009, L[6][1])], .029, .0165, 'cuir', 90, 24)
    ex = .06 if s > 0 else .44
    for k, (t, da, rt, ra) in enumerate(((.62, 0, .035, .035), (.665, .02, .016, .02), (.55, -.03, .008, .012), (.74, .03, .010, .014), (.44, .05, .005, .01))): tache(F, t if s > 0 else t - .10, ex + da, rt, ra, k * 5.1 + s, .0006)
    box('patteb', hx - .10, hx - .03, .400, .425, min(hz + s * .13, z0 + s * .01), max(hz + s * .13, z0 + s * .01), 'noir', .006, 2); box('pattec', hx - .262, hx - .222, .60, .68, min(hz + s * .19, z0 + s * .012), max(hz + s * .19, z0 + s * .012), 'noir', .008, 2)
    for a in (-.085, -.045): lathe('visb', 0, 0, 0, [(0, .003), (.006, .002), (.006, 0)], 'metal', 10).data.transform(Matrix.Translation(P(hx + a, .400, hz + s * .20)) @ Matrix.Rotation(math.pi, 4, 'X'))
# mécanique, vérin, étoile à cinq branches et roulettes doubles
box('platine', hx - .13, hx + .11, .375, .402, hz - .085, hz + .085, 'noir', .006); box('mecan', hx - .08, hx + .07, .345, .378, hz - .055, hz + .055, 'sombre', .010); tube('levier', [(hx + .02, .362, hz + .05), (hx + .02, .362, hz + .17), (hx + .02, .355, hz + .22)], .0055, 'noir', 3, 2); lathe('mollette', 0, 0, 0, [(0, .03), (.020, .03), (.024, .026), (.024, .004), (.020, 0)], 'noir', 18).data.transform(Matrix.Translation(P(hx + .10, .362, hz)) @ Matrix.Rotation(math.pi / 2, 4, 'Y'))
lathe('verin', hx, .09, hz, [(.036, 0), (.036, .055), (.031, .06), (.030, .15), (.027, .155), (.027, .20), (.020, .205), (.020, .26)], 'noir', 22); lathe('tige', hx, .29, hz, [(.0145, 0), (.0145, .06)], 'metal', 18); lathe('moyeu', hx, .075, hz, [(0, 0), (.040, 0), (.048, .012), (.048, .048), (.038, .062), (0, .062)], 'noir', 24)
for i in range(5):
    a = i / 5 * math.tau + .3; bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for _ in range(1): bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if abs(e.verts[0].co.x - e.verts[1].co.x) > .5], cuts=6)
    for v in bm.verts: t = v.co.x + .5; v.co = Vector((.035 + t * .262, v.co.y * (.050 - .020 * t), .112 - .040 * t ** 1.5 + v.co.z * (.036 - .012 * t)))
    bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > .8], offset=.006, segments=2, affect='EDGES'); bm.transform(Matrix.Translation(P(hx, 0, hz)) @ Matrix.Rotation(-a, 4, 'Z')); fin(bm, 'branche', 'noir', 1, True); ex, ez = hx + .285 * math.cos(a), hz + .285 * math.sin(a)
    lathe('pivot', ex, .048, ez, [(.007, 0), (.007, .024)], 'metal', 10); b = a + 1.1 + i * .9; cap = lathe('capot', 0, 0, 0, [(0, -.011), (.024, -.011), (.027, -.006), (.027, .006), (.024, .011), (0, .011)], 'noir', 18); cap.data.transform(Matrix.Translation(P(ex, .034, ez)) @ Matrix.Rotation(-b, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'X') @ Matrix.Diagonal((.96, .96, .6, 1)))
    for s in (-.0135, .0135): o = lathe('roue', 0, 0, 0, [(0, -.007), (.018, -.008), (.026, -.007), (.0285, 0), (.026, .007), (.018, .008), (0, .007)], 'sombre', 20); o.data.transform(Matrix.Translation(P(ex - s * math.sin(b), .0405, ez + s * math.cos(b))) @ Matrix.Rotation(-b, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'X'))
# doudoune : passée par-dessus le haut du dossier, elle pend derrière
def coat(u, v):
    s = u * 2 - 1; l = v * .90; rib = abs(math.sin(l * 34)) ** .5 * .010; pl = math.sin(s * 9 + l * 4) * .010 * min(1, l * 2) + noise.noise(Vector((s * 3, l * 5, 7))) * .012
    if l < .12: x, y, w = dosbase(.90) + .052 * (1 - .8 * abs(s) ** 5) + rib - .02 * abs(s) ** 3, 1.080 + l - .018 * s * s, .205
    elif l < .22: a = (l - .12) / .10 * math.pi; x, y, w = dosbase(1) + .010 - .02 * abs(s) ** 5 + (.047 * (1 - .85 * abs(s) ** 5) + rib) * math.cos(a), 1.198 + (.024 + rib) * math.sin(a) - .030 * s * s - .03 * abs(s) ** 6, .205
    else: k = l - .22; x, y, w = dosbase(max(0, 1 - k / .72)) - .066 - rib - pl - .05 * k - .03 * math.cos(s * 1.4) * min(1, k * 4), 1.198 - k - .030 * s * s, .205 + .085 * sst(0, .3, k)
    return (x + (.05 * sst(.75, 1, abs(s)) if l > .30 else 0), y, hz + s * w)
grid('doudoune', 64, 120, coat, 'doudoune')
lathe('capuche', 0, 0, 0, [(.0, .20), (.06, .195), (.105, .16), (.125, .10), (.12, .04), (.09, 0), (0, -.01)], 'doudoune', 24).data.transform(Matrix.Translation(P(hx - .455, .98, hz)) @ Matrix.Diagonal((.50, 1.4, .60, 1)))
for s in (-1, 1):
    n = 34; pr = [(.026 + .028 * math.sin(math.pi * min(1, i / n * 1.05 + .12)) ** .5 + abs(math.sin(i / n * math.pi * 8)) ** .5 * .008, -i / n * .56) for i in range(n + 1)]; o = lathe('manche', 0, 0, 0, [(0, .02)] + pr + [(0, -.56)], 'doudoune', 16); o.data.transform(Matrix.Translation(P(hx - .425, 1.03, hz + s * .255)) @ Matrix.Rotation(-s * .07, 4, 'X') @ Matrix.Rotation(-.03, 4, 'Y'))

# ---------- radiateur ----------
rx, rz, ra = -.32, .42, .25; before = set(bpy.data.objects)
for i in range(9): box('ailette', rx - .065, rx + .065, .085, .60, rz - .20 + i * .042, rz - .20 + i * .042 + .022, 'blanc', .011, 4)
box('radcorps', rx - .025, rx + .025, .12, .56, rz - .2, rz + .17, 'blanc', .01); box('radtete', rx - .075, rx + .075, .08, .625, rz + .175, rz + .25, 'blanc', .018, 4); lathe('molette', 0, 0, 0, [(0, .008), (.032, .008), (.036, 0)], 'noir', 20).data.transform(Matrix.Translation(P(rx, .40, rz + .252)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
for dz in (-.17, .20):
    box('radpied', rx - .12, rx + .12, .055, .08, rz + dz - .02, rz + dz + .02, 'blanc', .008)
    for s in (-1, 1): lathe('roulette', 0, 0, 0, [(0, -.012), (.022, -.012), (.024, 0), (.022, .012), (0, .012)], 'noir', 14).data.transform(Matrix.Translation(P(rx + s * .10, .036, rz + dz)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
for q in set(bpy.data.objects) - before: turn(q, (rx, 0, rz), ra)
tube('filrad', [(rx, .09, rz + .25), (rx - .08, .018, rz + .35), (rx - .2, .016, rz + .5), (rx - .16, .016, rz + .72), (rx + .06, .016, rz + .86), (rx + .02, .014, rz + .98), (rx - .10, .014, rz + 1.02)], .004, 'noir')

# ---------- étagère ----------
ex0, ex1, ez0, ez1, eh = .895, X - .005, .845, 1.385, 2.01
box('jouea', ex0, ex1, 0, eh, ez0, ez0 + .018, 'blanc', .002); box('joueb', ex0, ex1, 0, eh, ez1 - .018, ez1, 'blanc', .002); box('fond', ex1 - .008, ex1, 0, eh, ez0, ez1, 'blanc', 0)
ys = [.05, .36, .66, .98, 1.32, 1.66, eh - .018]
for y in ys: box('planche', ex0 + .004, ex1, y, y + .018, ez0 + .018, ez1 - .018, 'blanc', .002)
for i, l in enumerate(([('drap', .05), ('tissu4', .05), ('jean', .06), ('drap', .05)], [('jean', .07), ('tissu3', .05), ('noir', .06)], [('noir', .07), ('sombre', .07), ('noir', .06)], [('tissu4', .06), ('tissu1', .05), ('noir', .06), ('tissu2', .04)], [('tissu1', .05), ('noir', .04), ('tissu3', .05), ('tissu2', .06)], [('noir', .06), ('sombre', .04)])): pile(ex0 + .03, ex1 - .06, ys[i] + .018, ez0 + .04, ez1 - .05, l)
for i in range(2): turn(box('boite', 1.02, 1.34, eh + i * .092, eh + .09 + i * .092, 1.02, 1.16, 'thevert', .002), (1.2, 0, 1.1), .06 + i * .03); turn(box('bandeau', 1.02, 1.14, eh + .03 + i * .092, eh + .065 + i * .092, 1.0185, 1.0195, 'bleu', 0), (1.2, 0, 1.1), .06 + i * .03)
lathe('enceinte', .98, eh, 1.27, [(0, 0), (.032, 0), (.034, .01), (.034, .08), (.03, .09), (0, .09)], 'sombre', 20)

# ---------- carton contre le mur ----------
def carton(n, y0, y1, m, e=0): return turn(box(n, -.02, .64, y0, y1, Z - .215 - e, Z - .055 + e, m, .003), (.3, 0, Z - .055), 0, -.10)
carton('carton', .0, .215, 'carton'); carton('carton2', .215, .43, 'noir'); turn(box('texte', .20, .56, .30, .345, Z - .2162, Z - .2155, 'lettre', 0), (.3, 0, Z - .055), 0, -.10)
tube('anse', [(.25, .425, Z - .16), (.25, .47, Z - .165), (.37, .47, Z - .165), (.37, .425, Z - .16)], .008, 'drap')

# ---------- table grise ----------
tx0, tx1, tz0, tz1, tyy = -X + .005, -1.07, -Z + .16, .36, .745
box('tablette', tx0, tx1, tyy - .032, tyy, tz0, tz1, 'ardoise', .003, 2, 1.2)
for a in ((-1.16, .22), (-1.40, .22), (-1.16, -.55), (-1.40, -.55), (-1.16, -1.45)): lathe('piedt', a[0], 0, a[1], [(0, 0), (.028, 0), (.028, .52), (.032, .525), (.032, .58), (.026, .585), (.026, tyy - .032)], 'metal', 18)
yy = tyy
for i, (m, h) in enumerate((('drap', .006), ('bleu', .012), ('drap', .008), ('sombre', .010), ('rouge', .014), ('thevert', .006), ('bleu', .008), ('jaune', .022))): turn(box('dossiers', -1.40, -1.12, yy, yy + h, -.02, .30, m, .002, 1), (-1.26, 0, .14), random.uniform(-.13, .13)); yy += h
turn(box('mouchoirs', -1.36, -1.25, tyy, tyy + .065, -.30, -.08, 'drap', .008), (-1.3, 0, -.2), -.3); turn(box('mouchbande', -1.361, -1.249, tyy + .012, tyy + .040, -.25, -.13, 'bleu', .004), (-1.3, 0, -.2), -.3)
o = lathe('etui', 0, 0, 0, [(0, 0), (.06, 0), (.072, .015), (.07, .035), (.055, .05), (0, .055)], 'sac', 24); o.data.transform(Matrix.Translation(P(-1.38, tyy, -.42)) @ Matrix.Diagonal((.8, 1.35, 1, 1)))
lathe('chargeur', -1.17, tyy, -.50, [(0, .014), (.055, .014), (.058, .008), (.055, 0)], 'bois', 24); tube('arche', [(-1.17, tyy + .01, -.58), (-1.17, tyy + .12, -.585), (-1.17, tyy + .17, -.54), (-1.17, tyy + .17, -.46), (-1.17, tyy + .12, -.415), (-1.17, tyy + .01, -.42)], .009, 'pvc')
lathe('lampe', -1.33, tyy, -.70, [(0, .022), (.068, .022), (.074, .014), (.074, 0)], 'alu', 28); tube('tige', [(-1.33, tyy + .02, -.70), (-1.335, tyy + .16, -.70), (-1.33, tyy + .28, -.67), (-1.31, tyy + .345, -.60)], .009, 'alu')
o = lathe('abat', 0, 0, 0, [(.0, .125), (.026, .123), (.03, .10), (.036, .075), (.065, .04), (.076, 0), (.072, .001), (.06, .036), (.0, .07)], 'alu', 28); o.data.transform(Matrix.Translation(P(-1.31, tyy + .30, -.565)) @ Matrix.Rotation(-.75, 4, 'X')); 
tube('filt', [(-1.25, tyy + .004, -.02), (-1.16, tyy + .004, -.20), (-1.25, tyy + .004, -.36), (-1.12, tyy + .004, -.36), (-1.24, tyy + .004, -.58), (-1.40, tyy + .004, -.62)], .0035, 'noir')
pile(-1.42, -1.12, tyy, -1.56, -1.02, [('sombre', .08), ('tissu4', .07), ('sombre', .07)]); turn(box('revue', -1.38, -1.17, tyy, tyy + .008, -1.0, -.80, 'tissu2', .002), (-1.3, 0, -.9), .2)
# sac à dos et bouteille
def sacf(u, v):
    a, b = u * math.tau, (v - .5) * math.pi; q = lambda s, e: math.copysign(abs(s) ** e, s); n = noise.noise(Vector((math.cos(a) * 1.5, math.sin(a) * 1.5, v * 3))) * .02
    return (.755 + (.085 + n) * q(math.cos(b), .4) * q(math.cos(a), .6), .20 + .195 * q(math.sin(b), .6), -.60 + (.15 + n) * q(math.cos(b), .4) * q(math.sin(a), .6))
avant_sac = set(bpy.data.objects); turn(grid('sac', 48, 32, sacf, 'sac'), (.80, 0, -.6), .1, 0, .16); box('poche', .645, .70, .05, .22, -.70, -.50, 'sac', .025, 4); tube('zip', [(.668, .30, -.71), (.652, .33, -.66), (.648, .338, -.60), (.652, .33, -.54), (.668, .30, -.49)], .0022, 'metal', 4, 1)
tube('bretelle', [(.66, .33, -.55), (.61, .22, -.50), (.60, .08, -.46), (.56, .018, -.42), (.52, .018, -.50)], .008, 'sac')
for q in set(bpy.data.objects) - avant_sac: q.data.transform(Matrix.Translation(P(.30, 0, .345)))   # rangé sous le bureau, il ne bouche plus le tiroir du bas
lathe('bouteille', .50, .012, -.62, [(0, 0), (.036, .002), (.040, .02), (.038, .05), (.040, .06), (.038, .09), (.040, .10), (.040, .185), (.030, .23), (.015, .262), (.014, .275)], 'eau', 20); lathe('bouchon', .50, .285, -.62, [(.016, 0), (.016, .016), (0, .017)], 'pvc', 14); lathe('etiqb', .50, .125, -.62, [(.0408, 0), (.0408, .055)], 'bleu', 20)

# ---------- collisions (mètres) ----------
solid(bx0 - .03, bx1, 0, .80, -Z, -Z + .13, k='bois'); solid(bx0 - .03, bx0, 0, .80, -Z, bz1, k='bois'); solid(bx1 - .03, X, 0, .80, -Z, bz1, k='bois')
solid(bx0, bx1, .16, .47, -Z, bz1, k='tissu')   # on peut se glisser sous le lit
solid(kx0, X, ky - .034, ky, kz0, kz1, k='bois'); 
for a in ((kz0, kz0 + .032), (kz0 + .391, kz0 + .42)): solid(kx0, X, 0, ky - .02, *a, k='bois')
solid(kx1 - .04, X, 0, ky - .02, kz0, kz0 + .42, k='bois')
for y0, h, fd in TIR: top = y0 + h; solid(kx0, X, 0 if y0 < .1 else fd - .007, fd, kz0, kz0 + .42, k='bois'); solid(kx0, kx0 + .04, y0, top - TH, kz0, kz0 + .42, k='bois'); solid(kx0, kx0 + .04, top - TH, top + .003, kz0, TC - TW, k='bois'); solid(kx0, kx0 + .04, top - TH, top + .003, TC + TW, kz0 + .42, k='bois')
solid(1.27, 1.40, y0_, y0_ + .125, TC - .17, TC - .05, .1, 'carton'); solid(1.24, 1.42, y0_, y0_ + .022, TC + .05, TC + .17, k='carton'); solid(.925, .985, y0_, y0_ + .075, TC - .055, TC + .055, k='bois'); solid(1.28, 1.40, y1_, y1_ + .055, TC - .165, TC - .075, .12, 'carton'); solid(1.297, 1.363, y1_, y1_ + .036, TC + .078, TC + .143, k='plast'); solid(1.225, 1.265, y2, y2 + .05, TC, TC + .04, k='metal'); solid(1.10, 1.14, y2, y2 + .05, TC + .095, TC + .135, k='metal'); solid(1.30, 1.42, y2, y2 + .012, TC + .06, TC + .16, k='carton')
solid(.915, 1.015, ky, ky + .10, -.765, -.665, k='tissu'); solid(1.25, 1.32, ky, ky + .03, -.72, -.58, .25, 'plast'); solid(.60, .92, 0, .115, -1.62, -1.34, .12, 'carton'); solid(-.42, -.18, 0, .10, -1.30, -1.08, -.2, 'carton')
solid(sx - .01, sx + .035, ky + .11, ky + .435, sz0, sz1, k='verre'); solid(sx + .03, sx + .07, ky, ky + .3, .20, .24, k='metal')
solid(1.0, 1.125, ky, ky + .03, -.03, .34, k='plast'); solid(.985, 1.44, 0, .50, .50, .72, k='metal'); solid(1.065, 1.245, ky, ky + .07, -.47, -.37, .35, 'tissu')
solid(ex0, X, 0, eh, ez0, ez1, k='bois'); solid(X - .30, X, 0, H, 1.385, Z, k='mur'); solid(1.02, 1.34, eh, eh + .184, 1.02, 1.16, k='carton'); solid(.95, 1.01, eh, eh + .09, 1.24, 1.30, k='plast')
solid(-.02, .64, 0, .43, Z - .215, Z, k='carton')
solid(tx0, tx1, tyy - .032, tyy, tz0, tz1, k='pierre')
for a in ((-1.16, .22), (-1.40, .22), (-1.16, -.55), (-1.40, -.55), (-1.16, -1.45)): solid(a[0] - .03, a[0] + .03, 0, tyy, a[1] - .03, a[1] + .03, k='metal')
solid(-1.40, -1.12, tyy, yy, -.02, .30, k='carton'); solid(-1.42, -1.12, tyy, tyy + .20, -1.56, -1.02, k='tissu'); solid(-1.36, -1.25, tyy, tyy + .065, -.30, -.08, -.3, 'carton'); solid(-1.40, -1.26, tyy, tyy + .025, -.77, -.63, k='metal')
solid(hx - .24, hx + .27, .40, .515, hz - .25, hz + .25, k='tissu'); solid(hx - .40, hx - .20, .42, 1.20, hz - .26, hz + .26, k='tissu'); solid(hx - .22, hx + .20, .73, .785, hz - .325, hz - .27, k='plast'); solid(hx - .22, hx + .20, .73, .785, hz + .27, hz + .325, k='plast'); solid(hx - .05, hx + .05, 0, .40, hz - .05, hz + .05, k='metal')
solid(rx - .075, rx + .075, 0, .62, rz - .21, rz + .25, ra, 'metal'); solid(.96, 1.15, 0, .38, -.40, -.105, k='tissu'); solid(.46, .54, 0, .28, -.66, -.58, k='plast')
# relief de la couette, mesuré par rayons depuis le dessus
dg = bpy.context.evaluated_depsgraph_get(); sc = bpy.context.scene; hf = dict(x0=-.95, z0=-1.68, dx=.06, dz=.06, nx=40, nz=24, h=[])
for j in range(hf['nz']):
    for i in range(hf['nx']):
        x, z = hf['x0'] + i * hf['dx'], hf['z0'] + j * hf['dz']; y = 0
        for q in (q1, q2):
            e = q.evaluated_get(dg); ok, loc, nn, ix = e.ray_cast(P(x, 1.4, z), Vector((0, 0, -1)))
            if ok: y = max(y, loc.z)
        hf['h'].append(round(y, 3))
json.dump(dict(solides=SOL, relief=hf, tiroirs=[dict(x=kx0, xf=kx1 - .04, z=TC, w=TW, bas=y0 + h - TH, haut=y0 + h, fond=fd) for y0, h, fd in TIR], ampoule=[bxx, H - .22, bz]), open(os.path.join(OUT, 'chambre.json'), 'w'), separators=(',', ':'))

# ---------- assemblage, dépliage, lumière ----------
obs = [o for o in bpy.data.objects if o.type == 'MESH']
for o in obs:
    if not o.data.uv_layers: o.data.uv_layers.new(name='UVMap')
    o.data.uv_layers[0].name = 'UVMap'
bpy.ops.object.select_all(action='DESELECT')
for o in obs: o.select_set(True)
bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); R = bpy.context.view_layer.objects.active; R.name = 'chambre'
me = R.data; print('TRIS', sum(len(p.vertices) - 2 for p in me.polygons), 'MATS', len(me.materials))
lm = me.uv_layers.new(name='LM'); me.uv_layers.active = lm
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.0, area_weight=0, scale_to_bounds=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(rotate=True, margin_method='FRACTION', margin=2.2 / SIZE, shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
img = bpy.data.images.new('lm', SIZE, SIZE, alpha=True, float_buffer=True); img.generated_color = (0, 0, 0, 0)
for m in MATS.values(): t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; m.node_tree.nodes.active = t; t.select = True
def light(n, typ, p, e, col, size, rot=None):
    l = bpy.data.lights.new(n, typ); l.energy = e; l.color = col; o = bpy.data.objects.new(n, l); o.location = P(*p); bpy.context.collection.objects.link(o)
    if typ == 'POINT': l.shadow_soft_size = size
    else: l.shape = 'RECTANGLE'; l.size, l.size_y = size; o.rotation_euler = rot
    return o
light('amp', 'POINT', (bxx, H - .30, bz), 62, (1, .955, .87), .05)
light('ecr', 'AREA', (sx - .02, ky + .28, .22), 2.2, (.35, .55, 1), (.3, .5), (0, math.pi / 2, 0))
light('pc', 'POINT', (.93, .30, .61), .6, (.75, .2, 1), .06)
# lueur faible dans les tiroirs et sous le lit : sombre, mais lisible
for (y0, h, fd), e in zip(TIR, (.10, .07, .07)): light('tir', 'AREA', (1.16, (y0 + h if y0 < .1 else y0 + h) - .012, TC), e * LUE, (1, .86, .66), (.34, .30), (0, 0, 0))
light('lit', 'AREA', (.4, .150, -1.25), .30 * LUE, (.75, .85, 1), (1.7, .7), (0, 0, 0))
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
for q in w.node_tree.nodes:
    if q.type == 'BACKGROUND': q.inputs[0].default_value = (.7, .8, 1, 1); q.inputs[1].default_value = .02
sc.render.engine = 'CYCLES'; sc.cycles.samples = SPP; sc.cycles.max_bounces = 8; sc.cycles.diffuse_bounces = 6; sc.cycles.sample_clamp_indirect = 3; sc.cycles.caustics_reflective = False
try:
    pr = bpy.context.preferences.addons['cycles'].preferences
    for t in ('HIP', 'ONEAPI', 'CUDA'):
        try: pr.compute_device_type = t; pr.get_devices(); g = [d for d in pr.devices if d.type == t]
        except Exception: g = []
        if g:
            for d in pr.devices: d.use = d.type == t
            sc.cycles.device = 'GPU'; print('GPU', t, [d.name for d in g]); break
except Exception as e: print('CPU', e)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'chambre.blend'))
R.select_set(True); bpy.context.view_layer.objects.active = R; sc.render.bake.margin = 3
import time; t0 = time.time(); bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=3, use_clear=True); print('BAKE', time.time() - t0)
img.filepath_raw = os.path.join(OUT, 'lm.exr'); img.file_format = 'OPEN_EXR'; img.save()
import numpy as np
a = np.empty(SIZE * SIZE * 4, dtype=np.float32); img.pixels.foreach_get(a); a = a.reshape(SIZE, SIZE, 4); a[::-1, :, :3].astype(np.float32).tofile(os.path.join(OUT, 'lm.f32')); np.save
print('LUM', a[..., :3].mean(), np.percentile(a[..., :3], 99.5))
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')
for o in [o for o in bpy.data.objects if o.type == 'MESH']:
    m = o.data.materials[o.data.polygons[0].material_index] if len(o.data.materials) > 1 else o.data.materials[0]; o.name = m.name; c = list(m['col']); nm = bpy.data.materials.new('x_' + m.name); o.data.materials.clear(); o.data.materials.append(nm); o['c'] = c
    for p in o.data.polygons: p.material_index = 0
bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'chambre.glb'), export_format='GLB', use_selection=False, export_materials='NONE', export_extras=True, export_cameras=False, export_lights=False, export_apply=True, export_animations=False)
open(os.path.join(OUT, 'chambre.empreinte'), 'w').write(EMP + '\n')
print('OK', os.path.getsize(os.path.join(OUT, 'chambre.glb')))
