// Particules, tirs, marques, zones et décors des territoires.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TIRS, rng, courbe, posBallon, VBAL } from './sim.js';
import { D, drapeau, VENT, Debris, Rubans, Formes } from './formes.js';
import { matRobot } from './robots.js';
import { PERSOS } from './persos.js';
import { solSous, mi } from './arene.js';
const V = THREE.Vector3,
  R = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a)),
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
    const eclat = new THREE.OctahedronGeometry(0.13).scale(0.6, 0.6, 2.6),
      carreau = fusion([
        G.c(0.022, 0.8, 6).rotateX(Math.PI / 2),
        new THREE.ConeGeometry(0.06, 0.2, 6).rotateX(-Math.PI / 2).translate(0, 0, -0.48),
        ...[0, 1, 2].map((i) => G.b(0.012, 0.11, 0.2, 0, 0.06, 0.33).rotateZ(i * 2.094)),
      ]),
      poing = fusion([
        G.b(0.42, 0.38, 0.42),
        G.b(0.46, 0.14, 0.12, 0, 0, -0.22),
        G.c(0.1, 0.7, 10)
          .rotateX(Math.PI / 2)
          .translate(0, 0, 0.5),
      ]);
    const cr = [];
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24 - 0.5) * 2.7;
      cr.push([Math.sin(a) * 1.05, -Math.cos(a) * 0.8 + 0.4, 0.02 + 0.17 * Math.cos((a / 2.7) * Math.PI)]);
    }
    const cv = [],
      ci = [];
    cr.forEach(([x, z, w], i) => {
      cv.push(x, 0, z - w, x, 0.015, z, x, 0, z + w * 0.55);
      if (i) {
        const k = i * 3;
        ci.push(k - 3, k, k - 2, k - 2, k, k + 1, k - 2, k + 1, k - 1, k - 1, k + 1, k + 2);
      }
    });
    const croiss = new THREE.BufferGeometry();
    croiss.setAttribute('position', new THREE.Float32BufferAttribute(cv, 3));
    croiss.setIndex(ci);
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
    this.I = {
      eclat: im(eclat, E('#35f0a4', 2.4), 80),
      carreau: im(carreau, M('#b9c3cc')),
      entaille: im(croiss, dbl('#ff5a66', 3.2)),
      glacon: im(
        new THREE.OctahedronGeometry(0.12).scale(0.55, 0.55, 3.4),
        new THREE.MeshStandardMaterial({
          color: '#bfefff',
          metalness: 0.1,
          roughness: 0.05,
          emissive: '#3fa9c9',
          emissiveIntensity: 0.9,
        }),
        60,
      ),
      arc: im(new THREE.OctahedronGeometry(0.07).scale(0.6, 0.6, 9), E('#fff27a', 3.2), 60),
      bille: im(
        new THREE.IcosahedronGeometry(0.19, 3),
        new THREE.MeshStandardMaterial({
          color: '#ff5f9e',
          metalness: 0.05,
          roughness: 0.22,
          emissive: '#7a1240',
          emissiveIntensity: 0.7,
        }),
        60,
      ),
      rivet: im(new THREE.CapsuleGeometry(0.07, 0.16, 3, 8).rotateX(Math.PI / 2), E('#b98aff', 2.2)),
      poing: im(poing, M('#d9780f', 0.5, 0.4)),
      pole: im(new THREE.IcosahedronGeometry(0.2, 2), E('#ffffff', 2)),
      zenith: im(
        new THREE.IcosahedronGeometry(1.25, 4),
        new THREE.ShaderMaterial({
          transparent: true,
          uniforms: { t: { value: 0 } },
          vertexShader:
            'varying vec3 n,v,o;void main(){o=position;n=normalize(normalMatrix*mat3(instanceMatrix)*normal);vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
          fragmentShader:
            'varying vec3 n,v,o;uniform float t;void main(){float f=1.-abs(dot(n,v));float w=sin(o.x*7.+t*13.)*sin(o.y*8.-t*11.)*sin(o.z*7.+t*9.);vec3 c=mix(vec3(.01,.06,.045),vec3(.2,2.6,1.5),pow(f,1.6)+smoothstep(.25,.6,w)*.8);c+=vec3(1.6,1.,.3)*pow(f,5.);gl_FragColor=vec4(c,.93);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
        }),
        6,
      ),
    };
    const lisse = (k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k) }),
      mini = new THREE.BoxGeometry(1, 1, 1);
    this.sg = E('#d6ff7a', 1.5);
    this.co = new THREE.MeshStandardMaterial({
      color: '#ff3672',
      metalness: 0.15,
      roughness: 0.12,
      emissive: '#ff1f5c',
      emissiveIntensity: 1.1,
    });
    const nu = (n) => {
      const g = D[n].clone();
      g.deleteAttribute('color');
      g.deleteAttribute('aM');
      return g;
    };
    for (let i = 0; i < 8; i++) this.I['symbole' + i] = im(nu('signe' + i).scale(0.44, 0.44, 0.44), this.sg, 20);
    this.I.pixel = im(new THREE.BoxGeometry(0.17, 0.17, 0.26), lisse(2.4), 90);
    this.I.voiture = im(D.voiture.clone().translate(0, -0.5, 0), matRobot(), 6);
    this.I.coeur = im(nu('coeur').scale(0.25, 0.25, 0.25), this.co, 60);
    // débris en 3D, traînées, grandes formes
    const db = {
      coeur: [nu('coeur'), this.co],
      moitieD: [nu('moitieD'), this.co],
      moitieG: [nu('moitieG'), this.co],
      cube: [mini, lisse(1.7)],
      bloc: [D.bloc, matRobot()],
      tole: [new THREE.TetrahedronGeometry(1).scale(1, 0.35, 0.8), M('#8f969a', 0.9, 0.35)],
    };
    for (let i = 0; i < 8; i++) db['signe' + i] = [nu('signe' + i), lisse(1.5)];
    this.deb = new Debris(scene, db, q.niv > 1 ? 70 : 30, q.dens);
    this.rub = new Rubans(scene, q.niv > 0 ? 56 : 16);
    this.frm = new Formes(scene, q.niv > 0 ? 18 : 9);
    this.blo = im(D.bloc, matRobot(), 60);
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
    // boucliers, piles
    this.bou = im(
      fusion([
        ...[-2, -1, 0, 1, 2].flatMap((i) => [
          G.b(0.9, 2.3, 0.1, i * 0.95, 1.25, 0),
          G.c(0.17, 0.14, 14)
            .rotateX(Math.PI / 2)
            .translate(i * 0.95, 1.4, -0.07),
          G.b(0.94, 0.08, 0.14, i * 0.95, 2.38, 0),
          G.b(0.94, 0.08, 0.14, i * 0.95, 0.14, 0),
        ]),
      ]),
      M('#3f74bd', 0.75, 0.32),
      8,
    );
    this.pil = im(fusion([G.c(0.26, 0.74, 16), G.c(0.1, 0.12, 12).translate(0, 0.43, 0)]), M('#e9e4d4', 0.4, 0.4), 6);
    this.pilb = im(
      fusion([G.c(0.268, 0.14, 16).translate(0, 0.12, 0), G.c(0.268, 0.14, 16).translate(0, -0.12, 0)]),
      E('#3dff8f', 1.8),
      6,
    );
    this.gd = {
      disque: new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2),
      plan: new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      presse: fusion([
        G.c(1, 1.1, 40).translate(0, 0.55, 0),
        G.c(0.86, 0.3, 40).translate(0, 1.25, 0),
        G.c(0.42, 16, 24).translate(0, 9.3, 0),
        ...[0, 1, 2, 3, 4, 5].map((i) =>
          G.c(0.09, 0.3, 8).translate(Math.cos(i * 1.047) * 0.68, 1.45, Math.sin(i * 1.047) * 0.68),
        ),
      ]),
      aiguille: fusion([
        new THREE.ConeGeometry(0.16, 2.4, 4).rotateX(Math.PI).translate(0, 1.2, 0),
        new THREE.ConeGeometry(0.16, 0.8, 4).translate(0, 2.8, 0),
      ]),
    };
    this.gd.barre = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    this.mBar = new THREE.MeshStandardMaterial({
      color: '#7fae2a',
      metalness: 0.2,
      roughness: 0.3,
      emissive: '#a6ee2c',
      emissiveIntensity: 0.75,
    });
    this.mCourbe = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      uniforms: { u: { value: 0 }, a: { value: 1 }, t: { value: 0 } },
      vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 q;uniform float u,a,t;void main(){float w=abs(q.y),k=step(q.x,u)*((1.-smoothstep(.10,.16,w))*1.+(1.-smoothstep(.95,1.,w))*(.10+.12*step(.5,fract(q.x*40.-t*2.)))+smoothstep(.90,.94,w)*(1.-smoothstep(.97,1.,w))*.5)+exp(-abs(q.x-u)*60.)*(1.-w)*1.2+(1.-smoothstep(.02,.06,w))*.25*step(.5,fract(q.x*30.));vec3 c=mix(vec3(1.3,2.6,.35),vec3(2.4,2.5,2.2),1.-smoothstep(.05,.2,w));gl_FragColor=vec4(c,clamp(k*a,0.,1.));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    });
    this.mPresse = M('#5b5751', 0.9, 0.38);
    this.mAig = E('#4dffb8', 2.6);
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
    this.F = {
      cercle: 'k=smoothstep(.93,.96,r)*(1.-smoothstep(.98,1.,r))+step(r,u)*.22+smoothstep(u-.06,u,r)*step(r,u)*.6;',
      bande: 'vec2 q=abs(p)*2.;k=.10+.5*step(.94,q.x)+.30*step(.5,fract((w.x+w.z)*.9-t*1.5))*u;',
      coupe: 'k=(1.-smoothstep(.9,1.,r))*(.10+.5*smoothstep(.94,1.,fract(w.x*.6+w.z*.35)))*(.25+u);',
      hors: 'k=smoothstep(.1222,.125,r)*(1.-smoothstep(.42,.55,r))*(.05+.30*u*step(.55,fract((w.x-w.z)*.45+t*1.4)))+(1.-smoothstep(.0,.004,abs(r-.1222)))*.9;',
      hors2:
        'k=smoothstep(.1049,.1074,r)*(1.-smoothstep(.42,.55,r))*(.05+.32*u*step(.55,fract(r*9.-t*.9)))+(1.-smoothstep(.0,.005,abs(r-.1074)))*.9+step(r,.1049)*.14;',
      vague: 'k=step(r,1.)*(exp(-abs(r-u)*34.)*1.1+exp(-abs(r-u+.05)*60.)*.4)*step(.001,u);',
      givre:
        'float f=fract(sin(dot(floor(w.xz*5.),vec2(12.98,78.2)))*43758.5);k=(1.-smoothstep(.96,1.,r))*(.02+u*.13*step(f,u*.8)+.25*smoothstep(.93,.97,r));',
    };
    this.deco = {};
    this.decoG = new THREE.Group();
    scene.add(this.decoG);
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
    const T = e.type,
      ent = T === 'entaille',
      c = {
        eclat: '#35f0a4',
        carreau: '#cfe4ff',
        entaille: '#ff5a66',
        rivet: '#b98aff',
        poing: '#ffb347',
        pole: '#c9a6ff',
        zenith: '#35f0a4',
        glacon: '#9ff2ff',
        arc: '#fff27a',
        bille: '#ff7fb6',
        symbole: '#b9f73e',
        pixel: '#38e1ff',
        voiture: '#ff7a2a',
        coeur: '#ff4f86',
      }[T];
    if (T === 'symbole')
      this.lance(() => 'signe' + (R(8) | 0), e.x, e.y, e.z, 2, 3, { p: { s: 0.13, vie: 0.5, c: '#d6ff7a' } });
    if (T === 'pixel')
      this.lance('cube', e.x, e.y, e.z, 4, 4, {
        p: (i) => ({ s: R(0.04, 0.09), vie: 0.45, c: i % 2 ? '#ff7a2a' : '#38e1ff' }),
      });
    if (T === 'coeur') {
      this.lance('coeur', e.x, e.y, e.z, 3, 2.6, { p: { s: 0.07, vie: 0.6, g: 3, wx: 0, wz: 0 } });
      this.anneau(e.x, e.y, e.z, 0.7, c, 0.22, 2);
    }
    if (T === 'glacon')
      for (let i = 0; i < 6 * this.q.dens; i++)
        this.nor.met(e.x, e.y, e.z, R(-3, 3) + (e.nx || 0) * 2, R(1, 4), R(-3, 3) + (e.nz || 0) * 2, {
          k: 4,
          r: R(0.03, 0.08),
          vie: 0.5,
          c: [0.6, 0.9, 1],
          a: 0.9,
          g: 12,
        });
    if (T === 'arc')
      for (let i = 0; i < 3; i++)
        this.eclair(
          [e.x, e.y, e.z],
          [e.x + R(-0.9, 0.9), e.y + R(-0.5, 0.9), e.z + R(-0.9, 0.9)],
          [2.6, 2.4, 0.9],
          0.018,
          0.1,
          0,
        );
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
      if (T !== 'pole') this.marque(e.x, e.y, e.z, e.nx, e.ny, e.nz, ent ? 0.8 : 0.16, ent ? 1 : 0, e.roul || 0, t);
    }
  }
  tirs(S, dt, t) {
    const o = this.tmp,
      N = {},
      TR = {
        eclat: [[0.1, 1.7, 1], 0.055],
        carreau: [[0.5, 0.7, 1.1], 0.03],
        entaille: [[2, 0.3, 0.4], 0.34],
        rivet: [[1, 0.4, 2], 0.055],
        poing: [[1.8, 0.8, 0.2], 0.22],
        glacon: [[0.5, 1.5, 2], 0.06],
        bille: [[2, 0.5, 1], 0.12],
        symbole: [[0.9, 2, 0.2], 0.09],
        voiture: [[2.6, 0.9, 0.2], 0.42],
        coeur: [[2.2, 0.3, 0.7], 0.12],
        pole: [[1, 0.5, 1.6], 0.1],
        zenith: [[0.2, 2, 1.2], 0.8],
      };
    for (const k in this.I) N[k] = 0;
    for (const b of S.tirs) {
      const ty = b.type === 'symbole' ? 'symbole' + (b.n % 8) : b.type,
        I = this.I[ty];
      if (!I || N[ty] >= I.instanceMatrix.count) continue;
      let X = b.x,
        Y = b.y,
        Z = b.z;
      if (b.type === 'symbole') {
        const a = (TIRS.symbole.vie - b.vie) * 34 + b.n * 3,
          l = Math.hypot(b.vx, b.vz) || 1,
          w = Math.sin(a) * 0.26 * Math.min(1, (TIRS.symbole.vie - b.vie) * 12);
        X -= (b.vz / l) * w;
        Z += (b.vx / l) * w;
      }
      o.position.set(X, Y, Z);
      o.lookAt(X - b.vx, Y - b.vy, Z - b.vz);
      const tr = TR[b.type];
      if (tr && dt > 0)
        this.rub.suit(b, X, Y, Z, b.type === 'pole' ? (b.c ? [2.2, 0.3, 0.3] : [0.2, 0.6, 2.4]) : tr[0], tr[1]);
      if (b.type === 'pixel') o.rotateZ(b.n + t * 9);
      if (b.type === 'coeur') o.scale.setScalar(1 + 0.16 * Math.sin(t * 22 + b.n));
      else o.scale.setScalar(1);
      if (b.roul) o.rotateZ(b.roul);
      if (b.type === 'poing' || b.type === 'zenith') o.rotateZ(t * 6);
      o.updateMatrix();
      o.scale.setScalar(1);
      I.setMatrixAt(N[ty], o.matrix);
      if (b.type === 'pixel') {
        I.setColorAt(N.pixel, new THREE.Color(b.n % 3 ? '#38e1ff' : '#ff7a2a'));
        I.instanceColor.needsUpdate = true;
      }
      if (b.type === 'voiture') {
        const s = Math.hypot(b.vx, b.vy, b.vz) || 1;
        this.flash(X, Y, Z, 4, '#ff7a2a', 1.4, 0.06);
        for (let i = 0; i < 3 * this.q.dens; i++)
          this.add.met(
            X - (b.vx / s) * 1.4 + R(-0.25, 0.25),
            Y + R(-0.1, 0.15),
            Z - (b.vz / s) * 1.4 + R(-0.25, 0.25),
            -b.vx * 0.2,
            R(-1, 1),
            -b.vz * 0.2,
            { k: 1, r: 0.09, vie: 0.2, c: i % 2 ? [2.8, 1, 0.2] : [0.4, 1.6, 2.6] },
          );
        if (Math.random() < 0.4)
          this.fumee(X - (b.vx / s) * 1.6, Y, Z - (b.vz / s) * 1.6, 1, [0.5, 0.5, 0.55], 0.7, 0.5, 0.7, 0.28);
      }
      if (b.type === 'pole') {
        I.setColorAt(N.pole, new THREE.Color(b.c ? '#ff3b3b' : '#2a6bff'));
        I.instanceColor.needsUpdate = true;
      }
      N[ty]++;
      const cc = {
        eclat: [0.1, 1.9, 1.1],
        carreau: [0.6, 0.8, 1.1],
        entaille: [2.2, 0.3, 0.4],
        rivet: [1.1, 0.5, 2.2],
        poing: [1.8, 0.8, 0.2],
        glacon: [0.6, 1.7, 2.1],
        arc: [2.6, 2.4, 0.8],
        bille: [2, 0.6, 1.1],
        symbole: [0.9, 2.2, 0.3],
        pixel: b.n % 3 ? [0.3, 1.6, 2.4] : [2.4, 0.9, 0.2],
        voiture: [2.4, 0.9, 0.2],
        coeur: [2.4, 0.3, 0.8],
        pole: b.c ? [2.4, 0.3, 0.3] : [0.2, 0.6, 2.6],
        zenith: [0.2, 2.4, 1.4],
      }[b.type];
      if (b.type === 'zenith') {
        this.flash(b.x, b.y, b.z, 5, '#35f0a4', 2.4, 0.06);
        for (let i = 0; i < 3 * this.q.dens; i++) {
          const a = R(6.28),
            r = R(1.4, 2.4);
          this.add.met(
            b.x + Math.cos(a) * r,
            b.y + R(-1.4, 1.4),
            b.z + Math.sin(a) * r,
            -Math.cos(a) * 8,
            R(-2, 2),
            -Math.sin(a) * 8,
            { k: 1, r: 0.03, vie: 0.25, c: cc },
          );
        }
      } else if (b.type !== 'voiture' && (this.q.dens > 0.3 || Math.random() < 0.5))
        this.add.met(
          b.x - b.vx * dt * 0.5,
          b.y - b.vy * dt * 0.5,
          b.z - b.vz * dt * 0.5,
          b.vx * 0.25,
          b.vy * 0.25,
          b.vz * 0.25,
          { k: 1, r: b.type === 'entaille' ? 0.06 : 0.03, vie: 0.13, c: cc, a: 0.7, f: 0 },
        );
    }
    for (const k in this.I) {
      this.I[k].count = N[k];
      if (N[k]) this.I[k].instanceMatrix.needsUpdate = true;
    }
    this.I.zenith.material.uniforms.t.value = t;
    let n = 0,
      nb = 0;
    for (const m of S.murs)
      if (m.bl)
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 3; j++) {
            if (nb > 58) break;
            const u = Math.max(0, Math.min(1, (m.t - j * 0.06 - i * 0.015) * 8)),
              f = Math.min(1, (m.life - m.t) * 5),
              e = u < 1 ? u * (1.6 - 0.6 * u) : 1,
              l = i - 1.5;
            o.position.set(m.cx + l * m.c, m.y0 + 0.42 + j * 0.835 + (1 - u) * 1.2, m.cz - l * m.s);
            o.rotation.set(0, Math.atan2(m.s, m.c), 0);
            o.scale.set(1.02 * e * f, 0.86 * e * f, 0.66 * e * f);
            o.updateMatrix();
            this.blo.setMatrixAt(nb, o.matrix);
            this.blo.setColorAt(nb++, new THREE.Color(m.hp < 40 ? '#ff8a6a' : (i + j) % 2 ? '#8fc4ff' : '#ffb27a'));
          }
    o.scale.setScalar(1);
    this.blo.count = nb;
    if (nb) {
      this.blo.instanceMatrix.needsUpdate = true;
      this.blo.instanceColor.needsUpdate = true;
    }
    for (const m of S.murs) {
      if (n > 7) break;
      if (m.bl) continue;
      const h = Math.min(1, m.t * 5) * Math.min(1, (m.life - m.t) * 4);
      o.position.set(m.cx, m.y0 - (1 - h) * 2.5, m.cz);
      o.rotation.set(0, Math.atan2(m.s, m.c), 0);
      o.updateMatrix();
      this.bou.setMatrixAt(n++, o.matrix);
    }
    this.bou.count = n;
    this.bou.instanceMatrix.needsUpdate = true;
    o.rotation.set(0, 0, 0);
    n = 0;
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
    for (const q of S.poles) {
      const s = q.sur != null && S.J.get(q.sur),
        x = s ? s.x : q.x,
        y = s ? s.y + mi(s) : q.y,
        z = s ? s.z : q.z;
      if (Math.random() < 0.6) this.lueur(x, y, z, 0.45, q.c ? '#ff3b3b' : '#2a6bff', 0.1, 2);
      if (Math.random() < 0.4) {
        const a = R(6.28);
        this.add.met(x + Math.cos(a), y + R(-0.6, 0.6), z + Math.sin(a), -Math.cos(a) * 4, 0, -Math.sin(a) * 4, {
          k: 1,
          r: 0.02,
          vie: 0.2,
          c: q.c ? [2.4, 0.3, 0.3] : [0.3, 0.7, 2.6],
        });
      }
    }
  }
  zones(S, dt, t) {
    this.zr = S.zones.find((z) => z.y0 === 'royaume' && z.t < z.life);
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
      let g = this.Z.get(z);
      const o = S.J.get(z.id),
        c = o ? PERSOS[o.kind].e : '#fff',
        tel = z.tel || 0.01;
      if (!g) {
        g = new THREE.Group();
        this.Z.set(z, g);
        this.s.add(g);
        g.position.set(z.x, z.y, z.z);
        const add = (geo, m, sx, sy, sz, y = 0.06) => {
          const q = new THREE.Mesh(geo, m);
          q.scale.set(sx, sy, sz);
          q.position.y = y;
          g.add(q);
          return q;
        };
        if (z.y0 === 'fige' || z.y0 === 'blizzard') g.d = add(this.gd.disque, this.sol(c, this.F.givre), z.r, 1, z.r);
        if (z.y0 === 'expo') {
          g.d = add(this.gd.disque, this.sol(c, this.F.cercle), z.r, 1, z.r);
          const B = (g.b = new THREE.InstancedMesh(this.gd.barre, this.mBar, 40));
          B.frustumCulled = false;
          g.add(B);
        }
        if (z.y0 === 'coeur') {
          const h = solSous(z.x, z.z, z.y + 0.3)[0] - z.y + 0.06;
          g.d = add(this.gd.disque, this.sol(c, this.F.cercle), z.r, 1, z.r, h);
          g.c = add(D.coeur, matRobot(), 1, 1, 1, 0.9);
        }
        if (z.y0 === 'courbe') {
          const L = courbe(z),
            P = [],
            U = [],
            I = [];
          L.forEach(([x, y], i) => {
            const a = L[Math.max(0, i - 1)],
              b = L[Math.min(L.length - 1, i + 1)],
              dx = b[0] - a[0],
              dz = b[1] - a[1],
              l = Math.hypot(dx, dz) || 1,
              h = solSous(x, y, z.y + 1.4)[0] - z.y + 0.09;
            for (const s of [-1, 1]) {
              P.push(x - (dz / l) * 1.25 * s - z.x, h, y + (dx / l) * 1.25 * s - z.z);
              U.push(i / (L.length - 1), s);
            }
            if (i) {
              const k = i * 2;
              I.push(k - 2, k - 1, k, k, k - 1, k + 1);
            }
          });
          const G2 = new THREE.BufferGeometry();
          G2.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
          G2.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
          G2.setIndex(I);
          g.d = new THREE.Mesh(G2, this.mCourbe.clone());
          g.d.frustumCulled = false;
          g.jete = G2;
          g.add(g.d);
        }
        if (z.y0 === 'ballon') {
          g.d = add(this.gd.plan, this.sol(z.v ? '#ff7a2a' : '#38e1ff', this.F.bande), 32, 1, z.r * 2);
          g.d.rotation.y = -z.a;
          g.m = add(z.v ? D.voiture : D.ballon, matRobot(), 1, 1, 1, 0);
          g.m.scale.setScalar(z.v ? 1.75 : z.r * 0.95);
          g.m.visible = false;
          g.rotation.order = 'YXZ';
        }
        if (z.y0 === 'royaume') {
          g.d = add(this.gd.disque, this.sol('#ff4f86', this.F.hors2), 27, 1, 27);
          this.colonne(z.x, z.y, z.z, z.r, 9, z.c ? '#7dffb0' : '#c8ffd8', z.tel + 0.3, { i: 1.3 });
        }
        if (z.y0 === 'vague') {
          g.d = add(this.gd.disque, this.sol('#ff5f9e', this.F.vague), z.r, 1, z.r);
        }
        if (z.y0 === 'cage') {
          g.d = add(this.gd.disque, this.sol('#ffd23a', this.F.hors), 27, 1, 27);
        }
        if (z.y0 === 'foudre') {
          const h = solSous(z.x, z.z, z.y + 0.3)[0] - z.y + 0.06;
          g.d = add(this.gd.disque, this.sol(c, this.F.cercle), z.r, 1, z.r, h);
        }
        if (z.y0 === 'tremplin') {
          const m = (c, r = 0.35) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.7, roughness: r }),
            sp = [];
          for (let i = 0; i < 70; i++) {
            const a = i * 0.5;
            sp.push(new THREE.Vector3(Math.cos(a) * 0.34, i * 0.0052 + 0.05, Math.sin(a) * 0.34));
          }
          add(G.c(0.62, 0.06, 28), m('#2a2024'), 1, 1, 1, 0.03);
          add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 160, 0.032, 6), m('#d6d2d4', 0.2), 1, 1, 1, 0);
          g.h = add(
            fusion([G.c(0.7, 0.08, 32), G.c(0.5, 0.03, 32).translate(0, 0.05, 0)]),
            m('#d8437f', 0.4),
            1,
            1,
            1,
            0.46,
          );
          g.d = add(this.gd.disque, this.sol(c, this.F.cercle), 1.15, 1, 1.15);
        }
        if (z.y0 === 'volee' || z.y0 === 'presse') g.d = add(this.gd.disque, this.sol(c, this.F.cercle), z.r, 1, z.r);
        if (z.y0 === 'presse') {
          g.p = add(this.gd.presse, this.mPresse, z.r * 0.96, 1, z.r * 0.96, 16);
        }
        if (z.y0 === 'bande')
          g.d = add(this.gd.plan, this.sol('#ffb45c', this.F.bande), z.a ? 27 : z.r * 2, 1, z.a ? z.r * 2 : 27);
        if (z.y0 === 'coupe') {
          g.d = add(this.gd.disque, this.sol(z.bas ? '#ff3a45' : '#ffffff', this.F.coupe), z.r, 1, z.r, 0);
        }
        if (z.y0 === 'coup') g.p = add(this.gd.aiguille, this.mAig, 1, 1, 1, 8);
        if (z.y0 === 'bascule') {
          g.d = add(this.gd.disque, this.sol('#b47bff', this.F.cercle), z.r, 1, z.r);
        }
      }
      const u = Math.min(1, z.t / tel),
        ap = z.t - tel,
        fin = Math.max(0, (z.life - z.t) / (z.life - tel));
      if (g.d) {
        const m = g.d.material.uniforms;
        m.u.value = z.y0 === 'vague' ? (Math.max(0, ap) * 9) / z.r : z.y0 === 'tremplin' ? 0 : u;
        m.t.value = t;
        m.a.value = ap > 0 ? fin * 1.4 : 1;
      }
      if (g.b) {
        const o2 = this.tmp,
          e = Math.max(0, ap) / 0.38,
          H = Math.min(3.4, 0.1 * 2.4 ** Math.max(0, e));
        for (let i = 0; i < 40; i++) {
          const a = i * 2.39996,
            r = Math.sqrt((i + 0.5) / 40) * z.r * 0.95,
            k = (0.35 + 0.65 * (1 - r / z.r)) * H * (0.85 + 0.15 * Math.sin(t * 9 + i)) * Math.min(1, fin * 5) + 0.02;
          o2.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
          o2.rotation.set(0, a, 0);
          o2.scale.set(0.26, k * u, 0.26);
          o2.updateMatrix();
          g.b.setMatrixAt(i, o2.matrix);
        }
        o2.scale.setScalar(1);
        o2.rotation.set(0, 0, 0);
        g.b.instanceMatrix.needsUpdate = true;
        if (ap > 0) {
          this.flash(z.x, z.y + 1, z.z, 5, '#b9f73e', 0.4 * Math.min(4, 1.7 ** e), 0.06);
          if (Math.random() < 0.3 * this.q.dens * (1 + e))
            this.lance('signe' + (R(8) | 0), z.x, z.y + 0.3, z.z, 1, 1, {
              etale: z.r,
              haut: 5,
              p: { s: 0.22, vie: 0.8, g: 2, c: '#d6ff7a' },
            });
        }
      }
      if (g.c) {
        const e = Math.min(1, u * 1.5),
          b = 1 + 0.12 * Math.abs(Math.sin(t * 13)) * u;
        g.c.visible = ap < 0;
        g.c.scale.setScalar((1 - (1 - e) ** 3) * 1.45 * b + 0.001);
        g.c.rotation.y = z.t * 2.4;
        g.c.position.y = 0.7 + Math.sin(e * 1.57) * 0.5 + (u > 0.8 ? (Math.random() - 0.5) * 0.14 : 0);
        this.flash(z.x, z.y + 1, z.z, 5, '#ff4f86', u, 0.06);
        if (Math.random() < 0.5) {
          const a = R(6.28);
          this.add.met(
            z.x + Math.cos(a) * z.r,
            z.y + R(0, 2),
            z.z + Math.sin(a) * z.r,
            -Math.cos(a) * 9,
            0,
            -Math.sin(a) * 9,
            { k: 1, r: 0.03, vie: 0.26, c: [2.4, 0.4, 0.9] },
          );
        }
      }
      if (g.m) {
        const [x, y] = posBallon(z),
          s = ap > 0 && z.t < z.life;
        g.m.visible = s;
        g.m.position.set(x - z.x, z.v ? 0.05 : z.r * 0.95, y - z.z);
        if (z.v) g.m.rotation.set(0, -z.a - Math.PI / 2, 0);
        else {
          g.m.rotation.order = 'YXZ';
          g.m.rotation.set(0, -z.a + Math.PI / 2, 0);
          g.m.rotateX((ap * VBAL) / z.r);
        }
        if (s) {
          const c1 = z.v ? [2.8, 1, 0.2] : [0.3, 1.6, 2.6];
          this.flash(x, z.y + 1.4, y, 6, z.v ? '#ff7a2a' : '#38e1ff', 1.6, 0.06);
          for (let i = 0; i < 5 * this.q.dens; i++)
            this.add.met(
              x - Math.cos(z.a) * 1.8 + R(-0.7, 0.7),
              z.y + R(0.2, 2.4),
              y - Math.sin(z.a) * 1.8 + R(-0.7, 0.7),
              Math.cos(z.a) * 12,
              0,
              Math.sin(z.a) * 12,
              { k: 1, r: 0.07, vie: 0.28, c: c1 },
            );
        }
      }
      if (z.y0 === 'courbe' && z.t < tel) {
        const L = courbe(z),
          q = L[Math.min(L.length - 1, (u * L.length) | 0)];
        if (q) {
          this.lueur(q[0], z.y + 0.3, q[1], 0.7, '#d6ff7a', 0.1, 3);
          this.gerbe(q[0], z.y + 0.2, q[1], 2, [0.7, 1, 0.2], 5, { ny: 0.7 });
        }
      }
      if (z.y0 === 'tremplin' && g.d) g.d.material.uniforms.a.value = 0.35 + 0.2 * Math.sin(t * 4);
      if (z.y0 === 'blizzard') {
        for (let i = 0; i < 6 * this.q.dens; i++) {
          const a = R(6.28),
            r = Math.sqrt(R()) * z.r;
          this.add.met(
            z.x + Math.cos(a) * r,
            z.y + R(0.1, 2.8),
            z.z + Math.sin(a) * r,
            -Math.sin(a) * 9,
            R(-1, 1),
            Math.cos(a) * 9,
            { k: 1, r: 0.018, vie: 0.3, c: [1.1, 1.9, 2.2], f: 0 },
          );
        }
        if (Math.random() < 0.5 * this.q.dens)
          this.fumee(
            z.x + R(-2.5, 2.5),
            z.y + R(0.3, 1.6),
            z.z + R(-2.5, 2.5),
            1,
            [0.75, 0.88, 0.95],
            1.6,
            0.8,
            1,
            0.22,
          );
      }
      if (z.y0 === 'foudre' && z.t < tel && Math.random() < 0.6)
        this.eclair(
          [z.x + R(-z.r, z.r), z.y + 5, z.z + R(-z.r, z.r)],
          [z.x + R(-1, 1), z.y + 0.1, z.z + R(-1, 1)],
          [1, 0.9, 0.35],
          0.012,
          0.08,
          0,
        );
      if (z.y0 === 'vague' && ap > 0 && ap * 9 < z.r)
        for (let i = 0; i < 6 * this.q.dens; i++) {
          const a = R(6.28),
            r = ap * 9;
          this.add.met(
            z.x + Math.cos(a) * r,
            z.y + 0.15,
            z.z + Math.sin(a) * r,
            Math.cos(a) * 5,
            R(2, 6),
            Math.sin(a) * 5,
            { k: 1, r: 0.03, vie: 0.22, c: [2.4, 0.7, 1.4], g: 14 },
          );
        }
      if (z.y0 === 'puits') {
        for (let i = 0; i < 5 * this.q.dens; i++) {
          const a = R(6.28),
            b = R(-1.2, 1.2),
            r = R(2, z.r);
          this.add.met(
            z.x + Math.cos(a) * r,
            z.y + b * r * 0.5,
            z.z + Math.sin(a) * r,
            -Math.cos(a) * r * 3 - Math.sin(a) * 5,
            -b * r,
            -Math.sin(a) * r * 3 + Math.cos(a) * 5,
            { k: 1, r: 0.03, vie: 0.32, c: [0.1, 2, 1.3], f: 0 },
          );
        }
        this.lueur(z.x, z.y, z.z, 1.1 + Math.sin(t * 30) * 0.15, '#0f6a4c', 0.06, 2.5);
        this.nor.met(z.x, z.y, z.z, 0, 0, 0, { k: 0, r: 0.75, vie: 0.06, c: [0, 0.02, 0.015], a: 0.95 });
        this.flash(z.x, z.y, z.z, 4, '#35f0a4', 1.2, 0.06);
      }
      if (
        (z.y0 === 'volee' && z.t > tel - 0.3 && z.t < z.life - 0.1) ||
        (z.y0 === 'bande' && z.t > tel - 0.2 && z.t < tel + 0.25)
      ) {
        const n = z.y0 === 'volee' ? 1.6 : 5;
        for (let i = 0; i < n * (0.4 + this.q.dens); i++) {
          let x, zz;
          if (z.y0 === 'volee') {
            const a = R(6.28),
              r = Math.sqrt(R()) * z.r;
            x = z.x + Math.cos(a) * r;
            zz = z.z + Math.sin(a) * r;
          } else {
            const l = R(-13, 13),
              w = R(-z.r, z.r);
            x = z.x + (z.a ? l : w);
            zz = z.z + (z.a ? w : l);
          }
          this.add.met(x, z.y + 13, zz, 0, -62, 0, { k: 1, r: 0.05, vie: 0.2, c: [0.9, 1.3, 2], f: 0 });
          if (this.tm.length < 40)
            this.tm.push({
              t: 0.2,
              f: () => {
                this.gerbe(x, z.y + 0.1, zz, 2, [0.8, 0.9, 1], 4, { ny: 0.8 });
              },
            });
        }
      }
      if (z.y0 === 'grille') {
        const c1 = [2.6, 0.35, 0.4];
        if (z.t < tel) {
          if (Math.random() < 0.8) {
            const a = R(6.28);
            this.add.met(z.x + Math.cos(a) * z.r, z.y + R(-1, 1.5), z.z + Math.sin(a) * z.r, 0, 0, 0, {
              k: 0,
              r: 0.12,
              vie: 0.15,
              c: c1,
            });
          }
          if (!g.d) {
            g.d = new THREE.Mesh(this.gd.disque, this.sol(c, this.F.cercle));
            g.d.scale.set(z.r, 1, z.r);
            g.d.position.y = solSous(z.x, z.z, z.y + 0.3)[0] - z.y + 0.06;
            g.add(g.d);
          }
        }
      }
      if (g.p && z.y0 === 'presse')
        g.p.position.y = z.t < tel ? 15 - 15 * Math.max(0, (u - 0.82) / 0.18) ** 2 : Math.max(0, ap - 0.25) * 34;
      if (g.p && z.y0 === 'coup') {
        const q = S.J.get(z.c);
        if (q && z.t < tel) g.position.set(q.x, q.y, q.z);
        g.p.position.y = z.t < tel ? 7 - 6 * u * u * u : 0.4;
        g.p.visible = ap < 0.14;
        g.p.rotation.y = t * 8;
      }
      if (z.y0 === 'coupe') {
        const s = S.J.get(S.moi),
          h = s ? solSous(s.x, s.z, s.y)[0] : z.y;
        g.position.y = h + (z.bas ? 0.35 : 1.5);
      }
    }
  }
  zoneHit(z, S, t) {
    const x = z.x,
      y = z.y,
      w = z.z;
    if (z.y0 === 'coeur') {
      const s = 1.45;
      for (const [k, d] of [
        ['moitieD', 1],
        ['moitieG', -1],
      ]) {
        const a = z.t * 2.4;
        this.deb.met(k, x, y + 1.2, w, Math.cos(a) * 4 * d, 4, -Math.sin(a) * 4 * d, {
          s,
          vie: 1,
          ry: a,
          rx: 0,
          rz: 0,
          wx: 1,
          wy: 0,
          wz: -4 * d,
        });
      }
      this.lance('coeur', x, y + 1.2, w, 14, 9, { haut: 7, p: () => ({ s: R(0.08, 0.2), vie: R(0.6, 1.1) }) });
      this.dome(x, y + 0.8, w, z.r * 1.15, '#ff4f86', 0.45);
      this.onde(x, solSous(x, w, y + 0.3)[0], w, z.r * 1.5, '#ff4f86', 0.55);
      this.gerbe(x, y + 1, w, 40, [1, 0.25, 0.5], 13);
      this.flash(x, y + 1.2, w, 9, '#ff4f86', 4, 0.35);
    }
    if (z.y0 === 'expo') this.onde(x, y, w, z.r * 1.2, '#b9f73e', 0.5);
    if (z.y0 === 'courbe') {
      const L = courbe(z);
      L.forEach((q, i) => {
        if (i % 3) return;
        const h = solSous(q[0], q[1], y + 1.4)[0];
        this.add.met(q[0], h + 0.1, q[1], 0, R(9, 17), 0, { k: 1, r: 0.1, vie: 0.4, c: [1.3, 2.6, 0.4], g: 12 });
        if (i % 6 === 0)
          this.lance('signe' + (R(8) | 0), q[0], h + 0.3, q[1], 1, 2, {
            haut: 9,
            p: { s: R(0.3, 0.5), vie: 0.9, c: i % 12 ? '#ffffff' : '#c8ff4e' },
          });
      });
      const m = L[L.length >> 1];
      if (m) this.flash(m[0], y + 2, m[1], 18, '#b9f73e', 3, 0.35);
    }
    if (z.y0 === 'royaume') {
      this.bat = 1;
      for (let i = 0; i < 3; i++)
        this.onde(
          this.decoG.position.x,
          y,
          this.decoG.position.z,
          6 + i * 4.5,
          i % 2 ? '#e8b63c' : '#ff4f86',
          0.5 + i * 0.16,
          2,
        );
      this.dome(x, y, w, z.r * 1.1, z.c ? '#3dff94' : '#d8ffe4', 0.7);
      this.flash(x, y + 6, w, 22, '#ff4f86', 2.4, 0.35);
      this.lance('coeur', this.decoG.position.x, y + 0.4, this.decoG.position.z, 26, 3, {
        etale: 12,
        haut: 8,
        p: () => ({ s: R(0.12, 0.34), vie: R(0.8, 1.4), g: 4, wx: 0, wz: 0 }),
      });
    }
    if (z.y0 === 'grille') {
      const c = Math.cos(z.w || 0),
        s = Math.sin(z.w || 0);
      for (let i = -3; i <= 3; i++)
        for (let k = 0; k < 2; k++) {
          const u = i * 0.75,
            l = Math.sqrt(Math.max(0, z.r * z.r - u * u));
          for (let j = 0; j < 3; j++) {
            const e = (j - 1) * l * 0.66,
              px = k ? u : e,
              py = k ? e : u,
              lx = k ? 0 : 1;
            this.add.met(
              x + c * px,
              y + 0.7 + py,
              w - s * px,
              (lx ? c : 0.0) * 0.01 * 1,
              k ? 0.01 : 0,
              (lx ? -s : 0) * 0.01,
              { k: 4, r: l * 0.62, vie: 0.3 + R(0.1), c: [3.4, 0.5, 0.6], f: 0, q: 0 },
            );
          }
        }
      this.gerbe(x, y + 0.6, w, 30, [1, 0.3, 0.3], 10);
      this.flash(x, y + 1, w, 6, '#ff5560', 3);
      for (let i = 0; i < 5; i++)
        this.marque(x + R(-2, 2), solSous(x, w, y + 0.3)[0], w + R(-2, 2), 0, 1, 0, R(0.6, 1.2), 1, R(3), t);
    }
    if (z.y0 === 'foudre') {
      this.onde(x, solSous(x, w, y + 0.3)[0], w, z.r * 1.6, '#f4f04a', 0.45);
      this.colonne(x, y - 0.3, w, 1.1, 14, '#fff2a0', 0.35, { i: 3 });
      for (let i = 0; i < 3; i++)
        this.eclair(
          [x + R(-2, 2), y + 14, w + R(-2, 2)],
          [x + R(-0.4, 0.4), y, w + R(-0.4, 0.4)],
          [3.4, 3.1, 1.3],
          0.07,
          0.28,
        );
      this.flash(x, y + 1.5, w, 11, '#fff2a0', 4.5, 0.3);
      this.anneau(x, y + 0.2, w, z.r * 1.2, '#f4f04a', 0.3, 2.4);
      this.gerbe(x, y + 0.2, w, 34, [1, 0.9, 0.4], 12);
      const h = solSous(x, w, y + 0.3)[0];
      this.marque(x, h, w, 0, 1, 0, 1.5, 0, 0, t);
    }
    if (z.y0 === 'fige') {
      this.onde(x, y, w, z.r, '#9ff2ff', 0.6);
      this.flash(x, y + 3, w, 18, '#9ff2ff', 1.1, 0.3);
      for (let i = 0; i < 60 * this.q.dens; i++) {
        const a = R(6.28),
          r = Math.sqrt(R()) * z.r;
        this.add.met(x + Math.cos(a) * r, y + 0.1, w + Math.sin(a) * r, 0, R(6, 13), 0, {
          k: 1,
          r: 0.035,
          vie: 0.35,
          c: [1, 2.2, 2.6],
          g: 10,
        });
      }
    }
    if (z.y0 === 'cage') {
      for (let i = 0; i < 9; i++) {
        const a = R(6.28),
          r = R(4.6, 12);
        this.eclair(
          [x + Math.cos(a) * r, y + 14, w + Math.sin(a) * r],
          [x + Math.cos(a) * r, y + 0.1, w + Math.sin(a) * r],
          [3, 2.7, 1],
          0.05,
          0.25,
        );
      }
      this.flash(x, y + 5, w, 20, '#fff2a0', 2.6, 0.3);
    }
    if (z.y0 === 'presse') {
      this.onde(x, y, w, 5, '#ffb12e', 0.5);
      this.lance('tole', x, y + 0.3, w, 8, 7, { p: () => ({ s: R(0.08, 0.2) }) });
      this.anneau(x, y + 0.2, w, 4, '#ffb12e', 0.4, 2);
      this.fumee(x, y + 0.2, w, 14, [0.45, 0.4, 0.35], 1.2, 4, 1);
      this.gerbe(x, y + 0.2, w, 26, [1, 0.6, 0.2], 11, { ny: 0.3 });
      this.flash(x, y + 1, w, 7, '#ffb12e', 2.5);
    }
    if (z.y0 === 'coup') {
      const q = S.J.get(z.c);
      if (q) {
        this.gerbe(q.x, q.y + 1, q.z, 14, [0.2, 1, 0.65], 8);
        this.anneau(q.x, q.y + 0.1, q.z, 1.8, '#35f0a4', 0.3, 2.4);
      }
    }
    if (z.y0 === 'coupe') {
      this.flash(x, y + 2, w, 14, z.bas ? '#ff3a45' : '#ffffff', 1.4);
      for (let i = 0; i < 40 * this.q.dens; i++) {
        const a = R(6.28),
          r = R(z.r),
          h = z.bas ? 0.3 : 1.6;
        this.add.met(x + Math.cos(a) * r, y + h, w + Math.sin(a) * r, Math.cos(z.a) * 40, 0, Math.sin(z.a) * 40, {
          k: 1,
          r: 0.025,
          vie: 0.2,
          c: z.bas ? [3, 0.4, 0.4] : [2.5, 2.5, 2.5],
          f: 0,
        });
      }
    }
    if (z.y0 === 'bascule') {
      this.flash(x, y + 5, w, 20, '#b47bff', 3, 0.3);
      for (const p of S.J.values())
        if (!p.mort)
          for (let i = 0; i < 16 * this.q.dens; i++)
            this.add.met(p.x + R(-1, 1), p.y + R(2), p.z + R(-1, 1), 0, R(8, 20), 0, {
              k: 1,
              r: 0.03,
              vie: 0.4,
              c: i % 2 ? [2.4, 0.3, 0.3] : [0.3, 0.7, 2.6],
              f: 1,
            });
    }
  }
  decor(k, x, z, T) {
    // objets lointains du territoire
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
      if (k === 'karim') {
        const dents = [new THREE.TorusGeometry(5, 0.7, 6, 48), new THREE.TorusGeometry(1.4, 0.4, 6, 24)];
        for (let i = 0; i < 24; i++) dents.push(G.b(0.8, 1, 0.9, 0, 5.9, 0).rotateZ((i * Math.PI) / 12));
        for (let i = 0; i < 5; i++) dents.push(G.b(0.6, 3.4, 0.5, 0, 3.1, 0).rotateZ(i * 1.2566));
        g.a = mk(fusion(dents), M('#b8862f', 0.95, 0.28, '#1a1004'), 14, (o, i) => {
          cer(o, i, 14, 26, 58, 1 + r() * 16);
          o.lookAt(0, o.position.y, 0);
          o.scale.setScalar(0.6 + r() * 1.3);
        });
        mk(new THREE.OctahedronGeometry(1).scale(0.6, 2.4, 0.6), M('#0f8f5f', 0.3, 0.08, '#0a5a3a'), 34, (o, i) => {
          cer(o, i, 34, 20, 60, r() * 13);
          o.rotation.set(r() * 0.5, r() * 6, r() * 0.5);
          o.scale.setScalar(0.4 + r() * 1.3);
        });
      }
      if (k === 'sied') {
        const bou = fusion([
          G.b(1.5, 2.6, 0.14, 0, 1.4, 0),
          G.c(0.3, 0.3, 14)
            .rotateX(Math.PI / 2)
            .translate(0, 1.6, 0.1),
          G.c(0.05, 4.6, 6).translate(0.95, 2.3, -0.3),
          new THREE.ConeGeometry(0.13, 0.5, 6).translate(0.95, 4.8, -0.3),
        ]);
        for (const [c, s] of [
          ['#2f5f9f', 1],
          ['#8a2f2a', -1],
        ])
          mk(bou, M(c, 0.6, 0.45), 60, (o, i) => {
            o.position.set(((i % 30) - 14.5) * 1.8 + r() * 0.3, 0, s * (24 + ((i / 30) | 0) * 3 + r() * 0.4));
            if (s > 0) o.rotation.y = Math.PI;
          });
        mk(
          fusion([
            G.b(0.3, 0.3, 6, 0, 1.6, 0),
            G.b(5, 0.22, 0.22, 0, 1.9, -2.2),
            G.b(0.3, 2, 0.3, -0.8, 0.8, 1),
            G.b(0.3, 2, 0.3, 0.8, 0.8, 1),
            G.c(0.09, 6, 6)
              .rotateX(Math.PI / 2)
              .translate(0, 1.95, -0.6),
          ]),
          M('#4b3420', 0.1, 0.8),
          10,
          (o, i) => {
            o.position.set(((i % 5) - 2) * 11, 0, i < 5 ? 34 : -34);
            o.rotation.y = i < 5 ? 0 : Math.PI;
          },
        );
        const dr = fusion([G.c(0.07, 9, 6).translate(0, 4.5, 0), G.b(0.05, 2.2, 3.4, 0, 7.6, 1.7)]);
        mk(dr, M('#c9d3dc', 0.1, 0.8), 16, (o, i) => {
          o.position.set(((i % 8) - 3.5) * 7, 0, i < 8 ? 29 : -29);
          o.rotation.y = 1.2 + r() * 0.4;
        });
      }
      if (k === 'lame') {
        const l = fusion([
          new THREE.ConeGeometry(0.9, 9, 4).scale(1, 1, 0.16).translate(0, 4.5, 0),
          G.b(1.5, 0.3, 0.5, 0, -0.1, 0),
          G.c(0.16, 1.8, 8).translate(0, -1.1, 0),
        ]);
        g.a = mk(l, M('#e6e8ea', 1, 0.14), 46, (o, i) => {
          cer(o, i, 46, 19, 60, r() < 0.5 ? 1.2 : 6 + r() * 14);
          o.rotation.set(o.position.y < 2 ? 3.1 + r() * 0.4 : r() * 6, r() * 6, r() * 0.5);
          o.scale.setScalar(0.6 + r() * 1.2);
          if (o.position.y < 2) o.position.y = 7 * o.scale.y;
        });
      }
      if (k === 'pole') {
        for (const [c, e, s] of [
          ['#1c46b8', '#0c2a90', 1],
          ['#b81c1c', '#900c0c', -1],
        ])
          mk(fusion([G.b(4, 13, 4, 0, 6.5, 0), G.b(4.6, 1, 4.6, 0, 13, 0)]), M(c, 0.4, 0.3, e), 7, (o, i) => {
            const a = (s > 0 ? 0 : Math.PI) + (i - 3) * 0.42;
            o.position.set(Math.cos(a) * 32, 0, Math.sin(a) * 32);
            o.rotation.y = -a;
            o.scale.y = 0.6 + r() * 0.9;
          });
        g.a = mk(new THREE.IcosahedronGeometry(0.5, 0), M('#8a8794', 1, 0.3), 120, (o, i) => {
          cer(o, i, 120, 16, 50, r() * 22);
          o.rotation.set(r() * 6, r() * 6, 0);
          o.scale.setScalar(0.3 + r() * 1.8);
        });
      }
      if (k === 'piston') {
        g.p = mk(this.gd.presse, M('#4a4641', 0.9, 0.4), 30, (o, i) => {
          cer(o, i, 30, 21, 48);
          o.scale.setScalar(2 + r() * 2);
        });
        g.pp = [];
        const m = new THREE.Matrix4();
        for (let i = 0; i < 30; i++) {
          g.p.getMatrixAt(i, m);
          g.pp.push([m.elements[12], m.elements[14], m.elements[0], r() * 6]);
        }
        mk(G.b(5, 24, 5, 0, 12, 0), M('#2a2725', 0.85, 0.5), 18, (o, i) => cer(o, i, 18, 50, 62));
        mk(
          G.b(0.5, 24, 0.5, 0, 12, 0),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.9, 0.15) }),
          18,
          (o, i) => cer(o, i, 18, 44, 48),
        );
      }
      if (k === 'givre') {
        const cr = fusion(
          [0, 1, 2, 3, 4].map((i) => {
            const h = 5 + ((i * 37) % 5) * 1.7,
              a = i * 1.257;
            return new THREE.CylinderGeometry(0.0, 0.75, h, 6)
              .translate(0, h / 2, 0)
              .rotateZ(i ? 0.42 : 0)
              .rotateY(a);
          }),
        );
        mk(cr, M('#bfe9f7', 0.15, 0.07, '#123c4e'), 40, (o, i) => {
          cer(o, i, 40, 18, 58);
          o.rotation.y = r() * 6;
          o.scale.setScalar(0.5 + r() * 1.5);
        });
        g.a = mk(new THREE.OctahedronGeometry(0.5).scale(1, 1.8, 1), M('#e6faff', 0.2, 0.05, '#1f5a70'), 90, (o, i) => {
          cer(o, i, 90, 16, 50, 2 + r() * 20);
          o.rotation.set(r() * 6, r() * 6, 0);
          o.scale.setScalar(0.2 + r() * 0.9);
        });
      }
      if (k === 'bobine') {
        const to = [
          G.c(2.2, 0.7, 24).translate(0, 0.35, 0),
          G.c(0.75, 9, 20).translate(0, 5, 0),
          new THREE.TorusGeometry(2.1, 0.62, 12, 36).rotateX(Math.PI / 2).translate(0, 9.8, 0),
          new THREE.SphereGeometry(0.7, 20, 14).translate(0, 10.6, 0),
        ];
        for (let i = 0; i < 16; i++)
          to.push(new THREE.TorusGeometry(0.84, 0.07, 6, 24).rotateX(Math.PI / 2).translate(0, 1.2 + i * 0.5, 0));
        mk(fusion(to), M('#a8612c', 0.95, 0.28), 16, (o, i) => {
          cer(o, i, 16, 20, 46);
          o.scale.setScalar(0.7 + r() * 0.8);
        });
        g.tours = [];
        const m = new THREE.Matrix4(),
          I = g.children[0];
        for (let i = 0; i < 16; i++) {
          I.getMatrixAt(i, m);
          g.tours.push([m.elements[12], 9.8 * m.elements[5], m.elements[14]]);
        }
        mk(G.b(0.16, 0.16, 34, 0, 0, 0), M('#24262e', 0.8, 0.5), 14, (o, i) => {
          cer(o, i, 14, 24, 50, 12 + r() * 9);
          o.rotation.y = r() * 6;
        });
      }
      if (k === 'ressort') {
        const pts = [];
        for (let i = 0; i <= 150; i++) {
          const a = i * 0.42;
          pts.push(new THREE.Vector3(Math.cos(a) * 1.3, i * 0.06, Math.sin(a) * 1.3));
        }
        g.r = mk(
          fusion([
            new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 420, 0.17, 7),
            G.c(1.7, 0.4, 28).translate(0, 9.1, 0),
            G.c(1.7, 0.3, 28).translate(0, 0.1, 0),
          ]),
          M('#e8dfe3', 0.9, 0.2),
          22,
          (o, i) => {
            cer(o, i, 22, 19, 50);
            o.scale.setScalar(0.6 + r() * 1.1);
          },
        );
        g.rr = [];
        const m = new THREE.Matrix4();
        for (let i = 0; i < 22; i++) {
          g.r.getMatrixAt(i, m);
          g.rr.push([m.elements[12], m.elements[14], m.elements[0], r() * 6]);
        }
        mk(new THREE.SphereGeometry(1, 28, 20), M('#e8508c', 0.05, 0.2, '#3a0a1c'), 40, (o, i) => {
          cer(o, i, 40, 18, 58, r() * 15);
          o.scale.setScalar(0.5 + r() * 1.6);
        });
      }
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
      if (k === 'dylan') {
        const S = [];
        for (let j = 0; j < 8; j++) {
          const I = mk(D['signe' + j], mr, 9, (o, i) => {
            cer(o, i * 8 + j, 72, 17, 48, 2 + r() * 19);
            o.lookAt(0, o.position.y * 0.8, 0);
            o.scale.setScalar(0.9 + r() * r() * 5);
          });
          for (let i = 0; i < 9; i++) col(I, i, ['#d6ff7a', '#ffffff', '#7fd8ff', '#ffb066'][(i + j) % 4]);
          S.push([I, liste(I, 9)]);
        }
        mk(D.fiole, mr, 9, (o, i) => {
          cer(o, i, 9, 19, 34);
          o.scale.setScalar(1.6 + r() * 2);
        });
        const at = mk(D.atome, mr, 8, (o, i) => {
            cer(o, i, 8, 22, 44, 5 + r() * 13);
            o.scale.setScalar(0.8 + r() * 1.3);
          }),
          la = liste(at, 8),
          he = mk(D.helice, mr, 6, (o, i) => {
            cer(o, i, 6, 26, 46, -0.5);
            o.scale.setScalar(1.5 + r() * 1.4);
          }),
          lh = liste(he, 6);
        mk(D.equerre, mr, 5, (o, i) => {
          cer(o, i, 5, 28, 50, r() * 5);
          o.lookAt(0, o.position.y, 0);
          o.rotateZ(r() * 0.8 - 0.2);
          o.scale.setScalar(1.6 + r());
        });
        mk(D.compas, mr, 5, (o, i) => {
          cer(o, i, 5, 24, 46);
          o.rotation.y = r() * 6;
          o.scale.setScalar(1.6 + r() * 1.4);
        });
        g.anim = (t) => {
          for (const [I, L] of S)
            anime(I, L, (o, q) => {
              o.position.y += Math.sin(t * q.v + q.h) * 0.9;
              o.rotateY(Math.sin(t * 0.6 * q.v + q.h) * 0.35);
            });
          anime(at, la, (o, q) => {
            o.rotation.set(t * 0.5 * q.v, t * 0.8 * q.v + q.h, 0);
          });
          anime(he, lh, (o, q) => {
            o.rotation.y = t * 0.5 + q.h;
          });
        };
      }
      if (k === 'vatsan') {
        mk(D.but, mr, 2, (o, i) => {
          o.position.set(0, 0, i ? 30 : -30);
          o.rotation.y = i ? Math.PI : 0;
          o.rotation.y += Math.PI;
          o.scale.setScalar(1.7);
        });
        const vo = mk(D.voiture, mr, 12, (o, i) => cer(o, i, 12, 20, 30)),
          lv = liste(vo, 12),
          ba = mk(D.ballon, mr, 7, (o, i) => {
            cer(o, i, 7, 21, 44, 6 + r() * 12);
            o.scale.setScalar(1.6 + r() * 2.4);
          }),
          lb = liste(ba, 7),
          ma = mk(D.manette, mr, 9, (o, i) => {
            cer(o, i, 9, 22, 44, 6 + r() * 14);
            o.lookAt(0, o.position.y * 0.7, 0);
            o.rotateY(Math.PI);
            o.scale.setScalar(1 + r() * 1.6);
          }),
          lm = liste(ma, 9);
        mk(D.coffre, mr, 8, (o, i) => {
          cer(o, i, 8, 17.5, 26);
          o.lookAt(0, o.position.y, 0);
          o.rotateY(Math.PI);
          o.scale.setScalar(1.1 + r() * 0.7);
        });
        const T0 = [];
        for (let a = 0; a < 16; a++) {
          const an = (a / 16) * 6.283 + 0.2,
            d = 25 + r() * 18,
            h = 2 + ((r() * 6) | 0);
          for (let y = 0; y < h; y++) T0.push([Math.cos(an) * d, y * 1.92 + 0.96, Math.sin(an) * d, an]);
          if (r() < 0.6)
            T0.push([Math.cos(an) * d - Math.sin(an) * 1.92, 0.96, Math.sin(an) * d + Math.cos(an) * 1.92, an]);
        }
        const B = mk(D.bloc, mr, T0.length, (o, i) => {
          o.position.set(...T0[i]);
          o.rotation.y = -T0[i][3];
          o.scale.setScalar(2);
        });
        T0.forEach((q, i) => col(B, i, ['#8fc4ff', '#ffb27a', '#d9a8ff'][((q[3] * 5 + i) % 3) | 0]));
        mk(D.coupe, mr, 4, (o, i) => {
          const a = i * 1.571 + 0.785;
          o.position.set(Math.cos(a) * 34, 1.5, Math.sin(a) * 34);
          o.scale.setScalar(2.6);
        });
        g.anim = (t) => {
          anime(vo, lv, (o, q, i) => {
            const d = 19 + (i % 4) * 3.4,
              a = q.h + t * (i % 2 ? 1 : -1) * (9 / d) * (0.8 + q.v * 0.5);
            o.position.set(Math.cos(a) * d, i % 3 ? 0 : 4 + Math.sin(t + q.h) * 2.5, Math.sin(a) * d);
            o.rotation.set(0, i % 2 ? -a + Math.PI : -a, i % 3 ? 0 : Math.sin(t * 1.4 + q.h) * 0.6);
            o.scale.setScalar(1.7);
          });
          anime(ba, lb, (o, q) => {
            o.position.y = Math.max(q.s, q.p.y * Math.abs(Math.sin(t * 0.8 * q.v + q.h)) + q.s);
            o.rotation.set(t * q.v, t * 0.6, 0);
          });
          anime(ma, lm, (o, q) => {
            o.position.y += Math.sin(t * q.v + q.h) * 1.1;
            o.rotateZ(Math.sin(t * 0.9 * q.v + q.h) * 0.3);
          });
        };
      }
      if (k === 'lucas') {
        const cc = mk(D.couronne, mr, 1, (o) => {
            o.position.set(0, 18.5, 0);
            o.scale.setScalar(5.4);
          }),
          lc = liste(cc, 1),
          cg = mk(D.couronne, mr, 2, (o, i) => {
            o.position.set(0, 25, i ? 56 : -56);
            o.rotation.x = i ? -0.16 : 0.16;
            o.scale.setScalar(19);
          }),
          lg = liste(cg, 2),
          gc = mk(D.coeur, mr, 1, (o) => {
            o.position.set(0, 14, 0);
            o.scale.setScalar(3.4);
          }),
          lq = liste(gc, 1),
          co = mk(D.coeur, mr, 46, (o, i) => {
            cer(o, i, 46, 17, 54, 1.5 + r() * 20);
            o.scale.setScalar(0.35 + r() * r() * 2.6);
          }),
          lo = liste(co, 46);
        for (let i = 0; i < 46; i++) col(co, i, i % 4 ? '#ffffff' : '#ffcf7a');
        mk(
          fusion([
            G.c(1.1, 0.5, 28).translate(0, 0.25, 0),
            G.c(0.8, 9, 28).translate(0, 4.9, 0),
            G.c(1.05, 0.6, 28).translate(0, 9.6, 0),
            ...Array.from({ length: 12 }, (_, i) =>
              G.c(0.08, 8.6, 6).translate(Math.cos(i * 0.5236) * 0.8, 4.9, Math.sin(i * 0.5236) * 0.8),
            ),
          ]),
          M('#efe2cf', 0.1, 0.3, '#1a0a0c'),
          18,
          (o, i) => {
            const a = (i / 18) * 6.283;
            o.position.set(Math.cos(a) * 24, 0, Math.sin(a) * 24);
            o.scale.setScalar(1.1);
          },
        );
        // grands drapeaux au loin, puis une ronde de drapeaux entre les colonnes
        for (const [n, s] of [
          ['algerie', -1],
          ['pakistan', 1],
        ]) {
          const d = drapeau(n, 11, 21);
          d.position.set(s * 38, 0, -8);
          d.rotation.y = s > 0 ? -1.2 : 0.35;
          if (s > 0) d.position.z = 8;
          g.add(d);
        }
        for (let i = 0; i < 12; i++) {
          const a = ((i + 0.5) / 12) * 6.283,
            d = drapeau(i % 2 ? 'algerie' : 'pakistan', 2.6, 6.6);
          d.position.set(Math.cos(a) * 21, 0, Math.sin(a) * 21);
          d.rotation.y = -a + Math.PI / 2;
          g.add(d);
        }
        g.mats = ['algerie', 'pakistan'].map((n) => {
          const d = drapeau(n, 2.1, 4.9);
          g.add(d);
          return d;
        });
        g.anim = (t) => {
          const b = (this.bat = Math.max(0, (this.bat || 0) - 0.035)),
            p = 1 + 0.05 * Math.sin(t * 5.2) + b * 0.4;
          anime(cc, lc, (o) => {
            o.rotation.y = t * 0.25;
            o.position.y += Math.sin(t * 0.8) * 0.4;
          });
          anime(cg, lg, (o) => {
            o.rotation.y = t * 0.08;
          });
          anime(gc, lq, (o) => {
            o.rotation.y = -t * 0.5;
            o.scale.setScalar(3.4 * p);
          });
          anime(co, lo, (o, q) => {
            o.position.y += Math.sin(t * q.v + q.h) * 1.2;
            o.rotation.y = t * 0.5 * q.v + q.h;
            o.scale.setScalar(q.s * (1 + 0.1 * Math.abs(Math.sin(t * 2.6 + q.h)) + b * 0.3));
          });
        };
      }
      this.deco[k] = g;
    }
    const g = this.deco[k];
    if (g.mats && T?.m)
      g.mats.forEach((d, i) => {
        d.position.set(T.m[i * 2] - x, T.m[4 + i], T.m[i * 2 + 1] - z);
        d.rotation.y = i * 1.3;
      });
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
    if (g && g.mats) {
      const z = this.zr;
      g.mats.forEach((d, i) => {
        d.toile.uniforms.l.value = z ? (z.c === i ? 1.7 : 0.32) : 1;
      });
    }
    if (g) {
      if (g.anim) {
        if (this.q.niv > 0 || (this.pa = !this.pa)) g.anim(t);
      } else if (g.pp) {
        const m = new THREE.Matrix4();
        g.pp.forEach(([x, z, s, p], i) => {
          const h = Math.max(0, Math.sin(t * 1.6 + p)) ** 0.4 * 9;
          m.makeScale(s, s, s).setPosition(x, h, z);
          g.p.setMatrixAt(i, m);
        });
        g.p.instanceMatrix.needsUpdate = true;
      } else if (g.rr) {
        const m = new THREE.Matrix4();
        g.rr.forEach(([x, z, s, p], i) => {
          m.makeScale(s, s * (0.72 + 0.38 * Math.sin(t * 2.6 + p)), s).setPosition(x, 0, z);
          g.r.setMatrixAt(i, m);
        });
        g.r.instanceMatrix.needsUpdate = true;
      } else if (g.tours && Math.random() < dt * 7) {
        const a = g.tours[R(16) | 0],
          b = g.tours[R(16) | 0],
          o = this.decoG.position;
        if (a !== b && Math.hypot(a[0] - b[0], a[2] - b[2]) < 30)
          this.eclair([a[0] + o.x, a[1], a[2] + o.z], [b[0] + o.x, b[1], b[2] + o.z], [2.4, 2.2, 1], 0.09, 0.22);
      } else if (g.a && this.q.niv > 0) g.a.rotation.y = t * 0.02;
    }
  }
}
