// La chambre : lumière précalculée dans Blender, ombres des robots calculées à la volée, et bascule vers les territoires.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { K, AMPOULE, SALLE } from './arene.js';
import { PERSOS, ORDRE } from './robots/index.js';
/** numéro du territoire de chaque robot dans les programmes graphiques (0 : aucun) */
export const NTER = Object.fromEntries(ORDRE.map((k, i) => [k, i + 1]));
export const U = {
  t: { value: 0 },
  lm: { value: null },
  amp: { value: new THREE.Vector3(...AMPOULE) },
  omb: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, -99, 0, 0)) },
  lum: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, 1)) },
  lumC: { value: Array.from({ length: 4 }, () => new THREE.Vector3()) },
  tk: { value: 0 },
  tc: { value: new THREE.Vector3() },
  tr: { value: 0 },
  tz: { value: 13.5 },
  ta: { value: 0 },
  eclat: { value: 1 },
  te: { value: 0 },
  tnuit: { value: 0 },
};
// outils communs aux décors des territoires ; tr_ : trait fin
const OUTILS = /* glsl */ `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 hsv(float h){return clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.);}
float tr_(float d,float w){float a=fwidth(d)+1e-4;return 1.-smoothstep(w,w+a*1.5,abs(d));}`;
/** décor du territoire k : le lointain (ciel) et les surfaces (dom), écrits dans le fichier du robot. Un petit programme par territoire. */
const tersPour = (k) => {
  const T = PERSOS[ORDRE[k - 1]]?.ter;
  return `${OUTILS}
${T?.glsl || ''}
vec3 ciel(int k,vec3 d,float t){${T?.ciel || 'return vec3(0.);'}}
vec3 dom(int k,vec3 P,vec3 N,vec3 V,float t,float occ){
vec2 p=abs(N.y)>.6?P.xz:abs(N.x)>.6?P.zy:P.xy;float d=length(P.xz);
${T?.dom || 'return vec3(0.);'}}`;
};
/** matériau à variantes : m.pour(k) rend (et garde) la version du territoire k */
const variantes = (o, p, frag) => {
  const v = {};
  o.userData.pour = (k) =>
    (v[k] ??= new THREE.ShaderMaterial({ ...p, fragmentShader: '#define tk ' + k + '\n' + frag(tersPour(k)) }));
  o.material = o.userData.pour(0);
};
const VS = /* glsl */ `attribute vec2 uv1;varying vec2 vU,vL;varying vec3 vN,vP;uniform vec2 rep;void main(){vU=uv*rep;vL=uv1;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS = (
  T,
) => /* glsl */ `precision highp float;varying vec2 vU,vL;varying vec3 vN,vP;uniform sampler2D map,lm;uniform vec3 col,amp,tc;uniform float t,gloss,emi,tr,ta,tz,eclat,te,relief,opac;uniform int genre;uniform vec4 omb[6],lum[4];uniform vec3 lumC[4];
${T}
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 N0=N;vec3 V=normalize(cameraPosition-vP);
 float dT=distance(vP,tc),front=tk>0?tr-dT+(vn(vP.xz*1.4+vP.y)-.5)*1.6:-1.;
 #ifdef COQUE
 if(front>0.)discard;
 #endif
 vec3 a=col;
 #ifdef MAP
 a*=texture2D(map,vU).rgb;
 #endif
 vec3 L=texture2D(lm,vL).rgb*2.4;vec3 B=amp-vP;float bl=length(B);vec3 b=B/bl;
 #ifdef RELIEF
 {float e=dot(a,vec3(.33)),fp=max(length(fwidth(vU))*420.-.6,0.);vec3 dx=dFdx(vP),dy=dFdy(vP);vec3 g=(cross(dy,N)*dFdx(e)+cross(N,dx)*dFdy(e))/max(dot(cross(dx,dy),N),1e-6)*(1.-smoothstep(3.,16.,distance(cameraPosition,vP)))/(1.+fp*fp);vec3 N2=normalize(N-clamp(g*relief,-.35,.35));L*=clamp(1.+(dot(N2,b)-dot(N,b))*1.1,.4,1.7);N=normalize(mix(N,N2,.5));}
 #endif
 float sh=1.,ao=1.;
 for(int i=0;i<6;i++){if(omb[i].w<=0.)continue;
  #ifdef BEAU
  for(int j=0;j<2;j++){vec3 c=omb[i].xyz+vec3(0,j==0?.48:1.2,0)*omb[i].w-vP;
  #else
  for(int j=0;j<1;j++){vec3 c=omb[i].xyz+vec3(0,.8,0)*omb[i].w-vP;
  #endif
   float R=.42*omb[i].w,l2=dot(c,c);if(l2>400.)continue;float tt=dot(c,b);if(tt>0.&&tt<bl){float q=length(c-b*tt),pn=.03+tt*.055;sh*=mix(1.,smoothstep(R*.75-pn,R+pn*1.6,q),.9);}ao*=1.-clamp(max(dot(N,c)/sqrt(l2),0.)*R*R/l2*1.1,0.,.65);}}
 L*=mix(1.,.36,(1.-sh)*step(0.,dot(N,b)))*ao;
 vec3 c=a*L;vec3 H=normalize(b+V);float F=pow(1.-max(dot(N,V),0.),5.);c+=gloss*L*(pow(max(dot(N,H),0.),mix(18.,180.,gloss))*(1.2+F*6.)*sh+F*.35);
 for(int i=0;i<4;i++){if(lum[i].w<=0.)continue;vec3 q=lum[i].xyz-vP;float d2=dot(q,q);vec3 l=lumC[i]*max(dot(N,q)/sqrt(d2)*.7+.3,0.)/(1.+d2/(lum[i].w*lum[i].w));c+=a*l/(1.+max(l.r,max(l.g,l.b))*.55);}
 if(genre==1){float w=fract(vP.z*.12+t*.12);c+=hsv(w)*emi;}else if(genre==2)c=hsv(.78+.12*sin(t*.7+vP.y*.8))*emi;else if(genre==3)c=a*emi;
 c*=eclat;
 #if tk>0
 if(front>0.){float occ=clamp(dot(L,vec3(.6)),0.,1.);vec3 q=vP-vec3(tc.x,0,tc.z);vec3 D=dom(tk,q,N0,V,t,occ);float bord=abs(length(q.xz)-tz);D+=te*vec3(.9)*(1.-smoothstep(.03,.12,bord))*step(.5,N.y);c=mix(c,D,smoothstep(0.,.5,front));}
 c+=ta*exp(-abs(front)*3.)*vec3(1.2);
 #endif
 gl_FragColor=vec4(c,opac);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
const CONF = {
  mur: { coque: 1, gloss: 0.03 },
  plafond: { coque: 1, gloss: 0.16 },
  papier: { map: 'papier', coque: 1, gloss: 0.05, relief: 0.5 },
  pvc: { gloss: 0.3 },
  volet: { gloss: 0.1, coque: 1 },
  rideau: { map: 'rideau', coque: 1 },
  sol: { map: 'sol', gloss: 0.55 },
  tapis: { map: 'tapis', relief: 0.9 },
  petit: { map: 'petit', relief: 1.2 },
  couette: { map: 'couette', relief: 1.2 },
  uni: { map: 'uni', relief: 1.6 },
  oreiller: { map: 'oreiller', relief: 0.4 },
  ardoise: { map: 'ardoise', gloss: 0.12, rep: 1.2 },
  blanc: { gloss: 0.22 },
  noir: { gloss: 0.35 },
  cuir: { map: 'cuir', rep: 5, gloss: 0.32, relief: 0.5 },
  maille: { map: 'maille', rep: 12, gloss: 0.08, relief: 0.3 },
  couture: { gloss: 0.1 },
  dechire: { gloss: 0.02 },
  or: { gloss: 0.7 },
  creme: { gloss: 0.3 },
  cadranvert: { gloss: 0.85 },
  nuit: { gloss: 0.85 },
  scotch: { gloss: 0.6 },
  gemme: { gloss: 1 },
  lueur: { genre: 3, emi: 3.2 },
  metal: { gloss: 0.6 },
  alu: { gloss: 0.6 },
  doudoune: { gloss: 0.16 },
  sac: { gloss: 0.08 },
  sombre: { gloss: 0.3 },
  bleu: { gloss: 0.4 },
  jaune: { gloss: 0.4 },
  vert: { gloss: 0.2 },
  eau: { gloss: 0.9, opac: 0.55 },
  ecran: { genre: 3, emi: 1.5, map: 'ecran' },
  touches: { genre: 1, emi: 0.55 },
  rgb: { genre: 2, emi: 3.4 },
  ampoule: { genre: 3, emi: 9 },
  coupe: { gloss: 0.15 },
  thevert: { gloss: 0.25 },
};
export async function chambre(q, avance = () => {}) {
  const base = import.meta.env.BASE_URL + 'a/',
    tl = new THREE.TextureLoader(),
    G = new THREE.Group();
  G.scale.setScalar(K);
  const tex = async (n, srgb = true) => {
    const t = await tl.loadAsync(base + n + '.webp');
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.flipY = false;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = q.aniso;
    avance();
    return t;
  };
  const noms = [
    ...new Set(
      Object.values(CONF)
        .map((c) => c.map)
        .filter((n) => n && n !== 'ecran'),
    ),
  ];
  const [gltf, lm, ...T] = await Promise.all([
    new GLTFLoader().loadAsync(base + 'chambre.glb'),
    tex(q.niv > 1 ? 'lumiere' : 'lumiere-p'),
    ...noms.map((n) => tex(n)),
  ]);
  lm.generateMipmaps = false;
  lm.minFilter = THREE.LinearFilter;
  lm.wrapS = lm.wrapT = THREE.ClampToEdgeWrapping;
  U.lm.value = lm;
  const M = Object.fromEntries(noms.map((n, i) => [n, T[i]]));
  const cv = document.createElement('canvas');
  cv.width = 768;
  cv.height = 432;
  const te = new THREE.CanvasTexture(cv);
  te.colorSpace = THREE.SRGBColorSpace;
  te.flipY = false;
  M.ecran = te;
  const mats = [];
  gltf.scene.updateMatrixWorld(true);
  for (const o of [...gltf.scene.children]) {
    if (!o.isMesh) continue;
    const n = o.name,
      c = CONF[n] || {},
      d = {};
    if (c.coque) d.COQUE = 1;
    if (c.map) d.MAP = 1;
    if (c.relief && q.niv > 0) d.RELIEF = 1;
    if (q.niv > 1) d.BEAU = 1;
    const col = c.map ? [1, 1, 1] : o.userData.c || [0.8, 0.8, 0.8];
    variantes(
      o,
      {
        vertexShader: VS,
        defines: d,
        transparent: !!c.opac,
        side: THREE.DoubleSide,
        uniforms: {
          ...U,
          map: { value: c.map ? M[c.map] : null },
          rep: { value: new THREE.Vector2(c.rep || 1, c.rep || 1) },
          col: { value: new THREE.Vector3(...col) },
          gloss: { value: c.gloss || 0 },
          emi: { value: c.emi || 0 },
          relief: { value: c.relief || 0 },
          genre: { value: c.genre || 0 },
          opac: { value: c.opac || 1 },
        },
      },
      FS,
    );
    mats.push(o.material);
    o.matrixAutoUpdate = false;
    o.updateMatrix();
    G.add(o);
  }
  // lointain des territoires : ciel et sol, visibles seulement là où les murs ont disparu
  const lointain = new THREE.Group();
  lointain.visible = false;
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 20));
  variantes(
    ciel,
    {
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: U,
      vertexShader:
        'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    },
    (T) =>
      `precision highp float;varying vec3 vD;uniform float t;${T}\nvoid main(){gl_FragColor=vec4(ciel(tk,normalize(vD),t),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`,
  );
  ciel.renderOrder = -5;
  const sol = new THREE.Mesh(new THREE.RingGeometry(0.1, 140, 64, 6).rotateX(-Math.PI / 2));
  variantes(
    sol,
    {
      uniforms: U,
      vertexShader:
        'varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    },
    (T) =>
      `precision highp float;varying vec3 vP;uniform float t;uniform vec3 tc;${T}\nvoid main(){if(abs(vP.x)<${(SALLE.x - 0.02).toFixed(2)}&&abs(vP.z)<${(SALLE.z - 0.02).toFixed(2)})discard;vec3 V=normalize(cameraPosition-vP);vec3 c=dom(tk,vP-vec3(tc.x,0,tc.z),vec3(0,1,0),V,t,.8);vec3 q=normalize(vP-cameraPosition);q.y=.01;c=mix(c,ciel(tk,normalize(q),t),smoothstep(30.,120.,distance(vP,cameraPosition)));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`,
  );
  sol.position.y = -0.05;
  lointain.add(ciel, sol);
  return {
    G,
    lointain,
    mats,
    pour: (k) => {
      for (const o of [...G.children, ...lointain.children]) if (o.userData.pour) o.material = o.userData.pour(k);
    },
    ecran: { cv, g: cv.getContext('2d'), te },
    ampoule: G.children.find((o) => o.name === 'ampoule'),
  };
}
