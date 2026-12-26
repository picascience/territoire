// Objets modélisés des territoires, drapeaux, débris en 3D, traînées des tirs, et grandes formes de lumière (anneaux, colonnes, dômes).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const lin = (c) => {
    const q = new THREE.Color(c);
    return [q.r, q.g, q.b];
  },
  R = (a, b) => a + Math.random() * (b - a);
// matière : couleur, puis [métal, rugosité, lumière]
const COUL = {
  signe: ['#f4f6ea', [0, 0.5, 0.42]],
  verre: ['#9fe8d0', [0.1, 0.06, 0.14]],
  liquide: ['#b9f73e', [0, 0.2, 0.8]],
  blanc: ['#eef3e6', [0.05, 0.5, 0.1]],
  fil: ['#5fd0ff', [0.3, 0.3, 0.6]],
  noyau: ['#ff8a3c', [0.1, 0.3, 0.5]],
  metal: ['#aeb6c6', [1, 0.25, 0]],
  peinture: ['#1d3fd6', [0.55, 0.2, 0.03]],
  accent: ['#ff6a1a', [0.4, 0.3, 0.18]],
  sombre: ['#14151f', [0.4, 0.35, 0]],
  lueur: ['#38e1ff', [0, 0.3, 1]],
  coque: ['#e9ecf4', [0.1, 0.35, 0.02]],
  rouge: ['#ff3d6e', [0, 0.3, 0.6]],
  jaune: ['#ffc83a', [0.5, 0.3, 0.2]],
  vert: ['#59e36a', [0, 0.3, 0.6]],
  bois: ['#5b36b8', [0.2, 0.4, 0.06]],
  or: ['#e8b63c', [1, 0.2, 0.03]],
  velours: ['#8c1236', [0, 0.8, 0.06]],
  coeur: ['#ff2f6e', [0.12, 0.14, 0.32]],
  verte: ['#1f9d63', [0.1, 0.1, 0.4]],
};
export const D = {}; // géométries prêtes : D.coeur, D.voiture…
export async function chargeDecors() {
  const g = await new GLTFLoader().loadAsync(import.meta.env.BASE_URL + 'a/decors.glb'),
    T = {};
  g.scene.updateMatrixWorld(true);
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    const [n, m] = o.name.split('-');
    (T[n] ??= []).push([m.replace(/_\d+$/, ''), o.geometry]);
  });
  for (const n in T) {
    const pos = [],
      nor = [],
      col = [],
      am = [];
    for (const [m, ge] of T[n]) {
      const q = ge.index ? ge.toNonIndexed() : ge,
        [c, M] = COUL[m] || COUL.metal,
        l = lin(c);
      pos.push(...q.attributes.position.array);
      nor.push(...q.attributes.normal.array);
      for (let i = 0; i < q.attributes.position.count; i++) {
        col.push(...l);
        am.push(...M);
      }
    }
    const G = (D[n] = new THREE.BufferGeometry());
    for (const [k, a] of [
      ['position', pos],
      ['normal', nor],
      ['color', col],
      ['aM', am],
    ])
      G.setAttribute(k, new THREE.Float32BufferAttribute(a, 3));
  }
}
// ------------------------------------------------------------------ drapeaux, dessinés d'après leur construction officielle
const etoile = (g, x, y, r, a) => {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const q = a + (i * Math.PI) / 5,
      s = i % 2 ? r * 0.382 : r;
    g.lineTo(x + Math.cos(q) * s, y + Math.sin(q) * s);
  }
  g.closePath();
  g.fill();
};
const croissant = (g, x, y, r, r2, d, a) => {
  const X = d + (r * r - r2 * r2 - d * d) / (2 * d),
    h = Math.sqrt(Math.max(0, r * r - X * X)),
    b = Math.atan2(h, X),
    b2 = Math.atan2(h, X - d);
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.beginPath();
  g.arc(0, 0, r, b, -b, false);
  g.arc(d, 0, r2, -b2, b2, true);
  g.closePath();
  g.fill();
  g.restore();
};
const TD = {};
function toile(n) {
  if (TD[n]) return TD[n];
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 512;
  const g = c.getContext('2d');
  if (n === 'algerie') {
    g.fillStyle = '#006233';
    g.fillRect(0, 0, 384, 512);
    g.fillStyle = '#fff';
    g.fillRect(384, 0, 384, 512);
    g.fillStyle = '#d21034';
    croissant(g, 384, 256, 128, 102.4, 32, 0);
    etoile(g, 424, 256, 64, Math.PI);
  } else if (n === 'turquie') {
    g.fillStyle = '#e30a17';
    g.fillRect(0, 0, 768, 512);
    g.fillStyle = '#fff';
    croissant(g, 256, 256, 128, 102.4, 32, 0);
    etoile(g, 420, 256, 64, Math.PI);
  } else {
    g.fillStyle = '#01411c';
    g.fillRect(0, 0, 768, 512);
    g.fillStyle = '#fff';
    g.fillRect(0, 0, 192, 512);
    const a = -Math.atan2(512, 576);
    croissant(g, 480, 256, 154, 141, 41, a);
    etoile(g, 480 + Math.cos(a) * 80, 256 + Math.sin(a) * 80, 51, a);
  }
  const t = (TD[n] = new THREE.CanvasTexture(c));
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
export const VENT = { value: 0 };
export function drapeau(n, h, mat = h * 1.9) {
  const G = new THREE.Group(),
    w = h * 1.5,
    geo = new THREE.PlaneGeometry(w, h, 28, 10).translate(w / 2, 0, 0),
    m = new THREE.Mesh(
      geo,
      new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { m: { value: toile(n) }, t: VENT, w: { value: w }, l: { value: 1 } },
        vertexShader:
          'varying vec2 u;varying float s;uniform float t,w;void main(){u=uv;float k=position.x/w,a=k*7.-t*4.2+position.y/w*1.6;vec3 p=position;p.z+=sin(a)*w*.055*k+sin(a*.47+1.)*w*.04*k;p.y-=k*k*w*.03;s=cos(a)*k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
        fragmentShader:
          'varying vec2 u;varying float s;uniform sampler2D m;uniform float l;void main(){vec3 c=texture2D(m,u).rgb*(.78+.30*s)*l;gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
      }),
    );
  m.position.set(h * 0.03, mat - h * 0.56, 0);
  const M = new THREE.MeshStandardMaterial({ color: '#e8b63c', metalness: 1, roughness: 0.25 }),
    p = new THREE.Mesh(new THREE.CylinderGeometry(h * 0.022, h * 0.028, mat, 12).translate(0, mat / 2, 0), M),
    b = new THREE.Mesh(new THREE.SphereGeometry(h * 0.055, 16, 12).translate(0, mat + h * 0.03, 0), M);
  G.add(m, p, b);
  G.toile = m.material;
  return G;
}
// ------------------------------------------------------------------ débris : petits objets en 3D avec un peu de physique
export class Debris {
  constructor(scene, G, max, dens) {
    this.I = {};
    this.P = [];
    this.dens = dens;
    for (const k in G) {
      const o = (this.I[k] = new THREE.InstancedMesh(G[k][0], G[k][1], max));
      o.count = 0;
      o.frustumCulled = false;
      scene.add(o);
    }
    this.max = max;
    this.o = new THREE.Object3D();
    this.C = new THREE.Color();
  }
  met(k, x, y, z, vx, vy, vz, o = {}) {
    if (this.P.length > 260) this.P.shift();
    this.P.push({
      k,
      x,
      y,
      z,
      vx,
      vy,
      vz,
      t: 0,
      vie: 1,
      s: 0.2,
      g: 9,
      f: 1,
      rx: R(0, 6),
      ry: R(0, 6),
      rz: R(0, 6),
      wx: R(-7, 7),
      wy: R(-7, 7),
      wz: R(-7, 7),
      ...o,
    });
  }
  pas(dt) {
    const N = {},
      o = this.o;
    let n = 0;
    for (const p of this.P) {
      p.t += dt;
      if (p.t >= p.vie) continue;
      this.P[n++] = p;
      const e = Math.exp(-p.f * dt);
      p.vx *= e;
      p.vy = p.vy * e - p.g * dt;
      p.vz *= e;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.sol !== undefined && p.y < p.sol) {
        p.y = p.sol;
        p.vy *= -0.45;
        p.vx *= 0.7;
        p.vz *= 0.7;
      }
      p.rx += p.wx * dt;
      p.ry += p.wy * dt;
      p.rz += p.wz * dt;
      const I = this.I[p.k],
        i = N[p.k] || 0;
      if (!I || i >= this.max) continue;
      const u = p.t / p.vie;
      o.position.set(p.x, p.y, p.z);
      o.rotation.set(p.rx, p.ry, p.rz);
      o.scale.setScalar(p.s * Math.min(1, u * 12 + 0.2) * Math.min(1, (1 - u) * 3));
      o.updateMatrix();
      I.setMatrixAt(i, o.matrix);
      I.setColorAt(i, this.C.set(p.c || '#ffffff'));
      N[p.k] = i + 1;
    }
    this.P.length = n;
    for (const k in this.I) {
      const I = this.I[k];
      I.count = N[k] || 0;
      if (I.count) {
        I.instanceMatrix.needsUpdate = true;
        if (I.instanceColor) I.instanceColor.needsUpdate = true;
      }
    }
  }
}
// ------------------------------------------------------------------ traînées lisses derrière les tirs
const NR = 12;
export class Rubans {
  constructor(scene, max) {
    this.max = max;
    this.L = new Map();
    const g = (this.geo = new THREE.BufferGeometry()),
      n = max * NR * 2;
    this.p = new THREE.BufferAttribute(new Float32Array(n * 3), 3);
    this.c = new THREE.BufferAttribute(new Float32Array(n * 4), 4);
    const s = new Float32Array(n);
    for (let i = 0; i < n; i++) s[i] = i % 2 ? 1 : -1;
    for (const a of [this.p, this.c]) a.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.p);
    g.setAttribute('c', this.c);
    g.setAttribute('s', new THREE.BufferAttribute(s, 1));
    const ix = [];
    for (let r = 0; r < max; r++)
      for (let i = 0; i < NR - 1; i++) {
        const k = (r * NR + i) * 2;
        ix.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
      }
    g.setIndex(ix);
    g.setDrawRange(0, 0);
    this.m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        vertexShader:
          'attribute vec4 c;attribute float s;varying vec4 C;varying float S;void main(){C=c;S=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
        fragmentShader:
          'varying vec4 C;varying float S;void main(){float a=pow(1.-abs(S),1.4)*C.a;gl_FragColor=vec4(C.rgb*(1.+pow(1.-abs(S),6.)),a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
      }),
    );
    this.m.frustumCulled = false;
    this.m.renderOrder = 6;
    scene.add(this.m);
  }
  suit(b, x, y, z, c, w) {
    let r = this.L.get(b);
    if (!r) {
      if (this.L.size >= this.max) return;
      r = { h: [], c, w };
      this.L.set(b, r);
    }
    r.vu = true;
    r.h.unshift([x, y, z]);
    if (r.h.length > NR) r.h.pop();
  }
  pas(cam) {
    let i = 0;
    const P = this.p.array,
      C = this.c.array;
    for (const [b, r] of this.L) {
      if (!r.vu) {
        r.h.pop();
        r.h.pop();
      }
      r.vu = false;
      if (r.h.length < 2) {
        if (!r.h.length) this.L.delete(b);
        continue;
      }
      const n = r.h.length;
      for (let j = 0; j < NR; j++) {
        const q = r.h[Math.min(j, n - 1)],
          a = r.h[Math.max(0, Math.min(j, n - 1) - 1)],
          d = r.h[Math.min(j + 1, n - 1)],
          tx = a[0] - d[0],
          ty = a[1] - d[1],
          tz = a[2] - d[2],
          ex = cam.x - q[0],
          ey = cam.y - q[1],
          ez = cam.z - q[2];
        let nx = ty * ez - tz * ey,
          ny = tz * ex - tx * ez,
          nz = tx * ey - ty * ex;
        const l = Math.hypot(nx, ny, nz) || 1,
          u = j >= n ? 1 : j / (n - 1),
          w = (r.w * (1 - u * 0.85)) / l;
        for (const s of [-1, 1]) {
          const k = (i * NR + j) * 2 + (s > 0 ? 1 : 0);
          P[k * 3] = q[0] + nx * w * s;
          P[k * 3 + 1] = q[1] + ny * w * s;
          P[k * 3 + 2] = q[2] + nz * w * s;
          C[k * 4] = r.c[0];
          C[k * 4 + 1] = r.c[1];
          C[k * 4 + 2] = r.c[2];
          C[k * 4 + 3] = (1 - u) ** 1.3 * 0.85;
        }
      }
      i++;
    }
    this.geo.setDrawRange(0, i * (NR - 1) * 6);
    if (i) this.p.needsUpdate = this.c.needsUpdate = true;
  }
}
// ------------------------------------------------------------------ grandes formes de lumière. 0 onde au sol, 1 colonne, 2 dôme, 3 spirale au sol
export class Formes {
  constructor(scene, n) {
    const g = [
      new THREE.CircleGeometry(1, 64).rotateX(-Math.PI / 2),
      new THREE.CylinderGeometry(1, 1, 1, 40, 1, true).translate(0, 0.5, 0),
      new THREE.SphereGeometry(1, 40, 24),
    ];
    g[3] = g[0];
    this.g = g;
    this.i = 0;
    this.L = Array.from({ length: n }, () => {
      const m = new THREE.Mesh(
        g[0],
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          polygonOffset: true,
          polygonOffsetFactor: -5,
          uniforms: { c: { value: new THREE.Vector3() }, u: { value: 0 }, k: { value: 0 }, h: { value: 1 } },
          vertexShader:
            'varying vec3 p,n,v;varying float z;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);z=length(m.xyz);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
          fragmentShader: `varying vec3 p,n,v;varying float z;uniform vec3 c;uniform float u,h;uniform int k;float hh(float x){return fract(sin(x*91.7)*4375.5);}void main(){float a=0.,f=1.-u;if(k==0){float r=length(p.xz),e=1.-(1.-u)*(1.-u)*(1.-u),g=atan(p.z,p.x),s=.55+.45*sin(g*23.+sin(g*7.)*3.);a=exp(-abs(r-e*.94)*(26.-14.*u))*1.2+smoothstep(e*.4,e,r)*step(r,e)*.35*s;a*=f*(1.-smoothstep(.95,1.,r));}else if(k==1){float g=atan(p.z,p.x),s=hh(floor(g*9.)),y=p.y;a=(1.-y)*(1.-y)*(.35+.65*smoothstep(.3,1.,fract(y*1.5-u*(1.5+s*2.)+s)))*pow(abs(dot(normalize(n),normalize(v))),1.2)*sin(min(1.,u*5.)*1.5708)*f*.55;}else if(k==2){float q=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);a=(q*1.2+.05)*f;a+=.35*f*smoothstep(.93,1.,sin(p.y*26.-u*20.)*.5+.5)*q;}else{float r=length(p.xz)+1e-3,g=atan(p.z,p.x),w=abs(fract((log(r)/.306-g+u*9.)/6.28318)-.5)*2.;a=smoothstep(.80,1.,w)*(.5+.8*w)*step(r,u*2.2)*(1.-smoothstep(.85,1.,r))*f*1.6;}a*=smoothstep(.4,k==1||k==2?5.:2.5,z);gl_FragColor=vec4(c,clamp(a,0.,1.));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`,
        }),
      );
      m.visible = false;
      m.renderOrder = 6;
      m.frustumCulled = false;
      scene.add(m);
      return m;
    });
  }
  met(k, x, y, z, r, c, vie, o = {}) {
    const m = this.L[(this.i = (this.i + 1) % this.L.length)],
      u = m.material.uniforms;
    m.geometry = this.g[k];
    u.k.value = k;
    u.c.value.set(...lin(c)).multiplyScalar((o.i || 2.6) * 0.55);
    m.position.set(x, y + (k === 0 || k === 3 ? 0.07 : 0), z);
    m.userData = { t: 0, vie, r, k, h: o.h || r, suit: o.suit };
    m.visible = true;
  }
  pas(dt) {
    for (const m of this.L) {
      if (!m.visible) continue;
      const d = m.userData;
      d.t += dt;
      const u = d.t / d.vie;
      if (u >= 1) {
        m.visible = false;
        continue;
      }
      m.material.uniforms.u.value = u;
      if (d.suit) m.position.set(d.suit.x, d.suit.y + (d.k === 0 || d.k === 3 ? 0.07 : 0), d.suit.z);
      const e = 1 - (1 - u) ** 3;
      if (d.k === 1) m.scale.set(d.r * (1 - u * 0.6), d.h * Math.min(1, u * 4), d.r * (1 - u * 0.6));
      else if (d.k === 2) m.scale.setScalar(d.r * (0.06 + 0.94 * e));
      else m.scale.set(d.r, 1, d.r);
    }
  }
}
