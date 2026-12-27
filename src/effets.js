// Particules, tirs, marques, zones et décors des territoires.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, R } from './robots/commun.js';
import { PERSOS, ORDRE, TIRS, ZONES } from './robots/index.js';
import { D, drapeau, VENT, Debris, Rubans, Formes } from './formes.js';
import { matRobot } from './corps.js';
const V = THREE.Vector3,
  lin = (c) => {
    const q = new THREE.Color(c);
    return [q.r, q.g, q.b];
  };
class Nuee {
  // particules : 0 lueur, 1 trait étiré, 2 fumée, 3 anneau, 4 éclat
  constructor(max, add) {
    this.max = max;
    this.n = 0;
    this.P = [];
    const g = (this.geo = new THREE.InstancedBufferGeometry());
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = (n, k) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(max * k), k);
      a.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(n, a);
      return a;
    };
    this.a = A('a', 4);
    this.b = A('b', 4);
    this.c = A('c', 4);
    this.m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
        vertexShader: `attribute vec4 a,b,c;varying vec2 u;varying vec4 C;varying float T,S;void main(){u=position.xy;C=c;T=floor(b.w);S=a.x*7.+a.z*3.;vec4 m=viewMatrix*vec4(a.xyz,1.);float r=a.w;if(T==1.||T==4.){vec3 v=(viewMatrix*vec4(b.xyz,0.)).xyz;float l=length(v.xy);vec2 d=l>1e-4?v.xy/l:vec2(1,0);float L=T==1.?r+length(v)*.028:r;m.xy+=d*u.x*L+vec2(-d.y,d.x)*u.y*r*(T==1.?1.:.55);}else{float q=fract(b.w)*6.28;m.xy+=mat2(cos(q),-sin(q),sin(q),cos(q))*u*r;}gl_Position=projectionMatrix*m;}`,
        fragmentShader: `precision highp float;varying vec2 u;varying vec4 C;varying float T,S;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float r=length(u),a;if(T==0.){a=exp(-r*r*5.)*(1.-smoothstep(.8,1.,r));}else if(T==1.){a=(1.-smoothstep(0.,1.,abs(u.y)))*(1.-smoothstep(.2,1.,abs(u.x)));}else if(T==2.){a=(1.-smoothstep(.2,1.,r+vn(u*2.6+S)*.55-.2))*(.5+.5*vn(u*4.+S));}else if(T==3.){a=smoothstep(.72,.93,r)*(1.-smoothstep(.93,1.,r));}else{a=step(abs(u.x)+abs(u.y),1.);}a*=C.a;if(a<.004)discard;gl_FragColor=vec4(C.rgb,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`,
      }),
    );
    this.m.frustumCulled = false;
    this.m.renderOrder = add ? 6 : 5;
  }
  met(x, y, z, vx, vy, vz, o) {
    if (this.P.length >= this.max) this.P.shift();
    this.P.push({
      x,
      y,
      z,
      vx,
      vy,
      vz,
      t: 0,
      vie: 0.4,
      r: 0.1,
      r2: 0,
      c: [1, 1, 1],
      a: 1,
      k: 0,
      g: 0,
      f: 1,
      q: Math.random() * 0.99,
      ...o,
    });
  }
  pas(dt) {
    let n = 0;
    const { a, b, c } = this;
    for (const p of this.P) {
      p.t += dt;
      if (p.t >= p.vie) continue;
      const e = Math.exp(-p.f * dt);
      p.vx *= e;
      p.vy = p.vy * e - p.g * dt;
      p.vz *= e;
      if (!p.fixe) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
      }
      if (p.sol !== undefined && p.y < p.sol) {
        p.y = p.sol;
        p.vy *= -0.4;
      }
      this.P[n] = p;
      const u = p.t / p.vie,
        s = p.r + (p.r2 ? (p.r2 - p.r) * (1 - (1 - u) ** 3) : 0);
      a.setXYZW(n, p.x, p.y, p.z, s);
      b.setXYZW(n, p.vx, p.vy, p.vz, p.k + p.q);
      c.setXYZW(
        n,
        p.c[0],
        p.c[1],
        p.c[2],
        p.a * (p.k === 2 ? Math.sin(Math.min(1, u * 1.2) * Math.PI) ** 0.7 : (1 - u) ** 1.2),
      );
      n++;
    }
    this.P.length = n;
    this.geo.instanceCount = n;
    for (const q of [a, b, c]) {
      q.clearUpdateRanges();
      q.addUpdateRange(0, n * 4);
      q.needsUpdate = true;
    }
  }
}
const fusion = (l) =>
    mergeGeometries(
      l.map((g) => {
        g = g.index ? g.toNonIndexed() : g;
        g.deleteAttribute('uv');
        return g;
      }),
    ),
  G = {
    b: (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z),
    c: (r, h, s = 12, r2 = r) => new THREE.CylinderGeometry(r2, r, h, s),
  };
