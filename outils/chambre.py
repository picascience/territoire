# Construit la chambre de Karim dans Blender, calcule la lumière (lightmap) et exporte.
# blender -b --factory-startup -P chambre.py -- <dossier textures> <dossier sortie> [échantillons] [taille]
# Repère du jeu en mètres, Y vers le haut : +X mur du bureau, -X mur de la table grise, -Z fenêtre, +Z porte.
import bpy, bmesh, sys, os, json, math, random
from mathutils import Vector, Matrix, noise
A = sys.argv[sys.argv.index('--') + 1:]; TEX, OUT = os.path.abspath(A[0]), os.path.abspath(A[1]); SPP = int(A[2]) if len(A) > 2 else 64; SIZE = int(A[3]) if len(A) > 3 else 2048
random.seed(7); os.makedirs(OUT, exist_ok=True)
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
mat('blanc', (.80, .79, .76)); mat('pvc', (.84, .85, .85)); mat('volet', (.42, .45, .44)); mat('noir', (.012, .012, .014)); mat('cuir', (.016, .016, .018)); mat('metal', (.35, .36, .37)); mat('alu', (.62, .62, .62))
mat('couette', tex='couette'); mat('uni', tex='uni'); mat('oreiller', tex='oreiller'); mat('rideau', tex='rideau'); mat('sombre', (.05, .05, .06)); mat('ardoise', tex='ardoise'); mat('drap', (.72, .72, .70))
mat('doudoune', (.008, .012, .045)); mat('ecran', (.02, .05, .12), emit=2.5); mat('touches', (.85, .85, .85), emit=.6); mat('tapisouris', (.50, .50, .51)); mat('bleu', (.0, .19, .72)); mat('vert', (.36, .50, .02)); mat('jaune', (.82, .66, .01)); mat('rouge', (.62, .03, .03)); mat('carton', (.40, .22, .09))
mat('thevert', (.13, .47, .03)); mat('eau', (.55, .63, .66)); mat('bois', (.58, .36, .17)); mat('rgb', (.5, .1, .9), emit=9); mat('ampoule', (1, .97, .9), emit=1); mat('jean', (.12, .22, .38)); mat('tissu1', (.03, .05, .16)); mat('tissu2', (.62, .57, .46)); mat('tissu3', (.10, .14, .42)); mat('tissu4', (.33, .34, .36)); mat('sac', (.012, .012, .013)); mat('brique', (.33, .045, .02)); mat('coupe', (.01, .13, .08))
mat('mushaf', (.20, .008, .014)); mat('mushafor', (.62, .40, .10)); mat('mushafpage', (.80, .72, .53)); mat('lettre', (.7, .7, .7))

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
box('caisson', kx0 + .02, kx1, .03, ky - .034, kz0 + .003, kz0 + .42, 'blanc', .003)
for i in range(4): box('tiroir', kx0 + .003, kx0 + .021, .06 + i * .162, .213 + i * .162, kz0 + .012, kz0 + .41, 'noir', .004); box('prisemain', kx0 + .001, kx0 + .004, .165 + i * .162, .195 + i * .162, kz0 + .13, kz0 + .29, 'metal', .001)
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
# affaires : chemise bleue, trousse
turn(box('chemise', .885, 1.13, ky, ky + .012, -.34, -.03, 'bleu', .003), (1, 0, -.18), -.18); turn(box('etiq', .93, 1.0, ky + .012, ky + .0128, -.25, -.16, 'pvc', 0), (1, 0, -.18), -.18)
o = lathe('trousse', 0, 0, 0, [(0, -.115), (.028, -.114), (.034, -.10), (.034, .10), (.028, .114), (0, .115)], 'vert', 20); o.data.transform(Matrix.Translation(P(1.02, ky + .046, -.40)) @ Matrix.Rotation(-.35, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'Y'))
# le Coran : fermé, seul, rien dessus ni à côté. Aucun texte dessiné.
mx0, mx1, mz0, mz1, my = 1.235, 1.44, -.755, -.475, ky + .004
box('mtapis', mx0 - .05, mx1 + .02, ky, ky + .004, mz0 - .015, mz1 + .05, 'coupe', .001, 1)
box('mpages', mx0 + .006, mx1 - .004, my + .004, my + .040, mz0 + .006, mz1 - .006, 'mushafpage', .001, 1); box('mplat', mx0, mx1, my, my + .004, mz0, mz1, 'mushaf', .0015); box('mplat2', mx0, mx1, my + .040, my + .0445, mz0, mz1, 'mushaf', .0015); box('mdos', mx1 - .005, mx1 + .003, my, my + .0445, mz0, mz1, 'mushaf', .002)
cx, cz, ty = (mx0 + mx1) / 2, (mz0 + mz1) / 2, my + .0446
def fil(p, c=True, r=.0011): tube('mor', [(a, ty, b) for a, b in (p + [p[0]] if c else p)], r, 'mushafor', 2, 1) if len(p) < 3 else [tube('mor', [(*[a[0]], ty, a[1]), (b[0], ty, b[1])], r, 'mushafor', 1, 1) for a, b in zip(p, p[1:] + ([p[0]] if c else []))]
for e in (.012, .018): fil([(mx0 + e, mz0 + e), (mx1 - e, mz0 + e), (mx1 - e, mz1 - e), (mx0 + e, mz1 - e)])
for k in range(2): fil([(cx + math.cos(i * math.pi / 8 + k * math.pi / 16) * (.060 if i % 2 else .044) * (1 - .3 * k), cz + math.sin(i * math.pi / 8 + k * math.pi / 16) * (.060 if i % 2 else .044) * (1 - .3 * k)) for i in range(16)])
# tour du PC et câbles
box('tour', 1.0, 1.44, .03, .50, .50, .72, 'noir', .008); box('vitre', .985, 1.0, .05, .48, .51, .71, 'sombre', .004)
for i in range(3):
    pts = [(.982, .125 + i * .14 + .052 * math.sin(a / 12 * math.tau), .61 + .052 * math.cos(a / 12 * math.tau)) for a in range(12)]; tube('rgb', pts, .0045, 'rgb', 3, 1, True)
