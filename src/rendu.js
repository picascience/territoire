// Scène, caméra, vue à la première personne et finition de l'image.
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { chambre, U, NTER } from './chambre.js';
import { chargeRobots, Robot, sombre } from './robots.js';
import { EC } from './ecran.js';
import { Effets } from './effets.js';
import { chargeDecors } from './formes.js';
import { PERSOS } from './persos.js';
import { solSous, rayon, yeux } from './arene.js';
import { T_OUV, dir } from './sim.js';
export const QUAL = [
  { n: 'Économe', niv: 0, dpr: 0.8, part: 260, dens: 0.35, marques: 0, aniso: 1 },
  { n: 'Équilibré', niv: 1, dpr: 1.2, part: 700, dens: 0.65, marques: 30, aniso: 4 },
  { n: 'Beau', niv: 2, dpr: 1.5, part: 1600, dens: 1, marques: 60, aniso: 8, post: 1, msaa: 2 },
  { n: 'Ultra', niv: 3, dpr: 2, part: 3000, dens: 1.7, marques: 140, aniso: 16, post: 1, msaa: 4 },
];
const L = (a, b, k) => a + (b - a) * k;
export class Rendu {
  constructor(cv, q) {
    this.q = QUAL[q];
    this.cv = cv;
    const r = (this.r = new THREE.WebGLRenderer({
      canvas: cv,
      antialias: !this.q.post && this.q.niv > 0,
      powerPreference: 'high-performance',
      stencil: false,
    }));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.7;
    r.autoClear = false;
    r.info.autoReset = false;
    this.ech = 1;
    this.s = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(78, 1, 0.06, 400);
    this.cam.rotation.order = 'YXZ';
    this.v = new THREE.Scene();
    this.vc = new THREE.PerspectiveCamera(58, 1, 0.02, 10);
    this.rob = new Map();
    this.t = 0;
    this.sec = 0;
    this.recul = 0;
    this.pli = 0;
    this.tilt = 0;
    this.ab = 0;
    this.pas = 0;
    this.env = {};
  }
  async charge(av) {
    const [c] = await Promise.all([chambre(this.q, av), chargeRobots().then(av), chargeDecors().then(av)]);
    this.c = c;
    this.s.add(c.G, c.lointain);
    this.fx = new Effets(this.s, this.q);
    this.fx.cam = this.cam;
    const p = (this.pm = new THREE.PMREMGenerator(this.r));
    const tmp = new THREE.Scene();
    tmp.add(c.G);
    this.env[''] = p.fromScene(tmp, 0.01, 0.1, 120, { position: new THREE.Vector3(-2, 6, 1) }).texture;
    this.s.add(c.G);
    this.s.environment = this.v.environment = this.env[''];
    const amp = new THREE.PointLight('#fff1dc', 210, 0, 1.7);
    amp.position.copy(U.amp.value);
    this.amp = amp;
    this.s.add(amp);
    this.pl = [0, 1].map(() => {
      const l = new THREE.PointLight('#fff', 0, 14, 1.6);
      this.s.add(l);
      return l;
    });
    this.vl = new THREE.DirectionalLight('#fff1dc', 2.1);
    this.v.add(this.vl, this.vl.target);
    this.vp = new THREE.PointLight('#fff', 0, 6, 1.5);
    this.vp.position.set(0, 0, -1.2);
    this.v.add(this.vp);
    if (this.q.post) {
      this.bl = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.55, 1.05);
      this.fin = new FullScreenQuad(
        new THREE.ShaderMaterial({
          uniforms: { m: { value: null }, ab: { value: 0 }, t: { value: 0 }, vi: { value: 0 } },
          vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
          fragmentShader:
            'varying vec2 u;uniform sampler2D m;uniform float ab,t,vi;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}void main(){vec2 d=u-.5;float r=dot(d,d);vec2 o=d*(ab*.05+r*.004);vec3 c=vec3(texture2D(m,u-o).r,texture2D(m,u).g,texture2D(m,u+o).b);c=min(c,vec3(24.));c*=1.-r*(.55+vi);c*=1.+(h(gl_FragCoord.xy*.731+fract(t)*61.)-.5)*.05;gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
        }),
      );
    }
    this.taille();
    this.ecran([]);
  }
  taille() {
    const w = EC.w,
      h = EC.h,
      d = Math.min(devicePixelRatio || 1, this.q.dpr) * this.ech;
    this.r.setPixelRatio(d);
    this.r.setSize(w, h, false);
    this.cam.aspect = this.vc.aspect = w / h;
    this.cam.fov = w < h ? 92 : 78;
    this.vc.fov = w < h ? 74 : 56;
    this.cam.updateProjectionMatrix();
    this.vc.updateProjectionMatrix();
    if (this.q.post) {
      this.rt?.dispose();
      this.rt = new THREE.WebGLRenderTarget((w * d) | 0, (h * d) | 0, {
        type: THREE.HalfFloatType,
        samples: this.q.msaa,
      });
      this.bl.setSize((w * d) | 0, (h * d) | 0);
    }
  }
  robot(id, kind) {
    let r = this.rob.get(id);
    if (r && r.kind !== kind) {
      this.s.remove(r.g);
      r = null;
    }
    if (!r) {
      r = new Robot(kind);
      this.rob.set(id, r);
      this.s.add(r.g);
    }
    return r;
  }
  oublie(ids) {
    for (const [i, r] of this.rob)
      if (!ids.has(i)) {
        this.s.remove(r.g);
        this.rob.delete(i);
      }
  }
  bras(kind) {
    if (this.br?.kind === kind) return;
    if (this.br) this.v.remove(this.br.g);
    this.br = new Robot(kind, true);
    this.br.g.rotation.order = 'YXZ';
    this.v.add(this.br.g);
  }
  secoue(k) {
    this.sec = Math.min(1.4, this.sec + k);
  }
  ecran(L, titre) {
    const { g, cv, te } = this.c.ecran,
      W = cv.width,
      H = cv.height,
      f = (t, x, y, s, c, a = 'left', p = 700) => {
        g.font = `${p} ${s}px "Saira Variable",sans-serif`;
        g.fillStyle = c;
        g.textAlign = a;
        g.fillText(t, x, y);
      };
    const d = g.createLinearGradient(0, 0, W, H);
    d.addColorStop(0, '#0b2c26');
    d.addColorStop(1, '#071514');
    g.fillStyle = d;
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(216,164,58,.35)';
    g.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      g.save();
      g.translate(W - 120, 120);
      g.rotate((i * Math.PI) / 8);
      g.strokeRect(-70, -70, 140, 140);
      g.restore();
    }
    f('TERRITOIRE', 40, 82, 60, '#f1ecdf', 'left', 800);
    f(titre || 'La chambre est ouverte', 42, 122, 26, '#9fb8b0', 'left', 500);
    L.slice(0, 7).forEach((q, i) => {
      const y = 176 + i * 36;
      g.fillStyle = q.c;
      g.fillRect(42, y - 20, 8, 24);
      f(q.n, 64, y, 28, q.moi ? '#fff' : '#cfd8d3', 'left', q.moi ? 800 : 500);
      f(String(q.k), 500, y, 30, '#d8a43a', 'right', 800);
    });
    te.needsUpdate = true;
  }
  /** prépare en arrière-plan les programmes des territoires donnés, pour que leur ouverture ne fige pas l'image */
  async prepare(kinds) {
    this.pret ??= new Map();
    for (const kind of kinds) {
      if (this.pret.has(kind)) continue;
      const k = NTER[kind],
        s = new THREE.Scene();
      this.pret.set(kind, s);
      for (const o of [...this.c.G.children, ...this.c.lointain.children])
        if (o.userData.pour) {
          const m = new THREE.Mesh(o.geometry, o.userData.pour(k));
          s.add(m);
        }
      let g = null;
      if (!this.tid) {
        this.fx.decor(kind, 0, 0, { m: [0, 0, 0, 0, 0, 0] });
        g = this.fx.deco[kind];
        this.fx.decor(null);
      }
      const avant = this.r.getRenderTarget();
      this.rp ??= new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
      const L = [];
      for (const t of this.q.post ? [this.rp] : [null, this.rp]) {
        this.r.setRenderTarget(t);
        L.push(this.r.compileAsync(s, this.cam));
        if (g) L.push(this.r.compileAsync(g, this.cam, this.s));
      }
      this.r.setRenderTarget(avant);
      await Promise.all(L).catch(() => {});
    }
  }
  // ---------------------------------------------------------------- territoire
  territoire(S, dt) {
    const T = S?.ter,
      c = this.c;
    if (T) {
      const k = NTER[T.kind];
      if (this.tid !== T) {
        this.tid = T;
        U.tk.value = k;
        c.pour(k);
        U.tc.value.set(T.x, T.y, T.z);
        this.fx.decor(T.kind, T.x, T.z, T);
        c.lointain.visible = true;
        c.lointain.position.set(T.x, 0, T.z);
        if (!this.env[T.kind]) {
          const s = new THREE.Scene(),
            ds = { dylan: '#3d5560', vatsan: '#4a4f96', lucas: '#f0bccb' }[T.kind];
          s.add(c.lointain);
          if (ds) {
            const m = new THREE.Mesh(
              new THREE.CircleGeometry(30, 24).rotateX(-Math.PI / 2),
              new THREE.MeshBasicMaterial({ color: ds }),
            );
            m.position.set(T.x, -0.5, T.z);
            s.add(m);
          }
          this.env[T.kind] = this.pm.fromScene(s, 0.02, 0.1, 300, { position: new THREE.Vector3(T.x, 2, T.z) }).texture;
          this.s.add(c.lointain);
        }
      }
      const u = Math.max(0, T.t - 0.35) / (T_OUV - 0.35);
      U.tr.value = u < 1 ? 42 * u * u * u : 60;
      U.ta.value = u < 1 ? 0.55 : 0;
      U.te.value = Math.min(1, Math.max(0, T.t - 1.2));
      const on = u > 0.45;
      this.s.environment = this.v.environment = on ? this.env[T.kind] : this.env[''];
      this.amp.intensity = on
        ? {
            karim: 70,
            sied: 60,
            lame: 260,
            pole: 60,
            piston: 90,
            givre: 95,
            bobine: 80,
            ressort: 190,
            dylan: 130,
            vatsan: 140,
            lucas: 118,
          }[T.kind]
        : 210;
      this.ferme = 1;
    } else if (this.ferme > 0) {
      this.ferme -= dt * 1.7;
      this.tid = null;
      U.tr.value = Math.max(0, 30 * this.ferme ** 2);
      U.ta.value = 1.5;
      U.te.value = 0;
      this.s.environment = this.v.environment = this.env[''];
      this.amp.intensity = 210;
      if (this.ferme <= 0) {
        U.tk.value = 0;
        c.pour(0);
        U.tr.value = 0;
        c.lointain.visible = false;
        this.fx.decor(null);
      }
    }
    this.fx.decoG.visible = U.tr.value > 24;
  }
  // ---------------------------------------------------------------- une image
  image(S, moi, dt, o = {}) {
    this.t += dt;
    U.t.value = this.t;
    const cam = this.cam,
      me = S?.J.get(moi);
    this.territoire(S, dt);
    let n = 0;
    const om = U.omb.value;
    for (const v of om) v.w = 0;
    if (S) {
      this.oublie(new Set(S.J.keys()));
      const l = [...S.J.values()];
      for (const p of l) {
        const r = this.robot(p.id, p.kind);
        if (p.mort && !r.casse && p.hp <= 0) r.brise(p.vx, p.vy, p.vz);
        if (!p.mort && r.casse) r.repare();
        if (p.nait > 0) p.nait -= dt;
        const g = solSous(p.x, p.z, p.y + 0.1)[0],
          ph = r.ph;
        r.anime(p, dt, g);
        if (!p.mort && p.ground && Math.floor(ph / Math.PI) !== Math.floor(r.ph / Math.PI) && r.cour > 0.4) o.pas?.(p);
        r.g.visible = p !== me || !!p.mort || !!o.cine;
        if (p.nait > 0 && !p.mort) {
          const e = 1 - p.nait / 0.45;
          r.g.scale.multiply(new THREE.Vector3(0.35 + 0.65 * e, 0.05 + e * (1.95 - e), 0.35 + 0.65 * e));
        }
        if (!p.mort && n < 6 && !om.full) om[n++].set(p.x, p.y, p.z, PERSOS[p.kind].taille);
        if (p.jet && !p.mort) {
          const c = Math.cos(p.yaw),
            s = Math.sin(p.yaw);
          for (const k of [-1, 1]) {
            const x = p.x + c * 0.09 * k + s * 0.24,
              z = p.z - s * 0.09 * k + c * 0.24,
              y = p.y + (p.pl ? 0.5 : 1.0);
            if (p !== me) {
              this.fx.lueur(x, y - 0.12, z, 0.16, PERSOS[p.kind].e, 0.07, 3);
              this.fx.add.met(x, y - 0.1, z, p.vx * 0.3, -9, p.vz * 0.3, {
                k: 1,
                r: 0.05,
                vie: 0.12,
                c: [2.6, 1.7, 0.8],
              });
            }
            if (Math.random() < 0.35) this.fx.fumee(x, y - 0.5, z, 1, [0.6, 0.6, 0.6], 0.35, 0.4, 0.5, 0.14);
          }
        }
        if (p.esq > 0 && p !== me)
          for (let i = 0; i < 3; i++)
            this.fx.add.met(
              p.x + (Math.random() - 0.5) * 0.6,
              p.y + Math.random() * 1.6,
              p.z + (Math.random() - 0.5) * 0.6,
              p.vx * 0.5,
              0,
              p.vz * 0.5,
              { k: 1, r: 0.02, vie: 0.2, c: new THREE.Color(PERSOS[p.kind].e).toArray().map((q) => q * 2) },
            );
        if (p.renv > 0) {
          const [dx, dy, dz] = dir(p.yaw, p.pitch);
          this.fx.add.met(p.x + dx * 0.9, p.y + 1.2 + dy * 0.9, p.z + dz * 0.9, 0, 0, 0, {
            k: 3,
            r: 0.9 + Math.random() * 0.2,
            vie: 0.07,
            c: [1.2, 0.6, 2.4],
            a: 0.5,
          });
        }
      }
      for (const p of l) {
        if (p.mort) continue;
        if (p.arm > 0) {
          const e = PERSOS.givre.e;
          if (Math.random() < 0.7) {
            const a = Math.random() * 6.28;
            this.fx.add.met(
              p.x + Math.cos(a) * 0.7,
              p.y + Math.random() * 1.7,
              p.z + Math.sin(a) * 0.7,
              p.vx,
              0.5,
              p.vz,
              { k: 4, r: 0.08, vie: 0.25, c: [1, 2, 2.4] },
            );
          }
          if (p !== me)
            this.fx.add.met(p.x, p.y + 0.9, p.z, 0, 0, 0, { k: 3, r: 1.15, vie: 0.06, c: [0.5, 1.3, 1.6], a: 0.5 });
          else this.fx.flash(p.x, p.y + 1, p.z, 3, e, 0.5, 0.05);
        }
        if (p.gel > 0 && p !== me && Math.random() < 0.3)
          this.fx.fumee(p.x, p.y + 0.4, p.z, 1, [0.75, 0.9, 1], 0.5, 0.5, 0.6, 0.3);
      }
      if (S.etat) {
        this.fx.tirs(S, dt, this.t);
        this.fx.zones(S, dt, this.t);
      }
    }
    this.fx.pas(dt, this.t);
    const lu = [...this.fx.lum].sort((a, b) => b.i * b.r - a.i * a.r);
    for (let i = 0; i < 4; i++) {
      const q = lu[i],
        w = U.lum.value[i];
      if (q) {
        const k = 1 - q.t / q.d;
        w.set(q.x, q.y, q.z, q.r);
        U.lumC.value[i].set(...q.c).multiplyScalar(q.i * k);
        if (i < 2) {
          this.pl[i].position.set(q.x, q.y, q.z);
          this.pl[i].color.setRGB(...q.c);
          this.pl[i].intensity = q.i * k * 14;
        }
      } else {
        w.w = 0;
        if (i < 2) this.pl[i].intensity = 0;
      }
    }
    // caméra
    this.sec = Math.max(0, this.sec - dt * 2.6);
    const s2 = this.sec * this.sec,
      h = (f) => Math.sin(this.t * f) * Math.sin(this.t * f * 1.7 + 2);
    let vue = false;
    if (o.menu) o.menu(cam, this.t);
    else if (me && o.cine) {
      const k = o.cine,
        s = Math.max(0, Math.min(1, (1 - k) / 0.78)),
        e = s * s * (3 - 2 * s),
        a = me.yaw + 3.5 - e * 1.5,
        R = 1.75 + e * 2.5;
      let x = me.x + Math.sin(a) * R,
        z = me.z + Math.cos(a) * R,
        y = me.y + 0.45 + e * 2.3;
      const fv = 52 + e * 26 + Math.max(0, 1 - Math.abs(s - 0.5) * 9) * 12;
      if (Math.abs(cam.fov - fv) > 0.01) {
        cam.fov = fv;
        cam.updateProjectionMatrix();
      }
      const q = rayon(me.x, me.y + 1.2, me.z, x - me.x, y - me.y - 1.2, z - me.z),
        f = q ? Math.max(0.25, q.t * 0.9) : 1;
      cam.position.set(me.x + (x - me.x) * f, me.y + 1.2 + (y - me.y - 1.2) * f, me.z + (z - me.z) * f);
      cam.lookAt(me.x, me.y + 1.2 + e * 0.5, me.z);
      cam.rotateZ((1 - e) * -0.14 + h(29) * s2 * 0.04);
      for (const [i, r] of this.rob) if (i !== moi && r.g.position.distanceTo(cam.position) < 2.4) r.g.visible = false;
    } else if (me && me.mort) {
      const q = S.J.get(o.tueur),
        a = q ? Math.atan2(me.x - q.x, me.z - q.z) : me.yaw,
        x = me.x + Math.sin(a) * 3.4,
        z = me.z + Math.cos(a) * 3.4,
        w = rayon(me.x, me.y + 1.3, me.z, x - me.x, 1.1, z - me.z),
        f = w ? Math.max(0.2, w.t * 0.9) : 1;
      cam.position.lerp(
        new THREE.Vector3(me.x + (x - me.x) * f, me.y + 1.3 + 1.1 * f, me.z + (z - me.z) * f),
        1 - Math.exp(-6 * dt),
      );
      if (q) cam.lookAt(q.x, q.y + 1, q.z);
    } else if (me) {
      vue = true;
      const v = Math.hypot(me.vx, me.vz),
        rr = this.rob.get(moi),
        ph = rr ? rr.ph : 0,
        c = rr ? rr.cour : 0;
      this.recul = L(this.recul, 0, 1 - Math.exp(-13 * dt));
      this.pli = L(this.pli, 0, 1 - Math.exp(-9 * dt));
      this.tilt = L(this.tilt, -me.inp.mx * 0.018 - (me.esq > 0 ? me.inp.mx * 0.06 : 0), 1 - Math.exp(-9 * dt));
      this.yl =
        this.yl === undefined || Math.abs(this.yl - me.y) > 3
          ? me.y
          : L(this.yl, me.y, me.ground ? 1 - Math.exp(-22 * dt) : 1);
      cam.position.set(
        me.x,
        this.yl +
          (this.oe = L(this.oe ?? 1.5, yeux(me), 1 - Math.exp(-13 * dt))) +
          Math.abs(Math.cos(ph)) * 0.045 * c -
          this.pli * 0.3,
        me.z,
      );
      cam.rotation.set(
        me.inp.pitch + this.recul * 0.035 + h(31) * s2 * 0.05,
        me.inp.yaw + h(27) * s2 * 0.05,
        this.tilt + h(23) * s2 * 0.05,
      );
      const fv = (EC.portrait ? 92 : 78) + (me.esq > 0 ? 9 : 0) + (me.jet ? 3 : 0);
      if (Math.abs(cam.fov - fv) > 0.05) {
        cam.fov = L(cam.fov, fv, 1 - Math.exp(-12 * dt));
        cam.updateProjectionMatrix();
      }
      this.bras(me.kind);
      const b = this.br,
        B = b.B,
        k = Math.max(0, 1 - me.anT / 0.24),
        an = me.anT < 0.55 ? me.an : '',
        K2 = me.kind,
        sw = Math.sin(ph) * 0.03 * c,
        sx = Math.cos(ph * 0.5) * 0.012 * c;
      b.g.scale.setScalar(1);
      b.g.position.set(
        sx,
        -1.43 + sw * 0.5 - this.pli * 0.12 + Math.sin(this.t * 1.7) * 0.006,
        -0.02 + this.recul * 0.05,
      );
      if (me.pl) b.g.position.y -= 0.1;
      b.g.rotation.set(-this.recul * 0.03, 0, 0);
      this.vd = L(this.vd || 0, Math.max(-1, Math.min(1, me.vy / 9)), 1 - Math.exp(-8 * dt));
      b.g.position.y -= this.vd * 0.035;
      // les bras traînent derrière le regard et se lèvent à l'arrivée
      if (dt > 0) {
        const w =
            Math.atan2(Math.sin(me.inp.yaw - (this.ya ?? me.inp.yaw)), Math.cos(me.inp.yaw - (this.ya ?? me.inp.yaw))) /
            dt,
          v2 = (me.inp.pitch - (this.pa ?? me.inp.pitch)) / dt;
        this.ya = me.inp.yaw;
        this.pa = me.inp.pitch;
        this.bx = L(this.bx || 0, Math.max(-1, Math.min(1, w * 0.16)), 1 - Math.exp(-11 * dt));
        this.by = L(this.by || 0, Math.max(-1, Math.min(1, v2 * 0.16)), 1 - Math.exp(-11 * dt));
      }
      b.g.position.x += this.bx * 0.055;
      b.g.position.y -= this.by * 0.04;
      b.g.rotation.y -= this.bx * 0.07;
      b.g.rotation.z += this.bx * 0.05 - me.inp.mx * 0.02;
      const le = Math.min(1, Math.max(0, me.inv - 1.3) / 0.7);
      b.g.position.y -= le * le * 0.55;
      b.g.rotation.x -= le * 0.5;
      for (const [s, d] of [
        ['D', 1],
        ['G', -1],
      ]) {
        const act = d > 0 ? me.main !== false : me.main === false;
        let x = 0.82,
          z = d * -0.1,
          a = 0.86,
          y = d * 0.16;
        if (K2 === 'piston') {
          x = 0.62;
          a = 1.2;
        }
        if (K2 === 'sied') {
          if (d < 0) {
            x = 0.35;
            a = 1.35;
            z = 0.25;
          }
        }
        if (K2 === 'lame') {
          x = d > 0 ? 0.78 : 0.5;
          a = 1.0;
        }
        if (me.an === 'geste' && me.anT < 1.6) {
          const e = Math.min(1, me.anT * 6, (1.6 - me.anT) * 5);
          if (d > 0 || me.geste % 2) {
            x += 0.75 * e;
            z += Math.sin(this.t * 12) * 0.25 * e;
          }
        }
        if (an === 'tir' || an === 'parfait') {
          if (K2 === 'piston') {
            if (act) {
              const e = Math.sin(Math.min(1, me.anT / 0.2) * Math.PI);
              x += e * 0.95;
              a -= e * 1.05;
              y += d * e * 0.28;
            }
          } else if (K2 === 'lame') {
            const e = Math.sin(Math.min(1, me.anT / 0.26) * Math.PI);
            x += e * 0.6;
            z += d * (e * 1.1 - 0.3 * e);
            y += d * e * 0.7;
          } else if (act || K2 === 'sied') {
            x += k * 0.12;
            a += k * 0.22;
          }
        } else if (
          [
            'attraction',
            'volee',
            'quadrillage',
            'pole',
            'grappin',
            'blizzard',
            'foudre',
            'tremplin',
            'leurre',
            'expo',
            'brise',
            'voiture',
          ].includes(an)
        ) {
          if (d < 0) {
            const e = Math.min(1, me.anT * 9) * Math.min(1, (0.55 - me.anT) * 6);
            x += (1.25 - x) * e;
            a += (0.25 - a) * e;
          }
        } else if (
          [
            'repulsion',
            'inversion',
            'boucliers',
            'zenith',
            'armure',
            'sonar',
            'spirale',
            'battement',
            'construit',
          ].includes(an)
        ) {
          const e = Math.min(1, me.anT * 10) * Math.min(1, (0.55 - me.anT) * 5);
          x += (1.3 - x) * e;
          a += (0.35 - a) * e;
          y += d * e * 0.25;
        } else if (an === 'onde') {
          x = 2.0 - Math.min(1, me.anT * 5) * 1.5;
          a = 0.7;
        } else if (an === 'tape' || an === 'arcsaut') {
          const e = Math.sin(Math.min(1, me.anT / 0.3) * Math.PI);
          if (d > 0) {
            x += e * 0.7;
            a -= e * 0.8;
          }
        } else if (an === 'coupe') {
          x = 0.9;
          y = d * -0.5;
          a = 0.4;
        }
        if (me.jet) {
          x -= 0.1;
          z += d * 0.1;
        }
        const kv = 1 - Math.exp(-(an === 'tir' || an === 'parfait' ? 60 : 24) * dt),
          ro = B['bras' + s].rotation;
        ro.set(L(ro.x, x, kv), L(ro.y, y, kv), L(ro.z, z, kv));
        B['avant' + s].rotation.set(L(B['avant' + s].rotation.x, a, kv), 0, 0);
      }
      const q = new THREE.Vector3()
        .copy(U.amp.value)
        .sub(cam.position)
        .normalize()
        .applyQuaternion(cam.quaternion.clone().invert());
      this.vl.position.copy(q.multiplyScalar(3));
      this.vs = L(
        this.vs || 0,
        U.tr.value > 8 ? 0 : sombre(cam.position.x, cam.position.y, cam.position.z),
        1 - Math.exp(-6 * dt),
      );
      this.vl.intensity = (this.amp.intensity / 90) * (1 - this.vs);
      this.v.environmentIntensity = 1 - this.vs;
      this.v.environmentRotation.set(0, -cam.rotation.y, 0);
      const f0 = lu[0];
      this.vp.intensity = 0;
      if (f0) {
        const d = Math.hypot(f0.x - me.x, f0.y - me.y - 1, f0.z - me.z);
        if (d < 6) {
          this.vp.color.setRGB(...f0.c);
          this.vp.intensity = (f0.i * (1 - f0.t / f0.d) * 2.2) / (1 + d);
        }
      }
    }
    this.ab = Math.max(0, this.ab - dt * 2.5);
    const r = this.r;
    r.info.reset();
    if (this.q.post) {
      r.setRenderTarget(this.rt);
      r.clear();
      r.render(this.s, cam);
      if (vue) {
        r.clearDepth();
        r.render(this.v, this.vc);
      }
      this.bl.render(r, null, this.rt, dt, false);
      r.setRenderTarget(null);
      const u = this.fin.material.uniforms;
      u.m.value = this.rt.texture;
      u.ab.value = this.ab;
      u.t.value = this.t;
      u.vi.value = o.vi || 0;
      this.fin.render(r);
    } else {
      r.setRenderTarget(null);
      r.clear();
      r.render(this.s, cam);
      if (vue) {
        r.clearDepth();
        r.render(this.v, this.vc);
      }
    }
  }
}
