// La chambre : lumière précalculée dans Blender, ombres des robots calculées à la volée, et bascule vers les territoires.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { K, AMPOULE, SALLE } from './arene.js';
export const NTER = { karim: 1, sied: 2, lame: 3, pole: 4, piston: 5, givre: 6, bobine: 7, ressort: 8 };
export const U = { t: { value: 0 }, lm: { value: null }, amp: { value: new THREE.Vector3(...AMPOULE) }, omb: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, -99, 0, 0)) }, lum: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, 1)) }, lumC: { value: Array.from({ length: 4 }, () => new THREE.Vector3()) }, tk: { value: 0 }, tc: { value: new THREE.Vector3() }, tr: { value: 0 }, tz: { value: 13.5 }, ta: { value: 0 }, eclat: { value: 1 }, te: { value: 0 }, tnuit: { value: 0 } };
export const BRUIT = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 hsv(float h){return clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.);}`;
// décor des territoires : couleur d'une surface (dom) et du lointain (ciel)
export const TERS = BRUIT + /* glsl */`
float tr_(float d,float w){float a=fwidth(d)+1e-4;return 1.-smoothstep(w,w+a*1.5,abs(d));}
float khatam(vec2 p){vec2 q=abs(fract(p)-.5);float a=max(q.x,q.y)-.27,b=(q.x+q.y)*.7071-.27;float s=min(a,b);float l=tr_(s,.008);l=max(l,tr_(max(a,b)+.045,.005)*.7);if(s>0.){l=max(l,tr_(q.x-q.y,.006)*step(.28,max(q.x,q.y)));l=max(l,tr_(.5-max(q.x,q.y),.004)*.5);}return l;}
float dipole(vec2 p,float s){vec2 a=p-vec2(s,0),b=p+vec2(s,0);return atan(a.y,a.x)-atan(b.y,b.x);}
vec3 ciel(int k,vec3 d,float t){
  if(k==1){vec3 c=mix(vec3(.004,.022,.018),vec3(.0,.10,.075),pow(1.-abs(d.y),5.));float st=h21(floor(d.xz/(abs(d.y)+.3)*70.));c+=step(.996,st)*vec3(.6,1,.85)*.5*(.6+.4*sin(t*2.+st*900.));
    if(d.y>.02){vec2 p=d.xz/d.y;float r=length(p),a=atan(p.x,-p.y);c+=(tr_(r-1.5,.02)+tr_(r-1.66,.008)+tr_(r-.5,.008))*vec3(.95,.66,.22)*1.6;float n=fract(a/6.28318*12.+.5)-.5;float m=fract(a/6.28318*60.+.5)-.5;c+=(1.-smoothstep(.02,.03,abs(n)*r*.52))*step(1.2,r)*step(r,1.44)*vec3(.3,1.8,1.1);c+=(1.-smoothstep(.004,.01,abs(m)*r*.105))*step(1.36,r)*step(r,1.44)*vec3(.8,.6,.3);
      for(int i=0;i<2;i++){float an=i==0?-t*.9:-t*.075;vec2 q=mat2(cos(an),-sin(an),sin(an),cos(an))*p;float L=i==0?1.3:.85;c+=(1.-smoothstep(.0,.012,abs(q.x)-(i==0?.012:.026)*(1.-q.y/L*.7)))*step(-.12,q.y)*step(q.y,L)*vec3(.5,2.2,1.4);}
      c+=khatam(p*1.1)*vec3(.0,.35,.22)*smoothstep(1.7,2.4,r)*exp(-r*.28);}
    return c;}
  if(k==2){float y=max(d.y,0.);vec3 c=mix(vec3(.95,.42,.14),vec3(.12,.17,.32),pow(y,.42));vec2 p=d.xz/(y+.12);float f=fbm(p*.9+vec2(t*.03,0));c=mix(c,vec3(.10,.08,.11),smoothstep(.42,.75,f)*.75*smoothstep(0.,.08,y));c+=vec3(1.2,.5,.12)*pow(max(dot(d,normalize(vec3(.4,.05,-1))),0.),24.);float hl=.03+.045*fbm(vec2(atan(d.x,d.z)*5.,2.));c=mix(vec3(.05,.035,.04),c,smoothstep(hl,hl+.006,d.y));return c;}
  if(k==3){vec3 c=mix(vec3(.80,.78,.74),vec3(.93,.92,.90),smoothstep(-.1,.8,d.y));for(int i=0;i<7;i++){float a=h21(vec2(i,3))*6.28,o=h21(vec2(i,9))*.9-.2;float l=dot(d,normalize(vec3(cos(a),1.4*sin(a*2.3),sin(a))))-o;c=mix(c,i%3==0?vec3(.75,.02,.05):vec3(.03),(1.-smoothstep(.0,.004+.004*sin(t+float(i)),abs(l)))*.9);if(i%3==0)c*=l>0.?1.:.93;}return c;}
  if(k==4){vec3 c=vec3(.018,.010,.040);vec2 p=vec2(atan(d.x,-d.z),d.y*1.6-.25);float f=dipole(p,1.);float l=pow(.5+.5*cos(f*14.+t*.7),10.);vec3 q=mix(vec3(1.1,.12,.16),vec3(.10,.30,1.3),smoothstep(-1.,1.,-p.x));c+=l*q*.5*exp(-abs(p.y)*.7);c+=q*.05/(.03+min(dot(p-vec2(1,0),p-vec2(1,0)),dot(p+vec2(1,0),p+vec2(1,0))));c+=step(.997,h21(floor(d.xy*90.)))*.4;return c;}
  if(k==6){float y=abs(d.y);vec3 c=mix(vec3(.24,.42,.55),vec3(.012,.04,.11),pow(y,.45));vec2 p=d.xz/(y+.22);for(int i=0;i<3;i++){float f=float(i),w=p.y*.5+sin(p.x*.7+f*2.+t*.15)*.7+fbm(p*.6+f*3.)*1.2-f*.9;c+=exp(-abs(w)*5.)*mix(vec3(.05,.9,.7),vec3(.25,.35,1.),f*.5)*.45*smoothstep(.05,.4,d.y);}float hl=.05+.16*fbm(vec2(atan(d.x,d.z)*4.,5.))*(.6+.4*vn(vec2(atan(d.x,d.z)*26.,1.)));vec3 m=mix(vec3(.30,.46,.58),vec3(.85,.95,1.),step(.5,vn(vec2(atan(d.x,d.z)*40.,d.y*34.))));c=mix(m,c,smoothstep(hl,hl+.005,d.y));return c+step(.997,h21(floor(p*40.)))*step(.3,d.y)*.5;}
  if(k==7){vec2 p=d.xz/(abs(d.y)+.2);float f=fbm(p*.8+t*.06),g=fbm(p*2.1-t*.1);vec3 c=mix(vec3(.018,.020,.045),vec3(.13,.13,.20),f*g*2.2);c+=vec3(.55,.50,.22)*exp(-abs(d.y)*9.)*.35;float a=atan(d.x,d.z)*2.2;for(int i=0;i<3;i++){float s=floor(t*.55+float(i)*.37),q=fract(t*.55+float(i)*.37),x=h21(vec2(s,i))*13.8-6.9,w=a-x-(fbm(vec2(d.y*7.,s))-.5)*1.1;c+=vec3(2.4,2.2,1.)*exp(-abs(w)*(38.+d.y*40.))*exp(-q*7.)*smoothstep(0.,.05,d.y);c+=vec3(.5,.46,.3)*exp(-abs(a-x)*1.4)*exp(-q*5.)*f*.5;}return c;}
  if(k==8){float y=d.y;vec3 c=mix(vec3(.98,.62,.52),vec3(.42,.10,.34),smoothstep(-.1,.75,y));for(int i=0;i<6;i++){float f=float(i),a=f*1.047+.3;vec2 q=vec2(atan(sin(atan(d.x,d.z)-a),cos(atan(d.x,d.z)-a)),y);float r=length(q);float b=.18+f*.035+.025*sin(t*2.+f*1.7);c=mix(c,f<3.?vec3(1.,.90,.80):vec3(.92,.20,.45),(tr_(r-b,.011)+tr_(r-b*1.35,.008)+tr_(r-b*1.7,.005)));}return c;}
  vec3 c=mix(vec3(.10,.045,.012),vec3(.012,.012,.015),smoothstep(-.05,.5,d.y));vec2 p=d.xz/(abs(d.y)+.25);vec2 g=abs(fract(p*1.3)-.5);c+=smoothstep(.47,.49,max(g.x,g.y))*vec3(.10,.09,.08);c+=vec3(1.,.42,.08)*exp(-abs(d.y+.02)*16.)*.45*(.8+.2*sin(t*3.));c+=step(.985,h21(floor(p*7.)))*vec3(1.,.5,.1)*.35;return c;}