for i in range(9): r = .07 + i * .004; tube('boucle', [(1.22 + r * math.cos(a) + .01 * math.sin(i), .035 + i * .006, .30 + r * .8 * math.sin(a)) for a in [q / 9 * math.tau for q in range(9)]], .0035, 'pvc', 3, 1, True)
box('multi', 1.36, 1.42, .06, .11, .05, .36, 'pvc', .006); tube('cab2', [(1.40, .72, .3), (1.42, .5, .25), (1.40, .3, .34), (1.39, .11, .2)], .004, 'noir'); tube('cab3', [(1.40, .72, .1), (1.38, .4, .16), (1.42, .25, .05), (1.39, .11, .12)], .004, 'noir')

# ---------- chaise et doudoune ----------
hx, hz = .36, .02
for i in range(5):
    a = i / 5 * math.tau + .3; ex, ez = hx + .29 * math.cos(a), hz + .29 * math.sin(a); tube('branche', [(hx, .115, hz), (hx + .15 * math.cos(a), .10, hz + .15 * math.sin(a)), (ex, .075, ez)], .019, 'noir', bres=3)
    for s in (-.016, .016): o = lathe('roue', 0, 0, 0, [(0, -.009), (.026, -.009), (.029, 0), (.026, .009), (0, .009)], 'noir', 14); o.data.transform(Matrix.Translation(P(ex - s * math.sin(a), .029 + .012, ez + s * math.cos(a))) @ Matrix.Rotation(-a, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'X'))