export class Effets {
  constructor(scene, q) {
    this.q = q;
    this.s = scene;
    this.add = new Nuee(q.part, true);
    this.nor = new Nuee(q.part >> 1, false);
    scene.add(this.add.m, this.nor.m);
    this.lum = [];
    this.Z = new Map();
    this.tmp = new THREE.Object3D();
    this.tm = [];
    const E = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) }),
      M = (c, m = 0.8, r = 0.3) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r });
    const im = (g, m, n = 48) => {
      const o = new THREE.InstancedMesh(g, m, n);
      o.count = 0;
      o.frustumCulled = false;
      scene.add(o);
      return o;
    };
    const dbl = (c, k) => {
      const m = E(c, k);
      m.side = THREE.DoubleSide;
      m.transparent = true;
      m.blending = THREE.AdditiveBlending;
      m.depthWrite = false;
      return m;
    };
    // boîte à outils passée aux fichiers des robots
    const lisse = (k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k) }),
      nu = (n) => {
        const g = D[n].clone();
        g.deleteAttribute('color');
        g.deleteAttribute('aM');
        return g;
      },
      o = (this.o = { G, E, M, D, fusion, dbl, lisse, nu, matRobot }),
      robots = ORDRE.map((k) => PERSOS[k]);
    // formes partagées, puis celles que chaque robot prépare (objets)
    this.gd = {
      disque: new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2),
      plan: new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    };
    for (const r of robots) Object.assign(this.gd, r.objets?.(o));
    // un objet répété par projectile, ou plusieurs s'il a des variantes ; rang : ordre de dessin
    this.I = {};
    for (const [n, T] of Object.entries(TIRS).sort((a, b) => (a[1].rang || 0) - (b[1].rang || 0)))
      if (T.variantes) for (let i = 0; i < T.variantes; i++) this.I[n + i] = im(...T.forme(o, this.gd, i));
      else this.I[n] = im(...T.forme(o, this.gd));
    // débris en 3D, traînées, grandes formes
    const db = { tole: [new THREE.TetrahedronGeometry(1).scale(1, 0.35, 0.8), M('#8f969a', 0.9, 0.35)] };
    for (const r of robots) Object.assign(db, r.debris?.(o, this.gd));
    this.deb = new Debris(scene, db, q.niv > 1 ? 70 : 30, q.dens);
    this.rub = new Rubans(scene, q.niv > 0 ? 56 : 16);
    this.frm = new Formes(scene, q.niv > 0 ? 18 : 9);
    // marques sur les murs et meubles
    this.nd = q.marques;
    this.di = 0;
    this.dec = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        vertexShader:
          'attribute vec2 k;varying vec2 u;varying vec2 q;void main(){u=uv*2.-1.;q=k;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
        fragmentShader:
          'varying vec2 u;varying vec2 q;uniform float t;void main(){float a;vec3 c=vec3(.02);float r=length(u);if(q.x<.5){a=(1.-smoothstep(.1,1.,r))*.8;}else{float w=.10*(1.-u.x*u.x);a=1.-smoothstep(w*.4,w,abs(u.y));}float e=max(0.,t-q.y);c+=vec3(2.,.7,.2)*exp(-e*3.)*(1.-smoothstep(0.,.6,r));a*=1.-smoothstep(9.,12.,e);if(a<.01)discard;gl_FragColor=vec4(c,a*.75);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
        uniforms: { t: { value: 0 } },
      }),
      Math.max(1, this.nd),
    );
    this.dk = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, this.nd) * 2).fill(-99), 2);
    this.dec.geometry.setAttribute('k', this.dk);
    this.dec.frustumCulled = false;
    this.dec.count = this.nd;
    scene.add(this.dec);
    const z0 = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.nd; i++) this.dec.setMatrixAt(i, z0);
    // murs que posent certains robots, piles
    this.murs = robots.filter((r) => r.murs).map((r) => [r.murs, im(...r.murs.forme(o), r.murs.max)]);
    this.rob = robots;
    this.pil = im(fusion([G.c(0.26, 0.74, 16), G.c(0.1, 0.12, 12).translate(0, 0.43, 0)]), M('#e9e4d4', 0.4, 0.4), 6);
    this.pilb = im(
      fusion([G.c(0.268, 0.14, 16).translate(0, 0.12, 0), G.c(0.268, 0.14, 16).translate(0, -0.12, 0)]),
      E('#3dff8f', 1.8),
      6,
    );
    this.sol = (c, f) =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        uniforms: { c: { value: new V(...lin(c)) }, u: { value: 0 }, a: { value: 1 }, t: { value: 0 } },
        vertexShader:
          'varying vec2 p;varying vec3 w;void main(){p=position.xz;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
        fragmentShader: `varying vec2 p;varying vec3 w;uniform vec3 c;uniform float u,a,t;void main(){float r=length(p),k;${f}gl_FragColor=vec4(c*2.2,clamp(k*a,0.,1.));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`,
      });
    // dessins au sol partagés : k = force du trait, r = distance au centre, u = avancée de 0 à 1
    this.F = {
      cercle: 'k=smoothstep(.93,.96,r)*(1.-smoothstep(.98,1.,r))+step(r,u)*.22+smoothstep(u-.06,u,r)*step(r,u)*.6;',
      bande: 'vec2 q=abs(p)*2.;k=.10+.5*step(.94,q.x)+.30*step(.5,fract((w.x+w.z)*.9-t*1.5))*u;',
    };
    this.deco = {};
    this.decoG = new THREE.Group();
    scene.add(this.decoG);
  }
  /** couleur en trois nombres */
  lin(c) {
    return lin(c);
  }
  flash(x, y, z, r, c, i = 1, d = 0.18) {
    this.lum.push({ x, y, z, r, c: lin(c), i, d, t: 0 });
    if (this.lum.length > 12) this.lum.shift();
  }
  onde(x, y, z, r, c, vie = 0.5, i) {
    this.frm.met(0, x, y, z, r, c, vie, { i });
  }
  colonne(x, y, z, r, h, c, vie = 0.8, o) {
    this.frm.met(1, x, y, z, r, c, vie, { h, ...o });
  }
  dome(x, y, z, r, c, vie = 0.5, o) {
    this.frm.met(2, x, y, z, r, c, vie, o);
  }
  spirale(x, y, z, r, c, vie = 0.8, o) {
    this.frm.met(3, x, y, z, r, c, vie, o);
  }
  /** lance n petits objets en 3D */
  lance(k, x, y, z, n, v, o = {}) {
    n = Math.ceil(n * Math.min(1.2, this.q.dens + 0.15));
    for (let i = 0; i < n; i++) {
      const a = R(6.283),
        u = R(0.2, 1);
      this.deb.met(
        typeof k === 'function' ? k(i) : k,
        x + Math.cos(a) * (o.etale || 0) * u,
        y,
        z + Math.sin(a) * (o.etale || 0) * u,
        Math.cos(a) * v * u,
        (o.haut ?? v) * R(0.5, 1.1),
        Math.sin(a) * v * u,
        { vie: R(0.7, 1.3), s: R(0.12, 0.24), ...(typeof o.p === 'function' ? o.p(i) : o.p) },
      );
    }
  }
  gerbe(x, y, z, n, c, v = 7, o = {}) {
    n = Math.ceil(n * this.q.dens);
    const nx = o.nx || 0,
      ny = o.ny || 0,
      nz = o.nz || 0;
    for (let i = 0; i < n; i++) {
      const a = R(6.283),
        u = R(-1, 1),
        s = Math.sqrt(1 - u * u),
        k = v * R(0.3, 1);
      this.add.met(x, y, z, (Math.cos(a) * s + nx) * k, (u + ny) * k, (Math.sin(a) * s + nz) * k, {
        k: 1,
        r: R(0.012, 0.035),
        vie: R(0.15, 0.5),
        c: c.map((q) => q * 3.4),
        g: 14,
        f: 2.5,
        ...o.p,
      });
    }
  }
  fumee(x, y, z, n, c, r = 0.5, v = 1.5, vie = 0.9, a = 0.35) {
    n = Math.ceil(n * this.q.dens);
    for (let i = 0; i < n; i++)
      this.nor.met(x + R(-0.2, 0.2), y + R(-0.1, 0.3), z + R(-0.2, 0.2), R(-v, v), R(0, v), R(-v, v), {
        k: 2,
        r: r * 0.4,
        r2: r * R(1, 2),
        vie: vie * R(0.6, 1.2),
        c,
        a,
        f: 2.2,
        g: -0.4,
      });
  }
  anneau(x, y, z, r, c, vie = 0.35, k = 3) {
    this.add.met(x, y, z, 0, 0, 0, { k: 3, r: r * 0.1, r2: r, vie, c: lin(c).map((q) => q * k) });
  }
  lueur(x, y, z, r, c, vie = 0.12, k = 3) {
    this.add.met(x, y, z, 0, 0, 0, { k: 0, r, vie, c: lin(c).map((q) => q * k) });
  }
  marque(x, y, z, nx, ny, nz, r, type = 0, roul = 0, t) {
    if (!this.nd) return;
    const o = this.tmp;
    o.position.set(x + nx * 0.02, y + ny * 0.02, z + nz * 0.02);
    o.up.set(0, Math.abs(ny) > 0.9 ? 0 : 1, Math.abs(ny) > 0.9 ? 1 : 0);
    o.lookAt(x + nx, y + ny, z + nz);
    o.rotateZ(type ? roul : R(6));
    o.scale.set(r * 2, r * 2, 1);
    o.updateMatrix();
    o.scale.setScalar(1);
    o.up.set(0, 1, 0);
    this.dec.setMatrixAt(this.di, o.matrix);
    this.dk.setXY(this.di, type, t);
    this.dec.instanceMatrix.needsUpdate = this.dk.needsUpdate = true;
    this.di = (this.di + 1) % this.nd;
  }
  /** éclair brisé entre deux points */
  eclair(a, b, c, ep = 0.03, vie = 0.16, br = 1) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      dz = b[2] - a[2],
      l = Math.hypot(dx, dy, dz) || 1,
      n = Math.min(26, Math.max(3, Math.ceil(l / 0.55)));
    let q = a;
    for (let i = 1; i <= n; i++) {
      const u = i / n,
        j = i === n ? 0 : Math.min(0.55, l * 0.07),
        r = [a[0] + dx * u + R(-j, j), a[1] + dy * u + R(-j, j), a[2] + dz * u + R(-j, j)],
        v = [r[0] - q[0], r[1] - q[1], r[2] - q[2]];
      this.add.met((q[0] + r[0]) / 2, (q[1] + r[1]) / 2, (q[2] + r[2]) / 2, v[0] * 19, v[1] * 19, v[2] * 19, {
        k: 1,
        r: ep,
        vie: vie * R(0.7, 1.2),
        c,
        f: 0,
        fixe: 1,
      });
      if (br && Math.random() < 0.22 && l > 2)
        this.eclair(r, [r[0] + R(-1, 1), r[1] + R(-1, 0.6), r[2] + R(-1, 1)], c, ep * 0.6, vie, 0);
      q = r;
    }
  }
  impact(e, t) {
    const T = TIRS[e.type],
      c = T.couleur;
    T.impact?.(this, e);
    const n = { nx: (e.nx || 0) * 0.7, ny: (e.ny || 0) * 0.7, nz: (e.nz || 0) * 0.7 };
    this.gerbe(
      e.x,
      e.y,
      e.z,
      e.k === 'tissu' || e.k === 'tapis' ? 3 : 7,
      e.k === 'metal' || e.sur ? [1, 0.75, 0.4] : lin(c),
      6,
      n,
    );
    this.lueur(e.x, e.y, e.z, 0.4, c, 0.1, 2.5);
    if (!e.sur) {
      if (e.k === 'tissu') this.fumee(e.x, e.y, e.z, 3, [0.5, 0.5, 0.4], 0.4, 1, 0.7, 0.3);
      else if (e.k !== 'verre') this.fumee(e.x, e.y, e.z, 2, [0.62, 0.61, 0.58], 0.4, 0.8, 0.7, 0.3);
      const [r, type] = T.marque || [0.16, 0];
      if (T.marque !== null) this.marque(e.x, e.y, e.z, e.nx, e.ny, e.nz, r, type, e.roul || 0, t);
    }
  }
  tirs(S, dt, t) {
    const o = this.tmp,
      N = {},
      val = (q, b) => (typeof q === 'function' ? q(b) : q);
    for (const k in this.I) N[k] = 0;
    for (const b of S.tirs) {
      const T = TIRS[b.type],
        ty = T.variantes ? b.type + (b.n % T.variantes) : b.type,
        I = this.I[ty];
      if (!I || N[ty] >= I.instanceMatrix.count) continue;
      let X = b.x,
        Y = b.y,
        Z = b.z;
      if (T.decale) {
        const [dx, dz] = T.decale(b);
        X += dx;
        Z += dz;
      }
      o.position.set(X, Y, Z);
      o.lookAt(X - b.vx, Y - b.vy, Z - b.vz);
      const tr = val(T.trainee, b);
      if (tr && dt > 0) this.rub.suit(b, X, Y, Z, tr[0], tr[1]);
      if (b.roul) o.rotateZ(b.roul);
      if (b.g > 1) o.scale.setScalar(b.g);
      T.tourne?.(o, b, t);
      o.updateMatrix();
      o.scale.setScalar(1);
      I.setMatrixAt(N[ty], o.matrix);
      if (T.teinte) {
        I.setColorAt(N[ty], new THREE.Color(T.teinte(b)));
        I.instanceColor.needsUpdate = true;
      }
      N[ty]++;
      const c = val(T.trait, b);
      if (T.sillage) T.sillage(this, b, c);
      else if (this.q.dens > 0.3 || Math.random() < 0.5)
        this.add.met(
          b.x - b.vx * dt * 0.5,
          b.y - b.vy * dt * 0.5,
          b.z - b.vz * dt * 0.5,
          b.vx * 0.25,
          b.vy * 0.25,
          b.vz * 0.25,
          { k: 1, r: T.large || 0.03, vie: 0.13, c, a: 0.7, f: 0 },
        );
    }
    for (const k in this.I) {
      this.I[k].count = N[k];
      if (N[k]) this.I[k].instanceMatrix.needsUpdate = true;
      const u = this.I[k].material.uniforms;
      if (u?.t) u.t.value = t;
    }
    for (const [W, I] of this.murs) {
      let n = 0;
      for (const m of S.murs) if (W.est(m) && n < W.max) n = W.place(I, n, m, o);
      o.scale.setScalar(1);
      I.count = n;
      if (n) {
        I.instanceMatrix.needsUpdate = true;
        if (I.instanceColor) I.instanceColor.needsUpdate = true;
      }
    }
    let n = 0;
    o.rotation.set(0, 0, 0);
    for (const p of S.piles)
      if (p.t <= 0) {
        o.position.set(p.x, p.y + 0.65 + Math.sin(t * 2 + p.x) * 0.08, p.z);
        o.rotation.set(0.2, t * 1.4, 0);
        o.updateMatrix();
        this.pil.setMatrixAt(n, o.matrix);
        this.pilb.setMatrixAt(n++, o.matrix);
      }
    this.pil.count = this.pilb.count = n;
    this.pil.instanceMatrix.needsUpdate = this.pilb.instanceMatrix.needsUpdate = true;
    o.rotation.set(0, 0, 0);
    for (const k of ORDRE) PERSOS[k].image?.(this, S, t);
  }
  zones(S, dt, t) {
    for (const [z, g] of this.Z)
      if (!S.zones.includes(z)) {
        this.s.remove(g);
        g.traverse((o) => {
          if (o.isMesh && o.material.uniforms) o.material.dispose();
          if (o.isInstancedMesh) o.dispose();
        });
        g.jete?.dispose();
        this.Z.delete(z);
      }
    for (const z of S.zones) {
      const Z = ZONES[z.y0];
      if (!Z) continue;
      let g = this.Z.get(z);
      const o = S.J.get(z.id),
        c = o ? PERSOS[o.kind].e : '#fff',
        tel = z.tel || 0.01;
      if (!g) {
        g = new THREE.Group();
        this.Z.set(z, g);
        this.s.add(g);
        g.position.set(z.x, z.y, z.z);
        const add = (g.ajoute = (geo, m, sx, sy, sz, y = 0.06) => {
          const q = new THREE.Mesh(geo, m);
          q.scale.set(sx, sy, sz);
          q.position.y = y;
          g.add(q);
          return q;
        });
        Z.cree?.(this, g, z, c, add);
      }
      const u = Math.min(1, z.t / tel),
        ap = z.t - tel,
        fin = Math.max(0, (z.life - z.t) / (z.life - tel));
      if (g.d) {
        const m = g.d.material.uniforms;
        m.u.value = u;
        m.t.value = t;
        m.a.value = ap > 0 ? fin * 1.4 : 1;
      }
      Z.anime?.(this, g, z, { S, t, dt, c, tel, u, ap, fin });
    }
  }
  /** fin de l'annonce d'une zone */
  zoneHit(z, S, t) {
    ZONES[z.y0]?.eclate?.(this, z, S, t);
  }
  /** objets lointains du territoire du robot k (ter.decor), construits une seule fois ; T : le territoire */
  decor(k, x, z, T) {
    for (const c of [...this.decoG.children]) this.decoG.remove(c);
    this.da = null;
    if (!k) return;
    if (!this.deco[k]) {
      const g = new THREE.Group(),
        r = rng(k.length * 77 + 5),
        M = (c, m, q, e) =>
          new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: q, emissive: e || '#000' }),
        o = this.tmp,
        mk = (geo, m, n, f) => {
          const I = new THREE.InstancedMesh(geo, m, n);
          I.frustumCulled = false;
          for (let i = 0; i < n; i++) {
            o.position.set(0, 0, 0);
            o.rotation.set(0, 0, 0);
            o.scale.setScalar(1);
            f(o, i);
            o.updateMatrix();
            I.setMatrixAt(i, o.matrix);
          }
          o.scale.setScalar(1);
          o.rotation.set(0, 0, 0);
          g.add(I);
          return I;
        },
        cer = (o, i, n, a, b, y = 0) => {
          const q = (i / n) * 6.283 + r() * 0.3,
            d = a + r() * (b - a);
          o.position.set(Math.cos(q) * d, y, Math.sin(q) * d);
        };
      const mr = matRobot(),
        col = (I, i, c) => I.setColorAt(i, new THREE.Color(c)),
        liste = (I, n) => {
          const m = new THREE.Matrix4(),
            L = [];
          for (let i = 0; i < n; i++) {
            I.getMatrixAt(i, m);
            const p = new V(),
              q = new THREE.Quaternion(),
              s = new V();
            m.decompose(p, q, s);
            L.push({ p, e: new THREE.Euler().setFromQuaternion(q), s: s.x, h: r() * 6.28, v: 0.5 + r() });
          }
          return L;
        },
        anime = (I, L, f) => {
          L.forEach((q, i) => {
            o.position.copy(q.p);
            o.rotation.copy(q.e);
            o.scale.setScalar(q.s);
            f(o, q, i);
            o.updateMatrix();
            I.setMatrixAt(i, o.matrix);
          });
          o.scale.setScalar(1);
          o.rotation.set(0, 0, 0);
          I.instanceMatrix.needsUpdate = true;
        };
      // g.a : tourne doucement ; g.anim(t) : animation ; g.chaque(t, dt) : à toutes les images ; g.pose(x, z, T) : à l'ouverture
      PERSOS[k].ter.decor({
        g,
        r,
        M,
        mk,
        cer,
        mr,
        col,
        liste,
        anime,
        X: this,
        gd: this.gd,
        G,
        D,
        fusion,
        drapeau,
      });
      this.deco[k] = g;
    }
    const g = this.deco[k];
    g.pose?.(x, z, T);
    this.decoG.position.set(x, 0, z);
    this.decoG.add(g);
    this.da = g;
  }
  pas(dt, t) {
    this.tm = this.tm.filter((q) => (q.t -= dt) > 0 || (q.f(), false));
    this.dec.material.uniforms.t.value = t;
    this.add.pas(dt);
    this.nor.pas(dt);
    this.deb.pas(dt);
    this.frm.pas(dt);
    this.rub.pas(this.cam.position);
    VENT.value = t;
    for (const l of this.lum) l.t += dt;
    this.lum = this.lum.filter((l) => l.t < l.d);
    const g = this.da;
    if (g) {
      g.chaque?.(t, dt);
      if (g.anim) {
        if (this.q.niv > 0 || (this.pa = !this.pa)) g.anim(t);
      } else if (g.a && this.q.niv > 0) g.a.rotation.y = t * 0.02;
    }
  }
}