vec3 dom(int k,vec3 P,vec3 N,vec3 V,float t,float occ){
  vec2 p=abs(N.y)>.6?P.xz:abs(N.x)>.6?P.zy:P.xy;float d=length(P.xz);
  if(k==1){vec3 r=reflect(-V,N);r.y=abs(r.y);float w=vn(P.xz*1.3+t*.3)*.03;float l=khatam(p*.36);vec3 c=ciel(1,normalize(r+w),t)*.55+vec3(.004,.016,.012);float pu=.5+.5*sin(d*.5-t*3.);return c+l*mix(vec3(.75,.50,.15),vec3(.05,1.1,.65),pu)*exp(-d*.03)*.8*(.4+.6*occ);}
  if(k==2){float f=fbm(p*.7),g=mix(.5,vn(p*9.),clamp(1.4-fwidth(p.x+p.y)*9.,0.,1.));vec3 c=mix(vec3(.17,.115,.06),vec3(.23,.20,.08),f)*(.65+.6*g);c=mix(c,vec3(.09,.055,.035),smoothstep(.5,.62,fbm(p*.23+4.)));float s=max(dot(N,normalize(vec3(.4,.35,-1))),0.);return c*(vec3(.50,.52,.72)*.8*occ+vec3(2.4,1.15,.45)*(s*.8+.15));}
  if(k==3){vec3 c=vec3(.80,.785,.75)*(.55+.45*occ);vec2 q=p*.31;vec2 g=abs(fract(q)-.5);c=mix(c,vec3(.05),smoothstep(.492,.497,max(g.x,g.y)));for(int i=0;i<3;i++){float a=float(i)*1.9+.4;float o=dot(P,normalize(vec3(cos(a),.35,sin(a))))+float(i)*4.;c=mix(c,vec3(.72,.02,.05),tr_(mod(o+t*(.6+float(i)*.3),11.)-5.5,.03));}return c;}
  if(k==4){float f=dipole(P.xz*.16,1.);float l=pow(.5+.5*cos(f*18.-t*1.2),6.);vec3 q=mix(vec3(1.,.12,.16),vec3(.12,.32,1.3),smoothstep(-5.,5.,-P.x));float gr=mix(.5,h21(floor(P.xz*7.)),clamp(1.4-fwidth(P.x+P.z)*7.,0.,1.));vec3 c=vec3(.03,.024,.05)*(.5+occ)+l*q*(.18+.35*gr)*exp(-d*.02);return c+q*.03;}
  if(k==6){vec3 r=reflect(-V,N);r.y=abs(r.y);float a=abs(fbm(p*.5)-.47),b=abs(fbm(p*1.3+9.)-.47),bl=clamp(1.3-fwidth(p.x+p.y)*4.,0.,1.);float fi=(1.-smoothstep(.0,.012,a))*.9+(1.-smoothstep(.0,.012,b))*.4*bl;vec3 c=mix(vec3(.02,.09,.16),vec3(.08,.24,.34),fbm(p*.35+3.))*(.35+.65*occ);c+=ciel(6,normalize(r),t)*(.10+.35*pow(1.-max(dot(N,V),0.),4.));c+=fi*vec3(.26,.52,.62);return c+smoothstep(.55,.8,vn(p*.8+20.))*.09;}
  if(k==7){vec2 g=abs(fract(p*.35)-.5);float j=smoothstep(.47,.49,max(g.x,g.y));vec3 c=vec3(.055,.056,.075)*(.5+.8*occ)*(.7+.6*fbm(p*2.));vec2 id=floor(p*.35);float tour=length(fract(p*.35)-.5),on=step(.62,h21(id+floor(t*.8)));for(int i=0;i<3;i++)c+=tr_(tour-.12-float(i)*.08,.008)*mix(vec3(.45,.19,.06),vec3(2.,1.8,.5),on);return c+j*vec3(.30,.13,.04)*(1.+on);}
  if(k==8){float r=length(P.xz),w=sin(r*1.5-t*4.);float b=smoothstep(-.12,.12,w);if(abs(N.y)<=.6)b=smoothstep(-.12,.12,sin((P.y+P.x*.2+P.z*.2)*2.2-t*1.5));vec3 c=mix(vec3(.78,.13,.36),vec3(.95,.84,.74),b)*(.5+.6*occ);c+=pow(max(dot(reflect(-V,N),normalize(vec3(.2,1.,.1))),0.),24.)*.35;return c;}
  vec2 g=abs(fract(p*.42)-.5);float j=smoothstep(.45,.475,max(g.x,g.y));vec2 v=abs(fract(p*.42)-.5)-.40;float riv=1.-smoothstep(.02,.03,length(v));vec3 c=vec3(.075,.072,.07)*(.45+.8*occ)*(.75+.5*fbm(p*1.7));c=mix(c,vec3(.55,.19,.03)*(.7+.5*sin(t*2.+floor(p.x*.42)*2.)),j*.75);return c+riv*.10;}`;
const VS = /* glsl */`attribute vec2 uv1;varying vec2 vU,vL;varying vec3 vN,vP;uniform vec2 rep;void main(){vU=uv*rep;vL=uv1;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS = /* glsl */`precision highp float;varying vec2 vU,vL;varying vec3 vN,vP;uniform sampler2D map,lm;uniform vec3 col,amp,tc;uniform float t,gloss,emi,tr,ta,tz,eclat,te,relief,opac;uniform int tk,genre;uniform vec4 omb[6],lum[4];uniform vec3 lumC[4];
${TERS}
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
 if(front>0.){float occ=clamp(dot(L,vec3(.6)),0.,1.);vec3 q=vP-vec3(tc.x,0,tc.z);vec3 D=dom(tk,q,N0,V,t,occ);float bord=abs(length(q.xz)-tz);D+=te*vec3(.9)*(1.-smoothstep(.03,.12,bord))*step(.5,N.y);c=mix(c,D,smoothstep(0.,.5,front));}
 if(tk>0)c+=ta*exp(-abs(front)*3.)*vec3(1.2);
 gl_FragColor=vec4(c,opac);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
const CONF = { mur: { coque: 1, gloss: .03 }, plafond: { coque: 1, gloss: .16 }, papier: { map: 'papier', coque: 1, gloss: .05, relief: .5 }, pvc: { gloss: .3 }, volet: { gloss: .1, coque: 1 }, rideau: { map: 'rideau', coque: 1 }, sol: { map: 'sol', gloss: .55 }, tapis: { map: 'tapis', relief: .9 }, petit: { map: 'petit', relief: 1.2 }, couette: { map: 'couette', relief: 1.2 }, uni: { map: 'uni', relief: 1.6 }, oreiller: { map: 'oreiller', relief: .4 }, ardoise: { map: 'ardoise', gloss: .12, rep: 1.2 }, blanc: { gloss: .22 }, noir: { gloss: .35 }, cuir: { map: 'cuir', rep: 5, gloss: .32, relief: .5 }, maille: { map: 'maille', rep: 12, gloss: .08, relief: .3 }, couture: { gloss: .1 }, dechire: { gloss: .02 }, or: { gloss: .7 }, creme: { gloss: .3 }, cadranvert: { gloss: .85 }, nuit: { gloss: .85 }, scotch: { gloss: .6 }, gemme: { gloss: 1 }, lueur: { genre: 3, emi: 3.2 }, metal: { gloss: .6 }, alu: { gloss: .6 }, doudoune: { gloss: .16 }, sac: { gloss: .08 }, sombre: { gloss: .3 }, bleu: { gloss: .4 }, jaune: { gloss: .4 }, vert: { gloss: .2 }, eau: { gloss: .9, opac: .55 }, ecran: { genre: 3, emi: 1.5, map: 'ecran' }, touches: { genre: 1, emi: .55 }, rgb: { genre: 2, emi: 3.4 }, ampoule: { genre: 3, emi: 9 }, coupe: { gloss: .15 }, thevert: { gloss: .25 } };
export async function chambre(q, avance = () => {}) {
  const base = import.meta.env.BASE_URL + 'a/', tl = new THREE.TextureLoader(), G = new THREE.Group(); G.scale.setScalar(K);
  const tex = async (n, srgb = true) => { const t = await tl.loadAsync(base + n + '.webp'); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = q.aniso; avance(); return t; };
  const noms = [...new Set(Object.values(CONF).map(c => c.map).filter(n => n && n !== 'ecran'))]; const [gltf, lm, ...T] = await Promise.all([new GLTFLoader().loadAsync(base + 'chambre.glb'), tex(q.niv > 1 ? 'lumiere' : 'lumiere-p'), ...noms.map(n => tex(n))]); lm.generateMipmaps = false; lm.minFilter = THREE.LinearFilter; lm.wrapS = lm.wrapT = THREE.ClampToEdgeWrapping; U.lm.value = lm; const M = Object.fromEntries(noms.map((n, i) => [n, T[i]]));
  const cv = document.createElement('canvas'); cv.width = 768; cv.height = 432; const te = new THREE.CanvasTexture(cv); te.colorSpace = THREE.SRGBColorSpace; te.flipY = false; M.ecran = te; const mats = [];
  gltf.scene.updateMatrixWorld(true); for (const o of [...gltf.scene.children]) { if (!o.isMesh) continue; const n = o.name, c = CONF[n] || {}, d = {}; if (c.coque) d.COQUE = 1; if (c.map) d.MAP = 1; if (c.relief && q.niv > 0) d.RELIEF = 1; if (q.niv > 1) d.BEAU = 1;
    const col = c.map ? [1, 1, 1] : o.userData.c || [.8, .8, .8]; o.material = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, defines: d, transparent: !!c.opac, side: THREE.DoubleSide, uniforms: { ...U, map: { value: c.map ? M[c.map] : null }, rep: { value: new THREE.Vector2(c.rep || 1, c.rep || 1) }, col: { value: new THREE.Vector3(...col) }, gloss: { value: c.gloss || 0 }, emi: { value: c.emi || 0 }, relief: { value: c.relief || 0 }, genre: { value: c.genre || 0 }, opac: { value: c.opac || 1 } } }); mats.push(o.material); o.matrixAutoUpdate = false; o.updateMatrix(); G.add(o); }
  // lointain des territoires : ciel et sol, visibles seulement là où les murs ont disparu
  const lointain = new THREE.Group(); lointain.visible = false; const ciel = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `precision highp float;varying vec3 vD;uniform int tk;uniform float t;${TERS}\nvoid main(){gl_FragColor=vec4(ciel(tk,normalize(vD),t),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); ciel.renderOrder = -5;
  const sol = new THREE.Mesh(new THREE.RingGeometry(.1, 140, 64, 6).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: `precision highp float;varying vec3 vP;uniform int tk;uniform float t;uniform vec3 tc;${TERS}\nvoid main(){if(abs(vP.x)<${(SALLE.x - .02).toFixed(2)}&&abs(vP.z)<${(SALLE.z - .02).toFixed(2)})discard;vec3 V=normalize(cameraPosition-vP);vec3 c=dom(tk,vP-vec3(tc.x,0,tc.z),vec3(0,1,0),V,t,.8);vec3 q=normalize(vP-cameraPosition);q.y=.01;c=mix(c,ciel(tk,normalize(q),t),smoothstep(30.,120.,distance(vP,cameraPosition)));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); sol.position.y = -.05; lointain.add(ciel, sol);
  return { G, lointain, mats, ecran: { cv, g: cv.getContext('2d'), te }, ampoule: G.children.find(o => o.name === 'ampoule') };
}