lathe('verin', hx, .10, hz, [(.032, 0), (.032, .12), (.02, .125), (.02, .30)], 'noir', 16); box('platine', hx - .12, hx + .12, .385, .41, hz - .10, hz + .10, 'noir', .006)
def cous(n, x0, x1, y0, y1, z0, z1, b=.045): return box(n, x0, x1, y0, y1, z0, z1, 'cuir', b, 5)
cous('assise', hx - .22, hx + .27, .405, .50, hz - .25, hz + .25); cous('ass2', hx - .15, hx + .25, .47, .515, hz - .15, hz + .15, .02)
for q in (cous('dos', hx - .30, hx - .20, .50, 1.10, hz - .24, hz + .24), cous('dos2', hx - .23, hx - .185, .56, 1.0, hz - .14, hz + .14, .02)): turn(q, (hx - .22, .5, hz), 0, 0, -.13)
for s in (-1, 1): z = hz + s * .29; tube('bras', [(hx - .16, .46, z - s * .04), (hx - .19, .60, z), (hx - .10, .71, z), (hx + .10, .715, z), (hx + .20, .66, z), (hx + .19, .54, z), (hx + .12, .45, z - s * .04)], .024, 'noir', 5, 3)
# doudoune : coque matelassée posée sur le dossier
def coat(u, v):
    a = u * math.tau; t = v; hw = .10 + .17 * min(1, t / .16) ** .6 + .05 * t; d = .055 + .055 * min(1, t / .1) + .03 * t; y = 1.17 - t * .86; rib = abs(math.sin(t * math.pi * 11)) ** .45 * .013 if t > .12 else .008
    fold = math.sin(a * 5 + t * 3) * .014 * t; c, s = math.cos(a), math.sin(a); r = 1 / ((abs(c) ** 3 + abs(s) ** 3) ** (1 / 3)); lean = -.13 * (y - .5)
    return (hx - .265 + lean + (d + rib + fold) * r * c - .02 * t, y - .02 * math.cos(a * 2) * t, hz + (hw + rib + fold) * r * s)
grid('doudoune', 60, 66, coat, 'doudoune')
lathe('capuche', 0, 0, 0, [(.0, .20), (.06, .195), (.105, .16), (.125, .10), (.12, .04), (.09, 0), (0, -.01)], 'doudoune', 24).data.transform(Matrix.Translation(P(hx - .345, 1.05, hz)) @ Matrix.Diagonal((.62, 1.5, .55, 1)))
for s in (-1, 1):
    n = 34; pr = [(.028 + .034 * math.sin(math.pi * min(1, i / n * 1.05 + .12)) ** .5 + abs(math.sin(i / n * math.pi * 8)) ** .5 * .009, -i / n * .60) for i in range(n + 1)]; o = lathe('manche', 0, 0, 0, [(0, .02)] + pr + [(0, -.60)], 'doudoune', 16); o.data.transform(Matrix.Translation(P(hx - .37, 1.02, hz + s * .27)) @ Matrix.Rotation(-s * .10, 4, 'X') @ Matrix.Rotation(.08, 4, 'Y'))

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
turn(grid('sac', 32, 20, sacf, 'sac'), (.80, 0, -.6), .1, 0, .16); box('poche', .645, .70, .05, .22, -.70, -.50, 'sac', .025, 4)
tube('bretelle', [(.66, .33, -.55), (.61, .22, -.50), (.60, .08, -.46), (.56, .018, -.42), (.52, .018, -.50)], .008, 'sac')
lathe('bouteille', .50, .012, -.62, [(0, 0), (.036, .002), (.040, .02), (.038, .05), (.040, .06), (.038, .09), (.040, .10), (.040, .185), (.030, .23), (.015, .262), (.014, .275)], 'eau', 20); lathe('bouchon', .50, .285, -.62, [(.016, 0), (.016, .016), (0, .017)], 'pvc', 14); lathe('etiqb', .50, .125, -.62, [(.0408, 0), (.0408, .055)], 'bleu', 20)

