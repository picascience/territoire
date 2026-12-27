// Ce que les modes ajoutent dans la chambre : butin, caisses, mouches alliées, cercle de la Zone, anneaux de course, barres de vie, feu.
import * as THREE from 'three';
import { PERSOS, ORDRE } from './robots/index.js';
import { CAISSES } from './cartes.js';
import { mouche, RAYON_ZONE, dansZone } from './modes.js';
import { solSous } from './arene.js';
const G = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
export class Objets {
  constructor(X, scene) {
    this.X = X;
    this.o = new THREE.Object3D();
    this.C = new THREE.Color();
    const { E, M, fusion } = X.o,
      im = (g, m, n) => {
        const o = new THREE.InstancedMesh(g, m, n);
        o.count = 0;
        o.frustumCulled = false;
        scene.add(o);
        return o;
      };
    // butin : boulon, pile de soin, éclat de jauge
    const ecrou = new THREE.TorusGeometry(0.17, 0.085, 6, 6);
    this.b = im(ecrou, M('#ffcf5a', 1, 0.22), 160);
    this.b.material.emissive.set('#7a4a00');
    this.s = im(fusion([G(0.12, 0.42, 0.12), G(0.42, 0.12, 0.12)]), E('#3dff8f', 1.8), 24);
    this.j = im(new THREE.OctahedronGeometry(0.26), E('#c58bff', 2), 24);
    // caisses
    const c = 0.52;
    this.k = im(fusion([G(c * 2, c * 2, c * 2)]), M('#20242c', 0.7, 0.4), 6);
    const L = [];
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        L.push(
          G(0.09, c * 2.1, 0.09, a * c, 0, b * c),
          G(c * 2.1, 0.09, 0.09, 0, a * c, b * c),
          G(0.09, 0.09, c * 2.1, a * c, b * c, 0),
        );
    L.push(G(0.5, 0.5, c * 2.06), G(c * 2.06, 0.5, 0.5), G(0.5, c * 2.06, 0.5));
    this.kl = im(fusion(L), X.o.lisse(1), 6);
    // mouches
    this.m = im(
      fusion([new THREE.SphereGeometry(0.11, 10, 8).scale(1, 0.8, 1.4), G(0.5, 0.015, 0.1, 0, 0.09, 0)]),
      E('#d9ff7a', 1.5),
      48,
    );
    // barres de vie, toujours face à la caméra
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.ba = new THREE.InstancedBufferAttribute(new Float32Array(32 * 4), 4);
    this.bk = new THREE.InstancedBufferAttribute(new Float32Array(32 * 4), 4);
    g.setAttribute('a', this.ba);
    g.setAttribute('k', this.bk);
    this.bar = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexShader:
          'attribute vec4 a,k;varying vec2 u;varying vec4 K;void main(){u=position.xy;K=k;vec4 m=viewMatrix*vec4(a.xyz,1.);m.xy+=position.xy*vec2(a.w,.055+.02*a.w)*min(1.,-m.z/6.);gl_Position=projectionMatrix*m;}',
        fragmentShader:
          'varying vec2 u;varying vec4 K;void main(){float x=u.x*.5+.5;vec3 c=x<K.x?K.yzw:vec3(.03,.04,.05);gl_FragColor=vec4(c,x<K.x?.95:.6);\n#include <colorspace_fragment>\n}',
      }),
    );
    this.bar.frustumCulled = false;
    this.bar.renderOrder = 7;
    scene.add(this.bar);
    // cercle de la Zone
    this.z = new THREE.Group();
    this.zs = new THREE.Mesh(X.gd.disque, X.sol('#ffffff', X.F.cercle));
    this.zs.scale.set(RAYON_ZONE, 1, RAYON_ZONE);
    this.zs.position.y = 0.07;
    this.zm = new THREE.Mesh(
      new THREE.CylinderGeometry(RAYON_ZONE, RAYON_ZONE, 2.6, 48, 1, true).translate(0, 1.3, 0),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: { c: { value: new THREE.Color('#fff') }, t: { value: 0 } },
        vertexShader:
          'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:
          'varying vec3 p;uniform vec3 c;uniform float t;void main(){float y=p.y/2.6,a=pow(1.-y,2.4)*.5+.35*smoothstep(.96,1.,sin(p.y*9.-t*4.))*(1.-y);gl_FragColor=vec4(c,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
      }),
    );
    this.z.add(this.zs, this.zm);
    this.z.visible = false;
    scene.add(this.z);
    // anneaux de la course
    this.an = im(new THREE.TorusGeometry(1.15, 0.075, 10, 40), X.o.lisse(1), 24);
  }
  image(S, moi, dt, t) {
    const o = this.o,
      X = this.X,
      n = { b: 0, s: 0, j: 0 };
    o.scale.setScalar(1);
    for (const b of S?.butin || []) {
      const I = this[b.g];
      if (!I || n[b.g] >= I.instanceMatrix.count) continue;
      o.position.set(b.x, b.y + Math.sin(t * 3 + b.i) * 0.06, b.z);
      o.rotation.set(0.3, t * 3 + b.i, 0);
      o.scale.setScalar(b.g === 'b' ? 0.8 + Math.min(0.9, b.val * 0.12) : 1);
      o.updateMatrix();
      I.setMatrixAt(n[b.g]++, o.matrix);
    }
    o.scale.setScalar(1);
    for (const g in n) {
      this[g].count = n[g];
      this[g].instanceMatrix.needsUpdate = true;
    }
    let i = 0;
    for (const c of S?.caisses || []) {
      if (i > 5) break;
      const u = Math.min(1, c.t / 1.1),
        h = (1 - u * u) * 15;
      o.position.set(c.x, c.y + 0.85 + h + (u < 1 ? 0 : Math.sin(t * 2 + c.i) * 0.09), c.z);
      o.rotation.set(0, t * 0.9 + c.i, u < 1 ? h * 0.2 : 0);
      o.updateMatrix();
      this.k.setMatrixAt(i, o.matrix);
      this.kl.setMatrixAt(i, o.matrix);
      this.kl.setColorAt(i++, this.C.set(CAISSES[c.g].c).multiplyScalar(1.7));
      if (u < 1 && dt) X.lueur(c.x, c.y + 0.6 + h, c.z, 0.9, CAISSES[c.g].c, 0.18, 2);
      else if (!c.sol) {
        c.sol = 1;
        X.onde(c.x, c.y, c.z, 3, CAISSES[c.g].c, 0.6, 3);
        X.fumee(c.x, c.y + 0.2, c.z, 8, [0.6, 0.58, 0.52], 0.7, 4, 0.7, 0.3);
      } else if (Math.random() < dt * 3) X.colonne(c.x, c.y, c.z, 0.5, 6, CAISSES[c.g].c, 0.9, { i: 1.1 });
    }
    this.k.count = this.kl.count = i;
    this.k.instanceMatrix.needsUpdate = this.kl.instanceMatrix.needsUpdate = true;
    if (this.kl.instanceColor) this.kl.instanceColor.needsUpdate = true;
    // mouches, barres et flammes
    let m = 0,
      b = 0;
    if (S?.etat)
      for (const p of S.J.values()) {
        if (p.mort) continue;
        for (let q = 0; q < p.st.mou && m < 48; q++) {
          o.position.set(...mouche(p, q, S.t));
          o.rotation.set(0, p.yaw + Math.sin(t * 2 + q) * 0.5, Math.sin(t * 40 + q) * 0.25);
          o.updateMatrix();
          this.m.setMatrixAt(m++, o.matrix);
        }
        if (p.foe && !p.boss && p.hp < p.max && b < 32) {
          this.ba.setXYZW(b, p.x, p.y + 1.9 * p.ech + 0.35, p.z, 0.42 + Math.min(0.5, p.max * 0.003));
          const c = p.kind === 'doree' ? [1, 0.8, 0.2] : [1, 0.16, 0.07];
          this.bk.setXYZW(b++, p.hp / p.max, ...c);
        }
        if (p.feuT > 0 && dt && Math.random() < 0.7) {
          const e = p.ech;
          X.add.met(
            p.x + (Math.random() - 0.5) * 0.7 * e,
            p.y + Math.random() * 1.3 * e,
            p.z + (Math.random() - 0.5) * 0.7 * e,
            0,
            2.6,
            0,
            {
              k: 0,
              r: 0.2 * Math.max(0.7, e),
              r2: 0.05,
              vie: 0.35,
              c: [2.4, 0.8, 0.15],
              a: 0.8,
            },
          );
        }
        if (p.boost && dt && p.id !== moi && Math.random() < 0.25)
          X.lueur(p.x, p.y + Math.random() * 1.8, p.z, 0.3, CAISSES[p.boost.k].c, 0.3, 2);
      }
    this.m.count = m;
    if (m) this.m.instanceMatrix.needsUpdate = true;
    this.bar.geometry.instanceCount = b;
    this.bar.visible = b > 0;
    if (b) this.ba.needsUpdate = this.bk.needsUpdate = true;
    // la Zone : à la couleur de qui la tient
    const z = S?.col;
    this.z.visible = !!z;
    if (z) {
      const L = [...S.J.values()].filter((p) => dansZone(S, p)),
        q = L[0],
        seul = q && L.every((p) => p === q || (S.camps && p.eq === q.eq)),
        c = !L.length ? '#dfe8e3' : !seul ? '#ffb52e' : S.camps ? (q.eq ? '#ff5146' : '#58b4ff') : PERSOS[q.kind].e;
      this.z.position.set(z.x, solSous(z.x, z.z, z.y + 0.3)[0], z.z);
      this.C.set(c);
      this.zm.material.uniforms.c.value.lerp(this.C, 0.15);
      this.zm.material.uniforms.t.value = t;
      this.zs.material.uniforms.c.value.set(this.C.r, this.C.g, this.C.b);
      this.zs.material.uniforms.u.value = Math.min(1, z.t / 28);
      this.zs.material.uniforms.a.value = 0.8;
    }
    // les anneaux : le prochain brille, les suivants s'effacent
    let a = 0;
    const co = S?.co3;
    if (co)
      for (let q = co.i; q < Math.min(co.L.length, co.i + 4); q++) {
        const r = co.L[q],
          k = q - co.i;
        o.position.set(r[0], r[1], r[2]);
        o.rotation.set(0, r[3], 0);
        o.scale.setScalar(k ? 0.8 : 1 + Math.sin(t * 6) * 0.05);
        o.updateMatrix();
        this.an.setMatrixAt(a, o.matrix);
        this.an.setColorAt(
          a++,
          this.C.set(k ? '#58b4ff' : q === co.L.length - 1 ? '#ffd24a' : '#3dffb0').multiplyScalar(k ? 0.5 / k : 2.2),
        );
      }
    o.scale.setScalar(1);
    this.an.count = a;
    if (a) this.an.instanceMatrix.needsUpdate = this.an.instanceColor.needsUpdate = true;
  }
}
export const estRobot = (k) => ORDRE.includes(k);