# ---------- collisions (mètres) ----------
solid(bx0 - .03, bx1, 0, .80, -Z, -Z + .13, k='bois'); solid(bx0 - .03, bx0, 0, .80, -Z, bz1, k='bois'); solid(bx1 - .03, X, 0, .80, -Z, bz1, k='bois')
solid(bx0, bx1, 0, .47, -Z, bz1, k='tissu')
solid(kx0, X, ky - .034, ky, kz0, kz1, k='bois'); solid(kx0, X, 0, ky, kz0, kz0 + .42, k='bois'); solid(sx - .01, sx + .035, ky + .11, ky + .435, sz0, sz1, k='verre'); solid(sx + .03, sx + .07, ky, ky + .3, .20, .24, k='metal')
solid(1.0, 1.125, ky, ky + .03, -.03, .34, k='plast'); solid(.985, 1.44, 0, .50, .50, .72, k='metal'); solid(.93, 1.11, ky, ky + .078, -.45, -.35, .35, 'tissu')
solid(ex0, X, 0, eh, ez0, ez1, k='bois'); solid(X - .30, X, 0, H, 1.385, Z, k='mur'); solid(1.02, 1.34, eh, eh + .184, 1.02, 1.16, k='carton'); solid(.95, 1.01, eh, eh + .09, 1.24, 1.30, k='plast')
solid(-.02, .64, 0, .43, Z - .215, Z, k='carton')
solid(tx0, tx1, tyy - .032, tyy, tz0, tz1, k='pierre')
for a in ((-1.16, .22), (-1.40, .22), (-1.16, -.55), (-1.40, -.55), (-1.16, -1.45)): solid(a[0] - .03, a[0] + .03, 0, tyy, a[1] - .03, a[1] + .03, k='metal')
solid(-1.40, -1.12, tyy, yy, -.02, .30, k='carton'); solid(-1.42, -1.12, tyy, tyy + .20, -1.56, -1.02, k='tissu'); solid(-1.36, -1.25, tyy, tyy + .065, -.30, -.08, -.3, 'carton'); solid(-1.40, -1.26, tyy, tyy + .025, -.77, -.63, k='metal')
solid(hx - .22, hx + .27, .39, .51, hz - .25, hz + .25, k='tissu'); solid(hx - .43, hx - .19, .40, 1.17, hz - .30, hz + .30, k='tissu'); solid(hx - .19, hx + .22, .69, .74, hz - .315, hz - .265, k='plast'); solid(hx - .19, hx + .22, .69, .74, hz + .265, hz + .315, k='plast'); solid(hx - .05, hx + .05, 0, .40, hz - .05, hz + .05, k='metal')
solid(rx - .075, rx + .075, 0, .62, rz - .21, rz + .25, ra, 'metal'); solid(.66, .85, 0, .38, -.75, -.45, k='tissu'); solid(.46, .54, 0, .28, -.66, -.58, k='plast')
# relief de la couette, mesuré par rayons depuis le dessus
dg = bpy.context.evaluated_depsgraph_get(); sc = bpy.context.scene; hf = dict(x0=-.95, z0=-1.68, dx=.06, dz=.06, nx=40, nz=24, h=[])
for j in range(hf['nz']):
    for i in range(hf['nx']):
        x, z = hf['x0'] + i * hf['dx'], hf['z0'] + j * hf['dz']; y = 0
        for q in (q1, q2):
            e = q.evaluated_get(dg); ok, loc, nn, ix = e.ray_cast(P(x, 1.4, z), Vector((0, 0, -1)))
            if ok: y = max(y, loc.z)
        hf['h'].append(round(y, 3))
json.dump(dict(solides=SOL, relief=hf, zone=dict(x0=kx0 - .02, x1=X, z0=kz0 - .10, z1=-.42, y0=0, y1=H), ampoule=[bxx, H - .22, bz]), open(os.path.join(OUT, 'chambre.json'), 'w'), separators=(',', ':'))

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
print('OK', os.path.getsize(os.path.join(OUT, 'chambre.glb')))
